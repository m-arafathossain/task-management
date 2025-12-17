import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import RenderHeader from '@components/ui/RenderHeader';
import { Colors } from '@theme/colors';
import { Spacing } from '@theme/spacing';
import { useNavigation } from '@react-navigation/native';
import type { ProfileNavigationProp } from '@navigation/types';
import { Fonts } from '@theme/fonts';
import { LockKeyhole, ChevronRight, UserRoundX } from 'lucide-react-native';

export default function AccountSettings() {
  const navigation = useNavigation<ProfileNavigationProp>();

  return (
    <View style={styles.container}>
      <RenderHeader title="Account Setting" titleStyle={{ color: Colors.textPrimary }} />
      <View style={styles.btnContainer}>
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.row}
          onPress={() => navigation.navigate('ChangePassword')}
        >
          <View style={styles.left}>
            <LockKeyhole size={20} color={Colors.primary} />
            <Text style={styles.label}>Change Password</Text>
          </View>

          <ChevronRight size={18} color={Colors.primary} />
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7} style={styles.row} onPress={() => {}}>
          <View style={styles.left}>
            <UserRoundX size={20} color={Colors.error} />
            <Text style={styles.deleteLabel}>Delete Account</Text>
          </View>

          <ChevronRight size={18} color={Colors.error} />
        </TouchableOpacity>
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
  btnContainer: { marginTop: 40 },
  row: {
    backgroundColor: '#fff',
    borderRadius: 8,
    height: 52,
    paddingHorizontal: 16,
    marginBottom: 10,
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
    color: Colors.textPrimary,
  },
  deleteLabel: {
    fontSize: 14,
    fontFamily: Fonts.poppins.regular,
    color: Colors.error,
  },
});
