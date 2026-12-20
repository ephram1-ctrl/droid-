# DroidRescue Secure Recovery Protocol (DSRP) — v0.1 Research Specification

**Status:** Proposed Research Concept (NOT an established standard or proven invention).  
**Safety Classification:** Legitimate pre-authorized owner recovery research. Zero lock-screen bypasses, zero FRP removal, zero plaintext secret collection.

## Conceptual Architecture
```
[ Android Device ]
        |  (Authorized OEM/App Recovery Interface)
[ DroidRescue Android App ]
        |  (Authenticated ECDSA Challenge-Response)
[ DroidRescue USB-C Hardware Token (ESP32-S3 + SE) ]
        |  (Blind E2EE Relay: Ephemeral ECDH + AES-256-GCM)
[ DroidRescue Desktop Software (Windows .NET 8) ]
        |  (Signed Recovery Session Envelope)
[ OEM-Supported Recovery & Revocation Service ]
```

## Mandatory Security Invariants
1. **Mutual authentication:** Every device and USB token pins public keys at enrollment.
2. **Zero plaintext secrets:** No PINs, patterns, passwords, OTPs, or master decryption keys traverse USB or PC memory.
3. **Replay protection:** 256-bit CSPRNG challenge nonce, 120s TTL, consumed-nonce cache.
4. **Threshold escrow:** 2-of-3 Shamir Secret Sharing over GF(256) prevents single-point theft or loss.
5. **Revocation epochs:** Monotonic epoch integer invalidates lost/stolen hardware tokens cleanly.
6. **Theft-resistance cooldown:** Proposed 48–72h owner-abortable delay window for OS-level recovery.

## Run Desktop Prototype (.NET 8)
```bash
cd desktop-windows
dotnet run
```
Expected output: Test 1 ACCEPTED; Tests 2–5 deterministically REJECTED (replay, tamper, expiry, revoked epoch).
