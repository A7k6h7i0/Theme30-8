"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles, Briefcase, PartyPopper } from "lucide-react";

const services = [
  {
    title: "Wedding Planning",
    description: "From concept to 'I do', we handle every detail of your special day with precision and grace.",
    icon: Heart,
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop",
  },
  {
    title: "Decorations",
    description: "Transforming venues into ethereal landscapes with bespoke floral designs and luxury styling.",
    icon: Sparkles,
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Corporate Events",
    description: "Sophisticated event management for high-profile corporate gatherings and gala dinners.",
    icon: Briefcase,
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop",
  },
  {
    title: "Birthday Events",
    description: "Celebrating life's milestones with luxury parties that reflect your unique personality.",
    icon: PartyPopper,
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=2036&auto=format&fit=crop",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold-600 uppercase tracking-[0.3em] text-xs mb-4 block"
          >
            Our Expertise
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif text-luxury-black"
          >
            Exquisite Services
          </motion.h2>
          <div className="w-24 h-[1px] bg-gold-400 mx-auto mt-8" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden h-[500px] flex items-end"
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 transition-transform duration-1000 group-hover:scale-110"
                style={{ 
                  backgroundImage: `url('${service.image}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-500" />
              </div>

              {/* Content */}
              <div className="relative z-10 p-10 w-full">
                <div className="mb-6 transform transition-transform duration-500 group-hover:-translate-y-2">
                  <service.icon className="text-gold-300 w-8 h-8 mb-4" />
                  <h3 className="text-3xl font-serif text-white mb-4">{service.title}</h3>
                  <p className="text-white/70 font-light leading-relaxed max-w-md opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {service.description}
                  </p>
                </div>
                <button className="text-white text-xs uppercase tracking-widest border-b border-gold-400 pb-2 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  Discover More
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
