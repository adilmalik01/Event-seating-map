'use client';

import React, { useState, useEffect } from 'react';
import { Seat as SeatType, SeatSelectionState } from '@/hooks/use-seat-selection';
import { Seat } from './seat';
import { Card } from '@/components/ui/card';
import { Info } from 'lucide-react';

interface SeatMapProps {
  seats: SeatType[];
  seatSelection: SeatSelectionState;
  pricing: Record<string, number>;
}

export const SeatMap: React.FC<SeatMapProps> = ({ seats, seatSelection, pricing }) => {
  const [seatDetails, setSeatDetails] = useState<SeatType | null>(null);

  const seatsByRow = seats.reduce(
    (acc, seat) => {
      const key = `${seat.section}-${seat.row}`;
      if (!acc[key]) {
        acc[key] = [];
      }
      acc[key].push(seat);
      return acc;
    },
    {} as Record<string, SeatType[]>
  );

  const sortedRows = Object.entries(seatsByRow).sort();

  const handleSeatClick = (seat: SeatType) => {
    setSeatDetails(seat);
    if (seatSelection.isSeatSelected(seat.id)) {
      seatSelection.deselectSeat(seat.id);
    } else if (seat.status === 'available') {
      seatSelection.selectSeat(seat);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-linear-to-b from-primary-dark via-primary to-primary-light text-white py-4 text-center font-bold rounded-lg shadow-lg">
        <div className="text-sm tracking-widest opacity-90">THE STAGE</div>
        <div className="text-lg mt-1">🎤 Performance Area</div>
      </div>

      <Card className="p-6 md:p-8 overflow-x-auto shadow-lg border-0">
        <div className="space-y-5">
          {sortedRows.map(([rowKey, rowSeats]) => {
            const [section, row] = rowKey.split('-');
            return (
              <div key={rowKey} className="space-y-1">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold text-neutral-dark bg-neutral-light px-3 py-1 rounded-md min-w-fit">
                    {section}{row}
                  </span>
                  <div className="flex gap-2 overflow-x-auto md:grid md:grid-cols-8 md:gap-4 md:overflow-x-visible p-2">
                    {rowSeats
                      .sort((a, b) => a.id.localeCompare(b.id))
                      .map((seat) => (
                        <Seat
                          key={seat.id}
                          seat={seat}
                          price={pricing}
                          isSelected={seatSelection.isSeatSelected(seat.id)}
                          onSelect={handleSeatClick}
                          disabled={
                            seatSelection.selectedSeats.length >= 8 &&
                            !seatSelection.isSeatSelected(seat.id)
                          }
                        />
                      ))}
                  </div>


                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <Card className="p-6 shadow-lg border-0">
        <h3 className="font-bold text-neutral-dark mb-4 flex items-center gap-2">
          <Info size={18} />
          Seat Legend
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { color: 'bg-success', label: 'Available' },
            { color: 'bg-primary-light', label: 'Selected' },
            { color: 'bg-accent', label: 'Reserved' },
            { color: 'bg-orange-400', label: 'Held' },
            { color: 'bg-warning', label: 'Sold' },
          ].map(({ color, label }) => (
            <div key={label} className="flex items-center gap-2">
              <div className={`w-6 h-6 rounded-md ${color}`} />
              <span className="text-sm font-medium text-neutral-dark">{label}</span>
            </div>
          ))}
        </div>
      </Card>

      {seatDetails && (
        <Card className="p-6 border-l-4 border-primary-light shadow-lg bg-blue-50">
          <h3 className="font-bold text-neutral-dark mb-3 text-lg">Seat Details</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-neutral-dark">ID:</span>
              <span className="font-bold text-neutral-dark">{seatDetails.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-dark">Section:</span>
              <span className="font-bold text-neutral-dark">{seatDetails.section}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-dark">Row:</span>
              <span className="font-bold text-neutral-dark">{seatDetails.row}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-dark">Price:</span>
              <span className="font-bold text-primary">${pricing[seatDetails.priceTier] || 0}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-gray-200">
              <span className="text-neutral-dark">Status:</span>
              <span className="capitalize font-bold text-primary">{seatDetails.status}</span>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};
