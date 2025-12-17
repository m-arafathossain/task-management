import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import type { MenuItem } from '@features/profile/types/profile';
import { Fonts } from '@theme/fonts';
import { Colors } from '@theme/colors';

type Props = {
  item: MenuItem;
  onPress?: (link: string) => void;
};

export function MenuRow({ item, onPress }: Props) {
  const Icon = item.icon;

  return (
    <TouchableOpacity activeOpacity={0.7} style={styles.row} onPress={() => onPress?.(item.link)}>
      <View style={styles.left}>
        <Icon size={20} color={Colors.primary} />
        <Text style={styles.label}>{item.label}</Text>
      </View>

      {item.label !== 'Log Out' && <ChevronRight size={18} color={Colors.primary} />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  row: {
    backgroundColor: '#fff',
    borderRadius: 8,
    height: 52,
    paddingHorizontal: 16,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  label: {
    fontSize: 14,
    fontFamily: Fonts.poppins.regular,
    color: '#111',
  },
});
