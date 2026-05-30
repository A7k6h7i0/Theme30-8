"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Gallery", href: "#gallery" },
    { name: "Our Process", href: "#process" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled ? "bg-white/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link href="/" className="group">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col"
          >
            <span className={`text-2xl md:text-3xl font-serif tracking-widest uppercase ${isScrolled ? "text-luxury-black" : "text-white"}`}>
              Elysian
            </span>
            <span className={`text-[10px] tracking-[0.3em] uppercase text-center ${isScrolled ? "text-gold-600" : "text-gold-300"}`}>
              Events
            </span>
          </motion.div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-12">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm uppercase tracking-widest hover:text-gold-500 transition-colors ${
                isScrolled ? "text-luxury-black" : "text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <button className={`px-8 py-3 border text-xs uppercase tracking-widest transition-all duration-300 ${
            isScrolled 
              ? "border-luxury-black text-luxury-black hover:bg-luxury-black hover:text-white" 
              : "border-white text-white hover:bg-white hover:text-luxury-black"
          }`}>
            Inquire Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={isScrolled ? "text-luxury-black" : "text-white"} />
          ) : (
            <Menu className={isScrolled ? "text-luxury-black" : "text-white"} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-luxury-black z-40 flex flex-col items-center justify-center space-y-8 md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-serif text-white tracking-widest hover:text-gold-400"
              >
                {link.name}
              </Link>
            ))}
            <button className="px-10 py-4 border border-gold-400 text-gold-400 text-sm uppercase tracking-widest">
              Inquire Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
