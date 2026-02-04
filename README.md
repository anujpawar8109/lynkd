# Groceries Delivery App

A React Native CLI application for grocery store management.

## Migration Complete ✅

This project has been successfully converted from **Expo** to **React Native CLI**.

### What Changed

| Before (Expo) | After (RN CLI) |
|---------------|----------------|
| `expo-router` | `@react-navigation/native` |
| `expo start` | `react-native start` |
| `expo-xyz` packages | Custom service stubs + native modules |
| `app/` file-based routing | `src/screens/` with explicit navigators |
| Managed workflow | Bare workflow with `android/` & `ios/` |

### Project Structure

```
├── android/              # Android native project
├── ios/                  # iOS native project
├── src/
│   ├── App.tsx          # Root component
│   ├── components/      # Reusable UI components
│   ├── contexts/        # React Context providers
│   ├── navigation/      # Navigation configuration
│   ├── screens/         # Screen components
│   ├── services/        # Expo API replacements
│   ├── theme/           # Theme configuration
│   ├── types/           # TypeScript types
│   └── utils/           # Utility functions
├── index.js             # Entry point
├── package.json
├── metro.config.js      # Metro bundler config
└── babel.config.js      # Babel config
```

### Installation

```bash
npm install
# or
yarn install
```

For iOS, install Pods:
```bash
cd ios && pod install && cd ..
```

### Running the App

**Android:**
```bash
npm run android
```

**iOS:**
```bash
npm run ios
```

**Start Metro bundler:**
```bash
npm start
```

### Available Scripts

- `npm run android` - Build and run Android app
- `npm run ios` - Build and run iOS app
- `npm start` - Start Metro bundler
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript checks
- `npm run clean:android` - Clean Android build
- `npm run clean:ios` - Clean iOS build

### Expo API Replacements

Expo APIs have been replaced with custom service stubs in `src/services/`:

| Expo API | Replacement | Status |
|----------|-------------|--------|
| `expo-haptics` | `src/services/Haptics.ts` | ✅ Using RN Vibration |
| `expo-file-system` | `src/services/FileSystem.ts` | ⚠️ Stub - needs react-native-fs |
| `expo-local-authentication` | `src/services/LocalAuthentication.ts` | ⚠️ Stub - needs react-native-biometrics |
| `expo-linking` | `src/services/Linking.ts` | ✅ Using RN Linking |
| `expo-sharing` | `src/services/Sharing.ts` | ✅ Using RN Share |
| `expo-print` | `src/services/Print.ts` | ⚠️ Stub - needs react-native-print |
| `expo-notifications` | `src/services/Notifications.ts` | ⚠️ Stub - needs notifee |
| `expo-status-bar` | `src/services/StatusBar.ts` | ✅ Using RN StatusBar |
| `expo-constants` | `src/services/Constants.ts` | ✅ Custom implementation |

To add full functionality, install the recommended native modules listed above.

### Dependencies

**Core:**
- React Native 0.81.5
- React 19.1.0
- React Navigation v7

**UI:**
- react-native-vector-icons
- react-native-safe-area-context
- react-native-screens
- react-native-gesture-handler
- react-native-reanimated

**Storage:**
- @react-native-async-storage/async-storage

### TypeScript

The project uses TypeScript with path aliases configured:
```typescript
import { Button } from '@/components/primary';
import { theme } from '@/theme/appTheme';
```

### License

Private
