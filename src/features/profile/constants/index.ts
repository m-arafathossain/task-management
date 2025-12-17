import type { FAQItem, MenuItem } from '@features/profile/types/profile';
import {
  HelpCircle,
  LogOut,
  Settings,
  NotebookText,
  CircleUser,
  ScrollText,
} from 'lucide-react-native';

export const PROFILE_MENU: MenuItem[] = [
  {
    label: 'My Profile',
    icon: CircleUser,
    link: 'MyProfile',
  },
  {
    label: 'Account Setting',
    icon: Settings,
    link: 'AccountSettings',
  },
];

export const MORE_MENU: MenuItem[] = [
  {
    label: 'Terms & Condition',
    icon: ScrollText,
    link: 'TermsConditions',
  },
  {
    label: 'Privacy Policy',
    icon: NotebookText,
    link: 'PrivacyPolicy',
  },
  {
    label: 'Help / Support',
    icon: HelpCircle,
    link: 'Support',
  },
  {
    label: 'Log Out',
    icon: LogOut,
    link: 'logout',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'How do I create a new task?',
    answer: 'Go to the Tasks screen and tap the “Add Task” button to create a new task.',
  },
  {
    question: 'Can I edit a task after creating it?',
    answer: 'Yes, tap on a task and choose the edit option to update task details.',
  },
  {
    question: 'How do I delete a task?',
    answer: 'Open the task, scroll down, and tap the delete button.',
  },
  {
    question: 'Is my data backed up?',
    answer: 'Your data is securely stored and backed up automatically.',
  },
  {
    question: 'How can I contact support?',
    answer: 'You can reach support via the Help & Support section of the app.',
  },
];
