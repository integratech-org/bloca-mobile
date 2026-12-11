import { tv, Typography } from 'heroui-native';
import { MachineStatus } from '../types';
import { View } from 'react-native';
import { STATUS_CONFIG } from '../constants';

const badge = tv({
  slots: {
    root: 'rounded-full px-2 py-1 self-start',
    text: 'text-xs font-medium',
  },
  variants: {
    status: {
      available: { root: 'bg-success/15', text: 'text-success' },
      occupied: { root: 'bg-muted/15', text: 'text-muted' },
      offline: { root: 'bg-muted/15', text: 'text-muted' },
    },
  },
});

export function StatusBadge({ status }: { status: MachineStatus }) {
  const { label } = STATUS_CONFIG[status];
  const { root, text } = badge({ status });

  return (
    <View className={root()}>
      <Typography.Paragraph className={text()}>{label}</Typography.Paragraph>
    </View>
  );
}
