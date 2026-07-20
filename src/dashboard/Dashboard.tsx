import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { useAppStore } from '../store/useAppStore';
import { DashboardSection } from '../store/types';
import { NAV_ITEMS, Sidebar } from './Sidebar';
import { DashboardHeader } from './DashboardHeader';
import { OverviewSection } from './OverviewSection';
import { ProductsSection } from './ProductsSection';
import { OrdersSection } from './OrdersSection';
import { SalesSection } from './SalesSection';
import { CustomersSection } from './CustomersSection';
import { ProductModal } from './ProductModal';

export function Dashboard() {
  const section = useAppStore((s) => s.dashboardSection);
  const { width } = useWindowDimensions();
  const compact = width < 860;

  return (
    <View style={styles.root}>
      <View style={[styles.body, compact && { flexDirection: 'column' }]}>
        {!compact && <Sidebar />}
        <View style={styles.main}>
          <DashboardHeader section={section} compact={compact} />
          {compact && <CompactNav section={section} />}
          <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
            {section === 'overview' && <OverviewSection compact={compact} />}
            {section === 'products' && <ProductsSection compact={compact} />}
            {section === 'orders' && <OrdersSection compact={compact} />}
            {section === 'sales' && <SalesSection compact={compact} />}
            {section === 'customers' && <CustomersSection compact={compact} />}
          </ScrollView>
        </View>
      </View>
      <ProductModal />
    </View>
  );
}

function CompactNav({ section }: { section: DashboardSection }) {
  const goDashboard = useAppStore((s) => s.goDashboard);
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.compactNav}>
      {NAV_ITEMS.map((item) => {
        const on = section === item.key;
        return (
          <Pressable key={item.key} onPress={() => goDashboard(item.key)} style={[styles.compactNavItem, on && styles.compactNavItemOn]}>
            {item.icon(on ? '#fff' : colors.muted)}
            <Text style={[styles.compactNavLabel, { color: on ? '#fff' : colors.muted }]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  body: { flex: 1, flexDirection: 'row' },
  main: { flex: 1, minWidth: 0 },
  content: { padding: 24, paddingHorizontal: 28, paddingBottom: 40 },
  compactNav: { gap: 8, paddingHorizontal: 16, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.line },
  compactNavItem: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 11, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.line },
  compactNavItemOn: { backgroundColor: colors.accent, borderColor: colors.accent },
  compactNavLabel: { fontSize: 12.5, fontFamily: fonts.bodyExtraBold },
});
