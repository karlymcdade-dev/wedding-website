"use client";

import Hero from "./components/Hero";
import Schedule from "./components/Schedule";
import Itinerary from "./components/Itinerary";
import Venue from "./components/Venue";
import RSVP from "./components/RSVP";
import Travel from "./components/Travel";
import Footer from "./components/Footer";
import Accommodation from "./components/Accomodation";
import Navbar from "./components/Navbar";


export default function Home() {
  return (
    <main className="w-full bg-white">
      <div>
      <Hero />
      <Schedule />
      <Itinerary/>
      <Venue />
      <Accommodation />
      <Travel />
      <RSVP />
      <Footer />
      </div>
    </main>
  );
}