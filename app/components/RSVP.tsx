"use client";

import React, { useState, useEffect } from "react";
import Confetti from "react-confetti";

type AdditionalGuest = {
  firstName: string;
  lastName: string;
  diet?: string[];
  otherDiet?: string;
};

const dietaryOptions = ["No Preference", "Vegetarian", "Pescatarian", "Gluten-Free", "Vegan", "Other"];
const travelOptions: Array<{ label: "Yes" | "No"; value: "yes" | "no" }> = [
  { label: "Yes", value: "yes" },
  { label: "No", value: "no" },
];

const RSVP = () => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(1);
  const [diet, setDiet] = useState<string[]>([]);
  const [travel, setTravel] = useState<"yes" | "no" | "">("");
  const [additionalGuests, setAdditionalGuests] = useState<AdditionalGuest[]>([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [hasRSVPed, setHasRSVPed] = useState(false);

  // Check localStorage for previous RSVP
  useEffect(() => {
    if (localStorage.getItem("hasRSVPed") === "true") {
      setHasRSVPed(true);
    }
  }, []);

  const totalSteps = attending === "yes" ? 5 : 3;

  // Automatically update additionalGuests when guests number changes
  useEffect(() => {
    if (guests > 1) {
      setAdditionalGuests((prev) => {
        const needed = guests - 1;
        const newArr = [...prev];
        while (newArr.length < needed) newArr.push({ firstName: "", lastName: "", diet: [] });
        return newArr.slice(0, needed);
      });
    } else {
      setAdditionalGuests([]);
    }
  }, [guests]);

  const handleAdditionalGuestChange = (index: number, field: keyof AdditionalGuest, value: string | string[]) => {
    const updated = [...additionalGuests];
    (updated[index] as any)[field] = value;
    setAdditionalGuests(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const googleSheetUrl = process.env.NEXT_PUBLIC_RSVP_SHEET_URL;
    if (!googleSheetUrl) {
      setSubmitError("Missing RSVP endpoint URL. Please set NEXT_PUBLIC_RSVP_SHEET_URL.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const payload = {
      name,
      email,
      attending,
      guests,
      diet,
      travel,
      additionalGuests,
      submittedAt: new Date().toISOString(),
    };

    try {
      const resp = await fetch(googleSheetUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!resp.ok) {
        throw new Error(`Google Sheet submit failed: ${resp.status}`);
      }

      localStorage.setItem("hasRSVPed", "true");
      setHasRSVPed(true);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
      alert(`Thank you, ${name}! Your RSVP has been submitted.`);
    } catch (err) {
      console.error("RSVP submission error:", err);
      setSubmitError("We couldn’t submit your RSVP right now. Please try again in a moment.");
    } finally {
      setIsSubmitting(false);
    }

    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 5000);

    console.log({
      name,
      email,
      attending,
      guests,
      diet,
      travel,
      additionalGuests,
    });

    alert(`Thank you, ${name}! Your RSVP has been submitted.`);
  };

  const handleNext = () => setStep((prev) => Math.min(prev + 1, totalSteps));
  const handleBack = () => setStep((prev) => Math.max(prev - 1, 1));

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") e.preventDefault(); // prevent premature submit
  };

  if (hasRSVPed) {
    return (
      <section className="w-full min-h-screen flex flex-col justify-center items-center px-4 py-10 bg-gradient-to-br from-pink-50 to-pink-100">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-pink-800 animate-pulse">RSVP</h2>
        <p className="text-lg text-green-700 font-semibold text-center max-w-md">
          🎉 You’ve already RSVP’d! Thank you for confirming your attendance.
        </p>
      </section>
    );
  }

  return (
    <section
      className="w-full min-h-screen flex flex-col justify-center items-center px-4 py-10 bg-gradient-to-br from-pink-50 to-pink-100"
      onKeyDown={handleKeyDown}
    >
      {showConfetti && <Confetti width={window.innerWidth} height={window.innerHeight} numberOfPieces={300} recycle={false} />}
      <h2 className="text-3xl md:text-4xl font-bold mb-6 text-pink-800 animate-pulse">RSVP</h2>

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-6">
        {/* Progress bar */}
        <div className="w-full bg-gray-200 h-2 rounded-full mb-6">
          <div
            className="bg-pink-400 h-2 rounded-full transition-all duration-500"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          ></div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    {submitError && (
                      <p className="text-red-600 font-semibold text-sm">{submitError}</p>
                    )}
          {/* Step 1: Name */}
          {step === 1 && (
            <div className="flex flex-col gap-2">
              <label className="text-left text-gray-700 font-semibold">Full Name</label>
              <input
                type="text"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
            </div>
          )}

          {/* Step 2: Email */}
          {step === 2 && (
            <div className="flex flex-col gap-2">
              <label className="text-left text-gray-700 font-semibold">Email</label>
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
            </div>
          )}

          {/* Step 3: Attending */}
          {step === 3 && (
            <div className="flex flex-col gap-4">
              <span className="text-left font-semibold text-gray-700">Will you be attending?</span>
              <div className="flex justify-around">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="attending"
                    value="yes"
                    checked={attending === "yes"}
                    onChange={(e) => setAttending(e.target.value as "yes" | "no")}
                    className="accent-pink-400"
                  />
                  <span className="text-pink-700 font-semibold">🎉 Attending</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="attending"
                    value="no"
                    checked={attending === "no"}
                    onChange={(e) => setAttending(e.target.value as "yes" | "no")}
                    className="accent-gray-400"
                  />
                  <span className="text-gray-700 font-semibold">❌ Not Attending</span>
                </label>
              </div>
            </div>
          )}

          {/* Step 4: Additional Info */}
          {attending === "yes" && step === 4 && (
            <div className="flex flex-col gap-4">
              {/* Number of Guests */}
              <label className="flex flex-col text-left text-gray-700">
                🧑‍🤝‍🧑 Number of Guests
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="mt-1 p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300"
                  required
                />
              </label>

              {/* Additional Guests Inputs */}
              {additionalGuests.map((guest, idx) => (
                <div key={idx} className="flex flex-col gap-2 p-2 border border-gray-200 rounded-xl">
                  <span className="font-semibold text-gray-700">{`${guest.firstName || `Guest ${idx + 2}`}'s Info`}</span>
                  <input
                    type="text"
                    placeholder="First Name"
                    value={guest.firstName}
                    onChange={(e) => handleAdditionalGuestChange(idx, "firstName", e.target.value)}
                    className="p-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Surname"
                    value={guest.lastName}
                    onChange={(e) => handleAdditionalGuestChange(idx, "lastName", e.target.value)}
                    className="p-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300"
                    required
                  />
                </div>
              ))}

              {/* Dietary Preferences */}
              <div className="flex flex-col gap-2">
                <span className="text-gray-700 font-semibold">{`${name || "You"}'s Dietary Preferences`}</span>
                <div className="flex flex-wrap gap-2">
                  {dietaryOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setDiet((prev) =>
                          prev.includes(option) ? prev.filter((d) => d !== option) : [...prev, option]
                        )
                      }
                      className={`px-3 py-1 rounded-full border transition ${
                        diet.includes(option)
                          ? "bg-pink-400 text-white border-pink-400"
                          : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {additionalGuests.map((guest, idx) => (
                <div key={idx} className="flex flex-col gap-2">
                  <span className="text-gray-700 font-semibold">{`${guest.firstName || `Guest ${idx + 2}`}'s Dietary Preferences`}</span>
                  <div className="flex flex-wrap gap-2">
                    {dietaryOptions.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          const updated = [...additionalGuests];
                          const currentDiet = updated[idx].diet || [];
                          updated[idx].diet = currentDiet.includes(option)
                            ? currentDiet.filter((d) => d !== option)
                            : [...currentDiet, option];
                          setAdditionalGuests(updated);
                        }}
                        className={`px-3 py-1 rounded-full border transition ${
                          guest.diet?.includes(option)
                            ? "bg-pink-400 text-white border-pink-400"
                            : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  {guest.diet?.includes("Other") && (
                    <input
                      type="text"
                      placeholder="Please specify"
                      value={guest.otherDiet || ""}
                      onChange={(e) => handleAdditionalGuestChange(idx, "otherDiet", e.target.value)}
                      className="mt-2 p-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300"
                    />
                  )}
                </div>
              ))}

              {/* Private Transfer */}
              <div className="flex flex-col text-left text-gray-700">
                🚌 Private Transfer from Bergamo Airport to Stresa (Wednesday)
                <div className="flex gap-4 mt-2">
                  {travelOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setTravel(option.value)}
                      className={`px-4 py-2 rounded-full border transition ${
                        travel === option.value
                          ? "bg-pink-400 text-white border-pink-400"
                          : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Submit */}
          {attending === "yes" && step === 5 && (
            <div className="flex justify-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-3 bg-pink-400 text-white font-bold rounded-full hover:bg-pink-500 transition-all transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Submitting..." : "Submit RSVP"}
              </button>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-4">
            {step > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="px-4 py-2 bg-gray-200 rounded-full hover:bg-gray-300 transition"
              >
                Back
              </button>
            )}
            {step < totalSteps && (
              <button
                type="button"
                onClick={handleNext}
                className="px-4 py-2 bg-pink-200 text-white font-semibold rounded-full hover:bg-pink-300 transition"
              >
                Next
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};

export default RSVP;