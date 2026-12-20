package com.droidrescue.app.app

sealed class Route(val route: String) {
    data object Splash : Route("splash")
    data object Onboarding : Route("onboarding")
    data object Home : Route("home")
    data object Devices : Route("devices")
    data object Search : Route("search")
    data object Bookmarks : Route("bookmarks")
    data object OfflineLibrary : Route("offline")
    data object Settings : Route("settings")
    data object About : Route("about")
    data object CableGuide : Route("cable")
    data object ResetWarning : Route("reset_warning")
    data object GuideDetail : Route("guide/{guideId}") {
        fun create(guideId: String) = "guide/$guideId"
    }
}
