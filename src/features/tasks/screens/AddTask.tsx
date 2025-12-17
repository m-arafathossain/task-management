import { Text, ScrollView } from 'react-native';
import React from 'react';
import { Colors } from '@theme/colors';

export default function AddTask() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: Colors.backgroundLight }}>
      {Array.from({ length: 40 }).map((_, index) => (
        <Text
          style={{
            padding: 20,
          }}
          key={index}
        >
          hi
        </Text>
      ))}
    </ScrollView>
  );
}
