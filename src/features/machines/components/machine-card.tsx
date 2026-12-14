import { Logo } from '@/components/logo';
import { Button, Checkbox, Typography } from 'heroui-native';
import { View } from 'react-native';
import { useCSSVariable } from 'uniwind';
import { StatusBadge } from './status-badge';
import { MachineSelectOut } from '@/client';

interface Props {
  machine: MachineSelectOut;
  selected: boolean;
  onPress: (id: string) => void;
}

export function MachineCard({ machine, selected, onPress }: Props) {
  const [accent, muted] = useCSSVariable(['--accent', '--muted']) as string[];

  const isSelectable =
    machine.status === 'available' || machine.status === 'offline';

  return (
    <Button
      variant='outline'
      onPress={() => onPress(machine.id!)}
      className={`h-auto flex-row items-center justify-start gap-3 rounded-2xl px-4 py-3 ${
        selected ? 'border-accent bg-accent/10' : 'border-border bg-background'
      }`}
      isDisabled={!isSelectable}
    >
      <Logo
        width={48}
        height={48}
        color={selected || machine?.status === 'available' ? accent : muted}
      />

      {/* text */}
      <View className='flex-1'>
        <Typography.Heading type='h6'>{machine.name}</Typography.Heading>
        <Typography.Paragraph type='body-xs'>
          {machine.site}
        </Typography.Paragraph>
        <StatusBadge status={machine.status} />
      </View>

      <View pointerEvents='none'>
        <Checkbox
          isSelected={selected}
          onSelectedChange={() => onPress(machine.id!)}
          className='size-7 rounded-full'
        />
      </View>
    </Button>
  );
}
