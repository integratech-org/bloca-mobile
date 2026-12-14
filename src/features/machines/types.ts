export type Phase = 'heating' | 'compression' | 'cooling';

export type Telemetry = {
  seq: number;
  phase: Phase;
  phase_elapsed_s: number;
  temp_c: number;
  power_kw: number;
  pressure_psi: number;
  height_cm: number;
};

export type TelemetryMessage = {
  type: 'telemetry';
  payload: Telemetry;
};

export type MachineStatus = 'idle' | 'running' | 'done' | 'fault' | 'unknown';

export type Heartbeat = {
  status: MachineStatus;
};

export type HeartbeatMessage = {
  type: 'heartbeat';
  payload: Heartbeat;
};

export type MachineEvent = TelemetryMessage | HeartbeatMessage;
