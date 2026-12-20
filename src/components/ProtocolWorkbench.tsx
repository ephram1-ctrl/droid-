import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  KeyRound,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { SafetyBanner } from './SafetyComponents';

interface AuditRow {
  id: string;
  time: string;
  test: string;
  accepted: boolean;
  reason: string;
  digest: string;
}

interface LastHandshake {
  sessionId: string;
  nonceHex: string;
  epoch: number;
  expiresAt: number;
  signature: ArrayBuffer;
  publicKey: CryptoKey;
}

// --- Real GF(256) arithmetic for Shamir's Secret Sharing (AES polynomial 0x11b) ---
function gfMul(a: number, b: number): number {
  let p = 0;
  let x = a;
  let y = b;
  for (let i = 0; i < 8; i++) {
    if (y & 1) p ^= x;
    const hi = x & 0x80;
    x = (x << 1) & 0xff;
    if (hi) x ^= 0x1b;
    y >>= 1;
  }
  return p;
}

function gfPow(a: number, exp: number): number {
  let res = 1;
  let base = a;
  let e = exp;
  while (e > 0) {
    if (e & 1) res = gfMul(res, base);
    base = gfMul(base, base);
    e >>= 1;
  }
  return res;
}

function gfInv(a: number): number {
  if (a === 0) throw new Error('Division by zero in GF(256)');
  return gfPow(a, 254);
}

interface Share {
  x: number;
  label: string;
  bytes: Uint8Array;
}

function splitSecret2of3(secret: Uint8Array): Share[] {
  const coeffs = new Uint8Array(secret.length);
  crypto.getRandomValues(coeffs);
  const labels = ['Share 1 — USB-C Token', 'Share 2 — Printed Card', 'Share 3 — Cloud Vault'];
  return [1, 2, 3].map((x, idx) => {
    const out = new Uint8Array(secret.length);
    for (let i = 0; i < secret.length; i++) {
      // f(x) = secret[i] + coeffs[i] * x over GF(256)
      out[i] = secret[i] ^ gfMul(coeffs[i], x);
    }
    return { x, label: labels[idx], bytes: out };
  });
}

function reconstructSecret(selected: Share[]): Uint8Array {
  const len = selected[0].bytes.length;
  const out = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    let acc = 0;
    for (let j = 0; j < selected.length; j++) {
      const xj = selected[j].x;
      let num = 1;
      let den = 1;
      for (let m = 0; m < selected.length; m++) {
        if (m === j) continue;
        const xm = selected[m].x;
        num = gfMul(num, xm);
        den = gfMul(den, xm ^ xj);
      }
      acc ^= gfMul(selected[j].bytes[i], gfMul(num, gfInv(den)));
    }
    out[i] = acc;
  }
  return out;
}

