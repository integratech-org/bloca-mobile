import { Screen } from '@/components/screen';
import { ScreenHeading } from '@/components/screen-heading';
import { AuthHeader } from '@/features/auth/components/auth-header';
import { VerifyOtpForm } from '@/features/auth/components/forms/verify-otp-form';
import { View } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useRequestPasswordReset } from '@/lib/auth';
import { useState } from 'react';
import { Alert, Typography } from 'heroui-native';

export default function VerifyOtpScreen() {
  const { email } = useLocalSearchParams<{ email: string }>();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const requestPasswordReset = useRequestPasswordReset();

  const handleComplete = (code: string) => {
    // Navigate to reset password with code
    router.push({
      pathname: '/auth/forgot-password/reset-password',
      params: { code, email },
    });
  };

  const handleResend = async () => {
    if (!email) {
      setError('Email not found');
      return;
    }

    try {
      setError(null);
      await requestPasswordReset.mutateAsync(email);
      setSuccess('Code resent successfully');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to resend code');
    }
  };

  const maskedEmail = email
    ? `${email[0]}***${email.substring(email.indexOf('@'))}`
    : 'your email';

  return (
    <Screen edges={['top', 'bottom']}>
      <View className='flex-1 gap-6 p-4'>
        <AuthHeader />

        <ScreenHeading
          title='Enter the code'
          description={`We sent a 6-digit code to ${maskedEmail}.`}
        />

        {error && (
          <Alert className='rounded-2xl border border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950'>
            <Typography.Paragraph
              type='body-xs'
              className='text-red-900 dark:text-red-50'
            >
              {error}
            </Typography.Paragraph>
          </Alert>
        )}

        {success && (
          <Alert className='rounded-2xl border border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950'>
            <Typography.Paragraph
              type='body-xs'
              className='text-green-900 dark:text-green-50'
            >
              {success}
            </Typography.Paragraph>
          </Alert>
        )}

        <VerifyOtpForm
          onComplete={handleComplete}
          onResend={handleResend}
          isResending={requestPasswordReset.isPending}
        />
      </View>
    </Screen>
  );
}
