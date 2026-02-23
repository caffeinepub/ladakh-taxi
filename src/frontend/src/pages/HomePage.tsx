import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Car, MapPin, Shield, Clock } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;

  const features = [
    {
      icon: Car,
      title: 'Multiple Vehicle Options',
      description: 'Choose from Sedan, SUV, or Taxi based on your needs',
    },
    {
      icon: MapPin,
      title: 'Explore Ladakh',
      description: 'Travel to beautiful destinations across Ladakh',
    },
    {
      icon: Shield,
      title: 'Secure Booking',
      description: 'Your bookings are safe with Internet Identity authentication',
    },
    {
      icon: Clock,
      title: 'Easy Management',
      description: 'View and manage all your bookings in one place',
    },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative">
        <div className="w-full h-[400px] overflow-hidden rounded-b-3xl">
          <img
            src="/assets/generated/hero-banner.dim_1200x400.png"
            alt="Ladakh Mountains"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent rounded-b-3xl" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-6 px-4">
            <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
              Explore Ladakh with Ease
            </h1>
            <p className="text-xl md:text-2xl text-white/90 drop-shadow-md max-w-2xl mx-auto">
              Book reliable taxi services across the beautiful landscapes of Ladakh
            </p>
            {isAuthenticated ? (
              <Button size="lg" onClick={() => navigate({ to: '/book' })} className="text-lg px-8 py-6">
                <Car className="h-5 w-5 mr-2" />
                Book a Ride Now
              </Button>
            ) : (
              <p className="text-white/90 text-lg">Please log in to start booking</p>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-12">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Why Choose Ladakh Taxi?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience hassle-free travel with our reliable taxi booking service
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-card transition-shadow">
              <CardHeader>
                <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      {isAuthenticated && (
        <section className="container pb-12">
          <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
            <CardContent className="py-12 text-center space-y-6">
              <h2 className="text-3xl font-bold">Ready to Start Your Journey?</h2>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                Book your ride now and explore the stunning beauty of Ladakh
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" onClick={() => navigate({ to: '/book' })} className="gap-2">
                  <Car className="h-5 w-5" />
                  Book a Ride
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate({ to: '/bookings' })} className="gap-2">
                  View My Bookings
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      )}
    </div>
  );
}

