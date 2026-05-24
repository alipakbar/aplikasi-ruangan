import { Stack } from 'expo-router';

export default function RelatorLayout() {
  return (
    <Stack>
      <Stack.Screen name="dashboard"   options={{ headerShown: false }} />
      <Stack.Screen name="room-detail" options={{ headerShown: false }} />
    </Stack>
  );
}