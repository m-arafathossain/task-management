import { View } from 'react-native';
import React from 'react';
import TestComponent from '@components/TestComponent';
import { Colors } from '@theme/colors';
import { Spacing } from '@theme/spacing';

export default function TestScreen() {
  const name = 'Arafat';

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Colors.backgroundLight,
        padding: Spacing.xl,
      }}
    >
      <TestComponent name={name} />
    </View>
  );
}
