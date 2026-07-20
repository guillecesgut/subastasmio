import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { useAppStore } from '../store/useAppStore';
import { Swatch } from '../ui/Swatch';
import { StoreIcon } from '../ui/Icon';

export function SellerCatalogScreen() {
  const goRole = useAppStore((s) => s.goRole);
  const products = useAppStore((s) => s.products);
  const pending = useAppStore((s) => s.pending);
  const goProductForm = useAppStore((s) => s.goProductForm);
  const startLive = useAppStore((s) => s.startLive);

  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.headerLabel}>Panel de vendedor</Text>
            <View style={styles.headerTitleRow}>
              <Text style={styles.headerTitle}>Relojería Andina</Text>
              <Text style={styles.star}>★ 99.2%</Text>
            </View>
          </View>
          <Pressable style={styles.avatar} onPress={goRole}>
            <Text style={styles.avatarText}>RA</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {pending.length > 0 && (
          <>
            <Text style={styles.sectionLabel}>PEDIDOS PENDIENTES DE PAGO</Text>
            <View style={{ gap: 10, marginBottom: 22 }}>
              {pending.map((p) => (
                <View key={p.id} style={styles.pendingCard}>
                  <Swatch gradient={p.grad} size={46} radius={12} />
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text style={styles.pendingTitle} numberOfLines={1}>
                      {p.title}
                    </Text>
                    <Text style={styles.pendingSub}>
                      Ganó <Text style={{ color: colors.accentDark, fontFamily: fonts.bodyExtraBold }}>@{p.buyer}</Text>
                    </Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={styles.pendingPrice}>{p.priceLabel}</Text>
                    <View style={styles.waitingBadge}>
                      <Text style={styles.waitingText}>Esperando pago</Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </>
        )}

        <Text style={styles.sectionLabel}>MIS PRODUCTOS</Text>
        {products.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <StoreIcon size={28} />
            </View>
            <Text style={styles.emptyTitle}>Tu catálogo está vacío</Text>
            <Text style={styles.emptySub}>Creá tu primer producto para poder{'\n'}subastarlo en vivo.</Text>
          </View>
        ) : (
          <View style={{ gap: 10, marginBottom: 16 }}>
            {products.map((p) => {
              const sold = p.status === 'sold';
              return (
                <View key={p.id} style={styles.productCard}>
                  <Swatch gradient={p.grad} size={52} radius={13} />
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text style={styles.productName} numberOfLines={1}>
                      {p.name}
                    </Text>
                    <Text style={styles.productSub}>
                      Inicial Bs {p.start} · Mín. Bs {p.min}
                    </Text>
                  </View>
                  <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>{sold ? 'Vendido' : 'Listo'}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        )}

        <Pressable style={styles.addBtn} onPress={goProductForm}>
          <Text style={styles.addBtnPlus}>+</Text>
          <Text style={styles.addBtnText}>Crear nuevo producto</Text>
        </Pressable>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable style={styles.liveBtn} onPress={startLive}>
          <View style={styles.liveDot} />
          <Text style={styles.liveBtnText}>Iniciar transmisión en vivo</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg },
  header: { paddingTop: 56, paddingHorizontal: 16, paddingBottom: 14, backgroundColor: colors.bg, borderBottomWidth: 1, borderBottomColor: colors.lineSoft },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerLabel: { fontSize: 12.5, fontFamily: fonts.bodyExtraBold, color: colors.muted },
  headerTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerTitle: { fontFamily: fonts.headingSemibold, fontSize: 22, color: colors.ink },
  star: { color: colors.star, fontSize: 14 },
  avatar: { width: 42, height: 42, borderRadius: 13, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontFamily: fonts.bodyBlack, fontSize: 15 },
  content: { padding: 16, paddingBottom: 120 },
  sectionLabel: { fontSize: 12, fontFamily: fonts.bodyBlack, color: colors.muted, letterSpacing: 0.4, marginHorizontal: 2, marginBottom: 8 },
  pendingCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.lineSoft, borderRadius: 16, padding: 12 },
  pendingTitle: { fontFamily: fonts.bodyExtraBold, fontSize: 14, color: colors.ink },
  pendingSub: { fontSize: 12, fontFamily: fonts.bodyBold, color: colors.muted, marginTop: 1 },
  pendingPrice: { fontFamily: fonts.headingSemibold, fontSize: 16, color: colors.ink },
  waitingBadge: { backgroundColor: '#fdecdf', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 7, marginTop: 3 },
  waitingText: { color: colors.urge, fontSize: 10, fontFamily: fonts.bodyExtraBold },
  emptyCard: { backgroundColor: '#fff', borderWidth: 1.5, borderColor: colors.lineSoft, borderStyle: 'dashed', borderRadius: 20, padding: 34, alignItems: 'center', marginBottom: 16 },
  emptyIcon: { width: 60, height: 60, borderRadius: 18, backgroundColor: colors.soft, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  emptyTitle: { fontFamily: fonts.heading, fontSize: 18, color: colors.ink },
  emptySub: { fontSize: 13.5, fontFamily: fonts.bodyBold, color: colors.muted, marginTop: 4, textAlign: 'center', lineHeight: 19 },
  productCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.lineSoft, borderRadius: 16, padding: 12 },
  productName: { fontFamily: fonts.bodyExtraBold, fontSize: 14.5, color: colors.ink },
  productSub: { fontSize: 12, fontFamily: fonts.bodyBold, color: colors.muted, marginTop: 1 },
  statusBadge: { backgroundColor: '#e7f4ec', paddingHorizontal: 9, paddingVertical: 4, borderRadius: 8 },
  statusText: { color: colors.accentDark, fontSize: 11, fontFamily: fonts.bodyExtraBold },
  addBtn: {
    height: 52,
    borderWidth: 1.5,
    borderColor: colors.accent,
    borderRadius: 16,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  addBtnPlus: { fontSize: 21, color: colors.accentDark, marginTop: -2 },
  addBtnText: { fontFamily: fonts.headingSemibold, fontSize: 16, color: colors.accentDark },
  footer: { padding: 16, paddingBottom: 30, borderTopWidth: 1, borderTopColor: colors.lineSoft, backgroundColor: '#fff' },
  liveBtn: {
    height: 56,
    borderRadius: 18,
    backgroundColor: colors.live,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    shadowColor: colors.live,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.34,
    shadowRadius: 24,
    elevation: 6,
  },
  liveDot: { width: 9, height: 9, borderRadius: 4.5, backgroundColor: '#fff' },
  liveBtnText: { color: '#fff', fontFamily: fonts.headingSemibold, fontSize: 18 },
});
