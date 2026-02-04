/**
 * File System service - replacement for expo-file-system
 * Uses react-native-fs
 */

export type FileInfo = {
  uri: string;
  exists: boolean;
  isDirectory: boolean;
  size?: number;
  modificationTime?: number;
  md5?: string;
};

export type DownloadResult = {
  uri: string;
  status: number;
  headers: Record<string, string>;
  md5?: string;
};

// Get file info
export const getInfoAsync = async (
  fileUri: string,
  options?: { md5?: boolean; size?: boolean }
): Promise<FileInfo> => {
  console.warn('FileSystem: Please install react-native-fs for full functionality');
  return {
    uri: fileUri,
    exists: false,
    isDirectory: false,
  };
};

// Read directory
export const readDirectoryAsync = async (dirUri: string): Promise<string[]> => {
  console.warn('FileSystem: Please install react-native-fs for full functionality');
  return [];
};

// Make directory
export const makeDirectoryAsync = async (
  dirUri: string,
  options?: { intermediates?: boolean }
): Promise<void> => {
  console.warn('FileSystem: Please install react-native-fs for full functionality');
};

// Delete file/directory
export const deleteAsync = async (
  fileUri: string,
  options?: { idempotent?: boolean }
): Promise<void> => {
  console.warn('FileSystem: Please install react-native-fs for full functionality');
};

// Download file
export const downloadAsync = async (
  url: string,
  fileUri: string,
  options?: { headers?: Record<string, string> }
): Promise<DownloadResult> => {
  console.warn('FileSystem: Please install react-native-fs for full functionality');
  return {
    uri: fileUri,
    status: 0,
    headers: {},
  };
};

// Upload file
export const uploadAsync = async (
  url: string,
  fileUri: string,
  options?: {
    headers?: Record<string, string>;
    httpMethod?: 'POST' | 'PUT';
    uploadType?: 'BINARY' | 'MULTIPART';
    fieldName?: string;
    mimeType?: string;
    parameters?: Record<string, string>;
  }
): Promise<any> => {
  console.warn('FileSystem: Please install react-native-fs for full functionality');
  return {};
};

// Read file as string
export const readAsStringAsync = async (
  fileUri: string,
  options?: { encoding?: 'utf8' | 'base64' }
): Promise<string> => {
  console.warn('FileSystem: Please install react-native-fs for full functionality');
  return '';
};

// Write file as string
export const writeAsStringAsync = async (
  fileUri: string,
  contents: string,
  options?: { encoding?: 'utf8' | 'base64' }
): Promise<void> => {
  console.warn('FileSystem: Please install react-native-fs for full functionality');
};

// Cache directory
export const cacheDirectory = null;

// Document directory
export const documentDirectory = null;

const FileSystem = {
  getInfoAsync,
  readDirectoryAsync,
  makeDirectoryAsync,
  deleteAsync,
  downloadAsync,
  uploadAsync,
  readAsStringAsync,
  writeAsStringAsync,
  cacheDirectory,
  documentDirectory,
};

export default FileSystem;
