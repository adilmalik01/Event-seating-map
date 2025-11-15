import { useState, useEffect } from 'react';

export interface SeatState {
  id: string;
  status: 'available' | 'reserved' | 'sold' | 'held' | 'selected';
}

export const useSeatState = () => {
  const [seatStates, setSeatStates] = useState<Map<string, SeatState>>(new Map());

  useEffect(() => {
    const saved = localStorage.getItem('seatStates');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSeatStates(new Map(parsed));
      } catch (error) {
        console.error('Failed to load seat states:', error);
      }
    }
  }, []);

  useEffect(() => {
    if (seatStates.size > 0) {
      localStorage.setItem('seatStates', JSON.stringify(Array.from(seatStates.entries())));
    }
  }, [seatStates]);

  const getSeatStatus = (seatId: string, defaultStatus: string): string => {
    return seatStates.get(seatId)?.status || defaultStatus;
  };

  const updateSeatStatus = (seatId: string, status: string) => {
    const newStates = new Map(seatStates);
    newStates.set(seatId, { id: seatId, status: status as any });
    setSeatStates(newStates);
  };

  return { getSeatStatus, updateSeatStatus, seatStates };
};
