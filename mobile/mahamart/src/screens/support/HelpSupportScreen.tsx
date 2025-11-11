import React from 'react';
import { View, Text, StyleSheet, Pressable, Linking, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radii } from '../../../src/theme';

const FAQ_ITEMS = [
  {
    question: 'Where is my order?',
    answer: 'Track your order from the Orders tab. Most deliveries arrive within 24 hours.'
  },
  {
    question: 'How do I change my address?',
    answer: 'Navigate to Profile → Address and update or add a new delivery address.'
  },
  {
    question: 'Can I cancel an order?',
    answer: 'Orders can be cancelled from the Orders tab before they are packed.'
  }
];

export default function HelpSupportScreen() {
  const openMail = () => Linking.openURL('mailto:support@mahamart.app');
  const openPhone = () => Linking.openURL('tel:+1800123456');
  const openWhatsApp = () => Linking.openURL('https://wa.me/1800123456');

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Help & Support</Text>
        <Text style={styles.subtitle}>We’re here to help you shop with confidence.</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Popular FAQs</Text>
          {FAQ_ITEMS.map((item) => (
            <View key={item.question} style={styles.faqItem}>
              <Text style={styles.faqQuestion}>{item.question}</Text>
              <Text style={styles.faqAnswer}>{item.answer}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Reach out</Text>
          <Pressable style={styles.linkRow} onPress={openMail}>
            <Text style={styles.linkLabel}>Email</Text>
            <Text style={styles.linkValue}>support@mahamart.app</Text>
          </Pressable>
          <Pressable style={styles.linkRow} onPress={openPhone}>
            <Text style={styles.linkLabel}>Call</Text>
            <Text style={styles.linkValue}>+1 800 123 456</Text>
          </Pressable>
          <Pressable style={styles.linkRow} onPress={openWhatsApp}>
            <Text style={styles.linkLabel}>WhatsApp</Text>
            <Text style={styles.linkValue}>Chat with us</Text>
          </Pressable>
        </View>

        <Pressable style={styles.reportBtn} onPress={() => Linking.openURL('mailto:issues@mahamart.app')}>
          <Text style={styles.reportText}>Report an issue</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.backgroundCream },
  container: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl },
  title: { fontSize: 24, fontWeight: '800', color: colors.deepForest },
  subtitle: { color: colors.textMuted, marginTop: spacing.xs, marginBottom: spacing.xl },
  card: {
    backgroundColor: '#fff',
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.divider,
    padding: spacing.lg,
    marginBottom: spacing.lg
  },
  cardTitle: { fontWeight: '700', color: colors.earthBrown, marginBottom: spacing.md },
  faqItem: { marginBottom: spacing.md },
  faqQuestion: { fontWeight: '700', color: colors.deepForest },
  faqAnswer: { color: colors.textMuted, marginTop: spacing.xs, lineHeight: 20 },
  linkRow: {
    marginBottom: spacing.sm
  },
  linkLabel: { fontWeight: '700', color: colors.deepForest },
  linkValue: { color: colors.leafGreen, marginTop: 2 },
  reportBtn: {
    marginTop: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radii.lg,
    alignItems: 'center',
    backgroundColor: colors.leafGreen
  },
  reportText: { color: '#fff', fontWeight: '700' }
});

