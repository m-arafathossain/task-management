import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

import { RootStackParamList } from './RootNavigator';

import { AppTabParamList } from './AppTabs';
import type { TasksStackParamList } from './stacks/TasksStack';
import type { AddTaskStackParamList } from '@stacks/AddTaskStack';
import type { ProfileStackParamList } from '@stacks/ProfileStack';

export type RootNavigationProp = NativeStackNavigationProp<RootStackParamList>;
export type AppTabNavigationProp = BottomTabNavigationProp<AppTabParamList>;
export type TasksNavigationProp = NativeStackNavigationProp<TasksStackParamList>;
export type AddTaskNavigationProp = NativeStackNavigationProp<AddTaskStackParamList>;
export type ProfileNavigationProp = NativeStackNavigationProp<ProfileStackParamList>;
