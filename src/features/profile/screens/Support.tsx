import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { Colors } from '@theme/colors';
import { Spacing } from '@theme/spacing';
import RenderHeader from '@components/ui/RenderHeader';
import { Fonts } from '@theme/fonts';
import { ChevronDown, ChevronRight, Headset } from 'lucide-react-native';
import { FAQS } from '@features/profile/constants';

export default function Support() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  return (
    <View style={styles.container}>
      <RenderHeader title="Help / Support" titleStyle={{ color: Colors.textPrimary }} />

      <Text style={styles.sectionTitle}>FAQs</Text>

      {FAQS.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <View key={item.question} style={styles.card}>
            <TouchableOpacity style={styles.row} activeOpacity={0.7} onPress={() => toggle(index)}>
              <Text style={styles.text} numberOfLines={1}>
                {item.question}
              </Text>

              {isOpen ? (
                <ChevronDown size={20} color={Colors.primary} />
              ) : (
                <ChevronRight size={20} color={Colors.primary} />
              )}
            </TouchableOpacity>
            {isOpen && (
              <View style={styles.content}>
                <View style={styles.divider} />
                <Text style={styles.answer}>{item.answer}</Text>
              </View>
            )}
          </View>
        );
      })}

      <Text style={styles.sectionTitle}>Need More Help?</Text>
      <View style={styles.helpCard}>
        <Headset color={Colors.primary} size={40} />

        <View style={styles.helpCardContent}>
          <View style={styles.mailRow}>
            <Text style={styles.label}>Mail Us: </Text>
            <Text style={styles.mailWrapper}>
              (<Text style={styles.mail}>support@taskmanagerapp.com</Text>)
            </Text>
          </View>

          <Text style={styles.description}>
            Our help desk is available 24/7 to support your workflow.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundLight,
    paddingVertical: Spacing.xl,
    paddingHorizontal: Spacing.md,
  },
  sectionTitle: {
    marginTop: 40,
    marginBottom: 16,
    fontSize: 16,
    fontFamily: Fonts.poppins.semiBold,
    color: Colors.textPrimary,
  },
  card: {
    backgroundColor: Colors.textLight,
    borderRadius: 8,
    marginBottom: 10,
    overflow: 'hidden',
    elevation: 2,
  },
  row: {
    height: 44,
    paddingHorizontal: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  text: {
    fontSize: 14,
    fontFamily: Fonts.poppins.regular,
    color: Colors.textPrimary,
    flex: 1,
  },
  divider: {
    height: 0.5,
    backgroundColor: Colors.textPrimary,
    marginBottom: 10,
  },
  answer: {
    fontSize: 13,
    fontFamily: Fonts.poppins.regular,
    color: Colors.textSecondary,
    lineHeight: 18,
    paddingHorizontal: 16,
  },
  content: {
    paddingVertical: 16,
  },
  helpCard: {
    backgroundColor: Colors.textLight,
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 2,
    padding: Spacing.md,
    flexDirection: 'row',
    gap: 16,
    alignItems: 'flex-start',
  },
  helpCardContent: {
    flexDirection: 'column',
    flex: 1,
  },
  mailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    flexShrink: 1,
  },
  label: {
    fontSize: 14,
    fontFamily: Fonts.poppins.semiBold,
    color: Colors.textPrimary,
  },
  mailWrapper: {
    fontSize: 12,
    fontFamily: Fonts.poppins.regular,
    color: Colors.textPrimary,
    flexShrink: 1,
  },
  mail: {
    color: Colors.primary,
    fontFamily: Fonts.poppins.regular,
  },
  description: {
    marginTop: 6,
    fontSize: 13,
    fontFamily: Fonts.poppins.regular,
    color: Colors.textSecondary,
    lineHeight: 18,
    flexShrink: 1,
    flexWrap: 'wrap',
  },
});
