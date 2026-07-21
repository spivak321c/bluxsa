import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, Users, ShieldCheck, Mail, Phone, CreditCard, Sparkles, CheckCircle2, FileText, ArrowRight, ArrowLeft } from "lucide-react";
import { SUITES } from "../data";
import { BookingState } from "../types";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSuiteId: string | null;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
}

export default function BookingModal({
  isOpen,
  onClose,
  initialSuiteId,
  initialCheckIn,
  initialCheckOut,
  initialGuests,
}: BookingModalProps) {
  // Step tracker: 1 = Selection & Dates, 2 = Guest Info, 3 = Luxury Payment, 4 = Confirmed
  const [step, setStep] = useState(1);
  const [suiteId, setSuiteId] = useState(initialSuiteId || "deluxe-room");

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

  // Booking states
  const [checkIn, setCheckIn] = useState(initialCheckIn || getTomorrowString());
  const [checkOut, setCheckOut] = useState(initialCheckOut || getThreeDaysLaterString());
  const [guests, setGuests] = useState(initialGuests || 2);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  // Payment states
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [bookingCode, setBookingCode] = useState("");
  
  // Validation state
  const [validationError, setValidationError] = useState<string | null>(null);

  const [isMobileSize, setIsMobileSize] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileSize(window.innerWidth < 640);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Update suite if initialSuiteId changes
  useEffect(() => {
    if (initialSuiteId) {
      setSuiteId(initialSuiteId);
    }
  }, [initialSuiteId]);

  // Update dates if initial dates change
  useEffect(() => {
    if (initialCheckIn) setCheckIn(initialCheckIn);
    if (initialCheckOut) setCheckOut(initialCheckOut);
    if (initialGuests) setGuests(initialGuests);
  }, [initialCheckIn, initialCheckOut, initialGuests]);

  const selectedSuiteObj = SUITES.find((s) => s.id === suiteId) || SUITES[0];

  // Calculations
  const calculateNights = () => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = end.getTime() - start.getTime();
    const nights = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return nights > 0 ? nights : 1;
  };

  const nightsCount = calculateNights();
  const rawSubtotal = selectedSuiteObj.price * nightsCount;
  const taxVat = rawSubtotal * 0.075; // 7.5% VAT
  const serviceCharge = rawSubtotal * 0.05; // 5% luxury service charge
  const luxuryTotal = rawSubtotal + taxVat + serviceCharge;

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleNextStep = () => {
    if (step === 1) {
      setStep(2);
      setValidationError(null);
    } else if (step === 2) {
      if (!guestName || !guestEmail || !guestPhone) {
        setValidationError("Please complete all required contact fields.");
        return;
      }
      setStep(3);
      setValidationError(null);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep((p) => p - 1);
    }
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate luxury API transaction
    setTimeout(() => {
      const code = `BH-${Math.floor(10000 + Math.random() * 90000)}-${selectedSuiteObj.name.substring(4, 7).toUpperCase()}`;
      setBookingCode(code);
      setIsProcessing(false);
      setStep(4);
    }, 1800);
  };

  const handleResetAndClose = () => {
    setStep(1);
    setGuestName("");
    setGuestEmail("");
    setGuestPhone("");
    setSpecialRequests("");
    setCardNumber("");
    setCardExpiry("");
    setCardCvv("");
    setValidationError(null);
    onClose();
  };

  const drawerVariants = {
    initial: isMobileSize ? { y: "100%", x: 0 } : { x: "100%", y: 0 },
    animate: { x: 0, y: 0 },
    exit: isMobileSize ? { y: "100%", x: 0 } : { x: "100%", y: 0 },
  };

  const drawerTransition = {
    duration: 0.5,
    ease: "easeOut",
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end items-end sm:items-stretch overflow-hidden">
          
          {/* Backdrop with elegant fade and blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={handleResetAndClose}
            className="fixed inset-0 bg-charcoal/60 backdrop-blur-sm cursor-pointer z-40"
            id="booking-modal-backdrop"
          />

          {/* Drawer Panel */}
          <motion.div
            variants={drawerVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={drawerTransition}
            className="relative bg-ivory text-charcoal w-full sm:w-[440px] h-[85vh] sm:h-full shadow-2xl z-50 flex flex-col rounded-none border-t sm:border-t-0 sm:border-l border-charcoal/10 overflow-hidden pointer-events-auto"
            id="booking-modal-body"
          >
            {/* Header */}
            <div className="p-6 border-b border-charcoal/10 flex items-center justify-between bg-white shrink-0">
              <div>
                <span className="eyebrow block mb-1">Reservations</span>
                <h3 className="font-serif text-2xl text-charcoal font-light tracking-wide">
                  Book Your Stay
                </h3>
              </div>
              <button
                id="close-booking-modal"
                onClick={handleResetAndClose}
                className="text-charcoal hover:text-bronze p-2 border border-charcoal/10 rounded-none transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5 stroke-[1.25]" />
              </button>
            </div>

            {/* Stepper Indicator */}
            {step < 4 && (
              <div className="bg-white border-b border-charcoal/5 px-6 py-3 flex items-center justify-between text-[11px] font-sans shrink-0">
                <div className="flex items-center gap-3 mx-auto">
                  <span className={`flex items-center gap-1 font-semibold ${step === 1 ? "text-bronze" : "text-charcoal/40"}`}>
                    <span className="w-4 h-4 rounded-full border border-current flex items-center justify-center text-[9px]">1</span> Stay
                  </span>
                  <div className="w-4 h-[1px] bg-charcoal/10" />
                  <span className={`flex items-center gap-1 font-semibold ${step === 2 ? "text-bronze" : "text-charcoal/40"}`}>
                    <span className="w-4 h-4 rounded-full border border-current flex items-center justify-center text-[9px]">2</span> Info
                  </span>
                  <div className="w-4 h-[1px] bg-charcoal/10" />
                  <span className={`flex items-center gap-1 font-semibold ${step === 3 ? "text-bronze" : "text-charcoal/40"}`}>
                    <span className="w-4 h-4 rounded-full border border-current flex items-center justify-center text-[9px]">3</span> Pay
                  </span>
                </div>
              </div>
            )}

            {/* Scrollable Content */}
            <div className="overflow-y-auto p-6 flex-grow no-scrollbar flex flex-col gap-6">
              
              <AnimatePresence mode="wait">
                {/* Step 1: Selection & Dates */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-5"
                  >
                    <h4 className="font-serif text-lg font-medium text-charcoal">Select Your Sanctum Suite</h4>
                    
                    {/* Custom visual cards for suites selector */}
                    <div className="flex flex-col gap-2.5">
                      {SUITES.map((suit) => (
                        <div
                          key={suit.id}
                          onClick={() => setSuiteId(suit.id)}
                          className={`p-3 border cursor-pointer transition-all duration-300 flex items-center justify-between rounded-none ${
                            suiteId === suit.id
                              ? "bg-white border-bronze ring-1 ring-bronze shadow-sm"
                              : "bg-white border-charcoal/10 hover:border-bronze/40"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={suit.image}
                              alt={suit.name}
                              referrerPolicy="no-referrer"
                              className="w-12 h-10 object-cover rounded-none shrink-0"
                            />
                            <div className="min-w-0">
                              <h5 className="font-serif text-xs font-semibold text-charcoal truncate">{suit.name}</h5>
                              <p className="font-sans text-[8px] uppercase text-bronze tracking-wider mt-0.5">{suit.size} • {suit.bed}</p>
                            </div>
                          </div>
                          <span className="font-serif text-xs font-semibold text-charcoal shrink-0 ml-2">
                            {formatPrice(suit.price)} <span className="text-[9px] text-charcoal/40 font-normal">/nt</span>
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Stay Scheduling Inputs */}
                    <h4 className="font-serif text-lg font-medium text-charcoal mt-2">Schedule Your Stay</h4>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1 border-b border-charcoal/20 pb-1 focus-within:border-bronze transition-colors duration-300">
                        <label className="text-[10px] uppercase tracking-wider font-bold font-sans text-charcoal/50 flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-bronze stroke-[1.25]" /> Check-In
                        </label>
                        <input
                          id="modal-check-in"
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
                          className="w-full bg-transparent text-xs pt-1 pb-0.5 focus:outline-none [color-scheme:light]"
                        />
                      </div>

                      <div className="flex flex-col gap-1 border-b border-charcoal/20 pb-1 focus-within:border-bronze transition-colors duration-300">
                        <label className="text-[10px] uppercase tracking-wider font-bold font-sans text-charcoal/50 flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-bronze stroke-[1.25]" /> Check-Out
                        </label>
                        <input
                          id="modal-check-out"
                          type="date"
                          value={checkOut}
                          min={checkIn}
                          onChange={(e) => setCheckOut(e.target.value)}
                          className="w-full bg-transparent text-xs pt-1 pb-0.5 focus:outline-none [color-scheme:light]"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1 border-b border-charcoal/20 pb-1 focus-within:border-bronze transition-colors duration-300">
                      <label className="text-[10px] uppercase tracking-wider font-bold font-sans text-charcoal/50 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-bronze stroke-[1.25]" /> Guests Count
                      </label>
                      <select
                        id="modal-guests"
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full bg-transparent text-xs pt-1 pb-0.5 focus:outline-none appearance-none cursor-pointer"
                      >
                        <option value={1}>1 Guest</option>
                        <option value={2}>2 Guests</option>
                        <option value={3}>3 Guests</option>
                        <option value={4}>4 Guests</option>
                        <option value={6}>6 Guests (VIP Privilege)</option>
                      </select>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Guest Details */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-5"
                  >
                    <h4 className="font-serif text-lg font-medium text-charcoal">Resident Personal Information</h4>
                    
                    {validationError && (
                      <div className="bg-red-500/10 border border-red-500/20 text-red-700 p-3 text-xs rounded-none">
                        {validationError}
                      </div>
                    )}
                    
                    <div className="flex flex-col gap-5">
                      {/* Name */}
                      <div className="flex flex-col gap-1 border-b border-charcoal/20 pb-1 focus-within:border-bronze transition-colors duration-300">
                        <label className="text-[10px] uppercase tracking-wider font-bold font-sans text-charcoal/50">Full Name (Primary Guest)</label>
                        <input
                          id="modal-guest-name"
                          type="text"
                          required
                          placeholder="e.g. Alero Adeleke"
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          className="w-full bg-transparent text-charcoal text-xs pt-1 pb-0.5 focus:outline-none"
                        />
                      </div>

                      {/* Email */}
                      <div className="flex flex-col gap-1 border-b border-charcoal/20 pb-1 focus-within:border-bronze transition-colors duration-300">
                        <label className="text-[10px] uppercase tracking-wider font-bold font-sans text-charcoal/50 flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-bronze stroke-[1.25]" /> Email Address
                        </label>
                        <input
                          id="modal-guest-email"
                          type="email"
                          required
                          placeholder="alero@condenast.co.uk"
                          value={guestEmail}
                          onChange={(e) => setGuestEmail(e.target.value)}
                          className="w-full bg-transparent text-charcoal text-xs pt-1 pb-0.5 focus:outline-none"
                        />
                      </div>

                      {/* Phone */}
                      <div className="flex flex-col gap-1 border-b border-charcoal/20 pb-1 focus-within:border-bronze transition-colors duration-300">
                        <label className="text-[10px] uppercase tracking-wider font-bold font-sans text-charcoal/50 flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-bronze stroke-[1.25]" /> Phone Number
                        </label>
                        <input
                          id="modal-guest-phone"
                          type="tel"
                          required
                          placeholder="+234 803 123 4567"
                          value={guestPhone}
                          onChange={(e) => setGuestPhone(e.target.value)}
                          className="w-full bg-transparent text-charcoal text-xs pt-1 pb-0.5 focus:outline-none"
                        />
                      </div>

                      {/* Special Requests */}
                      <div className="flex flex-col gap-1.5 mt-2">
                        <div className="flex justify-between items-center">
                          <label className="text-[10px] uppercase tracking-wider font-bold font-sans text-charcoal/50">Bespoke Demands & Butler Notes</label>
                          <span className="text-[9px] uppercase tracking-widest text-bronze font-bold">Optional</span>
                        </div>
                        <textarea
                          id="modal-special-requests"
                          rows={3}
                          placeholder="Describe dietary needs, private airport transfers, pillow type..."
                          value={specialRequests}
                          onChange={(e) => setSpecialRequests(e.target.value)}
                          className="w-full bg-transparent border border-charcoal/10 text-charcoal text-xs p-3 focus:outline-none focus:border-bronze resize-none transition-colors rounded-none"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Luxury Secured Payment */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-5"
                  >
                    <div className="bg-bronze/10 border border-bronze/20 p-3 rounded-none flex items-start gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-bronze mt-0.5 shrink-0 stroke-[1.25]" />
                      <div>
                        <h5 className="font-serif text-xs font-semibold text-charcoal">Encrypted Luxury Transaction</h5>
                        <p className="font-sans text-[9px] text-charcoal/60 leading-normal mt-0.5">
                          Your transaction is secured with bank-grade 256-bit encryption. All room bookings require active authorization.
                        </p>
                      </div>
                    </div>

                    <form onSubmit={handlePaymentSubmit} className="flex flex-col gap-4">
                      <h4 className="font-serif text-base font-medium text-charcoal">Payment Credentials</h4>
                      
                      {/* Card number */}
                      <div className="flex flex-col gap-1 border-b border-charcoal/20 pb-1 focus-within:border-bronze transition-colors duration-300">
                        <label className="text-[10px] uppercase tracking-wider font-bold font-sans text-charcoal/50 flex items-center gap-1.5">
                          <CreditCard className="w-3.5 h-3.5 text-bronze stroke-[1.25]" /> Credit Card Number
                        </label>
                        <input
                          id="modal-card-number"
                          type="text"
                          required
                          placeholder="4111 2222 3333 4444"
                          maxLength={19}
                          value={cardNumber}
                          onChange={(e) => {
                            const v = e.target.value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
                            const matches = v.match(/\d{4,16}/g);
                            const match = (matches && matches[0]) || "";
                            const parts = [];
                            for (let i = 0, len = match.length; i < len; i += 4) {
                              parts.push(match.substring(i, i + 4));
                            }
                            if (parts.length > 0) {
                              setCardNumber(parts.join(" "));
                            } else {
                              setCardNumber(v);
                            }
                          }}
                          className="w-full bg-transparent text-charcoal text-xs pt-1 pb-0.5 focus:outline-none"
                        />
                      </div>

                      {/* Expiry & CVV */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1 border-b border-charcoal/20 pb-1 focus-within:border-bronze transition-colors duration-300">
                          <label className="text-[10px] uppercase tracking-wider font-bold font-sans text-charcoal/50">Expiration Date</label>
                          <input
                            id="modal-card-expiry"
                            type="text"
                            required
                            placeholder="MM/YY"
                            maxLength={5}
                            value={cardExpiry}
                            onChange={(e) => {
                              const v = e.target.value.replace(/[^0-9]/gi, "");
                              if (v.length >= 2) {
                                setCardExpiry(v.substring(0, 2) + "/" + v.substring(2, 4));
                              } else {
                                setCardExpiry(v);
                              }
                            }}
                            className="w-full bg-transparent text-charcoal text-xs pt-1 pb-0.5 focus:outline-none text-left"
                          />
                        </div>
                        <div className="flex flex-col gap-1 border-b border-charcoal/20 pb-1 focus-within:border-bronze transition-colors duration-300">
                          <label className="text-[10px] uppercase tracking-wider font-bold font-sans text-charcoal/50">CVV Code</label>
                          <input
                            id="modal-card-cvv"
                            type="password"
                            required
                            placeholder="***"
                            maxLength={3}
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value.replace(/[^0-9]/gi, ""))}
                            className="w-full bg-transparent text-charcoal text-xs pt-1 pb-0.5 focus:outline-none text-left"
                          />
                        </div>
                      </div>

                      {/* Action Submission */}
                      <button
                        id="modal-payment-submit"
                        type="submit"
                        disabled={isProcessing}
                        className="btn-bronze w-full text-center py-4 mt-3 font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        {isProcessing ? (
                          "Authorizing Secured Line..."
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4 stroke-[1.25]" /> Complete Authorized Booking
                          </>
                        )}
                      </button>
                    </form>
                  </motion.div>
                )}

                {/* Step 4: Booking Confirmed */}
                {step === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center text-center py-4"
                  >
                    <div className="p-3 bg-bronze/15 rounded-none border border-bronze/20 text-bronze mb-4">
                      <CheckCircle2 className="w-10 h-10 stroke-[1.25]" />
                    </div>

                    <span className="text-[10px] uppercase tracking-[0.3em] text-bronze font-bold block mb-1">
                      Reservation Successful
                    </span>
                    
                    <h4 className="font-serif text-2xl text-charcoal tracking-wide font-light mb-3">
                      Welcome to Bluxton Hill, <br />
                      <span className="font-medium">{guestName}</span>
                    </h4>

                    <div className="bg-white border border-charcoal/10 p-4 w-full rounded-none mb-6 flex flex-col gap-2.5">
                      <div className="flex justify-between items-center text-xs pb-2 border-b border-charcoal/5">
                        <span className="text-charcoal/50">Reservation Code</span>
                        <span className="font-mono font-bold text-charcoal tracking-wider text-xs">{bookingCode}</span>
                      </div>
                      
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="text-charcoal/50">Sanctum Residence</span>
                        <span className="font-serif font-medium text-charcoal text-right truncate max-w-[200px]">{selectedSuiteObj.name}</span>
                      </div>

                      <div className="flex justify-between items-center text-[11px]">
                        <span className="text-charcoal/50">Check-In Date</span>
                        <span className="font-sans font-medium text-charcoal">{checkIn}</span>
                      </div>

                      <div className="flex justify-between items-center text-[11px] pb-2 border-b border-charcoal/5">
                        <span className="text-charcoal/50">Check-Out Date</span>
                        <span className="font-sans font-medium text-charcoal">{checkOut}</span>
                      </div>

                      <div className="flex justify-between items-center text-xs text-charcoal font-semibold">
                        <span>Amount Pre-Authorized</span>
                        <span className="font-serif text-bronze text-xs">{formatPrice(luxuryTotal)}</span>
                      </div>
                    </div>

                    <p className="font-sans text-[11px] text-charcoal/60 leading-relaxed mb-6">
                      A complete digital portfolio has been sent to <strong>{guestEmail}</strong>. Within the next 30 minutes, your designated personal butler will initiate contact to arrange arrival details.
                    </p>

                    <button
                      id="modal-confirmed-close"
                      onClick={handleResetAndClose}
                      className="btn-bronze w-full py-3.5 rounded-none font-bold cursor-pointer"
                    >
                      Conclude & Close
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Compact Folio Stay Summary */}
              {step < 4 && (
                <div className="bg-tint/35 border border-charcoal/10 p-5 rounded-none flex flex-col gap-4 mt-2">
                  <div className="flex items-center gap-2 pb-2 border-b border-charcoal/10 text-[9px] uppercase tracking-widest text-charcoal/50 font-bold font-sans">
                    <FileText className="w-3.5 h-3.5 text-bronze stroke-[1.25]" /> Folio Stay Summary
                  </div>

                  {/* Room Quick Box */}
                  <div className="flex gap-3 items-center bg-white p-2 rounded-none border border-charcoal/5">
                    <img
                      src={selectedSuiteObj.image}
                      alt={selectedSuiteObj.name}
                      referrerPolicy="no-referrer"
                      className="w-12 h-9 object-cover rounded-none shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <h5 className="font-serif text-xs font-semibold text-charcoal truncate">{selectedSuiteObj.name}</h5>
                      <p className="font-sans text-[9px] text-charcoal/50 mt-0.5">{selectedSuiteObj.size} • {selectedSuiteObj.bed}</p>
                    </div>
                  </div>

                  {/* Timeline row */}
                  <div className="flex justify-between text-[11px] py-1 border-b border-charcoal/5">
                    <div className="flex flex-col">
                      <span className="text-charcoal/40 uppercase text-[8px] tracking-wider font-semibold">Arrival</span>
                      <span className="font-sans font-medium text-charcoal">{checkIn}</span>
                    </div>
                    <div className="flex flex-col text-right">
                      <span className="text-charcoal/40 uppercase text-[8px] tracking-wider font-semibold">Departure</span>
                      <span className="font-sans font-medium text-charcoal">{checkOut}</span>
                    </div>
                  </div>

                  {/* Guest & Nights Row */}
                  <div className="flex justify-between text-[11px] text-charcoal/70 pb-1 border-b border-charcoal/5">
                    <span>Stay Duration</span>
                    <span className="font-semibold text-charcoal">{nightsCount} {nightsCount === 1 ? "Night" : "Nights"}</span>
                  </div>
                  <div className="flex justify-between text-[11px] text-charcoal/70 pb-2 border-b border-charcoal/10">
                    <span>Registered Occupants</span>
                    <span className="font-semibold text-charcoal">{guests} {guests === 1 ? "Guest" : "Guests"}</span>
                  </div>

                  {/* Calculations */}
                  <div className="flex flex-col gap-1 text-[11px]">
                    <div className="flex justify-between text-charcoal/70">
                      <span>Base Room Fare</span>
                      <span>{formatPrice(selectedSuiteObj.price)} / nt</span>
                    </div>
                    <div className="flex justify-between text-charcoal/70">
                      <span>Total Stay Cost ({nightsCount} nt)</span>
                      <span>{formatPrice(rawSubtotal)}</span>
                    </div>
                    <div className="flex justify-between text-charcoal/50">
                      <span>VAT (7.5%)</span>
                      <span>{formatPrice(taxVat)}</span>
                    </div>
                    <div className="flex justify-between text-charcoal/50">
                      <span>Luxury Service Levy (5.0%)</span>
                      <span>{formatPrice(serviceCharge)}</span>
                    </div>
                  </div>

                  {/* Grand Total */}
                  <div className="border-t border-charcoal/10 pt-3 flex justify-between items-center">
                    <span className="text-[9px] uppercase tracking-widest text-bronze font-bold">Total Stay Ledger</span>
                    <span className="font-serif text-lg font-semibold text-charcoal">{formatPrice(luxuryTotal)}</span>
                  </div>

                  {/* Navigation Buttons inside Folio */}
                  <div className="flex gap-3 mt-2">
                    {step > 1 && (
                      <button
                        type="button"
                        id="modal-prev-step"
                        onClick={handlePrevStep}
                        className="btn-outline-bronze px-4 py-3 text-[10px] rounded-none flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5 stroke-[1.25]" /> Back
                      </button>
                    )}
                    
                    {step < 3 && (
                      <button
                        type="button"
                        id="modal-next-step"
                        onClick={handleNextStep}
                        className="btn-bronze flex-grow py-3 text-[10px] text-center rounded-none flex items-center justify-center gap-1 cursor-pointer"
                      >
                        Proceed <ArrowRight className="w-3.5 h-3.5 stroke-[1.25]" />
                      </button>
                    )}
                  </div>
                </div>
              )}

            </div>

          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}
