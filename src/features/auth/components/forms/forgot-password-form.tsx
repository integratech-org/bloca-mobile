import {
  InputGroup,
  Label,
  TextField,
  Typography,
  FieldError,
} from 'heroui-native';
import { EnvelopeSimpleIcon } from 'phosphor-react-native/src/icons/EnvelopeSimple';
import { useCSSVariable } from 'uniwind';
import { Controller, useFormContext } from 'react-hook-form';
import { z } from 'zod';
import { forgotPasswordInputSchema } from '@/lib/auth';

export function ForgotPasswordForm() {
  const [fg] = useCSSVariable(['--color-foreground']) as string[];
  const { control } =
    useFormContext<z.infer<typeof forgotPasswordInputSchema>>();

  return (
    <Controller
      control={control}
      name='email'
      render={({ field, fieldState }) => (
        <TextField isInvalid={fieldState.invalid}>
          <Label>
            <Typography.Paragraph type='body-xs'>Email</Typography.Paragraph>
          </Label>
          <InputGroup>
            <InputGroup.Prefix isDecorative>
              <EnvelopeSimpleIcon size={18} color={fg} />
            </InputGroup.Prefix>
            <InputGroup.Input
              onBlur={field.onBlur}
              onChangeText={field.onChange}
              value={field.value}
              placeholder='Enter email'
              className='rounded-2xl'
              keyboardType='email-address'
              autoCapitalize='none'
            />
          </InputGroup>
          {fieldState.invalid && (
            <FieldError>{fieldState.error?.message}</FieldError>
          )}
        </TextField>
      )}
    />
  );
}
