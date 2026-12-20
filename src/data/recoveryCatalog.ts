import type {
  CableCapabilityItem,
  ManufacturerEntry,
  RecoveryGuide,
} from '../types/recovery';

export const ASSETS = {
  logo: '/src/assets/images/droidrescue_logo_1797764468293.jpg',
  hero: '/src/assets/images/hero_recovery_device_1797764468608.jpg',
  cable: '/src/assets/images/cable_companion_guide_1797764468578.jpg',
  reset: '/src/assets/images/factory_reset_shield_1797764467051.jpg',
};

export const OFFICIAL_URLS = {
  googleAccountRecovery: 'https://accounts.google.com/signin/recovery',
  androidUnlockHelp: 'https://support.google.com/android/answer/7663172',
  androidFactoryReset: 'https://support.google.com/android/answer/6088915',
  googleFindMyDevice: 'https://www.google.com/android/find/',
};

export const VERIFIED_DATE = '2026-12-20';

export const ANDROID_VERSIONS = [
  'Android 15',
  'Android 14',
  'Android 13',
  'Android 12',
  'Android 11',
  'Android 10',
  'Android 9 or earlier',
];

export const MANUFACTURERS: ManufacturerEntry[] = [
  {
    id: 'samsung',
    name: 'Samsung Galaxy',
    modelFamilies: 'Galaxy S, A, Z Fold/Flip, M, Tab',
    supportedVersions: 'Android 10 – 15',
    portalUrl: 'https://www.samsung.com/us/support/',
    verificationStatus: 'general_portal',
    caveat:
      'One UI recovery menus vary by model and region. Verify your exact Galaxy model on Samsung Support before performing any reset.',
  },
  {
    id: 'pixel',
    name: 'Google Pixel',
    modelFamilies: 'Pixel 4 – Pixel 9 Series, Pixel Tablet',
    supportedVersions: 'Android 11 – 15',
    portalUrl: OFFICIAL_URLS.androidFactoryReset,
    verificationStatus: 'verified_official',
    caveat:
      'Google’s official Android factory reset and unlock guidance applies directly to supported Pixel phones.',
  },
  {
    id: 'xiaomi',
    name: 'Xiaomi',
    modelFamilies: 'Xiaomi 12–15 Series, Mi Series, Pad',
    supportedVersions: 'Android 10 – 15',
    portalUrl: 'https://www.mi.com/global/support/',
    verificationStatus: 'general_portal',
    caveat:
      'HyperOS and MIUI may also enforce Mi Account verification after a reset alongside Google FRP.',
  },
  {
    id: 'redmi',
    name: 'Redmi',
    modelFamilies: 'Redmi Note, A, C, Turbo Series',
    supportedVersions: 'Android 10 – 15',
    portalUrl: 'https://www.mi.com/global/support/',
    verificationStatus: 'general_portal',
    caveat:
      'Uses the official Xiaomi/Redmi portal. Confirm both your Google Account and any Mi Account credentials before resetting.',
  },
  {
    id: 'poco',
    name: 'POCO',
    modelFamilies: 'POCO F, X, M, C Series',
    supportedVersions: 'Android 10 – 15',
    portalUrl: 'https://www.po.co/global/service/',
    verificationStatus: 'general_portal',
    caveat:
      'Model-specific steps vary by regional firmware. Always check POCO’s official global service portal.',
  },
  {
    id: 'tecno',
    name: 'Tecno',
    modelFamilies: 'Camon, Spark, Pova, Phantom',
    supportedVersions: 'Android 10 – 15',
    portalUrl: 'https://www.tecno-mobile.com/support/',
    verificationStatus: 'general_portal',
    caveat:
      'HiOS recovery menus differ across chipsets. Model-specific instructions are not yet verified inside DroidRescue; use Tecno’s official support portal or Carlcare service.',
  },
  {
    id: 'infinix',
    name: 'Infinix',
    modelFamilies: 'Note, Hot, Zero, Smart, GT',
    supportedVersions: 'Android 10 – 15',
    portalUrl: 'https://www.infinixmobility.com/support/',
    verificationStatus: 'general_portal',
    caveat:
      'XOS instructions vary by exact model. Never download unofficial firmware or bypass utilities from untrusted sites.',
  },
  {
    id: 'itel',
    name: 'itel',
    modelFamilies: 'A, P, S, Vision Series',
    supportedVersions: 'Android 9 – 14',
    portalUrl: 'https://www.itel-life.com/support',
    verificationStatus: 'general_portal',
    caveat:
      'Model-specific guides are unverified. Consult the official itel support portal or authorized service center with proof of purchase.',
  },
  {
    id: 'oppo',
    name: 'OPPO',
    modelFamilies: 'Find, Reno, A, F Series',
    supportedVersions: 'Android 10 – 15',
    portalUrl: 'https://support.oppo.com/',
    verificationStatus: 'general_portal',
    caveat:
      'ColorOS lock screen recovery and service verification differ by region.',
  },
  {
    id: 'vivo',
    name: 'vivo',
    modelFamilies: 'X, V, Y, T Series',
    supportedVersions: 'Android 10 – 15',
    portalUrl: 'https://www.vivo.com/en/support',
    verificationStatus: 'general_portal',
    caveat:
      'Funtouch OS and OriginOS reset options depend on regional firmware release.',
  },
  {
    id: 'motorola',
    name: 'Motorola',
    modelFamilies: 'Edge, Moto G, Razr, Moto E',
    supportedVersions: 'Android 10 – 15',
    portalUrl: 'https://en-us.support.motorola.com/',
    verificationStatus: 'general_portal',
    caveat:
      'Verify exact carrier or unlocked variant documentation on Motorola’s official support portal.',
  },
  {
    id: 'oneplus',
    name: 'OnePlus',
    modelFamilies: 'OnePlus 8–13, Nord, Open',
    supportedVersions: 'Android 10 – 15',
    portalUrl: 'https://service.oneplus.com/',
    verificationStatus: 'general_portal',
    caveat:
      'OxygenOS recovery menus depend on software release and region.',
  },
  {
    id: 'other',
    name: 'Other Android',
    modelFamilies: 'Nokia, Sony, Honor, Asus, Lenovo, Realme',
    supportedVersions: 'Android 6.0 – 15+',
    portalUrl: OFFICIAL_URLS.androidUnlockHelp,
    verificationStatus: 'general_portal',
    caveat:
      'Use Google’s official Android unlock guide first, then locate your manufacturer’s verified HTTPS support site.',
  },
];

