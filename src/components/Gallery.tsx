"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const images = [
  {
    url: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2074&auto=format&fit=crop",
    category: "Weddings",
    title: "The Grand Ballroom",
  },
  {
    url: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=2069&auto=format&fit=crop",
    category: "Corporate",
    title: "Gala Dinner",
  },
  {
    url: "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=2070&auto=format&fit=crop",
    category: "Birthdays",
    title: "Luxe Celebration",
  },
  {
    url: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?q=80&w=2070&auto=format&fit=crop",
    category: "Decor",
    title: "Floral Artistry",
  },
  {
    url: "https://images.unsplash.com/photo-1510076857177-7470076d4098?q=80&w=2072&auto=format&fit=crop",
    category: "Weddings",
    title: "Garden Ceremony",
  },
  {
    url: "https://images.unsplash.com/photo-1530103043960-ef38714abb15?q=80&w=2070&auto=format&fit=crop",
    category: "Decor",
    title: "Table Scape",
  },
];

const Gallery = () => {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Weddings", "Corporate", "Birthdays", "Decor"];

  const filteredImages = filter === "All" 
    ? images 
    : images.filter(img => img.category === filter);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-luxury-cream">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-gold-600 uppercase tracking-[0.3em] text-xs mb-4 block"
            >
              Our Portfolio
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-serif text-luxury-black"
            >
              Cinematic Moments
            </motion.h2>
          </div>

          <div className="flex flex-wrap gap-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-xs uppercase tracking-widest pb-1 border-b-2 transition-all duration-300 ${
                  filter === cat ? "border-gold-600 text-gold-600" : "border-transparent text-gray-400 hover:text-luxury-black"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredImages.map((img, index) => (
            <motion.div
              layout
              key={img.url}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative h-[400px] overflow-hidden cursor-pointer"
            >
              <img 
                src={img.url} 
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center text-center p-6">
                <span className="text-gold-300 text-xs uppercase tracking-widest mb-2">{img.category}</span>
                <h3 className="text-white text-2xl font-serif">{img.title}</h3>
                <div className="w-12 h-[1px] bg-white mt-4 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;
