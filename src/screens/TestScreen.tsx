import { View, Text } from 'react-native';
import React from 'react';
import TestComponent from '@components/TestComponent';

export default function TestScreen() {
  const name = 'Arafat';
  return (
    <View>
      <Text
        style={{
          color: 'green',
        }}
      >
        <TestComponent name={name} />
      </Text>
    </View>
  );
}
