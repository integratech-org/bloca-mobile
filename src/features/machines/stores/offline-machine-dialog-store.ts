import { MachineSelectOut } from '@/client';
import { create } from 'zustand';

interface OfflineMachineDialogState {
  isOpen: boolean;
  machine: MachineSelectOut | null;
  open: (machine: MachineSelectOut) => void;
  close: () => void;
}

export const useOfflineMachineDialogStore = create<OfflineMachineDialogState>()(
  (set) => ({
    isOpen: false,
    machine: null,
    open: (machine: MachineSelectOut) => set({ isOpen: true, machine }),
    close: () => set({ isOpen: false, machine: null }),
  }),
);
