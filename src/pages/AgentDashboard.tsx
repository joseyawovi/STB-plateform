import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Users, Search, Plus, Phone, Mail } from 'lucide-react';

const AgentDashboard = () => {
  const [customerBookings, setCustomerBookings] = useState([
    { id: 'EAB123456', customer: 'John Doe', route: 'Kampala → Nairobi', amount: '75,000 UGX', status: 'confirmed', date: '2024-01-15' },
    { id: 'EAB123457', customer: 'Jane Smith', route: 'Kampala → Kigali', amount: '45,000 UGX', status: 'pending', date: '2024-01-16' },
    { id: 'EAB123458', customer: 'Mike Johnson', route: 'Nairobi → Dar es Salaam', amount: '12,000 KES', status: 'confirmed', date: '2024-01-17' }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [newBooking, setNewBooking] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    route: '',
    seats: '',
    paymentMethod: ''
  });

  const handleCreateBooking = () => {
    // Handle booking creation logic
    console.log('Creating booking:', newBooking);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Agent Dashboard</h1>
          <p className="text-gray-600">Book tickets for customers and manage bookings</p>
        </div>

        <Tabs defaultValue="book" className="space-y-6">
          <TabsList>
            <TabsTrigger value="book">Book for Customer</TabsTrigger>
            <TabsTrigger value="bookings">Customer Bookings</TabsTrigger>
            <TabsTrigger value="search">Search Bookings</TabsTrigger>
          </TabsList>

          <TabsContent value="book" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Plus className="h-5 w-5" />
                  <span>Create New Booking</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="customerName">Customer Name</Label>
                    <Input
                      id="customerName"
                      value={newBooking.customerName}
                      onChange={(e) => setNewBooking(prev => ({ ...prev, customerName: e.target.value }))}
                      placeholder="Enter customer name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="customerPhone">Phone Number</Label>
                    <Input
                      id="customerPhone"
                      value={newBooking.customerPhone}
                      onChange={(e) => setNewBooking(prev => ({ ...prev, customerPhone: e.target.value }))}
                      placeholder="+256 700 000 000"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="customerEmail">Email Address</Label>
                    <Input
                      id="customerEmail"
                      type="email"
                      value={newBooking.customerEmail}
                      onChange={(e) => setNewBooking(prev => ({ ...prev, customerEmail: e.target.value }))}
                      placeholder="customer@email.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="route">Route</Label>
                    <Select value={newBooking.route} onValueChange={(value) => setNewBooking(prev => ({ ...prev, route: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select route" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="kampala-nairobi">Kampala → Nairobi</SelectItem>
                        <SelectItem value="kampala-kigali">Kampala → Kigali</SelectItem>
                        <SelectItem value="nairobi-dar">Nairobi → Dar es Salaam</SelectItem>
                        <SelectItem value="kampala-mbarara">Kampala → Mbarara</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="seats">Number of Seats</Label>
                    <Select value={newBooking.seats} onValueChange={(value) => setNewBooking(prev => ({ ...prev, seats: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select seats" />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5, 6].map((num) => (
                          <SelectItem key={num} value={num.toString()}>
                            {num} seat{num > 1 ? 's' : ''}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="paymentMethod">Payment Method</Label>
                    <Select value={newBooking.paymentMethod} onValueChange={(value) => setNewBooking(prev => ({ ...prev, paymentMethod: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select payment method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cash">Cash</SelectItem>
                        <SelectItem value="momo-mtn">MTN Mobile Money</SelectItem>
                        <SelectItem value="momo-airtel">Airtel Money</SelectItem>
                        <SelectItem value="card">Credit/Debit Card</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button onClick={handleCreateBooking} className="w-full md:w-auto">
                  Create Booking
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bookings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Customer Bookings</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {customerBookings.map((booking) => (
                    <div key={booking.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold">{booking.customer}</h3>
                          <p className="text-sm text-gray-600">Booking #{booking.id}</p>
                        </div>
                        <Badge variant={booking.status === 'confirmed' ? 'default' : 'secondary'}>
                          {booking.status}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Route:</span> {booking.route}
                        </div>
                        <div>
                          <span className="font-medium">Amount:</span> {booking.amount}
                        </div>
                        <div>
                          <span className="font-medium">Date:</span> {booking.date}
                        </div>
                      </div>
                      <div className="flex space-x-2 mt-4">
                        <Button size="sm" variant="outline">Edit</Button>
                        <Button size="sm" variant="outline">
                          <Phone className="h-4 w-4 mr-1" />
                          Call
                        </Button>
                        <Button size="sm" variant="outline">
                          <Mail className="h-4 w-4 mr-1" />
                          Email
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="search" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Search className="h-5 w-5" />
                  <span>Search Bookings</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex space-x-4 mb-6">
                  <Input
                    placeholder="Search by booking ID, customer name, or phone"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1"
                  />
                  <Button>Search</Button>
                </div>
                <div className="text-gray-600">
                  <p>Enter booking details to search for existing reservations.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AgentDashboard;