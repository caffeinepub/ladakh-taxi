import { useState, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useCreateBooking } from '../hooks/useCreateBooking';
import { useCalculateFare } from '../hooks/useCalculateFare';
import { VehicleType } from '../backend';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { MapPin, Navigation, Car, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const vehicleOptions = [
  {
    type: VehicleType.sedan,
    name: 'Sedan',
    description: 'Comfortable for 4 passengers',
    rate: '₹15/km',
    icon: '/assets/generated/sedan-icon.dim_128x128.png',
  },
  {
    type: VehicleType.suv,
    name: 'SUV',
    description: 'Spacious for 6 passengers',
    rate: '₹20/km',
    icon: '/assets/generated/suv-icon.dim_128x128.png',
  },
  {
    type: VehicleType.taxi,
    name: 'Taxi',
    description: 'Budget-friendly for 4 passengers',
    rate: '₹12/km',
    icon: '/assets/generated/taxi-icon.dim_128x128.png',
  },
];

export default function BookingForm() {
  const navigate = useNavigate();
  const createBooking = useCreateBooking();
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropoffLocation, setDropoffLocation] = useState('');
  const [distance, setDistance] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleType | null>(null);

  const distanceNum = parseFloat(distance);
  const isValidDistance = !isNaN(distanceNum) && distanceNum > 0;

  const { data: estimatedFare, isLoading: fareLoading } = useCalculateFare(
    selectedVehicle,
    isValidDistance ? distanceNum : 0
  );

  const canSubmit = pickupLocation.trim() && dropoffLocation.trim() && isValidDistance && selectedVehicle;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit || !selectedVehicle) return;

    try {
      await createBooking.mutateAsync({
        pickupLocation: pickupLocation.trim(),
        dropoffLocation: dropoffLocation.trim(),
        vehicleType: selectedVehicle,
        distanceKm: distanceNum,
      });
      toast.success('Booking created successfully!');
      navigate({ to: '/bookings' });
    } catch (error: any) {
      toast.error(error.message || 'Failed to create booking');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            Trip Details
          </CardTitle>
          <CardDescription>Enter your pickup and drop-off locations</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="pickup" className="flex items-center gap-2">
              <Navigation className="h-4 w-4 text-primary" />
              Pickup Location
            </Label>
            <Input
              id="pickup"
              placeholder="e.g., Leh Market"
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="dropoff" className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-destructive" />
              Drop-off Location
            </Label>
            <Input
              id="dropoff"
              placeholder="e.g., Pangong Lake"
              value={dropoffLocation}
              onChange={(e) => setDropoffLocation(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="distance">Estimated Distance (km)</Label>
            <Input
              id="distance"
              type="number"
              step="0.1"
              min="0.1"
              placeholder="e.g., 150"
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
              required
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Car className="h-5 w-5 text-primary" />
            Select Vehicle
          </CardTitle>
          <CardDescription>Choose your preferred vehicle type</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {vehicleOptions.map((vehicle) => (
              <button
                key={vehicle.type}
                type="button"
                onClick={() => setSelectedVehicle(vehicle.type)}
                className={`p-4 rounded-lg border-2 transition-all hover:shadow-md ${
                  selectedVehicle === vehicle.type
                    ? 'border-primary bg-primary/5 shadow-soft'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex flex-col items-center text-center space-y-3">
                  <img src={vehicle.icon} alt={vehicle.name} className="h-16 w-16 object-contain" />
                  <div>
                    <h3 className="font-semibold text-lg">{vehicle.name}</h3>
                    <p className="text-sm text-muted-foreground">{vehicle.description}</p>
                    <p className="text-sm font-medium text-primary mt-1">{vehicle.rate}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {selectedVehicle && isValidDistance && (
        <Card className="border-primary/50 bg-primary/5">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Estimated Fare</p>
                <p className="text-3xl font-bold text-primary">
                  {fareLoading ? (
                    <Loader2 className="h-8 w-8 animate-spin" />
                  ) : (
                    `₹${estimatedFare?.toFixed(2) || '0.00'}`
                  )}
                </p>
              </div>
              <Button type="submit" size="lg" disabled={!canSubmit || createBooking.isPending} className="gap-2">
                {createBooking.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Booking...
                  </>
                ) : (
                  <>
                    <Car className="h-4 w-4" />
                    Confirm Booking
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </form>
  );
}

