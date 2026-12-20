package com.droidrescue.app

import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.onNodeWithText
import com.droidrescue.app.app.MainActivity
import org.junit.Rule
import org.junit.Test

class DroidRescueUiTest {

    @get:Rule
    val composeRule = createAndroidComposeRule<MainActivity>()

    @Test
    fun displaysBrandingOnLaunch() {
        composeRule.onNodeWithText("DroidRescue").assertIsDisplayed()
        composeRule.onNodeWithText("Recover Access. Restore Control.").assertIsDisplayed()
    }
}
