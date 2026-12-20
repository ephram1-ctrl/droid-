export type FeasibilityClass =
  | 'Existing Android APIs'
  | 'Additional Hardware'
  | 'Manufacturer Cooperation'
  | 'Android OS Modification'
  | 'New Hardware Support'
  | 'Theoretical / Unproven'
  | 'Impossible Under Constraints';

export interface TechComparison {
  name: string;
  canDo: string;
  cannotDo: string;
  limitations: string;
  dsrpDifference: string;
}

export interface ResearchDirection {
  id: string;
  title: string;
  howItWorks: string;
  existingDependencies: string;
  genuinelyNew: string;
  feasibility: FeasibilityClass;
  assumptions: string;
  failureModes: string;
  howToTest: string;
  oemCooperation: string;
}

export interface FeasibilityItem {
  feature: string;
  classification: FeasibilityClass;
  complexity: 'Low' | 'Medium' | 'High' | 'Very High';
  estimatedCost: string;
  primaryRisk: string;
  notes: string;
}

export interface ResearchQuestion {
  id: number;
  question: string;
  background: string;
  existingSolutions: string;
  gap: string;
  hypothesis: string;
  methodology: string;
  setup: string;
  successCriteria: string;
  limitations: string;
}

export interface ThreatEntry {
  attack: string;
  capability: string;
  objective: string;
  impact: string;
  defense: string;
  residualRisk: string;
}

export interface LabEquipment {
  item: string;
  stage: string;
  estimatedUsd: string;
  purpose: string;
  requiredNow: boolean;
}

export interface LabExperiment {
  id: string;
  number: number;
  title: string;
  objective: string;
  equipment: string;
  procedure: string[];
  expectedResult: string;
  criteria: string;
  failureConditions: string;
  safety: string;
}

export interface RoadmapPhase {
  version: string;
  months: string;
  title: string;
  deliverables: string[];
  gateCriteria: string;
}

export interface SourceCitation {
  title: string;
  publisher: string;
  type: 'Official Spec' | 'Standard' | 'Research Paper' | 'IP / Governance';
  year: string;
  url: string;
}

export const EXECUTIVE_SUMMARY = {
  problem:
    'When a legitimate Android owner forgets their Lock Screen Knowledge Factor (LSKF — PIN, pattern, or password), modern File-Based Encryption (FBE) and hardware-backed Gatekeeper/Weaver protections permanently prevent access to Credential Encrypted (CE) data. Currently, consumers face a binary outcome: remember the credential or perform a factory reset that destroys all unbacked-up local data while still requiring Factory Reset Protection (FRP) account sign-in.',
  gap:
    'Android Enterprise already supports Device Owner reset-password tokens for corporate fleets, and Google Cloud Key Vault escrows select recoverable app keys anchored to the lock screen. However, there is NO vendor-neutral, open, pre-enrolled, hardware-assisted personal recovery authorization protocol that works across Samsung, Xiaomi/Redmi/POCO, Tecno/Infinix/itel, Pixel, OPPO, vivo, Motorola, and OnePlus without relying solely on a single cloud provider or exposing the LSKF.',
  proposal:
    'DroidRescue Secure Recovery Protocol (DSRP) is a proposed research concept — NOT an existing standard or proven invention — exploring pre-authorized, threshold-governed, hardware-backed owner recovery identities that decouple legitimate ownership verification from knowing the original screen-lock PIN.',
  scientificStance: [
    {
      label: 'Established Technology',
      detail:
        'Android Keystore/KeyMint, Gatekeeper, Weaver, StrongBox, FBE, AVB, FRP, FIDO2/WebAuthn passkeys, Shamir’s Secret Sharing (1979), Android Enterprise resetPasswordWithToken, and Google Cloud Key Vault.',
    },
    {
      label: 'Proposed Invention (Unproven)',
      detail:
        'DSRP: a cross-OEM, pre-enrolled dual-factor recovery escrow pairing a low-cost FIDO2-style USB-C recovery token with a threshold owner-authorization quorum and OEM-signed recovery session attestation.',
    },
    {
      label: 'Impossible Today (Hard Boundary)',
      detail:
        'Recovering data or unlocking an already-locked, unmodified consumer Android device via USB-C cable, ADB, or third-party app without prior enrollment and OEM/OS-level Weaver/KeyMint integration.',
    },
  ],
};

