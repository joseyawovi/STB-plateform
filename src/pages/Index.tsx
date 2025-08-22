import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Badge } from '@/components/ui/badge';
import { useBooking } from '@/contexts/BookingContext';
import { CalendarIcon, MapPin, Clock, Shield, Wifi, Coffee, Star } from 'lucide-react';
import { format } from 'date-fns';

const Index = () => {
  const navigate = useNavigate();
  const { setSearchCriteria } = useBooking();
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState<Date>();
  const [passengers, setPassengers] = useState('1');
  const [tripType, setTripType] = useState<'one-way' | 'round-trip'>('one-way');
  const [returnDate, setReturnDate] = useState<Date>();

  const cities = [
    'Kampala, Uganda',
    'Nairobi, Kenya',
    'Kigali, Rwanda',
    'Dar es Salaam, Tanzania',
    'Mbarara, Uganda',
    'Entebbe, Uganda',
    'Jinja, Uganda',
    'Mombasa, Kenya',
    'Bujumbura, Burundi'
  ];

  const handleSearch = () => {
    if (from && to && date) {
      setSearchCriteria({
        from,
        to,
        date: format(date, 'yyyy-MM-dd'),
        passengers: parseInt(passengers),
        tripType,
        returnDate: returnDate ? format(returnDate, 'yyyy-MM-dd') : undefined
      });
      navigate('/search');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Travel Across <span className="text-blue-600">East Africa</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Book your bus journey across Uganda, Kenya, Tanzania, Rwanda and beyond. 
            Safe, comfortable, and affordable travel with trusted operators.
          </p>

          {/* Search Form */}
          <Card className="max-w-4xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Find Your Journey</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Trip Type */}
              <div className="flex justify-center space-x-4">
                <Button 
                  variant={tripType === 'one-way' ? 'default' : 'outline'}
                  onClick={() => setTripType('one-way')}
                >
                  One Way
                </Button>
                <Button 
                  variant={tripType === 'round-trip' ? 'default' : 'outline'}
                  onClick={() => setTripType('round-trip')}
                >
                  Round Trip
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* From */}
                <div className="space-y-2">
                  <Label htmlFor="from">From</Label>
                  <Select value={from} onValueChange={setFrom}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select departure city" />
                    </SelectTrigger>
                    <SelectContent>
                      {cities.map((city) => (
                        <SelectItem key={city} value={city}>
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4" />
                            <span>{city}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* To */}
                <div className="space-y-2">
                  <Label htmlFor="to">To</Label>
                  <Select value={to} onValueChange={setTo}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select destination city" />
                    </SelectTrigger>
                    <SelectContent>
                      {cities.filter(city => city !== from).map((city) => (
                        <SelectItem key={city} value={city}>
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4" />
                            <span>{city}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Departure Date */}
                <div className="space-y-2">
                  <Label>Departure Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, 'PPP') : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        disabled={(date) => date < new Date()}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                {/* Passengers */}
                <div className="space-y-2">
                  <Label htmlFor="passengers">Passengers</Label>
                  <Select value={passengers} onValueChange={setPassengers}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6].map((num) => (
                        <SelectItem key={num} value={num.toString()}>
                          {num} {num === 1 ? 'Passenger' : 'Passengers'}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Return Date for Round Trip */}
              {tripType === 'round-trip' && (
                <div className="max-w-xs mx-auto">
                  <Label>Return Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {returnDate ? format(returnDate, 'PPP') : <span>Pick return date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={returnDate}
                        onSelect={setReturnDate}
                        disabled={(date) => date < (date || new Date())}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              )}

              <Button 
                onClick={handleSearch} 
                size="lg" 
                className="w-full md:w-auto mx-auto block"
                disabled={!from || !to || !date}
              >
                Search Buses
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose EastAfricaBus?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 text-center">
                <Shield className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Safe & Secure</h3>
                <p className="text-gray-600">
                  Licensed operators with certified drivers and well-maintained vehicles for your safety.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Clock className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">On-Time Service</h3>
                <p className="text-gray-600">
                  Punctual departures and arrivals with real-time tracking and updates.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Star className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Comfort & Amenities</h3>
                <p className="text-gray-600">
                  Air conditioning, Wi-Fi, charging ports, and refreshments for a pleasant journey.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Popular Routes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { from: 'Kampala', to: 'Nairobi', price: '75,000 UGX', duration: '12h', flag: '🇺🇬→🇰🇪' },
              { from: 'Kampala', to: 'Kigali', price: '45,000 UGX', duration: '8h', flag: '🇺🇬→🇷🇼' },
              { from: 'Nairobi', to: 'Dar es Salaam', price: '12,000 KES', duration: '10h', flag: '🇰🇪→🇹🇿' },
              { from: 'Kampala', to: 'Mbarara', price: '25,000 UGX', duration: '4h', flag: '🇺🇬→🇺🇬' },
              { from: 'Entebbe', to: 'Jinja', price: '15,000 UGX', duration: '2h', flag: '🇺🇬→🇺🇬' },
              { from: 'Kigali', to: 'Bujumbura', price: '8,000 RWF', duration: '3h', flag: '🇷🇼→🇧🇮' }
            ].map((route, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-semibold text-lg">{route.from} → {route.to}</h3>
                      <p className="text-sm text-gray-600">{route.flag}</p>
                    </div>
                    <Badge variant="secondary">{route.duration}</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-blue-600">{route.price}</span>
                    <Button size="sm">Book Now</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Partners */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Secure Payment Options</h2>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="flex items-center space-x-2">
              <div className="w-12 h-8 bg-yellow-400 rounded flex items-center justify-center text-xs font-bold">MTN</div>
              <span>Mobile Money</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-12 h-8 bg-red-600 rounded flex items-center justify-center text-xs font-bold text-white">AIRTEL</div>
              <span>Money</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-12 h-8 bg-blue-600 rounded flex items-center justify-center text-xs font-bold text-white">PAYPAL</div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-12 h-8 bg-blue-800 rounded flex items-center justify-center text-xs font-bold text-white">VISA</div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-12 h-8 bg-red-600 rounded flex items-center justify-center text-xs font-bold text-white">MC</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;