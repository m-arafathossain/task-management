import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { Colors } from '@theme/colors';
import { Fonts } from '@theme/fonts';
import RenderImage from '@components/ui/RenderImage';
import { useAppSelector } from '@store/index';
import { FontSizes } from '@theme/fontSizes';

export default function WelcomeUser() {
  const { user } = useAppSelector(state => state.auth);
  const userProfile = `http://172.252.13.92:8052/${user?.image}`;

  return (
    <View style={styles.container}>
      <RenderImage
        source={{ uri: userProfile }}
        containerStyle={{ width: 44, height: 44, borderRadius: 22 }}
        style={{ flex: 1 }}
      />

      <View style={styles.content}>
        <Text style={styles.title}>{`Hello ${user?.firstName}`}</Text>
        <Text style={styles.description}>Welcome to Task Manager </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'flex-start',
  },
  content: {
    flexDirection: 'column',
    flex: 1,
  },
  title: {
    fontSize: FontSizes.headingS,
    fontFamily: Fonts.poppins.semiBold,
    color: Colors.textPrimary,
  },
  description: {
    fontSize: FontSizes.bodyM,
    fontFamily: Fonts.poppins.regular,
    color: Colors.textSecondary,
  },
});