export const TECH_COMPARISONS: TechComparison[] = [
  {
    name: 'Android Gatekeeper & Weaver',
    canDo: 'Enforces hardware rate-limited LSKF verification and mints AuthTokens for KeyMint.',
    cannotDo: 'Cannot issue an AuthToken without verifying the enrolled LSKF or synthetic password.',
    limitations: 'No consumer-accessible alternate recovery slot exposed to third-party apps.',
    dsrpDifference: 'Proposes a separate, pre-enrolled OEM-gated recovery Weaver slot tied to a threshold quorum.',
  },
  {
    name: 'StrongBox / KeyMint',
    canDo: 'Generates and stores non-exportable keys inside tamper-resistant Secure Elements.',
    cannotDo: 'Never exports private keys over USB or recovers keys if auth gates fail.',
    limitations: 'Hardware varies widely between flagship SE chips and budget TEE-only SoCs.',
    dsrpDifference: 'Uses StrongBox/TEE attestation to bind a recovery identity strictly to one hardware device.',
  },
  {
    name: 'File-Based Encryption (FBE)',
    canDo: 'Isolates Device Encrypted (DE) boot data from Credential Encrypted (CE) user data.',
    cannotDo: 'Cannot decrypt CE storage without the unlocked master key.',
    limitations: 'All local unbacked-up data is cryptographically erased on factory reset.',
    dsrpDifference: 'Preserves data only when pre-authorized wrapped CE escrow shares exist — never post-hoc.',
  },
  {
    name: 'Android Verified Boot (AVB)',
    canDo: 'Ensures bootloader, system, and vendor partitions are OEM-signed and rollback-protected.',
    cannotDo: 'Does not manage user identity recovery.',
    limitations: 'Blocks unsigned recovery firmware or injected host unlock hooks.',
    dsrpDifference: 'Relies on AVB-verified OEM code to host any future recovery interface safely.',
  },
  {
    name: 'Factory Reset Protection (FRP)',
    canDo: 'Blocks unauthorized reuse after wipe by requiring the prior Google Account.',
    cannotDo: 'Cannot help owners who also lost Google Account access or local files.',
    limitations: 'Single-provider dependency and social-engineering friction.',
    dsrpDifference: 'Complements FRP with independently verified hardware + offline threshold ownership proofs.',
  },
  {
    name: 'RecoverableKeyStore & Cloud Key Vault',
    canDo: 'Escrows app-level recoverable keys encrypted under LSKF to Google HSM vaults.',
    cannotDo: 'Protects select system/app keys only; requires knowing the old PIN to restore.',
    limitations: 'Still fails if the user completely forgets the PIN that unlocks the vault.',
    dsrpDifference: 'Explores replacing single-PIN vault unlock with m-of-n threshold recovery factors.',
  },
  {
    name: 'Android Enterprise Reset Token',
    canDo: 'Allows MDM Device Owner admins to reset forgotten lock screens via escrowed token.',
    cannotDo: 'Not available on standard personal consumer devices without enterprise enrollment.',
    limitations: 'Centralizes trust in a single MDM administrator.',
    dsrpDifference: 'Adapts the escrow-token concept to personal owners using decentralized threshold control.',
  },
  {
    name: 'FIDO2 / WebAuthn Passkeys',
    canDo: 'Phishing-resistant public-key authentication using platform or roaming hardware keys.',
    cannotDo: 'Does not natively unlock Android FBE CE storage after reboot.',
    limitations: 'Separate from the Android lock-screen synthetic password chain.',
    dsrpDifference: 'Borrows CTAP2/WebAuthn roaming-token UX for pre-enrolled recovery challenge-response.',
  },
];

export const RESEARCH_DIRECTIONS: ResearchDirection[] = [
  {
    id: 'dsrp-a',
    title: 'A. Pre-Authorized Dual-Factor Recovery Slot (Synthetic Password Extension)',
    howItWorks:
      'During normal unlocked setup, the owner enrolls a secondary high-entropy recovery secret split across an external USB-C secure-element token and a user-controlled recovery share. In an OEM-supported Android build, that combined secret could satisfy a dedicated Weaver slot with a mandatory cooling-off delay.',
    existingDependencies: 'Android Synthetic Password, Weaver HAL, Hardware Keystore, CTAP2 challenge-response.',
    genuinelyNew: 'Decoupling personal consumer LSKF recovery from Google-only vaults via an open cross-OEM token specification with enforceable theft cooldowns.',
    feasibility: 'Manufacturer Cooperation',
    assumptions: 'OEM keeps bootloader locked, implements AVB-signed recovery HAL, and prevents silent recovery-slot replacement without primary LSKF.',
    failureModes: 'Owner loses both token and recovery share; attacker steals token AND bypasses cooldown; OEM drops protocol maintenance.',
    howToTest: 'Simulate Synthetic Password wrapping and Weaver-style retry throttling inside a controlled Android app before proposing any HAL patch.',
    oemCooperation: 'High — requires OEM/AOSP approval to add a secondary authorized recovery slot.',
  },
  {
    id: 'dsrp-b',
    title: 'B. Threshold-Gated Recovery Escrow (k-of-n Owner Quorum)',
    howItWorks:
      'A 256-bit recovery key is split using Shamir’s Secret Sharing over GF(256) (e.g., 2-of-3): Share 1 resides in the DroidRescue USB-C hardware token, Share 2 on an encrypted user backup card/trusted contact, and Share 3 inside an OEM or zero-knowledge recovery vault. No single party can unlock alone.',
    existingDependencies: 'Shamir’s Secret Sharing (1979), SLIP-39 concepts, HKDF, AES-256-GCM.',
    genuinelyNew: 'Combining a consumer physical USB token share with a rate-limited cloud share and time-locked revocation alert before reconstructing a recovery authorization token.',
    feasibility: 'Existing Android APIs',
    assumptions: 'Shares are generated on-device with CSPRNG and never assembled on an untrusted PC in plaintext.',
    failureModes: 'Collusion of 2 share holders; user permanently losing 2 shares; poor UX causing users to store all shares together.',
    howToTest: 'Implemented live in our Web Crypto Protocol Workbench and verifiable in JUnit / .NET unit tests using GF(256) polynomial interpolation.',
    oemCooperation: 'Low for app-level encrypted backup vaults; High for full OS lock-screen integration.',
  },
  {
    id: 'dsrp-c',
    title: 'C. Hardware-Bound Recovery Identity Token (DSRP Key)',
    howItWorks:
      'A low-cost ESP32-S3 paired with an ATECC608B (or similar Common Criteria secure element) generates a non-exportable P-256 key pair, requires physical button press for user presence, signs ephemeral SHA-256 session challenges, and enforces hardware retry counters.',
    existingDependencies: 'ECDSA P-256, HID/USB-C protocol framing, ATECC608B/secure elements, TRNG.',
    genuinelyNew: 'Designing a dedicated recovery-session framing format with mutual device attestation, revocation epochs, and zero secret-key exposure to the desktop host.',
    feasibility: 'Additional Hardware',
    assumptions: 'Secure element resists casual physical probing; device stores the trusted token public key prior to lockout.',
    failureModes: 'Stolen token used before revocation; firmware downgrade attacks; unauthenticated USB host spoofing.',
    howToTest: 'Build v0.4 prototype on ESP32-S3 (~$10), connect to Windows .NET DSRP host and authorized Android companion app, test replay and tampering rejection.',
    oemCooperation: 'None for controlled app prototype; Medium for OEM OS pairing.',
  },
  {
    id: 'dsrp-d',
    title: 'D. Zero-Exposure Encrypted Backup Restoration Channel',
    howItWorks:
      'Instead of passing plaintext backups or master keys through a Windows desktop, the desktop acts strictly as a blind encrypted relay between the phone’s recovery enclave and the user’s authorized backup repository using ephemeral ECDH session encryption (forward secrecy).',
    existingDependencies: 'ECDH (X25519/P-256), AEAD (AES-256-GCM / ChaCha20-Poly1305), Android Backup APIs.',
    genuinelyNew: 'Protocol-level guarantee that even a malware-infected repair-shop PC cannot inspect backed-up photos, messages, or recovery keys in transit.',
    feasibility: 'Existing Android APIs',
    assumptions: 'Device holds a pre-enrolled trusted relay public key or verifies short authentication string (SAS) visually on-screen.',
    failureModes: 'Man-in-the-middle if user skips SAS verification; endpoint compromise on the unlocked phone itself.',
    howToTest: 'Experiment 6: relay encrypted synthetic payload through Windows desktop host and verify host memory/logs reveal zero plaintext.',
    oemCooperation: 'Low for companion app backups; High for full system-image restoration.',
  },
  {
    id: 'dsrp-e',
    title: 'E. Theft-Resistant Delayed Recovery Window & Revocation',
    howItWorks:
      'Even with valid pre-enrolled shares, triggering recovery initiates a mandatory 48–72 hour security delay (mirroring Google’s FRP cooldown and Apple Stolen Device Protection), notifying all registered owner channels so a real owner can instantly abort and revoke a stolen-token attempt.',
    existingDependencies: 'Push notification channels, hardware monotonic clocks, signed revocation lists.',
    genuinelyNew: 'Binding monotonic delay checks inside the hardware recovery token + OEM attestation service so offline clock manipulation cannot skip the window.',
    feasibility: 'Manufacturer Cooperation',
    assumptions: 'Real owner has at least one alternate notification device or email before cooldown ends.',
    failureModes: 'Genuine emergency lockout feels painfully slow; offline stolen phone never receives remote abort until reconnected.',
    howToTest: 'Experiment 7: simulate stolen token initiating recovery and measure abort/revocation latency.',
    oemCooperation: 'Medium-High — requires trusted time / attestation server.',
  },
];

