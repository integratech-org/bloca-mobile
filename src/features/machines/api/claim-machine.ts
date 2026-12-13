import {
  ClaimMachineSessionIn,
  machineClaimMachineSession,
  type MachineSessionOut,
} from '@/client';
import { MutationConfig } from '@/lib/react-query';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { getMachinesSelectableQueryOptions } from './get-selectable-machines';
import { getCurrentSessionQueryOptions } from './get-current-session';

export const claimMachine = async ({
  machine_id,
}: ClaimMachineSessionIn): Promise<MachineSessionOut> => {
  const { data, error } = await machineClaimMachineSession({
    body: { machine_id },
  });

  if (error) {
    throw new Error(error.detail);
  }

  return data;
};

type UseClaimMachineOptions = {
  mutationConfig?: MutationConfig<typeof claimMachine>;
};

export const useClaimMachine = ({
  mutationConfig,
}: UseClaimMachineOptions = {}) => {
  const queryClient = useQueryClient();

  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (...args) => {
      queryClient.setQueryData(
        getCurrentSessionQueryOptions().queryKey,
        args[0],
      );
      queryClient.invalidateQueries({
        queryKey: getMachinesSelectableQueryOptions().queryKey,
      });
      onSuccess?.(...args);
    },
    ...restConfig,
    mutationFn: claimMachine,
  });
};
