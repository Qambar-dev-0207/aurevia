"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function CustomRequest() {
  const [jewelryType, setJewelryType] = useState("Ring");
  const [metal, setMetal] = useState("18k Rose Gold");
  const [gemstone, setGemstone] = useState("Morganite");
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const types = ["Ring", "Necklace", "Earrings", "Bracelet"];
  const metals = ["18k Rose Gold", "18k Yellow Gold", "Platinum", "18k White Gold"];
  const gemstones = ["Morganite", "Sage Emerald", "Diamond", "Blue Sapphire", "None / Metal Only"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Header />

      <main className="pt-[140px] pb-section-gap px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto w-full">
        {/* Header */}
        <header className="mb-16 text-center max-w-2xl mx-auto mt-8">
          <h1 className="font-display-lg text-display-lg text-primary mb-6 text-glow">
            Bespoke Atelier
          </h1>
          <p className="font-body-lg text-body-lg text-secondary">
            Bring your dream jewelry to life. Share your concept with our studio,
            and our artisans will handcraft a one-of-a-kind creation for you.
          </p>
        </header>

        {submitted ? (
          <div className="max-w-xl mx-auto glass-panel p-12 rounded-[2.5rem] shadow-[-15px_-15px_40px_rgba(255,255,255,0.9),20px_20px_50px_rgba(183,201,184,0.4)] text-center animate-fade-in border border-white/60">
            <span className="material-symbols-outlined text-primary text-6xl mb-6">
              draw
            </span>
            <h2 className="font-display-lg text-4xl text-primary mb-4">
              Design Request Received
            </h2>
            <p className="font-body-lg text-on-surface-variant mb-8">
              We have received your request for a custom <strong>{jewelryType}</strong> crafted in <strong>{metal}</strong> with a <strong>{gemstone}</strong> centerpiece. Our head designer will review your concept and follow up with initial sketches within 3-5 business days.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setDescription("");
              }}
              className="rose-gold-gradient text-on-secondary font-label-md text-xs tracking-widest px-10 py-4 rounded-full shadow-md hover:scale-[1.02] active:scale-[0.98] transition-transform duration-300"
            >
              CREATE ANOTHER DESIGN
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">
            {/* Left Column: Conceptual Preview (Spans 5 columns) */}
            <div className="lg:col-span-5 flex flex-col justify-center items-center relative text-left">
              <div className="glass-panel p-10 rounded-[2.5rem] shadow-[-15px_-15px_40px_rgba(255,255,255,0.9),20px_20px_50px_rgba(183,201,184,0.4)] border border-white/60 h-full flex flex-col justify-between w-full">
                
                <div>
                  <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-primary/10 text-primary font-label-md text-[10px] tracking-widest border border-primary/20">
                    CONCEPT CARD
                  </span>
                  <h3 className="font-display-lg text-3xl text-primary mb-6">
                    Aurevia Bespoke
                  </h3>
                  
                  <div className="space-y-6 font-body-md text-on-surface-variant leading-relaxed">
                    <div className="flex justify-between border-b border-primary/5 pb-2">
                      <span className="text-secondary font-light">Type</span>
                      <strong className="text-on-background font-semibold">{jewelryType}</strong>
                    </div>
                    <div className="flex justify-between border-b border-primary/5 pb-2">
                      <span className="text-secondary font-light">Metal</span>
                      <strong className="text-on-background font-semibold">{metal}</strong>
                    </div>
                    <div className="flex justify-between border-b border-primary/5 pb-2">
                      <span className="text-secondary font-light">Gemstone</span>
                      <strong className="text-on-background font-semibold">{gemstone}</strong>
                    </div>
                  </div>
                </div>

                <div className="mt-12 bg-surface-container-low p-6 rounded-2xl border border-white/30 text-xs text-on-surface-variant leading-relaxed">
                  <div className="flex items-center gap-2 mb-2 text-primary font-semibold">
                    <span className="material-symbols-outlined text-sm">info</span>
                    <span>The Atelier Process</span>
                  </div>
                  Our process includes 3D digital renderings, wax moldings, and master-level setting. All custom jewelry takes 4-6 weeks for completion from the date of design sign-off.
                </div>

              </div>
            </div>

            {/* Right Column: Custom Configurator Form (Spans 7 columns) */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 glass-panel p-10 md:p-12 rounded-[2.5rem] shadow-[-15px_-15px_40px_rgba(255,255,255,0.9),20px_20px_50px_rgba(183,201,184,0.4)] flex flex-col gap-8 text-left border border-white/60"
            >
              <h2 className="font-display-lg text-3xl text-primary">
                Atelier Configuration
              </h2>

              {/* Jewelry Type selection */}
              <div>
                <label className="block font-label-md text-xs text-secondary mb-3 tracking-wider">
                  1. Choose Jewelry Type
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {types.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setJewelryType(type)}
                      className={`px-4 py-3.5 rounded-xl border transition-all duration-300 font-label-md text-xs tracking-wider ${
                        jewelryType === type
                          ? "bg-primary text-white scale-105 shadow-sm"
                          : "neomorphic-lift bg-surface-container-lowest hover:bg-surface-container-low text-primary"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Primary Metal selection */}
              <div>
                <label className="block font-label-md text-xs text-secondary mb-3 tracking-wider">
                  2. Select Base Metal
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {metals.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMetal(m)}
                      className={`px-4 py-3.5 rounded-xl border transition-all duration-300 font-body-md text-sm ${
                        metal === m
                          ? "bg-primary-container/30 border-primary text-primary"
                          : "border-primary/5 bg-surface-container-lowest/30 text-on-surface-variant hover:bg-surface-container-low"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* Gemstone selection */}
              <div>
                <label className="block font-label-md text-xs text-secondary mb-3 tracking-wider">
                  3. Select Central Gemstone
                </label>
                <div className="flex flex-wrap gap-3">
                  {gemstones.map((gem) => (
                    <button
                      key={gem}
                      type="button"
                      onClick={() => setGemstone(gem)}
                      className={`px-5 py-3 rounded-full font-body-md text-sm transition-all duration-300 ${
                        gemstone === gem
                          ? "bg-primary text-white shadow-sm"
                          : "neomorphic-lift bg-surface-container-lowest hover:bg-surface-container-low text-primary"
                      }`}
                    >
                      {gem}
                    </button>
                  ))}
                </div>
              </div>

              {/* Concept description */}
              <div>
                <label className="block font-label-md text-xs text-secondary mb-3 tracking-wider">
                  4. Concept Notes & Inspiration
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  placeholder="Describe your design. For example, 'A ring inspired by the curves of water, matching an organic vine branch, with double diamonds framing the central stone...'"
                  rows={4}
                  className="w-full px-6 py-4 rounded-2xl neomorphic-inset bg-surface-container-lowest/50 border-none focus:outline-none focus:ring-1 focus:ring-primary/20 text-on-background font-body-md leading-relaxed"
                />
              </div>

              <button
                type="submit"
                className="w-full py-5 rounded-full rose-gold-gradient btn-glow text-on-secondary font-label-md text-xs tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-transform duration-300 flex items-center justify-center gap-3 cursor-pointer"
              >
                SUBMIT DESIGN BRIEF
                <span className="material-symbols-outlined text-[18px]">
                  draw
                </span>
              </button>
            </form>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
