import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { DashboardSection } from '../store/types';
import { BellIcon, CalendarIcon, SearchIcon } from '../ui/Icon';

const TITLES: Record<DashboardSection, [string, string]> = {
  overview: ['Resumen', 'Rendimiento de tu tienda en vivo'],
  products: ['Productos', 'Creá y gestioná tu catálogo antes de subastar'],
  orders: ['Órdenes', 'Órdenes completadas y estado de pago'],
  sales: ['Ventas', 'Detalle de ingresos por subasta'],
  customers: ['Clientes', 'Historial y mensajería con tus compradores'],
};

export function DashboardHeader({ section, compact }: { section: DashboardSection; compact?: boolean }) {
  const [title, subtitle] = TITLES[section];
  return (
    <View style={styles.header}>
      <View style={{ flex: 1, minWidth: 120 }}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {subtitle}
        </Text>
      </View>
      {!compact && (
        <View style={styles.searchBar}>
          <SearchIcon size={16} />
          <TextInput placeholder="Buscar producto, orden, cliente…" placeholderTextColor={colors.placeholder} style={styles.searchInput} />
        </View>
      )}
      {!compact && (
        <Pressable style={styles.rangeBtn}>
          <CalendarIcon />
          <Text style={styles.rangeText}>Últimos 30 días</Text>
        </Pressable>
      )}
      <Pressable style={styles.iconBtn}>
        <BellIcon />
        <View style={styles.iconDot} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 28,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    backgroundColor: colors.bg,
    flexWrap: 'wrap',
  },
  title: { fontFamily: fonts.headingSemibold, fontSize: 23, color: colors.ink },
  subtitle: { fontSize: 13, fontFamily: fonts.bodyBold, color: colors.muted, marginTop: 1 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    height: 42,
    width: 280,
    borderRadius: 13,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: 13,
  },
  searchInput: { flex: 1, fontSize: 14, fontFamily: fonts.bodyBold, color: colors.ink },
  rangeBtn: { height: 42, paddingHorizontal: 15, borderRadius: 13, borderWidth: 1, borderColor: colors.line, backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', gap: 8 },
  rangeText: { fontFamily: fonts.bodyExtraBold, fontSize: 13.5, color: colors.ink },
  iconBtn: { width: 42, height: 42, borderRadius: 13, borderWidth: 1, borderColor: colors.line, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  iconDot: { position: 'absolute', top: 9, right: 9, width: 7, height: 7, borderRadius: 4, backgroundColor: colors.urge, borderWidth: 2, borderColor: '#fff' },
});
