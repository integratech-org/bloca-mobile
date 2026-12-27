import { useLogout } from '@/lib/auth';
import { Button, Spinner, Typography } from 'heroui-native';
import { SignOutIcon } from 'phosphor-react-native/src/icons/SignOut';
import { View } from 'react-native';
import { useCSSVariable } from 'uniwind';

interface Props {
  name: string;
}

export function SelectMachineHeader({ name }: Props) {
  const [fg] = useCSSVariable(['--color-foreground']) as string[];

  const logout = useLogout();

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
          {name}
        </Typography.Paragraph>
      </View>
    </View>
  );
}
