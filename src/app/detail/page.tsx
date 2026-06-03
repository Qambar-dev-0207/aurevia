"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Detail() {
  const images = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDtJ4HggRWB5O_DXveZ3vTZdhT0bcfU7TvF8rFVBUUzJEkg4n38law5PeZ78vNg6DwarExZmY8YYg1WFF8G5eEeeryagp4cjRm_yF9FCj5f4r_83BxeotF0g3c5wo7R-QgF3CUzqykZIfDkt41IM9PD67NPOH-dJDQ7JwPDQkHFuN1BNeZjN3LsuhXUi9MLNxPoEQeKoO84HzJstzaze73WcDiNOeRhlZ6u5LX0cmeAYBb8hK-3WIIGc92iHl35oQEIqMw9i26pnN8K",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCfesDzTh-oK1y3Ph-k0z0rDTpGX6H0JgqK3m1QhYMGky5aOzG22s1PZzBTVctQ5cvAxUhxgAiXIiXvojAOSPtaMPnQTygEPBueJ0NN3cigqA_eNM5H38Xw5wNeRu58qTawZ-eZkuImeUAP4YuT2ZU90RHu8Rn-V0Mxq1rG-Wj3yQ0lK37MeJLgQJqFh4CiIY5VBKWW_hYQ39czhXCVKQ5EXRMbMMZ5cysEEkWl11mXxZGZ6Vsm7ZRrMUNWlR707HR50-VcbNse5b7L",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCgo4z1JFhDzMRB5NZANTWOSGe8zYn2WIOeQIO-xWhkQldSWkLTdSPXGKqdSG7C96vxwBsEQcSw4g9jI7Nheqjoojeq-p9WEOz9oCnnERtTvvMiznQFLEAUxeyjvEh-b1sOrcobfM7VpBYfaQT32fdEcqfxpjRgeYT-arRQCmPscozkKG5R9heFYwNY3G4Pjf8zbQLyGf1Tsx--JXkJhrgaXKQxSu3MvpxO34k6upyl7utjRvW0rm2XfS9CEpzHK-Mo0lb7eg-hEQ4j",
  ];

  const [activeImage, setActiveImage] = useState(images[0]);
  const [bagCount, setBagCount] = useState(0);
  const [showToast, setShowToast] = useState(false);

  const handleAddToBag = () => {
    setBagCount((prev) => prev + 1);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <>
      <Header />

      <main className="pt-[140px] pb-section-gap px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter min-h-[716px] items-center relative">
          
          {/* Abstract background spotlight */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary-container/20 rounded-full blur-3xl -z-10 pointer-events-none mix-blend-multiply"></div>
          
          {/* Left: Product Image Area (Spans 7 columns) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 relative flex justify-center items-center h-full"
          >
            <div className="relative w-full max-w-[600px] aspect-[4/5] rounded-[32px] neomorphic-lift overflow-hidden group border border-primary/10">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  alt="Signature Necklace Main Image"
                  className="w-full h-full object-cover"
                  src={activeImage}
                />
              </AnimatePresence>
              {/* Glassmorphic Tag */}
              <div className="absolute top-8 left-8 glass-panel px-4 py-2 rounded-full backdrop-blur-md bg-white/40">
                <span className="font-label-md text-label-md text-primary tracking-[0.15em] uppercase text-xs">
                  Bespoke Release
                </span>
              </div>
            </div>
            
            {/* Floating Thumbnails Sidebar */}
            <div className="absolute -right-8 bottom-16 flex flex-col gap-4 hidden xl:flex">
              {images.map((img, index) => (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  key={index}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 h-24 rounded-xl neomorphic-lift border overflow-hidden cursor-pointer transition-all duration-300 ${
                    activeImage === img
                      ? "border-primary scale-105 opacity-100"
                      : "border-primary/5 opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    className="w-full h-full object-cover"
                    src={img}
                    alt={`Necklace view ${index + 1}`}
                  />
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Right: Product Details (Spans 5 columns) */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col justify-center pl-0 lg:pl-12 pt-12 lg:pt-0"
          >
            
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 mb-6 text-on-surface-variant/60 font-label-md text-xs tracking-wider justify-center lg:justify-start">
              <Link href="/collections" className="hover:text-primary transition-colors">
                Collections
              </Link>
              <span className="material-symbols-outlined text-[14px]">
                chevron_right
              </span>
              <span className="text-primary font-semibold">Bespoke</span>
            </div>

            <h1 className="font-display-lg text-display-lg text-on-background mb-4 text-center lg:text-left">
              L&apos;Éclat Rose
            </h1>
            <p className="font-headline-md text-headline-md text-secondary mb-8 text-center lg:text-left">
              $4,250
            </p>

            {/* Glassmorphic Description Panel */}
            <div className="glass-panel rounded-2xl p-6 mb-10 neomorphic-lift text-left">
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-6 leading-relaxed">
                An expression of fluid grace. The L&apos;Éclat Rose signature
                pendant centers a flawless 2.5-carat morganite, suspended
                effortlessly in 18k responsibly sourced rose gold. Designed to
                capture and refract light with every movement.
              </p>
              
              <div className="grid grid-cols-2 gap-4 border-t border-primary/10 pt-4">
                <div>
                  <span className="block font-label-md text-xs text-on-surface-variant/70 mb-1">
                    Material
                  </span>
                  <span className="font-body-md text-on-background">
                    18k Rose Gold
                  </span>
                </div>
                <div>
                  <span className="block font-label-md text-xs text-on-surface-variant/70 mb-1">
                    Gemstone
                  </span>
                  <span className="font-body-md text-on-background">
                    Morganite, VS Diamonds
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-4">
              <motion.button
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                onClick={handleAddToBag}
                className="w-full py-5 rounded-full rose-gold-gradient btn-glow text-on-secondary-fixed font-label-md text-label-md tracking-widest transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer"
              >
                ADD TO BAG
                <span className="material-symbols-outlined text-[18px]">
                  shopping_bag
                </span>
              </motion.button>
              
              <Link
                href="/contact"
                className="w-full py-5 rounded-full neomorphic-inset text-primary font-label-md text-label-md tracking-widest hover:bg-surface-container-low transition-all duration-300 text-center select-none cursor-pointer"
              >
                BOOK A BOUTIQUE APPOINTMENT
              </Link>
            </div>

            {/* Accreditations */}
            <div className="mt-8 flex items-center gap-6 justify-center lg:justify-start text-on-surface-variant/50">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">
                  workspace_premium
                </span>
                <span className="font-label-md text-[10px] tracking-wider uppercase">
                  Lifetime Warranty
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">
                  local_shipping
                </span>
                <span className="font-label-md text-[10px] tracking-wider uppercase">
                  Secure Global Delivery
                </span>
              </div>
            </div>

          </motion.div>
        </div>
      </main>

      <Footer />

      {/* Global Toast for Added to Bag */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 30, x: "-50%" }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="fixed bottom-8 left-1/2 bg-primary text-white px-8 py-4 rounded-full font-label-md text-xs tracking-wider flex items-center gap-3 shadow-lg z-50"
          >
            <span className="material-symbols-outlined text-lg">check_circle</span>
            L&apos;Éclat Rose added to bag! ({bagCount} in bag)
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
