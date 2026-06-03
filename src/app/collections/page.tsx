"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const MotionLink = motion(Link);

interface Product {
  id: string;
  name: string;
  collection: string;
  price: string;
  img: string;
  size: "large" | "normal" | "wide";
  tag?: string;
  desc?: string;
}

const productsData: Product[] = [
  {
    id: "verdant-teardrop",
    name: "The Verdant Teardrop",
    collection: "Ethereal Sage",
    price: "$4,200",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-4uguq6E2LrZWwWMA5jFyY0MaAohA1lS2J-88X3lk59z-jq8rQ29GF6X3gJcc1VEcEguVVRqTMlldwXIZyxIDMzKAU6ByFwG4RKWwupQ7VVk24VuIPDmJegB0vH2YdxLGhJGO1bG6KxteATTBDV84S2OXQOi_BU7SLkX-NhvoYXFiZwMvcILDb0W7C0d8UrKoPW1IepuCvciqbcW-6MRG0gg__g-LfJ8YyeP4dtVUa2u4R18EpbHoAK0KDEw5yml8JvRp6FvhZr-n",
    size: "large",
    tag: "Limited Edition",
  },
  {
    id: "blush-ring",
    name: "Blush Cluster Ring",
    collection: "Rose Gold Heritage",
    price: "$1,850",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB0R-OVGA3B22t4A3SnrqMguiyO-BpEnY1SsyFcZR_o_wl7JXQxOWp5rM2llI-nn_guLyCipZlIePml22raggNuXGHxJxh_NU9VoWjm2oUjdlFyYtnfCD7MzgUyl4LkzuxYX1aAKpaResnMTdxOvvmiIJZ4ZOP31gl8CYbIiD9i7OnmtLOofe-r7jbwxxaFuysvOCndwMZRMO-b4APqc8_VQ1dAswwuA9-jIvpr-64uD7umfpim48ooMwaZ_g5PXP8FwOP4Op_fKaHq",
    size: "normal",
  },
  {
    id: "sculpted-hoops",
    name: "Sculpted Hoops",
    collection: "Luminous Ivory",
    price: "$950",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA80bDs0KUpDpLiYlRnT_1-ZOpXoduDPOazf7agZrG6T27z2uYkYJ2awAhafzqVewtM2t2fpPOmGRMtKPYhdN4qGRnGo0mssh4yIvthMexeeZvAPTPHOiElXRoUaPDHBnomzSvlu6JYE1WdUbx-gXxPp_3bFmn2kksWpRIGSUh4rERMuiLqfZc9MMUR0IkJvghGvV7CNGG3CP5uxpLP1YZFNfu3SaVYKv-sA1HoegGgFaDqqsDhYDSf8ddAKM4tPtXbA2Nxelh0wLpj",
    size: "normal",
  },
  {
    id: "pearl-interlace",
    name: "The Pearl Interlace",
    collection: "Rose Gold Heritage",
    price: "$2,400",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBKwk_w0HcRpGEFacptjven2zudgCkgesUnzHV2mfF29vuVw66Z0YV3hxllV7P7QnWe7VqHhm4kydgk944zeJ9Ueo5oZoe_TYggEQtQqeQa02Pa2AUy58eO1H4c_f9pJ37Yya5OJGt1uudrRHMcPrB2i9fkRj2rCUCQWF35G2X5o596Ezz6wIJjrSIspRHDoy5csOF4Jg8ftjya6vgTGL0wkYbo3RR5gwFOJTICWkK67HzuBvyQ7q6V3CxNmhZBDLXKMWzONchW3JTv",
    size: "wide",
    desc: "A masterpiece of tension and grace. This bespoke piece interweaves our signature heritage rose gold with hand-selected freshwater pearls, creating a piece that feels both historically grounded and entirely modern.",
  },
];

