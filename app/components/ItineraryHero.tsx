"use client";

import React from "react";
import { motion } from "framer-motion";

const ItineraryHero = () => {
  return (
    <section className="relative w-full h-[70vh] flex items-center justify-center text-center overflow-hidden">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
        }}
      ></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 px-6"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
          A Week in Lake Maggiore 🇮🇹
        </h1>
        <p className="text-lg md:text-xl text-white/90 max-w-2xl">
          Join us for a few unforgettable days of sunshine, food, and celebration
          as we get married in beautiful Stresa.
        </p>
      </motion.div>
    </section>
  );
};

export default ItineraryHero;