import { Button } from 'heroui-native';
import { View } from 'react-native';
import { Proportion, PROPORTIONS } from '../api/feedstock-schema';

interface Props {
  value: Proportion | null;
  onChange: (v: Proportion) => void;
  isDisabled?: boolean;
}

export function ProportionSelector({ value, onChange, isDisabled }: Props) {
  return (
    <View className='-m-1.5 flex-row flex-wrap'>
      {PROPORTIONS.map((option) => {
        const selected = value === option;
        return (
          <View key={option} className='w-1/2 p-1.5'>
            <Button
              variant={selected ? 'primary' : 'secondary'}
              onPress={() => onChange(option)}
              isDisabled={isDisabled}
              className='rounded-2xl'
            >
              <Button.Label
                className={selected ? 'text-accent-foreground' : 'text-muted'}
              >
                {option}
              </Button.Label>
            </Button>
          </View>
        );
      })}
    </View>
  );
}
