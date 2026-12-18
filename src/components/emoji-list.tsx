import { FlatList, Pressable, StyleSheet } from 'react-native';
import { Image, type ImageSource } from 'expo-image';

type Props = {
  onSelect: (image: ImageSource) => void;
  onCloseModal: () => void;
};

const EMOJI_IMAGES: ImageSource[] = [
  require('@/assets/images/emoji1.png'),
  require('@/assets/images/emoji2.png'),
  require('@/assets/images/emoji3.png'),
  require('@/assets/images/emoji4.png'),
  require('@/assets/images/emoji5.png'),
  require('@/assets/images/emoji6.png'),
];

export default function EmojiList({ onSelect, onCloseModal }: Props) {
  return (
    <FlatList
      data={EMOJI_IMAGES}
      numColumns={3}
      keyExtractor={(_, index) => `sticker-${index + 1}`}
      columnWrapperStyle={styles.row}
      contentContainerStyle={styles.listContent}
      renderItem={({ item, index }) => (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Choose sticker ${index + 1}`}
          onPress={() => {
            onSelect(item);
            onCloseModal();
          }}
          style={({ pressed }) => [styles.emojiButton, pressed && styles.emojiButtonPressed]}>
          <Image source={item} contentFit="contain" style={styles.image} />
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: 8,
  },
  row: {
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  emojiButton: {
    width: 88,
    height: 88,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  emojiButtonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.96 }],
  },
  image: {
    width: 76,
    height: 76,
  },
});
