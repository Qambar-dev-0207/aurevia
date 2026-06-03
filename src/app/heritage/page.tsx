"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { motion } from "framer-motion";

export default function Heritage() {
  return (
    <>
      <Header />

      <main className="flex-grow pt-[120px] pb-section-gap overflow-hidden">
        
        {/* Hero Section */}
        <section className="max-w-container-max mx-auto px-edge-margin-mobile md:px-edge-margin-desktop min-h-[85vh] flex items-center relative mb-32">
          {/* Decorative Background Element */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-container/20 rounded-full blur-[150px] -z-10 pointer-events-none"
          ></motion.div>
          
          <div className="relative w-full flex flex-col md:flex-row items-center justify-center pt-10 pb-20">
            {/* Image container (Right/Bottom in mobile, absolute overlay in desktop) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.4 }}
              className="w-full md:w-3/5 md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 z-10 order-2 md:order-1 mt-16 md:mt-0"
            >
              <div className="organic-shape overflow-hidden shadow-[-20px_-20px_60px_rgba(255,255,255,0.9),20px_20px_60px_rgba(183,201,184,0.6)] border-[12px] border-surface-container-lowest w-full max-w-[700px] aspect-square md:aspect-[4/5] mx-auto relative bg-surface-container-lowest image-zoom-hover">
                <img
                  alt="Aurevia Elaborate Logo"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-[10s] ease-out"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD70BEpJxS55zxT5kPbQVdBgEzRnZSKNWsHvS1pgxcl8qsYabdri-e6z4Jw4qSYaXysnk0KDb1SxVyRGzovrKBc_GbwbgFLC9bvCCtogOIHgS86NqcfUZggvy4-LIjQwdUSabqHMiXFKYMSoOVKVz8EJnQYmyxV4ufDT85IO-fXpvejYC3bN3KZ7W2rxToH0FSm28Axo2VO-6YCHgia_GeNlwAdCgQoNbgSIPMLGsQqoUiV3QiWWqNBO_-kHJTmfJ0Uas5-I-YANj6n"
                />
              </div>
            </motion.div>

            {/* Overlapping Text Container (Left) */}
            <motion.div 
              initial={{ opacity: 0, y: 40, x: -30 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.2 }}
              className="w-full md:w-1/2 z-20 md:absolute md:left-0 md:top-1/2 md:-translate-y-1/2 order-1 md:order-2"
            >
              <div className="glass-panel p-10 md:p-16 rounded-[2.5rem] shadow-[-15px_-15px_40px_rgba(255,255,255,0.95),20px_20px_50px_rgba(183,201,184,0.5)] relative bg-surface-container-lowest/85 border border-white/60 w-full max-w-xl mx-auto md:mx-0">
                <span className="inline-block px-6 py-2.5 rounded-full neomorphic-btn text-primary font-label-md text-[11px] tracking-[0.25em] mb-10 rose-gold-text font-bold uppercase cursor-default">
                  Our Heritage
                </span>
                <h1 className="font-display-lg text-[52px] md:text-[68px] leading-[1.05] text-on-background mb-8">
                  Crafting Elegance, <br />{" "}
                  <span className="rose-gold-text font-light tracking-tight italic">
                    Defining Legacy
                  </span>
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant mb-0 leading-relaxed max-w-sm">
                  A narrative woven in gold and stone, guided by the visionary
                  hands of female artisans.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Chapter I Section */}
        <section className="max-w-container-max mx-auto px-edge-margin-mobile md:px-edge-margin-desktop py-section-gap relative">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-secondary-container/30 rounded-full blur-[100px] -z-10 pointer-events-none"
          ></motion.div>
          
          <article className="flex flex-col md:flex-row items-center gap-16 lg:gap-24">
            <ScrollReveal variant="fade-right" className="w-full md:w-1/2 space-y-8 z-10 text-left">
              <span className="inline-block px-6 py-2.5 rounded-full neomorphic-btn text-primary font-label-md text-[11px] tracking-[0.25em] uppercase font-bold rose-gold-text cursor-default">
                CHAPTER I
              </span>
              <h2 className="font-headline-lg text-[40px] md:text-[56px] text-on-background leading-tight">
                The{" "}
                <span className="rose-gold-text font-light italic">
                  Visionary Touch
                </span>
              </h2>
              <div className="font-body-md text-body-md text-on-surface-variant space-y-6 leading-relaxed font-light">
                <p>
                  AUREVIA was born from a singular desire: to translate the
                  inherent grace and resilience of the feminine spirit into
                  tangible forms of art. Our founder envisioned a space where
                  traditional craftsmanship met contemporary elegance.
                </p>
                <p>
                  Every piece begins as a whisper of inspiration—a curve of a
                  leaf, the soft hue of dawn, or the quiet strength of an
                  architectural line. We believe that jewelry is not merely an
                  accessory, but an intimate reflection of the wearer&apos;s own
                  narrative.
                </p>
              </div>
            </ScrollReveal>
            
            <ScrollReveal variant="fade-left" delay={0.2} className="w-full md:w-1/2">
              <motion.div 
                whileHover={{ scale: 1.015 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="neomorphic-card group relative aspect-[4/5] rounded-[3rem] image-zoom-hover w-full h-full"
              >
                <img
                  alt="Artisan sketching design"
                  className="w-full h-full object-cover opacity-90"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjW1pSi085fHeJJnaIbUk-8CE-IeNXudWrzJWFHXsXVoppSSUPqgsLD1N4WZlZ0_z8CufCuwL8n3SYLPBYwV0Ds7328hm__4U5EaLESDnAZHEA7dc4jHqey-Kc4PwW9L_1k0cLNH6_1FzihTS6-NxDQD71mLDy7MjO0gIx27QTVe1v5BIkGbUNPArNzuyhjagErogC5frKfw4jyb7Kqz6st4L3ZTZAZmIKe_Ltu4b012sF5L-CC-QihyEqVb7iQIROq_tX-0fiRkvh"
                />
              </motion.div>
            </ScrollReveal>
          </article>
        </section>

        {/* Chapter II Section */}
        <section className="max-w-container-max mx-auto px-edge-margin-mobile md:px-edge-margin-desktop py-section-gap relative">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="absolute left-0 bottom-1/4 w-[600px] h-[600px] bg-primary-container/30 rounded-full blur-[120px] -z-10 pointer-events-none"
          ></motion.div>
          
          <article className="flex flex-col md:flex-row-reverse items-center gap-16 lg:gap-24">
            <ScrollReveal variant="fade-left" className="w-full md:w-1/2 space-y-8 z-10 text-left">
              <span className="inline-block px-6 py-2.5 rounded-full neomorphic-btn text-primary font-label-md text-[11px] tracking-[0.25em] uppercase font-bold rose-gold-text cursor-default">
                CHAPTER II
              </span>
              <h2 className="font-headline-lg text-[40px] md:text-[56px] text-on-background leading-tight">
                Mastery in{" "}
                <span className="rose-gold-text font-light italic">Detail</span>
              </h2>
              <div className="font-body-md text-body-md text-on-surface-variant space-y-6 leading-relaxed font-light">
                <p>
                  In our studio, time slows down. We honor the meticulous,
                  age-old techniques passed down through generations of master
                  jewelers. The process is a meditation—a slow, deliberate
                  shaping of precious metals and ethically sourced gems.
                </p>
                <p>
                  Our female-led team of artisans brings a unique sensitivity to
                  the workbench. There is a deep understanding of how a piece
                  should rest against the collarbone, how it should catch the
                  light as you move, and how it should feel—like a second skin.
                </p>
              </div>
            </ScrollReveal>
            
            <ScrollReveal variant="fade-right" delay={0.2} className="w-full md:w-1/2">
              <div className="grid grid-cols-2 gap-8 relative">
                <motion.div 
                  whileHover={{ y: -6, scale: 1.015 }}
                  className="neomorphic-card group relative aspect-square mt-12 z-20 rounded-[2.5rem] image-zoom-hover w-full"
                >
                  <img
                    alt="Macro jeweler filings"
                    className="w-full h-full object-cover opacity-90"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBThl0YdnrrJlk8-0DY46bC3zdFNEtkH38mB5qJQrS1Ao2RzpYUeKhDYlgBu7xPI4ZuAc7SlT4pkVwhMH-czG5Yt8PLjgKRXGGcUrh7HiHgCGyE0fIfb7JxF0A-zhVP05A0j4sPBp8kVXV6kd7CkAg--0FTb0-gGhNFp6Lx8ZLMziBwY5B1RYbLP5DO05K4_hbMR26BLLtKzBL0TQainmFfcHI7AXfaKv4pwz5aJRbWlXqT2r2Gc2778qGTK3nc4dwgsov5ob0nyTcv"
                  />
                </motion.div>
                <motion.div 
                  whileHover={{ y: -6, scale: 1.015 }}
                  className="neomorphic-card group relative aspect-square mb-12 -ml-8 z-10 rounded-[2.5rem] image-zoom-hover w-full"
                >
                  <img
                    alt="Gemstone setting"
                    className="w-full h-full object-cover opacity-90"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfCKU1Qsrckzq2p5w5ETSMd6zexOEZYbqUNgzphiCHIk8Ggj62HN40GHTKn7DoBgR0Q55TWPS_mzCt8VAR-l-zbCN07M_Ge3yPfmuoWN-ThkFm2AbUiItxWDKGYkKFFwqEcZvhPUjuggxzWFN8ylrSfM0b5rwRPkLbA8_s_1Y35UFB8P2-1CI4UH87m2PePgru2uf2gPaypL6KD1WqyCi68-PZS_nWLtjIel3bTXtRfikSjveo-96uA6EOrZheZdSlDWwgSV44ZVAW"
                  />
                </motion.div>
              </div>
            </ScrollReveal>
          </article>
        </section>

        {/* Quote Section */}
        <section className="py-24 text-center max-w-4xl mx-auto px-edge-margin-mobile">
          <ScrollReveal variant="scale" threshold={0.2} className="w-full">
            <div className="glass-panel p-12 md:p-20 rounded-[3rem] shadow-[-15px_-15px_40px_rgba(255,255,255,0.9),20px_20px_50px_rgba(183,201,184,0.4)] relative">
              <span
                className="material-symbols-outlined rose-gold-text text-5xl mb-8 opacity-60 font-light"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                format_quote
              </span>
              <blockquote className="font-display-lg text-3xl md:text-5xl text-on-background leading-[1.2] italic mb-10 font-light">
                &quot;We don&apos;t just make jewelry; we forge talismans for the
                modern woman, infusing each creation with intention, beauty, and
                quiet power.&quot;
              </blockquote>
              <p className="font-label-md text-[11px] tracking-[0.25em] uppercase text-primary font-bold">
                — Elena Rossi, Head Designer
              </p>
            </div>
          </ScrollReveal>
        </section>
        
      </main>

      <Footer />
    </>
  );
}