export const FEASIBILITY_MATRIX: FeasibilityItem[] = [
  {
    feature: 'Device brand/model/Android version detection (authorized app)',
    classification: 'Existing Android APIs',
    complexity: 'Low',
    estimatedCost: '$0',
    primaryRisk: 'OEM build-prop variations across regions',
    notes: 'Uses standard Build.* APIs; works cleanly on unlocked devices.',
  },
  {
    feature: 'Encrypted app-level backup + threshold (2-of-3) key recovery',
    classification: 'Existing Android APIs',
    complexity: 'Medium',
    estimatedCost: '$0',
    primaryRisk: 'User losing threshold shares',
    notes: 'Fully buildable today for DroidRescue-managed synthetic data.',
  },
  {
    feature: 'USB-C hardware token with P-256 challenge-response',
    classification: 'Additional Hardware',
    complexity: 'Medium',
    estimatedCost: '$10 – $35',
    primaryRisk: 'USB descriptor/driver edge cases on Windows',
    notes: 'Prototype with ESP32-S3 first, then add ATECC608B secure element.',
  },
  {
    feature: 'Zero-exposure desktop relay (blind encrypted transport)',
    classification: 'Existing Android APIs',
    complexity: 'Medium',
    estimatedCost: '$0',
    primaryRisk: 'SAS verification UX skipped by users',
    notes: 'Uses ECDH ephemeral keys + AES-256-GCM AEAD.',
  },
  {
    feature: 'Cross-brand consumer lock-screen recovery slot (Samsung/Xiaomi/Tecno/etc.)',
    classification: 'Manufacturer Cooperation',
    complexity: 'Very High',
    estimatedCost: 'Enterprise R&D',
    primaryRisk: 'OEM fragmentation and liability concerns',
    notes: 'Requires formal OEM agreement and signed HAL integration.',
  },
  {
    feature: 'Unlocking FBE CE storage after forgotten PIN via pre-enrolled DSRP token',
    classification: 'Android OS Modification',
    complexity: 'Very High',
    estimatedCost: 'AOSP / OEM Partnership',
    primaryRisk: 'Expanding attack surface of Weaver / Gatekeeper',
    notes: 'Needs AOSP-level Synthetic Password / Weaver HAL revision.',
  },
  {
    feature: 'Hardware-enforced monotonic delay against offline clock spoofing',
    classification: 'New Hardware Support',
    complexity: 'High',
    estimatedCost: 'Per-unit silicon',
    primaryRisk: 'Supply-chain & silicon certification delays',
    notes: 'Requires dedicated secure-element clock or trusted server quorum.',
  },
  {
    feature: 'Universal cross-OEM protocol standardization',
    classification: 'Theoretical / Unproven',
    complexity: 'Very High',
    estimatedCost: 'Multi-year standards effort',
    primaryRisk: 'Low incentive for competing OEM ecosystems',
    notes: 'Comparable to how FIDO Alliance standardized WebAuthn.',
  },
  {
    feature: 'Unlocking an already-locked phone with NO prior enrollment via cable',
    classification: 'Impossible Under Constraints',
    complexity: 'Very High',
    estimatedCost: 'N/A',
    primaryRisk: 'Violates FBE/Keystore mathematical security',
    notes: 'Mathematically and ethically incompatible with Android encryption.',
  },
];

