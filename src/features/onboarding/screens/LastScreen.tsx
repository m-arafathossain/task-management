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

export default function LastScreen() {
  const { goBack, skip, finish } = useOnboardingHandlers();

  const handleBackPress = () => {
    goBack();
  };

  const handleSkipPress = () => {
    skip();
  };

  const handleContinuePress = () => {
    finish();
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
        source={require('../../../../assets/onboarding/Frame (4).png')}
        containerStyle={{
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: Spacing.xl,
          paddingBottom: Spacing.xxl,
        }}
      />

      <OnboardingContent
        title="Visualize Progress, Stay on Track"
        description="Monitor completed tasks, ongoing projects, and upcoming deadlines — all in a clear, visual format."
        imageSource={require('../../../../assets/onboarding/State (2).png')}
      />

      <View style={{ flex: 1 }} />

      <RenderButton
        title="Continue"
        rightIcon={<ChevronRight size={16} color={Colors.textLight} />}
        onPress={handleContinuePress}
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
