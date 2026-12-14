import { Surface, Typography } from 'heroui-native';
import { View } from 'react-native';
import { useCSSVariable } from 'uniwind';
import { RadialGauge } from './radial-gauge';
import { StatusPill } from './status-pill';
import type { PhaseProgress, ProcessPhase } from '../types';

const PHASE_CONFIG: Record<
  ProcessPhase,
  {
    colorVar: string;
    label: string;
  }
> = {
  shredding: {
    colorVar: '--color-warning',
    label: 'SHREDDING PHASE',
  },
  heating: {
    colorVar: '--color-danger',
    label: 'HEATING PHASE',
  },
  compacting: {
    colorVar: '--color-accent',
    label: 'COMPACTING PHASE',
  },
  cooling: {
    colorVar: '--color-info',
    label: 'COOLING PHASE',
  },
  validating: {
    colorVar: '--color-success',
    label: 'VALIDATING PHASE',
  },
};

interface Props {
  phaseProgress: PhaseProgress;
}

export function PhaseCard({ phaseProgress }: Props) {
  const { phase, progress, currentValue, statusMessage } = phaseProgress;
  const config = PHASE_CONFIG[phase];

  const progressColor = useCSSVariable(config.colorVar) as string;
  const displayValue = currentValue || `${Math.round(progress * 100)}%`;

  return (
    <Surface className='rounded-2xl'>
      <View className='gap-3 p-4'>
        <View className='items-center justify-center'>
          <RadialGauge
            progress={progress}
            size={200}
            strokeWidth={20}
            progressColor={progressColor}
          >
            <Typography.Heading type='h1' className='font-medium'>
              {displayValue}
            </Typography.Heading>
            <Typography.Paragraph
              type='body-xs'
              className='text-muted tracking-wide'
            >
              {config.label}
            </Typography.Paragraph>
          </RadialGauge>
        </View>

        <StatusPill message={statusMessage} phase={phase} />
      </View>
    </Surface>
  );
}
