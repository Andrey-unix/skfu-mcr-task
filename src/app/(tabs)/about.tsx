import { StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About StickerSmash</Text>
      <Text style={styles.description}>
        StickerSmash is a small creative app for turning your favourite photos
        into playful sticker compositions.
      </Text>
      <Text style={styles.note}>More editing tools are coming in the next chapters.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  title: {
    color: '#ffd33d',
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 16,
  },
  description: {
    color: '#fff',
    fontSize: 17,
    lineHeight: 25,
    textAlign: 'center',
  },
  note: {
    color: '#aeb4bc',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 24,
  },
});
