import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { cardData, categoryData, useAppStore } from '../store/useAppStore';
import { LiveCard } from '../store/types';
import { GradientBox } from '../ui/GradientBox';
import { Avatar } from '../ui/Avatar';
import { LiveBadge, ViewersBadge } from '../ui/LiveBadges';
import { CameraIcon, SearchIcon } from '../ui/Icon';

function CategoryChip({ id, label, color }: { id: string; label: string; color: string }) {
  const selected = useAppStore((s) => s.selectedCat === id);
  const select = useAppStore((s) => s.selectCategory);
  return (
    <Pressable style={styles.catItem} onPress={() => select(id)}>
      <View style={[styles.catSwatch, { backgroundColor: selected ? color : '#fff', borderColor: color }]}>
        <Text style={[styles.catInitial, { color: selected ? '#fff' : color }]}>{label.slice(0, 1)}</Text>
      </View>
      <Text style={[styles.catLabel, { color: selected ? colors.ink : colors.muted }]} numberOfLines={2}>
        {label}
      </Text>
    </Pressable>
  );
}

function GridCard({ card }: { card: LiveCard }) {
  const openRoom = useAppStore((s) => s.openRoom);
  return (
    <Pressable style={styles.gridCard} onPress={() => openRoom(card)}>
      <GradientBox gradient={card.grad} style={styles.gridImage}>
        <View style={[styles.badgeTopLeft]}>
          <LiveBadge />
        </View>
        <View style={styles.badgeTopRight}>
          <ViewersBadge count={card.viewers} />
        </View>
        <Text style={styles.gridTag}>{card.tag}</Text>
        <View style={styles.startBadge}>
          <Text style={styles.startBadgeText}>{card.startLabel}</Text>
        </View>
      </GradientBox>
      <View style={styles.gridMeta}>
        <View style={styles.sellerRow}>
          <View style={styles.sellerInitCircle}>
            <Text style={styles.sellerInitText}>{card.init}</Text>
          </View>
          <Text style={styles.sellerName} numberOfLines={1}>
            {card.seller}
          </Text>
          <Text style={styles.star}>★</Text>
          <Text style={styles.rep}>{card.rep}</Text>
        </View>
        <Text style={styles.gridTitle} numberOfLines={2}>
          {card.title}
        </Text>
      </View>
    </Pressable>
  );
}

function StoryCard({ card }: { card: LiveCard }) {
  const openRoom = useAppStore((s) => s.openRoom);
  return (
    <Pressable style={styles.storyCard} onPress={() => openRoom(card)}>
      <GradientBox gradient={card.grad} style={styles.storyImage}>
        <View style={styles.badgeTopLeft}>
          <LiveBadge />
        </View>
        <View style={styles.badgeTopRight}>
          <ViewersBadge count={card.viewers} />
        </View>
        <Text style={styles.storyTag}>{card.tag}</Text>
        <View style={[styles.startBadge, { bottom: 12, left: 12 }]}>
          <Text style={styles.startBadgeText}>{card.startLabel}</Text>
        </View>
      </GradientBox>
      <View style={styles.storyMeta}>
        <View style={styles.sellerInitCircleLg}>
          <Text style={styles.sellerInitTextLg}>{card.init}</Text>
        </View>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={styles.storyTitle} numberOfLines={1}>
            {card.title}
          </Text>
          <Text style={styles.storySub}>
            {card.seller} · <Text style={styles.star}>★</Text> {card.rep}
          </Text>
        </View>
        <View style={styles.enterBtn}>
          <Text style={styles.enterBtnText}>Entrar</Text>
        </View>
      </View>
    </Pressable>
  );
}

