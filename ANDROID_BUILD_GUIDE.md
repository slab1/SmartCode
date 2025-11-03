# SmartCode Studio Mobile - Android Build Guide

## Prerequisites

Before building the Android app, ensure you have:

1. **Node.js & npm** (v16+)
2. **Android Studio** (latest version)
3. **Java Development Kit (JDK)** 11 or later
4. **Capacitor CLI**

## Installation Steps

### 1. Install Capacitor Dependencies

```bash
cd /workspace/smartcode-mobile/mobile/smartcode-mobile-app

# Install Capacitor core and CLI
npm install @capacitor/core @capacitor/cli

# Install Android platform
npm install @capacitor/android

# Install Capacitor plugins
npm install @capacitor/splash-screen @capacitor/status-bar @capacitor/keyboard @capacitor/filesystem @capacitor/share
```

### 2. Initialize Capacitor

```bash
# Initialize Capacitor (if not already done)
npx cap init "SmartCode Studio" "com.smartcode.studio"

# Add Android platform
npx cap add android
```

### 3. Build the React App

```bash
# Build the production React app
npm run build
```

### 4. Sync with Capacitor

```bash
# Copy web assets to native platforms
npx cap sync android

# Or use copy + update
npx cap copy android
npx cap update android
```

## Android Studio Setup

### 1. Open Android Project

```bash
# Open in Android Studio
npx cap open android
```

### 2. Configure Android Manifest

Edit `android/app/src/main/AndroidManifest.xml` to add required permissions:

```xml
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.smartcode.studio">

    <!-- Network Access -->
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
    
    <!-- File System Access -->
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
    
    <!-- Optional: Camera access for future features -->
    <!-- <uses-permission android:name="android.permission.CAMERA" /> -->

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/AppTheme"
        android:usesCleartextTraffic="true">

        <activity
            android:name=".MainActivity"
            android:configChanges="orientation|keyboardHidden|keyboard|screenSize|locale|smallestScreenSize|screenLayout|uiMode"
            android:exported="true"
            android:label="@string/title_activity_main"
            android:launchMode="singleTask"
            android:theme="@style/AppTheme.NoActionBarLaunch"
            android:windowSoftInputMode="adjustResize">

            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
```

### 3. Configure Gradle (Optional Performance Improvements)

Edit `android/app/build.gradle`:

```gradle
android {
    compileSdkVersion 33
    
    defaultConfig {
        applicationId "com.smartcode.studio"
        minSdkVersion 22
        targetSdkVersion 33
        versionCode 1
        versionName "1.0.0"
    }
    
    buildTypes {
        release {
            minifyEnabled false
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
        }
    }
}
```

## Building APK/AAB

### Debug Build (for testing)

```bash
# In Android Studio:
# Build > Build Bundle(s) / APK(s) > Build APK(s)

# Or via command line:
cd android
./gradlew assembleDebug

# APK location: android/app/build/outputs/apk/debug/app-debug.apk
```

### Release Build (for production)

#### 1. Generate Signing Key

```bash
keytool -genkey -v -keystore smartcode-release-key.keystore -alias smartcode -keyalg RSA -keysize 2048 -validity 10000
```

#### 2. Configure Signing in `android/app/build.gradle`

```gradle
android {
    ...
    signingConfigs {
        release {
            storeFile file('path/to/smartcode-release-key.keystore')
            storePassword 'YOUR_STORE_PASSWORD'
            keyAlias 'smartcode'
            keyPassword 'YOUR_KEY_PASSWORD'
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled false
            proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
        }
    }
}
```

#### 3. Build Release APK

```bash
cd android
./gradlew assembleRelease

# APK location: android/app/build/outputs/apk/release/app-release.apk
```

#### 4. Build AAB (for Google Play Store)

```bash
cd android
./gradlew bundleRelease

# AAB location: android/app/build/outputs/bundle/release/app-release.aab
```

## Testing

### Test on Emulator

1. Open Android Studio
2. Tools > AVD Manager > Create Virtual Device
3. Run the app: `npx cap run android`

### Test on Physical Device

1. Enable Developer Options on your Android device
2. Enable USB Debugging
3. Connect via USB
4. Run: `npx cap run android --target=<device-id>`

## Live Reload Development

```bash
# Start dev server
npm run dev

# In another terminal, sync and run
npx cap run android --livereload --external --host=YOUR_LOCAL_IP
```

## Troubleshooting

### Issue: Build fails with "SDK location not found"

**Solution**: Create `android/local.properties`:
```
sdk.dir=/path/to/Android/Sdk
```

### Issue: "Cleartext HTTP traffic not permitted"

**Solution**: Add `android:usesCleartextTraffic="true"` in AndroidManifest.xml

### Issue: App crashes on startup

**Solution**: 
1. Check logcat: `adb logcat`
2. Verify `capacitor.config.json` is properly configured
3. Ensure all native plugins are installed

### Issue: WebView blank screen

**Solution**:
1. Check network connectivity
2. Verify API base URL in `.env`
3. Check CORS settings on backend

## Environment Configuration

Update `.env` for production:

```env
VITE_API_BASE_URL=https://your-production-api.com/api/v1
VITE_APP_NAME=SmartCode Studio
VITE_APP_VERSION=1.0.0
```

## Publishing to Google Play Store

1. Create a Google Play Developer account
2. Build signed AAB: `./gradlew bundleRelease`
3. Create new app in Play Console
4. Upload AAB and complete store listing
5. Submit for review

## Additional Resources

- [Capacitor Documentation](https://capacitorjs.com/docs)
- [Android Developer Guide](https://developer.android.com)
- [React Capacitor Integration](https://capacitorjs.com/solution/react)

## Support

For issues or questions:
- GitHub Issues: [Create an issue]
- Email: support@smartcode.dev
