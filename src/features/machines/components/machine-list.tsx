import { FlatList } from 'react-native';
import { MachineCard } from './machine-card';
import { MachineSelectOut } from '@/client';

interface Props {
  machines: MachineSelectOut[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function MachineList({ machines, selectedId, onSelect }: Props) {
  return (
    <FlatList
      data={machines}
      keyExtractor={(m) => m.id!}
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
