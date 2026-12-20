import type { CreateClientConfig } from './client/client.gen';
import { env } from './config/env';
import { getSessionToken } from './lib/session';

export const createClientConfig: CreateClientConfig = (config) => ({
  ...config,
  baseUrl: env.API_URL,
  fetch: async (input, init) => {
    const request = new Request(input, init);
    const token = await getSessionToken();
    if (token) request.headers.set('X-Session-Token', token);
    return fetch(request);
  },
  throwOnError: true,
});
