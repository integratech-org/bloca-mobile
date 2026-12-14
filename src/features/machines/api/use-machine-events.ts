import { useEffect } from 'react';
import { MachineEvent } from '../types';
import EventSource from 'react-native-sse';
import { env } from '@/config/env';
import { useQueryClient } from '@tanstack/react-query';
import { getSessionToken } from '@/lib/session';
import { getMachineStatusQueryOptions } from './get-machine-status';
import { getMachineTelemetryQueryOptions } from './get-machine-telemetry';

export function useMachineEvents(machineId: string | undefined) {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!machineId) return;

    let es: EventSource | null = null;
    let cancelled = false;

    const connect = async () => {
      const token = await getSessionToken();

      if (!token || cancelled) return;

      es = new EventSource(`${env.API_URL}/api/machines/${machineId}/events`, {
        headers: {
          'X-Session-Token': token,
        },
      });

      es.addEventListener('message', (e) => {
        if (!e.data) return;
        const msg: MachineEvent = JSON.parse(e.data) as MachineEvent;

        switch (msg.type) {
          case 'heartbeat':
            queryClient.setQueryData(
              getMachineStatusQueryOptions().queryKey,
              msg.payload,
            );
            break;

          case 'telemetry':
            queryClient.setQueryData(
              getMachineTelemetryQueryOptions().queryKey,
              msg.payload,
            );
            break;
        }
      });
    };

    connect();

    return () => {
      cancelled = true;
      es?.removeAllEventListeners();
      es?.close();
      queryClient.resetQueries({
        queryKey: getMachineStatusQueryOptions().queryKey,
      });
      queryClient.resetQueries({
        queryKey: getMachineTelemetryQueryOptions().queryKey,
      });
    };
  }, [machineId, queryClient]);
}
