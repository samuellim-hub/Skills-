import type { ExpoConfig } from "expo/config";

const config: ExpoConfig = {
  name: "companion",
  slug: "companion",
  scheme: "companion",
  version: "0.1.0",
  orientation: "portrait",
  userInterfaceStyle: "automatic",
  ios: {
    supportsTablet: true,
    bundleIdentifier: "com.companion.app",
  },
  android: {
    package: "com.companion.app",
  },
  web: {
    bundler: "metro",
    output: "static",
  },
  plugins: ["expo-router", "expo-secure-store"],
  experiments: {
    typedRoutes: true,
  },
};

export default config;
