import React from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Colors } from '@theme/colors';
import { Fonts } from '@theme/fonts';
import { FontSizes } from '@theme/fontSizes';
import { Spacing } from '@theme/spacing';

type FormInputProps = TextInputProps & {
  title: string;
  value: string;
  placeholder?: string;
  secureTextEntry?: boolean;
  toggleShowPassword?: () => void;
  icon?: React.ReactNode;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  titleStyle?: TextStyle;
  error?: string;
};

export default function MultilineFormInput({
  title,
  value,
  placeholder,
  secureTextEntry = false,
  toggleShowPassword,
  icon,
  onChangeText,
  containerStyle,
  inputStyle,
  titleStyle,
  error,
  ...restProps
}: FormInputProps) {
  const isMultiline = restProps.multiline === true;
  const wrapperHeight = isMultiline ? 100 : 44;

  return (
    <View style={[styles.inputContainer, containerStyle]}>
      <Text style={[styles.inputTitle, titleStyle]}>{title}</Text>

      <View
        style={[
          styles.inputWrapper,
          {
            backgroundColor: Colors.primaryLight,
            height: wrapperHeight,
            alignItems: isMultiline ? 'flex-start' : 'center',
          },
        ]}
      >
        <TextInput
          key={secureTextEntry ? 'secure' : 'visible'}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          cursorColor="gray"
          style={[styles.textInput, inputStyle, isMultiline && styles.multilineInput]}
          secureTextEntry={secureTextEntry}
          placeholderTextColor="#696969"
          textAlignVertical={isMultiline ? 'top' : 'center'}
          {...restProps}
        />

        {icon && toggleShowPassword && !isMultiline && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={toggleShowPassword}
            style={styles.iconWrapper}
          >
            <View style={styles.iconInner}>{icon}</View>
          </TouchableOpacity>
        )}
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: 'column',
    gap: Spacing.sm,
  },
  inputTitle: {
    fontFamily: Fonts.poppins.semiBold,
    fontSize: FontSizes.headingS,
    color: Colors.textPrimary,
  },
  inputWrapper: {
    borderRadius: 6,
    flexDirection: 'row',
    paddingHorizontal: 16,
  },
  textInput: {
    flex: 1,
    fontSize: FontSizes.bodyM,
    borderColor: 'transparent',
    borderWidth: 0,
    color: Colors.textSecondary,
  },
  multilineInput: {
    height: '100%',
    paddingTop: 12,
    paddingBottom: 12,
  },
  iconWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  iconInner: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: Colors.error,
    fontSize: FontSizes.bodyS,
    fontFamily: Fonts.poppins.regular,
    marginTop: 2,
  },
});
