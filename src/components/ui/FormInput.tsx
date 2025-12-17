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

export default function FormInput({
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
  return (
    <View style={[styles.inputContainer, containerStyle]}>
      <Text style={[styles.inputTitle, titleStyle]}>{title}</Text>
      <View style={[styles.inputWrapper, { backgroundColor: Colors.primaryLight }]}>
        <TextInput
          key={secureTextEntry ? 'secure' : 'visible'}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          cursorColor="gray"
          style={[styles.textInput, inputStyle]}
          secureTextEntry={secureTextEntry}
          placeholderTextColor="#696969"
          {...restProps}
        />
        {icon && toggleShowPassword && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={toggleShowPassword}
            style={styles.iconWrapper}
          >
            <View style={styles.iconInner}>{icon}</View>
          </TouchableOpacity>
        )}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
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
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  textInput: {
    flex: 1,
    height: '100%',
    fontSize: FontSizes.bodyM,
    borderColor: 'transparent',
    borderWidth: 0,
    color: Colors.textSecondary,
  },
  iconWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  iconInner: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    color: Colors.error,
    fontSize: FontSizes.bodyS,
    fontFamily: Fonts.poppins.regular,
    marginTop: 2,
  },
});
