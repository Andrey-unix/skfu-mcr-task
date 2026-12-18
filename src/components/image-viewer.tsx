import { Image, type ImageSource } from 'expo-image';
import { StyleSheet } from 'react-native';

type Props = {
  imgSource: ImageSource;
  selectedImage?: string;
};

/** Shows either the bundled placeholder image or a photo selected by the user. */
export default function ImageViewer({ imgSource, selectedImage }: Props) {
  const imageSource: ImageSource = selectedImage ? { uri: selectedImage } : imgSource;

  return <Image source={imageSource} contentFit="cover" style={styles.image} />;
}

const styles = StyleSheet.create({
  image: {
    width: 320,
    height: 440,
    borderRadius: 18,
  },
});
