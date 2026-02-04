/**
 * Sharing service - replacement for expo-sharing
 * Uses React Native's built-in Share API
 */
import { Share, Platform } from 'react-native';

export type SharingOptions = {
  mimeType?: string;
  dialogTitle?: string;
  UTI?: string;
};

// Check if sharing is available
export const isAvailableAsync = async (): Promise<boolean> => {
  return true;
};

// Share content
export const shareAsync = async (
  url: string,
  options: SharingOptions = {}
): Promise<void> => {
  try {
    await Share.share({
      url,
      title: options.dialogTitle,
    });
  } catch (error) {
    console.error('Error sharing:', error);
    throw error;
  }
};

// Share file (placeholder - requires react-native-fs or similar)
export const shareFileAsync = async (
  fileUri: string,
  options: SharingOptions = {}
): Promise<void> => {
  console.warn('Sharing.shareFileAsync: Please install react-native-fs for full functionality');
  return shareAsync(fileUri, options);
};

const Sharing = {
  isAvailableAsync,
  shareAsync,
  shareFileAsync,
};

export default Sharing;
