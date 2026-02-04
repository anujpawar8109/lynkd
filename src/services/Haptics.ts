/**
 * Haptics service - replacement for expo-haptics
 * Uses React Native's built-in vibration API
 */
import { Platform, Vibration } from 'react-native';

export enum ImpactFeedbackStyle {
  Light = 'light',
  Medium = 'medium',
  Heavy = 'heavy',
  Soft = 'soft',
  Rigid = 'rigid',
}

export enum NotificationFeedbackType {
  Success = 'success',
  Warning = 'warning',
  Error = 'error',
}

const PATTERNS = {
  light: [10],
  medium: [20],
  heavy: [30],
  soft: [5],
  rigid: [15],
  success: [10, 50, 10],
  warning: [20, 30, 20],
  error: [30, 50, 30, 50, 30],
};

export const impactAsync = async (style: ImpactFeedbackStyle = ImpactFeedbackStyle.Light) => {
  if (Platform.OS === 'ios') {
    const pattern = PATTERNS[style] || PATTERNS.light;
    Vibration.vibrate(pattern as number[]);
  } else {
    // Android vibration
    Vibration.vibrate(PATTERNS[style] as number[]);
  }
};

export const notificationAsync = async (type: NotificationFeedbackType = NotificationFeedbackType.Success) => {
  const pattern = PATTERNS[type] || PATTERNS.success;
  Vibration.vibrate(pattern as number[]);
};

export const selectionAsync = async () => {
  Vibration.vibrate([5]);
};

// Default export for convenience
const Haptics = {
  impactAsync,
  notificationAsync,
  selectionAsync,
  ImpactFeedbackStyle,
  NotificationFeedbackType,
};

export default Haptics;
