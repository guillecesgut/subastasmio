import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { buyerOrderData, useAppStore } from '../store/useAppStore';
import { ScreenHeader } from '../ui/ScreenHeader';
import { Swatch } from '../ui/Swatch';

export function OrdersScreen() {
  const go = useAppStore((s) => s.go);

  return (
    <View style={styles.wrap}>
      <ScreenHeader title="Mis compras" onBack={() => go('profile')} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.filterRow}>
          <View style={styles.filterOn}>
            <Text style={styles.filterOnText}>Todos</Text>
          </View>
          <View style={styles.filterOff}>
            <Text style={styles.filterOffText}>En camino</Text>
          </View>
          <View style={styles.filterOff}>
            <Text style={styles.filterOffText}>Entregado</Text>
          </View>
        </View>

        <View style={{ gap: 12 }}>
          {buyerOrderData.map((o, i) => (
            <View key={i} style={styles.card}>
              <Swatch gradient={o.grad} size={62} radius={14} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={styles.title} numberOfLines={1}>
                  {o.title}
                </Text>
                <Text style={styles.sub}>
                  {o.seller} · {o.date}
                </Text>
                <View style={styles.bottomRow}>
                  <Text style={styles.price}>{o.price}</Text>
                  <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>{o.status}</Text>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, paddingBottom: 96 },
  filterRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  filterOn: { backgroundColor: colors.accent, paddingHorizontal: 14, paddingVertical: 7, borderRadius: 11 },
  filterOnText: { color: '#fff', fontSize: 13, fontFamily: fonts.bodyExtraBold },
  filterOff: { backgroundColor: '#fff', borderWidth: 1, borderColor: colors.lineSoft, paddingHorizontal: 14, paddingVertical: 7, borderRadius: 11 },
  filterOffText: { color: colors.muted, fontSize: 13, fontFamily: fonts.bodyExtraBold },
  card: { flexDirection: 'row', gap: 12, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.lineSoft, borderRadius: 18, padding: 12 },
  title: { fontFamily: fonts.bodyExtraBold, fontSize: 14.5, color: colors.ink },
  sub: { fontSize: 12.5, fontFamily: fonts.bodyBold, color: colors.muted, marginTop: 1 },
  bottomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 7 },
  price: { fontFamily: fonts.headingSemibold, fontSize: 16, color: colors.ink },
  statusBadge: { backgroundColor: '#e7f4ec', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 8 },
  statusText: { color: colors.accentDark, fontSize: 11.5, fontFamily: fonts.bodyExtraBold },
});
