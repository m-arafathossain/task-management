import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { NavigationProp } from '@react-navigation/native';
import MyTasks from '@features/tasks/screens/MyTasks';

export type TasksStackParamList = {
  MyTasks: undefined;
};

export type HomeStackNavigation = NavigationProp<TasksStackParamList>;

const Stack = createNativeStackNavigator<TasksStackParamList>();
export default function TasksStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName={'MyTasks'}
    >
      <Stack.Screen name="MyTasks" component={MyTasks} />
    </Stack.Navigator>
  );
}
