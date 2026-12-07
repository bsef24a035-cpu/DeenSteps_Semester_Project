import { Stack, Redirect } from 'expo-router';
import { useApp } from '../../src/context/AppContext';
export default function MainLayout() {
  const { user } = useApp();
  if (!user) return <Redirect href="/welcome" />;
  return <Stack screenOptions={{ headerShown: false }}><Stack.Screen name="(tabs)" /></Stack>;
}
