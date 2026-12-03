export type MachineStatus = 'available' | 'offline' | 'occupied';

export interface Machine {
  id: string;
  name: string;
  location: string;
  status: MachineStatus;
}
