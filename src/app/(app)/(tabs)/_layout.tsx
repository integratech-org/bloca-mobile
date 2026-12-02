import { Tabs } from 'expo-router';
import { PlatformPressable } from 'expo-router/build/react-navigation';
import { useCSSVariable } from 'uniwind';
import { HouseIcon } from 'phosphor-react-native/src/icons/House';
import { ClockCounterClockwiseIcon } from 'phosphor-react-native/src/icons/ClockCounterClockwise';
import { UserIcon } from 'phosphor-react-native/src/icons/User';
import { CubeIcon } from 'phosphor-react-native/src/icons/Cube';

export default function TabsLayout() {
  const [surface, accent, accentFg, muted, border] = useCSSVariable([
    '--surface',
    '--accent',
    '--accent-foreground',
    '--muted',
    '--border',
  ]) as string[];

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        popToTopOnBlur: true,
        tabBarLabelStyle: {
          fontFamily: 'Inter_500Medium',
          fontSize: 9,
        },
        tabBarActiveTintColor: accent,
        tabBarInactiveTintColor: muted,
        tabBarStyle: {
          backgroundColor: surface,
          borderTopColor: border,
        },
        tabBarButton: (props) => (
          <PlatformPressable {...props} pressColor='transparent' />
        ),
      }}
    >
      <Tabs.Screen
        name='(dashboard)'
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color, focused }) => (
            <HouseIcon
              size={30}
              weight={focused ? 'fill' : 'regular'}
              color={color as string}
            />
          ),
        }}
      />
      <Tabs.Screen
        name='batch-processing'
        options={{
          title: 'Process',
          tabBarIcon: ({ color, focused }) => (
            <CubeIcon
              size={30}
              weight={focused ? 'fill' : 'regular'}
              color={color as string}
            />
          ),
        }}
      />
      <Tabs.Screen
        name='history'
        options={{
          title: 'History',
          tabBarIcon: ({ color, focused }) => (
            <ClockCounterClockwiseIcon
              size={30}
              weight={focused ? 'fill' : 'regular'}
              color={color as string}
            />
          ),
        }}
      />
      <Tabs.Screen
        name='profile'
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <UserIcon
              size={30}
              weight={focused ? 'fill' : 'regular'}
              color={color as string}
            />
          ),
        }}
      />
    </Tabs>
  );
}