export const RESEARCH_QUESTIONS: ResearchQuestion[] = [
  {
    id: 1,
    question: 'Can an Android owner establish recovery authorization before forgetting their primary credential?',
    background: 'Enterprise Android already enrolls resetPasswordWithToken while the device is unlocked.',
    existingSolutions: 'Android Enterprise MDM tokens, Google Cloud Key Vault.',
    gap: 'No open consumer-owned pre-enrollment standard independent of a single MDM or cloud vendor.',
    hypothesis: 'Pre-enrolling an asymmetric recovery public key during normal unlocked use enables later verifiable ownership without changing the lock screen until invoked.',
    methodology: 'Design enrollment state machine; test on an authorized companion app simulating locked/unlocked states.',
    setup: 'Android Emulator + physical test phone + Room/Keystore.',
    successCriteria: '100% deterministic enrollment proof with zero plaintext secret stored.',
    limitations: 'Does not modify real Android system lock screen without OEM integration.',
  },
  {
    id: 2,
    question: 'Can recovery authorization work without ever storing the original screen-lock PIN?',
    background: 'Storing raw PINs creates catastrophic database-breach and insider-threat risks.',
    existingSolutions: 'Synthetic Password indirection in AOSP; public-key signatures in FIDO2.',
    gap: 'Consumer users still confuse backup passwords with lock-screen credentials.',
    hypothesis: 'An asymmetric recovery key pair + independent threshold escrow secret eliminates any need to store or recover the original PIN.',
    methodology: 'Verify key-derivation graph ensures PIN entropy never appears in desktop, token, or escrow logs.',
    setup: 'Protocol spec audit + unit test scanning serialized payloads.',
    successCriteria: 'Zero correlation between PIN bytes and recovery protocol messages.',
    limitations: 'Requires secure initial key wrapping while unlocked.',
  },
  {
    id: 3,
    question: 'Can a low-cost secure hardware accessory prove possession of a registered recovery identity?',
    background: 'Hardware security keys (YubiKey/FIDO2) prove possession via ECDSA signatures over random challenges.',
    existingSolutions: 'CTAP2 roaming authenticators, smart cards.',
    gap: 'Consumer recovery workflows lack an affordable (<$25), purpose-built recovery token with physical confirmation.',
    hypothesis: 'ESP32-S3 + ATECC608B can execute P-256 challenge-response under 250 ms with zero private-key export.',
    methodology: 'Measure latency, signature validity, and physical presence button enforcement over USB.',
    setup: 'ESP32-S3 dev board, Windows .NET host, ATECC608B breakout.',
    successCriteria: '100/100 valid signatures; 100% rejection of unsigned or replayed challenges.',
    limitations: 'ESP32-S3 alone lacks Common Criteria tamper resistance until paired with a dedicated SE.',
  },
  {
    id: 4,
    question: 'Does k-of-n threshold cryptography measurably improve personal recovery security?',
    background: 'Single recovery codes or single USB keys create single points of failure and theft.',
    existingSolutions: 'Shamir’s Secret Sharing (1979), SLIP-39.',
    gap: 'Usability and operational trade-offs for non-technical Android owners remain under-studied.',
    hypothesis: 'A 2-of-3 quorum (USB token + printed share + rate-limited cloud share) defeats any single stolen factor while tolerating loss of one factor.',
    methodology: 'Test share generation, loss-of-1 recovery, and insufficient-share (1-of-3) cryptographic failure.',
    setup: 'GF(256) implementation in TypeScript/Web Crypto and Kotlin/C#.',
    successCriteria: 'Exact reconstruction with any 2 shares; zero entropy leakage from 1 share.',
    limitations: 'Human error (storing both shares together) nullifies threshold separation.',
  },
  {
    id: 5,
    question: 'Can encrypted backup data be restored through a desktop PC without exposing keys to the PC?',
    background: 'Repair-shop computers are high-risk environments for malware and clipboard sniffing.',
    existingSolutions: 'End-to-end encrypted TLS tunnels, Noise Protocol Framework.',
    gap: 'Standard USB backup tools often terminate decryption on the host computer.',
    hypothesis: 'Ephemeral ECDH end-to-end AEAD encapsulation keeps desktop relay RAM strictly ciphertext-only.',
    methodology: 'Inspect desktop relay buffers and logs during synthetic backup restore.',
    setup: 'Windows .NET relay + Android test app.',
    successCriteria: 'Host memory/disk logs contain zero plaintext markers from test dataset.',
    limitations: 'Cannot defend against compromised endpoints on the unlocked phone itself.',
  },
  {
    id: 6,
    question: 'Can a manufacturer-independent recovery protocol be specified across 13+ Android OEMs?',
    background: 'Samsung, Xiaomi, Tecno/Infinix/itel, Pixel, OPPO, vivo, Motorola, OnePlus customize recovery UIs heavily.',
    existingSolutions: 'FIDO2/CTAP2, Android CDD/CTS.',
    gap: 'Recovery UX and account locks (Google FRP + Mi Account + Samsung Account) remain fragmented.',
    hypothesis: 'A layered transport + attestation spec (DSRP) can abstract vendor-specific account checks behind uniform signed challenge envelopes.',
    methodology: 'Map OEM account requirements against DSRP envelope fields.',
    setup: 'Architecture review across 13 OEM public support specifications.',
    successCriteria: 'Single schema accommodates Google FRP + optional secondary OEM account claim.',
    limitations: 'Requires voluntary OEM adoption or CDD guidance.',
  },
  {
    id: 7,
    question: 'Which Android APIs or HAL interfaces would have to change for real OS lock recovery?',
    background: 'Normal apps cannot invoke IWeaver or mint Gatekeeper AuthTokens.',
    existingSolutions: 'Internal AOSP Weaver HAL, SyntheticPasswordManager.',
    gap: 'No public, owner-controlled recovery slot API exists in Android.',
    hypothesis: 'Minimal change involves a dedicated recovery Weaver slot protected by KeyMint attestation + mandatory cooldown timer.',
    methodology: 'Trace AOSP SyntheticPasswordManager unlock path and document minimal delta.',
    setup: 'AOSP source documentation review.',
    successCriteria: 'Concrete interface proposal with threat-model analysis.',
    limitations: 'Theoretical until validated in an AOSP emulator/ROM build.',
  },
  {
    id: 8,
    question: 'How can a recovery protocol reliably distinguish a genuine owner from a thief holding a stolen phone?',
    background: 'Possession of the physical phone alone proves nothing about ownership.',
    existingSolutions: 'FRP, Apple Stolen Device Protection delays, biometric liveness.',
    gap: 'Thieves may shoulder-surf a PIN before stealing a phone.',
    hypothesis: 'Combining pre-enrolled external hardware possession + secondary share + 48–72h abortable delay sharply reduces successful theft takeover.',
    methodology: 'Red-team scenario modeling (Experiment 7).',
    setup: 'Controlled simulation with attacker/owner role separation.',
    successCriteria: 'Zero single-factor thefts succeed within the cooldown window.',
    limitations: 'Physical coercion or simultaneous theft of all factors cannot be solved purely by cryptography.',
  },
  {
    id: 9,
    question: 'How can a compromised or lost recovery authorization be revoked cleanly?',
    background: 'Lost USB tokens must not remain permanent backdoors.',
    existingSolutions: 'Key rotation, CRL/OCSP, FIDO credential deletion.',
    gap: 'Offline phones cannot receive revocation pushes instantly.',
    hypothesis: 'Monotonic revocation epochs embedded in signed challenges allow immediate invalidation whenever the phone reconnects or uses a higher epoch.',
    methodology: 'Issue epoch N+1 revocation event; replay epoch N signed token.',
    setup: 'Desktop + companion app epoch test harness.',
    successCriteria: '100% rejection of revoked epoch tokens.',
    limitations: 'Air-gapped stolen device retains stale epoch until network or new token check.',
  },
  {
    id: 10,
    question: 'How can brute-force and social-engineering attacks be prevented?',
    background: 'Human-targeted phishing defeats many strong cryptographic schemes.',
    existingSolutions: 'Hardware retry caps (Weaver), phishing-resistant origin binding.',
    gap: 'Support-desk scams exploit urgent lockout panic.',
    hypothesis: 'Strict hardware attempt limits (e.g., max 5 consecutive failures before lockout) + zero plaintext OTP prompts eliminate remote phishing vectors.',
    methodology: 'Automated invalid-signature flood test + UX copy audit.',
    setup: 'Unit tests & desktop host flood script.',
    successCriteria: 'Token locks out cleanly after threshold; zero credential fields in UI.',
    limitations: 'Cannot prevent owners from willingly handing over physical tokens to scammers.',
  },
  {
    id: 11,
    question: 'What is the minimum hardware required for a credible low-cost prototype?',
    background: 'Budget constraints require staged prototyping before custom PCBs.',
    existingSolutions: 'ESP32-S3, Raspberry Pi Pico, STM32, ATECC608B.',
    gap: 'Balancing USB-C ease, TRNG, crypto speed, and under-$30 cost.',
    hypothesis: 'An ESP32-S3 dev board (~$7–$12) suffices for v0.4 protocol validation; adding an ATECC608B breakout (~$15) provides hardware key isolation for v0.5.',
    methodology: 'Compare flash/RAM, USB native stack, crypto libraries, and unit pricing.',
    setup: 'Benchtop BOM evaluation.',
    successCriteria: 'Stable USB CDC/HID framing + ECDSA signing under $30 total.',
    limitations: 'Not FCC/CE certified or production tamper-shielded.',
  },
  {
    id: 12,
    question: 'What is the minimum Android integration required for a real-world consumer pilot?',
    background: 'Full AOSP fork requires deep OEM engineering.',
    existingSolutions: 'Google Play services backup, OEM companion apps.',
    gap: 'Bridging from an authorized app demo to system-level recovery.',
    hypothesis: 'Phase 1 pilot ships purely as an encrypted-app-data recovery + education app; Phase 2 partners with one OEM using a signed recovery HAL module.',
    methodology: 'Define minimum API contract and security audit checklist for OEM pilot.',
    setup: 'Spec document + reference .NET/Kotlin SDK.',
    successCriteria: 'Clear, auditable integration boundary with <10 HAL methods.',
    limitations: 'Adoption depends on OEM business priority and security review.',
  },
];

