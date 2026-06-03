"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function DesignSystem() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const copyHex = (hex: string) => {
    navigator.clipboard.writeText(hex).then(() => {
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1500);
    });
  };

  const colors = [
    { name: "Ivory (Background)", hex: "#FAF9F6", desc: "Primary canvas color, maintains warm white luxury" },
    { name: "Sage Green (Primary)", hex: "#B7C9B8", desc: "Organic brand accent, calmness and precision" },
    { name: "Soft Mint (Accent)", hex: "#D9E3D8", desc: "Interactive element backgrounds and glows" },
    { name: "Rose Gold (Highlight)", hex: "#DCC1B0", desc: "Primary CTA accents and metallic fills" },
    { name: "Soft Peach (Accent)", hex: "#F5D6C6", desc: "Soft secondary highlights and hover gradients" },
    { name: "Olive Grey (Text)", hex: "#6B706B", desc: "Desaturated text color to reduce harsh contrast" },
  ];

  const surfaces = [
    { name: "Surface Default", hex: "#f6fbf4" },
    { name: "Surface Lowest", hex: "#ffffff" },
    { name: "Surface Low", hex: "#f0f5ee" },
    { name: "Surface Container", hex: "#ebefe9" },
    { name: "Surface High", hex: "#e5e9e3" },
    { name: "Surface Highest", hex: "#dfe4dd" },
  ];

  return (
    <>
      <Header />

      <main className="pt-[140px] pb-section-gap px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto w-full">
        {/* Header */}
        <header className="mb-16 text-center max-w-2xl mx-auto mt-8">
          <h1 className="font-display-lg text-display-lg text-primary mb-6 text-glow">
            Design Guide
          </h1>
          <p className="font-body-lg text-body-lg text-secondary">
            Visual tokens, neomorphic rules, and typography structures for
            the Ethereal Luminance design system.
          </p>
        </header>

        {/* Colors Section */}
        <section className="mb-24 text-left">
          <h2 className="font-display-lg text-3xl text-primary mb-6 border-b border-surface-container pb-3">
            Color Palette
          </h2>
          <p className="font-body-lg text-on-surface-variant mb-8 leading-relaxed max-w-2xl">
            Derived from the natural luminescence of pearls, sage leaves, and rose gold. Click on any card below to copy the hex code to your clipboard.
          </p>

          <h3 className="font-label-md text-xs text-secondary tracking-widest uppercase mb-6 font-bold">
            Core Brand Colors
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {colors.map((color) => (
              <div
                key={color.hex}
                onClick={() => copyHex(color.hex)}
                className="bg-surface-container-lowest border border-white/40 shadow-[-4px_-4px_12px_#ffffff,4px_4px_12px_#e5e9e3] rounded-3xl p-4 cursor-pointer hover:translate-y-[-4px] hover:shadow-[-6px_-6px_16px_#ffffff,6px_6px_16px_#dfe4dd] transition-all duration-300 relative overflow-hidden group"
              >
                <div
                  className="h-28 rounded-2xl mb-4 border border-white/20 shadow-inner"
                  style={{ backgroundColor: color.hex }}
                ></div>
                <div className="px-1">
                  <div className="font-bold font-body-md text-on-background text-sm mb-1">
                    {color.name}
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-xs text-primary font-semibold">
                      {color.hex}
                    </span>
                    <span className="text-[10px] text-secondary font-light">
                      {color.desc}
                    </span>
                  </div>
                </div>

                {copiedHex === color.hex && (
                  <div className="absolute inset-0 bg-primary/95 flex flex-col items-center justify-center text-white font-label-md text-xs tracking-wider animate-fade-in">
                    <span className="material-symbols-outlined mb-2 text-2xl">check_circle</span>
                    COPIED
                  </div>
                )}
              </div>
            ))}
          </div>

          <h3 className="font-label-md text-xs text-secondary tracking-widest uppercase mt-12 mb-6 font-bold">
            Surface Spectrum (Neomorphic Containers)
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {surfaces.map((s) => (
              <div
                key={s.hex}
                onClick={() => copyHex(s.hex)}
                className="bg-surface-container-lowest border border-white/40 shadow-sm rounded-2xl p-3 cursor-pointer hover:translate-y-[-2px] transition-all relative overflow-hidden text-center"
              >
                <div
                  className="h-16 rounded-xl mb-3 border border-white/20"
                  style={{ backgroundColor: s.hex }}
                ></div>
                <div className="font-semibold text-xs text-on-background">{s.name}</div>
                <div className="font-mono text-[10px] text-secondary mt-0.5">{s.hex}</div>

                {copiedHex === s.hex && (
                  <div className="absolute inset-0 bg-primary flex items-center justify-center text-white font-label-md text-[10px] tracking-wider animate-fade-in">
                    COPIED
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Typography Section */}
        <section className="mb-24 text-left">
          <h2 className="font-display-lg text-3xl text-primary mb-6 border-b border-surface-container pb-3">
            Typography Layout
          </h2>
          <p className="font-body-lg text-on-surface-variant mb-8 leading-relaxed max-w-2xl">
            High-fashion Editorial serifs meet geometric clarity. Headlines use <strong>Bodoni Moda</strong> for breathing verticality, and copy uses <strong>Plus Jakarta Sans</strong>.
          </p>

          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center gap-6 p-6 bg-surface-container-lowest border border-white/40 rounded-3xl shadow-sm">
              <div className="w-48 shrink-0 text-xs">
                <div className="font-bold text-on-background uppercase tracking-wider">Display Large</div>
                <div className="text-secondary mt-1">Bodoni Moda<br />72px / Light / -0.02em</div>
              </div>
              <div className="grow text-primary font-display-lg text-5xl leading-none text-left">
                Aurevia Heritage
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center gap-6 p-6 bg-surface-container-lowest border border-white/40 rounded-3xl shadow-sm">
              <div className="w-48 shrink-0 text-xs">
                <div className="font-bold text-on-background uppercase tracking-wider">Headline Large</div>
                <div className="text-secondary mt-1">Bodoni Moda<br />48px / Regular</div>
              </div>
              <div className="grow text-primary font-headline-lg text-3xl text-left">
                The Visionary Craft of Jewelry
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center gap-6 p-6 bg-surface-container-lowest border border-white/40 rounded-3xl shadow-sm">
              <div className="w-48 shrink-0 text-xs">
                <div className="font-bold text-on-background uppercase tracking-wider">Body Large</div>
                <div className="text-secondary mt-1">Plus Jakarta Sans<br />18px / Regular / 1.75</div>
              </div>
              <div className="grow text-on-surface-variant font-body-lg text-base text-left leading-relaxed">
                A narrative woven in gold and stone, guided by the visionary hands of female artisans. Every piece begins as a whisper of inspiration.
              </div>
            </div>
          </div>
        </section>

        {/* Depth & Elevation Section */}
        <section className="mb-24 text-left">
          <h2 className="font-display-lg text-3xl text-primary mb-6 border-b border-surface-container pb-3">
            Elevation & Shadow rules
          </h2>
          <p className="font-body-lg text-on-surface-variant mb-8 leading-relaxed max-w-2xl">
            Depth is the unique differentiator of this design system, achieved through a refined neomorphic-glassmorphism hybrid.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <div className="bg-surface-container-lowest rounded-3xl p-8 shadow-[-15px_-15px_35px_rgba(255,255,255,0.9),15px_15px_35px_rgba(183,201,184,0.4)] border border-white/50 text-center">
              <div className="font-bold font-body-md text-primary uppercase tracking-widest text-sm mb-4">
                Soft Extrusion (Pushed Up)
              </div>
              <p className="text-xs text-secondary leading-relaxed">
                Creates a physical presence, as if elements are carved from ivory.<br />
                Shadow: -8px -8px 20px #FFFFFF, 8px 8px 20px #E8E4D9
              </p>
            </div>
            
            <div className="bg-surface-container-lowest rounded-3xl p-8 shadow-[inset_-4px_-4px_10px_#FFFFFF,inset_4px_4px_10px_#D4D9D2] text-center">
              <div className="font-bold font-body-md text-primary uppercase tracking-widest text-sm mb-4">
                Recessed (Pressed In)
              </div>
              <p className="text-xs text-secondary leading-relaxed">
                Ideal for fields and button click states to invite touch.<br />
                Shadow: inset -4px -4px 10px #FFFFFF, inset 4px 4px 10px #D4D9D2
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
