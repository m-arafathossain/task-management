import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Spacing } from '@theme/spacing';
import { Colors } from '@theme/colors';
import { Fonts } from '@theme/fonts';

export default function OrDivider() {
  return (
    <View style={styles.container}>
      <View style={styles.line} />
      <Text style={styles.text}>OR</Text>
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.lg,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.textPrimary,
  },
  text: {
    fontFamily: Fonts.poppins.bold,
    marginHorizontal: Spacing.sm,
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
});