export const THREAT_MODEL: ThreatEntry[] = [
  {
    attack: 'Stolen Phone Possession',
    capability: 'Physical access to locked Android device only',
    objective: 'Unlock CE storage or wipe and reuse device',
    impact: 'High — personal data & device theft',
    defense: 'FBE + Gatekeeper/Weaver + FRP; phone alone holds 0 of the required 2 recovery shares.',
    residualRisk: 'Low for data extraction; moderate for hardware resale value if OEM parts are harvested.',
  },
  {
    attack: 'Stolen Recovery Accessory (USB Token)',
    capability: 'Physical access to DroidRescue USB token only',
    objective: 'Trigger unauthorized recovery on target phone',
    impact: 'Medium — 1 factor compromised',
    defense: 'Threshold 2-of-3 quorum requires a second independent share + owner revocation epoch.',
    residualRisk: 'Low if owner revokes token quickly and protects remaining shares.',
  },
  {
    attack: 'Compromised Desktop Computer',
    capability: 'Malware / keylogger / RAM scraping on Windows host',
    objective: 'Steal recovery keys, plaintext backups, or PIN',
    impact: 'Critical if unencrypted relay used',
    defense: 'Host acts strictly as blind E2EE relay (ephemeral ECDH + AES-GCM); zero PINs/keys sent to PC.',
    residualRisk: 'Denial of service (malware blocks relay) or phishing overlay if user ignores SAS check.',
  },
  {
    attack: 'Malicious USB Device (BadUSB)',
    capability: 'Attacker substitutes fake USB accessory',
    objective: 'Spoof hardware token or inject HID keystrokes',
    impact: 'High if phone trusts unsigned USB IDs',
    defense: 'Mutual ECDSA attestation with pre-pinned token public key; unauthenticated USB IDs rejected.',
    residualRisk: 'HID injection on unlocked devices remains an OS-level physical-port risk.',
  },
  {
    attack: 'Replay Attack',
    capability: 'Captured previous valid signed USB/network packet',
    objective: 'Re-submit old authorization to reopen recovery',
    impact: 'High if nonces omitted',
    defense: 'Fresh 256-bit CSPRNG challenge nonce per session + monotonic epoch + 120s TTL.',
    residualRisk: 'Negligible with strict server/device nonce tracking.',
  },
  {
    attack: 'Credential Phishing',
    capability: 'Fake website mimicking DroidRescue or Google',
    objective: 'Trick owner into typing PIN, password, or OTP',
    impact: 'Critical',
    defense: 'DroidRescue never renders PIN/password/OTP fields; HTTPS allowlist validation for official links.',
    residualRisk: 'Users leaving the app and visiting spoofed external search results.',
  },
  {
    attack: 'Recovery Identity Theft',
    capability: 'Attacker obtains secondary share or cloud account',
    objective: 'Meet threshold quorum remotely',
    impact: 'High',
    defense: 'Physical hardware token required + 48–72h abortable delay notification.',
    residualRisk: 'Collusion between physical thief and compromised cloud account.',
  },
  {
    attack: 'Social Engineering',
    capability: 'Caller pretending to be phone support agent',
    objective: 'Convince owner to approve recovery or share codes',
    impact: 'High',
    defense: 'Physical button presence on token + clear plain-language warnings + cooldown period.',
    residualRisk: 'Human coercion remains outside purely technical controls.',
  },
  {
    attack: 'Brute-Force Attempts',
    capability: 'Automated high-speed challenge guessing',
    objective: 'Guess recovery secret or PIN',
    impact: 'Medium-High',
    defense: '256-bit asymmetric keys (infeasible to guess) + hardware retry counter lockouts.',
    residualRisk: 'Low for high-entropy shares; depends on proper TRNG seeding.',
  },
  {
    attack: 'Firmware Modification',
    capability: 'Flashing tampered code onto USB recovery token',
    objective: 'Extract stored share or bypass presence button',
    impact: 'Critical on unprotected dev boards',
    defense: 'Production requires Secure Boot, flash encryption, and ATECC/SE key isolation (v0.5+).',
    residualRisk: 'High on unhardened ESP32-S3 dev boards (acceptable strictly in lab prototype).',
  },
  {
    attack: 'Supply-Chain Compromise',
    capability: 'Tampered SDK, dependency, or pre-shipped token',
    objective: 'Insert weak RNG or backdoor keys',
    impact: 'Critical',
    defense: 'Signed reproducible builds, pinned Gradle hashes, on-device key generation at user setup.',
    residualRisk: 'Requires ongoing third-party security audits before consumer release.',
  },
  {
    attack: 'Unauthorized Recovery Request',
    capability: 'Legitimate-looking request without owner intent',
    objective: 'Silently reset or enroll a shadow recovery token',
    impact: 'High',
    defense: 'Adding/rotating recovery tokens requires primary LSKF while unlocked + audit log entry.',
    residualRisk: 'Low if OS protects recovery-enrollment API strictly behind primary unlock.',
  },
];

