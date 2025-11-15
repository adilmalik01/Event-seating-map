import React from 'react';
import { Seat as SeatType } from '@/hooks/use-seat-selection';
import { cn } from '@/lib/utils';

interface SeatProps {
  seat: SeatType;
  isSelected: boolean;
  onSelect: (seat: SeatType) => void;
  price: Record<string, number>;
  disabled?: boolean;
}

export const Seat: React.FC<SeatProps> = ({ seat, isSelected, onSelect, disabled, price }) => {
  const getStatusColor = () => {
    if (isSelected) return 'bg-primary-light hover:bg-primary text-white';
    if (seat.status === 'available') return 'bg-success hover:bg-emerald-600 text-white shadow-sm';
    if (seat.status === 'reserved') return 'bg-accent hover:bg-amber-600 text-white shadow-sm';
    if (seat.status === 'sold') return 'bg-warning hover:bg-red-600 text-white shadow-sm';
    if (seat.status === 'held') return 'bg-orange-400 hover:bg-orange-500 text-white shadow-sm';
    return 'bg-neutral-300';
  };

  const isClickable = seat.status === 'available' || isSelected;

  return (
    <button
      onClick={() => {
        if (!isClickable) return;   
        onSelect(seat);
      }}
      aria-label={`Seat ${seat.id} - ${seat.section} Section Row ${seat.row} - ${seat.status} - $${seat.priceTier}`}
      aria-pressed={isSelected}
      className={cn(
        'w-9 h-9 md:w-11 md:h-11 rounded-md transition-all duration-200 font-semibold text-xs',
        getStatusColor(),
        isClickable ? 'cursor-pointer hover:shadow-md hover:scale-105' : 'cursor-not-allowed opacity-60',
        isSelected ? 'ring-2 ring-offset-2 ring-primary-light shadow-lg scale-110' : '',
        'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-light'
      )}
      title={
        isClickable
          ? `Seat: ${seat.id} | Status: ${seat.status} | Price: $${price[seat.priceTier]}`
          : `Status: ${seat.status}`
      }

    >
      <span className="sr-only">{seat.id}</span>
    </button>
  );

};
