import React from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { useAppStore } from '../store/useAppStore';
import { Swatch } from '../ui/Swatch';
import { PrimaryButton } from '../ui/PrimaryButton';
import { CheckCircleIcon, PaymentCardIcon, SadCircleIcon, TrophyIcon } from '../ui/Icon';

function Overlay({ children, align = 'center' }: { children: React.ReactNode; align?: 'center' | 'bottom' }) {
  return (
    <View style={styles.overlay}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={align === 'center' ? styles.centerScroll : styles.bottomScroll}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
    </View>
  );
}

function WinModal() {
  const active = useAppStore((s) => s.active);
  const lotNo = useAppStore((s) => s.lotNo);
  const lotPrice = useAppStore((s) => s.lotPrice);
  const openPay = useAppStore((s) => s.openPay);

  return (
    <Overlay>
      <View style={styles.card}>
        <View style={[styles.iconCircle, { backgroundColor: colors.accent }]}>
          <TrophyIcon />
        </View>
        <Text style={styles.cardTitle}>¡Ganaste! 🎉</Text>
        <Text style={styles.cardSub}>Te adjudicaste este lote</Text>
        <View style={styles.summaryRow}>
          <Swatch gradient={active.grad} size={48} radius={12} />
          <View style={{ flex: 1 }}>
            <Text style={styles.summaryTitle}>{active.title}</Text>
            <Text style={styles.summarySub}>
              {active.seller} · {lotNo}
            </Text>
          </View>
          <Text style={styles.summaryPrice}>Bs {lotPrice}</Text>
        </View>
        <PrimaryButton label={`Pagar Bs ${lotPrice + 25}`} onPress={openPay} />
        <Text style={styles.footerHint}>⏱ Tenés 15 min para completar el pago</Text>
      </View>
    </Overlay>
  );
}

function PayModal() {
  const active = useAppStore((s) => s.active);
  const lotPrice = useAppStore((s) => s.lotPrice);
  const payMethod = useAppStore((s) => s.payMethod);
  const setPayMethod = useAppStore((s) => s.setPayMethod);
  const closeModal = useAppStore((s) => s.closeModal);
  const pay = useAppStore((s) => s.pay);
  const total = lotPrice + 25;

  const methods: { key: 'qr' | 'card' | 'tigo'; label: string; glyph: string }[] = [
    { key: 'qr', label: 'QR Simple', glyph: '▦' },
    { key: 'card', label: 'Tarjeta', glyph: '▭' },
    { key: 'tigo', label: 'Tigo Money', glyph: '◈' },
  ];

  return (
    <Overlay align="bottom">
      <View style={styles.sheet}>
        <View style={styles.grabber} />
        <View style={styles.payHeader}>
          <View style={styles.payBrandRow}>
            <View style={styles.payBrandIcon}>
              <PaymentCardIcon size={16} color="#fff" />
            </View>
            <Text style={styles.payBrandText}>
              libélula<Text style={{ color: colors.accent }}>.</Text>
            </Text>
          </View>
          <Pressable onPress={closeModal} style={styles.closeBtn}>
            <Text style={styles.closeBtnText}>✕</Text>
          </Pressable>
        </View>

        <View style={styles.orderBox}>
          <View style={styles.orderRow}>
            <Text style={styles.orderLabel}>{active.title}</Text>
            <Text style={styles.orderValue}>Bs {lotPrice}</Text>
          </View>
          <View style={styles.orderRow}>
            <Text style={styles.orderLabel}>Envío</Text>
            <Text style={styles.orderValue}>Bs 25</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>Bs {total}</Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>MÉTODO DE PAGO</Text>
        <View style={styles.methodsRow}>
          {methods.map((m) => {
            const on = payMethod === m.key;
            return (
              <Pressable key={m.key} onPress={() => setPayMethod(m.key)} style={[styles.methodCard, on && styles.methodCardOn]}>
                <Text style={styles.methodGlyph}>{m.glyph}</Text>
                <Text style={styles.methodLabel}>{m.label}</Text>
              </Pressable>
            );
          })}
        </View>

        {payMethod === 'qr' && (
          <View style={styles.qrWrap}>
            <View style={styles.qrBox} />
            <Text style={styles.qrHint}>Escaneá con la app de tu banco{'\n'}o billetera QR Simple</Text>
          </View>
        )}
        {payMethod === 'card' && (
          <View style={{ gap: 10, marginBottom: 18 }}>
            <TextInput placeholder="Número de tarjeta" placeholderTextColor={colors.placeholder} style={styles.cardInput} />
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <TextInput placeholder="MM / AA" placeholderTextColor={colors.placeholder} style={[styles.cardInput, { flex: 1 }]} />
              <TextInput placeholder="CVV" placeholderTextColor={colors.placeholder} style={[styles.cardInput, { flex: 1 }]} />
            </View>
          </View>
        )}
        {payMethod === 'tigo' && (
          <View style={{ gap: 10, marginBottom: 18 }}>
            <TextInput placeholder="Número Tigo Money (+591)" placeholderTextColor={colors.placeholder} style={styles.cardInput} />
            <Text style={styles.tigoHint}>Recibirás una notificación para confirmar el pago.</Text>
          </View>
        )}

        <PrimaryButton label={`Pagar Bs ${total}`} onPress={pay} />
      </View>
    </Overlay>
  );
}

