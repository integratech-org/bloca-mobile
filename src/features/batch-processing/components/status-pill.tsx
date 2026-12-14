import { Typography, tv } from 'heroui-native';
import { View } from 'react-native';
import type { VariantProps } from 'tailwind-variants';
import type { ProcessPhase } from '../types';

const statusPill = tv({
  slots: {
    container: 'items-center justify-center rounded-full px-4 py-2',
    text: 'text-xs',
  },
  variants: {
    phase: {
      shredding: {
        container: 'bg-warning/10',
        text: 'text-warning',
      },
      heating: {
        container: 'bg-danger/10',
        text: 'text-danger',
      },
      compacting: {
        container: 'bg-accent/10',
        text: 'text-accent',
      },
      cooling: {
        container: 'bg-info/10',
        text: 'text-info',
      },
      validating: {
        container: 'bg-success/10',
        text: 'text-success',
      },
    },
  },
  defaultVariants: {
    phase: 'shredding',
  },
});

type StatusPillVariants = VariantProps<typeof statusPill>;

interface Props extends StatusPillVariants {
  message: string;
  phase: ProcessPhase;
}

export function StatusPill({ message, phase }: Props) {
  const slots = statusPill({ phase });

  return (
    <View className={slots.container()}>
      <Typography.Paragraph type='body-xs' className={slots.text()}>
        {message}
      </Typography.Paragraph>
    </View>
  );
}
