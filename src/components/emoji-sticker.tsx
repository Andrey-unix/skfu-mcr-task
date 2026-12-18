import { StyleSheet } from 'react-native';
import { GestureDetector, usePanGesture, useSimultaneousGestures, useTapGesture } from 'react-native-gesture-handler';
import Animated, {
  clamp,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Image, type ImageSource } from 'expo-image';

type Props = {
  imageSize: number;
  stickerSource: ImageSource;
};

// The sticker is positioned within the fixed 320 × 440 image viewer.
const IMAGE_WIDTH = 320;
const IMAGE_HEIGHT = 440;

export default function EmojiSticker({ imageSize, stickerSource }: Props) {
  const scaleImage = useSharedValue(imageSize);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const doubleTap = useTapGesture({
    numberOfTaps: 2,
    onActivate: () => {
      const nextSize = scaleImage.get() === imageSize ? imageSize * 2 : imageSize;
      scaleImage.set(nextSize);
      translateX.set(clamp(translateX.get(), 0, IMAGE_WIDTH - nextSize));
      translateY.set(clamp(translateY.get(), 0, IMAGE_HEIGHT - nextSize));
    },
  });

  const drag = usePanGesture({
    onUpdate: event => {
      translateX.set(
        clamp(translateX.get() + event.changeX, 0, IMAGE_WIDTH - scaleImage.get()),
      );
      translateY.set(
        clamp(translateY.get() + event.changeY, 0, IMAGE_HEIGHT - scaleImage.get()),
      );
    },
  });

  const gesture = useSimultaneousGestures(drag, doubleTap);

  const stickerStyle = useAnimatedStyle(() => ({
    width: withSpring(scaleImage.get()),
    height: withSpring(scaleImage.get()),
    transform: [
      { translateX: translateX.get() },
      { translateY: translateY.get() },
    ],
  }));

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[styles.sticker, stickerStyle]}>
        <Image source={stickerSource} contentFit="contain" style={styles.image} />
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  sticker: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  image: {
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
  },
});
