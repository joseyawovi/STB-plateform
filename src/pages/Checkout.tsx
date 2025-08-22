import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useBooking } from '@/contexts/BookingContext';
import { useAuth } from '@/contexts/AuthContext';
import { CreditCard, Smartphone, DollarSign, CheckCircle, User, Mail, Phone } from 'lucide-react';
import { toast } from 'sonner';

const Checkout = () => {
  const navigate = useNavigate();
  const { selectedTrip, selectedSeats, totalPrice, currency, clearBooking } = useBooking();
  const { user } = useAuth();
  const [paymentMethod, setPaymentMethod] = useState('momo-mtn');
  const [processing, setProcessing] = useState(false);
  
  // Passenger details
  const [passengerDetails, setPassengerDetails] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    idNumber: '',
    emergencyContact: '',
    specialRequests: ''
  });

  // Payment details
  const [paymentDetails, setPaymentDetails] = useState({
    momoNumber: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
    paypalEmail: ''
  });

  const handlePayment = async () => {
    setProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Mock payment success
    toast.success('Payment successful! Your booking has been confirmed.');
    
    // Generate booking reference
    const bookingRef = `EAB${Date.now().toString().slice(-6)}`;
    
    // Store booking in localStorage (in real app, send to backend)
    const booking = {
      id: bookingRef,
      trip: selectedTrip,
      seats: selectedSeats,
      passenger: passengerDetails,
      totalAmount: totalPrice,
      currency,
      paymentMethod,
      status: 'confirmed',
      bookingDate: new Date().toISOString(),
      qrCode: `EAB-${bookingRef}-${Date.now()}`
    };
    
    const existingBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    existingBookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(existingBookings));
    
    clearBooking();
    setProcessing(false);
    
    // Redirect to dashboard with success message
    navigate('/dashboard?booking=' + bookingRef);
  };

  if (!selectedTrip || selectedSeats.length === 0) {
    navigate('/');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Passenger Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-5 w-5" />
                  <span>Passenger Details</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={passengerDetails.name}
                      onChange={(e) => setPassengerDetails(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Enter full name as on ID"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={passengerDetails.email}
                      onChange={(e) => setPassengerDetails(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="Enter email address"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      value={passengerDetails.phone}
                      onChange={(e) => setPassengerDetails(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="+256 700 000 000"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="idNumber">ID/Passport Number *</Label>
                    <Input
                      id="idNumber"
                      value={passengerDetails.idNumber}
                      onChange={(e) => setPassengerDetails(prev => ({ ...prev, idNumber: e.target.value }))}
                      placeholder="National ID or Passport"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emergencyContact">Emergency Contact</Label>
                    <Input
                      id="emergencyContact"
                      value={passengerDetails.emergencyContact}
                      onChange={(e) => setPassengerDetails(prev => ({ ...prev, emergencyContact: e.target.value }))}
                      placeholder="+256 700 000 000"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="specialRequests">Special Requests</Label>
                  <Textarea
                    id="specialRequests"
                    value={passengerDetails.specialRequests}
                    onChange={(e) => setPassengerDetails(prev => ({ ...prev, specialRequests: e.target.value }))}
                    placeholder="Any special requirements or requests"
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CreditCard className="h-5 w-5" />
                  <span>Payment Method</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs value={paymentMethod} onValueChange={setPaymentMethod}>
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="momo-mtn" className="flex items-center space-x-2">
                      <Smartphone className="h-4 w-4" />
                      <span>MTN MoMo</span>
                    </TabsTrigger>
                    <TabsTrigger value="momo-airtel" className="flex items-center space-x-2">
                      <Smartphone className="h-4 w-4" />
                      <span>Airtel Money</span>
                    </TabsTrigger>
                    <TabsTrigger value="paypal" className="flex items-center space-x-2">
                      <DollarSign className="h-4 w-4" />
                      <span>PayPal</span>
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="momo-mtn" className="space-y-4 mt-4">
                    <div className="flex items-center space-x-2 p-4 bg-yellow-50 rounded-lg">
                      <div className="w-8 h-8 bg-yellow-400 rounded flex items-center justify-center text-xs font-bold">MTN</div>
                      <div>
                        <h4 className="font-medium">MTN Mobile Money</h4>
                        <p className="text-sm text-gray-600">Pay securely with your MTN Mobile Money account</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="mtnNumber">MTN Mobile Money Number</Label>
                      <Input
                        id="mtnNumber"
                        value={paymentDetails.momoNumber}
                        onChange={(e) => setPaymentDetails(prev => ({ ...prev, momoNumber: e.target.value }))}
                        placeholder="0700 000 000"
                      />
                    </div>
                  </TabsContent>

                  <TabsContent value="momo-airtel" className="space-y-4 mt-4">
                    <div className="flex items-center space-x-2 p-4 bg-red-50 rounded-lg">
                      <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center text-xs font-bold text-white">AIRTEL</div>
                      <div>
                        <h4 className="font-medium">Airtel Money</h4>
                        <p className="text-sm text-gray-600">Pay securely with your Airtel Money account</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="airtelNumber">Airtel Money Number</Label>
                      <Input
                        id="airtelNumber"
                        value={paymentDetails.momoNumber}
                        onChange={(e) => setPaymentDetails(prev => ({ ...prev, momoNumber: e.target.value }))}
                        placeholder="0750 000 000"
                      />
                    </div>
                  </TabsContent>

                  <TabsContent value="paypal" className="space-y-4 mt-4">
                    <div className="flex items-center space-x-2 p-4 bg-blue-50 rounded-lg">
                      <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-xs font-bold text-white">PP</div>
                      <div>
                        <h4 className="font-medium">PayPal</h4>
                        <p className="text-sm text-gray-600">Pay securely with your PayPal account</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="paypalEmail">PayPal Email</Label>
                      <Input
                        id="paypalEmail"
                        type="email"
                        value={paymentDetails.paypalEmail}
                        onChange={(e) => setPaymentDetails(prev => ({ ...prev, paypalEmail: e.target.value }))}
                        placeholder="your@email.com"
                      />
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary */}
          <div>
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Trip Details */}
                <div className="space-y-2">
                  <h4 className="font-semibold">{selectedTrip.operator}</h4>
                  <div className="text-sm text-gray-600">
                    <div>{selectedTrip.from}</div>
                    <div>↓</div>
                    <div>{selectedTrip.to}</div>
                  </div>
                  <div className="text-sm">
                    <div>Departure: {selectedTrip.departure}</div>
                    <div>Arrival: {selectedTrip.arrival}</div>
                  </div>
                </div>

                <Separator />

                {/* Selected Seats */}
                <div className="space-y-2">
                  <h5 className="font-medium">Selected Seats</h5>
                  {selectedSeats.map((seat, index) => (
                    <div key={index} className="flex justify-between items-center text-sm">
                      <div>
                        <span>Seat {seat.seatNumber}</span>
                        <Badge variant="outline" className="ml-2 text-xs">{seat.type}</Badge>
                      </div>
                      <span>{seat.price.toLocaleString()} {currency}</span>
                    </div>
                  ))}
                </div>

                <Separator />

                {/* Total */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>{totalPrice.toLocaleString()} {currency}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Service Fee</span>
                    <span>0 {currency}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-lg border-t pt-2">
                    <span>Total Amount</span>
                    <span className="text-blue-600">{totalPrice.toLocaleString()} {currency}</span>
                  </div>
                </div>

                {/* Payment Button */}
                <Button 
                  onClick={handlePayment}
                  className="w-full"
                  disabled={processing || !passengerDetails.name || !passengerDetails.email || !passengerDetails.phone || !passengerDetails.idNumber}
                >
                  {processing ? (
                    <div className="flex items-center space-x-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Processing Payment...</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4" />
                      <span>Complete Payment</span>
                    </div>
                  )}
                </Button>

                <p className="text-xs text-gray-500 text-center">
                  By completing this booking, you agree to our Terms & Conditions and Privacy Policy.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;