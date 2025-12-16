import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { NavigationProp } from '@react-navigation/native';
import TestScreen from '../../screen/TestScreen';

export type TasksStackParamList = {
  Tasks: undefined;
};

export type HomeStackNavigation = NavigationProp<TasksStackParamList>;

const Stack = createNativeStackNavigator<TasksStackParamList>();
export default function TasksStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName={'Tasks'}
    >
      <Stack.Screen name="Tasks" component={TestScreen} />
    </Stack.Navigator>
  );
}