export const CABLE_CAPABILITIES: CableCapabilityItem[] = [
  {
    title: 'Bypass lock screen PIN, pattern, or password',
    supported: false,
    summary: 'Blocked by Android hardware-backed encryption',
    details:
      'No legitimate app or USB-C phone-to-phone cable can unlock, guess, disable, or strip a forgotten screen lock on a modern Android device.',
  },
  {
    title: 'Read or rescue encrypted files while locked',
    supported: false,
    summary: 'Keys remain locked until primary credential is entered',
    details:
      'Android File-Based Encryption keeps photos, messages, and app data unreadable over USB until the owner legitimately unlocks the screen.',
  },
  {
    title: 'Remove Google Account / FRP verification',
    supported: false,
    summary: 'Anti-theft protection cannot be bypassed via cable',
    details:
      'Factory Reset Protection (FRP) requires signing in with a previously associated Google Account after a reset. Cables and ADB tools cannot legally disable it.',
  },
  {
    title: 'Power / charge a locked phone during recovery',
    supported: true,
    summary: 'Safe reverse charging over USB-C',
    details:
      'If the locked device has a dead battery and you have no wall adapter, connecting a second USB-C phone can supply emergency power so it can boot or complete official recovery.',
  },
  {
    title: 'Second-screen companion while recovering',
    supported: true,
    summary: 'No cable required for instructions or Find My Device',
    details:
      'Use a working phone to run DroidRescue, open accounts.google.com/signin/recovery, or manage your own locked phone through Google Find My Device.',
  },
  {
    title: 'Enter a KNOWN PIN on a broken touchscreen (OTG)',
    supported: true,
    summary: 'Only works when you already remember your credential',
    details:
      'If the touch digitizer is cracked and unresponsive — but you DO remember your PIN or password — a USB-C adapter and wired USB keyboard can sometimes type it in.',
  },
  {
    title: 'Post-reset data transfer between two phones',
    supported: true,
    summary: 'Works ONLY after legitimate reset & account verification',
    details:
      'Once both phones are unlocked and signed in, a USB-C cable works seamlessly with official tools like Google Pixel Data Transfer or Samsung Smart Switch to restore backups.',
  },
];

