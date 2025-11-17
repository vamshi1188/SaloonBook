module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      "react-native-reanimated/plugin",
      [
        "module-resolver",
        {
          root: ["./"],
          alias: {
            "@screens": "./src/screens",
            "@components": "./src/components",
            "@navigation": "./src/navigation",
            "@api": "./src/api",
            "@hooks": "./src/hooks",
            "@store": "./src/store",
            "@models": "./src/types",
            "@utils": "./src/utils",
            "@theme": "./src/theme"
          }
        }
      ]
    ]
  };
};
