import { View, StyleSheet, ScrollView } from 'react-native';
import React from 'react';
import RenderHeader from '@components/ui/RenderHeader';
import { Colors } from '@theme/colors';
import { Spacing } from '@theme/spacing';
import { Fonts } from '@theme/fonts';
import TermsContent from '@features/profile/components/TermsContent';

export default function TermsConditions() {
  return (
    <ScrollView style={styles.container}>
      <RenderHeader title="Terms & Condition" titleStyle={{ color: Colors.textPrimary }} />
      <View style={styles.btnContainer}>
        <TermsContent
          title="Terms & Conditions"
          description="Welcome to the Task Manager App. By accessing or using this application, you agree to the following terms and conditions:"
        />
        <TermsContent
          title="1. Use of the App"
          description="This app is designed to help users create, manage, and track personal or professional tasks efficiently. By using the app, you agree to use it responsibly and only for lawful purposes."
        />
        <TermsContent
          title="2. Accuracy of Information"
          description="All tasks, notes, and other information entered by the user are stored securely. While we strive to maintain accurate task management functionality, the app is not responsible for missed deadlines, incorrect entries, or user-generated errors."
        />
        <TermsContent
          title="3. User Responsibility"
          description="Users are solely responsible for managing their tasks, reminders, and any personal or professional outcomes related to the completion or non-completion of tasks created within the app."
        />
        <TermsContent
          title="4. Data Collection"
          description="We respect your privacy. The Task Manager App may collect limited personal data (such as name, email, and usage patterns) solely for improving user experience. No data is shared with third parties without user consent."
        />
        <TermsContent
          title="5. Limitation of Liability"
          description="We are not liable for any loss of productivity, missed deadlines, or damages resulting from your use of the app. The app is a productivity tool and should be used at your discretion."
        />
        <TermsContent
          title="6. Third-Party Links"
          description="If the app connects to any third-party tools (e.g., calendar, email), we are not responsible for their data policies or service availability. Use of such services is subject to their respective terms."
        />
        <TermsContent
          title="7. Changes to Terms"
          description="We reserve the right to update these Terms & Conditions at any time. Continued use of the app following any changes will constitute your acceptance of those revised terms."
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
});
