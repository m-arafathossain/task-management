import { useMemo } from 'react';
import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  type BottomTabNavigationOptions,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

import { MyTasksIcon } from '@components/navigation';
import { Fonts } from '@theme/fonts';
import TasksStack from '@stacks/TasksStack';
import { Colors } from '@theme/colors';

export type AppTabParamList = {
  TasksTab: undefined;
};

const Tab = createBottomTabNavigator<AppTabParamList>();

const AppTabs = () => {
  const insets = useSafeAreaInsets();

  const screenOptions = useMemo<BottomTabNavigationOptions>(
    () => ({
      tabBarActiveTintColor: 'green',
      tabBarStyle: {
        backgroundColor: Colors.background,
        position: 'absolute',
        height: Platform.select({
          ios: 64 + insets.bottom,
          android: 64 + insets.bottom,
        }),
      },
      tabBarLabelStyle: {
        fontSize: 12,
        fontFamily: Fonts.figtree.regular,
      },
      headerShown: false,
    }),
    [insets.bottom],
  );

  return (
    <Tab.Navigator initialRouteName="TasksTab" screenOptions={screenOptions}>
      <Tab.Screen
        name="TasksTab"
        component={TasksStack}
        options={{
          tabBarLabel: 'My Tasks',
          tabBarIcon: MyTasksIcon,
        }}
      />
    </Tab.Navigator>
  );
};

export default AppTabs;
