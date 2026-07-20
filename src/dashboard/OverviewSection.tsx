import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient as SvgLinearGradient, Polygon, Polyline, Stop } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, gradients } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { useAppStore } from '../store/useAppStore';
import { Avatar } from '../ui/Avatar';
import { Swatch } from '../ui/Swatch';
import { NewCustomersIcon, OrdersKpiIcon, RevenueIcon } from '../ui/Icon';

interface Kpi {
  label: string;
  value: string;
  delta: string;
  up: boolean;
  icon: React.ReactNode;
  iconBg: string;
}

const kpis: Kpi[] = [
  { label: 'Ingresos del mes', value: 'Bs 48.250', delta: '+12.4%', up: true, icon: <RevenueIcon />, iconBg: colors.soft },
  { label: 'Órdenes', value: '214', delta: '+8.1%', up: true, icon: <OrdersKpiIcon />, iconBg: colors.soft },
  { label: 'Vistas en vivo', value: '128.4k', delta: '+23%', up: true, icon: <RevenueIcon color={colors.urge} />, iconBg: colors.urgeSoft },
  { label: 'Clientes nuevos', value: '38', delta: '-4%', up: false, icon: <NewCustomersIcon />, iconBg: colors.urgeSoft },
];

const barVals = [28, 34, 30, 42, 38, 46, 40, 52];
const barLabels = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'];
const barMax = Math.max(...barVals);

const viewsVals = [3.2, 4.1, 3.8, 5.6, 4.9, 6.4, 7.9];
const W = 320,
  H = 120,
  PAD = 10;
const vMax = Math.max(...viewsVals);
const vMin = Math.min(...viewsVals);
const points = viewsVals.map((v, i) => {
  const x = PAD + (i * (W - 2 * PAD)) / (viewsVals.length - 1);
  const y = H - PAD - ((v - vMin) / (vMax - vMin)) * (H - 2 * PAD);
  return [x, y] as const;
});
const viewsLine = points.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
const viewsArea = `${PAD},${H - PAD} ${viewsLine} ${W - PAD},${H - PAD}`;
const lastPoint = points[points.length - 1];

const topProductsRaw = [
  { name: 'Reloj Orient automático', units: 42, rev: 'Bs 8.400', revN: 8400, grad: 'green' as const },
  { name: 'Pack cartas premium', units: 120, rev: 'Bs 6.200', revN: 6200, grad: 'orange' as const },
  { name: 'Anillo de plata 925', units: 58, rev: 'Bs 5.100', revN: 5100, grad: 'teal' as const },
  { name: "Sneakers retro '90", units: 33, rev: 'Bs 4.300', revN: 4300, grad: 'gold' as const },
  { name: 'Cuadro Altiplano', units: 12, rev: 'Bs 3.900', revN: 3900, grad: 'green2' as const },
];
const tpMax = Math.max(...topProductsRaw.map((t) => t.revN));
const topProducts = topProductsRaw.map((t, i) => ({
  ...t,
  rank: i + 1,
  bar: Math.round((t.revN / tpMax) * 100),
  barColors: i === 0 ? gradients.green : i % 2 ? gradients.orange : gradients.green,
}));

const topBuyers = [
  { name: 'Rocío Terán', handle: 'rocio_t', init: 'RT', orders: 18, spend: 'Bs 3.240', grad: 'green' as const },
  { name: 'David López', handle: 'david_lp', init: 'DL', orders: 12, spend: 'Bs 2.180', grad: 'orange' as const },
  { name: 'Marcela Balcázar', handle: 'marce_bo', init: 'MB', orders: 9, spend: 'Bs 1.960', grad: 'teal' as const },
  { name: 'Alejandro Suárez', handle: 'ale_scz', init: 'AS', orders: 7, spend: 'Bs 1.240', grad: 'gold' as const },
  { name: 'Carla Ortiz', handle: 'carla_bo', init: 'CO', orders: 5, spend: 'Bs 980', grad: 'green2' as const },
];

