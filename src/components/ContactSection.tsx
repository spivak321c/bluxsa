import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Phone, Mail, Send, CheckCircle, ShieldCheck } from "lucide-react";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("reservation");
  const [message, setMessage] = useState("");
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => {
      setName("");
      setEmail("");
      setMessage("");
      setIsSent(false);
    }, 5000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-tint border-t border-charcoal/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <span className="eyebrow mb-3 block">
            Location & Inquiries
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal tracking-tight leading-tight mb-4 font-light hairline inline-block">
            Connect with the Concierge
          </h2>
          <p className="font-sans text-xs md:text-sm text-charcoal/60 leading-relaxed mt-8">
            Positioned in Lagos' most prestigious high-security enclave. Arrange your arrival coordinates, helicopter pick-ups, or private chef bookings.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-start">
          
          {/* Left Column: Contact info cards */}
          <div className="lg:col-span-5 flex flex-col gap-6 md:gap-8 h-full justify-between">
            
            {/* Info Items Container */}
            <div className="flex flex-col gap-6">
              <h3 className="font-serif text-2xl text-charcoal tracking-wide font-medium">
                The Coordinates
              </h3>
              
              {/* Item 1 */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-ivory border border-charcoal/5 text-bronze shadow-sm mt-0.5">
                  <MapPin className="w-5 h-5 stroke-[1.25]" />
                </div>
                <div>
                  <h4 className="font-serif text-base text-charcoal font-semibold">Our Enclave</h4>
                  <p className="font-sans text-xs text-charcoal/60 mt-1.5 leading-relaxed">
                    12 Bluxton Hill Road, Off Kingsway Avenue,<br />
                    Old Ikoyi, Lagos, Nigeria.
                  </p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-ivory border border-charcoal/5 text-bronze shadow-sm mt-0.5">
                  <Phone className="w-5 h-5 stroke-[1.25]" />
                </div>
                <div>
                  <h4 className="font-serif text-base text-charcoal font-semibold">Concierge Line</h4>
                  <p className="font-sans text-xs text-charcoal/60 mt-1.5 leading-relaxed">
                    Private line: <span className="font-semibold text-charcoal">+234 (0) 1 450 9000</span><br />
                    Intl. inquiries: <span className="font-semibold text-charcoal">+44 20 7946 0888</span>
                  </p>
                </div>
              </div>

              {/* Item 3 */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-ivory border border-charcoal/5 text-bronze shadow-sm mt-0.5">
                  <Mail className="w-5 h-5 stroke-[1.25]" />
                </div>
                <div>
                  <h4 className="font-serif text-base text-charcoal font-semibold">Digital Correspondence</h4>
                  <p className="font-sans text-xs text-charcoal/60 mt-1.5 leading-relaxed">
                    VIP reservations: <span className="font-semibold text-bronze">reservations@bluxtonhill.com</span><br />
                    General: <span className="font-semibold text-charcoal/80">concierge@bluxtonhill.com</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Prestige security advisory box */}
            <div className="bg-charcoal text-ivory p-6 rounded-none shadow-md border border-white/5 mt-4">
              <div className="flex items-center gap-3 mb-3">
                <ShieldCheck className="w-5 h-5 text-bronze-soft shrink-0 stroke-[1.25]" />
                <span className="font-serif text-base text-ivory font-medium tracking-wide">Secure Dignitary Arrival</span>
              </div>
              <p className="font-sans text-[11px] text-stone-400 leading-relaxed">
                Bluxton Hill provides a designated heliport pad on our roof deck. Dignitaries and guests requesting private armored escort services from Murtala Muhammed International Airport (LOS) must coordinate with the desk 48 hours prior to arrival.
              </p>
            </div>

          </div>

          {/* Right Column: Contact form */}
          <div className="lg:col-span-7 bg-tint border border-charcoal/10 p-8 md:p-10 rounded-none">
            
            <AnimatePresence mode="wait">
              {isSent ? (
                <motion.div
                  key="sent-state"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center text-center py-12"
                >
                  <div className="p-4 bg-bronze/15 rounded-none border border-bronze/20 text-bronze mb-6">
                    <CheckCircle className="w-12 h-12 stroke-[1.25]" />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-bronze font-bold block mb-1">
                    Transmission Successful
                  </span>
                  <h3 className="font-serif text-2xl text-charcoal font-light mb-4">
                    Portfolios Received
                  </h3>
                  <p className="font-sans text-xs text-charcoal/60 leading-relaxed max-w-sm">
                    We have received your elite inquiry. Our Chief Concierge or Butler team will prepare a custom correspondence portfolio and connect back within 15 minutes.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form-state"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-6"
                >
                  <h3 className="font-serif text-2xl text-charcoal tracking-wide font-medium">
                    Transmit an Inquiry
                  </h3>
                  
                  {/* Name field */}
                  <div className="flex flex-col gap-1 border-b border-charcoal/20 pb-2 focus-within:border-bronze transition-colors duration-300">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-bronze font-sans font-semibold">Your Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Alero Adeleke"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-transparent text-charcoal text-xs pt-1 focus:outline-none transition-colors w-full"
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-1 border-b border-charcoal/20 pb-2 focus-within:border-bronze transition-colors duration-300">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-bronze font-sans font-semibold">Your Email Address</label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="e.g. alero@condenast.co.uk"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-transparent text-charcoal text-xs pt-1 focus:outline-none transition-colors w-full"
                    />
                  </div>

                  {/* Subject Dropdown */}
                  <div className="flex flex-col gap-1 border-b border-charcoal/20 pb-2 focus-within:border-bronze transition-colors duration-300">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-bronze font-sans font-semibold">Nature of Inquiry</label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="bg-transparent text-charcoal text-xs pt-1 focus:outline-none transition-colors w-full appearance-none cursor-pointer"
                    >
                      <option value="reservation">VIP Suite Reservation Inquiry</option>
                      <option value="airport">Armored Airport Shuttle & Heliport Access</option>
                      <option value="dining">Private Obsidian Lounge Gastronomy Events</option>
                      <option value="press">Press Portfolio & Curated Art Curations</option>
                      <option value="other">Bespoke Concierge Requests</option>
                    </select>
                  </div>

                  {/* Message field - Underline-only */}
                  <div className="flex flex-col gap-1 border-b border-charcoal/20 pb-2 focus-within:border-bronze transition-colors duration-300">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-bronze font-sans font-semibold">Message Narrative</label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="Describe your schedule, specific suite desires, or private arrival parameters..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="bg-transparent text-charcoal text-xs pt-1 focus:outline-none resize-none transition-colors w-full"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    id="contact-submit"
                    type="submit"
                    className="btn-bronze btn-bronze-hover w-full py-4 mt-4 rounded-none cursor-pointer text-xs tracking-widest uppercase font-medium flex items-center justify-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5 stroke-[1.25]" /> Transmit To Concierge Desk
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

          </div>

        </div>
      </div>
    </section>
  );
}
