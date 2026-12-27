import { Screen } from '@/components/screen';
import { useClaimMachine } from '@/features/machines/api/claim-machine';
import { useCurrentSession } from '@/features/machines/api/get-current-session';
import { useGetMachinesSelectable } from '@/features/machines/api/get-selectable-machines';
import { MachineList } from '@/features/machines/components/machine-list';
import { OfflineMachineDialog } from '@/features/machines/components/offline-machine-dialog';
import { SelectMachineHeader } from '@/features/machines/components/select-machine-header';
import { useOfflineMachineDialogStore } from '@/features/machines/stores/offline-machine-dialog-store';
import { useUser } from '@/lib/auth';
import { router } from 'expo-router';
import { Button, Spinner, Typography } from 'heroui-native';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useCSSVariable } from 'uniwind';

export default function SelectMachineScreen() {
  const [accentFg] = useCSSVariable(['--color-accent-foreground']) as string[];
  const { data: machines = [] } = useGetMachinesSelectable();
  const { data: session } = useCurrentSession();
  const { data: me } = useUser();

  const [selectedMachineId, setSelectedMachineId] = useState<string | null>(
    null,
  );

  const currentId = selectedMachineId ?? session?.machine_id ?? null;
  const selected = machines.find((m) => m.id === currentId);

  const claimMachineMutation = useClaimMachine();

  useEffect(() => {
    if (claimMachineMutation.isSuccess && session) {
      router.replace('/(app)/(tabs)/(dashboard)');
    }
  }, [claimMachineMutation.isSuccess, session]);

  const openMachineOfflineDialog = useOfflineMachineDialogStore((s) => s.open);

  const handleClaimMachine = () => {
    if (!currentId) return;
    if (currentId === session?.machine_id) {
      router.replace('/(app)/(tabs)/(dashboard)');
      return;
    }
    if (selected?.status === 'offline') {
      openMachineOfflineDialog(selected);
      return;
    }
    claimMachineMutation.mutate({ machine_id: currentId });
  };

  return (
    <Screen edges={['top', 'left', 'right', 'bottom']}>
      <View className='flex-1 gap-6 p-4'>
        <SelectMachineHeader name={me?.full_name ?? ''} />

        <View>
          <Typography.Heading type='h6'>Select a machine</Typography.Heading>
          <Typography.Paragraph type='body-xs'>
            Choose the machine you&apos;ll operate this shift.
          </Typography.Paragraph>
        </View>

        <View className='flex-1'>
          <MachineList
            machines={machines}
            selectedId={currentId}
            onSelect={setSelectedMachineId}
          />
        </View>

        <Button
          className='rounded-2xl'
          onPress={handleClaimMachine}
          isDisabled={
            !currentId ||
            claimMachineMutation.isPending ||
            claimMachineMutation.isSuccess
          }
        >
          {claimMachineMutation.isPending ? (
            <Spinner size='md' color={accentFg} />
          ) : (
            <Button.Label>
              {selected ? `Continue with ${selected.name}` : 'Select a machine'}
            </Button.Label>
          )}
        </Button>
      </View>

      <OfflineMachineDialog
        onConfirm={(id) => claimMachineMutation.mutate({ machine_id: id })}
      />
    </Screen>
  );
}
