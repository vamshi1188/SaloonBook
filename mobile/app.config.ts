import "dotenv/config";

export default ({ config }: any) => {
  return {
    ...config,
    name: "SaloonBook",
    slug: "saloonbook",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    scheme: "saloonbook",
    userInterfaceStyle: "light",
    splash: {
      image: "./assets/splash.png",
      resizeMode: "contain",
      backgroundColor: "#f5f5f5",
    },
    assetBundlePatterns: ["**/*"],
    ios: {
      supportsTablet: true,
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#f5f5f5",
      },
      package: "com.saloonbook.app",
    },
    web: {
      bundler: "metro",
      output: "static",
    },
    plugins: [
      [
        "expo-build-properties",
        {
          android: {
            compileSdkVersion: 34,
            targetSdkVersion: 34,
            kotlinVersion: "1.9.24",
          },
        },
      ],
      "react-native-reanimated/plugin",
    ],
    extra: {
      apiUrl: process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:5000",
      eas: {
        projectId: "00000000-0000-0000-0000-000000000000",
      },
    },
    experiments: {
      typedRoutes: false,
    },
  };
};
