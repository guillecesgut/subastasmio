import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { useAppStore } from '../store/useAppStore';
import { HeartIcon, HomeIcon, UserIcon } from '../ui/Icon';

export function TabBar() {
  const screen = useAppStore((s) => s.screen);
  const go = useAppStore((s) => s.go);

  const homeOn = screen === 'home';
  const favOn = screen === 'favorites';
  const profileOn = ['profile', 'orders', 'faq', 'info'].includes(screen);

  const homeColor = homeOn ? colors.accent : colors.placeholder;
  const favColor = favOn ? colors.accent : colors.placeholder;
  const profileColor = profileOn ? colors.accent : colors.placeholder;

  return (
    <View style={styles.wrap}>
      <Pressable style={styles.item} onPress={() => go('home')}>
        <HomeIcon color={homeColor} />
        <Text style={[styles.label, { color: homeColor }]}>Inicio</Text>
      </Pressable>
      <Pressable style={styles.item} onPress={() => go('favorites')}>
        <HeartIcon color={favColor} />
        <Text style={[styles.label, { color: favColor }]}>Favoritos</Text>
      </Pressable>
      <Pressable style={styles.item} onPress={() => go('profile')}>
        <UserIcon color={profileColor} />
        <Text style={[styles.label, { color: profileColor }]}>Perfil</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: colors.lineSoft,
    paddingTop: 9,
    paddingBottom: 24,
    paddingHorizontal: 8,
  },
  item: { flex: 1, alignItems: 'center', gap: 3 },
  label: { fontSize: 11, fontFamily: fonts.bodyExtraBold },
});
