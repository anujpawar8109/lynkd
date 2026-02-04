# Groceries Delivery App - React Native CLI Migration

This project has been migrated from Expo to React Native CLI.

## What's Changed

### Navigation
- **Before**: `expo-router` with file-based routing
- **After**: `@react-navigation/native` with explicit stack/tab navigators

### Key Replacements

| Expo API | React Native CLI Replacement |
|----------|------------------------------|
| `expo-router` | `@react-navigation/native` + `@react-navigation/native-stack` |
| `@expo/vector-icons` | `react-native-vector-icons` |
| `expo-haptics` | Custom `Haptics` service (using `Vibration` API) |
| `expo-image-picker` | Stub - needs `react-native-image-picker` |
| `expo-linear-gradient` | Needs `react-native-linear-gradient` |
| `expo-camera` | Needs `react-native-camera` or `react-native-vision-camera` |
| `expo-notifications` | Needs `@notifee/react-native` or `react-native-push-notification` |
| `expo-local-authentication` | Needs `react-native-biometrics` |
| `expo-file-system` | Needs `react-native-fs` |
| `expo-sharing` | Uses React Native's `Share` API |
| `expo-print` | Needs `react-native-print` |
| `expo-web-browser` | Uses React Native's `Linking` API |
| `expo-status-bar` | Uses React Native's `StatusBar` component |
| `expo-constants` | Custom `Constants` service |

## Project Structure

```
├── src/
│   ├── App.tsx                 # Main app component
│   ├── components/             # Reusable components
│   │   ├── common/            # Common components (Text, Loading)
│   │   ├── primary/           # Primary components (Button, Card, Input, Badge)
│   │   ├── secondary/         # Secondary/feature components
│   │   └── modals/            # Modal components
│   ├── contexts/              # React Context providers
│   ├── constants/             # App constants
│   ├── data/                  # Mock/sample data
│   ├── hooks/                 # Custom React hooks
│   ├── navigation/            # Navigation configuration
│   │   ├── RootNavigator.tsx  # Main stack navigator
│   │   ├── MainTabNavigator.tsx # Bottom tab navigator
│   │   └── types.ts           # Navigation type definitions
│   ├── screens/               # Screen components
│   │   ├── main/             # Main tab screens
│   │   ├── auth/             # Authentication screens
│   │   ├── orders/           # Order management screens
│   │   ├── products/         # Product management screens
│   │   ├── delivery/         # Delivery management screens
│   │   ├── wallet/           # Wallet screens
│   │   ├── analytics/        # Analytics screens
│   │   ├── settings/         # Settings screens
│   │   ├── marketing/        # Marketing screens
│   │   └── support/          # Support screens
│   ├── services/              # Expo API replacements
│   ├── theme/                 # Theme configuration
│   ├── types/                 # TypeScript type definitions
│   └── utils/                 # Utility functions
├── android/                   # Android native project
├── ios/                       # iOS native project
├── index.js                   # App entry point
├── package.json
├── tsconfig.json
├── babel.config.js
└── metro.config.js
```

## Setup Instructions

### Prerequisites
- Node.js >= 18
- React Native CLI: `npm install -g @react-native-community/cli`
- Android: Android Studio with SDK
- iOS: Xcode (Mac only)

### Installation

1. **Install dependencies**:
```bash
npm install
```

2. **Install iOS dependencies** (Mac only):
```bash
cd ios && pod install && cd ..
```

3. **Link vector icons** (if not auto-linked):
```bash
npx react-native link react-native-vector-icons
```

### Running the App

**Android**:
```bash
npx react-native run-android
```

**iOS**:
```bash
npx react-native run-ios
```

### Troubleshooting

If you encounter issues with vector icons on Android, add this to `android/app/build.gradle`:

```gradle
apply from: "../../node_modules/react-native-vector-icons/fonts.gradle"
```

## Additional Libraries to Install

The following libraries need to be installed for full functionality:

```bash
# Image handling
npm install react-native-image-picker react-native-image-resizer

# Camera
npm install react-native-vision-camera

# Maps (if needed)
npm install react-native-maps

# File system
npm install react-native-fs

# Biometrics
npm install react-native-biometrics

# Printing
npm install react-native-print

# Notifications
npm install @notifee/react-native

# Linear gradient (if needed)
npm install react-native-linear-gradient
```

After installing, run:
```bash
cd ios && pod install && cd ..
```

## Navigation Usage

### From Screens

```typescript
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

type MyScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'ScreenName'>;

interface Props {
  navigation: MyScreenNavigationProp;
  route: RouteProp<RootStackParamList, 'ScreenName'>;
}

// Navigate to another screen
navigation.navigate('TargetScreen', { param: value });

// Go back
navigation.goBack();
```

### Available Routes

See `src/navigation/types.ts` for the complete list of routes and their parameters.

## Migration Notes

1. **Path Aliases**: All `@/` imports have been changed to relative imports in the migrated code
2. **Expo Components**: Replaced with React Native equivalents or custom implementations
3. **Native Modules**: Expo modules replaced with React Native community libraries
4. **Asset Handling**: Assets should be placed in `src/assets/` and imported directly

## Development

### Code Structure
- Follow the existing component structure
- Use the theme from `src/theme/appTheme.ts`
- Use the provided services for platform features
- Keep screen components in `src/screens/`

### Adding New Screens
1. Create the screen component in appropriate folder under `src/screens/`
2. Add the route type to `src/navigation/types.ts`
3. Register the screen in `src/navigation/RootNavigator.tsx`

## License

Same as the original project.
