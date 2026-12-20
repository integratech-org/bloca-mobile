import { useCurrentSession } from '@/features/machines/api/get-current-session';
import { useMachineEvents } from '@/features/machines/api/use-machine-events';
import { Stack } from 'expo-router';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function AppLayout() {
  const { data: session, isPending } = useCurrentSession();

  useMachineEvents(session?.machine_id);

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
