import { Toast, useToast } from 'heroui-native';
import { View } from 'react-native';
import { useCSSVariable } from 'uniwind';
import { CircleNotchIcon } from 'phosphor-react-native/src/icons/CircleNotch';
import { PlugsIcon } from 'phosphor-react-native/src/icons/Plugs';
import { PlugsConnectedIcon } from 'phosphor-react-native/src/icons/PlugsConnected';
import type { Icon } from 'phosphor-react-native';
import type { ConnectionStatus, ToastVariant } from '../types';

const STATUS_CONFIG: Record<
  ConnectionStatus,
  {
    label: string;
    variant: ToastVariant;
    icon: Icon;
  }
> = {
  connected: {
    label: 'Connected',
    variant: 'success',
    icon: PlugsConnectedIcon,
  },
  connecting: {
    label: 'Connecting',
    variant: 'warning',
    icon: CircleNotchIcon,
  },
  disconnected: {
    label: 'Disconnected',
    variant: 'danger',
    icon: PlugsIcon,
  },
};

export function useDeviceConnectionToast() {
  const { toast } = useToast();
  const [success, warning, danger] = useCSSVariable([
    '--color-success',
    '--color-warning',
    '--color-danger',
  ]) as string[];

  return (status: ConnectionStatus, machineId: string) => {
    const { label, variant, icon: Icon } = STATUS_CONFIG[status];
    const colorMap = { success, warning, danger };
    const color = colorMap[variant];

    toast.show({
      component: (props) => (
        <Toast
          {...props}
          variant={variant}
          className='flex-row items-center gap-3'
        >
          <Icon size={28} color={color} weight='bold' />

          <View className='flex-1'>
            <Toast.Title>{label}</Toast.Title>
            <Toast.Description>{machineId}</Toast.Description>
          </View>
        </Toast>
      ),
    });
  };
}
