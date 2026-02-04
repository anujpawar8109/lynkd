import { theme } from '../../theme/appTheme';
import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md' | 'lg';
  style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  style,
}) => {
  const variantStyles = {
    default: {
      backgroundColor: theme.colors.background.tertiary,
      color: theme.colors.text.primary,
    },
    success: {
      backgroundColor: `${theme.colors.status.success}20`,
      color: theme.colors.status.success,
    },
    warning: {
      backgroundColor: `${theme.colors.status.warning}20`,
      color: theme.colors.status.warning,
    },
    error: {
      backgroundColor: `${theme.colors.status.error}20`,
      color: theme.colors.status.error,
    },
    info: {
      backgroundColor: `${theme.colors.status.info}20`,
      color: theme.colors.status.info,
    },
  };

  const sizeStyles = {
    sm: {
      paddingVertical: 2,
      paddingHorizontal: 6,
      fontSize: theme.typography.fontSize.xs - 2,
    },
    md: {
      paddingVertical: 4,
      paddingHorizontal: 8,
      fontSize: theme.typography.fontSize.xs,
    },
    lg: {
      paddingVertical: 6,
      paddingHorizontal: 12,
      fontSize: theme.typography.fontSize.sm,
    },
  };

  const variantStyle = variantStyles[variant];
  const sizeStyle = sizeStyles[size];

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: variantStyle.backgroundColor },
        { paddingVertical: sizeStyle.paddingVertical, paddingHorizontal: sizeStyle.paddingHorizontal },
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          { color: variantStyle.color, fontSize: sizeStyle.fontSize },
        ]}
      >
        {children}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    borderRadius: theme.borderRadius.full,
    alignSelf: 'flex-start',
  },
  text: {
    fontWeight: theme.typography.fontWeight.medium,
    fontFamily: theme.fonts.figtree,
  },
});

export default Badge;
