'use client';

import React, { useState, useEffect } from 'react';
import { useSeatSelection, Seat as SeatType } from '@/hooks/use-seat-selection';
import { SeatMap } from '@/components/seat-map';
import { SelectedSeatsPanel } from '@/components/selected-seats-panel';
import { AlertCircle } from 'lucide-react';

interface VenueData {
  event: {
    name: string;
    date: string;
    time: string;
    venue: string;
    location: string;
  };
  sections: Array<{
    id: string;
    name: string;
    rows: Array<{
      number: string;
      seats: SeatType[];
    }>;
  }>;
  pricing: Record<string, number>;
}

export default function Home() {
  const [venueData, setVenueData] = useState<VenueData | null>(null);
  const [allSeats, setAllSeats] = useState<SeatType[]>([]);
  const [loading, setLoading] = useState(true);
  const seatSelection = useSeatSelection(8);

  useEffect(() => {
    const loadVenueData = async () => {
      try {
        const response = await fetch('/venue.json');
        const data: VenueData = await response.json();
        setVenueData(data);

        const seats: SeatType[] = [];
        data.sections.forEach((section) => {
          section.rows.forEach((row) => {
            seats.push(...row.seats);
          });
        });
        setAllSeats(seats);
      } catch (error) {
        console.error('Failed to load venue data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadVenueData();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-neutral-light flex items-center justify-center p-4">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-neutral-light border-t-primary-light mb-4"></div>
          <p className="text-neutral-dark font-semibold text-lg">Loading event...</p>
        </div>
      </main>
    );
  }

  if (!venueData || allSeats.length === 0) {
    return (
      <main className="min-h-screen bg-neutral-light flex items-center justify-center p-4">
        <div className="text-center bg-white p-8 rounded-lg shadow-lg max-w-md">
          <AlertCircle className="text-warning mx-auto mb-4" size={48} />
          <p className="text-neutral-dark font-semibold">Unable to load event</p>
          <p className="text-text-muted text-sm mt-2">Please try refreshing the page</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-neutral-light p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 bg-linear-to-r from-primary-dark to-primary rounded-lg p-6 text-white shadow-lg">
          <h1 className="text-4xl md:text-5xl font-bold mb-2 text-balance">
            {venueData.event.name}
          </h1>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm md:text-base mt-4">
            <div>
              <p className="opacity-90">📅 Date</p>
              <p className="font-bold">{venueData.event.date}</p>
            </div>
            <div>
              <p className="opacity-90">🕖 Time</p>
              <p className="font-bold">{venueData.event.time}</p>
            </div>
            <div>
              <p className="opacity-90">🏢 Venue</p>
              <p className="font-bold">{venueData.event.venue}</p>
            </div>
            <div>
              <p className="opacity-90">📍 Location</p>
              <p className="font-bold">{venueData.event.location}</p>
            </div>
          </div>
        </div>

        <div className="mb-6 bg-blue-50 border-l-4 border-primary-light p-4 rounded">
          <p className="text-sm text-neutral-dark">
            <span className="font-bold">Pro Tip:</span> Your seat selections are saved automatically. Refresh the page and your cart will still be here!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <SeatMap
              seats={allSeats}
              seatSelection={seatSelection}
              pricing={venueData.pricing}
            />
          </div>

          <div className="lg:col-span-1">
            <SelectedSeatsPanel
              selectedSeats={seatSelection.selectedSeats}
              pricing={venueData.pricing}
              onRemoveSeat={seatSelection.deselectSeat}
              onClearAll={seatSelection.clearSelection}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
