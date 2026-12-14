import { MachineSelectStatus } from '@/client';

export const STATUS_CONFIG: Record<MachineSelectStatus, { label: string }> = {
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
