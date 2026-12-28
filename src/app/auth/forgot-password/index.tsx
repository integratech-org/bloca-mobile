import { Screen } from '@/components/screen';
import { ScreenHeading } from '@/components/screen-heading';
import { StyledImage } from '@/components/styled-image';
import { AuthHeader } from '@/features/auth/components/auth-header';
import { ForgotPasswordForm } from '@/features/auth/components/forms/forgot-password-form';
import { router } from 'expo-router';
import { Button, Spinner, Alert, Typography } from 'heroui-native';
import { View } from 'react-native';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { forgotPasswordInputSchema, useRequestPasswordReset } from '@/lib/auth';
import { z } from 'zod';
import { useCSSVariable } from 'uniwind';

export default function ForgotPasswordScreen() {
  const [accentFg] = useCSSVariable(['--color-accent-foreground']) as string[];

  const form = useForm<z.infer<typeof forgotPasswordInputSchema>>({
    resolver: zodResolver(forgotPasswordInputSchema),
    defaultValues: { email: '' },
  });

  const requestPasswordReset = useRequestPasswordReset();

  const onSubmit = async (data: z.infer<typeof forgotPasswordInputSchema>) => {
    try {
      await requestPasswordReset.mutateAsync(data.email);
      router.push({
        pathname: '/auth/forgot-password/verify-otp',
        params: { email: data.email },
      });
    } catch (error: any) {
      form.setError('root', {
        type: 'manual',
        message: error?.response?.data?.message || 'Failed to send reset code',
      });
    }
  };

  return (
    <Screen edges={['top', 'bottom']}>
      <View className='flex-1 gap-6 p-4'>
        <AuthHeader />

        <ScreenHeading
          title='Forgot password'
          description="Enter the email your admin registered. We'll send a code to verify it's you."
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
          <ForgotPasswordForm />
        </FormProvider>

        <StyledImage
          source={require('@/features/auth/assets/holding-phone-illustration.svg')}
          contentFit='contain'
          className='flex-1'
        />

        <Button
          onPress={form.handleSubmit(onSubmit)}
          isDisabled={requestPasswordReset.isPending || !form.formState.isDirty}
          className='mt-auto rounded-2xl'
        >
          {requestPasswordReset.isPending ? (
            <Spinner size='md' color={accentFg} />
          ) : (
            <Button.Label>Send code</Button.Label>
          )}
        </Button>
      </View>
    </Screen>
  );
}
