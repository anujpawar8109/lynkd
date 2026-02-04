/**
 * Local Authentication service - replacement for expo-local-authentication
 * Uses react-native-biometrics or similar library
 */

export type LocalAuthenticationOptions = {
  promptMessage?: string;
  cancelLabel?: string;
  disableDeviceFallback?: boolean;
  fallbackLabel?: string;
};

export type AuthenticationResult = {
  success: boolean;
  error?: string;
  warning?: string;
};

export enum SecurityLevel {
  NONE = 0,
  SECRET = 1,
  BIOMETRIC = 2,
}

// Check if hardware supports biometrics
export const hasHardwareAsync = async (): Promise<boolean> => {
  // Placeholder - requires react-native-biometrics
  return false;
};

// Check if biometrics are enrolled
export const isEnrolledAsync = async (): Promise<boolean> => {
  // Placeholder - requires react-native-biometrics
  return false;
};

// Get security level
export const getSecurityLevelAsync = async (): Promise<SecurityLevel> => {
  // Placeholder - requires react-native-biometrics
  return SecurityLevel.NONE;
};

// Authenticate with biometrics
export const authenticateAsync = async (
  options: LocalAuthenticationOptions = {}
): Promise<AuthenticationResult> => {
  // Placeholder - requires react-native-biometrics
  console.warn('LocalAuthentication: Please install react-native-biometrics for full functionality');
  return { success: false, error: 'Biometrics not available' };
};

// Cancel authentication
export const cancelAuthenticate = () => {
  // Placeholder
};

const LocalAuthentication = {
  hasHardwareAsync,
  isEnrolledAsync,
  getSecurityLevelAsync,
  authenticateAsync,
  cancelAuthenticate,
  SecurityLevel,
};

export default LocalAuthentication;
