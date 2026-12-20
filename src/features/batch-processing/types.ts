export type ProcessPhase =
  'shredding' | 'heating' | 'compacting' | 'cooling' | 'validating';

export interface PhaseProgress {
  phase: ProcessPhase;
  progress: number;
  currentValue?: string;
  statusMessage: string;
}
