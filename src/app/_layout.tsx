import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

/** Root stack. GestureHandlerRootView is required for native and web gestures. */
export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </GestureHandlerRootView>
  );
}
