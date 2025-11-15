'use client';

import React from 'react';
import { Seat } from '@/hooks/use-seat-selection';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, Ticket } from 'lucide-react';

interface SelectedSeatsPanelProps {
  selectedSeats: Seat[];
  pricing: Record<string, number>;
  onRemoveSeat: (seatId: string) => void;
  onClearAll: () => void;
}

export const SelectedSeatsPanel: React.FC<SelectedSeatsPanelProps> = ({
  selectedSeats,
  pricing,
  onRemoveSeat,
  onClearAll,
}) => {
  const totalPrice = selectedSeats.reduce(
    (sum, seat) => sum + (pricing[seat.priceTier] || 0),
    0
  );

  return (
    <Card className="sticky top-4 p-6 h-fit shadow-xl border-0 bg-white">
      <div className="flex items-center gap-2 mb-4">
        <Ticket className="text-primary-light" size={24} />
        <h2 className="font-bold text-xl text-neutral-dark">Your Order</h2>
      </div>

      <div className="space-y-2 mb-4">
        {selectedSeats.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-text-muted text-sm">No seats selected yet</p>
            <p className="text-xs text-text-muted mt-1">Select up to 8 seats to begin</p>
          </div>
        ) : (
          <>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
              {selectedSeats.map((seat) => (
                <div
                  key={seat.id}
                  className="flex items-center justify-between bg-gradient-to-r from-blue-50 to-transparent p-3 rounded-md border border-blue-100 hover:border-primary-light transition-all"
                >
                  <div className="flex-1">
                    <p className="font-bold text-sm text-neutral-dark">{seat.id}</p>
                    <p className="text-xs text-text-muted">
                      {seat.section}{seat.row} • {seat.priceTier.charAt(0).toUpperCase() + seat.priceTier.slice(1)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-primary-light text-sm">${pricing[seat.priceTier] || 0}</span>
                    <button
                      onClick={() => onRemoveSeat(seat.id)}
                      aria-label={`Remove seat ${seat.id}`}
                      className="p-1 rounded hover:bg-red-100 text-warning transition-colors"
                    >
                      <X size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="border-t-2 border-b-2 border-neutral-light py-4 mb-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-text-muted">Seats:</span>
          <span className="font-bold text-neutral-dark">{selectedSeats.length}/8</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-text-muted">Subtotal:</span>
          <span className="font-bold text-neutral-dark">${totalPrice}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-text-muted">Fees:</span>
          <span className="font-bold text-neutral-dark">${Math.round(totalPrice * 0.1)}</span>
        </div>
        <div className="flex justify-between text-lg font-bold pt-2 border-t border-neutral-light">
          <span className="text-neutral-dark">Total:</span>
          <span className="text-primary-light">${Math.round(totalPrice * 1.1)}</span>
        </div>
      </div>

      <div className="space-y-2">
        <Button
          className="w-full bg-primary-light hover:bg-primary text-white font-bold py-2 rounded-md transition-all"
          disabled={selectedSeats.length === 0}
        >
          Complete Purchase
        </Button>
        {selectedSeats.length > 0 && (
          <Button
            variant="outline"
            className="w-full border-neutral-light hover:bg-neutral-light font-medium"
            onClick={onClearAll}
          >
            Clear Selection
          </Button>
        )}
      </div>

      {selectedSeats.length > 0 && (
        <p className="text-xs text-text-muted text-center mt-4 pt-4 border-t border-neutral-light">
          Your selection expires in 10 minutes
        </p>
      )}
    </Card>
  );
};
