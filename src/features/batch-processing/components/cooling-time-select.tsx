import { Select } from 'heroui-native';
import { CoolingTime, COOLING_TIMES } from '../api/feedstock-schema';

interface Props {
  value: CoolingTime | null;
  onChange: (v: CoolingTime) => void;
  isDisabled?: boolean;
}

export function CoolingTimeSelect({ value, onChange, isDisabled }: Props) {
  const selectedValue = value ? { value, label: value } : undefined;

  return (
    <Select
      value={selectedValue}
      onValueChange={(option) => {
        if (option?.value) {
          onChange(option.value as CoolingTime);
        }
      }}
      isDisabled={isDisabled}
      presentation='bottom-sheet'
    >
      <Select.Trigger className='rounded-2xl'>
        <Select.Value placeholder='Select cooling time' />
        <Select.TriggerIndicator />
      </Select.Trigger>

      <Select.Portal>
        <Select.Content presentation='bottom-sheet'>
          {COOLING_TIMES.map((option) => (
            <Select.Item key={option} value={option} label={option}>
              <Select.ItemLabel />
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Portal>
    </Select>
  );
}
