import { machineGetCurrentSession, MachineSessionOut } from '@/client';
import { QueryConfig } from '@/lib/react-query';
import { queryOptions, useQuery } from '@tanstack/react-query';

export const getCurrentSession =
  async (): Promise<MachineSessionOut | null> => {
    const { data, response } = await machineGetCurrentSession();

    if (response?.status === 204) return null;

    return data as MachineSessionOut;
  };

export const getCurrentSessionQueryOptions = () => {
  return queryOptions({
    queryKey: ['machines', 'current-session'],
    queryFn: () => getCurrentSession(),
  });
};

type UseCurrentSessionOptions = {
  queryConfig?: QueryConfig<typeof getCurrentSessionQueryOptions>;
};

export const useCurrentSession = ({
  queryConfig,
}: UseCurrentSessionOptions = {}) => {
  return useQuery({
    ...getCurrentSessionQueryOptions(),
    ...queryConfig,
  });
};
