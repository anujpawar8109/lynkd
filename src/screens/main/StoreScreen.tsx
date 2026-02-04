/**
 * Store Screen - Product management and orders
 */
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { theme } from '../../theme/appTheme';
import { RootStackParamList } from '../../navigation/types';

type StoreScreenNavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface Props {
  navigation: StoreScreenNavigationProp;
}

export default function StoreScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Store</Text>
        <TouchableOpacity onPress={() => navigation.navigate('ProductsList')}>
          <Ionicons name="add-circle-outline" size={28} color={theme.colors.primary.green} />
        </TouchableOpacity>
      </View>
      
      <ScrollView style={styles.content}>
        <View style={styles.placeholder}>
          <Ionicons name="storefront-outline" size={64} color={theme.colors.border.medium} />
          <Text style={styles.placeholderText}>Products and Orders</Text>
          <Text style={styles.placeholderSubtext}>Manage your store here</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.secondary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing.md,
    backgroundColor: '#FFF',
  },
  title: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
  },
  content: {
    flex: 1,
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
  },
  placeholderText: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing.md,
  },
  placeholderSubtext: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.light,
    marginTop: theme.spacing.sm,
  },
});
