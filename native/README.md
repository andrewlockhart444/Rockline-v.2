# ROCKLINE OS native preparation
The GitHub Pages PWA remains the free canonical deployment. This separate Capacitor 7 project packages its runtime locally, rather than pointing the WebView at the public website.

## Requirements
Node.js 20+ (22 recommended). For iOS use macOS, Xcode 16+ and the tooling required by Capacitor 7. For Android use Android Studio and the SDK/JDK required by Capacitor 7.

## Prepare
From the repository root:
```sh
cd native
npm install
npm run check
npm run stage
```

## iOS (Mac)
```sh
npm run ios:add
npm run ios:sync
npm run ios:open
```
Add the platform only once. In Xcode select a personal development team and a unique bundle identifier if required, then select your device. Personal provisioning is subject to Apple's restrictions. No developer membership is purchased by these scripts. A signed build has not been produced by this repository change.

## Android
```sh
npm run android:add
npm run android:sync
npm run android:open
```
Add the platform only once. Android Studio is required for normal device build/debug workflows.

## Data and limitations
Native WebView storage is separate from Safari and GitHub Pages storage. Export and verify an encrypted backup before migration; import manually. Do not delete the existing PWA or browser records. Native permissions, model inference, service worker behavior, camera and file sharing require device validation. No confidential records or credentials belong in this public repository.

## Validation
The native workflow installs Capacitor, runs asset tests, stages assets, generates the Android platform, synchronizes it and checks copied runtime files. This is configuration/integration validation, not a compiled APK, signed IPA or physical-device test. Generated platform directories are intentionally ignored.
