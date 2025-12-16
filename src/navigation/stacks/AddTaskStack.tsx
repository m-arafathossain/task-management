import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { NavigationProp } from '@react-navigation/native';
import AddTask from '@features/tasks/screens/AddTask';

export type AddTaskStackParamList = {
  AddTask: undefined;
};

export type HomeStackNavigation = NavigationProp<AddTaskStackParamList>;

const Stack = createNativeStackNavigator<AddTaskStackParamList>();
export default function AddTaskStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName={'AddTask'}
    >
      <Stack.Screen name="AddTask" component={AddTask} />
    </Stack.Navigator>
  );
}
