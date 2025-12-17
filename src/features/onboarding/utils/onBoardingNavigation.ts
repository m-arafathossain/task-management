import type { StackNavigation } from '@navigation/RootNavigator';

export const resetAfterOnboarding = (navigation: StackNavigation, token: string | null) => {
  navigation.reset({
    index: 0,
    routes: [{ name: token ? 'App' : 'Login' }],
  });
};
