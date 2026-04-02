"use client";

import React, { useRef, useEffect } from "react";
import { motion, useAnimation, Variants } from "framer-motion";
import { useInView } from "framer-motion";

const events = [
  {
    time: "4:00 PM",
    title: "Boat Pickup",
    description:
      "All guests are welcomed aboard the boat to start our celebration on Isola Dei Pescatori.",
  },
  {
    time: "5:30 PM",
    title: "Ceremony",
    description: "Exchange vows with breathtaking views of Stresa and the lake.",
  },
  {
    time: "7:00 PM",
    title: "Island Cruise & Party",
    description:
      "Sail around the islands for 2 hours with delicious bites and an open bar — let’s celebrate!",
  },
  {
    time: "9:00 PM",
    title: "Buffet Dinner",
    description:
      "Back to Hotel La Palma Sky Bar for a relaxed buffet dinner under the stars.",
  },
  {
    time: "10:30 PM",
    title: "Gelato & Drinks",
    description:
      "End the night strolling into town for gelato and drinks at local pubs.",
  },
];

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0 },
};

const Schedule = () => {
  return (
    <section
      id="schedule"
      className="w-full bg-white flex flex-col justify-center items-center px-4 py-16"
    >
      <h2 className="text-3xl md:text-4xl font-semibold mb-12 text-gray-800 text-center">
        Wedding Timeline
      </h2>

      <div className="relative w-full max-w-3xl flex flex-col gap-12">
        {/* Vertical line */}
        <div className="absolute left-36 top-0 bottom-0 w-px bg-pink-200 hidden md:block"></div>

        {events.map((event, index) => (
          <FadeInOutEvent key={index} event={event} delay={index * 0.2} />
        ))}
      </div>
    </section>
  );
};

interface EventProps {
  event: { time: string; title: string; description: string };
  delay?: number;
}

const FadeInOutEvent: React.FC<EventProps> = ({ event, delay = 0 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-50px 0px -50px 0px" });
  const controls = useAnimation();

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [inView, controls]);

  return (
    <motion.div
      ref={ref}
      className="flex flex-col md:flex-row items-start md:items-center relative"
      variants={itemVariants}
      initial="hidden"
      animate={controls}
      transition={{ duration: 0.6, delay }}
    >
      {/* Time column */}
      <div className="w-32 text-right pr-4 flex-shrink-0 font-semibold text-gray-800">
        {event.time}
      </div>

      {/* Event card */}
      <div className="ml-10 p-4 bg-gray-50 rounded-xl shadow-md flex-1">
        <h3 className="text-xl font-bold text-gray-800">{event.title}</h3>
        <p className="text-gray-700 mt-2">{event.description}</p>
      </div>
    </motion.div>
  );
};

export default Schedule;