"use client";

import React, { useState } from "react";

const Travel = () => {
  const [openSection, setOpenSection] = useState<"inbound" | "sunday" | "outbound" | null>("inbound");

  const toggleSection = (section: "inbound" | "sunday" | "outbound") => {
    setOpenSection(openSection === section ? null : section);
  };

  const SectionHeader = ({ title, isOpen, toggle }: { title: string; isOpen: boolean; toggle: () => void }) => (
    <button
      onClick={toggle}
      className="w-full flex justify-between items-center px-6 py-5 bg-white hover:bg-gray-50 transition-colors group rounded-t-xl"
    >
      <span className="text-lg font-semibold text-gray-800">{title}</span>
      <svg
        className={`w-6 h-6 text-gray-500 transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </button>
  );

  const StepCard = ({ iconClass, title, description }: { iconClass: string; title: string; description: string }) => (
    <div className="flex flex-col items-center bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-shadow">
      <i className={`text-4xl text-blue-500 mb-4 ${iconClass}`}></i>
      <h4 className="font-semibold text-gray-800 mb-2">{title}</h4>
      <p className="text-gray-600 text-center">{description}</p>
    </div>
  );

  const CollapsibleSection = ({ isOpen, children }: { isOpen: boolean; children: React.ReactNode }) => (
    <div
      className={`transition-[max-height,opacity] duration-500 ease-in-out overflow-hidden ${
        isOpen ? "max-h-[1000px] opacity-100 py-6 px-6" : "max-h-0 opacity-0 py-0 px-6"
      } bg-gray-50`}
    >
      {children}
    </div>
  );

  return (
    <section className="w-full flex flex-col justify-center items-center text-center px-4 bg-white py-10">
      <h2 className="text-3xl md:text-4xl font-semibold mb-10 text-gray-800">Travel</h2>

      {/* Inbound Section */}
      <div className="w-full max-w-6xl rounded-xl overflow-hidden shadow-lg border border-gray-200 mb-6">
        <SectionHeader
          title="Inbound: Wednesday Travel"
          isOpen={openSection === "inbound"}
          toggle={() => toggleSection("inbound")}
        />
        <CollapsibleSection isOpen={openSection === "inbound"}>
          <p className="max-w-3xl mx-auto mb-8 text-gray-600">
            Fly from <strong>Belfast</strong> to <strong>Milan</strong> on Wednesday. From Milan, take a private coach (~1.5 hrs) to <strong>Stresa</strong>.  
            Fun pre-wedding activities will keep the weekend exciting and memorable!
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StepCard
              iconClass="fa-solid fa-plane"
              title="Belfast"
              description="Fly from Belfast to Milan on Wednesday morning."
            />
            <StepCard
              iconClass="fa-solid fa-bus"
              title="Milan → Stresa"
              description="Take a private coach (~1.5 hrs) from Milan to Stresa."
            />
            <StepCard
              iconClass="fa-solid fa-map-location"
              title="Stresa"
              description="Arrive and enjoy pre-wedding events and activities."
            />
          </div>
        </CollapsibleSection>
      </div>

      {/* Sunday Return Section */}
      <div className="w-full max-w-6xl rounded-xl overflow-hidden shadow-lg border border-gray-200 mb-6">
        <SectionHeader
          title="Optional: Sunday Return to Belfast"
          isOpen={openSection === "sunday"}
          toggle={() => toggleSection("sunday")}
        />
        <CollapsibleSection isOpen={openSection === "sunday"}>
          <p className="max-w-3xl mx-auto mb-8 text-gray-600">
            Travel from <strong>Stresa</strong> to <strong>Belfast International</strong> via <strong>Bergamo Airport</strong>.  
            A private transfer (~1.5 hrs) will take you to the airport, then catch your direct flight back to Belfast.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StepCard
              iconClass="fa-solid fa-bus"
              title="Stresa"
              description="Board a private transfer to Bergamo Airport (~1.5 hours)."
            />
            <StepCard
              iconClass="fa-solid fa-plane"
              title="Bergamo Airport"
              description="Catch your direct flight to Belfast International."
            />
            <StepCard
              iconClass="fa-solid fa-house"
              title="Belfast International"
              description="Arrive safely at home and wrap up your weekend."
            />
          </div>
        </CollapsibleSection>
      </div>

      {/* Outbound Section */}
      <div className="w-full max-w-6xl rounded-xl overflow-hidden shadow-lg border border-gray-200">
        <SectionHeader
          title="Outbound: Monday Return"
          isOpen={openSection === "outbound"}
          toggle={() => toggleSection("outbound")}
        />
        <CollapsibleSection isOpen={openSection === "outbound"}>
          <p className="max-w-3xl mx-auto mb-8 text-gray-600">
            On Monday, travel from <strong>Stresa</strong> to <strong>Bergamo Airport</strong> for flights back to <strong>Dublin</strong>.  
            Guests then travel home via public coach.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StepCard
              iconClass="fa-solid fa-bus"
              title="Stresa"
              description="Board a coach to travel to Bergamo Airport for your flight."
            />
            <StepCard
              iconClass="fa-solid fa-plane"
              title="Bergamo Airport"
              description="Fly from Bergamo to Dublin on Monday."
            />
            <StepCard
              iconClass="fa-solid fa-house"
              title="Home"
              description="Arrive home via public coach."
            />
          </div>
        </CollapsibleSection>
      </div>
    </section>
  );
};

export default Travel;