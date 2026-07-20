import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { GradientKey, gradients } from '../theme/colors';

export function GradientBox({
  gradient,
  style,
  children,
}: {
  gradient: GradientKey;
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
}) {
  const colors = gradients[gradient];
  return (
    <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={style}>
      {children}
    </LinearGradient>
  );
}
