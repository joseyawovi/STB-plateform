import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useBooking } from '@/contexts/BookingContext';
import { Clock, MapPin, Users, Wifi, Coffee, Plug, Star } from 'lucide-react';

const SearchResults = () => {
  const navigate = useNavigate();
  const { searchCriteria, setSelectedTrip } = useBooking();
  const [sortBy, setSortBy] = useState('price');
  const [filterBy, setFilterBy] = useState('all');

  // Mock data - replace with actual API call
  const [trips] = useState([
    {
      id: '1',
      operator: 'Swift Safaris',
      from: 'Kampala, Uganda',
      to: 'Nairobi, Kenya',
      departure: '08:00',
      arrival: '20:00',
      price: 75000,
      currency: 'UGX',
      busType: 'Luxury Coach',
      amenities: ['AC', 'WiFi', 'Charging Port', 'Meals'],
      availableSeats: 12,
      rating: 4.5,
      duration: '12h',
      stops: 2
    },
    {
      id: '2',
      operator: 'Gateway Bus Services',
      from: 'Kampala, Uganda',
      to: 'Nairobi, Kenya',
      departure: '14:00',
      arrival: '02:00+1',
      price: 65000,
      currency: 'UGX',
      busType: 'Standard Coach',
      amenities: ['AC', 'Charging Port'],
      availableSeats: 8,
      rating: 4.2,
      duration: '12h',
      stops: 3
    },
    {
      id: '3',
      operator: 'Modern Coast',
      from: 'Kampala, Uganda',
      to: 'Nairobi, Kenya',
      departure: '22:00',
      arrival: '10:00+1',
      price: 70000,
      currency: 'UGX',
      busType: 'VIP Coach',
      amenities: ['AC', 'WiFi', 'Charging Port', 'Entertainment', 'Blanket'],
      availableSeats: 5,
      rating: 4.7,
      duration: '12h',
      stops: 1
    }
  ]);

  useEffect(() => {
    if (!searchCriteria) {
      navigate('/');
    }
  }, [searchCriteria, navigate]);

  const handleSelectTrip = (trip: typeof trips[0]) => {
    setSelectedTrip(trip);
    navigate(`/seats/${trip.id}`);
  };

  const getAmenityIcon = (amenity: string) => {
    const icons: { [key: string]: React.ReactNode } = {
      'AC': <span className="text-blue-500">❄️</span>,
      'WiFi': <Wifi className="h-4 w-4 text-blue-500" />,
      'Charging Port': <Plug className="h-4 w-4 text-yellow-500" />,
      'Meals': <Coffee className="h-4 w-4 text-brown-500" />,
      'Entertainment': <span className="text-purple-500">📺</span>,
      'Blanket': <span className="text-gray-500">🛏️</span>
    };
    return icons[amenity] || <span>✓</span>;
  };

  if (!searchCriteria) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Summary */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
              <div>
                <h1 className="text-2xl font-bold mb-2">Available Buses</h1>
                <div className="flex items-center space-x-4 text-gray-600">
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span>{searchCriteria.from} → {searchCriteria.to}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{searchCriteria.date}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>{searchCriteria.passengers} passenger{searchCriteria.passengers > 1 ? 's' : ''}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-4">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="price">Price</SelectItem>
                    <SelectItem value="departure">Departure</SelectItem>
                    <SelectItem value="duration">Duration</SelectItem>
                    <SelectItem value="rating">Rating</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={filterBy} onValueChange={setFilterBy}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Buses</SelectItem>
                    <SelectItem value="luxury">Luxury</SelectItem>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="vip">VIP</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Trip Results */}
        <div className="space-y-4">
          {trips.map((trip) => (
            <Card key={trip.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                  {/* Operator & Rating */}
                  <div>
                    <h3 className="font-semibold text-lg">{trip.operator}</h3>
                    <div className="flex items-center space-x-1 mt-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-gray-600">{trip.rating}</span>
                    </div>
                    <Badge variant="outline" className="mt-2">{trip.busType}</Badge>
                  </div>

                  {/* Time & Route */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-center">
                        <div className="text-xl font-bold">{trip.departure}</div>
                        <div className="text-sm text-gray-600">Departure</div>
                      </div>
                      <div className="flex-1 text-center">
                        <div className="text-sm text-gray-600">{trip.duration}</div>
                        <div className="border-t border-gray-300 my-1"></div>
                        <div className="text-xs text-gray-500">{trip.stops} stop{trip.stops > 1 ? 's' : ''}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold">{trip.arrival}</div>
                        <div className="text-sm text-gray-600">Arrival</div>
                      </div>
                    </div>
                  </div>

                  {/* Amenities */}
                  <div>
                    <div className="text-sm text-gray-600 mb-2">Amenities</div>
                    <div className="flex flex-wrap gap-2">
                      {trip.amenities.map((amenity, index) => (
                        <div key={index} className="flex items-center space-x-1 text-xs bg-gray-100 px-2 py-1 rounded">
                          {getAmenityIcon(amenity)}
                          <span>{amenity}</span>
                        </div>
                      ))}
                    </div>
                    <div className="text-sm text-gray-600 mt-2">
                      {trip.availableSeats} seats available
                    </div>
                  </div>

                  {/* Price & Action */}
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-600 mb-2">
                      {trip.price.toLocaleString()} {trip.currency}
                    </div>
                    <div className="text-sm text-gray-600 mb-4">per person</div>
                    <Button 
                      onClick={() => handleSelectTrip(trip)}
                      className="w-full"
                      disabled={trip.availableSeats === 0}
                    >
                      {trip.availableSeats === 0 ? 'Sold Out' : 'Select Seats'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {trips.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <h3 className="text-xl font-semibold mb-2">No buses found</h3>
              <p className="text-gray-600 mb-4">
                Sorry, we couldn't find any buses for your selected route and date.
              </p>
              <Button onClick={() => navigate('/')}>
                Try Different Search
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default SearchResults;