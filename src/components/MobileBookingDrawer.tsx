import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, Users, Sparkles } from "lucide-react";

interface MobileBookingDrawerProps {
  onSearchAvailability: (checkIn: string, checkOut: string, guests: number) => void;
}

export default function MobileBookingDrawer({ onSearchAvailability }: MobileBookingDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);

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
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      onSearchAvailability(checkIn, checkOut, guests);
      setIsSubmitting(false);
      setIsOpen(false);
    }, 800);
  };

  return (
    <>
      {/* Sticky Bottom Bar on Mobile */}
      <div
        id="mobile-sticky-bar"
        className="fixed bottom-0 left-0 right-0 z-40 bg-ivory/95 backdrop-blur-md border-t border-charcoal/10 py-4 px-6 flex items-center justify-between lg:hidden shadow-lg safe-bottom"
      >
        <button
          id="mobile-sticky-book-btn"
          onClick={() => setIsOpen(true)}
          className="btn-bronze w-full text-center py-3.5 font-medium transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 stroke-[1.25]" /> Check Availability
        </button>
      </div>

      {/* Bottom Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              id="mobile-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-[#000] z-50 lg:hidden"
            />

            {/* Bottom Drawer */}
            <motion.div
              id="mobile-drawer-body"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-ivory p-6 pb-8 lg:hidden shadow-2xl flex flex-col border-t border-charcoal/10 max-h-[85vh] overflow-y-auto no-scrollbar rounded-none"
            >
              {/* Thin hairline divider indicator */}
              <div className="w-12 h-[2px] bg-charcoal/10 mx-auto mb-5" />

              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-serif text-xl text-charcoal tracking-wide font-medium">
                    Configure Stay
                  </h3>
                  <p className="text-[10px] uppercase tracking-widest text-bronze font-sans font-bold">
                    Premium Boutique Reservation
                  </p>
                </div>
                <button
                  id="close-mobile-drawer"
                  onClick={() => setIsOpen(false)}
                  className="text-charcoal hover:text-bronze p-1.5 border border-charcoal/10 rounded-none cursor-pointer"
                >
                  <X className="w-5 h-5 stroke-[1.25]" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                {/* Check In */}
                <div className="flex flex-col gap-1 border-b border-charcoal/20 pb-2 focus-within:border-bronze transition-colors duration-300">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-bronze font-sans font-semibold flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-bronze stroke-[1.25]" /> Check-In Date
                  </label>
                  <input
                    id="drawer-check-in"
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
                <div className="flex flex-col gap-1 border-b border-charcoal/20 pb-2 focus-within:border-bronze transition-colors duration-300">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-bronze font-sans font-semibold flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-bronze stroke-[1.25]" /> Check-Out Date
                  </label>
                  <input
                    id="drawer-check-out"
                    type="date"
                    value={checkOut}
                    min={checkIn}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full bg-transparent text-charcoal font-sans text-xs pt-1 focus:outline-none transition-colors [color-scheme:light]"
                    required
                  />
                </div>

                {/* Guests */}
                <div className="flex flex-col gap-1 border-b border-charcoal/20 pb-2 focus-within:border-bronze transition-colors duration-300">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-bronze font-sans font-semibold flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-bronze stroke-[1.25]" /> Total Guests
                  </label>
                  <select
                    id="drawer-guests"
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

                {/* Search Button */}
                <button
                  id="drawer-submit"
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-bronze w-full text-center rounded-none py-4 mt-2 font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    "Confirming Availability..."
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 stroke-[1.25]" /> Check Availability
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
