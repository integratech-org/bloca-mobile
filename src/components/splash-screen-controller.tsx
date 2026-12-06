import { useOnboardingStore } from '@/features/onboarding/stores/onboarding-store';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from '@expo-google-fonts/inter';
import { SplashScreen } from 'expo-router';
import { useEffect } from 'react';

SplashScreen.preventAutoHideAsync();

export function SplashScreenController() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  const hasHydrated = useOnboardingStore((s) => s.hasHydrated);

  useEffect(() => {
    if (fontsLoaded && hasHydrated) {
      SplashScreen.hide();
    }
  }, [fontsLoaded, hasHydrated]);

  return null;
}
