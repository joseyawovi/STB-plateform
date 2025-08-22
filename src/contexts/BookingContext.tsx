import React, { createContext, useContext, useState } from 'react';

interface SearchCriteria {
  from: string;
  to: string;
  date: string;
  passengers: number;
  tripType: 'one-way' | 'round-trip';
  returnDate?: string;
}

interface SelectedTrip {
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

interface SelectedSeat {
  seatNumber: string;
  price: number;
  type: 'regular' | 'premium' | 'vip';
}

interface BookingContextType {
  searchCriteria: SearchCriteria | null;
  selectedTrip: SelectedTrip | null;
  selectedSeats: SelectedSeat[];
  totalPrice: number;
  currency: string;
  setSearchCriteria: (criteria: SearchCriteria) => void;
  setSelectedTrip: (trip: SelectedTrip) => void;
  addSeat: (seat: SelectedSeat) => void;
  removeSeat: (seatNumber: string) => void;
  clearBooking: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [searchCriteria, setSearchCriteria] = useState<SearchCriteria | null>(null);
  const [selectedTrip, setSelectedTrip] = useState<SelectedTrip | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<SelectedSeat[]>([]);

  const addSeat = (seat: SelectedSeat) => {
    setSelectedSeats(prev => [...prev, seat]);
  };

  const removeSeat = (seatNumber: string) => {
    setSelectedSeats(prev => prev.filter(seat => seat.seatNumber !== seatNumber));
  };

  const clearBooking = () => {
    setSearchCriteria(null);
    setSelectedTrip(null);
    setSelectedSeats([]);
  };

  const totalPrice = selectedSeats.reduce((total, seat) => total + seat.price, 0);
  const currency = selectedTrip?.currency || 'UGX';

  return (
    <BookingContext.Provider value={{
      searchCriteria,
      selectedTrip,
      selectedSeats,
      totalPrice,
      currency,
      setSearchCriteria,
      setSelectedTrip,
      addSeat,
      removeSeat,
      clearBooking
    }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (undefined === context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};