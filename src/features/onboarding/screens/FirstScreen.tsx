import { StyleSheet, View } from 'react-native';
import React from 'react';
import { Colors } from '@theme/colors';
import { Spacing } from '@theme/spacing';
import OnboardingHeader from '@features/onboarding/components/OnboardingHeader';
import { MoveLeft, ChevronRight } from 'lucide-react-native';
import RenderImage from '@components/ui/RenderImage';
import RenderButton from '@components/ui/RenderButton';
import OnboardingContent from '@features/onboarding/components/OnboardingContent';
import { skipOnboarding } from '@store/slices/onboardingSlice';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigation } from '@navigation/RootNavigator';
import { useAppDispatch } from '@store/index';

export default function FirstScreen() {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<StackNavigation>();

  const handleNextPress = () => {
    navigation.navigate('SecondScreen');
  };

  const handleSkipPress = () => {
    dispatch(skipOnboarding());
  };

  return (
    <View style={styles.container}>
      <OnboardingHeader
        buttonText="Skip"
        icon={<MoveLeft size={24} />}
        disableIcon={true}
        onButtonPress={handleSkipPress}
      />

      <RenderImage
        source={require('../../../../assets/onboarding/Frame (2).png')}
        containerStyle={{
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: Spacing.xl,
          paddingBottom: Spacing.xxl,
        }}
      />

      <OnboardingContent
        title="Manage Everything in One Place"
        description="Create, categorize, and keep track of all your personal and work tasks effortlessly — right from your dashboard."
        imageSource={require('../../../../assets/onboarding/State (1).png')}
      />

      <View style={{ flex: 1 }} />

      <RenderButton
        title="Next"
        rightIcon={<ChevronRight size={16} color={Colors.textLight} />}
        onPress={handleNextPress}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundLight,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xl,
  },
});
