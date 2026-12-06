import '@/global.css';

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { HeroUINativeProvider } from 'heroui-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useOnboardingStore } from '@/features/onboarding/stores/onboarding-store';
import { SplashScreenController } from '@/components/splash-screen-controller';

export default function Root() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SplashScreenController />
      <HeroUINativeProvider>
        <StatusBar style='auto' />
        <RootNavigator />
      </HeroUINativeProvider>
    </GestureHandlerRootView>
  );
}

export function RootNavigator() {
  const hasCompletedOnboarding = useOnboardingStore(
    (s) => s.hasCompletedOnboarding,
  );

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!hasCompletedOnboarding}>
        <Stack.Screen name='onboarding' />
      </Stack.Protected>

      <Stack.Protected guard={hasCompletedOnboarding}>
        <Stack.Screen name='auth' />
        <Stack.Screen name='(app)' />
      </Stack.Protected>
    </Stack>
  );
}
