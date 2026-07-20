import React, { useEffect, useRef } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { colorForL, useAppStore } from '../store/useAppStore';
import { GradientBox } from '../ui/GradientBox';
import { BackButton } from '../ui/ScreenHeader';
import { LiveBadge, ViewersBadge } from '../ui/LiveBadges';
import { HeartIcon, SendIcon, TimerIcon } from '../ui/Icon';

export function RoomScreen() {
  const active = useAppStore((s) => s.active);
  const goHome = useAppStore((s) => s.go);
  const favSellerRoom = useAppStore((s) => s.favSellerRoom);
  const toggleFav = useAppStore((s) => s.toggleFavSellerRoom);
  const comments = useAppStore((s) => s.comments);
  const commentText = useAppStore((s) => s.commentText);
  const setCommentText = useAppStore((s) => s.setCommentText);
  const addComment = useAppStore((s) => s.addComment);
  const lotPrice = useAppStore((s) => s.lotPrice);
  const leader = useAppStore((s) => s.leader);
  const leaderName = useAppStore((s) => s.leaderName);
  const timer = useAppStore((s) => s.timer);
  const running = useAppStore((s) => s.running);
  const lotNo = useAppStore((s) => s.lotNo);
  const bid = useAppStore((s) => s.bid);

  const scrollRef = useRef<ScrollView>(null);
  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [comments.length]);

  const urgent = timer <= 5 && running;
  const leaderText = leader === 'you' ? '¡Vas ganando!' : 'Mejor postor: ' + leaderName;
  const leaderColor = leader === 'you' ? colors.accent : colors.muted;
  const timerBg = urgent ? '#fdecdf' : colors.soft;
  const timerFg = urgent ? colors.urge : colors.accentDark;
  const maxBid = lotPrice + 40;

  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <BackButton onPress={() => goHome('home')} />
        <Text style={styles.headerTitle} numberOfLines={1}>
          {active.title}
        </Text>
      </View>

      <View style={{ paddingHorizontal: 12 }}>
        <GradientBox gradient={active.grad} style={styles.video}>
          <View style={styles.badgeTopLeft}>
            <LiveBadge />
          </View>
          <View style={styles.badgeTopRight}>
            <ViewersBadge count={active.viewers} />
          </View>
        </GradientBox>
      </View>

      <View style={styles.sellerRow}>
        <GradientBox gradient={active.grad} style={styles.sellerAvatar}>
          <Text style={styles.sellerAvatarText}>{active.init}</Text>
        </GradientBox>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={styles.sellerName}>{active.seller}</Text>
          <Text style={styles.sellerSub}>
            <Text style={{ color: colors.star }}>★ {active.rep}</Text> · 204.216 positivas
          </Text>
        </View>
        <Pressable onPress={toggleFav} style={[styles.favBtn, { backgroundColor: favSellerRoom ? '#fdeef2' : '#fff' }]}>
          <HeartIcon size={19} color={favSellerRoom ? colors.urge : colors.placeholder} filled={favSellerRoom} />
        </Pressable>
      </View>

      <ScrollView ref={scrollRef} style={{ flex: 1 }} contentContainerStyle={styles.commentsWrap} showsVerticalScrollIndicator={false}>
        {comments.map((m, i) => (
          <Text key={i} style={styles.commentLine}>
            <Text style={{ fontFamily: fonts.bodyBlack, color: colorForL(m.u, m.seller) }}>{m.u} </Text>
            <Text style={{ color: colors.ink, fontFamily: fonts.body }}>{m.t}</Text>
          </Text>
        ))}
      </ScrollView>

      <View style={styles.commentInputRow}>
        <TextInput
          value={commentText}
          onChangeText={setCommentText}
          onSubmitEditing={addComment}
          placeholder="Escribe un comentario…"
          placeholderTextColor={colors.placeholder}
          style={styles.commentInput}
        />
        <Pressable onPress={addComment} style={styles.sendBtn}>
          <SendIcon />
        </Pressable>
      </View>

      <View style={styles.bidDock}>
        <View style={styles.lotRow}>
          <View style={styles.lotBadge}>
            <Text style={styles.lotBadgeText}>{lotNo}</Text>
          </View>
          <Text style={styles.shippingText}>Envío incluido</Text>
        </View>
        <View style={styles.priceRow}>
          <View>
            <Text style={styles.priceLabel}>PUJA ACTUAL</Text>
            <Text style={styles.priceValue}>Bs {lotPrice}</Text>
            <Text style={[styles.leaderText, { color: leaderColor }]}>{leaderText}</Text>
          </View>
          <View style={[styles.timerBox, { backgroundColor: timerBg }]}>
            <TimerIcon size={15} color={timerFg} />
            <Text style={[styles.timerText, { color: timerFg }]}>0:{String(timer).padStart(2, '0')}</Text>
          </View>
        </View>
        <View style={styles.actionsRow}>
          <View style={styles.maxBidBox}>
            <Text style={styles.maxBidLabel}>MÁX.</Text>
            <Text style={styles.maxBidValue}>Bs {maxBid}</Text>
          </View>
          <Pressable onPress={bid} style={styles.bidBtn}>
            <Text style={styles.bidBtnText}>Mine! Bs {lotPrice + 10}</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg },
  header: { paddingTop: 52, paddingHorizontal: 12, paddingBottom: 10, flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerTitle: { flex: 1, fontFamily: fonts.headingSemibold, fontSize: 17, color: colors.ink },
  video: { width: '100%', aspectRatio: 4 / 3, borderRadius: 20, overflow: 'hidden' },
  badgeTopLeft: { position: 'absolute', top: 10, left: 10 },
  badgeTopRight: { position: 'absolute', top: 10, right: 10 },
  sellerRow: { padding: 12, flexDirection: 'row', alignItems: 'center', gap: 11 },
  sellerAvatar: { width: 40, height: 40, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  sellerAvatarText: { color: '#fff', fontFamily: fonts.bodyBlack, fontSize: 14 },
  sellerName: { fontFamily: fonts.bodyExtraBold, fontSize: 14.5, color: colors.ink },
  sellerSub: { fontSize: 12, fontFamily: fonts.bodyBold, color: colors.muted, marginTop: 1 },
  favBtn: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: colors.lineSoft, alignItems: 'center', justifyContent: 'center' },
  commentsWrap: { paddingHorizontal: 14, paddingVertical: 4, gap: 9 },
  commentLine: { fontSize: 14, lineHeight: 19 },
  commentInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: colors.lineSoft,
    borderRadius: 22,
    paddingLeft: 15,
    paddingRight: 6,
    paddingVertical: 5,
    marginHorizontal: 12,
    marginBottom: 8,
  },
  commentInput: { flex: 1, fontSize: 14.5, fontFamily: fonts.bodyBold, color: colors.ink },
  sendBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
  bidDock: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: colors.lineSoft,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 16,
    paddingBottom: 30,
    shadowColor: '#16231d',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.06,
    shadowRadius: 20,
    elevation: 6,
  },
  lotRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 9 },
  lotBadge: { backgroundColor: colors.soft, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 7 },
  lotBadgeText: { color: colors.accentDark, fontSize: 11, fontFamily: fonts.bodyBlack },
  shippingText: { fontSize: 13, fontFamily: fonts.bodyBold, color: colors.muted },
  priceRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 11 },
  priceLabel: { fontSize: 11, fontFamily: fonts.bodyExtraBold, color: colors.muted },
  priceValue: { fontFamily: fonts.headingSemibold, fontSize: 29, color: colors.ink, lineHeight: 34 },
  leaderText: { fontSize: 12, fontFamily: fonts.bodyExtraBold, marginTop: 2 },
  timerBox: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 13, paddingVertical: 8, borderRadius: 14 },
  timerText: { fontFamily: fonts.headingSemibold, fontSize: 20 },
  actionsRow: { flexDirection: 'row', gap: 10 },
  maxBidBox: { width: 74, height: 54, borderRadius: 16, borderWidth: 1, borderColor: colors.lineSoft, alignItems: 'center', justifyContent: 'center' },
  maxBidLabel: { fontSize: 9.5, fontFamily: fonts.bodyExtraBold, color: colors.muted },
  maxBidValue: { fontSize: 15, fontFamily: fonts.bodyExtraBold, color: colors.ink },
  bidBtn: {
    flex: 1,
    height: 54,
    borderRadius: 16,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 6,
  },
  bidBtnText: { color: '#fff', fontFamily: fonts.headingSemibold, fontSize: 19 },
});
