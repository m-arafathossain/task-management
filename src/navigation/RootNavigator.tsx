import { type NavigationProp } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AppTabs from './AppTabs';
import FirstScreen from '@features/onboarding/screens/FirstScreen';
import SecondScreen from '@features/onboarding/screens/SecondScreen';
import LastScreen from '@features/onboarding/screens/LastScreen';
import { useAppSelector } from '@store/index';

export type RootStackParamList = {
  App: undefined;
  FirstScreen: undefined;
  SecondScreen: undefined;
  LastScreen: undefined;
};

export type StackNavigation = NavigationProp<RootStackParamList>;

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator = () => {
  const onboardingCompleted = useAppSelector(state => state.onboarding.completed);
  const { completed } = useAppSelector(state => state.onboarding);

  console.log('order, onboardingCompleted', completed);
  return (
    <Stack.Navigator
      initialRouteName={onboardingCompleted ? 'App' : 'FirstScreen'}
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
    </Stack.Navigator>
  );
};

export default RootNavigator;
