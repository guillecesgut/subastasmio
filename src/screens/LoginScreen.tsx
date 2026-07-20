import React from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { useAppStore } from '../store/useAppStore';
import { BackButton } from '../ui/ScreenHeader';
import { PrimaryButton, SecondaryButton } from '../ui/PrimaryButton';

export function LoginScreen() {
  const goRole = useAppStore((s) => s.goRole);
  const goHome = useAppStore((s) => s.go);
  const goSignup = useAppStore((s) => s.go);

  return (
    <LinearGradient colors={[colors.soft, colors.bg]} style={styles.wrap}>
      <View style={styles.topBar}>
        <BackButton onPress={goRole} />
      </View>
      <View style={styles.hero}>
        <LinearGradient colors={['#1b8a5a', '#37b06f']} style={styles.logo}>
          <Text style={styles.logoText}>S</Text>
        </LinearGradient>
        <Text style={styles.brand}>SubastasMio</Text>
        <Text style={styles.tagline}>Subastas en vivo · Bolivia</Text>
      </View>

      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        <View>
          <Text style={styles.label}>Correo electrónico</Text>
          <TextInput placeholder="tucorreo@correo.bo" placeholderTextColor={colors.placeholder} style={styles.input} keyboardType="email-address" autoCapitalize="none" />
        </View>
        <View>
          <Text style={styles.label}>Contraseña</Text>
          <TextInput placeholder="••••••••" placeholderTextColor={colors.placeholder} style={styles.input} secureTextEntry />
        </View>
        <Text style={styles.forgot}>¿Olvidaste tu contraseña?</Text>
        <PrimaryButton label="Entrar" onPress={() => goHome('home')} style={{ marginTop: 2 }} />
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>o</Text>
          <View style={styles.dividerLine} />
        </View>
        <SecondaryButton label="Continuar con Google" onPress={() => goHome('home')} />
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          ¿No tenés cuenta?{' '}
          <Text style={styles.footerLink} onPress={() => goSignup('signup')}>
            Crear cuenta
          </Text>
        </Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1 },
  topBar: { paddingTop: 52, paddingHorizontal: 18 },
  hero: { paddingTop: 40, paddingHorizontal: 26, alignItems: 'center' },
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
  form: { paddingHorizontal: 24, paddingTop: 34, paddingBottom: 24, gap: 14 },
  label: { fontSize: 13, fontFamily: fonts.bodyBold, color: colors.muted, marginHorizontal: 4, marginBottom: 6 },
  input: {
    width: '100%',
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.lineSoft,
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    fontSize: 16,
    fontFamily: fonts.bodyBold,
    color: colors.ink,
  },
  forgot: { textAlign: 'right', fontSize: 13.5, fontFamily: fonts.bodyBold, color: colors.accent },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 6, marginHorizontal: 2 },
  dividerLine: { flex: 1, height: 1, backgroundColor: colors.lineSoft },
  dividerText: { color: colors.muted, fontSize: 12.5, fontFamily: fonts.bodyExtraBold },
  footer: { padding: 22, alignItems: 'center' },
  footerText: { fontSize: 14.5, fontFamily: fonts.bodyBold, color: colors.muted },
  footerLink: { fontFamily: fonts.bodyExtraBold, color: colors.muted },
});
