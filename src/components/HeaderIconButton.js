import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HeaderIconButton({ icon, label, onPress, color }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={8}
      style={{ paddingHorizontal: 12, paddingVertical: 8 }}
    >
      <Ionicons name={icon} size={24} color={color} />
    </Pressable>
  );
}