function SuccessModal() {
  const total = useAppStore((s) => s.lotPrice + 25);
  const keepWatching = useAppStore((s) => s.keepWatching);
  const goToPurchases = useAppStore((s) => s.goToPurchases);

  return (
    <Overlay>
      <View style={styles.card}>
        <View style={[styles.iconCircle, { backgroundColor: colors.soft }]}>
          <CheckCircleIcon />
        </View>
        <Text style={styles.cardTitle}>¡Compra exitosa!</Text>
        <Text style={[styles.cardSub, { lineHeight: 20 }]}>
          Pagaste Bs {total} con Libélula.{'\n'}Pedido <Text style={{ fontFamily: fonts.bodyExtraBold, color: colors.ink }}>#SM-10482</Text>
        </Text>
        <Text style={styles.whatNext}>¿Qué querés hacer ahora?</Text>
        <View style={{ gap: 10 }}>
          <PrimaryButton label="Seguir viendo la subasta" onPress={keepWatching} height={52} fontSize={17} />
          <Pressable style={styles.secondaryBtn} onPress={goToPurchases}>
            <Text style={styles.secondaryBtnText}>Ir a mis compras</Text>
          </Pressable>
        </View>
      </View>
    </Overlay>
  );
}

function CamPermissionModal() {
  const grantCamera = useAppStore((s) => s.grantCamera);
  const cancelLive = useAppStore((s) => s.cancelLive);

  return (
    <Overlay>
      <View style={styles.card}>
        <View style={[styles.iconCircleSquare, { backgroundColor: colors.soft }]}>
          <PaymentCardIcon size={30} />
        </View>
        <Text style={styles.cardTitle}>Activar cámara y micrófono</Text>
        <Text style={[styles.cardSub, { lineHeight: 20 }]}>
          SubastasMio necesita acceso a tu cámara y micrófono para transmitir en vivo a tus compradores.
        </Text>
        <PrimaryButton label="Permitir acceso" onPress={grantCamera} height={52} fontSize={17} style={{ marginTop: 18 }} />
        <Pressable style={styles.textBtn} onPress={cancelLive}>
          <Text style={styles.textBtnLabel}>Ahora no</Text>
        </Pressable>
      </View>
    </Overlay>
  );
}

