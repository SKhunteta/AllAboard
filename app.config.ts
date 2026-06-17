import type { ExpoConfig, ConfigContext } from 'expo/config';

// The hosted proxy that fronts the OneBusAway API. Overridable via env so a future
// standalone backend can be swapped in without touching code (read through
// Constants.expoConfig.extra.apiBaseUrl at runtime — never hardcode the URL elsewhere).
const API_BASE_URL = process.env.API_BASE_URL ?? 'https://backend.builtbyshrey.com';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'AllAboard',
  slug: 'allaboard',
  scheme: 'allaboard',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'automatic',
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.builtbyshrey.allaboard',
    // Apple Maps needs no API key on iOS; react-native-maps uses the default provider.
    infoPlist: {
      NSLocationWhenInUseUsageDescription:
        'AllAboard can use your location to highlight the nearest Link station.',
    },
    associatedDomains: ['applinks:allaboard.builtbyshrey.com'],
  },
  android: {
    package: 'com.builtbyshrey.allaboard',
    adaptiveIcon: {
      backgroundColor: '#0B1F33',
      foregroundImage: './assets/android-icon-foreground.png',
      backgroundImage: './assets/android-icon-background.png',
      monochromeImage: './assets/android-icon-monochrome.png',
    },
    predictiveBackGestureEnabled: false,
  },
  web: {
    favicon: './assets/favicon.png',
  },
  plugins: [
    'expo-router',
    [
      'expo-splash-screen',
      {
        image: './assets/splash-icon.png',
        resizeMode: 'contain',
        backgroundColor: '#0B1F33',
      },
    ],
    [
      'expo-location',
      {
        locationWhenInUsePermission:
          'AllAboard can use your location to highlight the nearest Link station.',
      },
    ],
  ],
  extra: {
    apiBaseUrl: API_BASE_URL,
  },
});
