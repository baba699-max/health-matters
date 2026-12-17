# Health Matters

A cheerful, kid-friendly healthy eating app starter. The onboarding asks for an age group, offers optional gender-based color accents, and lets kids pick the food topics they'd like to explore.

## Run locally

Open `index.html` in a browser, or serve this folder with any static web server.

## Prepare the Android app

The Android wrapper packages the app's local web files, so the app does not depend on the website being online.

1. Install Node.js 24+ and Android Studio with the Android SDK.
2. Run `npm install`.
3. Run `npm run android:sync`.
4. Open the Android project with `npm run android:open`.
5. In Android Studio, choose **Build → Generate Signed Bundle / APK → Android App Bundle**. Create and keep the upload key somewhere private and backed up; never commit it.

The generated `.aab` can be uploaded from an adult's Google Play Console account. Before production, complete the Play Console's current testing, privacy, Families, and store-listing requirements. The app currently has no accounts; preferences and the latest daily check-in are stored locally on the device.

## Privacy and safety

- No accounts, analytics, tracking, or third-party requests.
- Preferences and the latest optional daily check-in are stored only in this browser's local storage on the device.
- Gender is optional and only changes the app's accent color; it does not affect food suggestions or get stored. Only the chosen color theme is saved.
- The app focuses on curiosity, variety, and feeling good—not weight, calories, or restriction.
