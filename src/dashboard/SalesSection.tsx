import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { salesData } from '../store/useAppStore';
import { Avatar } from '../ui/Avatar';
import { CalendarIcon, DownloadIcon } from '../ui/Icon';

export function SalesSection({ compact }: { compact?: boolean }) {
  return (
    <View>
      <View style={[styles.summaryRow, compact && { flexWrap: 'wrap' }]}>
        <LinearGradient colors={['#1b8a5a', '#0f6b44']} style={[styles.summaryCard, compact ? { flexBasis: '100%' } : { flex: 1 }]}>
          <Text style={styles.summaryLabelLight}>Ingresos confirmados</Text>
          <Text style={styles.summaryValueLight}>Bs 42.190</Text>
          <Text style={styles.summarySubLight}>Verificado por Libélula</Text>
        </LinearGradient>
        <View style={[styles.summaryCard, styles.summaryCardLight, compact ? { flexBasis: '100%' } : { flex: 1 }]}>
          <Text style={styles.summaryLabel}>Pendiente de confirmar</Text>
          <Text style={[styles.summaryValue, { color: colors.urgeDark }]}>Bs 6.060</Text>
          <Text style={styles.summarySub}>4 pagos en proceso</Text>
        </View>
        <View style={[styles.summaryCard, styles.summaryCardLight, compact ? { flexBasis: '100%' } : { flex: 1 }]}>
          <Text style={styles.summaryLabel}>Ticket promedio</Text>
          <Text style={styles.summaryValue}>Bs 225</Text>
          <Text style={[styles.summarySub, { color: colors.accent }]}>+Bs 18 vs. mes anterior</Text>
        </View>
      </View>

      <View style={styles.table}>
        <View style={styles.tableHeader}>
          <Text style={styles.tableTitle}>Detalle de ingresos por subasta</Text>
          {!compact && (
            <View style={styles.tableActions}>
              <View style={styles.pillBtn}>
                <CalendarIcon />
                <Text style={styles.pillBtnText}>Julio 2026</Text>
              </View>
              <View style={styles.pillBtn}>
                <DownloadIcon />
                <Text style={styles.pillBtnText}>Exportar</Text>
              </View>
            </View>
          )}
        </View>
        {!compact && (
          <View style={styles.headRow}>
            <Text style={[styles.headCell, { flex: 1.4 }]}>USUARIO</Text>
            <Text style={[styles.headCell, { flex: 0.9 }]}>FECHA</Text>
            <Text style={[styles.headCell, { flex: 0.8 }]}>HORA</Text>
            <Text style={[styles.headCell, { flex: 1.8 }]}>PRODUCTO</Text>
            <Text style={[styles.headCell, { flex: 1 }]}>MONTO</Text>
            <Text style={[styles.headCell, { flex: 1.4 }]}>CONFIRMACIÓN</Text>
          </View>
        )}
        {salesData.map((r, i) => (
          <View key={i} style={compact ? styles.compactRow : styles.row}>
            {compact ? (
              <>
                <Avatar initials={r.init} gradient={r.grad} size={30} fontSize={11} />
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={styles.userHandle}>@{r.user}</Text>
                  <Text style={styles.product} numberOfLines={1}>
                    {r.product}
                  </Text>
                  <Text style={styles.date}>
                    {r.date} · {r.time}
                  </Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.amount}>{r.amount}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: r.ok ? colors.soft : colors.urgeSoft }]}>
                    <Text style={[styles.statusText, { color: r.ok ? colors.accentDark : colors.urgeDark }]}>
                      {r.ok ? '✓ ' : '● '}
                      {r.confirm}
                    </Text>
                  </View>
                </View>
              </>
            ) : (
              <>
                <View style={[styles.userWrap, { flex: 1.4 }]}>
                  <Avatar initials={r.init} gradient={r.grad} size={30} fontSize={11} />
                  <Text style={styles.userHandle}>@{r.user}</Text>
                </View>
                <Text style={[styles.date, { flex: 0.9 }]}>{r.date}</Text>
                <Text style={[styles.date, { flex: 0.8 }]}>{r.time}</Text>
                <Text style={[styles.product, { flex: 1.8 }]} numberOfLines={1}>
                  {r.product}
                </Text>
                <Text style={[styles.amount, { flex: 1 }]}>{r.amount}</Text>
                <View style={{ flex: 1.4 }}>
                  <View style={[styles.statusBadge, { backgroundColor: r.ok ? colors.soft : colors.urgeSoft }]}>
                    <Text style={[styles.statusText, { color: r.ok ? colors.accentDark : colors.urgeDark }]}>
                      {r.ok ? '✓ ' : '● '}
                      {r.confirm}
                    </Text>
                  </View>
                </View>
              </>
            )}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  summaryRow: { flexDirection: 'row', gap: 16, marginBottom: 18 },
  summaryCard: { borderRadius: 18, padding: 18, paddingHorizontal: 20 },
  summaryCardLight: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line },
  summaryLabelLight: { color: '#fff', fontSize: 12.5, fontFamily: fonts.bodyExtraBold, opacity: 0.85 },
  summaryValueLight: { color: '#fff', fontFamily: fonts.headingSemibold, fontSize: 28, marginTop: 8 },
  summarySubLight: { color: '#fff', fontSize: 12, fontFamily: fonts.bodyBold, opacity: 0.85, marginTop: 3 },
  summaryLabel: { fontSize: 12.5, fontFamily: fonts.bodyExtraBold, color: colors.muted },
  summaryValue: { fontFamily: fonts.headingSemibold, fontSize: 28, color: colors.ink, marginTop: 8 },
  summarySub: { fontSize: 12, fontFamily: fonts.bodyBold, color: colors.muted, marginTop: 3 },
  table: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, borderRadius: 18, overflow: 'hidden' },
  tableHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, paddingBottom: 16, flexWrap: 'wrap', gap: 10 },
  tableTitle: { fontFamily: fonts.headingSemibold, fontSize: 16, color: colors.ink },
  tableActions: { flexDirection: 'row', gap: 8 },
  pillBtn: { flexDirection: 'row', alignItems: 'center', gap: 7, height: 36, borderWidth: 1, borderColor: colors.line, borderRadius: 10, paddingHorizontal: 11 },
  pillBtnText: { fontSize: 12.5, fontFamily: fonts.bodyExtraBold, color: colors.muted },
  headRow: { flexDirection: 'row', paddingVertical: 12, paddingHorizontal: 20, backgroundColor: '#eef2ec' },
  headCell: { fontSize: 11.5, fontFamily: fonts.bodyBlack, color: colors.muted, letterSpacing: 0.3 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13, paddingHorizontal: 20, borderTopWidth: 1, borderTopColor: colors.line },
  compactRow: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 14, borderTopWidth: 1, borderTopColor: colors.line },
  userWrap: { flexDirection: 'row', alignItems: 'center', gap: 9, minWidth: 0 },
  userHandle: { fontFamily: fonts.bodyExtraBold, fontSize: 13, color: colors.accentDark },
  date: { fontSize: 13, fontFamily: fonts.bodyBold, color: colors.muted },
  product: { fontFamily: fonts.bodyExtraBold, fontSize: 13.5, color: colors.ink },
  amount: { fontFamily: fonts.heading, fontSize: 15, color: colors.ink },
  statusBadge: { alignSelf: 'flex-start', paddingHorizontal: 11, paddingVertical: 4, borderRadius: 9 },
  statusText: { fontSize: 11.5, fontFamily: fonts.bodyExtraBold },
});
