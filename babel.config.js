module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Required for react-native-reanimated v4
      // Must be listed LAST in the plugins array
      'react-native-worklets/plugin',
    ],
  };
};
