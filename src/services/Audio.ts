/**
 * Audio service - replacement for expo-av
 * Uses react-native-sound or react-native-track-player
 */

export type AudioMode = {
  allowsRecordingIOS?: boolean;
  interruptionModeIOS?: number;
  playsInSilentModeIOS?: boolean;
  staysActiveInBackground?: boolean;
  interruptionModeAndroid?: number;
  shouldDuckAndroid?: boolean;
  playThroughEarpieceAndroid?: boolean;
};

// Set audio mode
export const setAudioModeAsync = async (mode: AudioMode): Promise<void> => {
  console.warn('Audio: Please install react-native-sound for full functionality');
};

// Audio recording (placeholder)
export const startRecordingAsync = async (): Promise<void> => {
  console.warn('Audio: Please install react-native-audio-recorder-player for full functionality');
};

export const stopRecordingAsync = async (): Promise<{ uri: string }> => {
  console.warn('Audio: Please install react-native-audio-recorder-player for full functionality');
  return { uri: '' };
};

export const pauseRecordingAsync = async (): Promise<void> => {
  console.warn('Audio: Please install react-native-audio-recorder-player for full functionality');
};

export const resumeRecordingAsync = async (): Promise<void> => {
  console.warn('Audio: Please install react-native-audio-recorder-player for full functionality');
};

// Request recording permissions
export const requestRecordingPermissionsAsync = async (): Promise<{
  status: 'granted' | 'denied' | 'undetermined';
  granted: boolean;
}> => {
  console.warn('Audio: Please install react-native-audio-recorder-player for full functionality');
  return { status: 'granted', granted: true };
};

// Get recording permissions
export const getRecordingPermissionsAsync = async (): Promise<{
  status: 'granted' | 'denied' | 'undetermined';
  granted: boolean;
  canAskAgain: boolean;
}> => {
  return { status: 'granted', granted: true, canAskAgain: true };
};

const Audio = {
  setAudioModeAsync,
  startRecordingAsync,
  stopRecordingAsync,
  pauseRecordingAsync,
  resumeRecordingAsync,
  requestRecordingPermissionsAsync,
  getRecordingPermissionsAsync,
};

export default Audio;
