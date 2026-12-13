import { router } from 'expo-router';
import {
  Button,
  InputGroup,
  Label,
  LinkButton,
  TextField,
  Typography,
  Alert,
  FieldError,
  Spinner,
} from 'heroui-native';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { EnvelopeSimpleIcon } from 'phosphor-react-native/src/icons/EnvelopeSimple';
import { LockIcon } from 'phosphor-react-native/src/icons/Lock';
import { EyeIcon } from 'phosphor-react-native/src/icons/Eye';
import { EyeSlashIcon } from 'phosphor-react-native/src/icons/EyeSlash';
import { useCSSVariable } from 'uniwind';
import { useForm, Controller } from 'react-hook-form';
import { signInInputSchema, useLogin } from '@/lib/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { SessionResponse } from '@/lib/allauth';

export function SignInForm() {
  const [fg, accentFg] = useCSSVariable([
    '--color-foreground',
    '--color-accent-foreground',
  ]) as string[];
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<z.infer<typeof signInInputSchema>>({
    resolver: zodResolver(signInInputSchema),
    defaultValues: { email: '', password: '' },
  });

  const login = useLogin({
    onSuccess: () => router.replace('/(app)/select-machine'),
    onError: (error) => {
      const res = error as unknown as SessionResponse;

      if (res.status === 400) {
        form.setError('root', {
          type: 'manual',
          message: 'Invalid email or password',
        });
      } else if (
        res.status === 401 &&
        res.data.flows.some((f) => f.id === 'verify_email' && f.is_pending)
      ) {
        form.setError('root', {
          type: 'manual',
          message: 'Please verify your email before signing in.',
        });
      } else {
        form.setError('root', {
          type: 'manual',
          message: 'An unexpected error occurred. Please try again later.',
        });
      }
    },
  });

  return (
    <View className='flex-1'>
      <View className='gap-4'>
        {form.formState.errors.root && (
          <Alert className='rounded-2xl border border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950'>
            <Typography.Paragraph
              type='body-xs'
              className='text-red-900 dark:text-red-50'
            >
              {form.formState.errors.root.message}
            </Typography.Paragraph>
          </Alert>
        )}

        {/* Email Field */}
        <Controller
          control={form.control}
          name='email'
          render={({ field, fieldState }) => (
            <TextField isInvalid={fieldState.invalid}>
              <Label>
                <Typography.Paragraph type='body-xs'>
                  Email
                </Typography.Paragraph>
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
                />
              </InputGroup>
              {fieldState.invalid && (
                <FieldError>{fieldState.error?.message}</FieldError>
              )}
            </TextField>
          )}
        />

        {/* Password */}
        <Controller
          control={form.control}
          name='password'
          render={({ field, fieldState }) => (
            <TextField isInvalid={fieldState.invalid}>
              <Label>
                <Typography.Paragraph type='body-xs'>
                  Password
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
                  placeholder='Enter password'
                  secureTextEntry={!showPassword}
                  className='rounded-2xl'
                />
                <InputGroup.Suffix>
                  <Pressable
                    onPress={() => setShowPassword(!showPassword)}
                    hitSlop={8}
                  >
                    {showPassword ? (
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

      {/* Forgot Password Link */}
      <LinkButton
        onPress={() => router.push('/auth/forgot-password')}
        className='mt-2 self-end'
      >
        <LinkButton.Label>
          <Typography.Paragraph className='text-accent' type='body-xs'>
            Forgot password?
          </Typography.Paragraph>
        </LinkButton.Label>
      </LinkButton>

      {/* Login Button*/}
      <Button
        onPress={form.handleSubmit((v) => login.mutate(v))}
        className='mt-auto rounded-2xl'
        isDisabled={login.isPending || !form.formState.isDirty}
      >
        {login.isPending ? (
          <Spinner size='md' color={accentFg} />
        ) : (
          <Button.Label>Sign in</Button.Label>
        )}
      </Button>
    </View>
  );
}