function toHex(bytes: ArrayBuffer | Uint8Array): string {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  return Array.from(arr)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function sha256Short(bytes: Uint8Array): Promise<string> {
  const copy = new Uint8Array(bytes);
  const hash = await crypto.subtle.digest('SHA-256', copy);
  return toHex(hash).slice(0, 24);
}

export function ProtocolWorkbench() {
  const [audit, setAudit] = useState<AuditRow[]>([]);
  const [minEpoch, setMinEpoch] = useState(1);
  const [busy, setBusy] = useState(false);
  const seenNoncesRef = useRef<Set<string>>(new Set());
  const keyPairRef = useRef<CryptoKeyPair | null>(null);
  const lastHandshakeRef = useRef<LastHandshake | null>(null);

  // Shamir 2-of-3 state
  const [secretFingerprint, setSecretFingerprint] = useState<string | null>(null);
  const [shares, setShares] = useState<Share[]>([]);
  const [pickedXs, setPickedXs] = useState<number[]>([1, 2]);
  const [reconstructStatus, setReconstructStatus] = useState<{
    ok: boolean;
    message: string;
    fingerprint?: string;
  } | null>(null);

  const ensureKey = async (): Promise<CryptoKeyPair> => {
    if (!keyPairRef.current) {
      keyPairRef.current = await crypto.subtle.generateKey(
        { name: 'ECDSA', namedCurve: 'P-256' },
        false,
        ['sign', 'verify']
      );
    }
    return keyPairRef.current;
  };

  const pushAudit = (test: string, accepted: boolean, reason: string, digest: string) => {
    setAudit((prev) => [
      {
        id: `${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
        time: new Date().toLocaleTimeString(),
        test,
        accepted,
        reason,
        digest,
      },
      ...prev.slice(0, 11),
    ]);
  };

  const verifyEnvelope = async (
    label: string,
    payloadText: string,
    nonceHex: string,
    epoch: number,
    expiresAt: number,
    sig: ArrayBuffer,
    pubKey: CryptoKey,
    nowSec: number
  ) => {
    const enc = new TextEncoder().encode(payloadText);
    const shortDigest = (await sha256Short(enc)).slice(0, 16);

    if (nowSec > expiresAt) {
      pushAudit(label, false, 'REJECTED: Challenge session TTL (120s) expired.', shortDigest);
      return;
    }
    if (seenNoncesRef.current.has(nonceHex)) {
      pushAudit(label, false, 'REJECTED: Replay detected — nonce already consumed.', shortDigest);
      return;
    }
    if (epoch < minEpoch) {
      pushAudit(
        label,
        false,
        `REJECTED: Token epoch ${epoch} revoked (minimum ${minEpoch}).`,
        shortDigest
      );
      return;
    }
    const valid = await crypto.subtle.verify(
      { name: 'ECDSA', hash: 'SHA-256' },
      pubKey,
      sig,
      enc
    );
    if (!valid) {
      pushAudit(label, false, 'REJECTED: ECDSA P-256 signature invalid (tampered payload).', shortDigest);
      return;
    }
    seenNoncesRef.current.add(nonceHex);
    pushAudit(
      label,
      true,
      'ACCEPTED: Valid ECDSA P-256 mutual challenge. Zero plaintext PIN/keys sent.',
      shortDigest
    );
  };

  const runValidHandshake = async () => {
    setBusy(true);
    try {
      const kp = await ensureKey();
      const nonceBytes = new Uint8Array(32);
      crypto.getRandomValues(nonceBytes);
      const nonceHex = toHex(nonceBytes);
      const sessionId = nonceHex.slice(0, 12);
      const nowSec = Math.floor(Date.now() / 1000);
      const expiresAt = nowSec + 120;
      const epoch = minEpoch;
      const payload = `${sessionId}|${nonceHex}|${epoch}`;
      const sig = await crypto.subtle.sign(
        { name: 'ECDSA', hash: 'SHA-256' },
        kp.privateKey,
        new TextEncoder().encode(payload)
      );
      lastHandshakeRef.current = {
        sessionId,
        nonceHex,
        epoch,
        expiresAt,
        signature: sig,
        publicKey: kp.publicKey,
      };
      await verifyEnvelope('Valid Handshake', payload, nonceHex, epoch, expiresAt, sig, kp.publicKey, nowSec);
    } finally {
      setBusy(false);
    }
  };

  const runReplayTest = async () => {
    if (!lastHandshakeRef.current) {
      await runValidHandshake();
    }
    const h = lastHandshakeRef.current!;
    const payload = `${h.sessionId}|${h.nonceHex}|${h.epoch}`;
    await verifyEnvelope(
      'Replay Attack',
      payload,
      h.nonceHex,
      h.epoch,
      h.expiresAt,
      h.signature,
      h.publicKey,
      Math.floor(Date.now() / 1000)
    );
  };

  const runTamperTest = async () => {
    const kp = await ensureKey();
    const nonceBytes = new Uint8Array(32);
    crypto.getRandomValues(nonceBytes);
    const nonceHex = toHex(nonceBytes);
    const sessionId = nonceHex.slice(0, 12);
    const nowSec = Math.floor(Date.now() / 1000);
    const original = `${sessionId}|${nonceHex}|${minEpoch}`;
    const sig = await crypto.subtle.sign(
      { name: 'ECDSA', hash: 'SHA-256' },
      kp.privateKey,
      new TextEncoder().encode(original)
    );
    const tampered = `${sessionId}|${nonceHex}|${minEpoch + 98}`;
    await verifyEnvelope(
      'Tampered Payload',
      tampered,
      nonceHex,
      minEpoch + 98,
      nowSec + 120,
      sig,
      kp.publicKey,
      nowSec
    );
  };

  const runExpiryTest = async () => {
    const kp = await ensureKey();
    const nonceBytes = new Uint8Array(32);
    crypto.getRandomValues(nonceBytes);
    const nonceHex = toHex(nonceBytes);
    const sessionId = nonceHex.slice(0, 12);
    const nowSec = Math.floor(Date.now() / 1000);
    const payload = `${sessionId}|${nonceHex}|${minEpoch}`;
    const sig = await crypto.subtle.sign(
      { name: 'ECDSA', hash: 'SHA-256' },
      kp.privateKey,
      new TextEncoder().encode(payload)
    );
    await verifyEnvelope(
      'Expired Session',
      payload,
      nonceHex,
      minEpoch,
      nowSec + 120,
      sig,
      kp.publicKey,
      nowSec + 150
    );
  };

  const runRevokedEpochTest = async () => {
    const kp = await ensureKey();
    const oldEpoch = minEpoch;
    const nextEpoch = minEpoch + 1;
    setMinEpoch(nextEpoch);
    const nonceBytes = new Uint8Array(32);
    crypto.getRandomValues(nonceBytes);
    const nonceHex = toHex(nonceBytes);
    const sessionId = nonceHex.slice(0, 12);
    const nowSec = Math.floor(Date.now() / 1000);
    const payload = `${sessionId}|${nonceHex}|${oldEpoch}`;
    const sig = await crypto.subtle.sign(
      { name: 'ECDSA', hash: 'SHA-256' },
      kp.privateKey,
      new TextEncoder().encode(payload)
    );
    await verifyEnvelope(
      `Revoked Epoch (${oldEpoch} < ${nextEpoch})`,
      payload,
      nonceHex,
      oldEpoch,
      nowSec + 120,
      sig,
      kp.publicKey,
      nowSec
    );
  };

  const generateThresholdShares = async () => {
    const secret = new Uint8Array(16);
    crypto.getRandomValues(secret);
    const fp = await sha256Short(secret);
    const generated = splitSecret2of3(secret);
    setSecretFingerprint(fp);
    setShares(generated);
    setPickedXs([1, 2]);
    setReconstructStatus(null);
  };

  const attemptReconstruct = async () => {
    if (!secretFingerprint || shares.length === 0) return;
    const selected = shares.filter((s) => pickedXs.includes(s.x));
    if (selected.length < 2) {
      setReconstructStatus({
        ok: false,
        message: `Insufficient shares (${selected.length}/2 required). Single-share theft reveals zero usable key entropy.`,
      });
      return;
    }
    const recovered = reconstructSecret(selected.slice(0, 2));
    const fp = await sha256Short(recovered);
    const matches = fp === secretFingerprint;
    setReconstructStatus({
      ok: matches,
      fingerprint: fp,
      message: matches
        ? `MATCH: Reconstructed using ${selected.length} shares — exact SHA-256 fingerprint verified.`
        : 'MISMATCH: Failed to reconstruct secret.',
    });
  };

  const toggleShare = (x: number) => {
    setPickedXs((prev) =>
      prev.includes(x) ? prev.filter((item) => item !== x) : [...prev, x].sort()
    );
    setReconstructStatus(null);
  };

  return (
    <div className="space-y-6">
      <SafetyBanner
        title="Controlled Cryptographic Workbench (Not a Lock Bypass)"
        body="Every signature, nonce, and Shamir GF(256) share below is computed live with your browser's Web Crypto API to validate DSRP security invariants (Experiment 3 & 4). It never touches or unlocks a real Android device."
      />

      {/* Section 1: ECDSA Challenge-Response Lab */}
      <section className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-sky-600 dark:text-cyan-400" />
              ECDSA P-256 Challenge-Response Verifier
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
              Active minimum token epoch: <span className="font-mono font-semibold tabular-nums">{minEpoch}</span> · Nonces consumed: <span className="font-mono font-semibold tabular-nums">{seenNoncesRef.current.size}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setAudit([]);
              seenNoncesRef.current.clear();
              lastHandshakeRef.current = null;
            }}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl border border-slate-300 dark:border-[#233b5e] text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#132642]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Clear Log
          </button>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            disabled={busy}
            onClick={runValidHandshake}
            className="min-h-[44px] px-4 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-[#071120] text-sm font-semibold transition-colors whitespace-nowrap"
          >
            Run Valid Handshake
          </button>
          <button
            type="button"
            onClick={runReplayTest}
            className="min-h-[44px] px-4 rounded-xl border border-slate-300 dark:border-[#233b5e] text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#132642] transition-colors whitespace-nowrap"
          >
            Test Replay Attack
          </button>
          <button
            type="button"
            onClick={runTamperTest}
            className="min-h-[44px] px-4 rounded-xl border border-slate-300 dark:border-[#233b5e] text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#132642] transition-colors whitespace-nowrap"
          >
            Test Tampered Payload
          </button>
          <button
            type="button"
            onClick={runExpiryTest}
            className="min-h-[44px] px-4 rounded-xl border border-slate-300 dark:border-[#233b5e] text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#132642] transition-colors whitespace-nowrap"
          >
            Test Expired TTL
          </button>
          <button
            type="button"
            onClick={runRevokedEpochTest}
            className="min-h-[44px] px-4 rounded-xl border border-slate-300 dark:border-[#233b5e] text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#132642] transition-colors whitespace-nowrap"
          >
            Revoke & Test Epoch
          </button>
        </div>

        <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 max-h-72 overflow-y-auto space-y-2 font-mono text-xs">
          {audit.length === 0 ? (
            <p className="text-slate-400">
              Click any handshake test button above to execute live ECDSA P-256 verification and inspect the signed audit log.
            </p>
          ) : (
            audit.map((row) => (
              <div
                key={row.id}
                className="flex items-start justify-between gap-3 border-b border-slate-800/80 pb-2 last:border-b-0 last:pb-0"
              >
                <div className="space-y-0.5 min-w-0">
                  <div className="flex items-center gap-2">
                    {row.accepted ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5 text-rose-400 shrink-0" />
                    )}
                    <span className="text-slate-200 font-semibold">{row.test}</span>
                    <span className="text-slate-500">· {row.time}</span>
                  </div>
                  <p className={row.accepted ? 'text-emerald-300/90 pl-5' : 'text-rose-300/90 pl-5'}>
                    {row.reason}
                  </p>
                </div>
                <span className="text-slate-500 shrink-0 hidden sm:inline">sha256:{row.digest}</span>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Section 2: Real Shamir 2-of-3 Threshold Recovery Lab */}
      <section className="rounded-2xl border border-slate-200 dark:border-[#1e3556] bg-white dark:bg-[#0d1b30] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2">
              <KeyRound className="h-5 w-5 text-sky-600 dark:text-cyan-400" />
              2-of-3 Shamir Threshold Escrow (GF(256))
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
              Prove that a single stolen share reveals zero recovery power while any 2 of 3 shares restore the exact original key fingerprint.
            </p>
          </div>
          <button
            type="button"
            onClick={generateThresholdShares}
            className="min-h-[44px] px-4 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-[#071120] text-sm font-semibold transition-colors whitespace-nowrap"
          >
            {shares.length ? 'Regenerate Random Key' : 'Generate 2-of-3 Shares'}
          </button>
        </div>

        {shares.length > 0 && (
          <div className="space-y-4">
            <p className="text-xs font-mono text-slate-600 dark:text-slate-300">
              Original key SHA-256 fingerprint:{' '}
              <span className="text-sky-700 dark:text-cyan-400 font-semibold">
                {secretFingerprint}
              </span>
            </p>
            <div className="grid md:grid-cols-3 gap-3">
              {shares.map((s) => {
                const active = pickedXs.includes(s.x);
                return (
                  <button
                    key={s.x}
                    type="button"
                    onClick={() => toggleShare(s.x)}
                    className={`text-left rounded-xl border p-4 space-y-1.5 transition-colors ${
                      active
                        ? 'border-sky-500 dark:border-cyan-400 bg-sky-50/70 dark:bg-[#112744]'
                        : 'border-slate-200 dark:border-[#1e3556] bg-slate-50 dark:bg-[#091527] opacity-75'
                    }`}
                  >
                    <p className="text-sm font-display font-semibold text-slate-900 dark:text-white">
                      {s.label}
                    </p>
                    <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400 break-all">
                      {toHex(s.bytes).slice(0, 24)}…
                    </p>
                    <p className="text-xs font-medium text-sky-700 dark:text-cyan-400 pt-1">
                      {active ? 'Included in recovery' : 'Excluded (click to add)'}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={attemptReconstruct}
                className="min-h-[44px] px-5 rounded-xl border border-sky-600/50 dark:border-cyan-400/60 text-sky-700 dark:text-cyan-300 text-sm font-semibold hover:bg-sky-50 dark:hover:bg-cyan-400/10 transition-colors whitespace-nowrap"
              >
                Test Reconstruction ({pickedXs.length}/3 selected)
              </button>
            </div>

            {reconstructStatus && (
              <div
                className={`rounded-xl border p-4 text-sm flex items-start gap-2.5 ${
                  reconstructStatus.ok
                    ? 'border-emerald-500/40 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                    : 'border-rose-500/40 bg-rose-50 dark:bg-rose-950/30 text-rose-900 dark:text-rose-200'
                }`}
              >
                {reconstructStatus.ok ? (
                  <ShieldCheck className="h-5 w-5 shrink-0 mt-0.5" />
                ) : (
                  <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1">
                  <p className="font-medium">{reconstructStatus.message}</p>
                  {reconstructStatus.fingerprint && (
                    <p className="font-mono text-xs opacity-90">
                      Recovered fingerprint: {reconstructStatus.fingerprint}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
