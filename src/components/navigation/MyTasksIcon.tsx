import { House } from 'lucide-react-native';

type TabIconProps = {
  color: string;
  size: number;
};

const MyTasksIcon = ({ color, size }: TabIconProps) => {
  return <House color={color} size={size} />;
};

export default MyTasksIcon;
