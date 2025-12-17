import ProfileImage from '@features/profile/components/ProfileImage';
import React from 'react';
import { View, Image, StyleSheet } from 'react-native';

export default function ProfileBanner() {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../../../assets/profile/Ellipse 2034.png')}
        style={styles.bannerImage}
        resizeMode="cover"
      />
      <ProfileImage />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignItems: 'center',
    marginBottom: 70,
  },
  bannerImage: {
    width: '100%',
  },
});
