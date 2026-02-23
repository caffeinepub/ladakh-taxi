import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { VehicleType } from '../backend';

export function useCalculateFare(vehicleType: VehicleType | null, distanceKm: number) {
  const { actor, isFetching } = useActor();

  return useQuery<number>({
    queryKey: ['calculateFare', vehicleType, distanceKm],
    queryFn: async () => {
      if (!actor || !vehicleType) return 0;
      return actor.calculateFare(vehicleType, distanceKm);
    },
    enabled: !!actor && !isFetching && !!vehicleType && distanceKm > 0,
  });
}

