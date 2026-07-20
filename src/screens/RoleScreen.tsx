import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { useAppStore } from '../store/useAppStore';
import { ChevronRightIcon, CartIcon, StoreIcon } from '../ui/Icon';

export function RoleScreen() {
  const chooseBuyer = useAppStore((s) => s.chooseBuyer);
  const chooseSeller = useAppStore((s) => s.chooseSeller);
  const goLogin = useAppStore((s) => s.go);

  return (
    <LinearGradient colors={[colors.soft, colors.bg]} style={styles.wrap}>
      <View style={styles.hero}>
        <LinearGradient colors={['#1b8a5a', '#37b06f']} style={styles.logo}>
          <Text style={styles.logoText}>S</Text>
        </LinearGradient>
        <Text style={styles.brand}>SubastasMio</Text>
        <Text style={styles.tagline}>Subastas en vivo · Bolivia</Text>
      </View>

      <View style={styles.options}>
        <Text style={styles.question}>¿Cómo querés empezar?</Text>

        <Pressable style={styles.optionCard} onPress={chooseBuyer}>
          <View style={styles.optionIcon}>
            <CartIcon />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.optionTitle}>Quiero comprar</Text>
            <Text style={styles.optionSub}>Explorá y ganá subastas en vivo</Text>
          </View>
          <ChevronRightIcon />
        </Pressable>

        <Pressable style={styles.optionCard} onPress={chooseSeller}>
          <View style={styles.optionIcon}>
            <StoreIcon />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.optionTitle}>Quiero vender</Text>
            <Text style={styles.optionSub}>Transmití y subastá tus productos</Text>
          </View>
          <ChevronRightIcon />
        </Pressable>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          ¿Ya tenés cuenta?{' '}
          <Text style={styles.footerLink} onPress={() => goLogin('login')}>
            Iniciar sesión
          </Text>
        </Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1 },
  hero: { paddingTop: 92, paddingHorizontal: 26, alignItems: 'center' },
  logo: {
    width: 74,
    height: 74,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.32,
    shadowRadius: 26,
    elevation: 6,
  },
  logoText: { fontFamily: fonts.headingSemibold, fontSize: 38, color: '#fff' },
  brand: { fontFamily: fonts.headingSemibold, fontSize: 29, marginTop: 16, color: colors.ink, letterSpacing: -0.3 },
  tagline: { color: colors.muted, fontSize: 15, fontFamily: fonts.bodyBold, marginTop: 2 },
  options: { paddingHorizontal: 22, paddingTop: 36, gap: 14 },
  question: { fontFamily: fonts.heading, fontSize: 19, textAlign: 'center', color: colors.ink, marginBottom: 2 },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: colors.lineSoft,
    borderRadius: 20,
    padding: 18,
    shadowColor: '#16231d',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 2,
  },
  optionIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: colors.soft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionTitle: { fontFamily: fonts.headingSemibold, fontSize: 18, color: colors.ink },
  optionSub: { fontSize: 12.5, fontFamily: fonts.bodyBold, color: colors.muted, marginTop: 1 },
  footer: { marginTop: 'auto', padding: 20, alignItems: 'center' },
  footerText: { fontSize: 14, fontFamily: fonts.bodyBold, color: colors.muted },
  footerLink: { fontFamily: fonts.bodyExtraBold, color: colors.muted },
});
