/**
 * Notifications service - replacement for expo-notifications
 * Uses react-native-push-notification or notifee
 */
import { Platform } from 'react-native';

export type NotificationRequest = {
  identifier: string;
  content: {
    title?: string;
    body?: string;
    data?: Record<string, any>;
    badge?: number;
    sound?: string | boolean;
  };
  trigger: any;
};

export type Notification = {
  request: NotificationRequest;
  date: number;
};

// Request permissions
export const requestPermissionsAsync = async (): Promise<{
  status: 'granted' | 'denied' | 'undetermined';
  ios?: { allowsAlert?: boolean; allowsBadge?: boolean; allowsSound?: boolean };
}> => {
  console.warn('Notifications: Please install @notifee/react-native or react-native-push-notification for full functionality');
  return { status: 'granted' };
};

// Get permissions
export const getPermissionsAsync = async (): Promise<{
  status: 'granted' | 'denied' | 'undetermined';
  ios?: { allowsAlert?: boolean; allowsBadge?: boolean; allowsSound?: boolean };
}> => {
  return { status: 'granted' };
};

// Schedule notification
export const scheduleNotificationAsync = async (
  notificationRequest: Omit<NotificationRequest, 'identifier'>
): Promise<string> => {
  console.warn('Notifications: Please install @notifee/react-native for full functionality');
  return 'placeholder-id';
};

// Cancel scheduled notification
export const cancelScheduledNotificationAsync = async (identifier: string): Promise<void> => {
  console.warn('Notifications: Please install @notifee/react-native for full functionality');
};

// Cancel all scheduled notifications
export const cancelAllScheduledNotificationsAsync = async (): Promise<void> => {
  console.warn('Notifications: Please install @notifee/react-native for full functionality');
};

// Get all scheduled notifications
export const getAllScheduledNotificationsAsync = async (): Promise<NotificationRequest[]> => {
  return [];
};

// Present local notification
export const presentNotificationAsync = async (
  content: NotificationRequest['content']
): Promise<string> => {
  console.warn('Notifications: Please install @notifee/react-native for full functionality');
  return 'placeholder-id';
};

// Set badge count
export const setBadgeCountAsync = async (count: number): Promise<boolean> => {
  console.warn('Notifications: Please install @notifee/react-native for full functionality');
  return true;
};

// Get badge count
export const getBadgeCountAsync = async (): Promise<number> => {
  return 0;
};

// Add notification received listener
export const addNotificationReceivedListener = (
  listener: (notification: Notification) => void
): { remove: () => void } => {
  console.warn('Notifications: Please install @notifee/react-native for full functionality');
  return { remove: () => {} };
};

// Add notification response listener
export const addNotificationResponseReceivedListener = (
  listener: (response: any) => void
): { remove: () => void } => {
  console.warn('Notifications: Please install @notifee/react-native for full functionality');
  return { remove: () => {} };
};

const Notifications = {
  requestPermissionsAsync,
  getPermissionsAsync,
  scheduleNotificationAsync,
  cancelScheduledNotificationAsync,
  cancelAllScheduledNotificationsAsync,
  getAllScheduledNotificationsAsync,
  presentNotificationAsync,
  setBadgeCountAsync,
  getBadgeCountAsync,
  addNotificationReceivedListener,
  addNotificationResponseReceivedListener,
};

export default Notifications;
