module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          '@components': './src/components',
          '@theme': './src/theme',
          '@utils': './src/utils',
          '@store': './src/store',
          '@navigation': './src/navigation',
          '@stacks': './src/navigation/stacks',
          '@screens': './src/screens',
          '@features': './src/features',
          '@hooks': './src/hooks',
        },
      },
    ],
  ],
};