const CORE_GUIDES: RecoveryGuide[] = [
  {
    id: 'core-pin',
    title: 'Forgotten Screen PIN Recovery',
    summary:
      'Understand why Android cannot reveal a forgotten PIN, check safe available unlock options, and follow the official reset path if needed.',
    category: 'pin',
    categoryLabel: 'Forgotten PIN',
    manufacturerId: 'all',
    manufacturerName: 'All Android Devices',
    modelFamily: 'Phones & Tablets',
    supportedAndroidVersions: 'Android 6.0 – 15+',
    officialUrl: OFFICIAL_URLS.androidUnlockHelp,
    officialLinkLabel: 'Google Android Unlock Help',
    verificationStatus: 'verified_official',
    lastVerifiedDate: VERIFIED_DATE,
    caveat:
      'DroidRescue cannot reveal, guess, or remove a forgotten PIN. Android protects lock screens with hardware-backed encryption.',
    isOfflineReady: true,
    steps: [
      {
        order: 1,
        title: 'Wait out temporary lockout timers',
        instruction:
          'After several incorrect attempts, Android temporarily locks PIN entry. Wait for the countdown to finish before trying any PIN you genuinely remember.',
      },
      {
        order: 2,
        title: 'Check if biometric unlock is still offered',
        instruction:
          'If your phone has NOT restarted recently and less than 72 hours have passed since your last PIN unlock, fingerprint or face unlock may still be accepted on some Android versions.',
        safetyNote: 'After a reboot, Android always requires the primary PIN, pattern, or password.',
      },
      {
        order: 3,
        title: 'Verify cloud backups from a second device',
        instruction:
          'Before considering any reset, sign into Google Photos, Google Drive, or your manufacturer cloud from another phone or computer to confirm what data is already safely backed up.',
      },
      {
        order: 4,
        title: 'Follow official Android reset guidance if locked out',
        instruction:
          'If you cannot recall the PIN, Google’s official guidance explains how to erase the device via Find My Device or official recovery options. Local unbacked-up data will be permanently erased.',
        safetyNote: 'Factory Reset Protection (FRP) will ask for the previously synced Google Account.',
      },
    ],
  },
  {
    id: 'core-pattern',
    title: 'Forgotten Pattern Recovery',
    summary:
      'Learn why modern Android removed the legacy “Forgot Pattern” shortcut and how to regain access safely through official support.',
    category: 'pattern',
    categoryLabel: 'Forgotten Pattern',
    manufacturerId: 'all',
    manufacturerName: 'All Android Devices',
    modelFamily: 'Phones & Tablets',
    supportedAndroidVersions: 'Android 6.0 – 15+',
    officialUrl: OFFICIAL_URLS.androidUnlockHelp,
    officialLinkLabel: 'Google Android Unlock Help',
    verificationStatus: 'verified_official',
    lastVerifiedDate: VERIFIED_DATE,
    caveat:
      'Modern Android (5.0+) does not include a universal “Forgot Pattern” reset button on the lock screen.',
    isOfflineReady: true,
    steps: [
      {
        order: 1,
        title: 'Clean the display and trace calmly',
        instruction:
          'Smudges or moisture can register unintended pattern dots. Wipe the screen dry and test patterns you genuinely remember without hitting wipe limits.',
      },
      {
        order: 2,
        title: 'Know the Android 4.x vs modern Android difference',
        instruction:
          'Very old Android 4.x devices allowed resetting a pattern with a Gmail login. On modern Android, no app, code, or cable can bypass a pattern without erasing encrypted user data.',
      },
      {
        order: 3,
        title: 'Check manufacturer account portals',
        instruction:
          'Confirm on your manufacturer’s official support site whether your specific model supports remote erase through an existing manufacturer account (such as Samsung Find).',
      },
      {
        order: 4,
        title: 'Prepare for Factory Reset if necessary',
        instruction:
          'Review the Factory Reset Preparation warning and confirm you can sign into your linked Google Account before starting an official reset.',
      },
    ],
  },
  {
    id: 'core-password',
    title: 'Forgotten Password Guidance',
    summary:
      'Safe recovery guidance for alphanumeric lock-screen passwords without exposing credentials or using risky third-party tools.',
    category: 'password',
    categoryLabel: 'Forgotten Password',
    manufacturerId: 'all',
    manufacturerName: 'All Android Devices',
    modelFamily: 'Phones & Tablets',
    supportedAndroidVersions: 'Android 6.0 – 15+',
    officialUrl: OFFICIAL_URLS.androidUnlockHelp,
    officialLinkLabel: 'Android Cannot Unlock Device',
    verificationStatus: 'verified_official',
    lastVerifiedDate: VERIFIED_DATE,
    caveat:
      'Never install desktop tools claiming to crack or remove Android lock-screen passwords over USB. They cannot bypass modern encryption legitimately.',
    isOfflineReady: true,
    steps: [
      {
        order: 1,
        title: 'Double-check capitalization and keyboard layout',
        instruction:
          'Passwords are case-sensitive. Check Shift/Caps Lock, special characters, trailing spaces, or accidentally switched language keyboards.',
      },
      {
        order: 2,
        title: 'Screen cracked but you KNOW the password?',
        instruction:
          'If only touch input is broken and you remember your password, connect a wired USB keyboard through a USB-C OTG adapter to type it. This does not bypass forgotten passwords.',
      },
      {
        order: 3,
        title: 'Test your Google Account sign-in first',
        instruction:
          'Use a trusted computer or working phone to confirm you can access your Google Account before deciding on a device reset.',
      },
      {
        order: 4,
        title: 'Use official reset or authorized service',
        instruction:
          'Proceed with Google’s official Android reset guide or bring proof of purchase to your manufacturer’s authorized service center.',
      },
    ],
  },
  {
    id: 'core-google',
    title: 'Google Account Recovery',
    summary:
      'Official verification practices to recover the Google Account linked to your locked Android phone before or after a factory reset.',
    category: 'google',
    categoryLabel: 'Google Account',
    manufacturerId: 'all',
    manufacturerName: 'Google Account',
    modelFamily: 'All Android & Web',
    supportedAndroidVersions: 'All Android versions',
    officialUrl: OFFICIAL_URLS.googleAccountRecovery,
    officialLinkLabel: 'accounts.google.com/signin/recovery',
    verificationStatus: 'verified_official',
    lastVerifiedDate: VERIFIED_DATE,
    caveat:
      'Never enter your Google password, 2-step verification codes (OTP), or backup codes into DroidRescue or any unofficial recovery app.',
    isOfflineReady: true,
    steps: [
      {
        order: 1,
        title: 'Start from a familiar device and Wi-Fi network',
        instruction:
          'Open Google’s official recovery page using a browser, laptop, or home Wi-Fi network that previously accessed this Google Account.',
      },
      {
        order: 2,
        title: 'Provide accurate ownership verification details',
        instruction:
          'Keep your recovery email, recovery phone number, and approximate last remembered password ready to respond honestly to Google’s verification prompts.',
      },
      {
        order: 3,
        title: 'Respect post-change security cooldowns',
        instruction:
          'After resetting a Google password, Android Factory Reset Protection may enforce a 24–72 hour waiting period before the new password is accepted on a freshly reset phone.',
      },
      {
        order: 4,
        title: 'Keep original proof of purchase handy',
        instruction:
          'If online account recovery fails, contact the phone manufacturer’s official support team with your invoice or receipt showing the device IMEI/serial.',
      },
    ],
  },
  {
    id: 'core-reset',
    title: 'Factory Reset Preparation & Warning',
    summary:
      'Review permanent data-loss warnings, backup checks, and Factory Reset Protection (FRP) requirements before following an official reset.',
    category: 'reset',
    categoryLabel: 'Factory Reset Prep',
    manufacturerId: 'all',
    manufacturerName: 'All Android Devices',
    modelFamily: 'Phones & Tablets',
    supportedAndroidVersions: 'Android 6.0 – 15+',
    officialUrl: OFFICIAL_URLS.androidFactoryReset,
    officialLinkLabel: 'Google Factory Reset Guide',
    verificationStatus: 'verified_official',
    lastVerifiedDate: VERIFIED_DATE,
    caveat:
      'A factory reset permanently erases local data that has not been backed up. It is NOT a way to bypass Factory Reset Protection (FRP).',
    requiresResetWarning: true,
    isOfflineReady: true,
    steps: [
      {
        order: 1,
        title: 'Understand permanent local data loss',
        instruction:
          'All photos, videos, downloads, messages, and app data saved solely in internal storage will be erased permanently. DroidRescue cannot decrypt or recover erased files.',
        safetyNote: 'Cloud-synced data (Google Photos, Contacts, Drive) remains in your online account.',
      },
      {
        order: 2,
        title: 'Charge battery above 50% (or stay plugged in)',
        instruction:
          'An interruption from a dead battery during a reset can prevent Android from booting cleanly. Keep the phone connected to power.',
      },
      {
        order: 3,
        title: 'Confirm access to the previously synced Google Account',
        instruction:
          'After erasing, Android requires the Google Account previously used on the phone to verify legitimate ownership (FRP).',
      },
      {
        order: 4,
        title: 'Follow official manufacturer instructions',
        instruction:
          'Use Google’s official reset documentation or your manufacturer’s verified support portal for model-specific steps.',
      },
    ],
  },
  {
    id: 'core-post-reset',
    title: 'Post-Reset Setup & Ownership Verification',
    summary:
      'Complete legitimate account verification and safely restore backups after performing an official factory reset.',
    category: 'post_reset',
    categoryLabel: 'Post-Reset Setup',
    manufacturerId: 'all',
    manufacturerName: 'All Android Devices',
    modelFamily: 'Phones & Tablets',
    supportedAndroidVersions: 'Android 6.0 – 15+',
    officialUrl: OFFICIAL_URLS.androidFactoryReset,
    officialLinkLabel: 'Official Android Setup Help',
    verificationStatus: 'verified_official',
    lastVerifiedDate: VERIFIED_DATE,
    caveat:
      'If you reset your Google password within the past 72 hours, wait for the security cooldown if Android prompts you.',
    isOfflineReady: true,
    steps: [
      {
        order: 1,
        title: 'Join a stable Wi-Fi network',
        instruction:
          'Choose your language and connect to a reliable Wi-Fi network so ownership verification can complete cleanly.',
      },
      {
        order: 2,
        title: 'Complete Google Account (FRP) verification',
        instruction:
          'Sign in with the Google Account previously synced on the phone. This standard security check protects lost or stolen devices.',
      },
      {
        order: 3,
        title: 'Restore from cloud backup or cable transfer',
        instruction:
          'Now that the phone is legitimately unlocked, you can restore from Google One / manufacturer cloud or use a USB-C cable with official setup wizards.',
      },
      {
        order: 4,
        title: 'Set up safer backup recovery options',
        instruction:
          'Record your new screen lock safely, verify your recovery phone/email in Google Account settings, and enable automatic cloud backup.',
      },
    ],
  },
  {
    id: 'core-cable',
    title: 'Phone-to-Phone Cable: Capabilities & Limits',
    summary:
      'Clear, honest breakdown of what a USB-C cable connecting two Android phones can and cannot do during device recovery.',
    category: 'cable',
    categoryLabel: 'Phone-to-Phone Cable',
    manufacturerId: 'all',
    manufacturerName: 'All Android Devices',
    modelFamily: 'USB-C / OTG Capable',
    supportedAndroidVersions: 'Android 6.0 – 15+',
    officialUrl: OFFICIAL_URLS.androidUnlockHelp,
    officialLinkLabel: 'Official Android Security Help',
    verificationStatus: 'verified_official',
    lastVerifiedDate: VERIFIED_DATE,
    caveat:
      'Connecting a phone-to-phone cable cannot bypass lock screens, pull encrypted files from a locked device, or disable FRP.',
    isOfflineReady: true,
    steps: [
      {
        order: 1,
        title: 'Supply emergency charging to a locked device',
        instruction:
          'A USB-C to USB-C cable can safely pass battery power from a working phone to a dead locked phone so you can power it on for official recovery.',
      },
      {
        order: 2,
        title: 'Use the working phone as your recovery companion',
        instruction:
          'Keep DroidRescue open on your working phone while visiting Google Account Recovery or Find My Device. No data cable is needed for this step.',
      },
      {
        order: 3,
        title: 'Broken touch screen + known PIN? Use OTG keyboard',
        instruction:
          'Only if you already know your PIN or password, plugging a wired USB keyboard into a USB-C OTG adapter can help enter it when touch input fails.',
      },
      {
        order: 4,
        title: 'Transfer data by cable ONLY after unlocking',
        instruction:
          'After an official reset and FRP verification, connect both unlocked phones by USB-C cable to restore data with Samsung Smart Switch or Google Pixel Data Transfer.',
      },
    ],
  },
];

