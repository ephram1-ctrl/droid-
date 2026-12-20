package com.droidrescue.app.data.local

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import kotlinx.coroutines.flow.Flow

@Dao
interface RecoveryDao {
    @Query("SELECT guideId FROM bookmarks ORDER BY savedAtEpochMs DESC")
    fun observeBookmarkIds(): Flow<List<String>>

    @Query("SELECT EXISTS(SELECT 1 FROM bookmarks WHERE guideId = :guideId)")
    suspend fun isBookmarked(guideId: String): Boolean

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertBookmark(bookmark: BookmarkEntity)

    @Query("DELETE FROM bookmarks WHERE guideId = :guideId")
    suspend fun deleteBookmark(guideId: String)

    @Query("SELECT stepOrder FROM step_progress WHERE guideId = :guideId AND completed = 1")
    fun observeCompletedSteps(guideId: String): Flow<List<Int>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertStepProgress(progress: StepProgressEntity)

    @Query("DELETE FROM bookmarks")
    suspend fun clearBookmarks()

    @Query("DELETE FROM step_progress")
    suspend fun clearProgress()
}
