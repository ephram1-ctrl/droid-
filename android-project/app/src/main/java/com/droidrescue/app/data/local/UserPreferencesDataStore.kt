package com.droidrescue.app.data.local

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import com.droidrescue.app.domain.model.ThemeMode
import com.droidrescue.app.domain.model.UserPreferences
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

private val Context.dataStore: DataStore<Preferences> by preferencesDataStore(name = "droidrescue_prefs")

class UserPreferencesDataStore(private val context: Context) {

    private object Keys {
        val ONBOARDING_DONE = booleanPreferencesKey("onboarding_done")
        val THEME_MODE = stringPreferencesKey("theme_mode")
        val LARGE_TEXT = booleanPreferencesKey("large_text")
        val REDUCED_MOTION = booleanPreferencesKey("reduced_motion")
        val LANGUAGE_TAG = stringPreferencesKey("language_tag")
        val MANUFACTURER_ID = stringPreferencesKey("manufacturer_id")
        val MODEL_FAMILY = stringPreferencesKey("model_family")
        val ANDROID_VERSION = stringPreferencesKey("android_version")
    }

    val preferencesFlow: Flow<UserPreferences> = context.dataStore.data.map { prefs ->
        val mode = prefs[Keys.THEME_MODE]?.let { name ->
            ThemeMode.entries.firstOrNull { it.name == name }
        } ?: ThemeMode.DARK
        UserPreferences(
            hasCompletedOnboarding = prefs[Keys.ONBOARDING_DONE] ?: false,
            themeMode = mode,
            largeTextPreferred = prefs[Keys.LARGE_TEXT] ?: false,
            reducedMotion = prefs[Keys.REDUCED_MOTION] ?: false,
            languageTag = prefs[Keys.LANGUAGE_TAG] ?: "en",
            selectedManufacturerId = prefs[Keys.MANUFACTURER_ID] ?: "samsung",
            selectedModelFamily = prefs[Keys.MODEL_FAMILY] ?: "",
            selectedAndroidVersion = prefs[Keys.ANDROID_VERSION] ?: "Android 14"
        )
    }

    suspend fun setOnboardingComplete(complete: Boolean) {
        context.dataStore.edit { it[Keys.ONBOARDING_DONE] = complete }
    }

    suspend fun setThemeMode(mode: ThemeMode) {
        context.dataStore.edit { it[Keys.THEME_MODE] = mode.name }
    }

    suspend fun setLargeText(enabled: Boolean) {
        context.dataStore.edit { it[Keys.LARGE_TEXT] = enabled }
    }

    suspend fun setReducedMotion(enabled: Boolean) {
        context.dataStore.edit { it[Keys.REDUCED_MOTION] = enabled }
    }

    suspend fun setLanguageTag(tag: String) {
        context.dataStore.edit { it[Keys.LANGUAGE_TAG] = tag }
    }

    suspend fun setDeviceSelection(manufacturerId: String, modelFamily: String, androidVersion: String) {
        context.dataStore.edit {
            it[Keys.MANUFACTURER_ID] = manufacturerId
            it[Keys.MODEL_FAMILY] = modelFamily
            it[Keys.ANDROID_VERSION] = androidVersion
        }
    }

    suspend fun resetAllPreferences() {
        context.dataStore.edit { it.clear() }
    }
}
