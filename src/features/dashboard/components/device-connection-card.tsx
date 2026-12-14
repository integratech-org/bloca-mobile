import { Surface, tv, Typography } from 'heroui-native';
import { View } from 'react-native';
import { useCSSVariable } from 'uniwind';
import { PlugsConnectedIcon } from 'phosphor-react-native/src/icons/PlugsConnected';
import { PlugsIcon } from 'phosphor-react-native/src/icons/Plugs';
import { CircleNotchIcon } from 'phosphor-react-native/src/icons/CircleNotch';
import type { Icon } from 'phosphor-react-native';
import type { VariantProps } from 'tailwind-variants';
import type { ConnectionStatus } from '../types';

const deviceConnectionCard = tv({
  slots: {
    badge: 'rounded-full px-2.5 py-0.5',
    text: 'text-xs',
  },
  variants: {
    status: {
      connected: {
        badge: 'bg-success/15',
        text: 'text-success',
      },
      disconnected: {
        badge: 'bg-warning/15',
        text: 'text-warning',
      },
      connecting: {
        badge: 'bg-info/15',
        text: 'text-info',
      },
    },
  },
  defaultVariants: {
    status: 'connected',
  },
});

type DeviceConnectionCardVariants = VariantProps<typeof deviceConnectionCard>;

const STATUS_CONFIG: Record<
  ConnectionStatus,
  {
    icon: Icon;
    label: string;
  }
> = {
  connected: {
    icon: PlugsConnectedIcon,
    label: 'Connected',
  },
  disconnected: {
    icon: PlugsIcon,
    label: 'Disconnected',
  },
  connecting: {
    icon: CircleNotchIcon,
    label: 'Connecting',
  },
};

interface Props extends DeviceConnectionCardVariants {
  status?: ConnectionStatus;
  machineId?: string;
}

export function DeviceConnectionCard({
  status = 'connected',
  machineId = 'BLOCA-machine01',
}: Props) {
  const slots = deviceConnectionCard({ status });
  const config = STATUS_CONFIG[status];
  const StatusIcon = config.icon;

  const iconColor = useCSSVariable('--color-foreground') as string;

  return (
    <Surface className='w-full flex-row items-center gap-3 rounded-2xl px-4 py-3'>
      <StatusIcon size={24} color={iconColor} weight='bold' />

      <Typography.Paragraph type='body-sm' className='flex-1' numberOfLines={1}>
        {machineId}
      </Typography.Paragraph>

      <View className={slots.badge()}>
        <Typography.Paragraph type='body-xs' className={slots.text()}>
          {config.label}
        </Typography.Paragraph>
      </View>
    </Surface>
  );
}
