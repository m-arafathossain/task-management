import React from 'react';
import { Plus } from 'lucide-react-native';

type TabIconProps = {
  color: string;
  size?: number;
};

export default function AddTaskIcon({ color, size = 24 }: TabIconProps) {
  return <Plus color={color} size={size} />;
}
