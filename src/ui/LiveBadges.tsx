import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { EyeIcon } from './Icon';

export function LiveBadge({ dark = true }: { dark?: boolean }) {
  return (
    <View style={[styles.pill, { backgroundColor: 'rgba(0,0,0,0.32)' }]}>
      <View style={styles.dot} />
      <Text style={styles.liveText}>EN VIVO</Text>
    </View>
  );
}

export function ViewersBadge({ count }: { count: number | string }) {
  return (
    <View style={[styles.pill, { backgroundColor: 'rgba(0,0,0,0.32)' }]}>
      <EyeIcon size={12} color="#fff" />
      <Text style={styles.viewersText}>{count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 9,
  },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.live },
  liveText: { color: '#fff', fontSize: 10, fontFamily: fonts.bodyBlack, letterSpacing: 0.5 },
  viewersText: { color: '#fff', fontSize: 10.5, fontFamily: fonts.bodyExtraBold },
});
