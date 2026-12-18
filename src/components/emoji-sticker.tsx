import { StyleSheet } from 'react-native';
import { Image, type ImageSource } from 'expo-image';

type Props = {
  imageSize: number;
  stickerSource: ImageSource;
};

export default function EmojiSticker({ imageSize, stickerSource }: Props) {
  return (
    <Image
      source={stickerSource}
      contentFit="contain"
      style={[
        styles.sticker,
        {
          width: imageSize,
          height: imageSize,
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  sticker: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
});
