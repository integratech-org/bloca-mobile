import { MachineStatus } from './types';

export const STATUS_CONFIG: Record<MachineStatus, { label: string }> = {
  available: {
    label: 'Available',
  },
  occupied: {
    label: 'Occupied',
  },
  offline: {
    label: 'Offline',
  },
};
