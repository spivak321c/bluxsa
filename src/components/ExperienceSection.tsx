import { motion } from "motion/react";
import { Sparkles, Brush, ShieldCheck } from "lucide-react";
import { EXPERIENCE_IMAGES } from "../data";

export default function ExperienceSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const imageVariants = (direction: "left" | "right" | "up") => {
    const xOffset = direction === "left" ? -40 : direction === "right" ? 40 : 0;
    const yOffset = direction === "up" ? 40 : 0;
    return {
      hidden: { opacity: 0, x: xOffset, y: yOffset },
      visible: {
        opacity: 1,
        x: 0,
        y: 0,
        transition: { duration: 1, ease: "easeOut" },
      },
    };
  };

  return (
    <section id="experience" className="py-24 md:py-32 bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Editorial Copy */}
          <motion.div
            className="lg:col-span-5 flex flex-col justify-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.span
              variants={itemVariants}
              className="eyebrow mb-3"
            >
              The Experience
            </motion.span>
            
            <motion.h2
              variants={itemVariants}
              className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal tracking-tight leading-tight mb-8 font-light hairline inline-block"
            >
              A private, quiet opulence — where refined serenity meets contemporary luxury.
            </motion.h2>
            
            <motion.p
              variants={itemVariants}
              className="font-sans text-sm text-charcoal/70 leading-relaxed mb-6 mt-6"
            >
              Tucked away on the prestigious heights of Bluxton Hill, our boutique hotel offers a private sanctuary for high-net-worth patrons — an exclusive enclave where the hectic rhythm of the city yields to absolute, silent grace.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="font-sans text-sm text-charcoal/70 leading-relaxed mb-8"
            >
              Every detail is meticulously curated to cultivate peace, celebrating our heritage with a world-class collection of contemporary Nigerian oil portraits, custom-commissioned sculptures, and bespoke furniture — crafted, with quiet precision, from sustainable regional timbers.
            </motion.p>

            {/* Premium Highlights */}
            <motion.div variants={itemVariants} className="flex flex-col gap-6 border-t border-charcoal/10 pt-8">
              {/* Highlight 1 */}
              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-bronze/10 rounded-full text-bronze mt-0.5">
                  <Sparkles className="w-4 h-4 stroke-[1.25]" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-charcoal font-medium">Bespoke 24/7 Butler Service</h4>
                  <p className="font-sans text-xs text-charcoal/60 mt-1">
                    An intuitive 1:1 guest-to-butler ratio anticipating every desire, from in-suite curated tasting menus to unpacking your luggage with perfect care.
                  </p>
                </div>
              </div>

              {/* Highlight 2 */}
              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-bronze/10 rounded-full text-bronze mt-0.5">
                  <Brush className="w-4 h-4 stroke-[1.25]" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-charcoal font-medium">Curated Nigerian Fine Art</h4>
                  <p className="font-sans text-xs text-charcoal/60 mt-1">
                    A private gallery experience integrated directly into your stay. Each hallway and suite displays original works by Nigeria's most celebrated contemporary painters.
                  </p>
                </div>
              </div>

              {/* Highlight 3 */}
              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-bronze/10 rounded-full text-bronze mt-0.5">
                  <ShieldCheck className="w-4 h-4 stroke-[1.25]" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-charcoal font-medium">Prestige Security & Confidentiality</h4>
                  <p className="font-sans text-xs text-charcoal/60 mt-1">
                    Fully-gated perimeter, state-of-the-art secure entries, and private elevator lobbies to ensure absolute safety and ultimate discretion for our VIP guests.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Asymmetrical Overlapping Image Pair */}
          <div className="lg:col-span-7 relative h-[500px] md:h-[600px] w-full flex items-center justify-center">
            <div className="relative w-full h-full max-w-[500px] md:max-w-full">
              
              {/* Image 1: One Large Top-Right */}
              <motion.div
                className="absolute right-0 top-0 w-4/5 h-[340px] md:h-[440px] overflow-hidden shadow-lg z-10"
                variants={imageVariants("right")}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <div className="w-full h-full overflow-hidden group">
                  <img
                    src={EXPERIENCE_IMAGES.facade}
                    alt="Bluxton Hill Architectural Exterior"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
                </div>
              </motion.div>

              {/* Image 2: One Smaller Bottom-Left with 8px Ivory Frame */}
              <motion.div
                className="absolute left-0 bottom-4 w-[55%] h-[200px] md:h-[260px] overflow-hidden shadow-2xl border-8 border-ivory z-20"
                variants={imageVariants("up")}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <div className="w-full h-full overflow-hidden group">
                  <img
                    src={EXPERIENCE_IMAGES.art}
                    alt="Curated contemporary portraiture at Bluxton Hill"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
                </div>
              </motion.div>

              {/* Luxury Accent Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                viewport={{ once: true }}
                className="absolute left-[58%] bottom-16 bg-bronze text-ivory p-6 z-30 shadow-lg hidden md:block max-w-[180px]"
              >
                <span className="font-serif text-3xl font-light">100%</span>
                <p className="font-sans text-[10px] uppercase tracking-widest leading-normal mt-1.5 font-bold">
                  Bespoke African Hospitality & Sanctuary
                </p>
              </motion.div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
