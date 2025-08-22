import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useBooking } from '@/contexts/BookingContext';
import { ArrowRight, User, Crown, Star } from 'lucide-react';

const SeatSelection = () => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const { selectedTrip, selectedSeats, addSeat, removeSeat } = useBooking();
  const [busLayout] = useState({
    rows: 12,
    seatsPerRow: 4,
    layout: 'AB_CD', // A and B on left, C and D on right
    occupiedSeats: ['1A', '1B', '3C', '5D', '7A', '9B', '11C'],
    premiumSeats: ['1A', '1B', '1C', '1D', '2A', '2B', '2C', '2D'],
    vipSeats: ['12A', '12B', '12C', '12D']
  });

  const getSeatType = (seatNumber: string) => {
    if (busLayout.vipSeats.includes(seatNumber)) return 'vip';
    if (busLayout.premiumSeats.includes(seatNumber)) return 'premium';
    return 'regular';
  };

  const getSeatPrice = (seatType: string) => {
    const basePrice = selectedTrip?.price || 65000;
    switch (seatType) {
      case 'vip': return basePrice * 1.5;
      case 'premium': return basePrice * 1.2;
      default: return basePrice;
    }
  };

  const getSeatIcon = (seatType: string) => {
    switch (seatType) {
      case 'vip': return <Crown className="h-3 w-3" />;
      case 'premium': return <Star className="h-3 w-3" />;
      default: return <User className="h-3 w-3" />;
    }
  };

  const isSeatOccupied = (seatNumber: string) => {
    return busLayout.occupiedSeats.includes(seatNumber);
  };

  const isSeatSelected = (seatNumber: string) => {
    return selectedSeats.some(seat => seat.seatNumber === seatNumber);
  };

  const handleSeatClick = (seatNumber: string) => {
    if (isSeatOccupied(seatNumber)) return;

    if (isSeatSelected(seatNumber)) {
      removeSeat(seatNumber);
    } else {
      const seatType = getSeatType(seatNumber);
      const price = getSeatPrice(seatType);
      addSeat({ seatNumber, price, type: seatType as 'regular' | 'premium' | 'vip' });
    }
  };

  const getSeatClassName = (seatNumber: string) => {
    const baseClass = "w-8 h-8 rounded border-2 flex items-center justify-center text-xs cursor-pointer transition-colors";
    
    if (isSeatOccupied(seatNumber)) {
      return `${baseClass} bg-gray-300 border-gray-400 cursor-not-allowed text-gray-500`;
    }
    
    if (isSeatSelected(seatNumber)) {
      return `${baseClass} bg-blue-600 border-blue-700 text-white`;
    }

    const seatType = getSeatType(seatNumber);
    switch (seatType) {
      case 'vip':
        return `${baseClass} bg-purple-100 border-purple-300 text-purple-700 hover:bg-purple-200`;
      case 'premium':
        return `${baseClass} bg-yellow-100 border-yellow-300 text-yellow-700 hover:bg-yellow-200`;
      default:
        return `${baseClass} bg-green-100 border-green-300 text-green-700 hover:bg-green-200`;
    }
  };

  const handleProceedToCheckout = () => {
    if (selectedSeats.length > 0) {
      navigate('/checkout');
    }
  };

  if (!selectedTrip) {
    navigate('/');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Bus Layout */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Select Your Seats</span>
                  <Badge variant="outline">{selectedTrip.busType}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Bus Front */}
                <div className="mb-4 text-center">
                  <div className="w-16 h-8 bg-gray-700 rounded-t-full mx-auto flex items-center justify-center text-white text-xs">
                    Driver
                  </div>
                </div>

                {/* Seat Layout */}
                <div className="space-y-2">
                  {Array.from({ length: busLayout.rows }, (_, rowIndex) => {
                    const rowNumber = rowIndex + 1;
                    return (
                      <div key={rowNumber} className="flex items-center justify-center space-x-8">
                        {/* Left side seats (A, B) */}
                        <div className="flex space-x-1">
                          {['A', 'B'].map(letter => {
                            const seatNumber = `${rowNumber}${letter}`;
                            return (
                              <div
                                key={seatNumber}
                                className={getSeatClassName(seatNumber)}
                                onClick={() => handleSeatClick(seatNumber)}
                                title={`Seat ${seatNumber} - ${getSeatType(seatNumber)} (${getSeatPrice(getSeatType(seatNumber)).toLocaleString()} ${selectedTrip.currency})`}
                              >
                                {getSeatIcon(getSeatType(seatNumber))}
                              </div>
                            );
                          })}
                        </div>

                        {/* Row number */}
                        <div className="w-8 text-center text-sm font-medium text-gray-500">
                          {rowNumber}
                        </div>

                        {/* Right side seats (C, D) */}
                        <div className="flex space-x-1">
                          {['C', 'D'].map(letter => {
                            const seatNumber = `${rowNumber}${letter}`;
                            return (
                              <div
                                key={seatNumber}
                                className={getSeatClassName(seatNumber)}
                                onClick={() => handleSeatClick(seatNumber)}
                                title={`Seat ${seatNumber} - ${getSeatType(seatNumber)} (${getSeatPrice(getSeatType(seatNumber)).toLocaleString()} ${selectedTrip.currency})`}
                              >
                                {getSeatIcon(getSeatType(seatNumber))}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Legend */}
                <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-green-100 border-2 border-green-300 rounded"></div>
                    <span>Regular</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-yellow-100 border-2 border-yellow-300 rounded"></div>
                    <span>Premium</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-purple-100 border-2 border-purple-300 rounded"></div>
                    <span>VIP</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-blue-600 border-2 border-blue-700 rounded"></div>
                    <span>Selected</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-gray-300 border-2 border-gray-400 rounded"></div>
                    <span>Occupied</span>
                  </div>
                </div>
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
                    <div>{selectedTrip.from} → {selectedTrip.to}</div>
                    <div>{selectedTrip.departure} - {selectedTrip.arrival}</div>
                  </div>
                </div>

                {/* Selected Seats */}
                {selectedSeats.length > 0 && (
                  <div className="space-y-2">
                    <h5 className="font-medium">Selected Seats</h5>
                    {selectedSeats.map((seat, index) => (
                      <div key={index} className="flex justify-between items-center text-sm">
                        <span>Seat {seat.seatNumber} ({seat.type})</span>
                        <span>{seat.price.toLocaleString()} {selectedTrip.currency}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Total */}
                {selectedSeats.length > 0 && (
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center font-semibold">
                      <span>Total Amount</span>
                      <span className="text-lg text-blue-600">
                        {selectedSeats.reduce((total, seat) => total + seat.price, 0).toLocaleString()} {selectedTrip.currency}
                      </span>
                    </div>
                  </div>
                )}

                {/* Action Button */}
                <Button 
                  onClick={handleProceedToCheckout}
                  className="w-full"
                  disabled={selectedSeats.length === 0}
                >
                  Proceed to Checkout
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>

                {selectedSeats.length === 0 && (
                  <p className="text-sm text-gray-500 text-center">
                    Please select at least one seat to continue
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;