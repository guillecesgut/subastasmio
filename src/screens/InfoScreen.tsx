import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { useAppStore } from '../store/useAppStore';
import { ScreenHeader } from '../ui/ScreenHeader';
import { PrimaryButton } from '../ui/PrimaryButton';
import { ShieldCheckIcon } from '../ui/Icon';

function FieldRow({ label, value, status, statusColor, statusBg }: { label: string; value: string; status: string; statusColor: string; statusBg: string }) {
  return (
    <View style={styles.fieldRow}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.fieldValueRow}>
        <Text style={styles.fieldValue}>{value}</Text>
        <View style={[styles.statusBadge, { backgroundColor: statusBg }]}>
          <Text style={[styles.statusText, { color: statusColor }]}>{status}</Text>
        </View>
      </View>
    </View>
  );
}

export function InfoScreen() {
  const go = useAppStore((s) => s.go);

  return (
    <View style={styles.wrap}>
      <ScreenHeader title="Información personal" onBack={() => go('profile')} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.verifyCard}>
          <View style={styles.verifyHeader}>
            <ShieldCheckIcon size={18} color={colors.accentDark} />
            <Text style={styles.verifyTitle}>Verificación de identidad</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: '80%' }]} />
          </View>
          <Text style={styles.verifyHint}>4 de 5 datos verificados</Text>
        </View>

        <View style={styles.card}>
          <FieldRow label="Nombre" value="Camila" status="✓ Verificado" statusColor={colors.accent} statusBg="transparent" />
          <FieldRow label="Apellido" value="Rojas" status="✓ Verificado" statusColor={colors.accent} statusBg="transparent" />
          <FieldRow label="Teléfono" value="🇧🇴 +591 712 34567" status="✓ Verificado" statusColor={colors.accent} statusBg="transparent" />
          <FieldRow label="Correo electrónico" value="camila.rojas@correo.bo" status="✓ Verificado" statusColor={colors.accent} statusBg="transparent" />
          <View style={[styles.fieldRow, { borderBottomWidth: 0 }]}>
            <Text style={styles.fieldLabel}>Dirección física</Text>
            <View style={styles.fieldValueRow}>
              <Text style={[styles.fieldValue, { flex: 1 }]}>Av. Ballivián #234, La Paz</Text>
              <View style={[styles.statusBadge, { backgroundColor: '#fdecdf' }]}>
                <Text style={[styles.statusText, { color: colors.urge }]}>Pendiente</Text>
              </View>
            </View>
          </View>
        </View>

        <PrimaryButton label="Verificar dirección" style={{ marginTop: 16 }} height={52} fontSize={17} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, paddingBottom: 30 },
  verifyCard: { backgroundColor: colors.soft, borderRadius: 18, padding: 15, marginBottom: 18 },
  verifyHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 9 },
  verifyTitle: { fontFamily: fonts.bodyExtraBold, fontSize: 14, color: colors.accentDark },
  progressTrack: { height: 7, borderRadius: 4, backgroundColor: '#cfe6d8', overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: colors.accent, borderRadius: 4 },
  verifyHint: { fontSize: 12, fontFamily: fonts.bodyBold, color: colors.accentDark, marginTop: 7 },
  card: { backgroundColor: '#fff', borderRadius: 18, overflow: 'hidden', borderWidth: 1, borderColor: colors.lineSoft },
  fieldRow: { padding: 13, paddingHorizontal: 15, borderBottomWidth: 1, borderBottomColor: colors.lineSoft },
  fieldLabel: { fontSize: 12, fontFamily: fonts.bodyExtraBold, color: colors.muted },
  fieldValueRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 2, gap: 10 },
  fieldValue: { fontFamily: fonts.bodyBold, fontSize: 15, color: colors.ink },
  statusBadge: { paddingHorizontal: 9, paddingVertical: 3, borderRadius: 8 },
  statusText: { fontSize: 11.5, fontFamily: fonts.bodyExtraBold },
});
