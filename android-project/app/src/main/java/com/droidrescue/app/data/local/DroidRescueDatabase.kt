package com.droidrescue.app.data.local

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase

@Database(
    entities = [BookmarkEntity::class, StepProgressEntity::class],
    version = 1,
    exportSchema = false
)
abstract class DroidRescueDatabase : RoomDatabase() {
    abstract fun recoveryDao(): RecoveryDao

    companion object {
        @Volatile
        private var instance: DroidRescueDatabase? = null

        fun getInstance(context: Context): DroidRescueDatabase {
            return instance ?: synchronized(this) {
                instance ?: Room.databaseBuilder(
                    context.applicationContext,
                    DroidRescueDatabase::class.java,
                    "droidrescue.db"
                ).fallbackToDestructiveMigration().build().also { instance = it }
            }
        }
    }
}
