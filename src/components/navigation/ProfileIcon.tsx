import React from 'react';
import { CircleUser } from 'lucide-react-native';

type TabIconProps = {
  color: string;
  size?: number;
};

export default function ProfileIcon({ color, size = 24 }: TabIconProps) {
  return <CircleUser color={color} size={size} />;
}
