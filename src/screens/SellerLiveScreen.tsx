import React, { useEffect, useRef } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { colorFor, useAppStore } from '../store/useAppStore';
import { EyeIcon, TimerIcon } from '../ui/Icon';
import { Swatch } from '../ui/Swatch';

export function SellerLiveScreen() {
  const sellerViewers = useAppStore((s) => s.sellerViewers);
  const endStream = useAppStore((s) => s.endStream);
  const comments = useAppStore((s) => s.comments);
  const sellerLot = useAppStore((s) => s.sellerLot);
  const sellerRunning = useAppStore((s) => s.sellerRunning);
  const sellerBid = useAppStore((s) => s.sellerBid);
  const sellerTimer = useAppStore((s) => s.sellerTimer);
  const sellerLeaderName = useAppStore((s) => s.sellerLeaderName);
  const openSelectProducts = useAppStore((s) => s.openSelectProducts);
  const startAuction = useAppStore((s) => s.startAuction);

  const scrollRef = useRef<ScrollView>(null);
  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [comments.length]);

  const noProduct = !sellerLot && !sellerRunning;
  const ready = !!sellerLot && !sellerRunning;
  const urgent = sellerTimer <= 5 && sellerRunning;
  const leaderText = sellerLeaderName === '—' ? 'Sin pujas aún' : 'Mejor postor: @' + sellerLeaderName;
  const minStatus = sellerLot
    ? `Mín. de venta Bs ${sellerLot.min} · ${sellerBid >= sellerLot.min ? '✓ alcanzado' : `faltan Bs ${sellerLot.min - sellerBid}`}`
    : '';

  return (
    <LinearGradient colors={['#2b2740', '#12101a']} style={styles.wrap}>
      <View style={styles.overlay} />
      <View style={styles.header}>
        <View style={styles.liveBadge}>
          <View style={styles.liveDot} />
          <Text style={styles.liveBadgeText}>EN VIVO</Text>
        </View>
        <View style={styles.viewersBadge}>
          <EyeIcon size={13} color="#fff" />
          <Text style={styles.viewersText}>{sellerViewers}</Text>
        </View>
        <View style={{ flex: 1 }} />
        <Pressable style={styles.endBtn} onPress={endStream}>
          <Text style={styles.endBtnText}>Finalizar</Text>
        </Pressable>
      </View>

      <View style={{ flex: 1 }} />

      <ScrollView ref={scrollRef} style={styles.commentsScroll} contentContainerStyle={styles.commentsWrap} showsVerticalScrollIndicator={false}>
        {comments.map((m, i) => (
          <Text key={i} style={styles.commentLine}>
            <Text style={{ fontFamily: fonts.bodyBlack, color: colorFor(m.u, m.seller) }}>{m.u} </Text>
            <Text style={{ color: 'rgba(255,255,255,0.94)', fontFamily: fonts.body }}>{m.t}</Text>
          </Text>
        ))}
      </ScrollView>

      <View style={styles.sheet}>
        {noProduct && (
          <View style={{ alignItems: 'center' }}>
            <Text style={styles.noProductText}>Elegí un producto de tu catálogo{'\n'}para empezar a subastar.</Text>
            <Pressable style={styles.selectBtn} onPress={openSelectProducts}>
              <Text style={styles.selectBtnText}>Seleccionar productos</Text>
            </Pressable>
          </View>
        )}

        {ready && sellerLot && (
          <View>
            <View style={styles.lotRow}>
              <Swatch gradient={sellerLot.grad} size={46} radius={13} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={styles.lotName}>{sellerLot.name}</Text>
                <Text style={styles.lotSub}>
                  Inicial Bs {sellerLot.start} · Mín. Bs {sellerLot.min}
                </Text>
              </View>
              <Pressable style={styles.changeBtn} onPress={openSelectProducts}>
                <Text style={styles.changeBtnText}>Cambiar</Text>
              </Pressable>
            </View>
            <Pressable style={styles.startBtn} onPress={startAuction}>
              <Text style={styles.startBtnText}>Iniciar subasta</Text>
            </Pressable>
          </View>
        )}

        {sellerRunning && sellerLot && (
          <View>
            <View style={styles.runningRow}>
              <View style={styles.subastandoBadge}>
                <Text style={styles.subastandoText}>SUBASTANDO</Text>
              </View>
              <Text style={styles.runningLotName} numberOfLines={1}>
                {sellerLot.name}
              </Text>
            </View>
            <View style={styles.priceRow}>
              <View>
                <Text style={styles.priceLabel}>PUJA ACTUAL</Text>
                <Text style={styles.priceValue}>Bs {sellerBid}</Text>
                <Text style={styles.leaderText}>{leaderText}</Text>
              </View>
              <View style={[styles.timerBox, urgent && { backgroundColor: 'rgba(240,98,60,0.28)' }]}>
                <TimerIcon size={15} color="#fff" />
                <Text style={styles.timerText}>0:{String(sellerTimer).padStart(2, '0')}</Text>
              </View>
            </View>
            <Text style={styles.minStatus}>{minStatus}</Text>
          </View>
        )}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1 },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.15)' },
  header: { paddingTop: 52, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 8 },
  liveBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: colors.live, paddingHorizontal: 11, paddingVertical: 6, borderRadius: 11 },
  liveDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#fff' },
  liveBadgeText: { color: '#fff', fontSize: 12, fontFamily: fonts.bodyBlack },
  viewersBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(0,0,0,0.4)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 11 },
  viewersText: { color: '#fff', fontSize: 12, fontFamily: fonts.bodyExtraBold },
  endBtn: { backgroundColor: 'rgba(0,0,0,0.5)', paddingHorizontal: 16, paddingVertical: 9, borderRadius: 12 },
  endBtnText: { color: '#fff', fontFamily: fonts.bodyExtraBold, fontSize: 13 },
  commentsScroll: { maxHeight: 120 },
  commentsWrap: { paddingHorizontal: 14, gap: 8, paddingBottom: 10 },
  commentLine: { fontSize: 13.5, lineHeight: 18 },
  sheet: { backgroundColor: 'rgba(18,16,26,0.82)', borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.12)', borderTopLeftRadius: 26, borderTopRightRadius: 26, padding: 16, paddingBottom: 30 },
  noProductText: { fontSize: 13.5, fontFamily: fonts.bodyBold, color: 'rgba(255,255,255,0.8)', marginBottom: 13, textAlign: 'center', lineHeight: 19 },
  selectBtn: { width: '100%', height: 52, borderRadius: 16, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
  selectBtnText: { color: '#fff', fontFamily: fonts.headingSemibold, fontSize: 17 },
  lotRow: { flexDirection: 'row', alignItems: 'center', gap: 11, marginBottom: 13 },
  lotName: { fontFamily: fonts.bodyExtraBold, fontSize: 15, color: '#fff' },
  lotSub: { fontSize: 12, fontFamily: fonts.bodyBold, color: 'rgba(255,255,255,0.65)', marginTop: 1 },
  changeBtn: { borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 11 },
  changeBtnText: { color: '#fff', fontFamily: fonts.bodyExtraBold, fontSize: 12 },
  startBtn: { width: '100%', height: 52, borderRadius: 16, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
  startBtnText: { color: '#fff', fontFamily: fonts.headingSemibold, fontSize: 18 },
  runningRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 9 },
  subastandoBadge: { backgroundColor: 'rgba(27,138,90,0.25)', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 7 },
  subastandoText: { color: '#c9b9ff', fontSize: 11, fontFamily: fonts.bodyBlack },
  runningLotName: { flex: 1, fontSize: 13, fontFamily: fonts.bodyBold, color: 'rgba(255,255,255,0.85)' },
  priceRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  priceLabel: { fontSize: 11, fontFamily: fonts.bodyExtraBold, color: 'rgba(255,255,255,0.6)' },
  priceValue: { fontFamily: fonts.headingSemibold, fontSize: 30, color: '#fff', lineHeight: 34 },
  leaderText: { fontSize: 12, fontFamily: fonts.bodyExtraBold, color: '#7df0a8', marginTop: 2 },
  timerBox: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(255,255,255,0.12)', paddingHorizontal: 13, paddingVertical: 8, borderRadius: 14 },
  timerText: { fontFamily: fonts.headingSemibold, fontSize: 20, color: '#fff' },
  minStatus: { fontSize: 11.5, fontFamily: fonts.bodyBold, color: 'rgba(255,255,255,0.55)', marginTop: 9, textAlign: 'center' },
});
