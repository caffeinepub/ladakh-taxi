import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { VehicleType } from '../backend';

interface CreateBookingParams {
  pickupLocation: string;
  dropoffLocation: string;
  vehicleType: VehicleType;
  distanceKm: number;
}

export function useCreateBooking() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: CreateBookingParams) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createBooking(
        params.pickupLocation,
        params.dropoffLocation,
        params.vehicleType,
        params.distanceKm
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['callerBookings'] });
    },
  });
}

