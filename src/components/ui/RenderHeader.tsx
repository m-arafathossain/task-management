import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { type FC, type ReactNode } from 'react';
import { Colors } from '@theme/colors';
import { ChevronLeft } from 'lucide-react-native';
import { Fonts } from '@theme/fonts';
import { useNavigation } from '@react-navigation/native';
import type { ProfileNavigationProp, TasksNavigationProp } from '@navigation/types';

type RenderHeaderProps = {
  RightIcon?: ReactNode;
  rightIconPress?: () => void;
  style?: ViewStyle;
  title?: string;
  titleStyle?: TextStyle;
};

const RenderHeader: FC<RenderHeaderProps> = ({
  RightIcon,
  rightIconPress,
  style,
  title,
  titleStyle,
}) => {
  const navigation = useNavigation<ProfileNavigationProp & TasksNavigationProp>();

  return (
    <View style={[styles.container, style]}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.iconWrapper]}>
        <ChevronLeft color={Colors.primary} size={24} />
      </TouchableOpacity>

      {title ? <Text style={[styles.title, titleStyle]}>{title}</Text> : <View />}

      {RightIcon && (
        <TouchableOpacity onPress={rightIconPress} style={[styles.iconWrapper]}>
          {RightIcon || null}
        </TouchableOpacity>
      )}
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
    borderRadius: 20,
    height: 40,
    borderColor: Colors.textSecondary,
    borderWidth: 0.5,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontFamily: Fonts.poppins.semiBold,
    fontSize: 16,
    position: 'absolute',
    inset: 0,
    color: Colors.primary,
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

export default RenderHeader;
