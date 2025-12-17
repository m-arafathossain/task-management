import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import React, { useState } from 'react';
import { Colors } from '@theme/colors';
import { Fonts } from '@theme/fonts';
import { Spacing } from '@theme/spacing';
import RenderHeader from '@components/ui/RenderHeader';
import FormInput from '@components/ui/FormInput';
import RenderButton from '@components/ui/RenderButton';
import EditProfileImage from '@features/profile/components/EditProfileImage';

export default function EditProfile() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', address: '' });

  const handleChange = (key: 'firstName' | 'lastName' | 'email' | 'address', value: string) => {
    setForm(prev => ({ ...prev, [key]: value }));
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
        <RenderHeader title="Edit Profile" titleStyle={{ color: Colors.textPrimary }} />

        <EditProfileImage />

        <View style={styles.inputContainer}>
          <FormInput
            title="First Name"
            value={form.firstName}
            onChangeText={text => handleChange('firstName', text)}
            placeholder="e.g. Arafat"
            containerStyle={{ paddingVertical: Spacing.sm }}
          />

          <FormInput
            title="Last Name"
            value={form.lastName}
            onChangeText={text => handleChange('lastName', text)}
            placeholder="e.g. Hossain"
            containerStyle={{ paddingVertical: Spacing.sm }}
          />

          <FormInput
            title="Email Address"
            value={form.email}
            onChangeText={text => handleChange('email', text)}
            placeholder="e.g. kristin.cooper@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            containerStyle={{ paddingVertical: Spacing.sm }}
          />

          <FormInput
            title="Address"
            value={form.address}
            onChangeText={text => handleChange('address', text)}
            placeholder="e.g. 1234 Elm Street, Springfield, IL"
            containerStyle={{ paddingVertical: Spacing.sm }}
          />

          <RenderButton
            title={'Update'}
            onPress={() => {}}
            containerStyle={{ marginTop: Spacing.lg }}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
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
