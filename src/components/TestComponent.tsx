import { View, Text } from 'react-native';
import React from 'react';
import { Fonts } from '@theme/fonts';

type Props = {
  name: string;
};
export default function TestComponent({ name }: Props) {
  return (
    <View>
      <Text style={{ fontFamily: Fonts.poppins.regular, fontSize: 20 }}>TestComponent</Text>
    </View>
  );
}
