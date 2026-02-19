import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Property } from '../backend';

export function useGetProperties() {
  const { actor, isFetching } = useActor();

  return useQuery<Property[]>({
    queryKey: ['properties'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProperties();
    },
    enabled: !!actor && !isFetching,
  });
}