export default function Collections() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [sortBy, setSortBy] = useState("Latest Additions");

  const filters = ["All", "Ethereal Sage", "Rose Gold Heritage", "Luminous Ivory"];

  const filteredProducts = productsData.filter((product) => {
    if (selectedFilter === "All") return true;
    return product.collection === selectedFilter;
  });

  return (
    <>
      <Header />

      <main className="flex-grow pt-[140px] pb-section-gap px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto w-full overflow-hidden">
        {/* Page Header */}
        <motion.header 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-24 text-center max-w-2xl mx-auto mt-8"
        >
          <h1 className="font-display-lg text-display-lg text-primary mb-6 text-glow">
            Bespoke
          </h1>
          <p className="font-body-lg text-body-lg text-secondary">
            Curated selections of fine jewelry, designed with ethereal luminance
            and organic tactility. Discover pieces that resonate with quiet
            prestige.
          </p>
        </motion.header>

        {/* Gallery Controls */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row justify-between items-center mb-12 border-b border-surface-variant pb-4"
        >
          <div className="flex gap-4 mb-4 md:mb-0 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar relative">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`relative px-6 py-2.5 rounded-full font-label-md text-xs tracking-wider whitespace-nowrap transition-all duration-300 focus:outline-none ${
                  selectedFilter === filter
                    ? "text-on-primary-container z-10"
                    : "bg-surface-container hover:bg-surface-container-high text-on-surface"
                }`}
              >
                {selectedFilter === filter && (
                  <motion.div
                    layoutId="activeFilter"
                    className="absolute inset-0 bg-primary-container rounded-full -z-10 shadow-sm"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {filter === "All" ? "All Collections" : filter}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto justify-end">
            <span className="font-label-md text-[13px] text-on-surface-variant">
              Sort by:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border-none text-primary font-label-md text-[13px] focus:ring-0 cursor-pointer p-0 pr-6"
            >
              <option>Latest Additions</option>
              <option>Price: High to Low</option>
              <option>Price: Low to High</option>
            </select>
          </div>
        </motion.div>

        {/* Asymmetric Bento Grid Gallery */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-12 gap-gutter auto-rows-[300px] md:auto-rows-[400px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => {
              if (product.size === "large") {
                return (
                  <MotionLink
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    key={product.id}
                    href="/detail"
                    whileHover={{ y: -8, scale: 1.01 }}
                    className="md:col-span-8 row-span-1 md:row-span-2 relative group neomorphic-card bg-surface-container-lowest flex flex-col cursor-pointer text-left w-full h-full"
                  >
                    {product.tag && (
                      <div className="absolute top-6 left-6 z-10">
                        <span className="inline-block px-4 py-1.5 bg-primary/20 backdrop-blur-md text-primary font-label-md text-[10px] tracking-widest rounded-full uppercase border border-primary/10">
                          {product.tag}
                        </span>
                      </div>
                    )}
                    <div className="flex-grow relative overflow-hidden image-zoom-hover">
                      <img
                        alt={product.name}
                        className="absolute inset-0 w-full h-full object-cover"
                        src={product.img}
                      />
                    </div>
                    <div className="p-8 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/90 to-transparent absolute bottom-0 w-full z-20">
                      <div className="flex justify-between items-end">
                        <div>
                          <p className="font-label-md text-xs text-secondary mb-2 tracking-wider">
                            {product.collection}
                          </p>
                          <h3 className="font-headline-md text-3xl text-primary">
                            {product.name}
                          </h3>
                        </div>
                        <p className="font-body-lg text-xl text-on-surface-variant">
                          {product.price}
                        </p>
                      </div>
                    </div>
                  </MotionLink>
                );
              }

              if (product.size === "wide") {
                return (
                  <MotionLink
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    key={product.id}
                    href="/detail"
                    whileHover={{ y: -8, scale: 1.01 }}
                    className="md:col-span-8 relative group neomorphic-card bg-surface-container-lowest flex flex-col md:flex-row cursor-pointer text-left w-full h-full"
                  >
                    <div className="w-full md:w-1/2 relative overflow-hidden min-h-[250px] md:min-h-full image-zoom-hover">
                      <img
                        alt={product.name}
                        className="absolute inset-0 w-full h-full object-cover"
                        src={product.img}
                      />
                    </div>
                    <div className="w-full md:w-1/2 p-8 flex flex-col justify-center bg-surface-container-lowest">
                      <p className="font-label-md text-xs text-secondary mb-2 tracking-widest uppercase">
                        {product.collection}
                      </p>
                      <h3 className="font-headline-lg-mobile md:font-headline-lg text-3xl text-primary mb-4">
                        {product.name}
                      </h3>
                      <p className="font-body-md text-on-surface-variant mb-6 line-clamp-3">
                        {product.desc}
                      </p>
                      <div className="flex items-center gap-4 mt-auto">
                        <span className="font-headline-md text-2xl text-primary">
                          {product.price}
                        </span>
                        <div className="ml-auto px-6 py-2.5 bg-gradient-to-b from-secondary-fixed to-secondary text-on-secondary font-label-md text-xs rounded-full shadow-[inset_0_2px_4px_rgba(255,255,255,0.3)] hover:opacity-90 transition-opacity">
                          Discover
                        </div>
                      </div>
                    </div>
                  </MotionLink>
                );
              }

              return (
                <MotionLink
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  key={product.id}
                  href="/detail"
                  whileHover={{ y: -8, scale: 1.01 }}
                  className="md:col-span-4 relative group neomorphic-card bg-surface-container-lowest flex flex-col cursor-pointer text-left w-full h-full"
                >
                  <div className="flex-grow relative overflow-hidden image-zoom-hover">
                    <img
                      alt={product.name}
                      className="absolute inset-0 w-full h-full object-cover"
                      src={product.img}
                    />
                  </div>
                  <div className="p-6 bg-surface-container-lowest z-10 border-t border-white/30">
                    <p className="font-label-md text-xs text-secondary mb-2 tracking-wider">
                      {product.collection}
                    </p>
                    <div className="flex justify-between items-center">
                      <h3 className="font-headline-md text-2xl text-primary">
                        {product.name}
                      </h3>
                      <p className="font-body-md text-on-surface-variant">
                        {product.price}
                      </p>
                    </div>
                  </div>
                </MotionLink>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Loading More Indicator */}
        <div className="mt-24 flex justify-center">
          <button className="group flex items-center gap-2 text-primary font-label-md text-xs tracking-widest hover:text-secondary transition-colors uppercase font-bold">
            Explore More Pieces
            <span className="material-symbols-outlined transition-transform group-hover:translate-y-1">
              arrow_downward
            </span>
          </button>
        </div>
      </main>

      <Footer />
    </>
  );
}
