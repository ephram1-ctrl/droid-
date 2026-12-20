package com.droidrescue.app.core.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import com.droidrescue.app.domain.model.ThemeMode

private val DarkColors = darkColorScheme(
    primary = CyanElectric,
    onPrimary = NavyDeep,
    primaryContainer = CyanContainer,
    onPrimaryContainer = CyanSoft,
    secondary = CyanSoft,
    onSecondary = NavyDeep,
    background = NavyDeep,
    onBackground = TextLightPrimary,
    surface = NavySurface,
    onSurface = TextLightPrimary,
    surfaceVariant = NavyCard,
    onSurfaceVariant = TextLightSecondary,
    outline = NavyOutline,
    error = DangerRose,
    errorContainer = DangerContainerDark
)

private val LightColors = lightColorScheme(
    primary = LightAccent,
    onPrimary = LightSurface,
    primaryContainer = Color(0xFFE0F2FE),
    onPrimaryContainer = Color(0xFF0C4A6E),
    secondary = Color(0xFF0369A1),
    onSecondary = LightSurface,
    background = LightCanvas,
    onBackground = TextDarkPrimary,
    surface = LightSurface,
    onSurface = TextDarkPrimary,
    surfaceVariant = LightCard,
    onSurfaceVariant = TextDarkSecondary,
    outline = LightOutline,
    error = Color(0xFFBE123C),
    errorContainer = Color(0xFFFFE4E6)
)

@Composable
fun DroidRescueTheme(
    themeMode: ThemeMode = ThemeMode.DARK,
    content: @Composable () -> Unit
) {
    val useDark = when (themeMode) {
        ThemeMode.DARK -> true
        ThemeMode.LIGHT -> false
        ThemeMode.SYSTEM -> isSystemInDarkTheme()
    }

    MaterialTheme(
        colorScheme = if (useDark) DarkColors else LightColors,
        typography = DroidRescueTypography,
        shapes = DroidRescueShapes,
        content = content
    )
}
