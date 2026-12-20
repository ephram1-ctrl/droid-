package com.droidrescue.app

import com.droidrescue.app.core.util.UrlValidator
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class UrlValidatorTest {

    @Test
    fun acceptsOfficialGoogleAndManufacturerHttpsUrls() {
        assertTrue(UrlValidator.isSafeOfficialUrlJvm("https://accounts.google.com/signin/recovery"))
        assertTrue(UrlValidator.isSafeOfficialUrlJvm("https://support.google.com/android/answer/7663172"))
        assertTrue(UrlValidator.isSafeOfficialUrlJvm("https://support.google.com/android/answer/6088915"))
        assertTrue(UrlValidator.isSafeOfficialUrlJvm("https://www.samsung.com/us/support/"))
        assertTrue(UrlValidator.isSafeOfficialUrlJvm("https://www.mi.com/global/support/"))
    }

    @Test
    fun rejectsInsecureOrUnknownDomains() {
        assertFalse(UrlValidator.isSafeOfficialUrlJvm("http://accounts.google.com/signin/recovery"))
        assertFalse(UrlValidator.isSafeOfficialUrlJvm("https://example-unlock-bypass.com/tool"))
        assertFalse(UrlValidator.isSafeOfficialUrlJvm("javascript:alert(1)"))
        assertFalse(UrlValidator.isSafeOfficialUrlJvm(""))
    }
}
