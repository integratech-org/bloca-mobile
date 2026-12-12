import { Screen } from '@/components/screen';
import { MachineList } from '@/features/select-machine/components/machine-list';
import { SelectMachineHeader } from '@/features/select-machine/components/select-machine-header';
import { mockMachines } from '@/features/select-machine/data/mock-machines';
import { router } from 'expo-router';
import { Button, Typography } from 'heroui-native';
import { useState } from 'react';
import { View } from 'react-native';

export default function SelectMachineScreen() {
  const [selectedMachineId, setSelectedMachineId] = useState<string | null>(
    null,
  );

  const selected = mockMachines?.find((m) => m.id === selectedMachineId);

  return (
    <Screen edges={['top', 'left', 'right', 'bottom']}>
      <View className='flex-1 gap-6 p-4'>
        <SelectMachineHeader />

        <View>
          <Typography.Heading type='h6'>Select a machine</Typography.Heading>
          <Typography.Paragraph type='body-xs'>
            Choose the machine you&apos;ll operate this shift.
          </Typography.Paragraph>
        </View>

        <View className='flex-1'>
          <MachineList
            selectedId={selectedMachineId}
            onSelect={setSelectedMachineId}
          />
        </View>

        <Button
          className='rounded-2xl'
          onPress={() => router.push('/(app)/(tabs)/(dashboard)')}
        >
          <Button.Label>
            {selected ? `Continue with ${selected.name}` : 'Select a machine'}
          </Button.Label>
        </Button>
      </View>
    </Screen>
  );
}
