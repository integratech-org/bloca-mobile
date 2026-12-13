import { ErrorOut, machineGetSelectableMachines } from '@/client';
import { QueryConfig } from '@/lib/react-query';
import { queryOptions, useQuery } from '@tanstack/react-query';

export const getMachinesSelectable = async () => {
  const { data, error } = await machineGetSelectableMachines();

  if (error) {
    throw new Error((error as ErrorOut).detail);
  }

  return data;
};

export const getMachinesSelectableQueryOptions = () => {
  return queryOptions({
    queryKey: ['machines', 'selectable'],
    queryFn: () => getMachinesSelectable(),
  });
};

type UseGetMachinesSelectableOptions = {
  queryConfig?: QueryConfig<typeof getMachinesSelectableQueryOptions>;
};

export const useGetMachinesSelectable = ({
  queryConfig,
}: UseGetMachinesSelectableOptions = {}) => {
  return useQuery({
    ...getMachinesSelectableQueryOptions(),
    ...queryConfig,
  });
};
