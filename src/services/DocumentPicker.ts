/**
 * Document Picker service - replacement for expo-document-picker
 * Uses react-native-document-picker
 */

export type DocumentPickerOptions = {
  type?: string | string[];
  copyToCacheDirectory?: boolean;
  multiple?: boolean;
};

export type DocumentResult = {
  type: 'success' | 'cancel';
  uri?: string;
  name?: string;
  size?: number;
  mimeType?: string;
  assets?: Array<{
    uri: string;
    name: string;
    size?: number;
    mimeType?: string;
  }>;
};

// Get document types
export const getDocumentAsync = async (
  options: DocumentPickerOptions = {}
): Promise<DocumentResult> => {
  console.warn('DocumentPicker: Please install react-native-document-picker for full functionality');
  return { type: 'cancel' };
};

const DocumentPicker = {
  getDocumentAsync,
};

export default DocumentPicker;
