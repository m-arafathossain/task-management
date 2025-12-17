import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import React, { useState } from 'react';
import { Colors } from '@theme/colors';
import { Spacing } from '@theme/spacing';
import AuthHeadings from '@features/auth/components/AuthHeadings';
import FormInput from '@components/ui/FormInput';
import { Check, Eye, EyeOff } from 'lucide-react-native';
import { Fonts } from '@theme/fonts';
import OrDivider from '@features/auth/components/OrDivided';
import RenderButton from '@components/ui/RenderButton';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigation } from '@navigation/RootNavigator';
import { useLoginMutation } from '@store/api/authApi';
import { useAppDispatch } from '@store/index';
import { setAccessToken, setUser } from '@store/slices/authSlice';
import type { LoginForm, LoginFormErrors } from '@features/auth/types/user';

export default function Login() {
  const navigation = useNavigation<StackNavigation>();
  const dispatch = useAppDispatch();

  const [form, setForm] = useState<LoginForm>({ email: '', password: '' });
  const [formErrors, setFormErrors] = useState<LoginFormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [login, { isLoading }] = useLoginMutation();

  const handleChange = (key: 'email' | 'password', value: string) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const toggleShowPassword = () => setShowPassword(prev => !prev);
  const toggleRememberMe = () => setRememberMe(prev => !prev);

  const validateForm = (): boolean => {
    const errors: LoginFormErrors = {};

    if (!form.email.trim()) errors.email = 'Email address is required';
    if (!form.password.trim()) errors.password = 'Password is required';

    setFormErrors(errors);

    return Object.keys(errors).length === 0;
  };

  const handleLogin = async () => {
    try {
      if (!validateForm()) return;

      const response = await login(form).unwrap();

      dispatch(setUser(response?.data?.user));
      dispatch(setAccessToken(response?.data?.token));

      navigation.reset({
        index: 0,
        routes: [{ name: 'App' }],
      });
    } catch (error: any) {
      Alert.alert('Login failed', error?.data?.message || 'Something went wrong');
    }
  };

  const onSignUpPress = () => {
    navigation.navigate('Signup');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={10}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <AuthHeadings
          title="Welcome Back!"
          description="Stay productive and take control of your tasks."
        />

        <FormInput
          title="Email Address"
          value={form.email}
          onChangeText={text => handleChange('email', text)}
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
          error={formErrors.email}
        />

        <FormInput
          title="Password"
          value={form.password}
          onChangeText={text => handleChange('password', text)}
          placeholder="Enter your password"
          secureTextEntry={!showPassword}
          toggleShowPassword={toggleShowPassword}
          containerStyle={{ paddingVertical: Spacing.sm }}
          icon={
            showPassword ? (
              <Eye size={20} color={Colors.textSecondary} />
            ) : (
              <EyeOff size={20} color={Colors.textSecondary} />
            )
          }
          error={formErrors.password}
        />

        <View style={styles.rememberMeContainer}>
          <TouchableOpacity onPress={toggleRememberMe}>
            <View style={styles.checkbox}>
              {rememberMe && <Check size={16} color={Colors.primary} />}
            </View>
          </TouchableOpacity>
          <Text style={styles.rememberMeText}>Remember Me</Text>
        </View>

        <OrDivider />

        <View style={styles.signupContainer}>
          <Text style={styles.text}>Don’t have an account?</Text>
          <TouchableOpacity onPress={onSignUpPress}>
            <Text style={styles.signUpText}> Sign Up</Text>
          </TouchableOpacity>
        </View>

        <RenderButton
          title={isLoading ? 'Logging in...' : 'Log In'}
          onPress={handleLogin}
          disabled={isLoading}
          containerStyle={{ marginTop: Spacing.lg }}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: Colors.backgroundLight,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xl,
  },
  rememberMeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rememberMeText: {
    fontSize: 14,
    color: Colors.textPrimary,
    fontFamily: Fonts.poppins.regular,
  },
  signupContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  text: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontFamily: Fonts.poppins.regular,
  },
  signUpText: {
    fontSize: 14,
    color: Colors.primary,
    fontFamily: Fonts.poppins.regular,
  },
});
