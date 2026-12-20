import { Section } from '@/components/section';
import { MetricsGrid } from './metrics-grid';
import { METRICS } from '../constants';

interface Props {
  data: Record<(typeof METRICS)[number]['id'], number | string>;
}

export function LiveReadingsSection({ data }: Props) {
  return (
    <Section title='Live Readings'>
      <MetricsGrid data={data} />
    </Section>
  );
}
