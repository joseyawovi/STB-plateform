import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { Calendar, MapPin, Clock, Download, QrCode, Star } from 'lucide-react';
import { toast } from 'sonner';

interface Trip {
  id: string;
  operator: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  price: number;
  currency: string;
  busType: string;
  amenities: string[];
  availableSeats: number;
}

interface Seat {
  seatNumber: string;
  price: number;
  type: 'regular' | 'premium' | 'vip';
}

interface Passenger {
  name: string;
  email: string;
  phone: string;
  idNumber: string;
  emergencyContact: string;
  specialRequests: string;
}

interface Booking {
  id: string;
  trip: Trip;
  seats: Seat[];
  passenger: Passenger;
  totalAmount: number;
  currency: string;
  paymentMethod: string;
  status: string;
  bookingDate: string;
  qrCode: string;
}

const Dashboard = () => {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [activeBookings, setActiveBookings] = useState<Booking[]>([]);
  const [pastBookings, setPastBookings] = useState<Booking[]>([]);

  useEffect(() => {
    // Load bookings from localStorage
    const storedBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    setBookings(storedBookings);

    // Separate active and past bookings
    const now = new Date();
    const active = storedBookings.filter((booking: Booking) => {
      const tripDate = new Date(booking.trip.departure);
      return tripDate >= now && booking.status === 'confirmed';
    });
    const past = storedBookings.filter((booking: Booking) => {
      const tripDate = new Date(booking.trip.departure);
      return tripDate < now || booking.status === 'completed';
    });

    setActiveBookings(active);
    setPastBookings(past);

    // Show success message if redirected from booking
    const bookingRef = searchParams.get('booking');
    if (bookingRef) {
      toast.success(`Booking ${bookingRef} confirmed successfully!`);
    }
  }, [searchParams]);

  const downloadTicket = (booking: Booking) => {
    // In a real app, this would generate and download a PDF ticket
    toast.success('Ticket download started');
  };

  const BookingCard = ({ booking }: { booking: Booking }) => (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="font-semibold text-lg">{booking.trip.operator}</h3>
            <p className="text-sm text-gray-600">Booking #{booking.id}</p>
          </div>
          <Badge variant={booking.status === 'confirmed' ? 'default' : 'secondary'}>
            {booking.status}
          </Badge>
        </div>

        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-sm">
            <MapPin className="h-4 w-4 text-gray-400" />
            <span>{booking.trip.from} → {booking.trip.to}</span>
          </div>

          <div className="flex items-center space-x-2 text-sm">
            <Calendar className="h-4 w-4 text-gray-400" />
            <span>{new Date(booking.bookingDate).toLocaleDateString()}</span>
          </div>

          <div className="flex items-center space-x-2 text-sm">
            <Clock className="h-4 w-4 text-gray-400" />
            <span>{booking.trip.departure} - {booking.trip.arrival}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {booking.seats.map((seat: Seat, index: number) => (
              <Badge key={index} variant="outline">
                Seat {seat.seatNumber}
              </Badge>
            ))}
          </div>

          <div className="flex justify-between items-center pt-4 border-t">
            <div>
              <span className="text-lg font-semibold text-blue-600">
                {booking.totalAmount.toLocaleString()} {booking.currency}
              </span>
            </div>
            <div className="flex space-x-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => downloadTicket(booking)}
              >
                <Download className="h-4 w-4 mr-1" />
                Ticket
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => toast.info('QR Code: ' + booking.qrCode)}
              >
                <QrCode className="h-4 w-4 mr-1" />
                QR
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600">Manage your bookings and travel history</p>
        </div>

        <Tabs defaultValue="active" className="space-y-6">
          <TabsList>
            <TabsTrigger value="active">
              Active Bookings ({activeBookings.length})
            </TabsTrigger>
            <TabsTrigger value="past">
              Travel History ({pastBookings.length})
            </TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-6">
            {activeBookings.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeBookings.map((booking) => (
                  <BookingCard key={booking.id} booking={booking} />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <h3 className="text-xl font-semibold mb-2">No Active Bookings</h3>
                  <p className="text-gray-600 mb-4">
                    You don't have any upcoming trips. Book your next journey!
                  </p>
                  <Button onClick={() => window.location.href = '/'}>
                    Search Buses
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="past" className="space-y-6">
            {pastBookings.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {pastBookings.map((booking) => (
                  <BookingCard key={booking.id} booking={booking} />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <h3 className="text-xl font-semibold mb-2">No Travel History</h3>
                  <p className="text-gray-600">
                    Your completed trips will appear here.
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Name</label>
                    <p className="text-lg">{user?.name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Email</label>
                    <p className="text-lg">{user?.email}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Country</label>
                    <p className="text-lg">{user?.country}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Preferred Currency</label>
                    <p className="text-lg">{user?.preferredCurrency}</p>
                  </div>
                </div>
                <Button variant="outline">Edit Profile</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;