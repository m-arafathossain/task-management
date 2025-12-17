import { View, StyleSheet, ScrollView, Text } from 'react-native';
import React from 'react';
import RenderHeader from '@components/ui/RenderHeader';
import { Colors } from '@theme/colors';
import { Spacing } from '@theme/spacing';
import { Fonts } from '@theme/fonts';
import PolicyContent from '@features/profile/components/PolicyContent';
import { FontSizes } from '@theme/fontSizes';

export default function PrivacyPolicy() {
  return (
    <ScrollView style={styles.container}>
      <RenderHeader title="Privacy policy" titleStyle={{ color: Colors.textPrimary }} />
      <View style={styles.btnContainer}>
        <PolicyContent
          title="Privacy Policy – Task Manager App"
          description="Your privacy is important to us. This Privacy Policy outlines how the Task Manager App handles your information and protects your data."
        />
        <PolicyContent
          title="1. Information Collection"
          description="The Task Manager App may collect limited information such as your name, email address, and preferences — strictly for the purpose of enhancing your task management experience. We do not collect sensitive personal information unnecessarily."
        />
        <PolicyContent
          title="2. Local Storage"
          description="Your tasks, subtasks, and user preferences are securely stored in our system or locally on your device (depending on platform settings). This data is used solely to support the app's features like scheduling, notifications, and user customization."
        />
        <PolicyContent
          title="3. No Tracking"
          description="We do not use third-party trackers or intrusive analytics tools to monitor your behavior. Any performance monitoring is strictly anonymized and used internally to improve the app experience."
        />
        <PolicyContent
          title="4. Static Data Display"
          description="If the app integrates with external tools (e.g., calendar, cloud storage), those services are governed by their own privacy policies. We do not control or assume responsibility for their data handling practices."
        />
        <PolicyContent
          title="5. Third-Party Services"
          description="We implement industry-standard measures to ensure your information is protected from unauthorized access, alteration, or misuse. This includes encryption, secure servers, and routine maintenance."
        />
        <PolicyContent
          title="6. Data Security"
          description="You retain full control over your account data. You can delete or export your tasks and personal information at any time through your profile settings (if applicable)."
        />
        <PolicyContent
          title="7. Policy Updates"
          description="This Privacy Policy may be updated periodically. Any changes will be clearly communicated within the app. Continued use after updates indicates your acceptance of the revised policy."
        />

        <View>
          <Text style={styles.questionaries}>
            If you have any questions or concerns regarding privacy, please contact us at{' '}
          </Text>
          <Text style={styles.mail}>support@taskmanagerapp.com.</Text>
        </View>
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
  btnContainer: { marginVertical: 40 },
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
  questionaries: {
    color: Colors.textSecondary,
    fontFamily: Fonts.poppins.regular,
    fontSize: FontSizes.bodyM,
  },
  mail: {
    color: Colors.textSecondary,
    fontFamily: Fonts.poppins.regular,
    fontSize: FontSizes.bodyM,
    textDecorationLine: 'underline',
  },
});
