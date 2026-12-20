using System.Security.Cryptography;
using System.Text;
using DroidRescue.Desktop;

Console.WriteLine("============================================================");
Console.WriteLine(" DroidRescue DSRP v0.1 — Windows Desktop Research Prototype");
Console.WriteLine(" Controlled Cryptographic Handshake Test (Zero Lock Bypass)");
Console.WriteLine("============================================================");

// Simulate a pre-enrolled ECDSA P-256 recovery identity (in v0.4+, private key lives in hardware SE)
using var tokenKey = ECDsa.Create(ECCurve.NamedCurves.nistP256);
var tokenPubBase64 = Convert.ToBase64String(tokenKey.ExportSubjectPublicKeyInfo());
var verifier = new DsrpVerifier(new[] { tokenPubBase64 }, initialMinEpoch: 1);

DsrpSignedResponse SignChallenge(DsrpChallenge c, int epoch)
{
    var payload = Encoding.UTF8.GetBytes($"{c.SessionId}|{c.NonceBase64}|{epoch}");
    var sig = tokenKey.SignData(payload, HashAlgorithmName.SHA256);
    return new DsrpSignedResponse(c.SessionId, c.NonceBase64, epoch, tokenPubBase64, Convert.ToBase64String(sig));
}

// 1. Valid handshake
var ch1 = verifier.IssueChallenge(ttlSeconds: 120);
var resp1 = SignChallenge(ch1, epoch: 1);
var r1 = verifier.VerifyResponse(ch1, resp1);
Console.WriteLine($"[Test 1 - Valid Handshake]   {DsrpVerifier.SerializeAuditEntry(ch1.SessionId, r1.Accepted, r1.Reason)}");

// 2. Replay attack
var r2 = verifier.VerifyResponse(ch1, resp1);
Console.WriteLine($"[Test 2 - Replay Rejection]  {DsrpVerifier.SerializeAuditEntry(ch1.SessionId, r2.Accepted, r2.Reason)}");

// 3. Tampered payload
var ch2 = verifier.IssueChallenge(ttlSeconds: 120);
var tampered = SignChallenge(ch2, epoch: 1) with { TokenEpoch = 99 };
var r3 = verifier.VerifyResponse(ch2, tampered);
Console.WriteLine($"[Test 3 - Tamper Rejection]  {DsrpVerifier.SerializeAuditEntry(ch2.SessionId, r3.Accepted, r3.Reason)}");

// 4. Expired session
var ch3 = verifier.IssueChallenge(ttlSeconds: 120);
var resp3 = SignChallenge(ch3, epoch: 1);
var r4 = verifier.VerifyResponse(ch3, resp3, overrideNowUnixSeconds: ch3.ExpiresAtUnixSeconds + 30);
Console.WriteLine($"[Test 4 - Expiry Rejection]  {DsrpVerifier.SerializeAuditEntry(ch3.SessionId, r4.Accepted, r4.Reason)}");

// 5. Revoked token epoch
verifier.RevokeUpToEpoch(2);
var ch4 = verifier.IssueChallenge(ttlSeconds: 120);
var staleResp = SignChallenge(ch4, epoch: 1);
var r5 = verifier.VerifyResponse(ch4, staleResp);
Console.WriteLine($"[Test 5 - Revoked Epoch]     {DsrpVerifier.SerializeAuditEntry(ch4.SessionId, r5.Accepted, r5.Reason)}");
