import { Surface, Typography } from 'heroui-native';
import { type Icon } from 'phosphor-react-native';
import { View } from 'react-native';
import { useCSSVariable } from 'uniwind';

interface Props {
  label: string;
  unit?: string;
  icon: Icon;
  value: string | number;
}

export function MetricCard({ label, unit, icon: Icon, value }: Props) {
  const [muted] = useCSSVariable(['--color-muted']) as string[];

  return (
    <Surface className='gap-2 rounded-2xl'>
      <View className='flex-row items-center gap-1.5'>
        <Icon size={16} color={muted} />
        <Typography.Paragraph
          type='body-xs'
          className='text-muted flex-1 font-medium uppercase'
          numberOfLines={1}
        >
          {label}
        </Typography.Paragraph>
      </View>

      <Typography.Paragraph className='text-xl font-semibold'>
        {value}
        {unit ? ` ${unit}` : ''}
      </Typography.Paragraph>
    </Surface>
  );
}
