"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "The Consultation",
    description: "We begin with an intimate conversation to understand your vision, style, and the emotions you wish to evoke.",
  },
  {
    number: "02",
    title: "Design & Concept",
    description: "Our artisans create a bespoke mood board and conceptual design that brings your story to life.",
  },
  {
    number: "03",
    title: "Curated Planning",
    description: "Every detail, from the finest linens to the perfect lighting, is meticulously selected and managed.",
  },
  {
    number: "04",
    title: "The Masterpiece",
    description: "On the day of the event, our team ensures a seamless execution, allowing you to be present in the moment.",
  },
];

const Timeline = () => {
  return (
    <section id="process" className="py-24 md:py-32 bg-luxury-black text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold-400 uppercase tracking-[0.3em] text-xs mb-4 block"
          >
            The Journey
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif"
          >
            Our Process
          </motion.h2>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 -translate-x-1/2 w-[1px] h-full bg-gold-900 hidden md:block" />

          <div className="space-y-24 md:space-y-48">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`flex flex-col md:flex-row items-center ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="w-full md:w-1/2 px-6 md:px-12 mb-8 md:mb-0">
                  <div className={`text-center ${index % 2 === 0 ? "md:text-left" : "md:text-right"}`}>
                    <span className="text-6xl md:text-8xl font-serif text-gold-900/30 block mb-4">
                      {step.number}
                    </span>
                    <h3 className="text-2xl md:text-4xl font-serif text-gold-400 mb-6">{step.title}</h3>
                    <p className="text-gray-400 font-light leading-relaxed max-w-md mx-auto md:mx-0">
                      {step.description}
                    </p>
                  </div>
                </div>
                
                {/* Center Circle */}
                <div className="relative z-10 w-4 h-4 rounded-full bg-gold-600 hidden md:block" />
                
                <div className="w-full md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
