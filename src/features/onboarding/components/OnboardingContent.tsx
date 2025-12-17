import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ImageSourcePropType } from 'react-native';
import { Colors } from '@theme/colors';
import { Spacing } from '@theme/spacing';
import { Fonts } from '@theme/fonts';
import { FontSizes } from '@theme/fontSizes';
import RenderImage from '@components/ui/RenderImage';

type OnboardingContentProps = {
  title: string;
  description: string;
  imageSource: ImageSourcePropType;
};

export default function OnboardingContent({
  title,
  description,
  imageSource,
}: OnboardingContentProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <Text style={styles.description}>{description}</Text>

      <RenderImage source={imageSource} containerStyle={styles.imageContainer} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  title: {
    color: Colors.textPrimary,
    fontFamily: Fonts.poppins.bold,
    fontSize: FontSizes.headingM,
    marginBottom: Spacing.md,
    textAlign: 'center',
  },
  description: {
    color: Colors.textSecondary,
    textAlign: 'center',
    fontFamily: Fonts.poppins.bold,
  },
  imageContainer: {
    paddingTop: Spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
