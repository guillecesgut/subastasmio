import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { dashOrderData, useAppStore } from '../store/useAppStore';
import { DashboardSection } from '../store/types';
import { CustomersIcon, DashboardIcon, OrdersIcon, SalesIcon, StoreIcon } from '../ui/Icon';

export const NAV_ITEMS: { key: DashboardSection; label: string; icon: (color: string) => React.ReactNode }[] = [
  { key: 'overview', label: 'Resumen', icon: (c) => <DashboardIcon color={c} /> },
  { key: 'products', label: 'Productos', icon: (c) => <StoreIcon size={20} color={c} /> },
  { key: 'orders', label: 'Órdenes', icon: (c) => <OrdersIcon color={c} /> },
  { key: 'sales', label: 'Ventas', icon: (c) => <SalesIcon color={c} /> },
  { key: 'customers', label: 'Clientes', icon: (c) => <CustomersIcon color={c} /> },
];

export function Sidebar() {
  const section = useAppStore((s) => s.dashboardSection);
  const goDashboard = useAppStore((s) => s.goDashboard);
  const goBroadcast = useAppStore((s) => s.goBroadcast);
  const pendingCount = dashOrderData.filter((o) => !o.verified).length;

  return (
    <View style={styles.wrap}>
      <View style={styles.brandRow}>
        <LinearGradient colors={['#1b8a5a', '#37b06f']} style={styles.brandIcon}>
          <Text style={styles.brandIconText}>S</Text>
        </LinearGradient>
        <View>
          <Text style={styles.brandText}>SubastasMio</Text>
          <Text style={styles.brandSub}>Panel de vendedor</Text>
        </View>
      </View>

      <View style={{ gap: 5 }}>
        {NAV_ITEMS.map((item) => {
          const on = section === item.key;
          return (
            <Pressable key={item.key} onPress={() => goDashboard(item.key)} style={[styles.navItem, on && styles.navItemOn]}>
              {on && <View style={styles.navBar} />}
              {item.icon(on ? '#fff' : '#7f9a8d')}
              <Text style={[styles.navLabel, { color: on ? '#fff' : '#9fb5aa' }]}>{item.label}</Text>
              {item.key === 'orders' && pendingCount > 0 && (
                <View style={styles.navBadge}>
                  <Text style={styles.navBadgeText}>{pendingCount}</Text>
                </View>
              )}
            </Pressable>
          );
        })}
      </View>

      <View style={styles.promo}>
        <View style={styles.promoRow}>
          <View style={styles.promoDot} />
          <Text style={styles.promoLabel}>LISTO PARA VENDER</Text>
        </View>
        <Text style={styles.promoTitle}>Iniciá una subasta en vivo</Text>
        <Pressable style={styles.promoBtn} onPress={goBroadcast}>
          <Text style={styles.promoBtnText}>Transmitir ahora</Text>
        </Pressable>
      </View>

      <View style={styles.accountRow}>
        <View style={styles.accountAvatar}>
          <Text style={styles.accountAvatarText}>RA</Text>
        </View>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={styles.accountName} numberOfLines={1}>
            Relojería Andina
          </Text>
          <Text style={styles.accountSub}>Cuenta verificada</Text>
        </View>
      </View>
    </View>
  );
}

const SIDEBAR_WIDTH = 250;

const styles = StyleSheet.create({
  wrap: { width: SIDEBAR_WIDTH, flexShrink: 0, backgroundColor: colors.sideDark, padding: 22, paddingHorizontal: 16 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 8, paddingBottom: 22 },
  brandIcon: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  brandIconText: { color: '#fff', fontFamily: fonts.headingSemibold, fontSize: 20 },
  brandText: { fontFamily: fonts.headingSemibold, fontSize: 18, color: '#fff', lineHeight: 20 },
  brandSub: { fontSize: 11, fontFamily: fonts.bodyExtraBold, color: colors.sideDarkSub, marginTop: 2 },
  navItem: { position: 'relative', flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 11, paddingHorizontal: 13, borderRadius: 13 },
  navItemOn: { backgroundColor: 'rgba(255,255,255,0.09)' },
  navBar: { position: 'absolute', left: -16, top: '50%', marginTop: -11, width: 4, height: 22, borderRadius: 3, backgroundColor: colors.urge },
  navLabel: { fontFamily: fonts.bodyExtraBold, fontSize: 14.5, flex: 1 },
  navBadge: { backgroundColor: colors.urge, paddingHorizontal: 7, paddingVertical: 1, borderRadius: 8 },
  navBadgeText: { color: '#fff', fontSize: 11, fontFamily: fonts.bodyBlack },
  promo: { marginTop: 'auto', borderRadius: 18, padding: 16, backgroundColor: colors.urge },
  promoRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  promoDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#fff' },
  promoLabel: { color: '#fff', fontSize: 11.5, fontFamily: fonts.bodyBlack, letterSpacing: 0.4 },
  promoTitle: { fontFamily: fonts.heading, fontSize: 16, color: '#fff', marginTop: 8, marginBottom: 12, lineHeight: 20 },
  promoBtn: { height: 40, borderRadius: 12, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  promoBtnText: { color: colors.urgeDark, fontFamily: fonts.bodyBlack, fontSize: 13.5 },
  accountRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingTop: 14, paddingHorizontal: 6 },
  accountAvatar: { width: 36, height: 36, borderRadius: 11, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
  accountAvatarText: { color: '#fff', fontFamily: fonts.bodyBlack, fontSize: 13 },
  accountName: { fontFamily: fonts.bodyExtraBold, fontSize: 13.5, color: '#fff' },
  accountSub: { fontSize: 11, fontFamily: fonts.bodyBold, color: colors.sideDarkSub },
});

export { SIDEBAR_WIDTH };
