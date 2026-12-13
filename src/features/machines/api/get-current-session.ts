import {
  ErrorOut,
  machineGetCurrentSession,
  MachineSessionOut,
} from '@/client';
import { QueryConfig } from '@/lib/react-query';
import { queryOptions, useQuery } from '@tanstack/react-query';

export const getCurrentSession =
  async (): Promise<MachineSessionOut | null> => {
    const { data, error, response } = await machineGetCurrentSession();

    if (error) {
      throw new Error((error as ErrorOut).detail);
    }
    if (response?.status === 204) return null;

    return data as MachineSessionOut;
  };

export const getCurrentSessionQueryOptions = () => {
  return queryOptions({
    queryKey: ['machines', 'current-session'],
    queryFn: () => getCurrentSession(),
  });
};

type UseGetCurrentSessionOptions = {
  queryConfig?: QueryConfig<typeof getCurrentSessionQueryOptions>;
};

export const useCurrentSession = ({
  queryConfig,
}: UseGetCurrentSessionOptions = {}) => {
  return useQuery({
    ...getCurrentSessionQueryOptions(),
    ...queryConfig,
  });
};
