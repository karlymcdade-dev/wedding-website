"use client";

import React, { useState, useEffect } from "react";
import Logo from "./logo.png";
import Image from "next/image";

const sections = [
  { id: "schedule", label: "Schedule" },
  { id: "itineary", label: "Itineary" },
  { id: "venue", label: "Venues" },
  { id: "accommodation", label: "Stay" },
  { id: "travel", label: "Travel" },
  { id: "rsvp", label: "RSVP" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 100;
      let current = "";

      sections.forEach((section) => {
        const el = document.getElementById(section.id);
        if (el && el.offsetTop <= scrollPos) {
          current = section.id;
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    const y = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: y, behavior: "smooth" });

    setOpen(false);
  };

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-lg shadow-sm border-b border-gray-100 z-50">
        <div className="max-w-5xl mx-auto flex justify-between items-center px-4 py-4">
      <Image src={Logo} alt="Logo" width={50} height={50} />
          
          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => handleClick(section.id)}
                className={`relative text-sm transition ${
                  active === section.id
                    ? "text-pink-500"
                    : "text-gray-700 hover:text-pink-400"
                }`}
              >
                {section.label}

                {/* underline */}
                <span
                  className={`absolute left-0 -bottom-1 h-[2px] bg-pink-400 transition-all duration-300 ${
                    active === section.id ? "w-full" : "w-0"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Burger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden relative w-6 h-6 flex items-center justify-center"
          >
            <span
              className={`absolute w-6 h-0.5 bg-gray-800 transition-all duration-300 ${
                open ? "rotate-45" : "-translate-y-2"
              }`}
            />
            <span
              className={`absolute w-6 h-0.5 bg-gray-800 transition-all duration-300 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute w-6 h-0.5 bg-gray-800 transition-all duration-300 ${
                open ? "-rotate-45" : "translate-y-2"
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Overlay Menu */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-white/95 backdrop-blur-md z-40 flex flex-col items-center justify-center gap-8 text-lg transition-all duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => handleClick(section.id)}
            className={`transition ${
              active === section.id
                ? "text-pink-500 font-semibold"
                : "text-gray-800 hover:text-pink-400"
            }`}
          >
            {section.label}
          </button>
        ))}
      </div>
    </>
  );
};

export default Navbar;