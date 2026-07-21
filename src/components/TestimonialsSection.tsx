import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6500);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const slideVariants = {
    enter: {
      opacity: 0,
    },
    center: {
      opacity: 1,
      transition: { duration: 1.0, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.8, ease: "easeIn" },
    },
  };

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-charcoal text-ivory overflow-hidden relative border-t border-ivory/5">
      {/* Decorative luxury abstract circles */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-bronze-soft/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-stone-800/20 blur-[90px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center">
        
        {/* Quote Icon - extremely thin, delicate layout */}
        <div className="mb-8 text-bronze-soft">
          <Quote className="w-12 h-12 stroke-[0.75] opacity-80" />
        </div>

        {/* Carousel Window */}
        <div className="relative min-h-[250px] md:min-h-[200px] w-full flex items-center justify-center text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="flex flex-col items-center max-w-2xl"
              id={`testimonial-slide-${currentIndex}`}
            >
              {/* Star Rating - clean, elegant */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: TESTIMONIALS[currentIndex].rating }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-bronze stroke-[1.25] fill-bronze" />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="font-serif text-xl sm:text-2xl md:text-3xl text-ivory/90 leading-relaxed font-light mb-8 italic">
                “{TESTIMONIALS[currentIndex].text}”
              </blockquote>

              {/* Author Detail */}
              <cite className="not-italic flex flex-col items-center">
                <span className="font-serif text-ivory font-medium tracking-wide text-lg">
                  {TESTIMONIALS[currentIndex].author}
                </span>
                <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-bronze mt-2 font-medium">
                  {TESTIMONIALS[currentIndex].role} — {TESTIMONIALS[currentIndex].location}
                </span>
              </cite>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls row with progress indicators */}
        <div className="flex items-center gap-6 mt-12 border-t border-ivory/10 pt-8 w-full max-w-xs justify-between">
          <button
            id="prev-testimonial"
            onClick={handlePrev}
            className="p-2.5 border border-ivory/10 hover:border-bronze hover:text-bronze transition-colors rounded-none text-ivory/70 cursor-pointer"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5 stroke-[1.25]" />
          </button>

          {/* Progress dots as flat interactive loading bars */}
          <div className="flex gap-2.5 items-center">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                className="relative h-[2px] cursor-pointer bg-ivory/20 transition-all duration-300"
                style={{ width: idx === currentIndex ? "40px" : "16px" }}
                aria-label={`Go to slide ${idx + 1}`}
              >
                {idx === currentIndex && (
                  <motion.div
                    key={currentIndex}
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 6.5, ease: "linear" }}
                    className="absolute inset-0 bg-bronze"
                  />
                )}
              </button>
            ))}
          </div>

          <button
            id="next-testimonial"
            onClick={handleNext}
            className="p-2.5 border border-ivory/10 hover:border-bronze hover:text-bronze transition-colors rounded-none text-ivory/70 cursor-pointer"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5 stroke-[1.25]" />
          </button>
        </div>

        {/* Mobile slide indicator counter */}
        <div className="mt-4 text-[10px] uppercase tracking-[0.25em] text-ivory/40 font-sans font-bold md:hidden">
          {currentIndex + 1} / {TESTIMONIALS.length}
        </div>

      </div>
    </section>
  );
}
