import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Button,
  Image,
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
import useImagePicker from '@hooks/useImagePicker';
import type { SignupForm, SignupFormErrors } from '@features/auth/types/user';
import { useRegisterMutation } from '@store/api/authApi';

export default function Signup() {
  const [form, setForm] = useState<SignupForm>({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    password: '',
    confirmPassword: '',
  });
  const [formErrors, setFormErrors] = useState<SignupFormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [policy, setPolicy] = useState(false);

  const { imageUri, pickImage } = useImagePicker();
  const navigation = useNavigation<StackNavigation>();

  const [register, { isLoading }] = useRegisterMutation();

  const toggleShowPassword = () => setShowPassword(prev => !prev);
  const togglePolicy = () => setPolicy(prev => !prev);

  const handleChange = (key: keyof SignupForm, value: string) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const validateForm = (): boolean => {
    const errors: SignupFormErrors = {};

    if (!form.firstName.trim()) errors.firstName = 'First name is required';
    if (!form.lastName.trim()) errors.lastName = 'Last name is required';
    if (!form.email.trim()) errors.email = 'Email address is required';
    if (!form.address.trim()) errors.address = 'Address is required';
    if (!form.password.trim()) errors.password = 'Password is required';
    if (!form.confirmPassword.trim()) errors.confirmPassword = 'Confirm password is required';
    if (form.password && form.confirmPassword && form.password !== form.confirmPassword)
      errors.confirmPassword = 'Passwords do not match';

    setFormErrors(errors);

    return Object.keys(errors).length === 0;
  };

  const handleContinue = async () => {
    if (!validateForm()) return;

    if (!policy) {
      Alert.alert('Error', 'You must accept Terms & Conditions and Privacy Policy');
      return;
    }

    if (form.password !== form.confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    try {
      const formData = new FormData();

      formData.append('firstName', form.firstName);
      formData.append('lastName', form.lastName);
      formData.append('email', form.email);
      formData.append('address', form.address);
      formData.append('password', form.password);

      if (imageUri) {
        const filename = imageUri.split('/').pop() || `profile_${Date.now()}.jpg`;

        const fileObject = {
          uri: imageUri,
          type: 'image/jpeg',
          name: filename,
        };

        formData.append('file', fileObject as any);
      }

      const response = await register(formData).unwrap();

      console.log('response', response);

      if (response?.status === 'Success') {
        navigation.navigate('OtpVerification', { email: form.email });
      }
    } catch (error: any) {
      console.error('error', error);
      Alert.alert('Registration failed', error?.data?.message || 'Something went wrong');
    }
  };

  const handleLoginPress = () => {
    navigation.navigate('Login');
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
          title="Create Your Account"
          description="Join Task Manager today — organize better, work smarter, and stay in control of your day."
        />

        <View style={styles.pickercContainer}>
          {imageUri && <Image source={{ uri: imageUri }} style={styles.image} />}
          <Button title="Choose Profile Picture" onPress={pickImage} color={Colors.primary} />
        </View>

        <FormInput
          title="First Name"
          value={form.firstName}
          onChangeText={text => handleChange('firstName', text)}
          placeholder="e.g. Arafat"
          containerStyle={{ paddingVertical: Spacing.sm }}
          error={formErrors.firstName}
        />

        <FormInput
          title="Last Name"
          value={form.lastName}
          onChangeText={text => handleChange('lastName', text)}
          placeholder="e.g. Hossain"
          containerStyle={{ paddingVertical: Spacing.sm }}
          error={formErrors.lastName}
        />

        <FormInput
          title="Email Address"
          value={form.email}
          onChangeText={text => handleChange('email', text)}
          placeholder="e.g. kristin.cooper@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          containerStyle={{ paddingVertical: Spacing.sm }}
          error={formErrors.email}
        />

        <FormInput
          title="Address"
          value={form.address}
          onChangeText={text => handleChange('address', text)}
          placeholder="e.g. 1234 Elm Street, Springfield, IL"
          containerStyle={{ paddingVertical: Spacing.sm }}
          error={formErrors.address}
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

        <FormInput
          title="Confirm Password"
          value={form.confirmPassword}
          onChangeText={text => handleChange('confirmPassword', text)}
          placeholder="Enter your password again"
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
          error={formErrors.confirmPassword}
        />

        <View style={styles.policyMeContainer}>
          <TouchableOpacity onPress={togglePolicy}>
            <View style={styles.checkbox}>
              {policy && <Check size={16} color={Colors.primary} />}
            </View>
          </TouchableOpacity>
          <Text style={styles.policyText}>
            I agree to the Terms & Conditions and Privacy Policy.
          </Text>
        </View>

        <OrDivider />

        <View style={styles.signupContainer}>
          <Text style={styles.text}>Already have an account?</Text>
          <TouchableOpacity onPress={handleLoginPress}>
            <Text style={styles.signUpText}> Log In</Text>
          </TouchableOpacity>
        </View>

        <RenderButton
          title={isLoading ? 'Registering...' : 'Continue'}
          onPress={handleContinue}
          disabled={isLoading}
          containerStyle={{ marginTop: Spacing.lg, marginBottom: Spacing.xl }}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: Colors.backgroundLight,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xl,
  },
  pickercContainer: { flex: 1, justifyContent: 'flex-start' },
  image: {
    width: 100,
    height: 100,
    marginVertical: 16,
    borderRadius: 50,
    borderColor: Colors.primaryLight,
    borderWidth: 1,
  },
  policyMeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.md,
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
  policyText: {
    fontSize: 12,
    color: Colors.textPrimary,
    fontFamily: Fonts.poppins.regular,
  },
  signupContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    justifyContent: 'center',
    marginTop: Spacing.md,
  },
  text: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontFamily: Fonts.poppins.regular,
  },
  signUpText: {
    fontSize: 14,
    color: Colors.primary,
    fontFamily: Fonts.poppins.semiBold,
  },
});
