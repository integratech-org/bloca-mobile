import {
  InputGroup,
  Label,
  TextField,
  Typography,
  FieldError,
} from 'heroui-native';
import { LockIcon } from 'phosphor-react-native/src/icons/Lock';
import { EyeIcon } from 'phosphor-react-native/src/icons/Eye';
import { EyeSlashIcon } from 'phosphor-react-native/src/icons/EyeSlash';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useCSSVariable } from 'uniwind';
import { Controller, useFormContext } from 'react-hook-form';
import { z } from 'zod';
import { resetPasswordInputSchema } from '@/lib/auth';

export function ResetPasswordForm() {
  const [fg] = useCSSVariable(['--color-foreground']) as string[];
  const { control } =
    useFormContext<z.infer<typeof resetPasswordInputSchema>>();

  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <View className='flex-1 gap-4'>
      {/* New Password Input */}
      <Controller
        control={control}
        name='password'
        render={({ field, fieldState }) => (
          <TextField isInvalid={fieldState.invalid}>
            <Label>
              <Typography.Paragraph type='body-xs'>
                New password
              </Typography.Paragraph>
            </Label>
            <InputGroup>
              <InputGroup.Prefix isDecorative>
                <LockIcon size={18} color={fg} />
              </InputGroup.Prefix>
              <InputGroup.Input
                onBlur={field.onBlur}
                onChangeText={field.onChange}
                value={field.value}
                placeholder='Enter new password'
                secureTextEntry={!showNewPassword}
                className='rounded-2xl'
              />
              <InputGroup.Suffix>
                <Pressable
                  onPress={() => setShowNewPassword(!showNewPassword)}
                  hitSlop={8}
                >
                  {showNewPassword ? (
                    <EyeIcon size={18} color={fg} />
                  ) : (
                    <EyeSlashIcon size={18} color={fg} />
                  )}
                </Pressable>
              </InputGroup.Suffix>
            </InputGroup>
            {fieldState.invalid && (
              <FieldError>{fieldState.error?.message}</FieldError>
            )}
          </TextField>
        )}
      />

      {/* Confirm Password Input */}
      <Controller
        control={control}
        name='confirmPassword'
        render={({ field, fieldState }) => (
          <TextField isInvalid={fieldState.invalid}>
            <Label>
              <Typography.Paragraph type='body-xs'>
                Confirm password
              </Typography.Paragraph>
            </Label>
            <InputGroup>
              <InputGroup.Prefix isDecorative>
                <LockIcon size={18} color={fg} />
              </InputGroup.Prefix>
              <InputGroup.Input
                onBlur={field.onBlur}
                onChangeText={field.onChange}
                value={field.value}
                placeholder='Enter confirm password'
                secureTextEntry={!showConfirmPassword}
                className='rounded-2xl'
              />
              <InputGroup.Suffix>
                <Pressable
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  hitSlop={8}
                >
                  {showConfirmPassword ? (
                    <EyeIcon size={18} color={fg} />
                  ) : (
                    <EyeSlashIcon size={18} color={fg} />
                  )}
                </Pressable>
              </InputGroup.Suffix>
            </InputGroup>
            {fieldState.invalid && (
              <FieldError>{fieldState.error?.message}</FieldError>
            )}
          </TextField>
        )}
      />
    </View>
  );
}
