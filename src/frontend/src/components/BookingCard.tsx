import { Booking, BookingStatus } from '../backend';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Navigation, Car, Calendar, X } from 'lucide-react';

interface BookingCardProps {
  booking: Booking;
  onCancel?: (bookingId: bigint) => void;
  isCancelling?: boolean;
}

const statusConfig = {
  [BookingStatus.pending]: { label: 'Pending', variant: 'default' as const, color: 'bg-yellow-500' },
  [BookingStatus.confirmed]: { label: 'Confirmed', variant: 'default' as const, color: 'bg-blue-500' },
  [BookingStatus.completed]: { label: 'Completed', variant: 'secondary' as const, color: 'bg-green-500' },
  [BookingStatus.cancelled]: { label: 'Cancelled', variant: 'outline' as const, color: 'bg-gray-500' },
};

const vehicleNames = {
  sedan: 'Sedan',
  suv: 'SUV',
  taxi: 'Taxi',
};

export default function BookingCard({ booking, onCancel, isCancelling }: BookingCardProps) {
  const status = statusConfig[booking.status];
  const canCancel = booking.status === BookingStatus.pending && onCancel;

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1_000_000);
    return date.toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  };

  return (
    <Card className="hover:shadow-card transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Car className="h-5 w-5 text-primary" />
            {vehicleNames[booking.vehicleType]}
          </CardTitle>
          <Badge variant={status.variant} className="gap-1">
            <div className={`h-2 w-2 rounded-full ${status.color}`} />
            {status.label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2">
          <div className="flex items-start gap-2 text-sm">
            <Navigation className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium">Pickup</p>
              <p className="text-muted-foreground">{booking.pickupLocation}</p>
            </div>
          </div>
          <div className="flex items-start gap-2 text-sm">
            <MapPin className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium">Drop-off</p>
              <p className="text-muted-foreground">{booking.dropoffLocation}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            {formatDate(booking.timestamp)}
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-primary">₹{booking.fare.toFixed(2)}</p>
          </div>
        </div>

        {canCancel && (
          <Button
            variant="destructive"
            size="sm"
            className="w-full gap-2"
            onClick={() => onCancel(booking.bookingId)}
            disabled={isCancelling}
          >
            <X className="h-4 w-4" />
            {isCancelling ? 'Cancelling...' : 'Cancel Booking'}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

