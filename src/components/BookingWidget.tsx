import React, { useState } from "react";
import { Calendar, Users, Sparkles } from "lucide-react";

interface BookingWidgetProps {
  onSearchAvailability: (checkIn: string, checkOut: string, guests: number) => void;
}

export default function BookingWidget({ onSearchAvailability }: BookingWidgetProps) {
  // Set default dates: check-in is tomorrow, check-out is 3 days later
  const getTomorrowString = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  };

  const getThreeDaysLaterString = () => {
    const d = new Date();
    d.setDate(d.getDate() + 4);
    return d.toISOString().split("T")[0];
  };

  const [checkIn, setCheckIn] = useState(getTomorrowString());
  const [checkOut, setCheckOut] = useState(getThreeDaysLaterString());
  const [guests, setGuests] = useState(2);
  const [isSearching, setIsSearching] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    setTimeout(() => {
      onSearchAvailability(checkIn, checkOut, guests);
      setIsSearching(false);
    }, 800);
  };

  return (
    <div
      id="booking-widget-container"
      className="w-full max-w-5xl mx-auto bg-ivory/95 backdrop-blur-md border border-charcoal/10 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)] p-6 md:p-8 rounded-none"
    >
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
        {/* Check In */}
        <div className="flex flex-col gap-2 border-b border-charcoal/20 pb-2 focus-within:border-bronze transition-colors duration-300">
          <label className="text-[10px] uppercase tracking-[0.2em] text-bronze font-sans font-semibold flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-bronze stroke-[1.25]" /> Check-In
          </label>
          <input
            id="widget-check-in"
            type="date"
            value={checkIn}
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) => {
              setCheckIn(e.target.value);
              if (e.target.value >= checkOut) {
                const nextDate = new Date(e.target.value);
                nextDate.setDate(nextDate.getDate() + 1);
                setCheckOut(nextDate.toISOString().split("T")[0]);
              }
            }}
            className="w-full bg-transparent text-charcoal font-sans text-xs pt-1 focus:outline-none transition-colors [color-scheme:light]"
            required
          />
        </div>

        {/* Check Out */}
        <div className="flex flex-col gap-2 border-b border-charcoal/20 pb-2 focus-within:border-bronze transition-colors duration-300">
          <label className="text-[10px] uppercase tracking-[0.2em] text-bronze font-sans font-semibold flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-bronze stroke-[1.25]" /> Check-Out
          </label>
          <input
            id="widget-check-out"
            type="date"
            value={checkOut}
            min={checkIn}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full bg-transparent text-charcoal font-sans text-xs pt-1 focus:outline-none transition-colors [color-scheme:light]"
            required
          />
        </div>

        {/* Guests */}
        <div className="flex flex-col gap-2 border-b border-charcoal/20 pb-2 focus-within:border-bronze transition-colors duration-300">
          <label className="text-[10px] uppercase tracking-[0.2em] text-bronze font-sans font-semibold flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-bronze stroke-[1.25]" /> Guests
          </label>
          <select
            id="widget-guests"
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="w-full bg-transparent text-charcoal font-sans text-xs pt-1 focus:outline-none transition-colors appearance-none cursor-pointer"
          >
            <option value={1}>1 Guest</option>
            <option value={2}>2 Guests</option>
            <option value={3}>3 Guests</option>
            <option value={4}>4 Guests</option>
            <option value={6}>6 Guests (VIP)</option>
          </select>
        </div>

        {/* Submit */}
        <button
          id="widget-submit"
          type="submit"
          disabled={isSearching}
          className="btn-bronze w-full text-center rounded-none py-3.5 font-bold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
        >
          {isSearching ? (
            "Verifying..."
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5 stroke-[1.25]" /> Check Availability
            </>
          )}
        </button>
      </form>
    </div>
  );
}