const MANUFACTURER_GUIDES: RecoveryGuide[] = MANUFACTURERS.map((mfg) => ({
  id: `mfg-${mfg.id}`,
  title: `${mfg.name} Official Recovery Portal`,
  summary: `Verified support portal entry for ${mfg.name} (${mfg.modelFamilies}). Check exact model procedures directly on the manufacturer website.`,
  category: 'reset',
  categoryLabel: 'Manufacturer Portal',
  manufacturerId: mfg.id,
  manufacturerName: mfg.name,
  modelFamily: mfg.modelFamilies,
  supportedAndroidVersions: mfg.supportedVersions,
  officialUrl: mfg.portalUrl,
  officialLinkLabel: `${mfg.name} Official Support`,
  verificationStatus: mfg.verificationStatus,
  lastVerifiedDate: VERIFIED_DATE,
  caveat: mfg.caveat,
  requiresResetWarning: true,
  isOfflineReady: true,
  steps: [
    {
      order: 1,
      title: `Confirm your exact ${mfg.name} model`,
      instruction: `Check your original box, purchase receipt, or back label for the exact ${mfg.name} model code and regional variant before following any guide.`,
    },
    {
      order: 2,
      title: `Open the validated ${mfg.name} HTTPS portal`,
      instruction:
        'Follow the official link below rather than unofficial blogs, video hacks, or paid unlock software.',
    },
    {
      order: 3,
      title: 'Check backups and account locks',
      instruction:
        'Ensure you understand local data loss and can verify your previously synced Google Account (and any manufacturer account such as Samsung or Mi Account).',
    },
    {
      order: 4,
      title: 'Visit authorized service support if needed',
      instruction: `If you cannot access your account or the device refuses to boot normally, take proof of ownership to an authorized ${mfg.name} service center.`,
    },
  ],
}));

export const ALL_GUIDES: RecoveryGuide[] = [...CORE_GUIDES, ...MANUFACTURER_GUIDES];

export const PRIMARY_CATEGORY_CARDS = [
  {
    id: 'core-pin',
    title: 'Forgotten PIN',
    subtitle: 'Supported checks, biometrics, and official reset paths',
    category: 'pin' as const,
  },
  {
    id: 'core-pattern',
    title: 'Forgotten Pattern',
    subtitle: 'Why modern Android removed pattern shortcuts & what works',
    category: 'pattern' as const,
  },
  {
    id: 'core-password',
    title: 'Forgotten Password',
    subtitle: 'Safe alphanumeric recovery without risky bypass tools',
    category: 'password' as const,
  },
  {
    id: 'core-google',
    title: 'Google Account',
    subtitle: 'Ownership verification via accounts.google.com',
    category: 'google' as const,
  },
];
