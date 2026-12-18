import { Stack } from 'expo-router';

/** Root stack contains the tab navigator and routes such as the not-found screen. */
export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
