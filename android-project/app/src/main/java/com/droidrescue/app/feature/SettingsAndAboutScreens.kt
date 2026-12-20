package com.droidrescue.app.feature

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.material3.Button
import androidx.compose.material3.FilterChip
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.droidrescue.app.core.components.SafetyNoticeCard
import com.droidrescue.app.domain.model.ThemeMode
import com.droidrescue.app.domain.model.UserPreferences

@Composable
fun SettingsScreen(
    preferences: UserPreferences,
    onThemeChange: (ThemeMode) -> Unit,
    onLargeTextChange: (Boolean) -> Unit,
    onReducedMotionChange: (Boolean) -> Unit,
    onOpenAbout: () -> Unit,
    onClearData: () -> Unit
) {
    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        item { Text("Settings", style = MaterialTheme.typography.headlineMedium) }

        item {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text("Appearance", style = MaterialTheme.typography.titleMedium)
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    ThemeMode.entries.forEach { mode ->
                        FilterChip(
                            selected = preferences.themeMode == mode,
                            onClick = { onThemeChange(mode) },
                            label = { Text(mode.name.lowercase().replaceFirstChar { it.uppercase() }) }
                        )
                    }
                }
            }
        }

        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Column(modifier = Modifier.weight(1f)) {
                    Text("Enhanced Readability", style = MaterialTheme.typography.titleMedium)
                    Text("Prefer larger text scaling across guides", style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
                Switch(checked = preferences.largeTextPreferred, onCheckedChange = onLargeTextChange)
            }
        }

        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Column(modifier = Modifier.weight(1f)) {
                    Text("Reduced Motion", style = MaterialTheme.typography.titleMedium)
                    Text("Minimize screen transition animations", style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
                Switch(checked = preferences.reducedMotion, onCheckedChange = onReducedMotionChange)
            }
        }

        item { HorizontalDivider() }

        item {
            SafetyNoticeCard(
                title = "Privacy First",
                body = "DroidRescue stores only harmless preferences, bookmarks, and step progress locally on your device. No accounts, analytics, or credentials are collected."
            )
        }

        item {
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                Button(onClick = onOpenAbout, modifier = Modifier.fillMaxWidth()) {
                    Text("About, Disclaimer & Privacy Policy")
                }
                OutlinedButton(onClick = onClearData, modifier = Modifier.fillMaxWidth()) {
                    Text("Reset Local Bookmarks & Preferences")
                }
            }
        }
    }
}

@Composable
fun AboutDisclaimerScreen() {
    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item {
            Text("About DroidRescue v1.0", style = MaterialTheme.typography.headlineMedium)
            Text("Recover Access. Restore Control.", style = MaterialTheme.typography.titleMedium, color = MaterialTheme.colorScheme.primary)
        }
        item {
            SafetyNoticeCard(
                title = "Disclaimer & Limitations",
                body = "DroidRescue is an educational guidance app only. It cannot decrypt encrypted storage, recover forgotten PINs/passwords/patterns, or bypass Factory Reset Protection (FRP). Recovery outcomes and data preservation are never guaranteed."
            )
        }
        item {
            Text(
                "Privacy Policy: DroidRescue v1.0 operates offline without requesting dangerous Android permissions, Device Administrator access, Accessibility Service access, or internet tracking. External links open only after strict HTTPS domain validation.",
                style = MaterialTheme.typography.bodyLarge,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
        }
    }
}
