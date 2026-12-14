import { type Icon } from 'phosphor-react-native';
export type BatchStatus = 'pass' | 'suggestion' | 'fail';

export interface BatchLog {
  id: string;
  batchId: string;
  timestamp: string;
  weight: number;
  operator: string;
  status: BatchStatus;
}

export interface MetricConfig {
  id: string;
  label: string;
  unit: string;
  icon: Icon;
}
