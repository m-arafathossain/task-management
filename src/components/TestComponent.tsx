import { View, Text } from 'react-native';
import React from 'react';

type Props = {
  name: string;
};
export default function TestComponent({ name }: Props) {
  return (
    <View>
      <Text>TestComponent</Text>
    </View>
  );
}
