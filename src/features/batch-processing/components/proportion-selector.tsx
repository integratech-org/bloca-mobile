import { Button } from 'heroui-native';
import { View } from 'react-native';
import { Proportion, PROPORTIONS } from '../api/feedstock-schema';

interface Props {
  value: Proportion | null;
  onChange: (v: Proportion) => void;
  isDisabled?: boolean;
}

export function ProportionSelector({ value, onChange, isDisabled }: Props) {
  // Split proportions into rows of 2
  const rows: Proportion[][] = [];
  for (let i = 0; i < PROPORTIONS.length; i += 2) {
    rows.push(PROPORTIONS.slice(i, i + 2));
  }

  return (
    <View className='gap-3'>
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} className='flex-row gap-3'>
          {row.map((option) => {
            const selected = value === option;
            return (
              <Button
                key={option}
                variant={selected ? 'primary' : 'secondary'}
                onPress={() => onChange(option)}
                isDisabled={isDisabled}
                className='flex-1 rounded-2xl'
              >
                <Button.Label
                  className={selected ? 'text-accent-foreground' : 'text-muted'}
                >
                  {option}
                </Button.Label>
              </Button>
            );
          })}
        </View>
      ))}
    </View>
  );
}
