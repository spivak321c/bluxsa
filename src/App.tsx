import { useState } from "react";
import { motion } from "motion/react";
import { Compass, Instagram, Facebook, ArrowUp, ChevronDown, Award, ShieldCheck, CheckCircle } from "lucide-react";
import Navbar from "./components/Navbar";
import BookingWidget from "./components/BookingWidget";
import MobileBookingDrawer from "./components/MobileBookingDrawer";
import ExperienceSection from "./components/ExperienceSection";
import SuitesSection from "./components/SuitesSection";
import AmenitiesSection from "./components/AmenitiesSection";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "./components/ContactSection";
import BookingModal from "./components/BookingModal";

export default function App() {
  // Booking Modal States
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedSuiteId, setSelectedSuiteId] = useState<string | null>(null);

  // Searched values from Booking Widget to populate modal
  const [searchDates, setSearchDates] = useState<{
    checkIn?: string;
    checkOut?: string;
    guests?: number;
  }>({});

  const handleOpenBooking = (suiteId?: string) => {
    if (suiteId) {
      setSelectedSuiteId(suiteId);
    } else {
      setSelectedSuiteId(null);
    }
    setIsBookingOpen(true);
  };

  const handleSearchAvailability = (checkIn: string, checkOut: string, guests: number) => {
    setSearchDates({ checkIn, checkOut, guests });
    // Keep the preselected suite to Deluxe by default if none preselected
    if (!selectedSuiteId) {
      setSelectedSuiteId("deluxe-room");
    }
    setIsBookingOpen(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-ivory font-sans antialiased text-charcoal relative selection:bg-bronze/30 selection:text-charcoal">
      
      {/* Floating Navbar */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Hero Section */}
      <section
        id="hero"
        className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-zinc-900"
      >
        {/* Full-viewport background image with dark overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1800"
            alt="Bluxton Hill Hotel Lobby Canopy & Pools"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-60 scale-105 animate-[subtle-zoom_20s_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-transparent to-ivory" />
          <div className="absolute inset-0 bg-charcoal/35" />
        </div>

        {/* Hero Overlay Core Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white flex flex-col items-center mt-[-40px]">
          {/* Eyebrow */}
          <motion.span
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="eyebrow text-bronze-soft tracking-[0.28em] mb-6 block uppercase text-[0.7rem] font-medium"
          >
            The Finest Luxury Boutique in West Africa
          </motion.span>

          {/* Slogan h1 */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1, ease: "easeOut" }}
            className="font-serif text-4xl sm:text-5xl md:text-7xl leading-[1.05] tracking-tight font-light text-ivory"
          >
            Bluxton Hill <em className="not-italic text-bronze-soft">Hotel</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1.2 }}
            className="font-serif italic text-lg md:text-2xl text-stone-300 font-light max-w-2xl mt-4 leading-relaxed"
          >
            Where refined serenity meets contemporary African luxury.
          </motion.p>

          <div className="w-12 h-[1px] bg-bronze my-8" />

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <button
              onClick={() => handleOpenBooking()}
              className="btn-bronze px-8 py-4 rounded-none text-center font-medium cursor-pointer"
            >
              Configure Stay
            </button>
            <a
              href="#suites"
              className="bg-transparent hover:bg-ivory/10 text-ivory border border-ivory/30 hover:border-ivory font-sans text-xs uppercase tracking-[0.22em] px-8 py-4 font-medium transition-all duration-300 flex items-center justify-center gap-1.5 rounded-none"
            >
              Explore Sanctums <ChevronDown className="w-4 h-4 stroke-[1.25]" />
            </a>
          </motion.div>
        </div>

        {/* Interactive Booking Widget - Desktop only absolute bottom */}
        <div className="absolute bottom-10 left-0 right-0 z-20 px-6 hidden lg:block">
          <BookingWidget onSearchAvailability={handleSearchAvailability} />
        </div>

        {/* Breathing scroll indicator mouse */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 hidden lg:flex flex-col items-center gap-1">
          <span className="text-[9px] uppercase tracking-widest text-charcoal/40 font-bold font-sans">Scroll</span>
          <div className="w-5 h-8 border border-charcoal/20 rounded-full flex justify-center p-1">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1 h-2 bg-bronze rounded-full"
            />
          </div>
        </div>
      </section>

      {/* Main Body Grid / Sections */}
      <main>
        
        {/* The Experience Section */}
        <ExperienceSection />

        {/* The Suites / Accommodations Section */}
        <SuitesSection onOpenBooking={handleOpenBooking} />

        {/* Curated Amenities & Dining */}
        <AmenitiesSection />

        {/* Testimonials Fade Carousel */}
        <TestimonialsSection />

        {/* Contact and coordinates */}
        <ContactSection />

      </main>

      {/* Prestige Trust Banner / Security Bar before Footer */}
      <section className="py-12 bg-tint border-t border-b border-charcoal/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <Award className="w-8 h-8 text-bronze shrink-0 stroke-[1.25]" />
            <div>
              <h5 className="font-serif text-sm font-bold text-charcoal">World Luxury Hotel Award</h5>
              <p className="font-sans text-[10px] text-charcoal/50 mt-0.5 uppercase tracking-wider">Recipient — West Africa Boutique Excellence</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 border-t md:border-t-0 md:border-l border-charcoal/10 pt-6 md:pt-0 md:pl-8">
            <ShieldCheck className="w-8 h-8 text-bronze shrink-0 stroke-[1.25]" />
            <div>
              <h5 className="font-serif text-sm font-bold text-charcoal">Gated High-Security Coordinates</h5>
              <p className="font-sans text-[10px] text-charcoal/50 mt-0.5 uppercase tracking-wider">Absolute Discretion, Safety & VIP Escort</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 border-t md:border-t-0 md:border-l border-charcoal/10 pt-6 md:pt-0 md:pl-8">
            <CheckCircle className="w-8 h-8 text-bronze shrink-0 stroke-[1.25]" />
            <div>
              <h5 className="font-serif text-sm font-bold text-charcoal">Bespoke 24/7 Service</h5>
              <p className="font-sans text-[10px] text-charcoal/50 mt-0.5 uppercase tracking-wider">1:1 Butler to Guest Ratio Privileges</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footnote Footer */}
      <footer className="bg-charcoal text-ivory pt-20 pb-28 md:pb-12 border-t border-ivory/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-ivory/10">
          
          {/* Logo & Description */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Compass className="w-6 h-6 text-bronze stroke-[1.25]" />
              <div className="flex flex-col">
                <span className="font-serif text-lg tracking-[0.32em] text-ivory font-light leading-tight">
                  BLUXTON{"\u00A0"}HILL
                </span>
                <span className="text-[9px] uppercase tracking-[0.4em] text-bronze font-sans font-semibold -mt-0.5 ml-1">
                  Nigeria
                </span>
              </div>
            </div>
            <p className="font-sans text-xs text-stone-400 leading-relaxed mt-2">
              A private residential sanctuary in Ikoyi, Lagos, engineered for absolute peace, high security, and bespoke cultural opulence. Celebrated by international leaders and art connoisseurs.
            </p>
          </div>

          {/* Quick links Sitemap */}
          <div className="lg:col-span-3 lg:col-start-6 flex flex-col gap-4">
            <h6 className="font-serif text-xs uppercase tracking-[0.25em] text-bronze font-medium">
              Navigate
            </h6>
            <div className="flex flex-col gap-2.5 text-xs text-stone-300">
              <a href="#experience" className="hover:text-bronze transition-colors">The Experience</a>
              <a href="#suites" className="hover:text-bronze transition-colors">Suites & Sanctums</a>
              <a href="#amenities" className="hover:text-bronze transition-colors">Dining & Lounge</a>
              <a href="#testimonials" className="hover:text-bronze transition-colors">Testimonials</a>
            </div>
          </div>

          {/* Legal / Social */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h6 className="font-serif text-xs uppercase tracking-[0.25em] text-bronze font-medium">
              Inquiries
            </h6>
            <p className="font-sans text-xs text-stone-300 leading-relaxed">
              Bluxton Hill Road, Ikoyi, Lagos, Nigeria.<br />
              Direct Line: +234 (0) 1 450 9000
            </p>
            <div className="flex gap-3 mt-2">
              <a href="#" className="p-2 border border-ivory/10 hover:border-bronze hover:text-bronze rounded-none transition-colors text-white" aria-label="Instagram">
                <Instagram className="w-4 h-4 stroke-[1.25]" />
              </a>
              <a href="#" className="p-2 border border-ivory/10 hover:border-bronze hover:text-bronze rounded-none transition-colors text-white" aria-label="Facebook">
                <Facebook className="w-4 h-4 stroke-[1.25]" />
              </a>
            </div>
          </div>

        </div>

        {/* Copyright and back to top row */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center">
          <p className="font-sans text-[10px] text-stone-500 uppercase tracking-[0.22em]">
            © {new Date().getFullYear()} Bluxton Hill Hotel Ltd. All Private Rights Reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-bronze hover:text-white transition-colors font-semibold cursor-pointer"
          >
            Back to Top <ArrowUp className="w-3.5 h-3.5 stroke-[1.25]" />
          </button>
        </div>
      </footer>

      {/* Mobile Sticky Bar & Drawer container */}
      <MobileBookingDrawer onSearchAvailability={handleSearchAvailability} />

      {/* Immersive Booking Form Modal Overlay */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialSuiteId={selectedSuiteId}
        initialCheckIn={searchDates.checkIn}
        initialCheckOut={searchDates.checkOut}
        initialGuests={searchDates.guests}
      />

    </div>
  );
}