export function HomeScreen() {
  const variant = useAppStore((s) => s.variant);
  const setVariant = useAppStore((s) => s.setVariant);
  const goProfile = useAppStore((s) => s.go);

  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <View style={styles.topRow}>
          <View style={styles.brandRow}>
            <View style={styles.brandIcon}>
              <Text style={styles.brandIconText}>S</Text>
            </View>
            <Text style={styles.brandText}>SubastasMio</Text>
          </View>
          <View style={styles.topRight}>
            <View style={styles.segment}>
              <Pressable onPress={() => setVariant('A')} style={[styles.segmentBtn, variant === 'A' && styles.segmentBtnOn]}>
                <Text style={[styles.segmentText, variant === 'A' && styles.segmentTextOn]}>Cuadrícula</Text>
              </Pressable>
              <Pressable onPress={() => setVariant('B')} style={[styles.segmentBtn, variant === 'B' && styles.segmentBtnOn]}>
                <Text style={[styles.segmentText, variant === 'B' && styles.segmentTextOn]}>Historia</Text>
              </Pressable>
            </View>
            <Pressable onPress={() => goProfile('profile')}>
              <Avatar initials="CR" gradient="orange" size={38} />
            </Pressable>
          </View>
        </View>

        <View style={styles.searchBar}>
          <SearchIcon />
          <TextInput placeholder="Buscar subastas, vendedores…" placeholderTextColor={colors.placeholder} style={styles.searchInput} />
          <CameraIcon />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catRow}>
          {categoryData.map((cat) => (
            <CategoryChip key={cat.id} id={cat.id} label={cat.label} color={cat.c} />
          ))}
        </ScrollView>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.feed} showsVerticalScrollIndicator={false}>
        <View style={styles.feedHeader}>
          <Text style={styles.feedTitle}>En vivo ahora</Text>
          <Text style={styles.feedCount}>986 transmisiones</Text>
        </View>

        {variant === 'A' ? (
          <View style={styles.grid}>
            {cardData.map((c) => (
              <GridCard key={c.id} card={c} />
            ))}
          </View>
        ) : (
          <View style={{ gap: 18 }}>
            {cardData.map((c) => (
              <StoryCard key={c.id} card={c} />
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const CARD_GAP = 13;

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg },
  header: { paddingTop: 56, paddingHorizontal: 16, paddingBottom: 12, backgroundColor: colors.bg, borderBottomWidth: 1, borderBottomColor: colors.lineSoft },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  brandIcon: { width: 24, height: 24, borderRadius: 8, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
  brandIconText: { color: '#fff', fontSize: 15, fontFamily: fonts.headingSemibold },
  brandText: { fontFamily: fonts.headingSemibold, fontSize: 24, color: colors.ink, letterSpacing: -0.4 },
  topRight: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  segment: { flexDirection: 'row', backgroundColor: colors.soft, borderRadius: 11, padding: 3 },
  segmentBtn: { paddingVertical: 5, paddingHorizontal: 10, borderRadius: 8 },
  segmentBtnOn: { backgroundColor: '#fff' },
  segmentText: { fontSize: 12, fontFamily: fonts.bodyExtraBold, color: '#8a83a0' },
  segmentTextOn: { color: colors.accentDark },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    height: 46,
    borderRadius: 15,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: colors.lineSoft,
    paddingHorizontal: 14,
  },
  searchInput: { flex: 1, fontSize: 15, fontFamily: fonts.bodyBold, color: colors.ink },
  catRow: { gap: 11, paddingTop: 14, paddingBottom: 4 },
  catItem: { width: 68, alignItems: 'center', gap: 6 },
  catSwatch: { width: 56, height: 56, borderRadius: 16, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  catInitial: { fontFamily: fonts.headingSemibold, fontSize: 20 },
  catLabel: { fontSize: 11, fontFamily: fonts.bodyExtraBold, textAlign: 'center', lineHeight: 13 },
  feed: { padding: 16, paddingBottom: 96 },
  feedHeader: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 14 },
  feedTitle: { fontFamily: fonts.headingSemibold, fontSize: 20, color: colors.ink },
  feedCount: { fontSize: 12.5, fontFamily: fonts.bodyBold, color: colors.muted },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: CARD_GAP },
  gridCard: { width: `${(100 - 4) / 2}%` },
  gridImage: { height: 146, borderRadius: 18, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', padding: 8 },
  badgeTopLeft: { position: 'absolute', top: 9, left: 9 },
  badgeTopRight: { position: 'absolute', top: 9, right: 9 },
  gridTag: { fontFamily: fonts.headingSemibold, fontSize: 21, color: '#fff', textAlign: 'center', lineHeight: 22, letterSpacing: 0.3 },
  startBadge: { position: 'absolute', bottom: 8, left: 8, backgroundColor: colors.star, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 8 },
  startBadgeText: { color: '#3a2b00', fontSize: 10, fontFamily: fonts.bodyBlack },
  gridMeta: { paddingTop: 8, paddingHorizontal: 2 },
  sellerRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 3 },
  sellerInitCircle: { width: 18, height: 18, borderRadius: 9, backgroundColor: colors.soft, alignItems: 'center', justifyContent: 'center' },
  sellerInitText: { color: colors.accentDark, fontSize: 9, fontFamily: fonts.bodyBlack },
  sellerName: { fontSize: 12, fontFamily: fonts.bodyExtraBold, color: colors.muted, flexShrink: 1 },
  star: { color: colors.star, fontSize: 11 },
  rep: { fontSize: 11, fontFamily: fonts.bodyExtraBold, color: colors.muted },
  gridTitle: { fontSize: 13, fontFamily: fonts.bodyBold, color: colors.ink, lineHeight: 16 },
  storyCard: { borderRadius: 22, overflow: 'hidden', backgroundColor: '#fff', borderWidth: 1, borderColor: colors.lineSoft },
  storyImage: { height: 214, alignItems: 'center', justifyContent: 'center' },
  storyTag: { fontFamily: fonts.headingSemibold, fontSize: 36, color: '#fff', letterSpacing: 0.5, textAlign: 'center' },
  storyMeta: { padding: 13, paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center', gap: 11 },
  sellerInitCircleLg: { width: 38, height: 38, borderRadius: 19, backgroundColor: colors.soft, alignItems: 'center', justifyContent: 'center' },
  sellerInitTextLg: { color: colors.accentDark, fontSize: 13, fontFamily: fonts.bodyBlack },
  storyTitle: { fontSize: 15, fontFamily: fonts.bodyExtraBold, color: colors.ink },
  storySub: { fontSize: 12.5, fontFamily: fonts.bodyBold, color: colors.muted, marginTop: 1 },
  enterBtn: { backgroundColor: colors.accent, paddingHorizontal: 15, paddingVertical: 9, borderRadius: 12 },
  enterBtnText: { color: '#fff', fontFamily: fonts.bodyExtraBold, fontSize: 13.5 },
});