export const LAB_EQUIPMENT: LabEquipment[] = [
  {
    item: 'Windows 10/11 PC + Android Studio Ladybug + JDK 17',
    stage: 'v0.1 – v0.2',
    estimatedUsd: '$0 (existing)',
    purpose: 'Compile Android app, .NET desktop prototype, run Emulator and unit tests.',
    requiredNow: true,
  },
  {
    item: 'Dedicated authorized test Android phone (factory-resettable)',
    stage: 'v0.2 – v0.5',
    estimatedUsd: '$0 (spare phone)',
    purpose: 'Run companion app and USB tests safely — never test on someone else’s locked phone.',
    requiredNow: true,
  },
  {
    item: 'Quality braided USB-C data cable (not charge-only)',
    stage: 'v0.2 – v0.5',
    estimatedUsd: '$5 – $10',
    purpose: 'Reliable ADB debugging (authorized test device) and ESP32-S3 serial/USB communication.',
    requiredNow: true,
  },
  {
    item: 'ESP32-S3 DevKitC / Xiao ESP32-S3 board (native USB)',
    stage: 'v0.4',
    estimatedUsd: '$7 – $14',
    purpose: 'Low-cost hardware prototype for DSRP challenge-response and presence button.',
    requiredNow: false,
  },
  {
    item: 'ATECC608B (or similar) I²C Secure Element breakout + jumper wires',
    stage: 'v0.5',
    estimatedUsd: '$15 – $25',
    purpose: 'Non-exportable hardware P-256 key storage and hardware TRNG (optional upgrade after v0.4).',
    requiredNow: false,
  },
  {
    item: 'Tactile push button + small breadboard + resistor',
    stage: 'v0.4',
    estimatedUsd: '$3 – $6',
    purpose: 'Physical owner-presence confirmation on USB recovery token.',
    requiredNow: false,
  },
];

