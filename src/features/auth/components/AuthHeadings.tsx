import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@theme/colors';
import { Spacing } from '@theme/spacing';
import { Fonts } from '@theme/fonts';
import { FontSizes } from '@theme/fontSizes';

type AuthHeadingsProps = {
  title: string;
  description: string;
};

export default function AuthHeadings({ title, description }: AuthHeadingsProps) {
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
    paddingVertical: Spacing.lg,
  },
  title: {
    color: Colors.textPrimary,
    fontFamily: Fonts.poppins.bold,
    fontSize: FontSizes.headingL,
    marginBottom: Spacing.xs,
  },
  description: {
    color: Colors.textSecondary,
  },
});
