import { useState, useEffect } from 'react';

export interface Seat {
  id: string;
  section: string;
  row: string;
  x: number;
  y: number;
  priceTier: string;
  status: 'available' | 'reserved' | 'sold' | 'held' | 'selected';
}

export interface SeatSelectionState {
  selectedSeats: Seat[];
  selectSeat: (seat: Seat) => void;
  deselectSeat: (seatId: string) => void;
  clearSelection: () => void;
  isSeatSelected: (seatId: string) => boolean;
}

export const useSeatSelection = (maxSeats: number = 8): SeatSelectionState => {
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('selectedSeats');
    if (saved) {
      try {
        setSelectedSeats(JSON.parse(saved));
      } catch (error) {
        console.error('Failed to load selected seats:', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('selectedSeats', JSON.stringify(selectedSeats));
  }, [selectedSeats]);

  const selectSeat = (seat: Seat) => {
    if (selectedSeats.find(s => s.id === seat.id)) {
      return; 
    }
    if (selectedSeats.length < maxSeats) {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const deselectSeat = (seatId: string) => {
    setSelectedSeats(selectedSeats.filter(s => s.id !== seatId));
  };

  const clearSelection = () => {
    setSelectedSeats([]);
  };

  const isSeatSelected = (seatId: string) => {
    return selectedSeats.some(s => s.id === seatId);
  };

  return {
    selectedSeats,
    selectSeat,
    deselectSeat,
    clearSelection,
    isSeatSelected,
  };
};
