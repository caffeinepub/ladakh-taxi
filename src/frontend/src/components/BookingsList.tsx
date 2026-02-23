import { Booking, BookingStatus } from '../backend';
import { useGetCallerBookings } from '../hooks/useGetCallerBookings';
import { useUpdateBookingStatus } from '../hooks/useUpdateBookingStatus';
import BookingCard from './BookingCard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2, Calendar, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export default function BookingsList() {
  const { data: bookings, isLoading } = useGetCallerBookings();
  const updateStatus = useUpdateBookingStatus();

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const activeBookings = bookings?.filter(
    (b) => b.status === BookingStatus.pending || b.status === BookingStatus.confirmed
  ) || [];

  const pastBookings = bookings?.filter(
    (b) => b.status === BookingStatus.completed || b.status === BookingStatus.cancelled
  ) || [];

  const handleCancel = async (bookingId: bigint) => {
    try {
      await updateStatus.mutateAsync({
        bookingId,
        status: BookingStatus.cancelled,
      });
      toast.success('Booking cancelled successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to cancel booking');
    }
  };

  if (!bookings || bookings.length === 0) {
    return (
      <Card>
        <CardHeader className="text-center">
          <CardTitle>No Bookings Yet</CardTitle>
          <CardDescription>
            You haven't made any bookings yet. Book your first ride to get started!
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Tabs defaultValue="active" className="w-full">
      <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
        <TabsTrigger value="active" className="gap-2">
          <Calendar className="h-4 w-4" />
          Active ({activeBookings.length})
        </TabsTrigger>
        <TabsTrigger value="past" className="gap-2">
          <CheckCircle2 className="h-4 w-4" />
          Past ({pastBookings.length})
        </TabsTrigger>
      </TabsList>

      <TabsContent value="active" className="mt-6">
        {activeBookings.length === 0 ? (
          <Card>
            <CardContent className="pt-6 text-center text-muted-foreground">
              No active bookings
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeBookings.map((booking) => (
              <BookingCard
                key={booking.bookingId.toString()}
                booking={booking}
                onCancel={handleCancel}
                isCancelling={updateStatus.isPending}
              />
            ))}
          </div>
        )}
      </TabsContent>

      <TabsContent value="past" className="mt-6">
        {pastBookings.length === 0 ? (
          <Card>
            <CardContent className="pt-6 text-center text-muted-foreground">
              No past bookings
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pastBookings.map((booking) => (
              <BookingCard key={booking.bookingId.toString()} booking={booking} />
            ))}
          </div>
        )}
      </TabsContent>
    </Tabs>
  );
}

