import { Screen } from '@/components/screen';
import { ScreenHeading } from '@/components/screen-heading';
import { AuthHeader } from '@/features/auth/components/auth-header';
import { ResetPasswordForm } from '@/features/auth/components/forms/reset-password-form';
import { View } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { resetPasswordInputSchema, useResetPassword } from '@/lib/auth';
import { z } from 'zod';
import { Button, Spinner, Alert, Typography } from 'heroui-native';
import { useCSSVariable } from 'uniwind';

export default function ResetPasswordScreen() {
  const [accentFg] = useCSSVariable(['--color-accent-foreground']) as string[];
  const { code, email } = useLocalSearchParams<{
    code: string;
    email: string;
  }>();

  const form = useForm<z.infer<typeof resetPasswordInputSchema>>({
    resolver: zodResolver(resetPasswordInputSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  });

  const resetPassword = useResetPassword();

  const onSubmit = async (data: z.infer<typeof resetPasswordInputSchema>) => {
    if (!code) {
      form.setError('root', {
        type: 'manual',
        message: 'Verification code is missing',
      });
      return;
    }

    try {
      await resetPassword.mutateAsync({ code, password: data.password });
      router.replace('/auth/sign-in');
    } catch (error: any) {
      form.setError('root', {
        type: 'manual',
        message: error?.response?.data?.message || 'Failed to reset password',
      });
    }
  };

  const maskedEmail = email
    ? `${email[0]}***${email.substring(email.indexOf('@'))}`
    : 'your account';

  return (
    <Screen edges={['top', 'bottom']}>
      <View className='flex-1 gap-6 p-4'>
        <AuthHeader />

        <ScreenHeading
          title='New password'
          description={`Code verified. Set a new password for ${maskedEmail}.`}
        />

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

        <FormProvider {...form}>
          <ResetPasswordForm />
        </FormProvider>

        <Button
          onPress={form.handleSubmit(onSubmit)}
          isDisabled={resetPassword.isPending || !form.formState.isDirty}
          className='mt-auto rounded-2xl'
        >
          {resetPassword.isPending ? (
            <Spinner size='md' color={accentFg} />
          ) : (
            <Button.Label>Reset password</Button.Label>
          )}
        </Button>
      </View>
    </Screen>
  );
}
