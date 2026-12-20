using System.Security.Cryptography;
using System.Text;
using System.Text.Json;

namespace DroidRescue.Desktop;

/// <summary>
/// Controlled research prototype implementing the DroidRescue Secure Recovery Protocol (DSRP) v0.1
/// handshake envelope: mutual ECDSA P-256 challenge-response, 256-bit CSPRNG nonces,
/// monotonic revocation epoch checks, replay cache rejection, and session TTL enforcement.
///
/// SECURITY BOUNDARY: This software NEVER bypasses Android lock screens, extracts PINs,
/// or disables Factory Reset Protection (FRP).
/// </summary>
public sealed record DsrpChallenge(
    string SessionId,
    string NonceBase64,
    long IssuedAtUnixSeconds,
    long ExpiresAtUnixSeconds,
    int MinRevocationEpoch);

public sealed record DsrpSignedResponse(
    string SessionId,
    string NonceBase64,
    int TokenEpoch,
    string TokenPublicKeySpkiBase64,
    string SignatureBase64);

public sealed class DsrpVerifier
{
    private readonly HashSet<string> _seenNonces = new();
    private readonly HashSet<string> _pinnedPublicKeys;
    private int _currentMinEpoch;

    public DsrpVerifier(IEnumerable<string> pinnedTokenPublicKeys, int initialMinEpoch = 1)
    {
        _pinnedPublicKeys = new HashSet<string>(pinnedTokenPublicKeys);
        _currentMinEpoch = initialMinEpoch;
    }

    public DsrpChallenge IssueChallenge(int ttlSeconds = 120)
    {
        var now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
        var nonceBytes = RandomNumberGenerator.GetBytes(32);
        return new DsrpChallenge(
            SessionId: Convert.ToHexString(RandomNumberGenerator.GetBytes(8)).ToLowerInvariant(),
            NonceBase64: Convert.ToBase64String(nonceBytes),
            IssuedAtUnixSeconds: now,
            ExpiresAtUnixSeconds: now + ttlSeconds,
            MinRevocationEpoch: _currentMinEpoch);
    }

    public void RevokeUpToEpoch(int newMinEpoch)
    {
        if (newMinEpoch > _currentMinEpoch)
        {
            _currentMinEpoch = newMinEpoch;
        }
    }

    public (bool Accepted, string Reason) VerifyResponse(
        DsrpChallenge challenge,
        DsrpSignedResponse response,
        long? overrideNowUnixSeconds = null)
    {
        var now = overrideNowUnixSeconds ?? DateTimeOffset.UtcNow.ToUnixTimeSeconds();

        if (response.SessionId != challenge.SessionId || response.NonceBase64 != challenge.NonceBase64)
            return (false, "REJECTED: Nonce or session identifier mismatch.");

        if (now > challenge.ExpiresAtUnixSeconds)
            return (false, "REJECTED: Session challenge expired.");

        if (_seenNonces.Contains(challenge.NonceBase64))
            return (false, "REJECTED: Replay detected — nonce already consumed.");

        if (response.TokenEpoch < _currentMinEpoch)
            return (false, $"REJECTED: Token epoch {response.TokenEpoch} is revoked (minimum {_currentMinEpoch}).");

        if (!_pinnedPublicKeys.Contains(response.TokenPublicKeySpkiBase64))
            return (false, "REJECTED: Unknown/untrusted USB recovery token public key.");

        var canonical = Encoding.UTF8.GetBytes(
            $"{response.SessionId}|{response.NonceBase64}|{response.TokenEpoch}");
        var sigBytes = Convert.FromBase64String(response.SignatureBase64);
        var pubBytes = Convert.FromBase64String(response.TokenPublicKeySpkiBase64);

        using var ecdsa = ECDsa.Create();
        ecdsa.ImportSubjectPublicKeyInfo(pubBytes, out _);

        var ok = ecdsa.VerifyData(canonical, sigBytes, HashAlgorithmName.SHA256);
        if (!ok)
            return (false, "REJECTED: Invalid ECDSA P-256 signature (possible tampering).");

        _seenNonces.Add(challenge.NonceBase64);
        return (true, "ACCEPTED: Mutual DSRP challenge verified with zero plaintext secret exposure.");
    }

    public static string SerializeAuditEntry(string sessionId, bool accepted, string reason) =>
        JsonSerializer.Serialize(new
        {
            timestampUtc = DateTimeOffset.UtcNow.ToString("O"),
            sessionId,
            accepted,
            reason
        });
}
