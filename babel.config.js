module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['module:@react-native/babel-preset'], // or 'module:@react-native/babel-preset' for Expo
    plugins: [
      [
        'module-resolver',
        {
          root: ['./'],
          alias: {
            '@src': './src',
            '@store': './src/store',
            '@services': './src/services',
            '@screens': './src/screens',
            '@components': './src/components',
            '@navigations': './src/navigations',
            '@config': './src/config',
            '@assets': './src/assets',
            '@utils': './src/utils',
            '@types': './src/types',
          },
        },
      ],
      'react-native-reanimated/plugin',
    ],
  };
};
