package com.droidrescue.app.domain.model

enum class RecoveryCategory(val id: String, val title: String, val shortSubtitle: String) {
    FORGOTTEN_PIN("pin", "Forgotten PIN", "Supported checks, biometrics, and reset paths"),
    FORGOTTEN_PATTERN("pattern", "Forgotten Pattern", "Modern Android rules and official support"),
    FORGOTTEN_PASSWORD("password", "Forgotten Password", "Safe recovery steps without bypasses"),
    GOOGLE_ACCOUNT("google", "Google Account", "Ownership checks and account recovery"),
    FACTORY_RESET("reset", "Factory Reset Prep", "Data loss warnings, backups, and FRP"),
    POST_RESET("post_reset", "Post-Reset Setup", "Sign-in verification and restore guidance"),
    CABLE_COMPANION("cable", "Phone-to-Phone Cable", "What USB-C cables can and cannot do")
}

enum class VerificationStatus(val label: String) {
    VERIFIED_OFFICIAL("Verified Official Resource"),
    GENERAL_PORTAL("General Manufacturer Portal")
}

enum class ThemeMode(val label: String) {
    DARK("Deep Navy (Default)"),
    LIGHT("High-Contrast Light"),
    SYSTEM("Follow System")
}

data class RecoveryStep(
    val order: Int,
    val title: String,
    val instruction: String,
    val safetyNote: String? = null
)

data class RecoveryGuide(
    val id: String,
    val title: String,
    val summary: String,
    val category: RecoveryCategory,
    val manufacturerId: String,
    val manufacturerName: String,
    val modelFamily: String,
    val supportedAndroidVersions: String,
    val officialUrl: String,
    val officialLinkLabel: String,
    val verificationStatus: VerificationStatus,
    val lastVerifiedDate: String,
    val caveat: String,
    val steps: List<RecoveryStep>,
    val isOfflineReady: Boolean = true,
    val requiresResetWarning: Boolean = false
)

data class UserPreferences(
    val hasCompletedOnboarding: Boolean = false,
    val themeMode: ThemeMode = ThemeMode.DARK,
    val largeTextPreferred: Boolean = false,
    val reducedMotion: Boolean = false,
    val languageTag: String = "en",
    val selectedManufacturerId: String = "samsung",
    val selectedModelFamily: String = "",
    val selectedAndroidVersion: String = "Android 14"
)
