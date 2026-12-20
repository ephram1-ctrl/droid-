package com.droidrescue.app.core.util

import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.widget.Toast
import androidx.browser.customtabs.CustomTabsIntent
import com.droidrescue.app.R

object ExternalLinkLauncher {

    fun openOfficialUrl(context: Context, url: String) {
        if (!UrlValidator.isSafeOfficialUrl(url)) {
            Toast.makeText(context, R.string.official_link_error, Toast.LENGTH_LONG).show()
            return
        }
        val uri = Uri.parse(url)
        try {
            val customTabsIntent = CustomTabsIntent.Builder()
                .setShowTitle(true)
                .build()
            customTabsIntent.launchUrl(context, uri)
        } catch (_: Exception) {
            try {
                val browserIntent = Intent(Intent.ACTION_VIEW, uri).apply {
                    addCategory(Intent.CATEGORY_BROWSABLE)
                }
                context.startActivity(browserIntent)
            } catch (_: Exception) {
                Toast.makeText(context, R.string.no_browser_found, Toast.LENGTH_LONG).show()
            }
        }
    }

    fun copyUrl(context: Context, label: String, url: String) {
        val clipboard = context.getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
        clipboard.setPrimaryClip(ClipData.newPlainText(label, url))
        Toast.makeText(context, R.string.link_copied, Toast.LENGTH_SHORT).show()
    }

    fun shareGuide(context: Context, title: String, summary: String, officialUrl: String) {
        val shareText = buildString {
            appendLine(title)
            appendLine()
            appendLine(summary)
            if (UrlValidator.isSafeOfficialUrl(officialUrl)) {
                appendLine()
                append("Official resource: ")
                append(officialUrl)
            }
        }
        val sendIntent = Intent(Intent.ACTION_SEND).apply {
            putExtra(Intent.EXTRA_SUBJECT, title)
            putExtra(Intent.EXTRA_TEXT, shareText)
            type = "text/plain"
        }
        context.startActivity(Intent.createChooser(sendIntent, "Share DroidRescue guide"))
    }
}
