import AuthGuard from '../components/AuthGuard';
import BookingForm from '../components/BookingForm';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Car } from 'lucide-react';

export default function BookingFormPage() {
  return (
    <AuthGuard>
      <div className="container max-w-4xl py-8 space-y-6">
        <Card className="border-none shadow-none bg-transparent">
          <CardHeader className="text-center px-0">
            <CardTitle className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
              <Car className="h-8 w-8 text-primary" />
              Book Your Ride
            </CardTitle>
            <CardDescription className="text-lg">
              Fill in the details below to book your taxi in Ladakh
            </CardDescription>
          </CardHeader>
        </Card>
        <BookingForm />
      </div>
    </AuthGuard>
  );
}

