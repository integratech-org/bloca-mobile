import { Surface, Typography } from 'heroui-native';
import { View } from 'react-native';
import { useCSSVariable } from 'uniwind';
import { PlugsConnectedIcon, PlugsIcon } from 'phosphor-react-native';

export type ConnectionStatus = 'connected' | 'disconnected' | 'unknown';

const STATUS = {
  connected: {
    label: 'Connected',
    Icon: PlugsConnectedIcon,
    badge: 'bg-success/15',
    text: 'text-success',
  },
  disconnected: {
    label: 'Disconnected',
    Icon: PlugsIcon,
    badge: 'bg-warning/15',
    text: 'text-warning',
  },
  unknown: {
    label: 'Unknown',
    Icon: PlugsIcon,
    badge: 'bg-danger/15',
    text: 'text-danger',
  },
} as const;

type Props = {
  status?: ConnectionStatus;
  machineId?: string;
};

export function DeviceConnectionCard({
  status = 'connected',
  machineId = 'BLOCA-machine01',
}: Props) {
  const [iconColor] = useCSSVariable(['--color-foreground']) as string[];
  const { label, Icon, badge, text } = STATUS[status];

  return (
    <Surface className='w-full flex-row items-center gap-3 rounded-2xl px-4 py-3'>
      <Icon size={24} color={iconColor} weight='bold' />

      <Typography.Paragraph type='body-sm' className='flex-1' numberOfLines={1}>
        {machineId}
      </Typography.Paragraph>

      <View className={`rounded-full px-2.5 py-0.5 ${badge}`}>
        <Typography.Paragraph type='body-xs' className={text}>
          {label}
        </Typography.Paragraph>
      </View>
    </Surface>
  );
}
