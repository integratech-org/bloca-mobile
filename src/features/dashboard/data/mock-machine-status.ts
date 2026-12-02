import type { MachineStatus } from '../types';

export const mockMachineStatus: MachineStatus = {
  machineId: 'B-45',
  phase: 'validating',
  progress: 0.65,
};

// to change the machine status card change the phase into
// - shredding
// - heating
// - compacting
// - cooling
// - validating
