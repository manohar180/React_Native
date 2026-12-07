import { Stack } from 'expo-router';

// Keep Home beneath a category opened directly from an Expo Go link.
export const unstable_settings = { initialRouteName: '(tabs)' };

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerTintColor: '#183D2D' }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Home' }} />
      <Stack.Screen name="category/[id]" options={{ title: 'Category' }} />
    </Stack>
  );
}
