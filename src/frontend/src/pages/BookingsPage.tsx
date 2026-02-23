import AuthGuard from '../components/AuthGuard';
import BookingsList from '../components/BookingsList';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from 'lucide-react';

export default function BookingsPage() {
  return (
    <AuthGuard>
      <div className="container py-8 space-y-6">
        <Card className="border-none shadow-none bg-transparent">
          <CardHeader className="text-center px-0">
            <CardTitle className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
              <Calendar className="h-8 w-8 text-primary" />
              My Bookings
            </CardTitle>
            <CardDescription className="text-lg">
              View and manage all your taxi bookings
            </CardDescription>
          </CardHeader>
        </Card>
        <BookingsList />
      </div>
    </AuthGuard>
  );
}

