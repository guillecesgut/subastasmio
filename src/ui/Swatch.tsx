import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { GradientKey } from '../theme/colors';
import { GradientBox } from './GradientBox';

export function Swatch({
  gradient,
  size = 48,
  radius = 13,
  style,
}: {
  gradient: GradientKey;
  size?: number;
  radius?: number;
  style?: StyleProp<ViewStyle>;
}) {
  return <GradientBox gradient={gradient} style={[{ width: size, height: size, borderRadius: radius }, style]} />;
}
