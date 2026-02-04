/**
 * Main Tab Navigator - replaces expo-router tabs
 */
import React, { useCallback } from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { createBottomTabNavigator, BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { MainTabParamList } from './types';
import { theme } from '../theme/appTheme';
import { Haptics } from '../services';

// Screens
import HomeScreen from '../screens/main/HomeScreen';
import StoreScreen from '../screens/main/StoreScreen';
import WalletScreen from '../screens/main/WalletScreen';
import ProfileScreen from '../screens/main/ProfileScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

// Tab configuration
const TABS = [
  {
    name: 'Home' as const,
    title: 'Home',
    icon: 'home-outline',
    activeIcon: 'home',
  },
  {
    name: 'Store' as const,
    title: 'Store',
    icon: 'storefront-outline',
    activeIcon: 'storefront',
  },
  {
    name: 'Wallet' as const,
    title: 'Wallet',
    icon: 'wallet-outline',
    activeIcon: 'wallet',
  },
  {
    name: 'Profile' as const,
    title: 'Profile',
    icon: 'person-outline',
    activeIcon: 'person',
  },
];

function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  const handleTabPress = useCallback((route: any, isFocused: boolean) => {
    if (isFocused) {
      return;
    }

    // Haptic feedback
    if (Platform.OS === 'ios') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    const event = navigation.emit({
      type: 'tabPress',
      target: route.key,
      canPreventDefault: true,
    });

    if (!event.defaultPrevented) {
      navigation.navigate(route.name);
    }
  }, [navigation]);

  return (
    <View
      style={[
        styles.tabBar,
        {
          paddingBottom:
            insets.bottom > 0
              ? insets.bottom
              : Platform.OS === 'android'
                ? 12
                : 8,
        },
      ]}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = options.title || route.name;
        const isFocused = state.index === index;
        const tabConfig = TABS.find(t => t.name === route.name) || TABS[0];

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={`${label} tab`}
            onPress={() => handleTabPress(route, isFocused)}
            style={styles.tabItem}
            activeOpacity={0.7}
          >
            <View style={[styles.iconContainer, isFocused && styles.iconContainerActive]}>
              <Ionicons
                name={isFocused ? tabConfig.activeIcon : tabConfig.icon}
                size={24}
                color={isFocused ? theme.colors.primary.green : theme.colors.text.secondary}
              />
            </View>
            <Text style={[
              styles.tabLabel,
              { color: isFocused ? theme.colors.primary.green : theme.colors.text.secondary }
            ]}>
              {label}
            </Text>
            {isFocused && <View style={styles.indicator} />}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Home' }}
      />
      <Tab.Screen
        name="Store"
        component={StoreScreen}
        options={{ title: 'Store' }}
      />
      <Tab.Screen
        name="Wallet"
        component={WalletScreen}
        options={{ title: 'Wallet' }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: theme.colors.background.primary,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.light,
    paddingTop: theme.spacing.sm,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.xs,
  },
  iconContainer: {
    width: 44,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    marginBottom: 2,
  },
  iconContainerActive: {
    backgroundColor: `${theme.colors.primary.green}15`,
  },
  tabLabel: {
    fontSize: theme.typography.fontSize.xs,
    fontWeight: theme.typography.fontWeight.medium,
    marginBottom: theme.spacing.xs,
  },
  indicator: {
    width: 20,
    height: 3,
    backgroundColor: theme.colors.primary.green,
    borderRadius: 1.5,
    marginTop: 2,
  },
});
