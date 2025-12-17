import { View, Image, StyleSheet } from 'react-native';
import React from 'react';
import { useAppSelector } from '@store/index';
import { Camera } from 'lucide-react-native';
import { Colors } from '@theme/colors';

export default function EditProfileImage() {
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
      <View
        style={{
          backgroundColor: Colors.textLight,
          padding: 8,
          width: 32,
          height: 32,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 20,
          position: 'absolute',
          right: 10,
          bottom: 10,
        }}
      >
        <Camera size={24} color={Colors.textSecondary} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  profileWrapper: {
    position: 'relative',
    width: 150,
    height: 150,
    backgroundColor: '#fff',
    borderRadius: 100,
    padding: 2,
    marginHorizontal: 'auto',
    marginTop: 24,
  },

  profileImage: {
    flex: 1,
  },
});
