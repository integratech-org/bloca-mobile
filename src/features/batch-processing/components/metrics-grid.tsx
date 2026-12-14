import { View } from 'react-native';
import { METRICS } from '../constants';
import { MetricCard } from './metric-card';

interface Props {
  data: Record<(typeof METRICS)[number]['id'], number | string>;
}

export function MetricsGrid({ data }: Props) {
  return (
    <View className='flex-row flex-wrap gap-2'>
      {METRICS.map(({ id, label, unit, icon }) => (
        <View key={id} className='grow basis-[48%]'>
          <MetricCard label={label} unit={unit} icon={icon} value={data[id]} />
        </View>
      ))}
    </View>
  );
}