function SelectProductsModal() {
  const products = useAppStore((s) => s.products);
  const pickProduct = useAppStore((s) => s.pickProduct);
  const goProductForm = useAppStore((s) => s.goProductForm);

  return (
    <Overlay align="bottom">
      <View style={[styles.sheet, { maxHeight: '80%' }]}>
        <View style={styles.grabber} />
        <Text style={styles.sheetTitle}>Seleccioná el producto</Text>
        <Text style={styles.sheetSub}>Se cargará en tu transmisión para subastar.</Text>
        {products.length === 0 ? (
          <View style={{ alignItems: 'center', paddingVertical: 16 }}>
            <Text style={styles.emptyText}>No tenés productos todavía.{'\n'}Creá uno para poder subastarlo.</Text>
            <Pressable style={styles.outlineBtn} onPress={goProductForm}>
              <Text style={styles.outlineBtnText}>+ Crear producto</Text>
            </Pressable>
          </View>
        ) : (
          <ScrollView style={{ maxHeight: 340 }} contentContainerStyle={{ gap: 10 }}>
            {products.map((p) => (
              <Pressable key={p.id} style={styles.pickRow} onPress={() => pickProduct(p)}>
                <Swatch gradient={p.grad} size={48} radius={12} />
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={styles.pickName} numberOfLines={1}>
                    {p.name}
                  </Text>
                  <Text style={styles.pickSub}>
                    Inicial Bs {p.start} · Mín. Bs {p.min}
                  </Text>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        )}
      </View>
    </Overlay>
  );
}

function SellerWinnerModal() {
  const sellerLot = useAppStore((s) => s.sellerLot);
  const sellerWinnerName = useAppStore((s) => s.sellerWinnerName);
  const sellerWinnerPrice = useAppStore((s) => s.sellerWinnerPrice);
  const nextProduct = useAppStore((s) => s.nextProduct);

  return (
    <Overlay>
      <View style={styles.card}>
        <View style={[styles.iconCircle, { backgroundColor: colors.accent }]}>
          <TrophyIcon />
        </View>
        <Text style={styles.cardTitle}>¡Vendido! 🎉</Text>
        <Text style={styles.cardSub}>{sellerLot?.name}</Text>
        <View style={styles.winnerBox}>
          <View>
            <Text style={styles.winnerLabel}>GANADOR</Text>
            <Text style={styles.winnerName}>@{sellerWinnerName}</Text>
          </View>
          <Text style={styles.winnerPrice}>Bs {sellerWinnerPrice}</Text>
        </View>
        <Text style={styles.hintCenter}>
          Agregado a <Text style={{ fontFamily: fonts.bodyExtraBold, color: colors.ink }}>pedidos pendientes</Text> hasta que se confirme el pago.
        </Text>
        <PrimaryButton label="Subastar siguiente producto" onPress={nextProduct} height={52} fontSize={17} style={{ marginTop: 16 }} />
      </View>
    </Overlay>
  );
}

function SellerNoSaleModal() {
  const sellerLot = useAppStore((s) => s.sellerLot);
  const nextProduct = useAppStore((s) => s.nextProduct);

  return (
    <Overlay>
      <View style={styles.card}>
        <View style={[styles.iconCircle, { backgroundColor: '#fdecdf' }]}>
          <SadCircleIcon />
        </View>
        <Text style={styles.cardTitle}>No se vendió</Text>
        <Text style={[styles.cardSub, { lineHeight: 20 }]}>
          La puja no alcanzó tu precio mínimo de Bs {sellerLot?.min}. Podés volver a intentarlo.
        </Text>
        <PrimaryButton label="Continuar" onPress={nextProduct} height={52} fontSize={17} style={{ marginTop: 18 }} />
      </View>
    </Overlay>
  );
}

export function ModalHost() {
  const modal = useAppStore((s) => s.modal);
  if (!modal) return null;

  let content: React.ReactNode = null;
  if (modal === 'win') content = <WinModal />;
  else if (modal === 'pay') content = <PayModal />;
  else if (modal === 'success') content = <SuccessModal />;
  else if (modal === 'camPermission') content = <CamPermissionModal />;
  else if (modal === 'selectProducts') content = <SelectProductsModal />;
  else if (modal === 'sellerWinner') content = <SellerWinnerModal />;
  else if (modal === 'sellerNoSale') content = <SellerNoSaleModal />;

  return <View style={StyleSheet.absoluteFill}>{content}</View>;
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(15,12,24,0.55)',
    zIndex: 200,
  },
  centerScroll: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  bottomScroll: { flexGrow: 1, justifyContent: 'flex-end' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 28,
    padding: 22,
    paddingTop: 26,
    alignItems: 'center',
  },
  iconCircle: { width: 78, height: 78, borderRadius: 39, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  iconCircleSquare: { width: 74, height: 74, borderRadius: 22, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  cardTitle: { fontFamily: fonts.headingSemibold, fontSize: 26, color: colors.ink, textAlign: 'center' },
  cardSub: { fontSize: 14, fontFamily: fonts.bodyBold, color: colors.muted, marginTop: 3, textAlign: 'center' },
  summaryRow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.bg, borderRadius: 16, padding: 14, marginVertical: 16, width: '100%' },
  summaryTitle: { fontFamily: fonts.bodyExtraBold, fontSize: 14, color: colors.ink },
  summarySub: { fontSize: 12, fontFamily: fonts.bodyBold, color: colors.muted, marginTop: 1 },
  summaryPrice: { fontFamily: fonts.headingSemibold, fontSize: 20, color: colors.accentDark },
  footerHint: { fontSize: 12, fontFamily: fonts.bodyBold, color: colors.muted, marginTop: 10 },
  whatNext: { fontSize: 14, fontFamily: fonts.bodyExtraBold, color: colors.ink, marginVertical: 12 },
  secondaryBtn: { width: '100%', height: 52, borderRadius: 16, borderWidth: 1, borderColor: colors.lineSoft, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  secondaryBtnText: { fontFamily: fonts.bodyExtraBold, fontSize: 15.5, color: colors.ink },
  textBtn: { width: '100%', height: 48, alignItems: 'center', justifyContent: 'center' },
  textBtnLabel: { color: colors.muted, fontFamily: fonts.bodyExtraBold, fontSize: 15 },
  winnerBox: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: colors.bg, borderRadius: 16, padding: 15, marginVertical: 16, width: '100%' },
  winnerLabel: { fontSize: 12, fontFamily: fonts.bodyExtraBold, color: colors.muted },
  winnerName: { fontFamily: fonts.headingSemibold, fontSize: 18, color: colors.accentDark },
  winnerPrice: { fontFamily: fonts.headingSemibold, fontSize: 24, color: colors.ink },
  hintCenter: { fontSize: 12.5, fontFamily: fonts.bodyBold, color: colors.muted, textAlign: 'center', lineHeight: 18 },

  sheet: { backgroundColor: '#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 20, paddingBottom: 30 },
  grabber: { width: 40, height: 5, borderRadius: 3, backgroundColor: '#e3dff0', alignSelf: 'center', marginBottom: 16 },
  payHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  payBrandRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  payBrandIcon: { width: 30, height: 30, borderRadius: 9, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
  payBrandText: { fontFamily: fonts.headingSemibold, fontSize: 19, color: colors.ink },
  closeBtn: { width: 30, height: 30, borderRadius: 15, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' },
  closeBtnText: { fontSize: 16, color: colors.muted },
  orderBox: { backgroundColor: colors.bg, borderRadius: 16, padding: 14, marginBottom: 16 },
  orderRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  orderLabel: { fontSize: 13.5, fontFamily: fonts.bodyBold, color: colors.muted },
  orderValue: { fontSize: 13.5, fontFamily: fonts.bodyBold, color: colors.ink },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', borderTopWidth: 1, borderTopColor: colors.lineSoft, borderStyle: 'dashed', paddingTop: 10, marginTop: 4 },
  totalLabel: { fontFamily: fonts.bodyExtraBold, fontSize: 14, color: colors.ink },
  totalValue: { fontFamily: fonts.headingSemibold, fontSize: 24, color: colors.accentDark },
  sectionLabel: { fontSize: 12, fontFamily: fonts.bodyBlack, color: colors.muted, letterSpacing: 0.4, marginBottom: 9 },
  methodsRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  methodCard: { flex: 1, paddingVertical: 11, paddingHorizontal: 6, borderRadius: 14, borderWidth: 1.5, borderColor: colors.lineSoft, alignItems: 'center' },
  methodCardOn: { borderColor: colors.accent, backgroundColor: colors.soft },
  methodGlyph: { fontSize: 20 },
  methodLabel: { fontSize: 11.5, fontFamily: fonts.bodyExtraBold, color: colors.ink, marginTop: 2 },
  qrWrap: { alignItems: 'center', gap: 10, marginBottom: 18 },
  qrBox: { width: 150, height: 150, borderRadius: 16, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.lineSoft },
  qrHint: { fontSize: 13, fontFamily: fonts.bodyBold, color: colors.muted, textAlign: 'center' },
  cardInput: { height: 50, borderRadius: 14, borderWidth: 1, borderColor: colors.lineSoft, paddingHorizontal: 14, fontSize: 15, fontFamily: fonts.bodyBold, color: colors.ink },
  tigoHint: { fontSize: 13, fontFamily: fonts.bodyBold, color: colors.muted, paddingHorizontal: 4 },

  sheetTitle: { fontFamily: fonts.headingSemibold, fontSize: 20, color: colors.ink, marginBottom: 3 },
  sheetSub: { fontSize: 13, fontFamily: fonts.bodyBold, color: colors.muted, marginBottom: 14 },
  emptyText: { fontSize: 14, fontFamily: fonts.bodyBold, color: colors.muted, textAlign: 'center', lineHeight: 20, marginBottom: 14 },
  outlineBtn: { width: '100%', height: 50, borderRadius: 15, borderWidth: 1.5, borderColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
  outlineBtnText: { color: colors.accentDark, fontFamily: fonts.headingSemibold, fontSize: 15 },
  pickRow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.bg, borderWidth: 1, borderColor: colors.lineSoft, borderRadius: 16, padding: 11 },
  pickName: { fontFamily: fonts.bodyExtraBold, fontSize: 14.5, color: colors.ink },
  pickSub: { fontSize: 12, fontFamily: fonts.bodyBold, color: colors.muted, marginTop: 1 },
});
