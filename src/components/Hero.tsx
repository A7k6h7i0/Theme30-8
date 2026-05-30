"use client";

import { motion } from "framer-motion";
import { Reveal } from "./Reveal";

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop')`,
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <div className="flex flex-col items-center">
          <Reveal delay={0.3}>
            <span className="text-gold-300 uppercase tracking-[0.5em] text-sm md:text-base mb-6 block">
              Crafting Unforgettable Moments
            </span>
          </Reveal>
          
          <Reveal delay={0.5}>
            <h1 className="text-5xl md:text-8xl text-white font-serif mb-8 leading-tight">
              Where Dreams <br />
              <span className="italic">Find Their Home</span>
            </h1>
          </Reveal>

          <Reveal delay={0.7}>
            <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed">
              Bespoke wedding and event planning for the most discerning clients. 
              We turn your vision into a cinematic reality.
            </p>
          </Reveal>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex flex-col md:flex-row items-center justify-center gap-6"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-gold-600 text-white uppercase tracking-widest text-xs hover:bg-gold-700 transition-colors"
            >
              Explore Our Portfolio
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 border border-white text-white uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all"
            >
              Book a Consultation
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-white/50 text-[10px] uppercase tracking-widest mb-4">Scroll</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
