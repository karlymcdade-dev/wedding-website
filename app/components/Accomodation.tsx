"use client";

import React, { useRef, useEffect } from "react";
import { motion, useAnimation, Variants } from "framer-motion";
import { useInView } from "framer-motion";

const HOTEL_BOOKING_URL = "https://www.simplebooking.it/ibe2/hotel/10519/?hid=10519&lang=EN&cur=GBP";
const DISCOUNT_CODE = "BAILEY";

const Accommodation = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-100px 0px -100px 0px" });
  const controls = useAnimation();

  useEffect(() => {
    if (inView) controls.start("visible");
    else controls.start("hidden");
  }, [inView, controls]);

  const handleCopyAndRedirect = () => {
    navigator.clipboard.writeText(DISCOUNT_CODE).then(() => {
      alert(`Discount code "${DISCOUNT_CODE}" copied to clipboard!`);
      window.open(HOTEL_BOOKING_URL, "_blank");
    });
  };

  const variants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <motion.section
      ref={ref}
      id="accommodation"
      className="w-full bg-white flex justify-center px-4 py-16"
      initial="hidden"
      animate={controls}
      variants={variants}
    >
      <div className="max-w-5xl flex flex-col md:flex-row items-center gap-8">
        {/* Hotel Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="https://cf.bstatic.com/xdata/images/hotel/max500/476577528.jpg?k=44389ec70825ead1c41382c69713889fccaa90998f926fae401ab4c0d80721cc&o=&hp=1"
            alt="Hotel Fontana"
            className="rounded-xl shadow-lg object-cover"
          />
        </div>

        {/* Info & Button */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4 text-gray-800">
            Accommodation
          </h2>
          <p className="text-gray-700 mb-4">
            We are staying at <strong>Hotel Fontana</strong> in Stresa. The hotel will be booked entirely for our wedding guests.
          </p>
          <p className="text-gray-700 mb-6">
            They have kindly offered a <strong>5% discount</strong> for our wedding guests.
          </p>
          <button
            onClick={handleCopyAndRedirect}
            className="bg-pink-200 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-pink-300 transition"
          >
            Use Discount Code: {DISCOUNT_CODE}
          </button>
          <p className="text-gray-500 mt-4 text-sm">
            Click the button to copy the code and go to the hotel booking page.
          </p>
        </div>
      </div>
    </motion.section>
  );
};

export default Accommodation;