/**
 * WebBrowser service - replacement for expo-web-browser
 * Uses React Native's built-in Linking API
 */
import { Linking } from 'react-native';

export type WebBrowserResult = {
  type: 'cancel' | 'dismiss' | 'opened';
};

export type WebBrowserOptions = {
  toolbarColor?: string;
  controlsColor?: string;
  dismissButtonStyle?: 'done' | 'close' | 'cancel';
  readerMode?: boolean;
  enableBarCollapsing?: boolean;
  enableDefaultShareMenuItem?: boolean;
};

// Open browser
export const openBrowserAsync = async (
  url: string,
  options?: WebBrowserOptions
): Promise<WebBrowserResult> => {
  try {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
      return { type: 'opened' };
    }
    return { type: 'cancel' };
  } catch (error) {
    return { type: 'cancel' };
  }
};

// Dismiss browser (placeholder)
export const dismissBrowser = (): void => {
  // Not available in React Native without native modules
};

// Warm up (Android only, placeholder)
export const warmUpAsync = async (): Promise<void> => {
  // Not available without native modules
};

// Cool down (Android only, placeholder)
export const coolDownAsync = async (): Promise<void> => {
  // Not available without native modules
};

// May open browser
export const mayOpenUrlAsync = async (url: string): Promise<boolean> => {
  return Linking.canOpenURL(url);
};

// Get custom tabs supporting browser (Android only)
export const getCustomTabsSupportingBrowsersAsync = async (): Promise<{
  defaultBrowserPackage?: string;
  preferredBrowserPackage?: string;
  browserPackages: string[];
  servicePackages: string[];
}> => {
  return {
    browserPackages: [],
    servicePackages: [],
  };
};

const WebBrowser = {
  openBrowserAsync,
  dismissBrowser,
  warmUpAsync,
  coolDownAsync,
  mayOpenUrlAsync,
  getCustomTabsSupportingBrowsersAsync,
};

export default WebBrowser;
