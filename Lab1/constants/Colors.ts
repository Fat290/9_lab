/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = '#ff0000';
const tintColorDark = '#ff6666';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#ffe6e6',
    tint: tintColorLight,
    icon: '#cc0000',
    tabIconDefault: '#cc0000',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#330000',
    tint: tintColorDark,
    icon: '#ff9999',
    tabIconDefault: '#ff9999',
    tabIconSelected: tintColorDark,
  },
};
