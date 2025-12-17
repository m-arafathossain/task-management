import { MenuRow } from '@features/profile/components/MenuRow';
import ProfileBanner from '@features/profile/components/ProfileBanner';
import { MORE_MENU, PROFILE_MENU } from '@features/profile/constants';
import type {
  AddTaskNavigationProp,
  ProfileNavigationProp,
  TasksNavigationProp,
} from '@navigation/types';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '@theme/colors';
import { Fonts } from '@theme/fonts';
import { Spacing } from '@theme/spacing';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function Profile() {
  const navigation = useNavigation<
    ProfileNavigationProp & TasksNavigationProp & AddTaskNavigationProp
  >();

  const handlePress = (link: string) => {
    navigation.navigate(link as any);
  };

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <ProfileBanner />
      <View
        style={{
          paddingHorizontal: Spacing.md,
        }}
      >
        {PROFILE_MENU.map(item => (
          <MenuRow key={item.label} item={item} onPress={() => handlePress(item.link)} />
        ))}

        <Text style={styles.sectionTitle}>More</Text>

        {MORE_MENU.map(item => (
          <MenuRow key={item.label} item={item} onPress={() => handlePress(item.link)} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundLight,
  },
  sectionTitle: {
    marginTop: 16,
    marginBottom: 16,
    fontSize: 16,
    fontFamily: Fonts.poppins.semiBold,
    color: Colors.textPrimary,
  },
});
