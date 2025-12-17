import type { LucideIcon } from 'lucide-react-native';

export type MenuItem = {
  label: string;
  icon: LucideIcon;
  link: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};
