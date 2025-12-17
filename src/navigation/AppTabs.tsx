import { useMemo, type FC } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  type BottomTabNavigationOptions,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

import { AddTaskIcon, MyTasksIcon, ProfileIcon } from '@components/navigation';
import { Fonts } from '@theme/fonts';
import TasksStack from '@stacks/TasksStack';
import { Colors } from '@theme/colors';
import AddTaskStack from '@stacks/AddTaskStack';
import ProfileStack from '@stacks/ProfileStack';

export type AppTabParamList = {
  TasksTab: undefined;
  AddTaskTab: undefined;
  ProfileTab: undefined;
};

const Tab = createBottomTabNavigator<AppTabParamList>();

const AppTabs = () => {
  const insets = useSafeAreaInsets();

  const renderIcon = (IconComponent: FC<{ color: string }>, focused: boolean) => {
    const color = focused ? Colors.primary : Colors.textPrimary;

    if (focused) {
      return (
        <View style={styles.activeIconWrapper}>
          <View style={styles.activeIconContainer}>
            <IconComponent color={Colors.textLight} />
          </View>
        </View>
      );
    }
    return <IconComponent color={color} />;
  };

  const renderLabel = (label: string, focused: boolean) => {
    if (focused) return null;
    return <Text style={styles.label}>{label}</Text>;
  };

  const renderTabBarBackground = () => {
    return <View style={styles.tabBarBackground} />;
  };

  const screenOptions = useMemo<BottomTabNavigationOptions>(
    () => ({
      tabBarActiveTintColor: Colors.textLight,
      tabBarInactiveTintColor: Colors.textPrimary,
      tabBarStyle: {
        backgroundColor: 'transparent',
        position: 'absolute',
        elevation: 0,
        borderTopWidth: 0,
        height: Platform.select({
          ios: 64 + insets.bottom,
          android: 64 + insets.bottom,
        }),
      },
      tabBarBackground: renderTabBarBackground,
      sceneStyle: { paddingBottom: 64 + insets.bottom, backgroundColor: Colors.backgroundLight },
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
          tabBarLabel: ({ focused }) => renderLabel('My Tasks', focused),
          tabBarIcon: ({ focused }) => renderIcon(MyTasksIcon, focused),
        }}
      />
      <Tab.Screen
        name="AddTaskTab"
        component={AddTaskStack}
        options={{
          tabBarLabel: ({ focused }) => renderLabel('Add Task', focused),
          tabBarIcon: ({ focused }) => renderIcon(AddTaskIcon, focused),
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileStack}
        options={{
          tabBarLabel: ({ focused }) => renderLabel('Profile', focused),
          tabBarIcon: ({ focused }) => renderIcon(ProfileIcon, focused),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBarBackground: {
    flex: 1,
    backgroundColor: Colors.background,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden',
  },
  activeIconWrapper: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4,
  },
  activeIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontFamily: Fonts.figtree.regular,
    fontSize: 12,
    color: Colors.textPrimary,
    marginTop: 4,
  },
});

export default AppTabs;
