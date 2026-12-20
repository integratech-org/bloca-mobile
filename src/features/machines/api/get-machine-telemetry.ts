import { QueryConfig } from '@/lib/react-query';
import { queryOptions, skipToken, useQuery } from '@tanstack/react-query';
import { Telemetry } from '../types';

export const getMachineTelemetryQueryOptions = () => {
  return queryOptions<Telemetry>({
    queryKey: ['machines', 'telemetry'],
    queryFn: skipToken,
    staleTime: Infinity,
    gcTime: Infinity,
  });
};

type UseMachineTelemetryOptions = {
  queryConfig?: QueryConfig<typeof getMachineTelemetryQueryOptions>;
};

export const useMachineTelemetry = ({
  queryConfig,
}: UseMachineTelemetryOptions = {}) => {
  return useQuery({
    ...getMachineTelemetryQueryOptions(),
    ...queryConfig,
  });
};
