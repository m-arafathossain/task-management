import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { NavigationProp } from '@react-navigation/native';
import MyTasks from '@features/tasks/screens/MyTasks';
import TaskDetails from '@features/tasks/screens/TaskDetails';
import EditTask from '@features/tasks/screens/EditTask';

export type TasksStackParamList = {
  MyTasks: undefined;
  TaskDetails: { id: string };
  EditTask: { id: string };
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
      <Stack.Screen name="TaskDetails" component={TaskDetails} />
      <Stack.Screen name="EditTask" component={EditTask} />
    </Stack.Navigator>
  );
}
