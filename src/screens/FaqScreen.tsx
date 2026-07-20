import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { faqData, useAppStore } from '../store/useAppStore';
import { ScreenHeader } from '../ui/ScreenHeader';

export function FaqScreen() {
  const go = useAppStore((s) => s.go);
  const openFaq = useAppStore((s) => s.openFaq);
  const toggleFaq = useAppStore((s) => s.toggleFaq);

  return (
    <View style={styles.wrap}>
      <ScreenHeader title="Preguntas frecuentes" onBack={() => go('profile')} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.intro}>Encontrá respuestas rápidas sobre cómo pujar, pagar y recibir tus compras.</Text>

        <View style={{ gap: 10 }}>
          {faqData.map((f, i) => {
            const isOpen = openFaq === i;
            const empty = !f.a;
            const answer = empty ? 'Contenido próximamente.' : f.a;
            return (
              <Pressable key={i} style={styles.card} onPress={() => toggleFaq(i)}>
                <View style={styles.row}>
                  <Text style={styles.question}>{f.q}</Text>
                  <Text style={[styles.plus, isOpen && { transform: [{ rotate: '45deg' }] }]}>+</Text>
                </View>
                {isOpen && (
                  <Text style={[styles.answer, empty && { fontStyle: 'italic', color: colors.placeholder }]}>{answer}</Text>
                )}
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.footer}>
          Estamos preparando más respuestas.{'\n'}¿Necesitás ayuda ahora? <Text style={styles.link}>Contactá soporte</Text>
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, paddingBottom: 96 },
  intro: { fontSize: 14, fontFamily: fonts.body, color: colors.muted, lineHeight: 20, marginBottom: 16 },
  card: { backgroundColor: '#fff', borderWidth: 1, borderColor: colors.lineSoft, borderRadius: 16, padding: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  question: { flex: 1, fontFamily: fonts.bodyExtraBold, fontSize: 14.5, color: colors.ink },
  plus: { fontSize: 18, fontFamily: fonts.bodyBold, color: colors.accent },
  answer: { fontSize: 13.5, fontFamily: fonts.body, color: '#4a4458', lineHeight: 20, marginTop: 10 },
  footer: { textAlign: 'center', fontSize: 13, fontFamily: fonts.bodyBold, color: colors.muted, marginTop: 20, lineHeight: 19 },
  link: { color: colors.accent },
});
