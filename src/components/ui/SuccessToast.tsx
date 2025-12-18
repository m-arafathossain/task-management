import React from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
  Text,
} from 'react-native';
import RenderButton from '@components/ui/RenderButton';
import { Colors } from '@theme/colors';
import { Fonts } from '@theme/fonts';
import { FontSizes } from '@theme/fontSizes';
import { Spacing } from '@theme/spacing';

type SuccessToastProps = {
  isVisible: boolean;
  onClose: () => void;
  message: string;
};

export default function SuccessToast({ isVisible, onClose, message }: SuccessToastProps) {
  return (
    <Modal
      animationType="fade"
      transparent
      visible={isVisible}
      onRequestClose={onClose}
      supportedOrientations={['portrait']}
    >
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Pressable style={styles.overlay} onPress={onClose}>
          <TouchableWithoutFeedback>
            <View style={styles.toastCard}>
              <Text style={styles.title}>Success</Text>
              <Text style={styles.message}>{message}</Text>

              <RenderButton title="OK" onPress={onClose} containerStyle={styles.button} />
            </View>
          </TouchableWithoutFeedback>
        </Pressable>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  toastCard: {
    width: '65%',
    backgroundColor: Colors.backgroundLight,
    borderRadius: 12,
    padding: Spacing.md,
    alignItems: 'center',
  },
  title: {
    fontFamily: Fonts.poppins.semiBold,
    fontSize: FontSizes.headingM,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  message: {
    fontFamily: Fonts.poppins.regular,
    fontSize: FontSizes.bodyS,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  button: {
    width: '70%',
  },
});
