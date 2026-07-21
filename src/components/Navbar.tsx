import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Compass, ArrowRight } from "lucide-react";

interface NavbarProps {
  onOpenBooking: (suiteId?: string) => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: "The Experience", href: "#experience" },
    { name: "Suites & Sanctum", href: "#suites" },
    { name: "Amenities & Dining", href: "#amenities" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  const handleLinkClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // Navbar height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <header
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-ivory/95 backdrop-blur-md border-b border-charcoal/10 py-4 shadow-sm"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-3 group"
            id="nav-logo"
          >
            <Compass
              className={`w-6 h-6 stroke-[1.25] transition-transform duration-700 group-hover:rotate-180 ${
                isScrolled ? "text-bronze" : "text-bronze-soft"
              }`}
            />
            <div className="flex flex-col">
              <span
                className={`font-serif text-lg tracking-[0.32em] font-light leading-tight transition-colors duration-500 ${
                  isScrolled ? "text-charcoal" : "text-ivory"
                }`}
              >
                BLUXTON{"\u00A0"}HILL
              </span>
              <span
                className={`text-[9px] uppercase tracking-[0.4em] font-sans font-semibold -mt-0.5 ml-1 transition-colors duration-500 ${
                  isScrolled ? "text-bronze" : "text-bronze-soft"
                }`}
              >
                Nigeria
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-10" id="desktop-nav">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className={`font-sans text-[0.72rem] uppercase tracking-[0.22em] transition-colors duration-300 font-medium py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] hover:after:w-full after:transition-all after:duration-300 ${
                  isScrolled
                    ? "text-charcoal/80 hover:text-bronze after:bg-bronze"
                    : "text-ivory/80 hover:text-bronze-soft after:bg-bronze-soft"
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            {isScrolled ? (
              <button
                id="desktop-book-cta"
                onClick={() => onOpenBooking()}
                className="btn-bronze px-8 py-2.5 text-[0.72rem] tracking-[0.22em] font-medium rounded-none cursor-pointer"
              >
                Book a Stay
              </button>
            ) : (
              <button
                id="desktop-book-cta"
                onClick={() => onOpenBooking()}
                className="bg-transparent hover:bg-ivory/10 text-ivory border border-ivory/30 hover:border-ivory font-sans text-[0.72rem] uppercase tracking-[0.22em] px-8 py-2.5 font-medium transition-all duration-300 rounded-none cursor-pointer"
              >
                Book a Stay
              </button>
            )}
          </div>

          {/* Mobile Menu Trigger */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(true)}
            className={`lg:hidden transition-colors p-1 ${
              isScrolled ? "text-charcoal hover:text-bronze" : "text-ivory hover:text-bronze-soft"
            }`}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6 stroke-[1.25]" />
          </button>
        </div>
      </header>

      {/* Full-screen Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-nav-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 bg-ivory z-50 flex flex-col justify-between p-8 md:p-12"
          >
            {/* Header in overlay */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Compass className="w-6 h-6 text-bronze stroke-[1.25]" />
                <div className="flex flex-col">
                  <span className="font-serif text-lg tracking-[0.32em] text-charcoal font-light">
                    BLUXTON{"\u00A0"}HILL
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.4em] text-bronze font-sans font-semibold -mt-0.5 ml-1">
                    Nigeria
                  </span>
                </div>
              </div>
              <button
                id="close-mobile-menu"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-charcoal hover:text-bronze transition-colors p-1 border border-charcoal/10 rounded-none"
                aria-label="Close menu"
              >
                <X className="w-6 h-6 stroke-[1.25]" />
              </button>
            </div>

            {/* Menu Links */}
            <div className="flex flex-col gap-6 my-auto">
              <span className="text-[10px] tracking-[0.3em] uppercase text-bronze font-sans font-semibold">
                Menu
              </span>
              <div className="flex flex-col gap-4">
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.06, duration: 0.5, ease: "easeOut" }}
                    className="font-serif text-4xl text-charcoal hover:text-bronze transition-colors duration-300 font-light"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Footer in overlay */}
            <div className="flex flex-col gap-6">
              <button
                id="mobile-overlay-book-cta"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full btn-bronze font-sans text-xs uppercase tracking-[0.22em] py-4 transition-all duration-300 flex items-center justify-center gap-2 font-medium cursor-pointer"
              >
                Book a Stay <ArrowRight className="w-4 h-4 stroke-[1.25]" />
              </button>
              <div className="flex flex-col text-center gap-1">
                <p className="font-sans text-[11px] text-charcoal/50 tracking-wider">
                  Bluxton Hill Road, Ikoyi, Lagos, Nigeria
                </p>
                <p className="font-sans text-[11px] text-bronze tracking-widest uppercase">
                  reservations@bluxtonhill.com
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
