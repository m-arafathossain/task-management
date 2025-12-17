import { View, StyleSheet } from 'react-native';
import React from 'react';
import OnboardingHeader from '@features/onboarding/components/OnboardingHeader';
import RenderImage from '@components/ui/RenderImage';
import OnboardingContent from '@features/onboarding/components/OnboardingContent';
import RenderButton from '@components/ui/RenderButton';
import { ChevronRight, MoveLeft } from 'lucide-react-native';
import { Spacing } from '@theme/spacing';
import { Colors } from '@theme/colors';
import { useOnboardingHandlers } from '@features/onboarding/hooks/useOnboardingHandlers';

export default function SecondScreen() {
  const { goBack, skip, goNext } = useOnboardingHandlers();

  const handleBackPress = () => {
    goBack();
  };

  const handleSkipPress = () => {
    skip();
  };

  const handleNextPress = () => {
    goNext('LastScreen');
  };

  return (
    <View style={styles.container}>
      <OnboardingHeader
        buttonText="Skip"
        icon={<MoveLeft size={24} />}
        onIconPress={handleBackPress}
        onButtonPress={handleSkipPress}
      />

      <RenderImage
        source={require('../../../../assets/onboarding/Frame (3).png')}
        containerStyle={{
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: Spacing.xl,
          paddingBottom: Spacing.xxl,
        }}
      />

      <OnboardingContent
        title="Focus on What Matters Most"
        description="Set priorities, add deadlines, and sort tasks by importance so you can tackle what truly moves you forward."
        imageSource={require('../../../../assets/onboarding/State.png')}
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
