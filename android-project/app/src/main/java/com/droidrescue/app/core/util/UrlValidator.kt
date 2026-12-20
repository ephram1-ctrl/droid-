package com.droidrescue.app.core.util

import android.net.Uri

/**
 * Validates external URLs strictly before launching Custom Tabs or a browser intent.
 * Only HTTPS URLs on known official Google or Android manufacturer support domains are allowed.
 */
object UrlValidator {

    private val allowedDomains = setOf(
        "accounts.google.com",
        "support.google.com",
        "www.google.com",
        "myaccount.google.com",
        "samsung.com",
        "www.samsung.com",
        "account.samsung.com",
        "findmymobile.samsung.com",
        "smartthingsfind.samsung.com",
        "mi.com",
        "www.mi.com",
        "po.co",
        "www.po.co",
        "tecno-mobile.com",
        "www.tecno-mobile.com",
        "infinixmobility.com",
        "www.infinixmobility.com",
        "itel-life.com",
        "www.itel-life.com",
        "support.oppo.com",
        "oppo.com",
        "www.oppo.com",
        "vivo.com",
        "www.vivo.com",
        "motorola.com",
        "www.motorola.com",
        "en-us.support.motorola.com",
        "oneplus.com",
        "www.oneplus.com",
        "service.oneplus.com",
        "android.com",
        "www.android.com"
    )

    fun isSafeOfficialUrl(rawUrl: String): Boolean {
        if (rawUrl.isBlank()) return false
        return try {
            val uri = Uri.parse(rawUrl.trim())
            val scheme = uri.scheme?.lowercase() ?: return false
            val host = uri.host?.lowercase() ?: return false
            if (scheme != "https") return false
            allowedDomains.any { domain -> host == domain || host.endsWith(".$domain") }
        } catch (_: Exception) {
            false
        }
    }

    /** Pure-JVM overload for unit testing without Robolectric. */
    fun isSafeOfficialUrlJvm(rawUrl: String): Boolean {
        if (rawUrl.isBlank()) return false
        return try {
            val parsed = java.net.URI(rawUrl.trim())
            val scheme = parsed.scheme?.lowercase() ?: return false
            val host = parsed.host?.lowercase() ?: return false
            if (scheme != "https") return false
            allowedDomains.any { domain -> host == domain || host.endsWith(".$domain") }
        } catch (_: Exception) {
            false
        }
    }
}
