import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { useAppStore } from '../store/useAppStore';
import { CartIcon, ChevronRightIcon, DocIcon, HeartIcon, HelpIcon, LocationIcon, LogoutIcon, PaymentCardIcon, ShieldCheckIcon, UserIcon } from '../ui/Icon';

function Row({
  icon,
  iconBg,
  label,
  onPress,
  right,
  danger,
  bordered = true,
}: {
  icon: React.ReactNode;
  iconBg: string;
  label: string;
  onPress?: () => void;
  right?: React.ReactNode;
  danger?: boolean;
  bordered?: boolean;
}) {
  return (
    <Pressable onPress={onPress} style={[styles.row, bordered && styles.rowBorder]}>
      <View style={[styles.rowIcon, { backgroundColor: iconBg }]}>{icon}</View>
      <Text style={[styles.rowLabel, danger && { color: colors.red, fontFamily: fonts.bodyExtraBold }]}>{label}</Text>
      {right}
    </Pressable>
  );
}

function SectionLabel({ text }: { text: string }) {
  return <Text style={styles.sectionLabel}>{text}</Text>;
}

export function ProfileScreen() {
  const go = useAppStore((s) => s.go);
  const photo = useAppStore((s) => s.photo);
  const addPhoto = useAppStore((s) => s.addPhoto);

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.headerRow}>
        <Pressable onPress={addPhoto} style={[styles.avatar, { backgroundColor: photo ? undefined : colors.soft }]}>
          {photo ? (
            <View style={[styles.avatar, styles.avatarPhoto]}>
              <Text style={styles.avatarPhotoText}>CR</Text>
            </View>
          ) : (
            <UserIcon size={26} color={colors.accent} />
          )}
          <View style={styles.avatarPlus}>
            <Text style={styles.avatarPlusText}>+</Text>
          </View>
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>Camila Rojas</Text>
          <Text style={styles.handle}>@camirojas · La Paz</Text>
          <Text style={styles.member}>Miembro desde 2024</Text>
        </View>
        <Pressable style={styles.editBtn}>
          <Text style={styles.editBtnText}>Editar</Text>
        </Pressable>
      </View>

      <Pressable style={styles.verifyCard} onPress={() => go('info')}>
        <View style={{ flex: 1 }}>
          <Text style={styles.verifyTitle}>Perfil 80% verificado</Text>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: '80%' }]} />
          </View>
          <Text style={styles.verifyHint}>Completá tu dirección física para pujar sin límites</Text>
        </View>
        <ChevronRightIcon color={colors.accentDark} />
      </Pressable>

      <SectionLabel text="CUENTA" />
      <View style={styles.card}>
        <Row icon={<UserIcon size={18} />} iconBg={colors.soft} label="Información personal" onPress={() => go('info')} right={<ChevronRightIcon size={13} />} />
        <Row icon={<PaymentCardIcon size={18} />} iconBg={colors.soft} label="Métodos de pago" right={<View style={styles.libBadge}><Text style={styles.libBadgeText}>Libélula</Text></View>} />
        <Row icon={<LocationIcon size={18} />} iconBg={colors.soft} label="Direcciones" right={<ChevronRightIcon size={13} />} bordered={false} />
      </View>

      <SectionLabel text="ACTIVIDAD" />
      <View style={styles.card}>
        <Row
          icon={<CartIcon size={18} />}
          iconBg="#e7f4ec"
          label="Mis compras"
          onPress={() => go('orders')}
          right={
            <View style={styles.countRow}>
              <View style={styles.countBadge}>
                <Text style={styles.countBadgeText}>3</Text>
              </View>
              <ChevronRightIcon size={13} />
            </View>
          }
        />
        <Row icon={<HeartIcon size={18} color={colors.urge} />} iconBg="#fdeef2" label="Favoritos" onPress={() => go('favorites')} right={<ChevronRightIcon size={13} />} />
        <Row icon={<CartIcon size={18} color="#e08a1e" />} iconBg="#fff3e6" label="Mis pujas" right={<ChevronRightIcon size={13} />} bordered={false} />
      </View>

      <SectionLabel text="AYUDA" />
      <View style={styles.card}>
        <Row icon={<HelpIcon size={18} />} iconBg={colors.soft} label="Preguntas frecuentes" onPress={() => go('faq')} right={<ChevronRightIcon size={13} />} />
        <Row icon={<DocIcon size={18} />} iconBg={colors.soft} label="Términos y privacidad" right={<ChevronRightIcon size={13} />} />
        <Row icon={<LogoutIcon size={18} />} iconBg="#fdecec" label="Cerrar sesión" onPress={() => go('login')} danger bordered={false} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg },
  content: { paddingTop: 56, paddingHorizontal: 16, paddingBottom: 96 },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 18 },
  avatar: { width: 80, height: 80, borderRadius: 40, alignItems: 'center', justifyContent: 'center' },
  avatarPhoto: { backgroundColor: colors.urge },
  avatarPhotoText: { color: '#fff', fontFamily: fonts.headingSemibold, fontSize: 30 },
  avatarPlus: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.accent,
    borderWidth: 3,
    borderColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarPlusText: { color: '#fff', fontSize: 15, fontFamily: fonts.bodyExtraBold, marginTop: -1 },
  name: { fontFamily: fonts.headingSemibold, fontSize: 22, color: colors.ink, lineHeight: 24 },
  handle: { fontSize: 13, fontFamily: fonts.bodyBold, color: colors.muted },
  member: { fontSize: 12, fontFamily: fonts.bodyBold, color: colors.muted },
  editBtn: { borderWidth: 1, borderColor: colors.lineSoft, backgroundColor: '#fff', borderRadius: 11, paddingHorizontal: 12, paddingVertical: 8 },
  editBtnText: { fontSize: 13, fontFamily: fonts.bodyExtraBold, color: colors.ink },
  verifyCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.soft, borderRadius: 18, padding: 14, marginBottom: 18 },
  verifyTitle: { fontFamily: fonts.bodyExtraBold, fontSize: 14, color: colors.accentDark, marginBottom: 6 },
  progressTrack: { height: 7, borderRadius: 4, backgroundColor: '#cfe6d8', overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: colors.accent, borderRadius: 4 },
  verifyHint: { fontSize: 12, fontFamily: fonts.bodyBold, color: colors.accentDark, marginTop: 6 },
  sectionLabel: { fontSize: 12, fontFamily: fonts.bodyBlack, color: colors.muted, letterSpacing: 0.4, marginHorizontal: 4, marginBottom: 8 },
  card: { backgroundColor: '#fff', borderRadius: 18, overflow: 'hidden', marginBottom: 18, borderWidth: 1, borderColor: colors.lineSoft },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.lineSoft },
  rowIcon: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  rowLabel: { flex: 1, fontFamily: fonts.bodyBold, fontSize: 15, color: colors.ink },
  libBadge: { backgroundColor: colors.soft, paddingHorizontal: 9, paddingVertical: 3, borderRadius: 8 },
  libBadgeText: { color: colors.accentDark, fontSize: 11.5, fontFamily: fonts.bodyExtraBold },
  countRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  countBadge: { backgroundColor: '#e7f4ec', paddingHorizontal: 9, paddingVertical: 3, borderRadius: 8 },
  countBadgeText: { color: colors.accent, fontSize: 11.5, fontFamily: fonts.bodyExtraBold },
});
