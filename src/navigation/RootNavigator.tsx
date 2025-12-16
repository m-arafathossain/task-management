import { type NavigationProp } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AppTabs from './AppTabs';

export type RootStackParamList = {
  App: undefined;
};

export type StackNavigation = NavigationProp<RootStackParamList>;

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="App"
      screenOptions={{
        headerShown: false,
        autoHideHomeIndicator: true,
      }}
    >
      <Stack.Screen name="App" component={AppTabs} />
    </Stack.Navigator>
  );
};

export default RootNavigator;
