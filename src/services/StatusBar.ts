/**
 * StatusBar service - replacement for expo-status-bar
 * Uses React Native's built-in StatusBar
 */
import { StatusBar as RNStatusBar, Platform } from 'react-native';

export type StatusBarStyle = 'light' | 'dark' | 'auto';

// Set status bar style (placeholder - use StatusBar component from react-native)
export const setStatusBarStyle = (style: StatusBarStyle): void => {
  if (Platform.OS === 'ios') {
    RNStatusBar.setBarStyle(style === 'dark' ? 'dark-content' : 'light-content');
  }
};

// Set status bar hidden
export const setStatusBarHidden = (hidden: boolean, animation?: 'slide' | 'fade' | 'none'): void => {
  RNStatusBar.setHidden(hidden, animation || 'fade');
};

// Set status bar background color (Android only)
export const setStatusBarBackgroundColor = (color: string, animated?: boolean): void => {
  if (Platform.OS === 'android') {
    RNStatusBar.setBackgroundColor(color, animated);
  }
};

// Set status bar translucent (Android only)
export const setStatusBarTranslucent = (translucent: boolean): void => {
  if (Platform.OS === 'android') {
    RNStatusBar.setTranslucent(translucent);
  }
};

const StatusBar = {
  setStatusBarStyle,
  setStatusBarHidden,
  setStatusBarBackgroundColor,
  setStatusBarTranslucent,
};

export default StatusBar;
