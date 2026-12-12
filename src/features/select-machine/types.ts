export type MachineStatus = 'available' | 'occupied' | 'offline';

export interface Machine {
  id: string;
  name: string;
  site: string;
  status: MachineStatus;
}
