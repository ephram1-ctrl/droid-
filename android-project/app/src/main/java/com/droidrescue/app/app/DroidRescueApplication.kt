package com.droidrescue.app.app

import android.app.Application
import com.droidrescue.app.data.local.DroidRescueDatabase
import com.droidrescue.app.data.local.UserPreferencesDataStore
import com.droidrescue.app.data.repository.OfflineGuideRepository
import com.droidrescue.app.domain.repository.GuideRepository

class DroidRescueApplication : Application() {
    lateinit var guideRepository: GuideRepository
        private set
    lateinit var preferencesStore: UserPreferencesDataStore
        private set

    override fun onCreate() {
        super.onCreate()
        val database = DroidRescueDatabase.getInstance(this)
        guideRepository = OfflineGuideRepository(database.recoveryDao())
        preferencesStore = UserPreferencesDataStore(this)
    }
}
