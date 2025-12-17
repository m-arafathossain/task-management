import React from 'react';
import { Pressable, Text, View, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Colors } from '@theme/colors';
import { Spacing } from '@theme/spacing';

type RenderButtonProps = {
  title: string;
  onPress?: () => void;
  rightIcon?: React.ReactNode;
  disabled?: boolean;
  containerStyle?: ViewStyle;
  textStyle?: TextStyle;
};

export default function RenderButton({
  title,
  onPress,
  rightIcon,
  disabled = false,
  containerStyle,
  textStyle,
}: RenderButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
        containerStyle,
      ]}
    >
      <View style={styles.content}>
        <Text style={[styles.text, textStyle]}>{title}</Text>

        {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Spacing.sm,
    height: Spacing.xxl,
  },
  pressed: {
    opacity: 0.9,
  },
  disabled: {
    opacity: 0.5,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: Colors.textLight,
    fontSize: 16,
    fontWeight: '600',
  },
  rightIcon: {
    marginLeft: Spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
