import { Select } from 'heroui-native';
import { Proportion, PROPORTIONS } from '../api/feedstock-schema';

interface Props {
  value: Proportion | null;
  onChange: (v: Proportion) => void;
  isDisabled?: boolean;
}

export function ProportionSelect({ value, onChange, isDisabled }: Props) {
  const selectedValue = value ? { value, label: value } : undefined;

  return (
    <Select
      value={selectedValue}
      onValueChange={(option) => {
        if (option?.value) {
          onChange(option.value as Proportion);
        }
      }}
      isDisabled={isDisabled}
      presentation='bottom-sheet'
    >
      <Select.Trigger className='rounded-2xl'>
        <Select.Value placeholder='Select proportion' />
        <Select.TriggerIndicator />
      </Select.Trigger>

      <Select.Portal>
        <Select.Content presentation='bottom-sheet'>
          {PROPORTIONS.map((option) => (
            <Select.Item key={option} value={option} label={option}>
              <Select.ItemLabel />
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Portal>
    </Select>
  );
}
