import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { NavigationProp } from '@react-navigation/native';
import Profile from '@features/profile/screens/Profile';
import MyProfile from '@features/profile/screens/MyProfile';
import AccountSettings from '@features/profile/screens/AccountSettings';
import ChangePassword from '@features/profile/screens/ChangePassword';
import EditProfile from '@features/profile/screens/EditProfile';
import TermsConditions from '@features/profile/screens/TermsConditions';
import PrivacyPolicy from '@features/profile/screens/PrivacyPolicy';
import Support from '@features/profile/screens/Support';

export type ProfileStackParamList = {
  Profile: undefined;
  MyProfile: undefined;
  AccountSettings: undefined;
  ChangePassword: undefined;
  EditProfile: undefined;
  TermsConditions: undefined;
  PrivacyPolicy: undefined;
  Support: undefined;
};

export type HomeStackNavigation = NavigationProp<ProfileStackParamList>;

const Stack = createNativeStackNavigator<ProfileStackParamList>();
export default function ProfileStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName={'Profile'}
    >
      <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="MyProfile" component={MyProfile} />
      <Stack.Screen name="AccountSettings" component={AccountSettings} />
      <Stack.Screen name="ChangePassword" component={ChangePassword} />
      <Stack.Screen name="EditProfile" component={EditProfile} />
      <Stack.Screen name="TermsConditions" component={TermsConditions} />
      <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
      <Stack.Screen name="Support" component={Support} />
    </Stack.Navigator>
  );
}
