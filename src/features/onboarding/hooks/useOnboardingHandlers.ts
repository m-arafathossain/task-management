import { useNavigation } from '@react-navigation/native';
import { useAppDispatch, useAppSelector } from '@store/index';
import type { RootStackParamList, StackNavigation } from '@navigation/RootNavigator';
import { skipOnboarding, completeOnboarding } from '@store/slices/onboardingSlice';
import { resetAfterOnboarding } from '@features/onboarding/utils/onBoardingNavigation';

export const useOnboardingHandlers = () => {
  const navigation = useNavigation<StackNavigation>();
  const dispatch = useAppDispatch();
  const token = useAppSelector(state => state.auth.accessToken);

  const goNext = (screen: keyof RootStackParamList) => {
    navigation.navigate(screen as any);
  };

  const goBack = () => {
    navigation.goBack();
  };

  const skip = () => {
    dispatch(skipOnboarding());
    resetAfterOnboarding(navigation, token);
  };

  const finish = () => {
    dispatch(completeOnboarding());
    resetAfterOnboarding(navigation, token);
  };

  return {
    goNext,
    goBack,
    skip,
    finish,
  };
};
