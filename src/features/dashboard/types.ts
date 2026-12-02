export type ProcessPhase =
  'shredding' | 'heating' | 'compacting' | 'cooling' | 'validating';

export interface MachineStatus {
  machineId: string;
  phase: ProcessPhase;
  progress: number; // 0-1 (0% to 100%)
}
