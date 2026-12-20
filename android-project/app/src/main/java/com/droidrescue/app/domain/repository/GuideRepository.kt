package com.droidrescue.app.domain.repository

import com.droidrescue.app.domain.model.RecoveryCategory
import com.droidrescue.app.domain.model.RecoveryGuide
import kotlinx.coroutines.flow.Flow

interface GuideRepository {
    fun observeAllGuides(): Flow<List<RecoveryGuide>>
    fun observeBookmarkedIds(): Flow<Set<String>>
    fun observeCompletedSteps(guideId: String): Flow<Set<Int>>
    fun searchGuides(query: String, manufacturerId: String?): Flow<List<RecoveryGuide>>
    suspend fun getGuideById(id: String): RecoveryGuide?
    suspend fun getGuidesByCategory(category: RecoveryCategory): List<RecoveryGuide>
    suspend fun toggleBookmark(guideId: String)
    suspend fun setStepCompleted(guideId: String, stepOrder: Int, completed: Boolean)
    suspend fun clearAllUserData()
}
