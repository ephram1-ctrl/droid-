package com.droidrescue.app.data.local

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "bookmarks")
data class BookmarkEntity(
    @PrimaryKey val guideId: String,
    val savedAtEpochMs: Long
)

@Entity(tableName = "step_progress", primaryKeys = ["guideId", "stepOrder"])
data class StepProgressEntity(
    val guideId: String,
    val stepOrder: Int,
    val completed: Boolean
)
