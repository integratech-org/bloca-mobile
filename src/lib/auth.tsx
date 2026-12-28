import { configureAuth } from 'react-query-auth';
import {
  getAuth,
  login,
  logout,
  requestPasswordReset,
  resetPassword,
  type LoginPayload,
} from './allauth';
import { z } from 'zod';
import { removeSessionToken } from './session';
import { machineEndMachineSession, usersGetMe } from '@/client';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const userKey = ['authenticated-user'] as const;

export async function userFn() {
  const res = await getAuth();
  if (res.status !== 200 || !res.meta.is_authenticated) return null;

  return (await usersGetMe({ throwOnError: true })).data;
}

export const signInInputSchema = z.object({
  email: z.email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const forgotPasswordInputSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

export const resetPasswordInputSchema = z
  .object({
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
      .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
      .regex(/[0-9]/, 'Password must contain at least one number'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

async function loginFn(payload: LoginPayload) {
  const res = await login(payload);
  if (res.status !== 200) throw res;

  return (await usersGetMe({ throwOnError: true })).data;
}

async function logoutFn() {
  try {
    await machineEndMachineSession().catch((e) =>
      console.warn('Could not end machine session', e),
    );
    await logout();
  } finally {
    await removeSessionToken();
  }
}

export function useRequestPasswordReset() {
  return useMutation({
    mutationFn: requestPasswordReset,
  });
}

export function useResetPassword() {
  return useMutation({
    mutationFn: (data: { code: string; password: string }) =>
      resetPassword({ code: data.code, password: data.password }),
  });
}

async function registerFn() {
  return null;
}

const authConfig = {
  userKey,
  userFn,
  loginFn,
  logoutFn,
  registerFn,
};

const auth = configureAuth(authConfig);
export const { useUser, useLogin, AuthLoader } = auth;

export function useLogout() {
  const queryClient = useQueryClient();

  return auth.useLogout({
    onSuccess: () => {
      queryClient.removeQueries({
        predicate: (query) => query.queryKey[0] !== userKey[0],
      });
    },
  });
}
