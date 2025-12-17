import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import RenderHeader from '@components/ui/RenderHeader';
import { Colors } from '@theme/colors';
import { Fonts } from '@theme/fonts';
import { Spacing } from '@theme/spacing';
import { CircleUser, PencilLine, AtSign, MapPinned } from 'lucide-react-native';
import type { ProfileNavigationProp, TasksNavigationProp } from '@navigation/types';
import { useNavigation } from '@react-navigation/native';
import MyProfileImage from '@features/profile/components/MyProfileImage';
import { useAppSelector } from '@store/index';
import ProfileInfoRow from '@features/profile/components/MyProfileRow';

export default function MyProfile() {
  const navigation = useNavigation<ProfileNavigationProp & TasksNavigationProp>();
  const { user } = useAppSelector(state => state.auth);

  return (
    <View style={styles.container}>
      <RenderHeader
        title="My Profile"
        RightIcon={<PencilLine size={18} color={Colors.primary} />}
        rightIconPress={() => navigation.navigate('EditProfile')}
      />

      <MyProfileImage />

      <Text style={styles.firstname}>{user?.firstName}</Text>

      <ProfileInfoRow icon={CircleUser} value={`${user?.firstName} ${user?.lastName}`} />
      <ProfileInfoRow icon={AtSign} value={user?.email} />
      <ProfileInfoRow icon={MapPinned} value={user?.address} />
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
    marginTop: 16,
    marginBottom: 16,
    fontSize: 16,
    fontFamily: Fonts.poppins.semiBold,
    color: Colors.textPrimary,
  },
  firstname: {
    fontSize: 20,
    fontFamily: Fonts.poppins.semiBold,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: 16,
  },
});
