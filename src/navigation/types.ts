import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

import { RootStackParamList } from './RootNavigator';

import { AppTabParamList } from './AppTabs';
import type { TasksStackParamList } from './stacks/TasksStack';

export type RootNavigationProp = NativeStackNavigationProp<RootStackParamList>;
export type AppTabNavigationProp = BottomTabNavigationProp<AppTabParamList>;
export type TasksNavigationProp =
  NativeStackNavigationProp<TasksStackParamList>;