export const LAB_EXPERIMENTS: LabExperiment[] = [
  {
    id: 'exp-1',
    number: 1,
    title: 'Authorized Device Compatibility Baseline',
    objective: 'Catalog exactly which hardware/OS fields an unprivileged Android app can legitimately read across Emulator and test phone(s) without dangerous permissions.',
    equipment: 'Windows PC, Android Studio Emulator, optional unlocked test phone, USB-C data cable.',
    procedure: [
      'Open AndroidManifest.xml and confirm zero privileged permissions are declared.',
      'Run the DroidRescue Android prototype on an Android 14/15 Emulator and on your unlocked test device.',
      'Record Build.MANUFACTURER, Build.MODEL, Build.VERSION.RELEASE, Build.VERSION.SDK_INT, and whether Keystore StrongBox is reported.',
      'Compare results against the 13-brand compatibility catalog.',
    ],
    expectedResult: 'App accurately reports manufacturer, model, and API level while reporting StrongBox availability honestly (true on flagship SE, false on TEE-only or emulator).',
    criteria: '100% accurate match with Settings → About Phone; zero permission prompts.',
    failureConditions: 'App crashes on older API 23+ emulator or requests unnecessary runtime permissions.',
    safety: 'Never connect or probe another person’s locked device.',
  },
  {
    id: 'exp-2',
    number: 2,
    title: 'Authenticated USB Communication Framing',
    objective: 'Prove reliable, framed, integrity-checked message exchange between the Windows .NET DSRP host and ESP32-S3 USB board (no bypass logic).',
    equipment: 'Windows PC, ESP32-S3 board, USB-C data cable.',
    procedure: [
      'Flash the v0.4 ESP32-S3 prototype firmware (dsrp-ecosystem/firmware-esp32s3/).',
      'Run the Windows .NET console host (dsrp-ecosystem/desktop-windows/).',
      'Send 50 sequential ping/challenge frames and record round-trip latency and CRC/SHA-256 verification.',
      'Disconnect cable mid-session and confirm clean timeout recovery.',
    ],
    expectedResult: 'All 50 frames verified cleanly; disconnect produces a safe error message with zero stale session tokens.',
    criteria: '0 corrupted frames accepted; average latency <150 ms; clean reconnect.',
    failureConditions: 'Unframed buffer overflow, hanging port handle, or silent error swallowing.',
    safety: 'Use standard 5V USB power only; verify wiring before powering any breakout.',
  },
  {
    id: 'exp-3',
    number: 3,
    title: 'Owner Verification & Enrollment State Machine',
    objective: 'Demonstrate pre-enrollment of a synthetic recovery identity (public key + 2-of-3 shares) inside the controlled companion app.',
    equipment: 'Android Emulator / test phone, synthetic test data.',
    procedure: [
      'Generate an ECDSA P-256 recovery key pair inside the Web Crypto Workbench or Android Keystore.',
      'Split a random 256-bit recovery key into 3 shares (threshold = 2).',
      'Export the simulated token share and verify no plaintext PIN is collected anywhere.',
      'Attempt recovery with 1 share (must fail), then with 2 different share combinations (must succeed).',
    ],
    expectedResult: '1 share yields zero usable key; any 2 of 3 shares reconstruct the exact SHA-256 key fingerprint.',
    criteria: '3/3 valid pair combinations match; 3/3 single shares rejected.',
    failureConditions: 'Key mismatch, hardcoded secret, or PIN input field present.',
    safety: 'Use synthetic keys only — never enter real personal passwords or wallet seeds.',
  },
  {
    id: 'exp-4',
    number: 4,
    title: 'Cryptographic Security: Replay, Tamper & Expiry',
    objective: 'Verify that DSRP rejects replayed signatures, modified challenge bytes, expired sessions, and revoked epochs.',
    equipment: 'Browser Protocol Workbench or Windows .NET DSRP test suite.',
    procedure: [
      'Execute a valid handshake and capture the signed response payload.',
      'Re-submit the exact same response (Replay test).',
      'Flip 1 bit/character in the payload nonce (Tamper test).',
      'Advance session clock past TTL (Expiry test).',
    ],
    expectedResult: 'All 3 malicious cases are deterministically rejected with explicit failure reasons.',
    criteria: '100% rejection across replay, tamper, and expiry test cases.',
    failureConditions: 'Any modified, replayed, or expired payload returns VALID.',
    safety: 'Run strictly in isolated lab workbench.',
  },
  {
    id: 'exp-5',
    number: 5,
    title: 'End-to-End Controlled Recovery & Theft-Rejection Simulation',
    objective: 'Simulate forgetting a credential in a controlled app (not the real Android OS lock screen) and verify both legitimate recovery and unauthorized theft rejection.',
    equipment: 'Android test app, Windows .NET host, simulated USB token.',
    procedure: [
      'Lock a synthetic encrypted note inside the companion demo vault.',
      'Simulate attacker holding only the phone (0 shares) → confirm rejection.',
      'Simulate attacker holding only the USB token (1 share) → confirm rejection.',
      'Execute legitimate owner flow (2-of-3 shares + valid fresh ECDSA challenge) → confirm vault unlocks.',
    ],
    expectedResult: 'Zero unauthorized unlocks; legitimate owner decrypts the synthetic note cleanly.',
    criteria: '100% audit log fidelity; plaintext absent from desktop relay logs.',
    failureConditions: 'Any 0-share or 1-share unlock succeeds, or desktop log leaks plaintext.',
    safety: 'Never attempt to alter or reset the real device lock screen during this test.',
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    version: 'v0.1',
    months: 'Months 1–2',
    title: 'Research Foundation & Threat Model',
    deliverables: ['Complete DSRP spec', 'Prior-art search log', 'Experiment 1 compatibility baseline', 'Lab notebook setup'],
    gateCriteria: 'All 12 research questions documented; zero unverified bypass claims.',
  },
  {
    version: 'v0.2',
    months: 'Months 3–4',
    title: 'Android App Prototype',
    deliverables: ['Build & run DroidRescue Kotlin/Compose app', 'On-device Keystore demo vault', 'Accessibility & contrast QA'],
    gateCriteria: 'Debug APK installs cleanly on unlocked test phone; Experiment 1 passed.',
  },
  {
    version: 'v0.3',
    months: 'Months 5–6',
    title: 'Windows Desktop Relay Prototype',
    deliverables: ['.NET 8 DSRP console/UI host', 'Blind ECDH relay tests', 'Signed session audit logs'],
    gateCriteria: 'Zero plaintext leak in host RAM/log inspection; Experiment 4 passed.',
  },
  {
    version: 'v0.4',
    months: 'Months 7–8',
    title: 'ESP32-S3 USB Hardware Prototype',
    deliverables: ['USB-C framed firmware', 'Physical presence button', 'Optional ATECC608B secure-element wiring'],
    gateCriteria: 'Experiment 2 passes 50/50 verified frames with clean disconnect recovery.',
  },
  {
    version: 'v0.5',
    months: 'Months 9–10',
    title: 'Integrated Controlled Prototype',
    deliverables: ['App + Desktop + USB token flow', '2-of-3 Shamir threshold escrow demo', 'Revocation epoch tests'],
    gateCriteria: 'Experiment 5 passes end-to-end with 100% theft-scenario rejection.',
  },
  {
    version: 'v1.0',
    months: 'Months 11–12',
    title: 'Research Demonstrator & OEM Briefing',
    deliverables: ['Complete test evidence report', 'Independent security review prep', 'University/OEM partnership deck', 'IP filing consultation'],
    gateCriteria: 'Reproducible demo packaged for academic review or OEM pilot discussion.',
  },
];

