package com.droidrescue.app.data.local

import com.droidrescue.app.domain.model.RecoveryCategory
import com.droidrescue.app.domain.model.RecoveryGuide
import com.droidrescue.app.domain.model.RecoveryStep
import com.droidrescue.app.domain.model.VerificationStatus

/**
 * Curated offline-first recovery catalog.
 * Only verified official Google and manufacturer support URLs are included.
 * Never fabricates model-specific button combos or lock-bypass instructions.
 */
object GuideSeedData {

    const val GOOGLE_ACCOUNT_RECOVERY_URL = "https://accounts.google.com/signin/recovery"
    const val ANDROID_UNLOCK_HELP_URL = "https://support.google.com/android/answer/7663172"
    const val ANDROID_FACTORY_RESET_URL = "https://support.google.com/android/answer/6088915"
    private const val VERIFIED_DATE = "2026-12-20"

    val manufacturers = listOf(
        "samsung" to "Samsung Galaxy",
        "pixel" to "Google Pixel",
        "xiaomi" to "Xiaomi",
        "redmi" to "Redmi",
        "poco" to "POCO",
        "tecno" to "Tecno",
        "infinix" to "Infinix",
        "itel" to "itel",
        "oppo" to "OPPO",
        "vivo" to "vivo",
        "motorola" to "Motorola",
        "oneplus" to "OnePlus",
        "other" to "Other Android"
    )

