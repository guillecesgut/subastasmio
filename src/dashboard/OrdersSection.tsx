import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { dashOrderData, useAppStore } from '../store/useAppStore';
import { Swatch } from '../ui/Swatch';

export function OrdersSection({ compact }: { compact?: boolean }) {
  const tab = useAppStore((s) => s.dashOrderTab);
  const setTab = useAppStore((s) => s.setOrderTab);

  const pendingCount = dashOrderData.filter((o) => !o.verified).length;
  const verifiedCount = dashOrderData.filter((o) => o.verified).length;
  const filtered = tab === 'pending' ? dashOrderData.filter((o) => !o.verified) : tab === 'verified' ? dashOrderData.filter((o) => o.verified) : dashOrderData;

  const tabs: { key: 'all' | 'pending' | 'verified'; label: string; count: number }[] = [
    { key: 'all', label: 'Todas', count: dashOrderData.length },
    { key: 'pending', label: 'Pendiente de pago', count: pendingCount },
    { key: 'verified', label: 'Verificado por pasarela', count: verifiedCount },
  ];

  return (
    <View>
      <View style={styles.tabRow}>
        {tabs.map((t) => {
          const on = tab === t.key;
          return (
            <Pressable key={t.key} onPress={() => setTab(t.key)} style={[styles.tab, on ? styles.tabOn : styles.tabOff]}>
              <Text style={[styles.tabText, { color: on ? '#fff' : colors.muted }]}>
                {t.label} <Text style={{ opacity: 0.7 }}>{t.count}</Text>
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.table}>
        {!compact && (
          <View style={styles.headRow}>
            <Text style={[styles.headCell, { flex: 1.1 }]}>PEDIDO</Text>
            <Text style={[styles.headCell, { flex: 2 }]}>PRODUCTO</Text>
            <Text style={[styles.headCell, { flex: 1.3 }]}>COMPRADOR</Text>
            <Text style={[styles.headCell, { flex: 1 }]}>MONTO</Text>
            <Text style={[styles.headCell, { flex: 1.2 }]}>MÉTODO</Text>
            <Text style={[styles.headCell, { flex: 1.3 }]}>ESTADO</Text>
          </View>
        )}
        {filtered.map((o) => (
          <View key={o.id} style={compact ? styles.compactRow : styles.row}>
            {compact ? (
              <>
                <Swatch gradient={o.grad} size={34} radius={9} />
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={styles.product} numberOfLines={1}>
                    {o.product}
                  </Text>
                  <Text style={styles.date}>
                    {o.id} · @{o.buyer}
                  </Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.amount}>{o.amount}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: o.verified ? colors.soft : colors.urgeSoft }]}>
                    <Text style={[styles.statusText, { color: o.verified ? colors.accentDark : colors.urgeDark }]}>
                      {o.verified ? '✓ ' : '● '}
                      {o.status}
                    </Text>
                  </View>
                </View>
              </>
            ) : (
              <>
                <Text style={[styles.orderId, { flex: 1.1 }]}>{o.id}</Text>
                <View style={[styles.productWrap, { flex: 2 }]}>
                  <Swatch gradient={o.grad} size={34} radius={9} />
                  <View style={{ minWidth: 0 }}>
                    <Text style={styles.product} numberOfLines={1}>
                      {o.product}
                    </Text>
                    <Text style={styles.date}>{o.date}</Text>
                  </View>
                </View>
                <Text style={[styles.buyer, { flex: 1.3 }]}>@{o.buyer}</Text>
                <Text style={[styles.amount, { flex: 1 }]}>{o.amount}</Text>
                <Text style={[styles.method, { flex: 1.2 }]}>{o.method}</Text>
                <View style={{ flex: 1.3 }}>
                  <View style={[styles.statusBadge, { backgroundColor: o.verified ? colors.soft : colors.urgeSoft }]}>
                    <Text style={[styles.statusText, { color: o.verified ? colors.accentDark : colors.urgeDark }]}>
                      {o.verified ? '✓ ' : '● '}
                      {o.status}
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
  tabRow: { flexDirection: 'row', gap: 9, marginBottom: 18, flexWrap: 'wrap' },
  tab: { paddingVertical: 9, paddingHorizontal: 16, borderRadius: 12, borderWidth: 1 },
  tabOn: { backgroundColor: colors.accent, borderColor: colors.accent },
  tabOff: { backgroundColor: '#fff', borderColor: colors.line },
  tabText: { fontSize: 13.5, fontFamily: fonts.bodyExtraBold },
  table: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, borderRadius: 18, overflow: 'hidden' },
  headRow: { flexDirection: 'row', paddingVertical: 13, paddingHorizontal: 20, backgroundColor: '#eef2ec' },
  headCell: { fontSize: 11.5, fontFamily: fonts.bodyBlack, color: colors.muted, letterSpacing: 0.3 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 20, borderTopWidth: 1, borderTopColor: colors.line },
  compactRow: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 14, borderTopWidth: 1, borderTopColor: colors.line },
  orderId: { fontFamily: fonts.bodyBlack, fontSize: 13, color: colors.muted },
  productWrap: { flexDirection: 'row', alignItems: 'center', gap: 11, minWidth: 0 },
  product: { fontFamily: fonts.bodyExtraBold, fontSize: 13.5, color: colors.ink },
  date: { fontSize: 11.5, fontFamily: fonts.bodyBold, color: colors.muted },
  buyer: { fontFamily: fonts.bodyExtraBold, fontSize: 13, color: colors.accentDark },
  amount: { fontFamily: fonts.heading, fontSize: 15, color: colors.ink },
  method: { fontSize: 13, fontFamily: fonts.bodyBold, color: colors.muted },
  statusBadge: { alignSelf: 'flex-start', paddingHorizontal: 11, paddingVertical: 4, borderRadius: 9 },
  statusText: { fontSize: 11.5, fontFamily: fonts.bodyExtraBold },
});
