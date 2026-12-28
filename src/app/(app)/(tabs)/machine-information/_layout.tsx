import { useStackScreenOptions } from '@/hooks/use-stack-screen-options';
import { Stack } from 'expo-router';

export default function MachineInformationLayout() {
    const screenOptions = useStackScreenOptions();

    return (
        <Stack screenOptions={screenOptions}>
            <Stack.Screen name='index' options={{ headerTitle: 'Machine Information' }} />
            <Stack.Screen
                name='[id]'
                options={{
                    headerTitle: 'Quality Report',
                }}
            />
        </Stack>
    );
}