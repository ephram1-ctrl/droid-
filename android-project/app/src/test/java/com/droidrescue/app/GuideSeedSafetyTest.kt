package com.droidrescue.app

import com.droidrescue.app.data.local.GuideSeedData
import org.junit.Assert.assertTrue
import org.junit.Test

class GuideSeedSafetyTest {

    @Test
    fun allSeededUrlsPassOfficialValidator() {
        GuideSeedData.allGuides.forEach { guide ->
            assertTrue(
                "Unsafe URL detected in ${guide.id}: ${guide.officialUrl}",
                com.droidrescue.app.core.util.UrlValidator.isSafeOfficialUrlJvm(guide.officialUrl)
            )
        }
    }

    @Test
    fun requiredManufacturersArePresent() {
        val ids = GuideSeedData.manufacturers.map { it.first }.toSet()
        val required = setOf("samsung", "xiaomi", "redmi", "poco", "tecno", "infinix", "itel", "pixel", "oppo", "vivo", "motorola", "oneplus", "other")
        assertTrue("Missing required manufacturers", ids.containsAll(required))
    }
}
