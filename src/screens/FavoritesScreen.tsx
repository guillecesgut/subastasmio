import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { cardData, favSellersData, useAppStore } from '../store/useAppStore';
import { ScreenHeader } from '../ui/ScreenHeader';
import { GradientBox } from '../ui/GradientBox';
import { Avatar } from '../ui/Avatar';
import { HeartIcon } from '../ui/Icon';

export function FavoritesScreen() {
  const go = useAppStore((s) => s.go);
  const favIds = useAppStore((s) => s.favIds);
  const openRoom = useAppStore((s) => s.openRoom);
  const favCards = cardData.filter((c) => favIds[c.id]);

  return (
    <View style={styles.wrap}>
      <ScreenHeader title="Favoritos" onBack={() => go('profile')} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionLabel}>VENDEDORES</Text>
        <View style={{ gap: 10, marginBottom: 22 }}>
          {favSellersData.map((s, i) => (
            <View key={i} style={styles.sellerCard}>
              <Avatar initials={s.init} gradient={s.grad} size={42} radius={13} />
              <View style={{ flex: 1 }}>
                <Text style={styles.sellerName}>{s.seller}</Text>
                <Text style={styles.sellerSub}>
                  <Text style={{ color: colors.star }}>★ {s.rep}</Text> · {s.liveLabel}
                </Text>
              </View>
              <HeartIcon size={20} color={colors.urge} filled />
            </View>
          ))}
        </View>

        <Text style={styles.sectionLabel}>SUBASTAS GUARDADAS</Text>
        <View style={styles.grid}>
          {favCards.map((c) => (
            <Pressable key={c.id} style={styles.favCard} onPress={() => openRoom(c)}>
              <GradientBox gradient={c.grad} style={styles.favImage}>
                <Text style={styles.favTag}>{c.tag}</Text>
              </GradientBox>
              <Text style={styles.favSeller}>{c.seller}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, paddingBottom: 96 },
  sectionLabel: { fontSize: 12, fontFamily: fonts.bodyBlack, color: colors.muted, letterSpacing: 0.4, marginHorizontal: 2, marginBottom: 10 },
  sellerCard: { flexDirection: 'row', alignItems: 'center', gap: 11, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.lineSoft, borderRadius: 16, padding: 12 },
  sellerName: { fontFamily: fonts.bodyExtraBold, fontSize: 14.5, color: colors.ink },
  sellerSub: { fontSize: 12, fontFamily: fonts.bodyBold, color: colors.muted, marginTop: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 13 },
  favCard: { width: '47%' },
  favImage: { height: 120, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  favTag: { fontFamily: fonts.headingSemibold, fontSize: 17, color: '#fff', textAlign: 'center' },
  favSeller: { fontSize: 12.5, fontFamily: fonts.bodyExtraBold, color: colors.muted, marginTop: 6 },
});
