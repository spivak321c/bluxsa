import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Maximize2, Bed, Eye, Star, X, Check, ArrowRight } from "lucide-react";
import { SUITES } from "../data";
import { Suite } from "../types";

interface SuitesSectionProps {
  onOpenBooking: (suiteId?: string) => void;
}

export default function SuitesSection({ onOpenBooking }: SuitesSectionProps) {
  const [selectedSuite, setSelectedSuite] = useState<Suite | null>(null);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <section id="suites" className="py-24 md:py-32 bg-tint border-t border-charcoal/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <span className="eyebrow mb-3 block">
            Accommodations
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal tracking-tight leading-tight mb-4 font-light hairline inline-block">
            Our Suites & Private Sanctums
          </h2>
          <p className="font-sans text-xs md:text-sm text-charcoal/60 leading-relaxed mt-8">
            Designed as high-end residential retreats, each suite balances rich architectural forms, custom Nigerian artwork, and absolute soundproofed serenity.
          </p>
        </div>

        {/* Suites Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12" id="suites-grid">
          {SUITES.map((suite, index) => (
            <motion.div
              key={suite.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              viewport={{ once: true, margin: "-50px" }}
              className="bg-ivory border border-charcoal/10 hover:border-bronze/40 transition-all duration-500 flex flex-col group h-full rounded-none"
            >
              {/* Suite Image */}
              <div 
                className="relative overflow-hidden aspect-[4/5] w-full bg-charcoal/10 rounded-none cursor-pointer"
                onClick={() => setSelectedSuite(suite)}
              >
                <img
                  src={suite.image}
                  alt={suite.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-80" />
                
                {/* Rating badge */}
                <div className="absolute top-4 right-4 bg-ivory/95 backdrop-blur-sm text-charcoal px-2.5 py-1 text-[10px] font-sans font-bold flex items-center gap-1 shadow-sm rounded-none">
                  <Star className="w-3 h-3 text-bronze fill-bronze" />
                  {suite.rating.toFixed(1)}
                </div>
              </div>

              {/* Suite Details Body */}
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                {/* Name Left, Price Right */}
                <div className="flex items-baseline justify-between gap-3 mb-4">
                  <h3 
                    onClick={() => setSelectedSuite(suite)}
                    className="font-serif text-xl md:text-2xl text-charcoal hover:text-bronze transition-colors duration-300 font-medium tracking-wide cursor-pointer"
                  >
                    {suite.name}
                  </h3>
                  <span className="eyebrow whitespace-nowrap text-bronze">
                    from {formatPrice(suite.price)}
                  </span>
                </div>
                
                <p className="font-sans text-xs text-charcoal/60 leading-relaxed mb-6 flex-grow">
                  {suite.description}
                </p>

                {/* Quick Specs Bar */}
                <div className="grid grid-cols-3 gap-2 border-t border-b border-charcoal/10 py-4 mb-6">
                  <div className="flex items-center gap-1.5 text-charcoal/70">
                    <Maximize2 className="w-3.5 h-3.5 text-bronze" />
                    <span className="text-[10px] uppercase font-sans tracking-wider">{suite.size}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-charcoal/70">
                    <Bed className="w-3.5 h-3.5 text-bronze" />
                    <span className="text-[10px] uppercase font-sans tracking-wider truncate">{suite.bed}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-charcoal/70">
                    <Eye className="w-3.5 h-3.5 text-bronze" />
                    <span className="text-[10px] uppercase font-sans tracking-wider truncate">{suite.view.split(" ")[0]} View</span>
                  </div>
                </div>

                {/* Tags - square, no fill */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {suite.features.slice(0, 3).map((feat) => (
                    <span
                      key={feat}
                      className="text-[0.65rem] uppercase tracking-[0.2em] border border-charcoal/15 px-3 py-1.5 text-charcoal/80 font-sans font-medium rounded-none bg-transparent"
                    >
                      {feat}
                    </span>
                  ))}
                </div>

                {/* Action Row - divider + full width outline bronze */}
                <div className="border-t border-charcoal/10 pt-6 mt-auto">
                  <button
                    onClick={() => onOpenBooking(suite.id)}
                    className="btn-outline-bronze btn-outline-bronze-hover w-full text-center rounded-none cursor-pointer"
                  >
                    Reserve Suite
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Explore Suite Details Modal */}
      <AnimatePresence>
        {selectedSuite && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSuite(null)}
              className="fixed inset-0 bg-[#000] z-50 cursor-pointer"
              id="suite-modal-backdrop"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4 }}
              className="fixed inset-x-6 top-10 bottom-10 md:inset-x-20 md:top-16 md:bottom-16 lg:inset-x-32 lg:top-20 lg:bottom-20 bg-ivory z-50 overflow-y-auto no-scrollbar shadow-2xl flex flex-col max-w-5xl mx-auto rounded-none border border-charcoal/10"
              id="suite-modal-body"
            >
              {/* Header Close button */}
              <button
                id="close-suite-modal"
                onClick={() => setSelectedSuite(null)}
                className="absolute top-4 right-4 bg-charcoal hover:bg-bronze text-ivory p-2 z-50 rounded-none transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5 stroke-[1.25]" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 h-full">
                
                {/* Images left panel */}
                <div className="lg:col-span-6 relative bg-zinc-900 h-64 lg:h-auto min-h-[300px]">
                  <img
                    src={selectedSuite.image}
                    alt={selectedSuite.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
                  
                  <div className="absolute bottom-8 left-8 text-white">
                    <span className="text-xs uppercase tracking-[0.3em] text-bronze-soft font-sans font-bold block mb-2">
                      Bespoke Sanctuary
                    </span>
                    <h4 className="font-serif text-3xl font-light tracking-wide text-ivory">
                      {selectedSuite.name}
                    </h4>
                  </div>
                </div>

                {/* Content right panel */}
                <div className="lg:col-span-6 p-8 md:p-12 flex flex-col justify-between overflow-y-auto h-full bg-ivory">
                  <div>
                    {/* Size and specs */}
                    <div className="flex items-center gap-6 border-b border-charcoal/10 pb-6 mb-8 text-xs text-charcoal/60">
                      <div>
                        <span className="uppercase text-[9px] tracking-widest text-bronze font-semibold block mb-1">Dimensions</span>
                        <span className="font-serif text-sm text-charcoal font-semibold">{selectedSuite.size}</span>
                      </div>
                      <div className="border-l border-charcoal/10 h-8" />
                      <div>
                        <span className="uppercase text-[9px] tracking-widest text-bronze font-semibold block mb-1">Bed Configuration</span>
                        <span className="font-serif text-sm text-charcoal font-semibold">{selectedSuite.bed}</span>
                      </div>
                      <div className="border-l border-charcoal/10 h-8" />
                      <div>
                        <span className="uppercase text-[9px] tracking-widest text-bronze font-semibold block mb-1">Vistas</span>
                        <span className="font-serif text-sm text-charcoal font-semibold">{selectedSuite.view}</span>
                      </div>
                    </div>

                    {/* Description Narrative */}
                    <h5 className="font-serif text-xl text-charcoal tracking-wide mb-4 font-semibold">
                      Architectural Design & Philosophy
                    </h5>
                    <p className="font-sans text-xs text-charcoal/70 leading-relaxed mb-8">
                      {selectedSuite.detailedDescription}
                    </p>

                    {/* Features checklist */}
                    <h5 className="font-serif text-lg text-charcoal tracking-wide mb-4 font-semibold">
                      Included Privileges & Comforts
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                      {selectedSuite.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-bronze/15 text-bronze flex items-center justify-center rounded-none shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[1.5]" />
                          </div>
                          <span className="font-sans text-xs text-charcoal/80">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions reservation footer */}
                  <div className="border-t border-charcoal/10 pt-8 mt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-bronze font-bold block mb-1">Rate per Night</span>
                      <span className="font-serif text-2xl text-charcoal font-semibold">{formatPrice(selectedSuite.price)}</span>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedSuite(null);
                        onOpenBooking(selectedSuite.id);
                      }}
                      className="btn-bronze font-bold flex items-center justify-center gap-2 rounded-none"
                    >
                      Instant Booking <ArrowRight className="w-4 h-4 stroke-[1.25]" />
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
