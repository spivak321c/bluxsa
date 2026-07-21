import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Clock, MapPin, CheckCircle, CalendarDays, X, ChevronRight, Check } from "lucide-react";
import { AMENITIES } from "../data";
import { Amenity } from "../types";

export default function AmenitiesSection() {
  const [activeAmenity, setActiveAmenity] = useState<Amenity | null>(null);
  const [reservationName, setReservationName] = useState("");
  const [reservationTime, setReservationTime] = useState("19:00");
  const [reservationDate, setReservationDate] = useState("");
  const [guestsCount, setGuestsCount] = useState(2);
  const [isReserved, setIsReserved] = useState(false);

  const handleAmenityReserve = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reservationDate) return;
    setIsReserved(true);
  };

  return (
    <section id="amenities" className="py-24 md:py-32 bg-ivory border-t border-charcoal/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6">
          <div className="max-w-xl">
            <span className="eyebrow mb-3 block">
              Curated Sanctums
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal tracking-tight leading-tight font-light hairline inline-block">
              Dining, Leisure & Rejuvenation
            </h2>
          </div>
          <p className="font-sans text-xs md:text-sm text-charcoal/60 max-w-sm leading-relaxed mt-4 md:mt-0">
            Every dining bite, spa aroma, and poolside cocktail is custom-orchestrated to provide a multi-sensory retreat from the everyday.
          </p>
        </div>

        {/* Amenities Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10">
          {AMENITIES.map((amenity, index) => (
            <motion.div
              key={amenity.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              viewport={{ once: true }}
              className="relative aspect-[3/4] overflow-hidden bg-charcoal group cursor-pointer transition-all duration-500 rounded-none border border-charcoal/10"
              onClick={() => {
                setActiveAmenity(amenity);
                setIsReserved(false);
                setReservationName("");
                setReservationDate("");
              }}
            >
              {/* Image with hover scaling */}
              <img
                src={amenity.image}
                alt={amenity.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-[1400ms] ease-out"
              />

              {/* Gradient Bottom Cover */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent opacity-95 transition-opacity duration-500" />

              {/* Text content always visible on card */}
              <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col justify-end z-10 transition-transform duration-500">
                <span className="text-[10px] uppercase tracking-widest text-bronze-soft font-sans font-bold mb-2 block">
                  {amenity.tagline}
                </span>
                <h3 className="font-serif text-2xl text-ivory font-light leading-snug tracking-wide mb-3">
                  {amenity.name}
                </h3>
                
                {/* Description - expanded on hover */}
                <p className="font-sans text-xs text-ivory/70 max-h-0 opacity-0 group-hover:max-h-40 group-hover:opacity-100 transition-all duration-[600ms] ease-out overflow-hidden mb-4">
                  {amenity.description}
                </p>

                {/* Info line */}
                <div className="flex items-center gap-4 text-[10px] uppercase font-sans tracking-widest text-bronze-soft font-semibold">
                  <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-bronze-soft stroke-[1.25]" /> {amenity.hours.split(" ")[0]} Open</span>
                  <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-bronze-soft stroke-[1.25]" /> {amenity.location.split(" ")[0]}</span>
                </div>

                {/* Subtle Action Call */}
                <div className="mt-6 flex items-center gap-1.5 text-xs text-ivory opacity-0 group-hover:opacity-100 transition-opacity duration-500 font-bold tracking-widest uppercase">
                  Discover Menu & Reserve <ChevronRight className="w-3.5 h-3.5 text-bronze-soft stroke-[1.25] transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>

              {/* Decorative hover frame */}
              <div className="absolute inset-4 border border-bronze/0 group-hover:border-bronze/30 transition-all duration-500 pointer-events-none rounded-none" />
            </motion.div>
          ))}
        </div>

      </div>

      {/* Amenity Detail and Interactive Reservation Drawer */}
      <AnimatePresence>
        {activeAmenity && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveAmenity(null)}
              className="fixed inset-0 bg-charcoal/60 backdrop-blur-sm z-50 cursor-pointer"
            />

            {/* Slider Drawer Container */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-xl bg-ivory z-50 shadow-2xl overflow-y-auto no-scrollbar flex flex-col justify-between border-l border-charcoal/10"
              id="amenity-drawer"
            >
              {/* Image banner inside drawer */}
              <div className="relative h-64 bg-zinc-900 shrink-0">
                <img
                  src={activeAmenity.image}
                  alt={activeAmenity.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />
                
                {/* Close Button */}
                <button
                  id="close-amenity-drawer"
                  onClick={() => setActiveAmenity(null)}
                  className="absolute top-6 left-6 bg-ivory text-charcoal hover:bg-bronze hover:text-ivory p-2 rounded-none border border-charcoal/10 shadow-lg transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4 stroke-[1.25]" />
                </button>

                {/* Title */}
                <div className="absolute bottom-6 left-8 text-white pr-6">
                  <span className="text-[10px] uppercase tracking-widest text-bronze-soft font-bold font-sans">
                    {activeAmenity.tagline}
                  </span>
                  <h3 className="font-serif text-2xl md:text-3xl font-light tracking-wide mt-1 text-ivory">
                    {activeAmenity.name}
                  </h3>
                </div>
              </div>

              {/* Main Content scrollable area */}
              <div className="p-8 md:p-10 flex-grow">
                {/* Operational Details row */}
                <div className="grid grid-cols-2 gap-4 bg-tint p-4 border border-charcoal/5 rounded-none mb-8 text-xs">
                  <div className="flex flex-col gap-1">
                    <span className="uppercase text-[9px] tracking-wider text-charcoal/50 font-semibold">Hours of Service</span>
                    <span className="font-semibold text-charcoal flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-bronze stroke-[1.25]" /> {activeAmenity.hours}</span>
                  </div>
                  <div className="flex flex-col gap-1 border-l border-charcoal/10 pl-4">
                    <span className="uppercase text-[9px] tracking-wider text-charcoal/50 font-semibold">Location</span>
                    <span className="font-semibold text-charcoal flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-bronze stroke-[1.25]" /> {activeAmenity.location}</span>
                  </div>
                </div>

                <h4 className="font-serif text-xl font-medium tracking-wide text-charcoal mb-3">
                  Philosophy & Offerings
                </h4>
                <p className="font-sans text-xs text-charcoal/70 leading-relaxed mb-8">
                  {activeAmenity.description} {activeAmenity.highlights_description}
                </p>

                {/* Signature Highlights */}
                <h4 className="font-serif text-lg font-medium tracking-wide text-charcoal mb-4">
                  Signature Highlights
                </h4>
                <div className="flex flex-col gap-3 mb-10">
                  {activeAmenity.highlights.map((highlight) => (
                    <div key={highlight} className="flex items-center gap-3">
                      <div className="p-1 bg-bronze/15 text-bronze rounded-none shrink-0">
                        <Check className="w-3 h-3 stroke-[1.5]" />
                      </div>
                      <span className="font-sans text-xs text-charcoal/90 font-medium">{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Active Booking Form Section */}
                <div className="border-t border-charcoal/10 pt-8">
                  {isReserved ? (
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="bg-bronze/10 border border-bronze/20 p-6 text-center rounded-none"
                    >
                      <CheckCircle className="w-10 h-10 text-bronze mx-auto mb-3 stroke-[1.25]" />
                      <h5 className="font-serif text-lg text-charcoal font-semibold mb-1">
                        Reservation Confirmed
                      </h5>
                      <p className="font-sans text-xs text-charcoal/70 leading-relaxed">
                        We have successfully reserved your session on <strong>{reservationDate}</strong> at <strong>{reservationTime}</strong> for <strong>{guestsCount} Guests</strong>. A confirmation code has been shared with your private butler.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleAmenityReserve} className="flex flex-col gap-6">
                      <h4 className="font-serif text-xl font-medium tracking-wide text-charcoal mb-1">
                        Instant Experience Reservation
                      </h4>
                      <p className="font-sans text-[11px] text-charcoal/50 tracking-wide mb-2 uppercase">
                        Complimentary privilege for in-house residents
                      </p>

                      <div className="grid grid-cols-2 gap-6">
                        <div className="flex flex-col gap-1 border-b border-charcoal/20 pb-1">
                          <label className="text-[10px] uppercase tracking-wider font-semibold font-sans text-bronze">Date</label>
                          <input
                            id="amenity-reserve-date"
                            type="date"
                            value={reservationDate}
                            min={new Date().toISOString().split("T")[0]}
                            onChange={(e) => setReservationDate(e.target.value)}
                            required
                            className="bg-transparent text-xs py-2 text-charcoal focus:outline-none focus:border-bronze transition-colors [color-scheme:light]"
                          />
                        </div>
                        <div className="flex flex-col gap-1 border-b border-charcoal/20 pb-1">
                          <label className="text-[10px] uppercase tracking-wider font-semibold font-sans text-bronze">Time</label>
                          <input
                            id="amenity-reserve-time"
                            type="time"
                            value={reservationTime}
                            onChange={(e) => setReservationTime(e.target.value)}
                            required
                            className="bg-transparent text-xs py-2 text-charcoal focus:outline-none focus:border-bronze transition-colors [color-scheme:light]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-6">
                        <div className="flex flex-col gap-1 border-b border-charcoal/20 pb-1">
                          <label className="text-[10px] uppercase tracking-wider font-semibold font-sans text-bronze">Your Name</label>
                          <input
                            id="amenity-reserve-name"
                            type="text"
                            placeholder="e.g. Alero Adeleke"
                            value={reservationName}
                            onChange={(e) => setReservationName(e.target.value)}
                            required
                            className="bg-transparent text-xs py-2 text-charcoal focus:outline-none focus:border-bronze placeholder-charcoal/30 transition-colors"
                          />
                        </div>
                        <div className="flex flex-col gap-1 border-b border-charcoal/20 pb-1">
                          <label className="text-[10px] uppercase tracking-wider font-semibold font-sans text-bronze">Guests</label>
                          <select
                            id="amenity-reserve-guests"
                            value={guestsCount}
                            onChange={(e) => setGuestsCount(Number(e.target.value))}
                            className="bg-transparent text-xs py-2 text-charcoal focus:outline-none focus:border-bronze appearance-none cursor-pointer"
                          >
                            <option value={1}>1 Person</option>
                            <option value={2}>2 People</option>
                            <option value={3}>3 People</option>
                            <option value={4}>4 People</option>
                            <option value={6}>6+ (VIP Group)</option>
                          </select>
                        </div>
                      </div>

                      <button
                        id="amenity-reserve-submit"
                        type="submit"
                        className="btn-bronze w-full text-center mt-4 rounded-none"
                      >
                        <CalendarDays className="w-4 h-4 stroke-[1.25]" /> Secure Experience
                      </button>
                    </form>
                  )}
                </div>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
