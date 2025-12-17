import { View, StyleSheet, ScrollView } from 'react-native';
import React, { useState } from 'react';
import { Colors } from '@theme/colors';
import { Fonts } from '@theme/fonts';
import { Spacing } from '@theme/spacing';
import RenderHeader from '@components/ui/RenderHeader';
import FormInput from '@components/ui/FormInput';
import { Eye, EyeOff } from 'lucide-react-native';
import RenderButton from '@components/ui/RenderButton';

export default function ChangePassword() {
  const [form, setForm] = useState({ password: '', new: '', confirm: '' });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (key: 'new' | 'password' | 'confirm', value: string) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };
  const toggleShowPassword = () => setShowPassword(prev => !prev);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <RenderHeader title="Change Password" titleStyle={{ color: Colors.textPrimary }} />

      <View style={styles.inputContainer}>
        <FormInput
          title="Type Password"
          value={form.password}
          onChangeText={text => handleChange('password', text)}
          placeholder="••••••••"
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
        />
        <FormInput
          title="New password"
          value={form.new}
          onChangeText={text => handleChange('new', text)}
          placeholder="••••••••"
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
        />
        <FormInput
          title="New Confirm password"
          value={form.confirm}
          onChangeText={text => handleChange('confirm', text)}
          placeholder="••••••••"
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
        />

        <RenderButton
          title={'Update'}
          onPress={() => {}}
          containerStyle={{ marginTop: Spacing.lg }}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundLight,
    paddingVertical: Spacing.xl,
    paddingHorizontal: Spacing.md,
  },
  inputContainer: { marginTop: 40 },
  row: {
    backgroundColor: '#fff',
    borderRadius: 8,
    height: 52,
    paddingHorizontal: 16,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  label: {
    fontSize: 14,
    fontFamily: Fonts.poppins.regular,
    color: Colors.textPrimary,
  },
  deleteLabel: {
    fontSize: 14,
    fontFamily: Fonts.poppins.regular,
    color: Colors.error,
  },
});
