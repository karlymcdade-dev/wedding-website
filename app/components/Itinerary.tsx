"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type ItineraryDay = {
  title: string;
  subtitle: string;
  description: string;
  cta?: {
    text: string;
    link: string;
  };
  instagram?: {
    text: string;
    link: string;
  };
};

const DAYS: ItineraryDay[] = [
  {
    title: "Wednesday ✈️",
    subtitle: "Arrival Day",
    description:
      "Welcome to Italy! Settle into Stresa, explore, grab a drink, and enjoy some relaxed, chilled vibes to kick things off.",
  },
  {
    title: "Thursday 🚤",
    subtitle: "Dinner at Ittico, Verbania",
    description:
      "We’ll take a boat across Lake Maggiore to Verbania for dinner. The journey takes around 20–30 minutes and is all part of the experience 🌅.",
    instagram: {
      text: "View on Instagram",
      link: "https://instagram.com/",
    },
  },
  {
    title: "Friday 🍷",
    subtitle: "Family Dinner at Il Cardini",
    description:
      "We’ll be having a relaxed family dinner — guests are more than welcome to join!",
    cta: {
      text: "Book via WhatsApp",
      link: "https://wa.me/",
    },
    instagram: {
      text: "View on Instagram",
      link: "https://instagram.com/",
    },
  },
  {
    title: "Saturday 💍",
    subtitle: "The Wedding",
    description:
      "The big day is here! Expect amazing food, drinks, and a proper party 🥂.",
  },
  {
    title: "Sunday 🏖️",
    subtitle: "Pool Party Recovery",
    description:
      "A chilled pool party to recover, relax, and relive the best moments.",
  },
  {
    title: "Monday 🧳",
    subtitle: "Home Time",
    description:
      "Time to head home — thank you for celebrating with us ❤️",
  },
];

const Itinerary = () => {
  const prefersReducedMotion = useReducedMotion();

  const [{ index, direction }, setCarousel] = useState<{
    index: number;
    direction: number;
  }>({ index: 0, direction: 1 });

  const goNext = useCallback(() => {
    setCarousel(({ index: currentIndex }) => ({
      index: (currentIndex + 1) % DAYS.length,
      direction: 1,
    }));
  }, []);

  const goPrev = useCallback(() => {
    setCarousel(({ index: currentIndex }) => ({
      index: (currentIndex - 1 + DAYS.length) % DAYS.length,
      direction: -1,
    }));
  }, []);

  const variants = useMemo(
    () => ({
      enter: (dir: number) => ({
        x: dir > 0 ? 300 : -300,
        opacity: 0,
      }),
      center: { x: 0, opacity: 1 },
      exit: (dir: number) => ({
        x: dir > 0 ? -300 : 300,
        opacity: 0,
      }),
    }),
    []
  );

  const transition = useMemo(() => {
    if (prefersReducedMotion) return { duration: 0 } as const;
    return { type: "tween" as const, duration: 0.35 } as const;
  }, [prefersReducedMotion]);

  const swipeStartRef = useRef<{
    x: number;
    y: number;
    pointerId: number;
  } | null>(null);

  const SWIPE_THRESHOLD_PX = 90;

  const isInteractiveTarget = (target: EventTarget | null) => {
    const el = target as HTMLElement | null;
    if (!el) return false;
    return Boolean(
      el.closest(
        "a,button,input,select,textarea,label,[role='button'],[role='link']"
      )
    );
  };

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (isInteractiveTarget(e.target)) return;
      swipeStartRef.current = {
        x: e.clientX,
        y: e.clientY,
        pointerId: e.pointerId,
      };
    },
    []
  );

  const handlePointerUp = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const start = swipeStartRef.current;
      swipeStartRef.current = null;
      if (!start) return;
      if (start.pointerId !== e.pointerId) return;

      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;

      // Ignore mostly-vertical gestures (users might be scrolling).
      if (Math.abs(dy) > Math.abs(dx)) return;
      if (Math.abs(dx) < SWIPE_THRESHOLD_PX) return;

      if (dx < 0) goNext();
      else goPrev();
    },
    [goNext, goPrev]
  );

  return (
    <section className="w-full min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-50 to-white px-4 py-20">
      <h2 className="text-4xl font-bold text-pink-800 mb-10 text-center">
        Wedding Week ✨
      </h2>

      <div
        className="relative w-full max-w-xl"
        role="group"
        aria-label="Wedding itinerary carousel"
        style={{ touchAction: "pan-y" }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={index}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={transition}
            className="bg-white p-8 rounded-3xl shadow-xl text-center select-none"
          >
            <h3 className="text-2xl font-semibold text-gray-800">
              {DAYS[index].title}
            </h3>
            <p className="text-pink-500 font-medium mt-1">
              {DAYS[index].subtitle}
            </p>
            <p className="text-gray-600 mt-4 leading-relaxed" aria-live="polite">
              {DAYS[index].description}
            </p>
            {/* Reserve CTA space so card height stays stable across days */}
            <div className="mt-6 min-h-[44px] flex items-center justify-center">
              {(DAYS[index].cta || DAYS[index].instagram) && (
                <div className="flex gap-3 items-center justify-center">
                  {DAYS[index].cta && (
                    <a
                      href={DAYS[index].cta.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center px-5 py-2 bg-green-500 text-white rounded-full hover:bg-green-600 transition"
                    >
                      {DAYS[index].cta.text}
                    </a>
                  )}
                  {DAYS[index].instagram && (
                    <a
                      href={DAYS[index].instagram.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center px-5 py-2 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition"
                    >
                      <i className="fa-brands fa-instagram mr-2" aria-hidden />
                      {DAYS[index].instagram.text}
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Arrows */}
        <button
          type="button"
          onClick={goPrev}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center text-2xl text-gray-400 hover:text-pink-500"
          aria-label="Previous day"
        >
          ←
        </button>
        <button
          type="button"
          onClick={goNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center text-2xl text-gray-400 hover:text-pink-500"
          aria-label="Next day"
        >
          →
        </button>
      </div>

      {/* Dots */}
      <div className="flex gap-2 mt-6" aria-label="Select itinerary day">
        {DAYS.map((day, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              if (idx === index) return;
              setCarousel({
                index: idx,
                direction: idx > index ? 1 : -1,
              });
            }}
            className={`w-3 h-3 rounded-full transition ${
              index === idx ? "bg-pink-400" : "bg-gray-300"
            }`}
            aria-label={`Go to ${day.title}`}
            aria-current={index === idx}
          />
        ))}
      </div>
    </section>
  );
};

export default Itinerary;