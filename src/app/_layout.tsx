import '@/global.css';

import { SplashScreen, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { HeroUINativeProvider } from 'heroui-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useOnboardingStore } from '@/features/onboarding/stores/onboarding-store';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useUser } from '@/lib/auth';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from '@expo-google-fonts/inter';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { useEffect } from 'react';
import { queryConfig } from '@/lib/react-query';

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient({ defaultOptions: queryConfig });

export default function Root() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <KeyboardProvider>
        <QueryClientProvider client={queryClient}>
          <HeroUINativeProvider>
            <StatusBar style='auto' />
            <RootNavigator />
          </HeroUINativeProvider>
        </QueryClientProvider>
      </KeyboardProvider>
    </GestureHandlerRootView>
  );
}

export function RootNavigator() {
  const hasHydrated = useOnboardingStore((s) => s.hasHydrated);
  const hasCompletedOnboarding = useOnboardingStore(
    (s) => s.hasCompletedOnboarding,
  );
  const { data: user, isPending } = useUser();
  const isAppReady = hasHydrated && !isPending;

  useEffect(() => {
    if (isAppReady) {
      SplashScreen.hideAsync();
    }
  }, [isAppReady]);

  if (!isAppReady) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!hasCompletedOnboarding}>
        <Stack.Screen name='onboarding' />
      </Stack.Protected>

      <Stack.Protected guard={hasCompletedOnboarding}>
        <Stack.Protected guard={!user}>
          <Stack.Screen name='auth' />
        </Stack.Protected>

        <Stack.Protected guard={!!user}>
          <Stack.Screen name='(app)' />
        </Stack.Protected>
      </Stack.Protected>
    </Stack>
  );
}
