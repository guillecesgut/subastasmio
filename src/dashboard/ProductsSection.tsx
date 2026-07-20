import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { useAppStore } from '../store/useAppStore';
import { ProductStatus } from '../store/types';
import { Swatch } from '../ui/Swatch';
import { EditIcon, TrashIcon } from '../ui/Icon';

const statusMap: Record<string, [string, string, string]> = {
  active: ['Activo', '#0f6b44', '#e7f4ec'],
  draft: ['Borrador', '#5f6f67', '#eef2ec'],
  paused: ['Pausado', '#c9531c', '#fdecdf'],
  sold: ['Vendido', '#0f6b44', '#e7f4ec'],
  ready: ['Activo', '#0f6b44', '#e7f4ec'],
};

const COLS = { product: 2.4, category: 1.2, start: 1, min: 1, status: 1 };

export function ProductsSection({ compact }: { compact?: boolean }) {
  const products = useAppStore((s) => s.products);
  const newProductModal = useAppStore((s) => s.newProductModal);
  const editProductModal = useAppStore((s) => s.editProductModal);
  const removeProduct = useAppStore((s) => s.removeProduct);

  return (
    <View>
      <View style={styles.topRow}>
        <Text style={styles.count}>{products.length} productos en tu catálogo</Text>
        <Pressable style={styles.createBtn} onPress={newProductModal}>
          <Text style={styles.createBtnPlus}>+</Text>
          <Text style={styles.createBtnText}>Crear producto</Text>
        </Pressable>
      </View>

      <View style={styles.table}>
        {!compact && (
          <View style={styles.headRow}>
            <Text style={[styles.headCell, { flex: COLS.product }]}>PRODUCTO</Text>
            <Text style={[styles.headCell, { flex: COLS.category }]}>CATEGORÍA</Text>
            <Text style={[styles.headCell, { flex: COLS.start }]}>PRECIO INICIAL</Text>
            <Text style={[styles.headCell, { flex: COLS.min }]}>PRECIO MÍNIMO</Text>
            <Text style={[styles.headCell, { flex: COLS.status }]}>ESTADO</Text>
            <Text style={[styles.headCell, { width: 88, textAlign: 'right' }]}>ACCIONES</Text>
          </View>
        )}
        {products.map((p) => {
          const st = statusMap[p.status] || statusMap.active;
          return compact ? (
            <View key={p.id} style={styles.compactRow}>
              <Swatch gradient={p.grad} size={40} radius={11} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={styles.name} numberOfLines={1}>
                  {p.name}
                </Text>
                <Text style={styles.category}>
                  {p.category} · Bs {p.start} / Bs {p.min}
                </Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: st[2] }]}>
                <Text style={[styles.statusText, { color: st[1] }]}>{st[0]}</Text>
              </View>
              <View style={styles.actions}>
                <Pressable style={styles.actionBtn} onPress={() => editProductModal(p)}>
                  <EditIcon />
                </Pressable>
                <Pressable style={styles.actionBtn} onPress={() => removeProduct(p.id)}>
                  <TrashIcon />
                </Pressable>
              </View>
            </View>
          ) : (
            <View key={p.id} style={styles.row}>
              <View style={[styles.rowNameWrap, { flex: COLS.product }]}>
                <Swatch gradient={p.grad} size={40} radius={11} />
                <Text style={styles.name} numberOfLines={1}>
                  {p.name}
                </Text>
              </View>
              <Text style={[styles.category, { flex: COLS.category }]}>{p.category}</Text>
              <Text style={[styles.priceCell, { flex: COLS.start }]}>Bs {p.start}</Text>
              <Text style={[styles.priceCell, { flex: COLS.min }]}>Bs {p.min}</Text>
              <View style={{ flex: COLS.status }}>
                <View style={[styles.statusBadge, { backgroundColor: st[2] }]}>
                  <Text style={[styles.statusText, { color: st[1] }]}>{st[0]}</Text>
                </View>
              </View>
              <View style={[styles.actions, { width: 88 }]}>
                <Pressable style={styles.actionBtn} onPress={() => editProductModal(p)}>
                  <EditIcon />
                </Pressable>
                <Pressable style={styles.actionBtn} onPress={() => removeProduct(p.id)}>
                  <TrashIcon />
                </Pressable>
              </View>
            </View>
          );
        })}
        {products.length === 0 && (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>Todavía no tenés productos</Text>
            <Text style={styles.emptySub}>Creá tu primer producto para subastarlo.</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18, flexWrap: 'wrap', gap: 10 },
  count: { fontSize: 13.5, fontFamily: fonts.bodyBold, color: colors.muted },
  createBtn: {
    height: 44,
    paddingHorizontal: 18,
    borderRadius: 13,
    backgroundColor: colors.accent,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 18,
    elevation: 4,
  },
  createBtnPlus: { fontSize: 19, color: '#fff', marginTop: -2 },
  createBtnText: { fontFamily: fonts.headingSemibold, fontSize: 14.5, color: '#fff' },
  table: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, borderRadius: 18, overflow: 'hidden' },
  headRow: { flexDirection: 'row', paddingVertical: 13, paddingHorizontal: 20, backgroundColor: '#eef2ec' },
  headCell: { fontSize: 11.5, fontFamily: fonts.bodyBlack, color: colors.muted, letterSpacing: 0.3 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13, paddingHorizontal: 20, borderTopWidth: 1, borderTopColor: colors.line },
  rowNameWrap: { flexDirection: 'row', alignItems: 'center', gap: 12, minWidth: 0 },
  name: { fontFamily: fonts.bodyExtraBold, fontSize: 14, color: colors.ink, flexShrink: 1 },
  category: { fontSize: 13, fontFamily: fonts.bodyBold, color: colors.muted },
  priceCell: { fontFamily: fonts.bodyExtraBold, fontSize: 13.5, color: colors.ink },
  statusBadge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  statusText: { fontSize: 11.5, fontFamily: fonts.bodyExtraBold },
  actions: { flexDirection: 'row', gap: 6, justifyContent: 'flex-end' },
  actionBtn: { width: 32, height: 32, borderRadius: 9, borderWidth: 1, borderColor: colors.line, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  compactRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderTopWidth: 1, borderTopColor: colors.line },
  empty: { padding: 44, alignItems: 'center', borderTopWidth: 1, borderTopColor: colors.line },
  emptyTitle: { fontFamily: fonts.bodyExtraBold, fontSize: 15, color: colors.muted },
  emptySub: { fontSize: 13, fontFamily: fonts.bodyBold, color: colors.muted, marginTop: 4 },
});
