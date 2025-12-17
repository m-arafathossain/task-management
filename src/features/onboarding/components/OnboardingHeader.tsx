import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { type FC, type ReactNode } from 'react';
import { Colors } from '@theme/colors';
import { Fonts } from '@theme/fonts';

type OnboardingHeaderProps = {
  icon?: ReactNode;
  onIconPress?: () => void;
  disableIcon?: boolean;
  buttonText?: string;
  onButtonPress?: () => void;
  style?: ViewStyle;
  title?: string;
  titleStyle?: TextStyle;
};

const OnboardingHeader: FC<OnboardingHeaderProps> = ({
  icon,
  onIconPress,
  disableIcon,
  buttonText,
  onButtonPress,
  style,
  title,
  titleStyle,
}) => {
  return (
    <View style={[styles.container, style]}>
      <TouchableOpacity
        onPress={onIconPress}
        disabled={disableIcon}
        style={[styles.iconWrapper, disableIcon && styles.disabledIcon]}
      >
        {icon || null}
      </TouchableOpacity>

      {title ? <Text style={[styles.title, titleStyle]}>{title}</Text> : <View />}

      <TouchableOpacity onPress={onButtonPress} style={styles.buttonWrapper}>
        {buttonText ? <Text style={styles.buttonText}>{buttonText}</Text> : null}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 24,
  },
  iconWrapper: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabledIcon: {
    opacity: 0.3,
  },
  title: {
    fontFamily: Fonts.poppins.regular,
    fontSize: 18,
    color: Colors.textPrimary,
    textAlign: 'center',
    flex: 1,
  },
  buttonWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: Fonts.poppins.regular,
    fontSize: 14,
    color: Colors.primary,
  },
});

export default OnboardingHeader;
