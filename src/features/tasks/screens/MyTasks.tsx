import { View } from 'react-native';
import React from 'react';
import { Colors } from '@theme/colors';
import { NewAppScreen } from '@react-native/new-app-screen';

export default function MyTasks() {
  return (
    <View style={{ flex: 1, backgroundColor: Colors.backgroundLight }}>
      <NewAppScreen />
    </View>
  );
}
