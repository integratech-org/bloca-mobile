import { QueryConfig } from '@/lib/react-query';
import { queryOptions, skipToken, useQuery } from '@tanstack/react-query';
import { Heartbeat } from '../types';

export const getMachineStatusQueryOptions = () => {
  return queryOptions<Heartbeat>({
    queryKey: ['machines', 'status'],
    queryFn: skipToken,
    staleTime: Infinity,
    gcTime: Infinity,
  });
};

type UseMachineStatusOptions = {
  queryConfig?: QueryConfig<typeof getMachineStatusQueryOptions>;
};

export const useMachineStatus = ({
  queryConfig,
}: UseMachineStatusOptions = {}) => {
  return useQuery({
    ...getMachineStatusQueryOptions(),
    ...queryConfig,
  });
};
