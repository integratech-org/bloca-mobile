export type ConnectionStatus = 'connected' | 'disconnected' | 'connecting';

export type ToastVariant = 'success' | 'warning' | 'danger';

export interface DeviceConnection {
  machineId: string;
  status: ConnectionStatus;
}
