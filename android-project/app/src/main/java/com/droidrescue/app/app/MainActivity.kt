package com.droidrescue.app.app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.outlined.ArrowBack
import androidx.compose.material.icons.outlined.Bookmark
import androidx.compose.material.icons.outlined.Home
import androidx.compose.material.icons.outlined.Search
import androidx.compose.material.icons.outlined.Settings
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import com.droidrescue.app.core.components.FactoryResetConfirmDialog
import com.droidrescue.app.core.components.StatePlaceholder
import com.droidrescue.app.core.theme.DroidRescueTheme
import com.droidrescue.app.feature.AboutDisclaimerScreen
import com.droidrescue.app.feature.DroidRescueViewModel
import com.droidrescue.app.feature.GuideViewerScreen
import com.droidrescue.app.feature.HomeScreen
import com.droidrescue.app.feature.OnboardingScreen
import com.droidrescue.app.feature.SearchAndLibraryScreen
import com.droidrescue.app.feature.SettingsScreen

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen()
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        val app = application as DroidRescueApplication
        setContent {
            val vm: DroidRescueViewModel = viewModel(
                factory = DroidRescueViewModel.Factory(app.guideRepository, app.preferencesStore)
            )
            val state by vm.uiState.collectAsState()

            DroidRescueTheme(themeMode = state.preferences.themeMode) {
                DroidRescueApp(vm = vm)
            }
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun DroidRescueApp(vm: DroidRescueViewModel) {
    val navController = rememberNavController()
    val state by vm.uiState.collectAsState()
    val backStack by navController.currentBackStackEntryAsState()
    val currentRoute = backStack?.destination?.route ?: Route.Home.route
    var showResetWarning by remember { mutableStateOf(false) }

    val startDest = if (state.preferences.hasCompletedOnboarding) Route.Home.route else Route.Onboarding.route
    val showBottomBar = currentRoute in setOf(Route.Home.route, Route.Search.route, Route.Bookmarks.route, Route.Settings.route)

    if (showResetWarning) {
        FactoryResetConfirmDialog(
            onDismiss = { showResetWarning = false },
            onConfirmProceed = {
                showResetWarning = false
                navController.navigate(Route.GuideDetail.create("core-reset"))
            }
        )
    }

    Scaffold(
        topBar = {
            if (currentRoute != Route.Onboarding.route) {
                TopAppBar(
                    title = { Text("DroidRescue") },
                    navigationIcon = {
                        if (!showBottomBar) {
                            IconButton(onClick = { navController.popBackStack() }) {
                                Icon(Icons.AutoMirrored.Outlined.ArrowBack, contentDescription = "Back")
                            }
                        }
                    }
                )
            }
        },
        bottomBar = {
            if (showBottomBar) {
                NavigationBar {
                    NavigationBarItem(
                        selected = currentRoute == Route.Home.route,
                        onClick = { navController.navigate(Route.Home.route) { launchSingleTop = true } },
                        icon = { Icon(Icons.Outlined.Home, contentDescription = null) },
                        label = { Text("Home") }
                    )
                    NavigationBarItem(
                        selected = currentRoute == Route.Search.route,
                        onClick = { navController.navigate(Route.Search.route) { launchSingleTop = true } },
                        icon = { Icon(Icons.Outlined.Search, contentDescription = null) },
                        label = { Text("Search") }
                    )
                    NavigationBarItem(
                        selected = currentRoute == Route.Bookmarks.route,
                        onClick = { navController.navigate(Route.Bookmarks.route) { launchSingleTop = true } },
                        icon = { Icon(Icons.Outlined.Bookmark, contentDescription = null) },
                        label = { Text("Saved") }
                    )
                    NavigationBarItem(
                        selected = currentRoute == Route.Settings.route,
                        onClick = { navController.navigate(Route.Settings.route) { launchSingleTop = true } },
                        icon = { Icon(Icons.Outlined.Settings, contentDescription = null) },
                        label = { Text("Settings") }
                    )
                }
            }
        }
    ) { padding ->
        NavHost(
            navController = navController,
            startDestination = startDest,
            modifier = Modifier.padding(padding)
        ) {
            composable(Route.Onboarding.route) {
                OnboardingScreen(
                    onContinue = {
                        vm.completeOnboarding()
                        navController.navigate(Route.Home.route) {
                            popUpTo(Route.Onboarding.route) { inclusive = true }
                        }
                    }
                )
            }
            composable(Route.Home.route) {
                HomeScreen(
                    onOpenGuide = { id -> navController.navigate(Route.GuideDetail.create(id)) },
                    onOpenDevices = { navController.navigate(Route.Search.route) },
                    onOpenCableGuide = { navController.navigate(Route.GuideDetail.create("core-cable")) },
                    onOpenResetWarning = { showResetWarning = true },
                    onOpenSearch = { navController.navigate(Route.Search.route) }
                )
            }
            composable(Route.Search.route) {
                SearchAndLibraryScreen(
                    title = "Help Center & Devices",
                    guides = state.guides,
                    query = state.searchQuery,
                    manufacturerFilter = state.manufacturerFilter,
                    onQueryChange = vm::updateSearchQuery,
                    onFilterChange = vm::updateManufacturerFilter,
                    onOpenGuide = { id -> navController.navigate(Route.GuideDetail.create(id)) }
                )
            }
            composable(Route.Bookmarks.route) {
                val saved = state.guides.filter { state.bookmarkedIds.contains(it.id) }
                if (saved.isEmpty()) {
                    StatePlaceholder(
                        title = "No saved guides yet",
                        message = "Bookmark any recovery guide to access it quickly from this tab.",
                        actionLabel = "Browse Guides",
                        onAction = { navController.navigate(Route.Search.route) }
                    )
                } else {
                    SearchAndLibraryScreen(
                        title = "Saved Guides",
                        guides = saved,
                        query = "",
                        manufacturerFilter = "all",
                        onQueryChange = {},
                        onFilterChange = {},
                        onOpenGuide = { id -> navController.navigate(Route.GuideDetail.create(id)) }
                    )
                }
            }
            composable(Route.Settings.route) {
                SettingsScreen(
                    preferences = state.preferences,
                    onThemeChange = vm::setThemeMode,
                    onLargeTextChange = vm::setLargeText,
                    onReducedMotionChange = vm::setReducedMotion,
                    onOpenAbout = { navController.navigate(Route.About.route) },
                    onClearData = vm::clearLocalData
                )
            }
            composable(Route.About.route) { AboutDisclaimerScreen() }
            composable(Route.GuideDetail.route) { entry ->
                val guideId = entry.arguments?.getString("guideId").orEmpty()
                val guide = state.guides.firstOrNull { it.id == guideId }
                if (guide == null) {
                    StatePlaceholder(title = "Guide unavailable", message = "This guide could not be found in the offline catalog.")
                } else {
                    val completed by vm.observeCompletedSteps(guide.id).collectAsState(initial = emptySet())
                    GuideViewerScreen(
                        guide = guide,
                        isBookmarked = state.bookmarkedIds.contains(guide.id),
                        completedSteps = completed,
                        onToggleBookmark = { vm.toggleBookmark(guide.id) },
                        onToggleStep = { order, checked -> vm.setStepCompleted(guide.id, order, checked) }
                    )
                }
            }
        }
    }
}
