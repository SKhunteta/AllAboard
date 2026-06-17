import Constants from 'expo-constants';

/**
 * Single source of truth for the backend base URL. Configured in app.config.ts
 * (`extra.apiBaseUrl`, overridable via the API_BASE_URL env var). Never hardcode
 * the URL elsewhere — this keeps a future backend swap to one place.
 */
export const API_BASE_URL: string =
  (Constants.expoConfig?.extra?.apiBaseUrl as string | undefined) ??
  'https://backend.builtbyshrey.com';
