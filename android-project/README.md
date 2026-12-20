# DroidRescue v1.0 — Native Android Studio Project

**Tagline:** Recover Access. Restore Control.

DroidRescue is an offline-first Android recovery education and guidance application built with **Kotlin**, **Jetpack Compose**, **Material 3**, **MVVM**, **Navigation Compose**, **Room**, **DataStore**, and **Coroutines/Flow**.

## Honest Safety & Phone-to-Phone Cable Disclosure

- **Not a bypass tool:** DroidRescue never bypasses lock screens, cracks/reveals PINs, passwords, or patterns, or removes Factory Reset Protection (FRP).
- **Phone-to-Phone Cable Reality:** A USB-C phone-to-phone cable **cannot** unlock a locked Android device or read encrypted files over USB. It can legitimately be used only to:
  1. Supply emergency battery charging to a locked device.
  2. Act as a second-screen companion (run DroidRescue on a working phone while reading official instructions).
  3. Use a USB-C OTG keyboard if your screen touch digitizer is broken **and you already know your PIN/password**.
  4. Transfer backed-up data **after** an official reset and legitimate sign-in (e.g., Samsung Smart Switch or Pixel Setup).
- **Zero dangerous permissions:** `AndroidManifest.xml` requests no Device Administrator, Accessibility Service, root, USB host exploit, storage, camera, or contacts permissions.

## Build Instructions (Windows / Android Studio)

1. Install **Android Studio Ladybug (2024.2.1+)** or newer with **JDK 17**.
2. Open Android Studio **SDK Manager** and install:
   - Android SDK Platform **35** (Android 15)
   - Android SDK Build-Tools **35.x**
   - Android SDK Platform-Tools (for `adb`)
3. Extract `DroidRescue-v1.0-android-source.zip` and choose **File → Open** on the extracted folder.
4. Wait for **Gradle Sync** to download dependencies (Gradle Wrapper will be generated or run `gradle wrapper` locally).
5. To test on a physical Android phone:
   - Enable **Developer options** and **USB debugging** on your unlocked test phone.
   - Connect via USB cable and click **Run ▶** in Android Studio.
6. To build a debug APK from terminal:
   ```bash
   ./gradlew assembleDebug
   ```
   Output: `app/build/outputs/apk/debug/app-debug.apk`
7. To build unit tests:
   ```bash
   ./gradlew testDebugUnitTest
   ```
8. **Release signing:** Do not commit keystores or passwords. Configure signing via Android Studio (**Build → Generate Signed Bundle / APK**) or CI environment secrets.

## Phone-Only Workflow (Honest Note)

Android Studio itself does not run natively on Android phones. If you only have a phone, you can edit and build the project using a cloud IDE (such as **GitHub Codespaces** with JDK 17 + Android command-line tools) or trigger **GitHub Actions** to compile and upload the debug APK artifact, then download and sideload the APK to your phone.

## Project Structure

- `app/src/main/java/com/droidrescue/app/app/` — Application, MainActivity, NavHost routes
- `app/src/main/java/com/droidrescue/app/core/` — Theme tokens, reusable Compose UI, UrlValidator, ExternalLinkLauncher
- `app/src/main/java/com/droidrescue/app/domain/` — Models and repository interface
- `app/src/main/java/com/droidrescue/app/data/` — Room DB, DAO, DataStore, curated offline seed catalog
- `app/src/main/java/com/droidrescue/app/feature/` — Screens and ViewModel
- `app/src/test/` & `app/src/androidTest/` — Unit & Compose UI tests
