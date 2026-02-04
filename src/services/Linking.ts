/**
 * Linking service - replacement for expo-linking
 * Uses React Native's built-in Linking API
 */
import { Linking as RNLinking, Platform } from 'react-native';

export type ParsedURL = {
  scheme: string | null;
  hostname: string | null;
  path: string | null;
  queryParams: Record<string, string> | null;
};

export type SendIntentExtras = {
  key: string;
  value: string | number | boolean;
};

// Create URL for deep linking
export const createURL = (path: string, options?: { scheme?: string }): string => {
  const scheme = options?.scheme || 'groceriesapp';
  return `${scheme}://${path}`;
};

// Parse URL
export const parse = (url: string): ParsedURL => {
  const parsed = new URL(url);
  const queryParams: Record<string, string> = {};
  
  parsed.searchParams.forEach((value, key) => {
    queryParams[key] = value;
  });
  
  return {
    scheme: parsed.protocol.replace(':', ''),
    hostname: parsed.hostname,
    path: parsed.pathname,
    queryParams: Object.keys(queryParams).length > 0 ? queryParams : null,
  };
};

// Open URL
export const openURL = (url: string): Promise<void> => {
  return RNLinking.openURL(url);
};

// Can open URL
export const canOpenURL = (url: string): Promise<boolean> => {
  return RNLinking.canOpenURL(url);
};

// Open settings
export const openSettings = (): Promise<void> => {
  if (Platform.OS === 'ios') {
    return RNLinking.openURL('app-settings:');
  } else {
    return RNLinking.openSettings();
  }
};

// Get initial URL
export const getInitialURL = (): Promise<string | null> => {
  return RNLinking.getInitialURL();
};

// Add event listener
export const addEventListener = RNLinking.addEventListener;

// Remove event listener (deprecated, use unsubscribe from addEventListener)
export const removeEventListener = (subscription: any) => {
  if (subscription && typeof subscription.remove === 'function') {
    subscription.remove();
  }
};

// Use URL
export const useURL = (): string | null => {
  // Placeholder - use useState and useEffect with addEventListener
  return null;
};

// Parse initial URL
export const parseInitialURLAsync = async (): Promise<ParsedURL> => {
  const url = await getInitialURL();
  if (url) {
    return parse(url);
  }
  return {
    scheme: null,
    hostname: null,
    path: null,
    queryParams: null,
  };
};

// Send intent (Android only)
export const sendIntent = async (
  action: string,
  extras?: SendIntentExtras[]
): Promise<void> => {
  if (Platform.OS !== 'android') {
    throw new Error('sendIntent is only available on Android');
  }
  // Placeholder - requires native module
};

const Linking = {
  createURL,
  parse,
  openURL,
  canOpenURL,
  openSettings,
  getInitialURL,
  addEventListener,
  removeEventListener,
  useURL,
  parseInitialURLAsync,
  sendIntent,
};

export default Linking;