    val allGuides: List<RecoveryGuide> = listOf(
        RecoveryGuide(
            id = "core-pin",
            title = "Forgotten Screen PIN Recovery",
            summary = "Understand why Android cannot reveal a forgotten PIN, check safe available unlock options, and follow the official reset path if needed.",
            category = RecoveryCategory.FORGOTTEN_PIN,
            manufacturerId = "all",
            manufacturerName = "All Android Devices",
            modelFamily = "Phones & Tablets",
            supportedAndroidVersions = "Android 6.0 – 15+",
            officialUrl = ANDROID_UNLOCK_HELP_URL,
            officialLinkLabel = "Google Android Unlock Help",
            verificationStatus = VerificationStatus.VERIFIED_OFFICIAL,
            lastVerifiedDate = VERIFIED_DATE,
            caveat = "DroidRescue cannot reveal, guess, or remove a screen PIN. Modern Android protects screen locks with hardware-backed encryption.",
            steps = listOf(
                RecoveryStep(1, "Wait out temporary lockouts", "After repeated wrong attempts, Android pauses new guesses. Wait until the timer expires and calmly retry any PIN you genuinely remember."),
                RecoveryStep(2, "Check biometric availability", "After a reboot or 72 hours idle, Android requires your primary PIN. If the phone has not rebooted, an enrolled fingerprint or face unlock may still be accepted when prompted."),
                RecoveryStep(3, "Confirm cloud backup status", "From another device, sign into Google Photos, Google Drive, or your manufacturer cloud to check what data was already backed up before deciding on a reset."),
                RecoveryStep(4, "Open official Android guidance", "If you still cannot unlock the device, use Google's official Find My Device / reset guidance. Local data that was not backed up may be permanently erased.", "Factory Reset Protection (FRP) will ask for a Google account previously signed into the device.")
            )
        ),
        RecoveryGuide(
            id = "core-pattern",
            title = "Forgotten Pattern Recovery",
            summary = "Learn why modern Android removed the legacy 'Forgot Pattern' shortcut and how to regain use of your phone legitimately.",
            category = RecoveryCategory.FORGOTTEN_PATTERN,
            manufacturerId = "all",
            manufacturerName = "All Android Devices",
            modelFamily = "Phones & Tablets",
            supportedAndroidVersions = "Android 6.0 – 15+",
            officialUrl = ANDROID_UNLOCK_HELP_URL,
            officialLinkLabel = "Google Android Help Center",
            verificationStatus = VerificationStatus.VERIFIED_OFFICIAL,
            lastVerifiedDate = VERIFIED_DATE,
            caveat = "Android 5.0 and newer do not offer a universal 'Forgot Pattern' reset button on the lock screen.",
            steps = listOf(
                RecoveryStep(1, "Trace likely patterns gently", "Make sure the screen is clean and dry. Avoid exceeding attempt limits unnecessarily, especially on devices configured to wipe after repeated failures."),
                RecoveryStep(2, "Understand modern Android rules", "Older Android 4.x phones offered a Gmail pattern reset option. On modern Android, no app or cable can bypass the pattern without erasing encrypted user data."),
                RecoveryStep(3, "Check manufacturer account tools", "Verify whether your manufacturer's official support page lists an account-based remote erase or authorized service center inspection option."),
                RecoveryStep(4, "Prepare for official reset if needed", "Review the Factory Reset Preparation guide before erasing your device, and make sure you know the associated Google Account email and password.")
            )
        ),
        RecoveryGuide(
            id = "core-password",
            title = "Forgotten Password Guidance",
            summary = "Structured recovery guidance for alphanumeric lock-screen passwords without exposing credentials or using unsafe third-party tools.",
            category = RecoveryCategory.FORGOTTEN_PASSWORD,
            manufacturerId = "all",
            manufacturerName = "All Android Devices",
            modelFamily = "Phones & Tablets",
            supportedAndroidVersions = "Android 6.0 – 15+",
            officialUrl = ANDROID_UNLOCK_HELP_URL,
            officialLinkLabel = "Android Cannot Unlock Device",
            verificationStatus = VerificationStatus.VERIFIED_OFFICIAL,
            lastVerifiedDate = VERIFIED_DATE,
            caveat = "Avoid software that promises to 'crack' or 'strip' your lock screen password over USB. Such tools often carry malware or cause data loss.",
            steps = listOf(
                RecoveryStep(1, "Check keyboard layout and caps", "Alphanumeric passwords are case-sensitive. Verify Shift/Caps Lock, punctuation, and whether an unintended language keyboard is active."),
                RecoveryStep(2, "Broken screen? Try a USB keyboard", "If you DO know your password and only the touchscreen is broken, a USB-C hub with a wired keyboard can help type it. This does not bypass forgotten passwords."),
                RecoveryStep(3, "Recover your Google Account first", "If you suspect you will need a factory reset, verify you can still sign into your Google Account on another trusted device first."),
                RecoveryStep(4, "Use authorized reset or service support", "Follow your manufacturer's official support portal or visit an authorized service center with proof of purchase.")
            )
        ),
        RecoveryGuide(
            id = "core-google",
            title = "Google Account Recovery",
            summary = "Official verification guidance for recovering the Google Account tied to your Android phone before or after a reset.",
            category = RecoveryCategory.GOOGLE_ACCOUNT,
            manufacturerId = "all",
            manufacturerName = "Google Account",
            modelFamily = "All Android & Web",
            supportedAndroidVersions = "All Android versions",
            officialUrl = GOOGLE_ACCOUNT_RECOVERY_URL,
            officialLinkLabel = "accounts.google.com/signin/recovery",
            verificationStatus = VerificationStatus.VERIFIED_OFFICIAL,
            lastVerifiedDate = VERIFIED_DATE,
            caveat = "Never share your Google password, 2-step verification codes, or recovery codes with DroidRescue or any third-party app.",
            steps = listOf(
                RecoveryStep(1, "Use a familiar device and network", "Open Google's official recovery page from a browser, home Wi-Fi network, or computer you previously used with that account."),
                RecoveryStep(2, "Verify your ownership details", "Answer prompts accurately using your recovery email, recovery phone number, or last remembered password."),
                RecoveryStep(3, "Handle 24–72 hour password changes", "If you reset your Google password, some devices enforce a short security cooldown before allowing post-reset FRP verification."),
                RecoveryStep(4, "Keep proof of purchase ready", "If account access cannot be restored online, contact your device manufacturer's authorized support with your original purchase receipt.")
            )
        ),
        RecoveryGuide(
            id = "core-reset",
            title = "Factory Reset Preparation & Warning",
            summary = "Understand permanent local data loss, backup checks, and Factory Reset Protection (FRP) before performing an official reset.",
            category = RecoveryCategory.FACTORY_RESET,
            manufacturerId = "all",
            manufacturerName = "All Android Devices",
            modelFamily = "Phones & Tablets",
            supportedAndroidVersions = "Android 6.0 – 15+",
            officialUrl = ANDROID_FACTORY_RESET_URL,
            officialLinkLabel = "Google Factory Reset Guide",
            verificationStatus = VerificationStatus.VERIFIED_OFFICIAL,
            lastVerifiedDate = VERIFIED_DATE,
            caveat = "A factory reset permanently erases local data not backed up and does NOT bypass Factory Reset Protection (FRP).",
            requiresResetWarning = true,
            steps = listOf(
                RecoveryStep(1, "Acknowledge permanent local data loss", "Photos, messages, downloaded files, and app data stored only on the phone will be erased permanently after a factory reset.", "DroidRescue cannot decrypt or recover erased data."),
                RecoveryStep(2, "Charge battery above 50%", "Keep the phone connected to a reliable charger throughout the reset to prevent power loss."),
                RecoveryStep(3, "Confirm your Google Account access", "After resetting, Android requires the previously synced Google Account to prove ownership (Factory Reset Protection)."),
                RecoveryStep(4, "Follow official manufacturer reset steps", "Check your device manufacturer's verified support documentation for the safe reset sequence on your exact model.")
            )
        ),
        RecoveryGuide(
            id = "core-cable",
            title = "Phone-to-Phone Cable: What Works & Limits",
            summary = "Honest explanation of what a USB-C phone-to-phone cable can and cannot do when recovering a locked Android device.",
            category = RecoveryCategory.CABLE_COMPANION,
            manufacturerId = "all",
            manufacturerName = "All Android Devices",
            modelFamily = "USB-C / OTG Capable",
            supportedAndroidVersions = "Android 6.0 – 15+",
            officialUrl = ANDROID_UNLOCK_HELP_URL,
            officialLinkLabel = "Official Android Security Help",
            verificationStatus = VerificationStatus.VERIFIED_OFFICIAL,
            lastVerifiedDate = VERIFIED_DATE,
            caveat = "A phone-to-phone USB cable CANNOT bypass a lock screen, read encrypted files, or remove FRP on a locked phone.",
            steps = listOf(
                RecoveryStep(1, "Power / charge transfer only while locked", "You can connect a working phone to a locked phone using a USB-C cable to supply emergency battery charge so the locked device can stay powered during official recovery."),
                RecoveryStep(2, "Second-screen recovery companion", "Keep DroidRescue open on your working phone while viewing official guides, opening Google Account recovery, or locating the device with Google Find My Device."),
                RecoveryStep(3, "Broken touchscreen + known PIN (OTG keyboard)", "If the screen cannot register touches AND you already know your PIN/password, a USB-C adapter with a wired keyboard lets you enter your own credential safely."),
                RecoveryStep(4, "Post-reset data restore over cable", "ONLY after the phone is legitimately reset and unlocked can a USB-C cable transfer backed-up data between devices using official setup tools (e.g., Samsung Smart Switch or Pixel Setup).")
            )
        ),
        RecoveryGuide(
            id = "core-post-reset",
            title = "Post-Reset Setup & Verification",
            summary = "Verify ownership cleanly, sign back into your Google Account, and restore backed-up data after an official factory reset.",
            category = RecoveryCategory.POST_RESET,
            manufacturerId = "all",
            manufacturerName = "All Android Devices",
            modelFamily = "Phones & Tablets",
            supportedAndroidVersions = "Android 6.0 – 15+",
            officialUrl = ANDROID_FACTORY_RESET_URL,
            officialLinkLabel = "Official Android Setup Help",
            verificationStatus = VerificationStatus.VERIFIED_OFFICIAL,
            lastVerifiedDate = VERIFIED_DATE,
            caveat = "If you changed your Google password recently, wait 24–72 hours if prompted during Factory Reset Protection.",
            steps = listOf(
                RecoveryStep(1, "Connect to reliable Wi-Fi", "Complete initial language selection and join a trusted Wi-Fi network before signing in."),
                RecoveryStep(2, "Complete FRP account verification", "Enter the Google Account email and password previously synced on this phone. This is normal anti-theft protection."),
                RecoveryStep(3, "Restore cloud or cable backups", "Choose your most recent Google One / manufacturer cloud backup or follow the guided cable transfer wizard from a second unlocked device."),
                RecoveryStep(4, "Create a memorable backup plan", "Store your new screen lock carefully and enable automatic cloud backups plus recovery email/phone numbers.")
            )
        ),
        manufacturerGuide("mfg-samsung", "samsung", "Samsung Galaxy", "Galaxy S / A / Z / Tab", "Android 10 – 15", "https://www.samsung.com/us/support/", "Samsung official support portal. Model-specific reset menus vary by One UI version; verify your exact model on Samsung Support."),
        manufacturerGuide("mfg-pixel", "pixel", "Google Pixel", "Pixel 4 – Pixel 9 Series", "Android 11 – 15", "https://support.google.com/android/answer/6088915", "Google's official Android factory reset and recovery guide applies directly to supported Pixel devices."),
        manufacturerGuide("mfg-xiaomi", "xiaomi", "Xiaomi", "Xiaomi Series / Mi", "Android 10 – 15", "https://www.mi.com/global/support/", "General Xiaomi support portal. Mi Account and HyperOS / MIUI recovery requirements vary by region."),
        manufacturerGuide("mfg-redmi", "redmi", "Redmi", "Redmi Note / A / C Series", "Android 10 – 15", "https://www.mi.com/global/support/", "General Xiaomi/Redmi support portal. Confirm whether Mi Account verification is also active on your device."),
        manufacturerGuide("mfg-poco", "poco", "POCO", "POCO F / X / M / C Series", "Android 10 – 15", "https://www.po.co/global/service/", "General POCO official service portal. Exact model documentation may vary by market."),
        manufacturerGuide("mfg-tecno", "tecno", "Tecno", "Camon / Spark / Pova / Phantom", "Android 10 – 15", "https://www.tecno-mobile.com/support/", "General Tecno official support portal. HiOS recovery steps are not universally identical across models; confirm via Carlcare/Tecno."),
        manufacturerGuide("mfg-infinix", "infinix", "Infinix", "Note / Hot / Zero / Smart", "Android 10 – 15", "https://www.infinixmobility.com/support/", "General Infinix official support portal. XOS models vary by chipset; never rely on unofficial flash files."),
        manufacturerGuide("mfg-itel", "itel", "itel", "A / P / S / Vision Series", "Android 9 – 14", "https://www.itel-life.com/support", "General itel official support portal. Contact authorized service support for unverified model-specific reset instructions."),
        manufacturerGuide("mfg-oppo", "oppo", "OPPO", "Find / Reno / A / F Series", "Android 10 – 15", "https://support.oppo.com/", "General OPPO official support portal. ColorOS lock recovery and data loss caveats apply."),
        manufacturerGuide("mfg-vivo", "vivo", "vivo", "X / V / Y / T Series", "Android 10 – 15", "https://www.vivo.com/en/support", "General vivo official support portal. Funtouch OS / OriginOS procedures vary by country."),
        manufacturerGuide("mfg-motorola", "motorola", "Motorola", "Edge / Moto G / Razr", "Android 10 – 15", "https://en-us.support.motorola.com/", "General Motorola official support portal. Confirm exact model family before following reset instructions."),
        manufacturerGuide("mfg-oneplus", "oneplus", "OnePlus", "OnePlus Flagship / Nord", "Android 10 – 15", "https://service.oneplus.com/", "General OnePlus official service portal. OxygenOS recovery menus depend on software release."),
        manufacturerGuide("mfg-other", "other", "Other Android", "Nokia / Sony / Honor / Asus / Lenovo", "Android 6.0 – 15+", "https://support.google.com/android/answer/7663172", "If your brand is not listed above, use Google's general Android help guide and visit your manufacturer's official HTTPS support portal.")
    )

