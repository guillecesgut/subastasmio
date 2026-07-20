import React from 'react';
import { Platform, StyleSheet, View, useWindowDimensions } from 'react-native';
import { colors } from './theme/colors';

const PHONE_WIDTH = 402;
const PHONE_HEIGHT = 874;

export function PhoneShell({ children }: { children: React.ReactNode }) {
  const { width, height } = useWindowDimensions();
  const shouldFrame = Platform.OS === 'web' && width > PHONE_WIDTH + 60 && height > PHONE_HEIGHT - 60;

  if (!shouldFrame) {
    return <View style={styles.fill}>{children}</View>;
  }

  return (
    <View style={styles.page}>
      <View style={styles.frame}>
        <View style={styles.notch} />
        <View style={styles.screen}>{children}</View>
        <View style={styles.homeIndicator} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: colors.bg },
  page: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#e4e4e4' },
  frame: {
    width: PHONE_WIDTH,
    height: PHONE_HEIGHT,
    borderRadius: 46,
    backgroundColor: '#0b0b0b',
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.35,
    shadowRadius: 40,
    elevation: 20,
  },
  screen: { flex: 1, borderRadius: 36, overflow: 'hidden', backgroundColor: colors.bg },
  notch: {
    position: 'absolute',
    top: 10,
    left: '50%',
    marginLeft: -70,
    width: 140,
    height: 28,
    borderRadius: 16,
    backgroundColor: '#0b0b0b',
    zIndex: 10,
  },
  homeIndicator: {
    position: 'absolute',
    bottom: 16,
    left: '50%',
    marginLeft: -60,
    width: 120,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.5)',
    zIndex: 10,
  },
});
