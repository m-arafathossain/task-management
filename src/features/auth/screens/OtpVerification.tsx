import { useState } from 'react';
import { Alert, Keyboard, ScrollView, StyleSheet } from 'react-native';
import { OtpInput } from 'react-native-otp-entry';
import { useNavigation, type RouteProp } from '@react-navigation/native';
import type { RootStackParamList, StackNavigation } from '@navigation/RootNavigator';
import { Colors } from '@theme/colors';
import AuthHeadings from '@features/auth/components/AuthHeadings';
import { Spacing } from '@theme/spacing';
import RenderButton from '@components/ui/RenderButton';
import { useActivateUserMutation } from '@store/api/authApi';

type RouteProps = RouteProp<RootStackParamList, 'OtpVerification'>;

export default function OtpVerification({ route }: { route: RouteProps }) {
  const { email } = route.params;
  const navigation = useNavigation<StackNavigation>();

  const [otp, setOtp] = useState<string | null>(null);

  const [activateUser, { isLoading }] = useActivateUserMutation();

  const handleConfirm = async () => {
    if (!otp || otp.length !== 6) {
      Alert.alert('Invalid OTP', 'Please enter the 6-digit code');
      return;
    }

    const payload = {
      email: email.toLowerCase().trim(),
      code: Number(otp),
    };

    try {
      const response = await activateUser(payload).unwrap();

      if (response?.status === 'Success') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
      }
    } catch (error: any) {
      Alert.alert('Verification failed', error?.data?.message || 'Invalid or expired OTP');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <AuthHeadings
        title="6-digit code"
        description={`Please enter the code we've sent to ${email}`}
      />
      <OtpInput
        theme={{
          pinCodeTextStyle: {
            color: Colors.textSecondary,
          },
          pinCodeContainerStyle: {
            borderRadius: 6,
            height: 46,
            width: 46,
            backgroundColor: Colors.primaryLight,
            borderWidth: 0,
          },
        }}
        numberOfDigits={6}
        focusColor={Colors.textSecondary}
        hideStick={false}
        autoFocus={false}
        focusStickBlinkingDuration={1000}
        type="numeric"
        textInputProps={{
          accessibilityLabel: 'One-Time Password',
        }}
        textProps={{
          accessibilityRole: 'text',
          accessibilityLabel: 'OTP digit',
          allowFontScaling: false,
        }}
        onTextChange={text => setOtp(text)}
        onFilled={() => Keyboard.dismiss()}
      />

      <RenderButton
        title={isLoading ? 'Verifying...' : 'Confirm'}
        onPress={handleConfirm}
        disabled={isLoading}
        containerStyle={{ marginTop: Spacing.xxl, marginBottom: Spacing.xl }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  image: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
    borderRadius: 50,
    maxWidth: '50%',
  },
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: Colors.backgroundLight,
    justifyContent: 'center',
    paddingHorizontal: Spacing.md,
  },
});
