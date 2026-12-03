import { Toast, useToast } from 'heroui-native';
import { View } from 'react-native';
import { useCSSVariable } from 'uniwind';
import { CircleNotchIcon } from 'phosphor-react-native/src/icons/CircleNotch';
import { PlugsIcon } from 'phosphor-react-native/src/icons/Plugs';
import { PlugsConnectedIcon } from 'phosphor-react-native/src/icons/PlugsConnected';

export type ConnectionStatus = 'connected' | 'connecting' | 'disconnected';

const STATUS = {
  connected: {
    label: 'Connected',
    variant: 'success',
    Icon: PlugsConnectedIcon,
  },
  connecting: {
    label: 'Connecting',
    variant: 'warning',
    Icon: CircleNotchIcon,
  },
  disconnected: { label: 'Disconnected', variant: 'danger', Icon: PlugsIcon },
} as const;

export function useDeviceConnectionToast() {
  const { toast } = useToast();
  const [success, warning, danger] = useCSSVariable([
    '--color-success',
    '--color-warning',
    '--color-danger',
  ]) as string[];

  return (status: ConnectionStatus, machineId: string) => {
    const { label, variant, Icon } = STATUS[status];
    const color = { success, warning, danger }[variant];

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
