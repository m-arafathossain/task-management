import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Image,
  type ImageSourcePropType,
} from 'react-native';
import { Colors } from '@theme/colors';
import { Fonts } from '@theme/fonts';
import { FontSizes } from '@theme/fontSizes';
import { Spacing } from '@theme/spacing';

type TaskCardProps = {
  title: string;
  description: string;
  backgroundImage: ImageSourcePropType;
};

export default function TaskCard({ title, description, backgroundImage }: TaskCardProps) {
  return (
    <ImageBackground
      source={backgroundImage}
      resizeMode="cover"
      style={styles.card}
      imageStyle={styles.image}
    >
      <View style={styles.content}>
        <Image
          source={require('../../../../assets/tasks/Frame (7).png')}
          resizeMode="contain"
          style={styles.icon}
        />

        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    overflow: 'hidden',
    padding: Spacing.lg,
    backgroundColor: Colors.backgroundLight,
  },
  image: {
    borderRadius: 12,
  },
  content: {
    maxWidth: '85%',
  },
  icon: {
    width: 26,
    height: 26,
    marginBottom: Spacing.sm,
  },
  title: {
    fontFamily: Fonts.poppins.semiBold,
    fontSize: FontSizes.headingM,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  description: {
    fontFamily: Fonts.poppins.regular,
    fontSize: FontSizes.bodyM,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
});
