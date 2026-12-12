import { FlatList } from 'react-native';
import { mockMachines } from '../data/mock-machines';
import { MachineCard } from './machine-card';

interface Props {
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function MachineList({ selectedId, onSelect }: Props) {
  return (
    <FlatList
      data={mockMachines}
      keyExtractor={(m) => m.id}
      renderItem={({ item }) => (
        <MachineCard
          machine={item}
          selected={item.id === selectedId}
          onPress={onSelect}
        />
      )}
      contentContainerClassName='gap-3'
      showsVerticalScrollIndicator={false}
    />
  );
}
