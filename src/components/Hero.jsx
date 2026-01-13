import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const heroSlides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&q=80",
    title: "The Festive Edit",
    subtitle: "Founded by Dipika Kakar Ibrahim"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80",
    title: "Timeless Zewar",
    subtitle: "Handcrafted Elegance"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1595967783875-c371f35d8049?auto=format&fit=crop&q=80",
    title: "New Arrivals",
    subtitle: "Modern Silhouettes"
  }
];

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.12 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
          className="absolute inset-0"
        >
          {/* Background */}
          <div
            className="absolute inset-0 bg-cover bg-center scale-110"
            style={{ backgroundImage: `url(${heroSlides[index].image})` }}
          />

          {/* Luxury Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.span
          key={`sub-${index}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-[10px] md:text-xs uppercase tracking-[0.45em] text-white/80 mb-8"
        >
          {heroSlides[index].subtitle}
        </motion.span>

        <motion.h2
          key={`title-${index}`}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1 }}
          className="text-5xl md:text-[96px] leading-tight font-serif italic text-white mb-12 drop-shadow-xl"
        >
          {heroSlides[index].title}
        </motion.h2>

        <motion.button
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          className="px-12 py-4 border border-white/70 text-white text-[10px] uppercase tracking-[0.35em] backdrop-blur-sm hover:bg-white hover:text-black transition-all duration-500"
        >
          Shop Collection
        </motion.button>

        {/* Indicators */}
        <div className="absolute bottom-10 flex gap-4">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-[2px] transition-all duration-500 ${
                index === i ? "w-14 bg-white" : "w-7 bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
