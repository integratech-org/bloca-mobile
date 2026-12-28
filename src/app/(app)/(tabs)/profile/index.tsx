import { Screen } from '@/components/screen';
import { StyledRefreshControl } from '@/components/styled-refresh-control';
import { getRoleLabel } from '@/config/roles';
import { THEME_OPTIONS } from '@/constants/theme';
import { ProfileHeader } from '@/features/profile/components/profile-header';
import { SettingsSection } from '@/features/profile/components/settings-section';
import { useLogout, useUser } from '@/lib/auth';
import { obscureAddress, obscureEmail, obscurePhone } from '@/lib/utils';
import { useThemeStore } from '@/stores/theme-store';
import { router } from 'expo-router';
import { Button, Spinner } from 'heroui-native';
import { EnvelopeSimpleIcon } from 'phosphor-react-native/src/icons/EnvelopeSimple';
import { LockIcon } from 'phosphor-react-native/src/icons/Lock';
import { MapPinIcon } from 'phosphor-react-native/src/icons/MapPin';
import { PhoneIcon } from 'phosphor-react-native/src/icons/Phone';
import { SignOutIcon } from 'phosphor-react-native/src/icons/SignOut';
import { useCallback, useState } from 'react';
import { ScrollView } from 'react-native';
import { useCSSVariable } from 'uniwind';

export default function ProfileScreen() {
  const { data: me } = useUser();
  const [accent, dangerSoftFg] = useCSSVariable([
    '--color-accent',
    '--color-danger-soft-foreground',
  ]) as string[];
  const theme = useThemeStore((s) => s.theme);
  const { label, icon } = THEME_OPTIONS[theme];
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const logout = useLogout();

  return (
    <Screen>
      <ScrollView
        contentContainerClassName='p-4 gap-6'
        showsVerticalScrollIndicator={false}
        refreshControl={
          <StyledRefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[accent]}
            tintColorClassName='accent-accent'
            progressBackgroundColorClassName='accent-surface'
          />
        }
      >
        <ProfileHeader
          name={me?.full_name ?? ''}
          role={getRoleLabel(me?.role ?? '')}
          avatarUrl={me?.avatar ?? ''}
        />

        <SettingsSection
          title='Account'
          items={[
            {
              icon: EnvelopeSimpleIcon,
              label: 'Email',
              value: obscureEmail(me?.email ?? ''),
              onPress: () => router.push('/(app)/settings/change-email'),
            },
            {
              icon: PhoneIcon,
              label: 'Contact Number',
              value: obscurePhone(me?.phone_number ?? ''),
              onPress: () => router.push('/(app)/settings/change-contact'),
            },
            {
              icon: MapPinIcon,
              label: 'Address',
              value: obscureAddress(me?.city_municipality ?? ''),
              onPress: () => router.push('/(app)/settings/edit-address'),
            },
            {
              icon: LockIcon,
              label: 'Change Password',
              onPress: () => router.push('/(app)/settings/change-password'),
            },
          ]}
        />

        <SettingsSection
          title='Personalization'
          items={[
            {
              icon: icon,
              label: 'Theme',
              value: label,
              onPress: () => {
                router.push('/(app)/settings/theme');
              },
            },
          ]}
        />

        <Button
          variant='danger-soft'
          className='rounded-2xl'
          onPress={() => logout.mutate({})}
          isDisabled={logout.isPending}
        >
          {logout.isPending ? (
            <Spinner size='md' color={dangerSoftFg} />
          ) : (
            <>
              <SignOutIcon size={20} weight='bold' color={dangerSoftFg} />
              <Button.Label>Sign out</Button.Label>
            </>
          )}
        </Button>
      </ScrollView>
    </Screen>
  );
}
