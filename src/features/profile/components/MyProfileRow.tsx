import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { Colors } from '@theme/colors';
import { Fonts } from '@theme/fonts';

type Props = {
  icon: LucideIcon;
  value?: string | null;
};

export default function ProfileInfoRow({ icon: Icon, value }: Props) {
  if (!value) return null;

  return (
    <View style={styles.row}>
      <Icon size={20} color={Colors.primary} />

      <View style={styles.divider} />

      <Text style={styles.text} numberOfLines={1}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    backgroundColor: '#fff',
    borderRadius: 8,
    height: 44,
    paddingHorizontal: 16,
    marginBottom: 10,
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    justifyContent: 'flex-start',
    elevation: 2,
  },
  divider: {
    height: 16,
    width: 1,
    backgroundColor: Colors.primary,
  },
  text: {
    fontSize: 14,
    fontFamily: Fonts.poppins.regular,
    color: Colors.textPrimary,
  },
});
