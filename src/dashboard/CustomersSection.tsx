import React, { useEffect, useRef } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { useAppStore } from '../store/useAppStore';
import { Avatar } from '../ui/Avatar';
import { Swatch } from '../ui/Swatch';
import { MessageIcon, SendIcon } from '../ui/Icon';

export function CustomersSection({ compact }: { compact?: boolean }) {
  const customers = useAppStore((s) => s.customers);
  const selCust = useAppStore((s) => s.selCust);
  const selectCustomer = useAppStore((s) => s.selectCustomer);
  const chatDraft = useAppStore((s) => s.chatDraft);
  const setChatDraft = useAppStore((s) => s.setChatDraft);
  const sendChat = useAppStore((s) => s.sendChat);

  const sel = customers.find((c) => c.id === selCust) || customers[0];
  const chatRef = useRef<ScrollView>(null);
  useEffect(() => {
    chatRef.current?.scrollToEnd({ animated: true });
  }, [sel?.msgs.length]);

  return (
    <View style={[styles.wrap, compact && { flexDirection: 'column', height: undefined }]}>
      <View style={[styles.listCard, compact && { width: '100%', maxHeight: 260 }]}>
        <Text style={styles.listTitle}>Clientes</Text>
        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
          {customers.map((c) => (
            <Pressable
              key={c.id}
              onPress={() => selectCustomer(c.id)}
              style={[styles.custRow, { backgroundColor: c.id === selCust ? colors.soft : 'transparent' }]}
            >
              <Avatar initials={c.init} gradient={c.grad} size={42} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={styles.custName}>{c.name}</Text>
                <Text style={styles.custPreview} numberOfLines={1}>
                  {c.preview}
                </Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.custSpend}>{c.spend}</Text>
                <Text style={styles.custOrders}>{c.orders} órd.</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View style={[styles.detailCard, compact && { width: '100%' }]}>
        <View style={styles.detailHeader}>
          <Avatar initials={sel.init} gradient={sel.grad} size={46} fontSize={16} />
          <View style={{ flex: 1 }}>
            <Text style={styles.detailName}>{sel.name}</Text>
            <Text style={styles.detailSub}>
              @{sel.handle} · Cliente desde {sel.since}
            </Text>
          </View>
          <View style={styles.detailStats}>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.statValue}>{sel.spend}</Text>
              <Text style={styles.statLabel}>TOTAL GASTADO</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.statValue}>{sel.orders}</Text>
              <Text style={styles.statLabel}>ÓRDENES</Text>
            </View>
          </View>
        </View>

        <View style={[styles.detailBody, compact && { flexDirection: 'column' }]}>
          <View style={[styles.txPane, compact && { borderRightWidth: 0, borderBottomWidth: 1, borderBottomColor: colors.line, maxHeight: 220 }]}>
            <Text style={styles.paneLabel}>HISTORIAL DE TRANSACCIONES</Text>
            <ScrollView contentContainerStyle={{ gap: 10, paddingHorizontal: 18, paddingBottom: 16 }}>
              {sel.tx.map((t, i) => (
                <View key={i} style={styles.txRow}>
                  <Swatch gradient={t.grad} size={36} radius={10} />
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text style={styles.txProduct} numberOfLines={1}>
                      {t.product}
                    </Text>
                    <Text style={styles.txDate}>{t.date}</Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={styles.txAmount}>{t.amount}</Text>
                    <Text style={[styles.txStatus, { color: t.status === 'Verificado' ? colors.accentDark : colors.urgeDark }]}>{t.status}</Text>
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>

          <View style={styles.chatPane}>
            <View style={styles.paneLabelRow}>
              <MessageIcon />
              <Text style={styles.paneLabel}>MENSAJERÍA EN LA APP</Text>
            </View>
            <ScrollView ref={chatRef} style={{ flex: 1 }} contentContainerStyle={{ padding: 18, paddingTop: 8, gap: 9 }}>
              {sel.msgs.map((m, i) => (
                <View
                  key={i}
                  style={[
                    styles.msgBubble,
                    {
                      alignSelf: m.me ? 'flex-end' : 'flex-start',
                      backgroundColor: m.me ? colors.accent : '#eef2ec',
                      borderRadius: m.me ? 14 : 14,
                    },
                  ]}
                >
                  <Text style={[styles.msgText, { color: m.me ? '#fff' : colors.ink }]}>{m.t}</Text>
                  <Text style={[styles.msgTime, { color: m.me ? '#fff' : colors.ink }]}>{m.time}</Text>
                </View>
              ))}
            </ScrollView>
            <View style={styles.chatInputRow}>
              <TextInput
                value={chatDraft}
                onChangeText={setChatDraft}
                onSubmitEditing={sendChat}
                placeholder="Escribí un mensaje…"
                placeholderTextColor={colors.placeholder}
                style={styles.chatInput}
              />
              <Pressable style={styles.sendBtn} onPress={sendChat}>
                <SendIcon size={18} />
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', gap: 16, height: 620 },
  listCard: { width: 320, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, borderRadius: 18, overflow: 'hidden' },
  listTitle: { fontFamily: fonts.headingSemibold, fontSize: 16, color: colors.ink, padding: 16, paddingHorizontal: 18, borderBottomWidth: 1, borderBottomColor: colors.line },
  custRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 13, paddingHorizontal: 18, borderBottomWidth: 1, borderBottomColor: colors.line },
  custName: { fontFamily: fonts.bodyExtraBold, fontSize: 14, color: colors.ink },
  custPreview: { fontSize: 12, fontFamily: fonts.bodyBold, color: colors.muted },
  custSpend: { fontFamily: fonts.heading, fontSize: 13, color: colors.accentDark },
  custOrders: { fontSize: 11, fontFamily: fonts.bodyBold, color: colors.muted },
  detailCard: { flex: 1, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, borderRadius: 18, overflow: 'hidden' },
  detailHeader: { flexDirection: 'row', alignItems: 'center', gap: 13, padding: 16, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: colors.line, flexWrap: 'wrap' },
  detailName: { fontFamily: fonts.headingSemibold, fontSize: 18, color: colors.ink },
  detailSub: { fontSize: 12.5, fontFamily: fonts.bodyBold, color: colors.muted },
  detailStats: { flexDirection: 'row', gap: 22 },
  statValue: { fontFamily: fonts.headingSemibold, fontSize: 18, color: colors.ink },
  statLabel: { fontSize: 11, fontFamily: fonts.bodyExtraBold, color: colors.muted },
  detailBody: { flex: 1, flexDirection: 'row' },
  txPane: { flex: 1, borderRightWidth: 1, borderRightColor: colors.line },
  paneLabel: { fontSize: 11.5, fontFamily: fonts.bodyBlack, color: colors.muted, letterSpacing: 0.3, padding: 18, paddingBottom: 8 },
  paneLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  txRow: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 11, borderWidth: 1, borderColor: colors.line, borderRadius: 13 },
  txProduct: { fontFamily: fonts.bodyExtraBold, fontSize: 13, color: colors.ink },
  txDate: { fontSize: 11.5, fontFamily: fonts.bodyBold, color: colors.muted },
  txAmount: { fontFamily: fonts.heading, fontSize: 13.5, color: colors.ink },
  txStatus: { fontSize: 10.5, fontFamily: fonts.bodyExtraBold },
  chatPane: { flex: 1 },
  msgBubble: { maxWidth: '82%', paddingHorizontal: 13, paddingVertical: 9, borderRadius: 14 },
  msgText: { fontSize: 13.5, fontFamily: fonts.body, lineHeight: 18 },
  msgTime: { fontSize: 10, fontFamily: fonts.bodyBold, opacity: 0.6, marginTop: 3, textAlign: 'right' },
  chatInputRow: { flexDirection: 'row', alignItems: 'center', gap: 9, padding: 12, paddingHorizontal: 16, borderTopWidth: 1, borderTopColor: colors.line },
  chatInput: { flex: 1, height: 42, borderRadius: 13, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.bg, paddingHorizontal: 14, fontSize: 14, fontFamily: fonts.bodyBold, color: colors.ink },
  sendBtn: { width: 42, height: 42, borderRadius: 13, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
});
