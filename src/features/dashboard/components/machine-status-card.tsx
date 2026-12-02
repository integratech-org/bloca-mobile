import { PressableFeedback, Surface, tv, Typography } from 'heroui-native';
import { View } from 'react-native';
import type { Icon } from 'phosphor-react-native';
import { GearIcon } from 'phosphor-react-native/src/icons/Gear';
import { FireIcon } from 'phosphor-react-native/src/icons/Fire';
import { ArrowsInIcon } from 'phosphor-react-native/src/icons/ArrowsIn';
import { WindIcon } from 'phosphor-react-native/src/icons/Wind';
import { SpinnerIcon } from 'phosphor-react-native/src/icons/Spinner';
import { CaretRightIcon } from 'phosphor-react-native/src/icons/CaretRight';
import type { VariantProps } from 'tailwind-variants';
import { useCSSVariable } from 'uniwind';
import { ProgressBar } from './progress-bar';
import type { MachineStatus, ProcessPhase } from '../types';
import { mockMachineStatus } from '../data/mock-machine-status';

const machineStatusCard = tv({
  slots: {
    border: 'rounded-2xl border-2',
    phaseText: '',
    progressFill: '',
  },
  variants: {
    phase: {
      shredding: {
        border: 'border-warning',
        phaseText: 'text-warning',
        progressFill: 'bg-warning',
      },
      heating: {
        border: 'border-danger',
        phaseText: 'text-danger',
        progressFill: 'bg-danger',
      },
      compacting: {
        border: 'border-[#8B4513]',
        phaseText: 'text-[#8B4513]',
        progressFill: 'bg-[#8B4513]',
      },
      cooling: {
        border: 'border-info',
        phaseText: 'text-info',
        progressFill: 'bg-info',
      },
      validating: {
        border: 'border-muted',
        phaseText: 'text-muted',
        progressFill: 'bg-muted',
      },
    },
  },
  defaultVariants: {
    phase: 'heating',
  },
});

type MachineStatusCardVariants = VariantProps<typeof machineStatusCard>;

const PHASE_CONFIG: Record<
  ProcessPhase,
  {
    icon: Icon;
    colorVar: string;
    label: string;
  }
> = {
  shredding: {
    icon: GearIcon,
    colorVar: '--color-warning',
    label: 'SHREDDING',
  },
  heating: {
    icon: FireIcon,
    colorVar: '--color-danger',
    label: 'HEATING',
  },
  compacting: {
    icon: ArrowsInIcon,
    colorVar: '#8B4513',
    label: 'COMPACTING',
  },
  cooling: {
    icon: WindIcon,
    colorVar: '--color-info',
    label: 'COOLING',
  },
  validating: {
    icon: SpinnerIcon,
    colorVar: '--color-muted',
    label: 'VALIDATING',
  },
};

interface Props extends MachineStatusCardVariants {
  status?: MachineStatus;
}

export function MachineStatusCard({ status = mockMachineStatus }: Props) {
  const slots = machineStatusCard({ phase: status.phase });
  const config = PHASE_CONFIG[status.phase];
  const PhaseIcon = config.icon;

  const isCssVar = config.colorVar.startsWith('--');

  const resolvedVar = useCSSVariable(
    isCssVar ? config.colorVar : '--color-muted',
  ) as string;
  const iconColor = isCssVar ? resolvedVar : config.colorVar;

  const caretColor = useCSSVariable('--color-accent') as string;

  return (
    <PressableFeedback className='overflow-hidden rounded-2xl'>
      <Surface className={slots.border()}>
        <View className='gap-2'>
          <View className='flex-row items-center justify-between'>
            <View className='flex-row items-center'>
              <PhaseIcon size={64} color={iconColor} weight='bold' />

              <View>
                <Typography.Paragraph type='body-sm' className='text-muted'>
                  Your machine is
                </Typography.Paragraph>
                <Typography.Heading type='h3' className={slots.phaseText()}>
                  {config.label}
                </Typography.Heading>
              </View>
            </View>

            <View className='items-end'>
              <CaretRightIcon size={18} color={caretColor} weight='bold' />
              <Typography.Paragraph type='body'>
                {status.machineId}
              </Typography.Paragraph>
            </View>
          </View>

          <ProgressBar
            value={status.progress}
            fillClassName={slots.progressFill()}
          />
        </View>
      </Surface>
      <PressableFeedback.Highlight />
    </PressableFeedback>
  );
}
