"use client";

import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative w-full h-screen flex items-center justify-center text-center px-4 overflow-hidden">
      
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
        }}
      />

      {/* Gradient overlay (softer + more elegant) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/40" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10 text-white pt-24"
      >
        <h1 className="text-5xl md:text-7xl font-light tracking-wide font-serif">
  Karly & Ollie
</h1>

        <p className="mt-6 text-xl font-sans">
  17th July 2027
</p>

        <p className="mt-2 text-lg md:text-xl opacity-90">
          Stresa, Lake Maggiore
        </p>

        {/* CTA */}
        <a
          href="#rsvp"
          className="inline-block mt-10 px-8 py-3 bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-full hover:bg-white/30 transition-all duration-300"
        >
          RSVP
        </a>
      </motion.div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 animate-bounce text-xl">
        ↓
      </div>
    </section>
  );
};

export default Hero;