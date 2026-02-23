import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { Booking } from '../backend';

export function useGetCallerBookings() {
  const { actor, isFetching } = useActor();

  return useQuery<Booking[]>({
    queryKey: ['callerBookings'],
    queryFn: async () => {
      if (!actor) return [];
      const bookings = await actor.getCallerBookings();
      return bookings.sort((a, b) => Number(b.timestamp - a.timestamp));
    },
    enabled: !!actor && !isFetching,
  });
}

