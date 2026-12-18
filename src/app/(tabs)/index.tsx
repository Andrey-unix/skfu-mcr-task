import { useRef, useState, type ComponentRef } from 'react';
import { Alert, Platform, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { Asset, usePermissions } from 'expo-media-library';
import * as MediaLibraryLegacy from 'expo-media-library/legacy';
import { captureRef } from 'react-native-view-shot';
import type { ImageSource } from 'expo-image';

import Button from '@/components/button';
import CircleButton from '@/components/circle-button';
import EmojiList from '@/components/emoji-list';
import EmojiPicker from '@/components/emoji-picker';
import EmojiSticker from '@/components/emoji-sticker';
import IconButton from '@/components/icon-button';
import ImageViewer from '@/components/image-viewer';

const PlaceholderImage = require('@/assets/images/background-image.png');

export default function Index() {
  const [selectedImage, setSelectedImage] = useState<string | undefined>(undefined);
  const [showAppOptions, setShowAppOptions] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [pickedEmoji, setPickedEmoji] = useState<ImageSource | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [permissionResponse, requestPermission] = usePermissions({
    writeOnly: true,
    granularPermissions: ['photo'],
  });
  const imageRef = useRef<ComponentRef<typeof View>>(null);

  const showMessage = (title: string, message: string) => {
    if (Platform.OS === 'web') {
      if (typeof window !== 'undefined') {
        window.alert(`${title}\n\n${message}`);
      }
      return;
    }

    Alert.alert(title, message);
  };

  const pickImageAsync = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 1,
      });

      if (!result.canceled && result.assets[0]?.uri) {
        setSelectedImage(result.assets[0].uri);
        setPickedEmoji(null);
        setShowAppOptions(true);
      }
    } catch (error) {
      console.error('Unable to open image library:', error);
      showMessage('Image picker error', 'Could not open your photo library. Please try again.');
    }
  };

  const onReset = () => {
    setPickedEmoji(null);
    setIsModalVisible(false);
    setShowAppOptions(false);
  };

  const onAddSticker = () => setIsModalVisible(true);
  const onModalClose = () => setIsModalVisible(false);

  const onSaveImageAsync = async () => {
    if (isSaving) {
      return;
    }

    if (!imageRef.current) {
      showMessage('Unable to save', 'The image is not ready yet. Please try again.');
      return;
    }

    setIsSaving(true);

    try {
      if (Platform.OS === 'web') {
        const dataUrl = await captureRef(imageRef, {
          format: 'jpg',
          quality: 0.95,
          result: 'data-uri',
        });

        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = 'sticker-smash.jpeg';
        document.body.appendChild(link);
        link.click();
        link.remove();
        showMessage('Download started', 'Your StickerSmash image has been downloaded.');
        return;
      }

      const permission = permissionResponse?.granted
        ? permissionResponse
        : await requestPermission();

      if (!permission.granted) {
        showMessage(
          'Permission required',
          'Allow StickerSmash to save images to your photo library, then try again.',
        );
        return;
      }

      const localUri = await captureRef(imageRef.current, {
        format: 'jpg',
        quality: 1,
        result: 'tmpfile',
        height: 440,
      });

      try {
        await Asset.create(localUri);
      } catch {
        await MediaLibraryLegacy.saveToLibraryAsync(localUri);
      }

      showMessage('Saved!', 'Your StickerSmash image has been saved to your photo library.');
    } catch (error) {
      const details = error instanceof Error ? error.message : String(error);
      console.error('Unable to save StickerSmash image:', error);
      showMessage('Save failed', `The image could not be saved. ${details}`);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.imageContainer}>
        <View ref={imageRef} collapsable={false} style={styles.imageFrame}>
          <ImageViewer imgSource={PlaceholderImage} selectedImage={selectedImage} />
          {pickedEmoji && <EmojiSticker imageSize={40} stickerSource={pickedEmoji} />}
        </View>
      </View>

      {showAppOptions ? (
        <View style={styles.footerContainer}>
          <View style={styles.optionsRow}>
            <IconButton
              icon={{
                android: require('@expo/material-symbols/refresh.xml'),
                ios: 'arrow.counterclockwise',
                web: 'refresh',
              }}
              label="Reset"
              onPress={onReset}
            />
            <CircleButton onPress={onAddSticker} />
            <IconButton
              icon={{
                android: require('@expo/material-symbols/download.xml'),
                ios: 'square.and.arrow.down',
                web: 'download',
              }}
              label={isSaving ? 'Saving…' : 'Save'}
              onPress={onSaveImageAsync}
            />
          </View>
        </View>
      ) : (
        <View style={styles.footerContainer}>
          <Button theme="primary" label="Choose a photo" onPress={pickImageAsync} />
          <Button label="Use this photo" onPress={() => setShowAppOptions(true)} />
        </View>
      )}

      <EmojiPicker isVisible={isModalVisible} onClose={onModalClose}>
        <EmojiList onSelect={setPickedEmoji} onCloseModal={onModalClose} />
      </EmojiPicker>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
  },
  imageContainer: {
    flex: 1,
    paddingTop: Platform.select({ web: 48, default: 20 }),
    justifyContent: 'center',
  },
  imageFrame: {
    width: 320,
    height: 440,
    position: 'relative',
  },
  footerContainer: {
    flex: 1 / 3,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  optionsRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
});
