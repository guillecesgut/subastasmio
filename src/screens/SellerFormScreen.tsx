import React from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { useAppStore } from '../store/useAppStore';
import { ScreenHeader } from '../ui/ScreenHeader';
import { PrimaryButton } from '../ui/PrimaryButton';
import { PaymentCardIcon } from '../ui/Icon';

export function SellerFormScreen() {
  const go = useAppStore((s) => s.go);
  const newName = useAppStore((s) => s.newName);
  const newStart = useAppStore((s) => s.newStart);
  const newMin = useAppStore((s) => s.newMin);
  const setNewName = useAppStore((s) => s.setNewName);
  const setNewStart = useAppStore((s) => s.setNewStart);
  const setNewMin = useAppStore((s) => s.setNewMin);
  const saveProduct = useAppStore((s) => s.saveProduct);

  return (
    <View style={styles.wrap}>
      <ScreenHeader title="Nuevo producto" onBack={() => go('sellerCatalog')} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View>
          <Text style={styles.label}>Nombre del producto</Text>
          <TextInput
            value={newName}
            onChangeText={setNewName}
            placeholder="Reloj Orient automático"
            placeholderTextColor={colors.placeholder}
            style={styles.input}
          />
        </View>
        <View>
          <Text style={styles.label}>Precio inicial de subasta</Text>
          <Text style={styles.hint}>Visible para los compradores</Text>
          <View style={styles.moneyInput}>
            <Text style={styles.moneyPrefix}>Bs</Text>
            <TextInput
              value={newStart}
              onChangeText={setNewStart}
              inputMode="numeric"
              placeholder="70"
              placeholderTextColor={colors.placeholder}
              style={styles.moneyField}
            />
          </View>
        </View>
        <View>
          <View style={styles.minHeaderRow}>
            <PaymentCardIcon size={14} color={colors.muted} />
            <Text style={styles.label}>Precio mínimo de venta</Text>
          </View>
          <Text style={styles.hint}>Solo vos lo ves · no se venderá por menos</Text>
          <View style={styles.moneyInput}>
            <Text style={styles.moneyPrefix}>Bs</Text>
            <TextInput
              value={newMin}
              onChangeText={setNewMin}
              inputMode="numeric"
              placeholder="200"
              placeholderTextColor={colors.placeholder}
              style={styles.moneyField}
            />
          </View>
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <PrimaryButton label="Guardar producto" onPress={saveProduct} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 18, gap: 18 },
  label: { fontSize: 13, fontFamily: fonts.bodyExtraBold, color: colors.ink, marginHorizontal: 2, marginBottom: 3 },
  hint: { fontSize: 12, fontFamily: fonts.bodyBold, color: colors.muted, marginHorizontal: 2, marginBottom: 8 },
  minHeaderRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 3 },
  input: {
    width: '100%',
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.lineSoft,
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    fontSize: 15.5,
    fontFamily: fonts.bodyBold,
    color: colors.ink,
  },
  moneyInput: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.lineSoft,
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    gap: 8,
  },
  moneyPrefix: { fontFamily: fonts.bodyExtraBold, color: colors.muted, fontSize: 15 },
  moneyField: { flex: 1, fontSize: 15.5, fontFamily: fonts.bodyBold, color: colors.ink },
  footer: { padding: 18, paddingBottom: 30, borderTopWidth: 1, borderTopColor: colors.lineSoft, backgroundColor: '#fff' },
});
