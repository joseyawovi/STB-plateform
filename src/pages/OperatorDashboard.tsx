import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Bus, Users, MapPin, Clock, CheckCircle } from 'lucide-react';

const OperatorDashboard = () => {
  const [trips, setTrips] = useState([
    { 
      id: '1', 
      route: 'Kampala → Nairobi', 
      departure: '08:00', 
      arrival: '20:00', 
      date: '2024-01-15',
      bus: 'UBE 001A',
      bookedSeats: 35,
      totalSeats: 45,
      status: 'scheduled'
    },
    { 
      id: '2', 
      route: 'Nairobi → Kampala', 
      departure: '14:00', 
      arrival: '02:00+1', 
      date: '2024-01-15',
      bus: 'UBE 002B',
      bookedSeats: 28,
      totalSeats: 45,
      status: 'in-transit'
    },
    { 
      id: '3', 
      route: 'Kampala → Kigali', 
      departure: '22:00', 
      arrival: '06:00+1', 
      date: '2024-01-16',
      bus: 'UBE 003C',
      bookedSeats: 42,
      totalSeats: 45,
      status: 'scheduled'
    }
  ]);

  const [buses, setBuses] = useState([
    { id: '1', number: 'UBE 001A', model: 'Scania K410', seats: 45, status: 'active', lastService: '2024-01-01' },
    { id: '2', number: 'UBE 002B', model: 'Volvo B11R', seats: 45, status: 'active', lastService: '2024-01-05' },
    { id: '3', number: 'UBE 003C', model: 'Mercedes Tourismo', seats: 45, status: 'maintenance', lastService: '2023-12-20' }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'default';
      case 'in-transit': return 'secondary';
      case 'completed': return 'outline';
      case 'cancelled': return 'destructive';
      default: return 'default';
    }
  };

  const markTripCompleted = (tripId: string) => {
    setTrips(prev => prev.map(trip => 
      trip.id === tripId ? { ...trip, status: 'completed' } : trip
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Operator Dashboard</h1>
          <p className="text-gray-600">Manage your bus fleet and trips</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Today's Trips</p>
                  <p className="text-2xl font-bold">3</p>
                </div>
                <MapPin className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Buses</p>
                  <p className="text-2xl font-bold">2</p>
                </div>
                <Bus className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Passengers</p>
                  <p className="text-2xl font-bold">105</p>
                </div>
                <Users className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Occupancy Rate</p>
                  <p className="text-2xl font-bold">78%</p>
                </div>
                <CheckCircle className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="trips" className="space-y-6">
          <TabsList>
            <TabsTrigger value="trips">Trip Management</TabsTrigger>
            <TabsTrigger value="buses">Fleet Management</TabsTrigger>
            <TabsTrigger value="manifests">Passenger Manifests</TabsTrigger>
          </TabsList>

          <TabsContent value="trips" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Upcoming Trips</h2>
              <Button>Schedule New Trip</Button>
            </div>

            <div className="grid gap-4">
              {trips.map((trip) => (
                <Card key={trip.id}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">{trip.route}</h3>
                        <p className="text-gray-600">Bus: {trip.bus}</p>
                        <p className="text-sm text-gray-500">{trip.date}</p>
                      </div>
                      <Badge variant={getStatusColor(trip.status)}>
                        {trip.status}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span className="text-sm">{trip.departure} - {trip.arrival}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-gray-400" />
                        <span className="text-sm">{trip.bookedSeats}/{trip.totalSeats} seats</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">Occupancy: {Math.round((trip.bookedSeats / trip.totalSeats) * 100)}%</span>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">View Manifest</Button>
                      <Button variant="outline" size="sm">Edit Trip</Button>
                      {trip.status === 'in-transit' && (
                        <Button 
                          size="sm" 
                          onClick={() => markTripCompleted(trip.id)}
                        >
                          Mark Completed
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="buses" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Fleet Management</h2>
              <Button>Add New Bus</Button>
            </div>

            <div className="grid gap-4">
              {buses.map((bus) => (
                <Card key={bus.id}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-lg">{bus.number}</h3>
                        <p className="text-gray-600">{bus.model}</p>
                        <p className="text-sm text-gray-500">Capacity: {bus.seats} seats</p>
                        <p className="text-sm text-gray-500">Last Service: {bus.lastService}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={bus.status === 'active' ? 'default' : 'secondary'}>
                          {bus.status}
                        </Badge>
                        <Button variant="outline" size="sm">Edit</Button>
                        <Button variant="outline" size="sm">Service</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="manifests" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Passenger Manifests</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Select a trip to view passenger manifest and boarding details.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default OperatorDashboard;