export function OverviewSection({ compact }: { compact?: boolean }) {
  const goDashboard = useAppStore((s) => s.goDashboard);

  return (
    <View>
      <View style={[styles.kpiGrid, compact && styles.kpiGridCompact]}>
        {kpis.map((k) => (
          <View key={k.label} style={[styles.card, styles.kpiCard, compact && styles.kpiCardCompact]}>
            <View style={styles.kpiTop}>
              <View style={[styles.kpiIcon, { backgroundColor: k.iconBg }]}>{k.icon}</View>
              <View style={[styles.deltaBadge, { backgroundColor: k.up ? colors.soft : colors.urgeSoft }]}>
                <Text style={[styles.deltaText, { color: k.up ? colors.accentDark : colors.urgeDark }]}>{k.delta}</Text>
              </View>
            </View>
            <Text style={styles.kpiValue}>{k.value}</Text>
            <Text style={styles.kpiLabel}>{k.label}</Text>
          </View>
        ))}
      </View>

      <View style={[styles.row2, compact && styles.rowCompact]}>
        <View style={[styles.card, styles.chartCard, compact ? { flexBasis: '100%' } : { flex: 1.55 }]}>
          <View style={styles.chartHeaderRow}>
            <View>
              <Text style={styles.chartTitle}>Resumen de ventas</Text>
              <Text style={styles.chartSub}>Ingresos por semana · Bs</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.chartBig}>Bs 48.250</Text>
              <Text style={styles.chartDelta}>+12.4% vs. mes anterior</Text>
            </View>
          </View>
          <View style={styles.barRow}>
            {barVals.map((v, i) => {
              const h = Math.round((v / barMax) * 100);
              const isLast = i === barVals.length - 1;
              return (
                <View key={i} style={styles.barCol}>
                  <View style={styles.barTrack}>
                    <LinearGradient
                      colors={isLast ? ['#f59248', '#ee6c2b'] : ['#37b06f', '#1b8a5a']}
                      style={[styles.bar, { height: `${h}%` }]}
                    />
                  </View>
                  <Text style={styles.barLabel}>{barLabels[i]}</Text>
                </View>
              );
            })}
          </View>
        </View>

        <View style={[styles.card, styles.chartCard, compact ? { flexBasis: '100%' } : { flex: 1 }]}>
          <View style={styles.viewsHeader}>
            <Text style={styles.chartTitle}>Vistas de transmisión</Text>
            <View style={styles.liveTag}>
              <View style={styles.liveTagDot} />
              <Text style={styles.liveTagText}>1.284 EN VIVO</Text>
            </View>
          </View>
          <View style={styles.viewsBigRow}>
            <Text style={styles.chartBig}>128.4k</Text>
            <Text style={styles.chartDelta}>+23%</Text>
          </View>
          <Text style={styles.chartSub}>vistas totales este mes</Text>
          <Svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 110, marginTop: 10 }}>
            <Defs>
              <SvgLinearGradient id="lv" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor="#1b8a5a" stopOpacity={0.28} />
                <Stop offset="1" stopColor="#1b8a5a" stopOpacity={0} />
              </SvgLinearGradient>
            </Defs>
            <Polygon points={viewsArea} fill="url(#lv)" />
            <Polyline points={viewsLine} fill="none" stroke="#1b8a5a" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
            <Circle cx={lastPoint[0]} cy={lastPoint[1]} r={4.5} fill="#ee6c2b" stroke="#fff" strokeWidth={2.5} />
          </Svg>
          <View style={styles.weekRow}>
            {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((d) => (
              <Text key={d} style={styles.weekLabel}>
                {d}
              </Text>
            ))}
          </View>
        </View>
      </View>

      <View style={[styles.row2, compact && styles.rowCompact]}>
        <View style={[styles.card, compact ? { flexBasis: '100%' } : { flex: 1 }]}>
          <Text style={styles.sectionTitle}>Productos más vendidos</Text>
          <View style={{ gap: 15 }}>
            {topProducts.map((p) => (
              <View key={p.rank} style={styles.tpRow}>
                <Text style={styles.tpRank}>{p.rank}</Text>
                <Swatch gradient={p.grad} size={40} radius={11} />
                <View style={{ flex: 1, minWidth: 0 }}>
                  <View style={styles.tpNameRow}>
                    <Text style={styles.tpName} numberOfLines={1}>
                      {p.name}
                    </Text>
                    <Text style={styles.tpRevenue}>{p.rev}</Text>
                  </View>
                  <View style={styles.tpTrack}>
                    <LinearGradient colors={p.barColors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={[styles.tpFill, { width: `${p.bar}%` }]} />
                  </View>
                </View>
                <Text style={styles.tpUnits}>{p.units} u.</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.card, compact ? { flexBasis: '100%' } : { flex: 1 }]}>
          <View style={styles.buyersHeader}>
            <Text style={styles.sectionTitle}>Mejores compradores</Text>
            <Text style={styles.seeAll} onPress={() => goDashboard('customers')}>
              Ver todos
            </Text>
          </View>
          <View style={{ gap: 6 }}>
            {topBuyers.map((b) => (
              <View key={b.handle} style={styles.buyerRow}>
                <Avatar initials={b.init} gradient={b.grad} size={40} />
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={styles.buyerName}>{b.name}</Text>
                  <Text style={styles.buyerSub}>
                    @{b.handle} · {b.orders} órdenes
                  </Text>
                </View>
                <Text style={styles.buyerSpend}>{b.spend}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, borderRadius: 18, padding: 18, marginBottom: 16 },
  kpiGrid: { flexDirection: 'row', gap: 16, marginBottom: 0 },
  kpiGridCompact: { flexWrap: 'wrap' },
  kpiCard: { flex: 1 },
  kpiCardCompact: { flexBasis: '47%', flexGrow: 1 },
  kpiTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  kpiIcon: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  deltaBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  deltaText: { fontSize: 12, fontFamily: fonts.bodyBlack },
  kpiValue: { fontFamily: fonts.headingSemibold, fontSize: 27, color: colors.ink, marginTop: 13 },
  kpiLabel: { fontSize: 12.5, fontFamily: fonts.bodyBold, color: colors.muted, marginTop: 3 },
  row2: { flexDirection: 'row', gap: 16 },
  rowCompact: { flexWrap: 'wrap' },
  chartCard: { paddingVertical: 20, paddingHorizontal: 22 },
  chartHeaderRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 6, flexWrap: 'wrap', gap: 8 },
  chartTitle: { fontFamily: fonts.headingSemibold, fontSize: 17, color: colors.ink },
  chartSub: { fontSize: 12.5, fontFamily: fonts.bodyBold, color: colors.muted, marginTop: 1 },
  chartBig: { fontFamily: fonts.headingSemibold, fontSize: 22, color: colors.accentDark },
  chartDelta: { fontSize: 12, fontFamily: fonts.bodyExtraBold, color: colors.accent },
  barRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 12, height: 190, paddingTop: 16 },
  barCol: { flex: 1, alignItems: 'center', gap: 8, height: '100%', justifyContent: 'flex-end' },
  barTrack: { width: '100%', maxWidth: 34, flex: 1, justifyContent: 'flex-end' },
  bar: { width: '100%', borderRadius: 9, borderBottomLeftRadius: 4, borderBottomRightRadius: 4 },
  barLabel: { fontSize: 11, fontFamily: fonts.bodyExtraBold, color: colors.muted },
  viewsHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 },
  liveTag: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: colors.urgeSoft, paddingHorizontal: 9, paddingVertical: 4, borderRadius: 9 },
  liveTagDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.urge },
  liveTagText: { fontSize: 11, fontFamily: fonts.bodyBlack, color: colors.urgeDark },
  viewsBigRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8, marginTop: 14 },
  weekRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  weekLabel: { fontSize: 10.5, fontFamily: fonts.bodyExtraBold, color: colors.muted },
  sectionTitle: { fontFamily: fonts.headingSemibold, fontSize: 17, color: colors.ink, marginBottom: 16 },
  tpRow: { flexDirection: 'row', alignItems: 'center', gap: 13 },
  tpRank: { fontFamily: fonts.headingSemibold, fontSize: 15, color: colors.muted, width: 16 },
  tpNameRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5, gap: 8 },
  tpName: { flex: 1, fontFamily: fonts.bodyExtraBold, fontSize: 13.5, color: colors.ink },
  tpRevenue: { fontFamily: fonts.heading, fontSize: 13.5, color: colors.accentDark },
  tpTrack: { height: 7, borderRadius: 5, backgroundColor: '#eef2ec', overflow: 'hidden' },
  tpFill: { height: '100%', borderRadius: 5 },
  tpUnits: { fontSize: 12, fontFamily: fonts.bodyExtraBold, color: colors.muted, width: 52, textAlign: 'right' },
  buyersHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  seeAll: { fontSize: 12.5, fontFamily: fonts.bodyExtraBold, color: colors.accent },
  buyerRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8, paddingHorizontal: 6, borderRadius: 12 },
  buyerName: { fontFamily: fonts.bodyExtraBold, fontSize: 14, color: colors.ink },
  buyerSub: { fontSize: 12, fontFamily: fonts.bodyBold, color: colors.muted },
  buyerSpend: { fontFamily: fonts.heading, fontSize: 15, color: colors.ink },
});
