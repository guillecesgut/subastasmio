import React from 'react';
import { Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { useAppStore } from '../store/useAppStore';
import { PrimaryButton } from '../ui/PrimaryButton';

const CATEGORIES = ['Relojes', 'Coleccionables', 'Joyas', 'Ropa', 'Arte', 'Tecnología'];

export function ProductModal() {
  const dashModal = useAppStore((s) => s.dashModal);
  const dashEditId = useAppStore((s) => s.dashEditId);
  const fName = useAppStore((s) => s.fName);
  const fCat = useAppStore((s) => s.fCat);
  const fStart = useAppStore((s) => s.fStart);
  const fMin = useAppStore((s) => s.fMin);
  const setFName = useAppStore((s) => s.setFName);
  const setFCat = useAppStore((s) => s.setFCat);
  const setFStart = useAppStore((s) => s.setFStart);
  const setFMin = useAppStore((s) => s.setFMin);
  const closeDashModal = useAppStore((s) => s.closeDashModal);
  const saveDashProduct = useAppStore((s) => s.saveDashProduct);

  if (!dashModal) return null;

  return (
    <View style={styles.overlay}>
      <View style={styles.modal}>
        <View style={styles.header}>
          <Text style={styles.title}>{dashEditId ? 'Editar producto' : 'Nuevo producto'}</Text>
          <Pressable style={styles.closeBtn} onPress={closeDashModal}>
            <Text style={styles.closeBtnText}>✕</Text>
          </Pressable>
        </View>

        <View style={{ gap: 14 }}>
          <View>
            <Text style={styles.label}>Nombre del producto</Text>
            <TextInput value={fName} onChangeText={setFName} placeholder="Reloj Orient automático" placeholderTextColor={colors.placeholder} style={styles.input} />
          </View>
          <View>
            <Text style={styles.label}>Categoría</Text>
            <View style={styles.catRow}>
              {CATEGORIES.map((c) => (
                <Pressable key={c} onPress={() => setFCat(c)} style={[styles.catChip, fCat === c && styles.catChipOn]}>
                  <Text style={[styles.catChipText, fCat === c && styles.catChipTextOn]}>{c}</Text>
                </Pressable>
              ))}
            </View>
          </View>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>Precio inicial (Bs)</Text>
              <Text style={styles.hint}>Visible al comprador</Text>
              <TextInput value={fStart} onChangeText={setFStart} inputMode="numeric" placeholder="70" placeholderTextColor={colors.placeholder} style={styles.input} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>Precio mínimo (Bs)</Text>
              <Text style={styles.hint}>Solo vos lo ves</Text>
              <TextInput value={fMin} onChangeText={setFMin} inputMode="numeric" placeholder="200" placeholderTextColor={colors.placeholder} style={styles.input} />
            </View>
          </View>
        </View>

        <View style={styles.actions}>
          <Pressable style={styles.cancelBtn} onPress={closeDashModal}>
            <Text style={styles.cancelBtnText}>Cancelar</Text>
          </Pressable>
          <PrimaryButton
            label={dashEditId ? 'Guardar cambios' : 'Crear producto'}
            onPress={saveDashProduct}
            height={48}
            fontSize={15}
            style={{ flex: 1.3 }}
            withShadow={false}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(15,24,20,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
    padding: 20,
  },
  modal: { width: 460, maxWidth: '100%', backgroundColor: '#fff', borderRadius: 22, padding: 24 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 },
  title: { fontFamily: fonts.headingSemibold, fontSize: 21, color: colors.ink },
  closeBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' },
  closeBtnText: { fontSize: 16, color: colors.muted },
  label: { fontSize: 12.5, fontFamily: fonts.bodyExtraBold, color: colors.ink, marginHorizontal: 2, marginBottom: 6 },
  hint: { fontSize: 11, fontFamily: fonts.bodyBold, color: colors.muted, marginHorizontal: 2, marginBottom: 6 },
  input: { width: '100%', height: 48, borderRadius: 13, borderWidth: 1, borderColor: colors.line, backgroundColor: '#fff', paddingHorizontal: 14, fontSize: 14.5, fontFamily: fonts.bodyBold, color: colors.ink },
  catRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  catChip: { paddingHorizontal: 13, paddingVertical: 9, borderRadius: 11, borderWidth: 1, borderColor: colors.line, backgroundColor: '#fff' },
  catChipOn: { backgroundColor: colors.soft, borderColor: colors.accent },
  catChipText: { fontSize: 13, fontFamily: fonts.bodyBold, color: colors.muted },
  catChipTextOn: { color: colors.accentDark, fontFamily: fonts.bodyExtraBold },
  actions: { flexDirection: 'row', gap: 10, marginTop: 22 },
  cancelBtn: { flex: 1, height: 48, borderRadius: 13, borderWidth: 1, borderColor: colors.line, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  cancelBtnText: { fontFamily: fonts.bodyExtraBold, fontSize: 14.5, color: colors.ink },
});
