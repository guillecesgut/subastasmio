import React from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { useAppStore } from '../store/useAppStore';
import { BackButton } from '../ui/ScreenHeader';
import { PrimaryButton } from '../ui/PrimaryButton';

export function SignupScreen() {
  const goRole = useAppStore((s) => s.goRole);
  const finishSignup = useAppStore((s) => s.finishSignup);
  const pendingRole = useAppStore((s) => s.pendingRole);
  const title = pendingRole === 'seller' ? 'Crear cuenta de vendedor' : 'Crear cuenta';

  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <BackButton onPress={goRole} />
        <Text style={styles.title}>{title}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>Nombre</Text>
            <TextInput placeholder="Camila" placeholderTextColor={colors.placeholder} style={styles.input} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>Apellido</Text>
            <TextInput placeholder="Rojas" placeholderTextColor={colors.placeholder} style={styles.input} />
          </View>
        </View>

        <View>
          <Text style={styles.label}>Teléfono</Text>
          <View style={styles.phoneRow}>
            <View style={styles.phonePrefix}>
              <Text style={styles.phonePrefixText}>🇧🇴 +591</Text>
            </View>
            <TextInput placeholder="7 123 4567" placeholderTextColor={colors.placeholder} style={[styles.input, { flex: 1 }]} keyboardType="phone-pad" />
          </View>
          <Text style={styles.hint}>Disponible solo en Bolivia (+591)</Text>
        </View>

        <View>
          <Text style={styles.label}>Correo electrónico</Text>
          <TextInput placeholder="camila.rojas@correo.bo" placeholderTextColor={colors.placeholder} style={styles.input} keyboardType="email-address" autoCapitalize="none" />
        </View>

        <View>
          <Text style={styles.label}>Dirección física</Text>
          <TextInput
            placeholder="Av. Ballivián #234, Zona Sur, La Paz"
            placeholderTextColor={colors.placeholder}
            style={[styles.input, styles.textarea]}
            multiline
          />
        </View>

        <View>
          <Text style={styles.label}>Contraseña</Text>
          <TextInput placeholder="Mínimo 8 caracteres" placeholderTextColor={colors.placeholder} style={styles.input} secureTextEntry />
        </View>

        <Text style={styles.terms}>
          Al continuar aceptás los <Text style={styles.link}>Términos</Text> y la <Text style={styles.link}>Política de privacidad</Text> de SubastasMio.
        </Text>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton label="Crear cuenta" onPress={finishSignup} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg },
  header: { paddingTop: 58, paddingHorizontal: 18, paddingBottom: 12, flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { fontFamily: fonts.headingSemibold, fontSize: 22, color: colors.ink },
  form: { paddingHorizontal: 22, paddingBottom: 20, gap: 13 },
  row: { flexDirection: 'row', gap: 12 },
  label: { fontSize: 13, fontFamily: fonts.bodyBold, color: colors.muted, marginHorizontal: 4, marginBottom: 6 },
  input: {
    width: '100%',
    height: 50,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.lineSoft,
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    fontSize: 15.5,
    fontFamily: fonts.bodyBold,
    color: colors.ink,
  },
  textarea: { height: 72, paddingTop: 12, textAlignVertical: 'top' },
  phoneRow: { flexDirection: 'row', gap: 8 },
  phonePrefix: {
    height: 50,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.lineSoft,
    backgroundColor: colors.soft,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  phonePrefixText: { fontFamily: fonts.bodyExtraBold, fontSize: 15, color: colors.accentDark },
  hint: { fontSize: 12, fontFamily: fonts.bodyBold, color: colors.muted, marginTop: 6, marginHorizontal: 4 },
  terms: { fontSize: 12.5, fontFamily: fonts.body, color: colors.muted, lineHeight: 18, marginHorizontal: 2, marginTop: 2 },
  link: { color: colors.accent, fontFamily: fonts.bodyBold },
  footer: { padding: 22, paddingBottom: 30, borderTopWidth: 1, borderTopColor: colors.lineSoft, backgroundColor: '#fff' },
});