export const OFFICIAL_CITATIONS: SourceCitation[] = [
  {
    title: 'Android Security: Verified Boot (AVB)',
    publisher: 'Android Open Source Project (Google)',
    type: 'Official Spec',
    year: '2025',
    url: 'https://source.android.com/docs/security/features/verifiedboot',
  },
  {
    title: 'File-Based Encryption (FBE) & Direct Boot',
    publisher: 'Android Open Source Project (Google)',
    type: 'Official Spec',
    year: '2025',
    url: 'https://source.android.com/docs/security/features/encryption/file-based',
  },
  {
    title: 'Hardware-Backed Keystore, KeyMint & StrongBox',
    publisher: 'Android Open Source Project (Google)',
    type: 'Official Spec',
    year: '2025',
    url: 'https://source.android.com/docs/security/features/keystore',
  },
  {
    title: 'Authentication: Gatekeeper & Weaver HAL',
    publisher: 'Android Open Source Project (Google)',
    type: 'Official Spec',
    year: '2025',
    url: 'https://source.android.com/docs/security/features/authentication',
  },
  {
    title: 'Android Credential Manager & Passkeys',
    publisher: 'Android Developers (Google)',
    type: 'Official Spec',
    year: '2025',
    url: 'https://developer.android.com/identity/sign-in/credential-manager',
  },
  {
    title: 'FIDO Alliance / CTAP2 & Passkey Specifications',
    publisher: 'FIDO Alliance',
    type: 'Standard',
    year: '2024',
    url: 'https://fidoalliance.org/specifications/',
  },
  {
    title: 'W3C Web Authentication (WebAuthn Level 2)',
    publisher: 'W3C',
    type: 'Standard',
    year: '2021',
    url: 'https://www.w3.org/TR/webauthn-2/',
  },
  {
    title: 'How to Share a Secret (Communications of the ACM, Vol. 22, No. 11)',
    publisher: 'Adi Shamir / ACM',
    type: 'Research Paper',
    year: '1979',
    url: 'https://dl.acm.org/doi/10.1145/359168.359176',
  },
  {
    title: 'SLIP-0039: Shamir’s Secret-Sharing for Mnemonic Codes',
    publisher: 'SatoshiLabs',
    type: 'Standard',
    year: '2019',
    url: 'https://github.com/satoshilabs/slips/blob/master/slip-0039.md',
  },
  {
    title: 'Cannot Unlock Your Android Device & Factory Reset Help',
    publisher: 'Google Support',
    type: 'Official Spec',
    year: '2026',
    url: 'https://support.google.com/android/answer/7663172',
  },
  {
    title: 'Reset Your Android Device to Factory Settings',
    publisher: 'Google Support',
    type: 'Official Spec',
    year: '2026',
    url: 'https://support.google.com/android/answer/6088915',
  },
  {
    title: 'Patent Cooperation Treaty (PCT) International Filing Pathway',
    publisher: 'World Intellectual Property Organization (WIPO)',
    type: 'IP / Governance',
    year: '2025',
    url: 'https://www.wipo.int/pct/en/',
  },
];

export const IP_AND_BUSINESS_NOTES = {
  ipStrategy: [
    'Keep a dated, immutable laboratory notebook (Git commits + timestamped notes) recording every original DSRP hypothesis, diagram, and test result.',
    'Do NOT publicly publish the novel technical details of a claimable invention before consulting a qualified patent attorney if filing for protection.',
    'In Ethiopia, patent and utility-model filings are handled through the Ethiopian Intellectual Property Authority (EIPA); for international protection across OEM hubs, discuss the WIPO Patent Cooperation Treaty (PCT) national-phase pathway with a licensed IP professional.',
    'Perform a formal prior-art search covering Google Patents, USPTO, EPO, WIPO PATENTSCOPE, IEEE Xplore, and ACM DL — never claim "first in the world" prior to a professional search.',
    'Separate open-source reference protocol code (e.g., Apache 2.0 to encourage OEM review) from proprietary hardware/cloud certification services.',
  ],
  commercialization: [
    {
      partner: 'Smartphone OEMs (Samsung, Xiaomi, Transsion/Tecno/Infinix/itel, OPPO, vivo)',
      model: 'Per-device protocol licensing or reference HAL integration',
      value: 'Reduces customer-lockout support costs and e-waste while keeping strong security.',
    },
    {
      partner: 'Authorized Repair & Service Centers',
      model: 'Annual diagnostic & companion-relay software license',
      value: 'Standardizes legitimate owner-verified recovery without touching risky bypass tools.',
    },
    {
      partner: 'Hardware Accessory Manufacturing',
      model: 'Certified DSRP USB-C recovery token sales',
      value: 'Affordable physical recovery key ($15–$35 retail) paired with threshold escrow UX.',
    },
    {
      partner: 'Enterprise & Insurance Providers',
      model: 'Fleet recovery orchestration licensing',
      value: 'Lowers catastrophic device replacement and lost-data insurance claims.',
    },
  ],
};

export const FIRST_TASK_TODAY = {
  title: 'Start Today (Cost: $0, Time: 30–45 Minutes)',
  summary:
    'Run the live Web Crypto Protocol Workbench inside this Research Lab, then execute Experiment 1 (Baseline Device Compatibility) on your Windows PC + Android Studio.',
  steps: [
    'Open the "Protocol Lab" tab here in DroidRescue and click "Run Valid Handshake", then test Replay, Tamper, and 2-of-3 Share Reconstruction to see real cryptography working.',
    'Download the full research & prototype bundle ZIP (includes Android Kotlin app + Windows .NET 8 DSRP host + ESP32-S3 firmware + full DSRP spec).',
    'Create a private Git repository named droidrescue-research to timestamp your lab notebook and test logs from Day 1.',
    'Record your own phone’s Manufacturer, Model, Android Version, and Security Patch Date in the Experiment 1 notes panel below.',
  ],
};
