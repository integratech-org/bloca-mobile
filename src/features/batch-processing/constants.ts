import { LightningIcon } from 'phosphor-react-native/src/icons/Lightning';
import { MetricConfig } from '../history/types';
import { ArrowLineDownIcon } from 'phosphor-react-native/src/icons/ArrowLineDown';
import { SnowflakeIcon } from 'phosphor-react-native/src/icons/Snowflake';
import { FireIcon } from 'phosphor-react-native/src/icons/Fire';
import { GaugeIcon } from 'phosphor-react-native/src/icons/Gauge';
import { ThermometerIcon } from 'phosphor-react-native/src/icons/Thermometer';

export const materials = [
  {
    id: 'bubble-wrap',
    label: 'Bubble Wrap',
    image: require('@/features/batch-processing/assets/materials/bubble-wrap.webp'),
  },
  {
    id: 'plastic-packaging',
    label: 'Plastic Packaging',
    image: require('@/features/batch-processing/assets/materials/plastic-packaging.webp'),
  },
  {
    id: 'grocery-bag',
    label: 'Grocery Bag',
    image: require('@/features/batch-processing/assets/materials/grocery-bag.webp'),
  },
];

export const steps = [
  {
    title: 'Verify Material',
    description:
      'Ensure only LDPE (Resin Code #4) is used. Remove any dirt, metal, or non-LDPE plastics from the batch.',
  },
  {
    title: 'Weigh & Load',
    description:
      'Measure the LDPE weight accurately. Open the hopper door and distribute the plastic evenly across the heating chamber.',
  },
  {
    title: 'Add Aggregate',
    description:
      'Introduce the required sand aggregate percentage based on the intended brick structural requirements.',
  },
  {
    title: 'Secure & Start',
    description:
      'Close and securely lock the hopper door. Proceed to the next screen to log weights and initiate heating.',
  },
];

export const METRICS = [
  { id: 'temp_c', label: 'Temperature', unit: '°C', icon: ThermometerIcon },
  { id: 'pressure_psi', label: 'Pressure', unit: 'psi', icon: GaugeIcon },
  {
    id: 'heating',
    label: 'Heating Duration',
    unit: '',
    icon: FireIcon,
  },
  {
    id: 'cooling',
    label: 'Cooling Time',
    unit: '',
    icon: SnowflakeIcon,
  },
  {
    id: 'height_cm',
    label: 'Compressed Height',
    unit: 'cm',
    icon: ArrowLineDownIcon,
  },
  { id: 'power_kw', label: 'Power Draw', unit: 'kW', icon: LightningIcon },
] as const satisfies readonly MetricConfig[];
