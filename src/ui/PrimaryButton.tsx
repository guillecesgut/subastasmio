import React from 'react';
import { ActivityIndicator, Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { colors, shadow } from '../theme/colors';
import { fonts } from '../theme/fonts';

export function PrimaryButton({
  label,
  onPress,
  style,
  disabled,
  height = 54,
  fontSize = 18,
  backgroundColor = colors.accent,
  textColor = '#fff',
  withShadow = true,
  icon,
}: {
  label: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  height?: number;
  fontSize?: number;
  backgroundColor?: string;
  textColor?: string;
  withShadow?: boolean;
  icon?: React.ReactNode;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        { height, backgroundColor, opacity: disabled ? 0.5 : pressed ? 0.85 : 1 },
        withShadow ? shadow.accentButton : null,
        style,
      ]}
    >
      {icon}
      <Text style={[styles.label, { color: textColor, fontSize }]}>{label}</Text>
    </Pressable>
  );
}

export function SecondaryButton({
  label,
  onPress,
  style,
  height = 52,
}: {
  label: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  height?: number;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.secondary, { height, opacity: pressed ? 0.7 : 1 }, style]}
    >
      <Text style={styles.secondaryLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  label: {
    fontFamily: fonts.headingSemibold,
  },
  secondary: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.lineSoft,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryLabel: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 15,
    color: colors.ink,
  },
});
