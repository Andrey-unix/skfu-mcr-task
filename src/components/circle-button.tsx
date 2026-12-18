import { Pressable, StyleSheet } from 'react-native';
import { SymbolView } from 'expo-symbols';

type Props = {
  onPress: () => void;
};

export default function CircleButton({ onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Add sticker"
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      onPress={onPress}>
      <SymbolView name={{ web: 'add' }} size={38} tintColor="#25292e" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 84,
    height: 84,
    marginHorizontal: 36,
    borderRadius: 42,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffd33d',
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },
});
