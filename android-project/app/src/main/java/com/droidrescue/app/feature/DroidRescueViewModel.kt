package com.droidrescue.app.feature

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import com.droidrescue.app.data.local.UserPreferencesDataStore
import com.droidrescue.app.domain.model.RecoveryGuide
import com.droidrescue.app.domain.model.ThemeMode
import com.droidrescue.app.domain.model.UserPreferences
import com.droidrescue.app.domain.repository.GuideRepository
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

data class HomeUiState(
    val guides: List<RecoveryGuide> = emptyList(),
    val bookmarkedIds: Set<String> = emptySet(),
    val preferences: UserPreferences = UserPreferences(),
    val searchQuery: String = "",
    val manufacturerFilter: String = "all",
    val isLoading: Boolean = false
)

class DroidRescueViewModel(
    private val guideRepository: GuideRepository,
    private val preferencesStore: UserPreferencesDataStore
) : ViewModel() {

    private val searchQuery = MutableStateFlow("")
    private val manufacturerFilter = MutableStateFlow("all")

    val uiState: StateFlow<HomeUiState> = combine(
        guideRepository.observeAllGuides(),
        guideRepository.observeBookmarkedIds(),
        preferencesStore.preferencesFlow,
        searchQuery,
        manufacturerFilter
    ) { guides, bookmarks, prefs, query, mfg ->
        HomeUiState(
            guides = guides,
            bookmarkedIds = bookmarks,
            preferences = prefs,
            searchQuery = query,
            manufacturerFilter = mfg,
            isLoading = false
        )
    }.stateIn(
        scope = viewModelScope,
        started = SharingStarted.WhileSubscribed(5_000),
        initialValue = HomeUiState(isLoading = true)
    )

    fun updateSearchQuery(query: String) {
        searchQuery.value = query
    }

    fun updateManufacturerFilter(manufacturerId: String) {
        manufacturerFilter.value = manufacturerId
    }

    fun observeCompletedSteps(guideId: String): Flow<Set<Int>> =
        guideRepository.observeCompletedSteps(guideId)

    fun toggleBookmark(guideId: String) {
        viewModelScope.launch { guideRepository.toggleBookmark(guideId) }
    }

    fun setStepCompleted(guideId: String, stepOrder: Int, completed: Boolean) {
        viewModelScope.launch { guideRepository.setStepCompleted(guideId, stepOrder, completed) }
    }

    fun completeOnboarding() {
        viewModelScope.launch { preferencesStore.setOnboardingComplete(true) }
    }

    fun setThemeMode(mode: ThemeMode) {
        viewModelScope.launch { preferencesStore.setThemeMode(mode) }
    }

    fun setLargeText(enabled: Boolean) {
        viewModelScope.launch { preferencesStore.setLargeText(enabled) }
    }

    fun setReducedMotion(enabled: Boolean) {
        viewModelScope.launch { preferencesStore.setReducedMotion(enabled) }
    }

    fun setDeviceSelection(manufacturerId: String, modelFamily: String, androidVersion: String) {
        viewModelScope.launch {
            preferencesStore.setDeviceSelection(manufacturerId, modelFamily, androidVersion)
        }
    }

    fun clearLocalData() {
        viewModelScope.launch {
            guideRepository.clearAllUserData()
            preferencesStore.resetAllPreferences()
        }
    }

    class Factory(
        private val guideRepository: GuideRepository,
        private val preferencesStore: UserPreferencesDataStore
    ) : ViewModelProvider.Factory {
        @Suppress("UNCHECKED_CAST")
        override fun <T : ViewModel> create(modelClass: Class<T>): T {
            return DroidRescueViewModel(guideRepository, preferencesStore) as T
        }
    }
}
