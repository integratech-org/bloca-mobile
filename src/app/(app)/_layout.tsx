import { useCurrentSession } from '@/features/machines/api/get-current-session';
import { Stack } from 'expo-router';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function AppLayout() {
  const { data: session, isPending } = useCurrentSession();

  if (isPending) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!session}>
        <Stack.Screen name='(tabs)' />
        <Stack.Screen name='settings' />
      </Stack.Protected>

      <Stack.Screen name='select-machine' />
    </Stack>
  );
}
