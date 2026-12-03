import { PressableFeedback, Surface, Typography, tv } from 'heroui-native';
import { CubeIcon } from 'phosphor-react-native/src/icons/Cube';
import { CheckCircleIcon } from 'phosphor-react-native/src/icons/CheckCircle';
import { CircleIcon } from 'phosphor-react-native/src/icons/Circle';
import { View } from 'react-native';
import { useCSSVariable } from 'uniwind';
import type { Machine, MachineStatus } from '../types';
import type { VariantProps } from 'tailwind-variants';

const machineCard = tv({
  slots: {
    container: 'rounded-2xl border-2',
    iconBox: 'h-12 w-12 items-center justify-center rounded-xl',
    statusBadge: 'rounded-full px-3 py-1',
    statusText: 'text-xs font-medium uppercase',
  },
  variants: {
    status: {
      available: {
        statusBadge: 'bg-success/20',
        statusText: 'text-success',
      },
      offline: {
        statusBadge: 'bg-muted/20',
        statusText: 'text-muted',
      },
      occupied: {
        statusBadge: 'bg-warning/20',
        statusText: 'text-warning',
      },
    },
    selected: {
      true: {
        container: 'border-accent',
        iconBox: 'bg-accent',
      },
      false: {
        container: 'border-border',
        iconBox: 'bg-muted/20',
      },
    },
    disabled: {
      true: {
        container: 'opacity-50',
      },
    },
  },
  defaultVariants: {
    status: 'available',
    selected: false,
    disabled: false,
  },
});

type MachineCardVariants = VariantProps<typeof machineCard>;

interface Props extends MachineCardVariants {
  machine: Machine;
  isSelected: boolean;
  onSelect: (machine: Machine) => void;
}

const STATUS_LABELS: Record<MachineStatus, string> = {
  available: 'Available',
  offline: 'Offline',
  occupied: 'Occupied',
};

export function MachineCard({ machine, isSelected, onSelect }: Props) {
  const isDisabled = machine.status !== 'available';
  const slots = machineCard({
    status: machine.status,
    selected: isSelected,
    disabled: isDisabled,
  });

  const [accent, accentFg, muted, foreground] = useCSSVariable([
    '--color-accent',
    '--color-accent-foreground',
    '--color-muted',
    '--color-foreground',
  ]) as string[];

  // Icon color: white/foreground normally, accent-foreground when selected
  const iconColor = isSelected ? accentFg : foreground;

  return (
    <PressableFeedback
      className='overflow-hidden rounded-2xl'
      onPress={() => !isDisabled && onSelect(machine)}
      isDisabled={isDisabled}
    >
      <Surface className={slots.container()}>
        <View className='flex-row items-center justify-between'>
          {/* Left: Icon + Info */}
          <View className='flex-row items-center gap-3'>
            <View className={slots.iconBox()}>
              <CubeIcon size={28} color={iconColor} weight='duotone' />
            </View>

            <View className='gap-1'>
              <Typography.Heading type='h4' className='font-semibold'>
                {machine.name}
              </Typography.Heading>
              <Typography.Paragraph type='body-sm' className='text-muted'>
                {machine.location}
              </Typography.Paragraph>
              <View className={slots.statusBadge()}>
                <Typography.Paragraph
                  type='body-xs'
                  className={slots.statusText()}
                >
                  {STATUS_LABELS[machine.status]}
                </Typography.Paragraph>
              </View>
            </View>
          </View>

          {/* Right: Radio Button */}
          <View>
            {isSelected ? (
              <CheckCircleIcon size={24} color={accent} weight='fill' />
            ) : (
              <CircleIcon
                size={24}
                color={isDisabled ? muted : foreground}
                weight='regular'
              />
            )}
          </View>
        </View>
      </Surface>
      <PressableFeedback.Highlight />
    </PressableFeedback>
  );
}
