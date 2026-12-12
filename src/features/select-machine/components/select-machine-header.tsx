import { useLogout } from '@/lib/auth';
import { useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { Button, Spinner, Typography } from 'heroui-native';
import { SignOutIcon } from 'phosphor-react-native/src/icons/SignOut';
import { View } from 'react-native';
import { useCSSVariable } from 'uniwind';

export function SelectMachineHeader() {
  const [fg] = useCSSVariable(['--color-foreground']) as string[];

  const queryClient = useQueryClient();

  const logout = useLogout({
    onSuccess: () => {
      queryClient.clear();
      router.replace('/auth/sign-in');
    },
  });

  return (
    <View className='flex-row items-center gap-3'>
      <Button
        isIconOnly
        variant='outline'
        className='rounded-2xl'
        onPress={() => logout.mutate({})}
        isDisabled={logout.isPending}
      >
        {logout.isPending ? (
          <Spinner size='sm' color={fg} />
        ) : (
          <SignOutIcon size='20' color={fg} />
        )}
      </Button>

      <View className='flex-1'>
        <Typography.Paragraph type='body-xs'>Welcome Back</Typography.Paragraph>
        <Typography.Paragraph type='body' className='font-bold'>
          John Doe
        </Typography.Paragraph>
      </View>
    </View>
  );
}
