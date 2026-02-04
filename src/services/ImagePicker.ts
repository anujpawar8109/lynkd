/**
 * Image Picker service - replacement for expo-image-picker
 * Uses react-native-image-picker
 */
import { Platform, PermissionsAndroid } from 'react-native';

export type ImagePickerResult = {
  canceled: boolean;
  assets?: Array<{
    uri: string;
    width?: number;
    height?: number;
    type?: string;
    fileName?: string;
    fileSize?: number;
  }>;
};

export type ImagePickerOptions = {
  mediaTypes?: 'images' | 'videos' | 'all';
  allowsEditing?: boolean;
  aspect?: [number, number];
  quality?: number;
  allowsMultipleSelection?: boolean;
  selectionLimit?: number;
};

// Request camera permission (Android)
const requestCameraPermission = async (): Promise<boolean> => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'Camera Permission',
          message: 'App needs camera permission to take photos',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn(err);
      return false;
    }
  }
  return true;
};

// Launch camera
export const launchCameraAsync = async (
  options: ImagePickerOptions = {}
): Promise<ImagePickerResult> => {
  const hasPermission = await requestCameraPermission();
  
  if (!hasPermission) {
    return { canceled: true };
  }

  // Placeholder - actual implementation requires react-native-image-picker
  // This is a stub that returns a canceled result
  // TODO: Install react-native-image-picker and implement properly
  console.warn('ImagePicker: Please install react-native-image-picker for full functionality');
  return { canceled: true };
};

// Launch image library
export const launchImageLibraryAsync = async (
  options: ImagePickerOptions = {}
): Promise<ImagePickerResult> => {
  // Placeholder - actual implementation requires react-native-image-picker
  console.warn('ImagePicker: Please install react-native-image-picker for full functionality');
  return { canceled: true };
};

// Request media library permissions
export const requestMediaLibraryPermissionsAsync = async () => {
  return { granted: true };
};

// Request camera permissions
export const requestCameraPermissionsAsync = async () => {
  const granted = await requestCameraPermission();
  return { granted };
};

// Get media library permissions
export const getMediaLibraryPermissionsAsync = async () => {
  return { granted: true, canAskAgain: true };
};

// Get camera permissions
export const getCameraPermissionsAsync = async () => {
  const granted = Platform.OS === 'ios' ? true : await requestCameraPermission();
  return { granted, canAskAgain: true };
};

const ImagePicker = {
  launchCameraAsync,
  launchImageLibraryAsync,
  requestMediaLibraryPermissionsAsync,
  requestCameraPermissionsAsync,
  getMediaLibraryPermissionsAsync,
  getCameraPermissionsAsync,
};

export default ImagePicker;