    private fun manufacturerGuide(
        id: String,
        mfgId: String,
        mfgName: String,
        modelFamily: String,
        versions: String,
        url: String,
        caveat: String
    ) = RecoveryGuide(
        id = id,
        title = "$mfgName Official Recovery Portal",
        summary = "Official support entry point for $mfgName ($modelFamily). Verify model-specific instructions directly with the manufacturer.",
        category = RecoveryCategory.FACTORY_RESET,
        manufacturerId = mfgId,
        manufacturerName = mfgName,
        modelFamily = modelFamily,
        supportedAndroidVersions = versions,
        officialUrl = url,
        officialLinkLabel = "$mfgName Support",
        verificationStatus = if (mfgId == "pixel") VerificationStatus.VERIFIED_OFFICIAL else VerificationStatus.GENERAL_PORTAL,
        lastVerifiedDate = VERIFIED_DATE,
        caveat = caveat,
        requiresResetWarning = true,
        steps = listOf(
            RecoveryStep(1, "Verify your exact model name", "Check the box, purchase receipt, or back housing to confirm your exact $mfgName model and regional variant."),
            RecoveryStep(2, "Open the official $mfgName support page", "Use the validated official HTTPS link below rather than third-party blogs or unverified bypass tools."),
            RecoveryStep(3, "Review backup & FRP requirements", "Ensure you understand local data loss and have access to your previously synced Google Account."),
            RecoveryStep(4, "Contact authorized service if needed", "If account verification fails or the device is unresponsive, visit an authorized $mfgName service center with proof of ownership.")
        )
    )
}
