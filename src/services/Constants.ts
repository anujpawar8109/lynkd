/**
 * Constants service - replacement for expo-constants
 */
import { Platform } from 'react-native';
import { name, version } from '../../package.json';

// App manifest (placeholder)
export const manifest = {
  name,
  version,
  slug: name,
};

// Expo config
export const expoConfig = {
  name,
  version,
  slug: name,
  ios: {
    bundleIdentifier: 'com.groceriesapp',
  },
  android: {
    package: 'com.groceriesapp',
  },
};

// Native app version
export const nativeAppVersion = version;

// Native build version
export const nativeBuildVersion = '1';

// Execution environment
export enum ExecutionEnvironment {
  StoreClient = 'storeClient',
  Standalone = 'standalone',
  Bare = 'bare',
}

// Execution environment
export const executionEnvironment = ExecutionEnvironment.Bare;

// Session ID
export const sessionId = `session_${Date.now()}`;

// Platform
export const platform = {
  ios: Platform.OS === 'ios',
  android: Platform.OS === 'android',
};

// Status bar height (placeholder)
export const statusBarHeight = Platform.OS === 'ios' ? 44 : 24;

// Device name
export const deviceName = 'Unknown Device';

// Installation ID
export const installationId = `install_${Date.now()}`;

// Is device
export const isDevice = true;

// Is app from store
export const isDetached = false;

// App ownership
export const appOwnership = null;

const Constants = {
  manifest,
  expoConfig,
  nativeAppVersion,
  nativeBuildVersion,
  executionEnvironment,
  ExecutionEnvironment,
  sessionId,
  platform,
  statusBarHeight,
  deviceName,
  installationId,
  isDevice,
  isDetached,
  appOwnership,
};

export default Constants;
