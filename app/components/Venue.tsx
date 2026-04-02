"use client";

import React, { useRef, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "framer-motion";

const venues = [
  {
    icon: "⛪",
    title: "Ceremony",
    name: "Isola dei Pescatori",
    description:
      "Our ceremony will take place on the beautiful Isola dei Pescatori, a charming island on Lake Maggiore.",
    map: "https://www.google.com/maps?q=Isola+dei+Pescatori&output=embed",
  },
  {
    icon: "🚤",
    title: "Boat Party",
    name: "Lake Maggiore",
    description:
      "After the ceremony, we’ll cruise around the Borromean Islands with food, drinks, and music.",
    map: "https://www.google.com/maps?q=Lake+Maggiore&output=embed",
  },
  {
    icon: "🍸",
    title: "Reception",
    name: "Hotel La Palma Sky Bar",
    description:
      "We’ll return to Stresa for a buffet dinner at the Sky Bar of Hotel La Palma, followed by drinks in town.",
    map: "https://www.google.com/maps?q=Hotel+La+Palma+Stresa&output=embed",
  },
];

const Venue = () => {
  return (
    <section className="w-full bg-white flex flex-col items-center px-4 py-16">
      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-semibold mb-4 text-gray-800 text-center">
        Venues
      </h2>

      {/* Intro */}
      <p className="text-gray-600 mb-12 text-center max-w-xl">
        Our wedding will take you on a journey across Lake Maggiore — from a beautiful island ceremony, to a sunset cruise, and an evening celebration in Stresa.
      </p>

      {/* Cards */}
      <div className="w-full max-w-5xl flex flex-col gap-10">
        {venues.map((venue, index) => (
          <AnimatedCard key={index} venue={venue} delay={index * 0.2} />
        ))}
      </div>
    </section>
  );
};

const AnimatedCard = ({ venue, delay }: any) => {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-100px 0px -100px 0px" });
  const controls = useAnimation();

  useEffect(() => {
    if (inView) controls.start("visible");
    else controls.start("hidden");
  }, [inView, controls]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.6, delay }}
      className="bg-gray-50 rounded-xl shadow-md overflow-hidden flex flex-col md:flex-row"
    >
      {/* Map */}
      <div className="w-full md:w-1/2 h-64">
        <iframe
          src={venue.map}
          width="100%"
          height="100%"
          className="border-0"
          loading="lazy"
          title={venue.name}
        ></iframe>
      </div>

      {/* Text */}
      <div className="p-6 flex flex-col justify-center md:w-1/2">
        <div className="text-2xl mb-2">{venue.icon}</div>
        <h3 className="text-sm text-pink-300 font-semibold uppercase tracking-wide">
          {venue.title}
        </h3>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {venue.name}
        </h2>
        <p className="text-gray-700">{venue.description}</p>
      </div>
    </motion.div>
  );
};

export default Venue;