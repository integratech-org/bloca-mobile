import { Screen } from '@/components/screen';
import { MachineCard } from '@/features/machine-selection/components/machine-card';
import { mockMachines } from '@/features/machine-selection/data/mock-machines';
import type { Machine } from '@/features/machine-selection/types';
import { router } from 'expo-router';
import { Button, Typography } from 'heroui-native';
import { SignOutIcon } from 'phosphor-react-native/src/icons/SignOut';
import { useState } from 'react';
import { FlatList, View } from 'react-native';
import { useCSSVariable } from 'uniwind';

export default function MachineSelectionScreen() {
  const [selectedMachine, setSelectedMachine] = useState<Machine | null>(null);
  const [accent] = useCSSVariable(['--color-accent']) as string[];

  const handleContinue = () => {
    if (selectedMachine) {
      // For now, just navigate to main app
      // Later: save selected machine to store/context
      router.replace('/(app)/(tabs)/(dashboard)');
    }
  };

  return (
    <Screen edges={['top', 'left', 'right', 'bottom']}>
      <View className='flex-1 p-4'>
        {/* Header */}
        <View className='mb-6 flex-row items-center justify-between'>
          <View>
            <Typography.Paragraph type='body-sm' className='text-muted'>
              Welcome Back
            </Typography.Paragraph>
            <Typography.Heading type='h4' className='font-bold'>
              OPERATOR.NAME
            </Typography.Heading>
          </View>

          <Button variant='ghost' className='h-10 w-10 rounded-full'>
            <SignOutIcon size={24} color={accent} weight='regular' />
          </Button>
        </View>

        {/* Title & Description */}
        <View className='mb-4 gap-2'>
          <Typography.Heading type='h3' className='font-semibold'>
            Select a machine
          </Typography.Heading>
          <Typography.Paragraph type='body-sm' className='text-muted'>
            Choose the machine you will operate this shift.
          </Typography.Paragraph>
        </View>

        {/* Machine List */}
        <FlatList
          data={mockMachines}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <MachineCard
              machine={item}
              isSelected={selectedMachine?.id === item.id}
              onSelect={setSelectedMachine}
            />
          )}
          contentContainerClassName='gap-3'
          showsVerticalScrollIndicator={false}
        />

        {/* Continue Button */}
        <View className='mt-4'>
          <Button
            isDisabled={!selectedMachine}
            onPress={handleContinue}
            className='rounded-2xl'
          >
            <Button.Label>
              {selectedMachine
                ? `Continue with ${selectedMachine.name}`
                : 'Select a machine to continue'}
            </Button.Label>
          </Button>
        </View>
      </View>
    </Screen>
  );
}
