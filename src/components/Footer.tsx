"use client";

import { motion } from "framer-motion";
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-24">
          {/* Contact Info */}
          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-gold-600 uppercase tracking-[0.3em] text-xs mb-4 block"
            >
              Get In Touch
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-serif text-luxury-black mb-12"
            >
              Let's Create Your <br />
              <span className="italic text-gold-600">Masterpiece</span>
            </motion.h2>

            <div className="space-y-8">
              <div className="flex items-center space-x-6 text-gray-600">
                <div className="w-12 h-12 rounded-full border border-gold-200 flex items-center justify-center text-gold-600">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400">Call Us</p>
                  <p className="text-lg">+1 (234) 567-890</p>
                </div>
              </div>
              <div className="flex items-center space-x-6 text-gray-600">
                <div className="w-12 h-12 rounded-full border border-gold-200 flex items-center justify-center text-gold-600">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400">Email Us</p>
                  <p className="text-lg">hello@elysianevents.com</p>
                </div>
              </div>
              <div className="flex items-center space-x-6 text-gray-600">
                <div className="w-12 h-12 rounded-full border border-gold-200 flex items-center justify-center text-gold-600">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400">Visit Us</p>
                  <p className="text-lg">123 Luxury Lane, Beverly Hills, CA</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-luxury-cream p-10 md:p-16">
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-500">Full Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-gray-300 py-2 focus:border-gold-600 outline-none transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-500">Email Address</label>
                  <input type="email" className="w-full bg-transparent border-b border-gray-300 py-2 focus:border-gold-600 outline-none transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-500">Event Type</label>
                <select className="w-full bg-transparent border-b border-gray-300 py-2 focus:border-gold-600 outline-none transition-colors">
                  <option>Wedding</option>
                  <option>Corporate</option>
                  <option>Birthday</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-500">Message</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-gray-300 py-2 focus:border-gold-600 outline-none transition-colors resize-none"></textarea>
              </div>
              <button className="w-full py-5 bg-luxury-black text-white uppercase tracking-[0.3em] text-xs hover:bg-gold-700 transition-colors duration-500">
                Send Inquiry
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-100 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col">
            <span className="text-xl font-serif tracking-widest uppercase text-luxury-black">
              Elysian
            </span>
            <span className="text-[8px] tracking-[0.3em] uppercase text-center text-gold-600">
              Events
            </span>
          </div>

          <div className="flex space-x-8">
            <a href="#" className="text-gray-400 hover:text-gold-600 transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-gold-600 transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-gold-600 transition-colors"><Twitter size={20} /></a>
          </div>

          <p className="text-[10px] uppercase tracking-widest text-gray-400">
            © 2026 Elysian Events. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
