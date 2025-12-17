import { View, Image, StyleSheet } from 'react-native';
import React from 'react';
import { useAppSelector } from '@store/index';

export default function MyProfileImage() {
  const { user } = useAppSelector(state => state.auth);
  const userProfile = `http://172.252.13.92:8052/${user?.image}`;

  return (
    <View style={styles.profileWrapper}>
      <Image
        source={{
          uri: userProfile,
        }}
        style={styles.profileImage}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  profileWrapper: {
    width: 100,
    height: 100,
    marginHorizontal: 'auto',
    marginTop: 40,
    marginBottom: 16,
    backgroundColor: '#fff',
    borderRadius: 88,
    padding: 2,
  },

  profileImage: {
    flex: 1,
  },
});
