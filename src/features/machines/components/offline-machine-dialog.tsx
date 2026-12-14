import { Button, Dialog } from 'heroui-native';
import { useOfflineMachineDialogStore } from '../stores/offline-machine-dialog-store';
import { useCSSVariable } from 'uniwind';
import { Text, View } from 'react-native';
import { WarningIcon } from 'phosphor-react-native/src/icons/Warning';

interface Props {
  onConfirm: (id: string) => void;
}

export function OfflineMachineDialog({ onConfirm }: Props) {
  const [warning] = useCSSVariable(['--color-warning']) as string[];

  const machine = useOfflineMachineDialogStore((s) => s.machine);
  const isOpen = useOfflineMachineDialogStore((s) => s.isOpen);
  const close = useOfflineMachineDialogStore((s) => s.close);

  const handleConfirm = () => {
    if (machine) onConfirm(machine.id!);
    close();
  };

  return (
    <Dialog isOpen={isOpen} onOpenChange={(v) => !v && close()}>
      <Dialog.Portal>
        <Dialog.Overlay />
        <Dialog.Content className='gap-6 rounded-2xl'>
          {/* alert icon */}
          <View className='w-full items-center justify-center gap-3'>
            <View className='bg-warning/10 size-16 items-center justify-center rounded-full'>
              <WarningIcon size={32} color={warning} weight='bold' />
            </View>

            <View className='items-center gap-2'>
              <Dialog.Title className='text-center text-xl font-bold'>
                Machine is offline
              </Dialog.Title>

              <Dialog.Description className='text-muted text-center'>
                <Text className='text-foreground font-semibold'>
                  {machine?.name}
                </Text>{' '}
                hasn&apos;t reported in recently, so commands may not go
                through. Select it anyway?
              </Dialog.Description>
            </View>
          </View>

          <View className='w-full flex-row gap-3'>
            <Button
              variant='secondary'
              size='sm'
              className='flex-1 rounded-2xl'
              onPress={close}
            >
              <Button.Label>Cancel</Button.Label>
            </Button>
            <Button
              size='sm'
              className='flex-1 rounded-2xl'
              onPress={handleConfirm}
            >
              <Button.Label>Select anyway</Button.Label>
            </Button>
          </View>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog>
  );
}
