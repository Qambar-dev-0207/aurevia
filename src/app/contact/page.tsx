"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Contact() {
  const [selectedService, setSelectedService] = useState("Bespoke Jewelry Design");
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const services = [
    "Bespoke Jewelry Design",
    "Private Boutique Viewing",
    "Ring Sizing & Fit",
    "Collection Consultation",
  ];

  const times = ["10:00 AM", "11:30 AM", "01:30 PM", "03:00 PM", "04:30 PM"];

  // Generate calendar days for current month (simulated)
  const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedDate && selectedTime) {
      setBookingConfirmed(true);
    }
  };

  return (
    <>
      <Header />

      <main className="pt-[140px] pb-section-gap px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto w-full">
        {/* Header */}
        <header className="mb-16 text-center max-w-2xl mx-auto mt-8">
          <h1 className="font-display-lg text-display-lg text-primary mb-6 text-glow">
            Boutique Booking
          </h1>
          <p className="font-body-lg text-body-lg text-secondary">
            Schedule a private consultation at our design studio or book a
            virtual session with our master jewelers.
          </p>
        </header>

        {bookingConfirmed ? (
          <div className="max-w-xl mx-auto glass-panel p-12 rounded-[2.5rem] shadow-[-15px_-15px_40px_rgba(255,255,255,0.9),20px_20px_50px_rgba(183,201,184,0.4)] text-center animate-fade-in border border-white/60">
            <span className="material-symbols-outlined text-primary text-6xl mb-6">
              check_circle
            </span>
            <h2 className="font-display-lg text-4xl text-primary mb-4">
              Booking Confirmed
            </h2>
            <p className="font-body-lg text-on-surface-variant mb-8">
              Your appointment for <strong>{selectedService}</strong> has been scheduled for June {selectedDate}, 2026 at <strong>{selectedTime}</strong>. A confirmation email has been sent.
            </p>
            <button
              onClick={() => {
                setBookingConfirmed(false);
                setSelectedDate(null);
                setSelectedTime(null);
              }}
              className="rose-gold-gradient text-on-secondary font-label-md text-xs tracking-widest px-10 py-4 rounded-full shadow-md hover:scale-[1.02] active:scale-[0.98] transition-transform duration-300"
            >
              BOOK ANOTHER APPOINTMENT
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
            
            {/* Left: Contact Form (Spans 6 columns) */}
            <form
              onSubmit={handleBooking}
              className="lg:col-span-6 glass-panel p-10 md:p-12 rounded-[2.5rem] shadow-[-15px_-15px_40px_rgba(255,255,255,0.9),20px_20px_50px_rgba(183,201,184,0.4)] flex flex-col gap-6 text-left border border-white/60"
            >
              <h2 className="font-display-lg text-3xl text-primary mb-2">
                Your Details
              </h2>
              
              <div>
                <label className="block font-label-md text-xs text-secondary mb-2 tracking-wider">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  placeholder="Elena Rossi"
                  className="w-full px-6 py-4 rounded-2xl neomorphic-inset bg-surface-container-lowest/50 border-none focus:outline-none focus:ring-1 focus:ring-primary/20 text-on-background font-body-md"
                />
              </div>

              <div>
                <label className="block font-label-md text-xs text-secondary mb-2 tracking-wider">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  placeholder="elena@aurevia.studio"
                  className="w-full px-6 py-4 rounded-2xl neomorphic-inset bg-surface-container-lowest/50 border-none focus:outline-none focus:ring-1 focus:ring-primary/20 text-on-background font-body-md"
                />
              </div>

              <div>
                <label className="block font-label-md text-xs text-secondary mb-2 tracking-wider">
                  Select Service
                </label>
                <div className="flex flex-col gap-2">
                  {services.map((service) => (
                    <button
                      key={service}
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className={`text-left px-6 py-4 rounded-xl border transition-all duration-300 font-body-md ${
                        selectedService === service
                          ? "bg-primary-container/30 border-primary text-primary"
                          : "border-primary/5 bg-surface-container-lowest/30 text-on-surface-variant hover:bg-surface-container-low"
                      }`}
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={!selectedDate || !selectedTime}
                className={`w-full py-5 rounded-full rose-gold-gradient btn-glow text-on-secondary font-label-md text-xs tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-transform duration-300 flex items-center justify-center gap-3 cursor-pointer ${
                  (!selectedDate || !selectedTime) && "opacity-50 cursor-not-allowed"
                }`}
              >
                REQUEST BOOKING
                <span className="material-symbols-outlined text-[18px]">
                  calendar_month
                </span>
              </button>
            </form>

            {/* Right: Calendar & Availability (Spans 6 columns) */}
            <div className="lg:col-span-6 flex flex-col gap-8 text-left">
              
              {/* Calendar Container */}
              <div className="glass-panel p-8 md:p-10 rounded-[2.5rem] shadow-[-15px_-15px_40px_rgba(255,255,255,0.9),20px_20px_50px_rgba(183,201,184,0.4)] border border-white/60">
                <h3 className="font-display-lg text-2xl text-primary mb-6">
                  June 2026
                </h3>
                
                {/* Simulated Calendar Grid */}
                <div className="grid grid-cols-7 gap-3 text-center">
                  {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                    <div
                      key={day}
                      className="font-label-md text-[10px] text-secondary font-bold"
                    >
                      {day}
                    </div>
                  ))}
                  {/* Empty cells for calendar offset (Jun 1, 2026 starts on Monday) */}
                  <div></div>
                  {daysInMonth.map((day) => {
                    const isSelected = selectedDate === day;
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => {
                          setSelectedDate(day);
                          setSelectedTime(null);
                        }}
                        className={`aspect-square w-full rounded-xl flex items-center justify-center font-body-md text-sm transition-all duration-300 ${
                          isSelected
                            ? "bg-primary text-white scale-105 shadow-md"
                            : "neomorphic-lift bg-surface-container-lowest hover:bg-primary-container/20 text-on-background"
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slots Container */}
              {selectedDate && (
                <div className="glass-panel p-8 rounded-[2rem] shadow-md border border-white/60 animate-fade-in text-left">
                  <h4 className="font-label-md text-xs text-secondary tracking-widest mb-4 uppercase">
                    Available Slots for June {selectedDate}
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {times.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`px-5 py-3 rounded-full font-body-md text-sm transition-all duration-300 ${
                          selectedTime === time
                            ? "bg-primary text-white shadow-sm"
                            : "neomorphic-lift bg-surface-container-lowest hover:bg-surface-container-low text-primary"
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
