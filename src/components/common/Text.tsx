import { theme } from '../../theme/appTheme';
import React from 'react';
import { Text as RNText, TextProps as RNTextProps, StyleSheet } from 'react-native';

interface TextProps extends RNTextProps {
  variant?: 'heading' | 'subheading' | 'body' | 'caption' | 'label';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  color?: string;
}

export const Text: React.FC<TextProps> = ({
  children,
  variant = 'body',
  weight = 'normal',
  color = theme.colors.text.primary,
  style,
  ...props
}) => {
  const variantStyles = {
    heading: styles.heading,
    subheading: styles.subheading,
    body: styles.body,
    caption: styles.caption,
    label: styles.label,
  };

  const weightStyles = {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  } as const;

  return (
    <RNText
      style={[
        variantStyles[variant],
        { fontWeight: weightStyles[weight], color },
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
};

const styles = StyleSheet.create({
  heading: {
    fontSize: theme.typography.fontSize['2xl'],
    lineHeight: 32,
  },
  subheading: {
    fontSize: theme.typography.fontSize.lg,
    lineHeight: 24,
  },
  body: {
    fontSize: theme.typography.fontSize.base,
    lineHeight: 22,
  },
  caption: {
    fontSize: theme.typography.fontSize.sm,
    lineHeight: 18,
  },
  label: {
    fontSize: theme.typography.fontSize.xs,
    lineHeight: 16,
  },
});

export default Text;
