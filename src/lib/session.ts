import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const KEY = 'session_token';

export async function getSessionToken() {
  if (Platform.OS === 'web') {
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      console.error('Local storage is unavailable:', e);
    }
  } else {
    return await SecureStore.getItemAsync(KEY);
  }
}

export async function setSessionToken(token: string): Promise<void> {
  if (Platform.OS === 'web') {
    try {
      localStorage.setItem(KEY, token);
    } catch (e) {
      console.error('Local storage is unavailable:', e);
    }
  } else {
    await SecureStore.setItemAsync(KEY, token);
  }
}

export async function removeSessionToken(): Promise<void> {
  if (Platform.OS === 'web') {
    try {
      localStorage.removeItem(KEY);
    } catch (e) {
      console.error('Local storage is unavailable:', e);
    }
  } else {
    await SecureStore.deleteItemAsync(KEY);
  }
}
