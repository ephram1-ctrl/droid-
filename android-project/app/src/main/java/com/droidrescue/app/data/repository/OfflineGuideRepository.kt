package com.droidrescue.app.data.repository

import com.droidrescue.app.data.local.BookmarkEntity
import com.droidrescue.app.data.local.GuideSeedData
import com.droidrescue.app.data.local.RecoveryDao
import com.droidrescue.app.data.local.StepProgressEntity
import com.droidrescue.app.domain.model.RecoveryCategory
import com.droidrescue.app.domain.model.RecoveryGuide
import com.droidrescue.app.domain.repository.GuideRepository
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.flowOf
import kotlinx.coroutines.flow.map

class OfflineGuideRepository(
    private val dao: RecoveryDao,
    private val guides: List<RecoveryGuide> = GuideSeedData.allGuides
) : GuideRepository {

    override fun observeAllGuides(): Flow<List<RecoveryGuide>> = flowOf(guides)

    override fun observeBookmarkedIds(): Flow<Set<String>> =
        dao.observeBookmarkIds().map { it.toSet() }

    override fun observeCompletedSteps(guideId: String): Flow<Set<Int>> =
        dao.observeCompletedSteps(guideId).map { it.toSet() }

    override fun searchGuides(query: String, manufacturerId: String?): Flow<List<RecoveryGuide>> {
        val normalized = query.trim().lowercase()
        val filtered = guides.filter { guide ->
            val matchesMfg = manufacturerId.isNullOrBlank() ||
                manufacturerId == "all" ||
                guide.manufacturerId == manufacturerId ||
                guide.manufacturerId == "all"
            val matchesQuery = normalized.isEmpty() ||
                guide.title.lowercase().contains(normalized) ||
                guide.summary.lowercase().contains(normalized) ||
                guide.manufacturerName.lowercase().contains(normalized) ||
                guide.modelFamily.lowercase().contains(normalized) ||
                guide.supportedAndroidVersions.lowercase().contains(normalized) ||
                guide.category.title.lowercase().contains(normalized)
            matchesMfg && matchesQuery
        }
        return flowOf(filtered)
    }

    override suspend fun getGuideById(id: String): RecoveryGuide? =
        guides.firstOrNull { it.id == id }

    override suspend fun getGuidesByCategory(category: RecoveryCategory): List<RecoveryGuide> =
        guides.filter { it.category == category }

    override suspend fun toggleBookmark(guideId: String) {
        if (dao.isBookmarked(guideId)) {
            dao.deleteBookmark(guideId)
        } else {
            dao.insertBookmark(BookmarkEntity(guideId, System.currentTimeMillis()))
        }
    }

    override suspend fun setStepCompleted(guideId: String, stepOrder: Int, completed: Boolean) {
        dao.upsertStepProgress(StepProgressEntity(guideId, stepOrder, completed))
    }

    override suspend fun clearAllUserData() {
        dao.clearBookmarks()
        dao.clearProgress()
    }
}
