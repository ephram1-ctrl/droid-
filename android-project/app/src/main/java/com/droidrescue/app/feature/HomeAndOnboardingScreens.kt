package com.droidrescue.app.feature

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.outlined.ArrowForward
import androidx.compose.material.icons.outlined.Cable
import androidx.compose.material.icons.outlined.CloudSync
import androidx.compose.material.icons.outlined.Devices
import androidx.compose.material.icons.outlined.Gesture
import androidx.compose.material.icons.outlined.Password
import androidx.compose.material.icons.outlined.Pin
import androidx.compose.material.icons.outlined.RestartAlt
import androidx.compose.material3.Button
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.unit.dp
import com.droidrescue.app.core.components.SafetyNoticeCard

@Composable
fun OnboardingScreen(onContinue: () -> Unit) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(24.dp),
        verticalArrangement = Arrangement.SpaceBetween
    ) {
        Column(verticalArrangement = Arrangement.spacedBy(16.dp)) {
            Spacer(modifier = Modifier.height(24.dp))
            Text("DroidRescue", style = MaterialTheme.typography.displaySmall, color = MaterialTheme.colorScheme.primary)
            Text("Recover Access. Restore Control.", style = MaterialTheme.typography.titleLarge)
            Text(
                "DroidRescue is a legitimate recovery education assistant for owners who forgot a screen PIN, pattern, or password, " +
                    "or need Google Account recovery and factory reset preparation.",
                style = MaterialTheme.typography.bodyLarge,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
            SafetyNoticeCard(
                title = "Clear Safety Boundaries",
                body = "This app never bypasses lock screens or FRP, never asks for passwords or OTP codes, and never accesses another device over USB."
            )
        }
        Button(
            onClick = onContinue,
            modifier = Modifier
                .fillMaxWidth()
                .height(52.dp)
        ) {
            Text("Start Recovery Assistant")
        }
    }
}

@Composable
fun HomeScreen(
    onOpenGuide: (String) -> Unit,
    onOpenDevices: () -> Unit,
    onOpenCableGuide: () -> Unit,
    onOpenResetWarning: () -> Unit,
    onOpenSearch: () -> Unit
) {
    val primaryCategories = listOf(
        Triple("core-pin", "Forgotten PIN", Icons.Outlined.Pin to "Supported checks, biometrics, and official paths"),
        Triple("core-pattern", "Forgotten Pattern", Icons.Outlined.Gesture to "Modern Android rules and official support"),
        Triple("core-password", "Forgotten Password", Icons.Outlined.Password to "Official recovery steps without bypasses"),
        Triple("core-google", "Google Account", Icons.Outlined.CloudSync to "Ownership verification and account recovery")
    )

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item {
            Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                Text("DroidRescue", style = MaterialTheme.typography.displaySmall)
                Text(
                    "Recover Access. Restore Control.",
                    style = MaterialTheme.typography.bodyLarge,
                    color = MaterialTheme.colorScheme.primary
                )
            }
        }

        item {
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                Button(onClick = onOpenDevices, modifier = Modifier.weight(1f)) {
                    Icon(Icons.Outlined.Devices, contentDescription = null, modifier = Modifier.size(18.dp))
                    Spacer(Modifier.size(6.dp))
                    Text("Select Device")
                }
                OutlinedButton(onClick = onOpenSearch, modifier = Modifier.weight(1f)) {
                    Text("Search Guides")
                }
            }
        }

        item {
            Text(
                "Recovery Categories",
                style = MaterialTheme.typography.titleMedium,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
                modifier = Modifier.padding(top = 6.dp)
            )
        }

        items(primaryCategories) { (guideId, title, iconAndSub) ->
            RecoveryCategoryCard(
                title = title,
                subtitle = iconAndSub.second,
                icon = iconAndSub.first,
                onClick = { onOpenGuide(guideId) }
            )
        }

        item {
            RecoveryCategoryCard(
                title = "Phone-to-Phone Cable Reality",
                subtitle = "What a USB-C cable can legally do (power, companion, post-reset transfer)",
                icon = Icons.Outlined.Cable,
                onClick = onOpenCableGuide
            )
        }

        item {
            RecoveryCategoryCard(
                title = "Factory Reset Preparation",
                subtitle = "Read data-loss warning, backup checks, and FRP requirements first",
                icon = Icons.Outlined.RestartAlt,
                onClick = onOpenResetWarning
            )
        }

        item {
            SafetyNoticeCard(
                title = "No Credentials Collected",
                body = "DroidRescue never asks for your PIN, pattern, Google password, or verification codes. All guides work offline."
            )
        }
    }
}

@Composable
private fun RecoveryCategoryCard(
    title: String,
    subtitle: String,
    icon: ImageVector,
    onClick: () -> Unit
) {
    Surface(
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick),
        shape = MaterialTheme.shapes.medium,
        color = MaterialTheme.colorScheme.surfaceVariant,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = 0.7f))
    ) {
        Row(
            modifier = Modifier.padding(16.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            Icon(
                imageVector = icon,
                contentDescription = null,
                tint = MaterialTheme.colorScheme.primary,
                modifier = Modifier.size(26.dp)
            )
            Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(2.dp)) {
                Text(title, style = MaterialTheme.typography.titleMedium)
                Text(subtitle, style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
            Icon(
                imageVector = Icons.AutoMirrored.Outlined.ArrowForward,
                contentDescription = null,
                tint = MaterialTheme.colorScheme.onSurfaceVariant,
                modifier = Modifier.size(20.dp)
            )
        }
    }
}
