import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@theme/colors';
import { Spacing } from '@theme/spacing';
import { Fonts } from '@theme/fonts';
import { FontSizes } from '@theme/fontSizes';

type PolicyContentProps = {
  title: string;
  description: string;
};

export default function PolicyContent({ title, description }: PolicyContentProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  title: {
    color: Colors.textPrimary,
    fontFamily: Fonts.poppins.bold,
    fontSize: FontSizes.bodyM,
    marginBottom: Spacing.xs,
  },
  description: {
    color: Colors.textSecondary,
    fontFamily: Fonts.poppins.regular,
    fontSize: FontSizes.bodyM,
  },
});
