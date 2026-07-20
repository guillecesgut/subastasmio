import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GradientKey } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { GradientBox } from './GradientBox';

export function Avatar({
  initials,
  gradient,
  size = 40,
  radius,
  fontSize,
}: {
  initials: string;
  gradient: GradientKey;
  size?: number;
  radius?: number;
  fontSize?: number;
}) {
  return (
    <GradientBox
      gradient={gradient}
      style={[
        styles.wrap,
        { width: size, height: size, borderRadius: radius ?? size / 2 },
      ]}
    >
      <Text style={{ color: '#fff', fontFamily: fonts.bodyBlack, fontSize: fontSize ?? size * 0.36 }}>{initials}</Text>
    </GradientBox>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
