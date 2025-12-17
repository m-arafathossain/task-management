import { type NavigationProp } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AppTabs from './AppTabs';
import FirstScreen from '@features/onboarding/screens/FirstScreen';
import SecondScreen from '@features/onboarding/screens/SecondScreen';
import LastScreen from '@features/onboarding/screens/LastScreen';
import { useAppSelector } from '@store/index';
import OtpVerification from '@features/auth/screens/OtpVerification';
import Signup from '@features/auth/screens/Signup';
import Login from '@features/auth/screens/Login';

export type RootStackParamList = {
  App: undefined;
  FirstScreen: undefined;
  SecondScreen: undefined;
  LastScreen: undefined;
  Login: undefined;
  Signup: undefined;
  OtpVerification: { email: string };
};

export type StackNavigation = NavigationProp<RootStackParamList>;

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator = () => {
  const onboardingCompleted = useAppSelector(state => state.onboarding.completed);
  const token = useAppSelector(state => state.auth.accessToken);
  const { accessToken, user } = useAppSelector(state => state.auth);

  console.log('accessToken, user', accessToken, user);

  return (
    <Stack.Navigator
      initialRouteName={
        onboardingCompleted && !token
          ? 'Login'
          : onboardingCompleted && token
          ? 'App'
          : 'FirstScreen'
      }
      screenOptions={{
        headerShown: false,
        autoHideHomeIndicator: true,
      }}
    >
      {!onboardingCompleted && (
        <>
          <Stack.Screen name="FirstScreen" component={FirstScreen} />
          <Stack.Screen name="SecondScreen" component={SecondScreen} />
          <Stack.Screen name="LastScreen" component={LastScreen} />
        </>
      )}

      <Stack.Screen name="App" component={AppTabs} />

      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Signup" component={Signup} />
      <Stack.Screen name="OtpVerification" component={OtpVerification} />
    </Stack.Navigator>
  );
};

export default RootNavigator;
