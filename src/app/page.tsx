"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";

const MotionLink = motion(Link);

export default function Home() {
  return (
    <>
      <Header />
      
      <main className="flex-grow pt-32 pb-section-gap overflow-hidden">
        
        {/* Hero Spotlight Section */}
        <section className="max-w-container-max mx-auto px-edge-margin-mobile md:px-edge-margin-desktop min-h-[85vh] flex items-center relative mt-12 mb-24">
          {/* Decorative Background Elements */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }}
            className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary-container/30 rounded-full blur-[120px] -z-10 pointer-events-none"
          ></motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2.5, delay: 0.3 }}
            className="absolute bottom-0 right-1/4 w-[800px] h-[800px] bg-primary-container/40 rounded-full blur-[150px] -z-10 pointer-events-none"
          ></motion.div>
          
          <div className="flex flex-col md:flex-row items-center w-full relative z-10">
            
            {/* Hero Text Card (Left) */}
            <motion.div 
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.2 }}
              className="w-full md:w-5/12 z-20 md:pr-8 text-center md:text-left relative top-12 md:top-0"
            >
              <div className="glass-panel p-8 md:p-12 rounded-[2rem] shadow-[-10px_-10px_30px_rgba(255,255,255,0.8),15px_15px_40px_rgba(183,201,184,0.4)] md:-mr-16 relative">
                <span className="inline-block px-5 py-2 rounded-full bg-surface-container-lowest text-primary font-label-md text-xs tracking-[0.2em] shadow-[inset_2px_2px_5px_rgba(183,201,184,0.2),inset_-2px_-2px_5px_rgba(255,255,255,1),4px_4px_10px_rgba(183,201,184,0.3)] mb-8">
                  THE LUMIÈRE COLLECTION
                </span>
                <h1 className="font-display-lg text-[56px] md:text-[80px] leading-[1.1] text-on-background mb-6">
                  Elegance, <br />{" "}
                  <span className="text-secondary font-light italic">Captured</span>{" "}
                  <br /> in Light.
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md mx-auto md:mx-0 mb-10 leading-relaxed">
                  Discover our new signature series. Crafted with ethereal
                  luminance and meticulous precision, designed for the modern
                  aesthetic.
                </p>
                <div className="flex justify-center md:justify-start">
                  <Link
                    href="/collections"
                    className="rose-gold-gradient text-on-secondary-fixed font-label-md text-[13px] tracking-widest px-10 py-5 rounded-full shadow-[inset_1px_1px_2px_rgba(255,255,255,0.8),inset_-1px_-1px_2px_rgba(0,0,0,0.05),8px_8px_20px_rgba(250,221,203,0.6),-4px_-4px_15px_rgba(255,255,255,0.8)] hover:shadow-[inset_2px_2px_4px_rgba(255,255,255,0.9),inset_-2px_-2px_4px_rgba(0,0,0,0.1),12px_12px_25px_rgba(250,221,203,0.7),-6px_-6px_20px_rgba(255,255,255,0.9)] transition-all duration-500 hover:-translate-y-1 flex items-center gap-3 decoration-none"
                  >
                    EXPLORE COLLECTION
                    <span className="material-symbols-outlined font-light">
                      arrow_right_alt
                    </span>
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Hero Image (Right) */}
            <motion.div 
              initial={{ opacity: 0, x: 60, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.4 }}
              className="w-full md:w-8/12 relative z-10 mt-16 md:mt-0"
            >
              <div className="relative w-full aspect-[4/3] organic-shape overflow-hidden shadow-[-20px_-20px_60px_rgba(255,255,255,0.8),20px_20px_60px_rgba(183,201,184,0.5)] border-8 border-surface-container-lowest image-zoom-hover">
                <img
                  alt="A high-end luxury necklace resting on silk"
                  className="w-full h-full object-cover object-center"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAs8WEMrawITtNZAK-PQhRq6fuieoHMnAiErhXSrqt56JQzHGbhUuTAHr4qU4sKRArYw0-jp1-UecKGL_Fo5oSM51UDkxE9S_mTIxNO1rhi0XiwRkCbG2L_zqCegIeBSVYbjOOcxWE5VeeSYwSVyGVTi213oeK2gVRiIh8NX2yK-iBjJmoaabdr42dHUXxp7WcbdmUP-adhadfV40nAYLPqct7SucYnspSst193ZYIAagXpy0tgEFrmy-quVUXSxh3Ge5jstcdBqh4j"
                />
                {/* Glassmorphic Details Overlay */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2, duration: 0.8 }}
                  className="absolute bottom-12 right-12 max-w-xs p-6 bg-surface-container-lowest/60 backdrop-blur-2xl rounded-2xl border border-white/60 shadow-xl opacity-0 md:opacity-100 hover:opacity-100 transition-opacity duration-500"
                >
                  <h3 className="font-headline-md text-2xl text-on-background mb-1">
                    Aura Pendant
                  </h3>
                  <p className="font-body-md text-sm text-secondary">
                    Rose Gold &amp; Morganite
                  </p>
                </motion.div>
              </div>
            </motion.div>
            
          </div>
        </section>

        {/* Bento Grid Curated Masterpieces */}
        <section className="max-w-container-max mx-auto px-edge-margin-mobile md:px-edge-margin-desktop py-section-gap">
          <ScrollReveal variant="fade-up" className="mb-24 flex flex-col md:flex-row justify-between items-end gap-8 border-b border-primary-container/30 pb-8">
            <h2 className="font-headline-lg text-[48px] md:text-[64px] text-on-background leading-tight">
              Curated <br />
              <span className="text-secondary italic">Masterpieces</span>
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md">
              Select works demonstrating our commitment to tactile soft-minimalism and high-end craftsmanship.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
            
            {/* Large Item (Eternity Band) */}
            <ScrollReveal variant="fade-up" delay={0.1} className="md:col-span-7">
              <motion.div 
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="neomorphic-card group relative h-[600px] image-zoom-hover w-full"
              >
                <img
                  alt="Eternity Band"
                  className="w-full h-full object-cover object-center absolute inset-0 z-0 opacity-90"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCmWSTYcBkswzVuUvx1nAVg1Cx5uwl4y7FMCJSWNmBYxXrMmv2dz8v464wnOUj-INR2xYJ5Ew97LAoV-dPuoXR_FsQ646ZYlJdmMF_Ltmc4WJkcEADl5wwkNZPSThCFdlfyEAX_qlD7KKp22FEtFbjKkmLKPZgcD4uiWSWjCb6muZwqCneoB3YV5NHDIdBjmQvijVztLrSqyqA4GLck8OYHFMhpPsUeC98jRDUIj_aRcTOC4FueTgB9cBB4MsrlePeqFM2rbIfVSwK"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/90 via-surface-container-lowest/20 to-transparent z-10"></div>
                <div className="absolute bottom-0 left-0 p-12 z-20 w-full flex justify-between items-end">
                  <div>
                    <span className="inline-block px-4 py-1.5 mb-4 rounded-full bg-secondary-container/50 text-secondary font-label-md text-xs tracking-widest backdrop-blur-md border border-white/50">
                      BESPOKE
                    </span>
                    <h3 className="font-headline-md text-4xl text-on-background">
                      The Eternity Band
                    </h3>
                  </div>
                  <Link
                    href="/detail"
                    className="w-16 h-16 rounded-full bg-surface-container-lowest shadow-[inset_2px_2px_5px_rgba(255,255,255,1),inset_-2px_-2px_5px_rgba(183,201,184,0.2),5px_5px_15px_rgba(183,201,184,0.4),-5px_-5px_15px_rgba(255,255,255,0.9)] flex items-center justify-center text-primary hover:text-secondary hover:scale-110 transition-all duration-300"
                  >
                    <span className="material-symbols-outlined font-light text-2xl">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </motion.div>
            </ScrollReveal>

            {/* Small Item 1 (Lumina Drops) */}
            <ScrollReveal variant="fade-up" delay={0.3} className="md:col-span-5 md:mt-24">
              <MotionLink
                href="/detail"
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="neomorphic-card group relative h-[600px] cursor-pointer text-left block w-full"
              >
                <div className="h-[65%] relative overflow-hidden bg-primary-container/10 image-zoom-hover">
                  <img
                    alt="Lumina Drops"
                    className="w-full h-full object-cover object-center"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1RDC1Sx4W-FxQQX5-n9YEQUuyfWTzOSB9VRDJTqKwVUmDza37xpRT7-_o6F1siQqDyItANXFl_gB_yCVy_oSFBg1qlWiU9lLP02dc8zx6uHEr80HdqZo-jhUFM3xYaXI8V3Bn4rtvG4Nvfp1cOYVcFr7w4zJtTAmfgC9WigZ6f-B_v2nJdqvoGv_olFn7vARmckDOhqxdLtwW1fY7BrS5EHS9PKfo4n15sEUHO2vHtoDkvACyhX5RjRKP-enKFBRjVryFFiqMmGvi"
                  />
                </div>
                <div className="p-10 h-[35%] flex flex-col justify-between bg-surface-container-lowest relative z-10 border-t border-white/50">
                  <div>
                    <h4 className="font-headline-md text-3xl text-on-background mb-2">
                      Lumina Drops
                    </h4>
                    <p className="font-body-md text-secondary">
                      Freshwater Pearl &amp; Gold
                    </p>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <span className="font-body-lg text-xl text-primary">$450</span>
                    <div className="w-12 h-12 rounded-full shadow-[inset_1px_1px_3px_rgba(255,255,255,1),inset_-1px_-1px_3px_rgba(183,201,184,0.2),4px_4px_10px_rgba(183,201,184,0.3),-4px_-4px_10px_rgba(255,255,255,0.8)] flex items-center justify-center text-primary hover:text-secondary transition-colors duration-300">
                      <span className="material-symbols-outlined font-light">
                        favorite_border
                      </span>
                    </div>
                  </div>
                </div>
              </MotionLink>
            </ScrollReveal>

            {/* Small Item 2 (Serene Chain) */}
            <ScrollReveal variant="fade-up" delay={0.1} className="md:col-span-5 md:-mt-16">
              <MotionLink
                href="/detail"
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="neomorphic-card group relative h-[550px] cursor-pointer text-left block w-full"
              >
                <div className="h-[55%] relative overflow-hidden bg-surface flex items-center justify-center p-12 image-zoom-hover">
                  <img
                    alt="Serene Chain"
                    className="max-h-full object-contain drop-shadow-2xl transition-transform duration-700 group-hover:-translate-y-4"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAT6dK_iAx53X8pB32LWRd5iKsv-mMPnMCM_VYQh1BY6TTWgxuQY4llTxHQ5-u1v_YO7_G6VhnSnE3EgtuCkAMrdzKRc1f1L_OtmBgckp2Y9kLkm5UburmDzvl85iFQv0Jdkj1iVWjwR0nYTOs6Qnkqy_Po96KNNiUyehb3TK08sLtTwRgvUljNcSOW2KjAAkEvYj_SvbGK_Q1Tr0b2SVxQ9jzxEoUdABxMstqzYp_vVWKfOk6SzAYsk3-6_-9JxQydLWmFegowPlhs"
                  />
                </div>
                <div className="p-10 h-[45%] flex flex-col justify-between bg-surface-container-lowest relative z-10 border-t border-white/50">
                  <div>
                    <h4 className="font-headline-md text-3xl text-on-background mb-2">
                      Serene Chain
                    </h4>
                    <p className="font-body-md text-secondary">18k Solid Gold</p>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <span className="font-body-lg text-xl text-primary">$320</span>
                    <div className="w-12 h-12 rounded-full shadow-[inset_1px_1px_3px_rgba(255,255,255,1),inset_-1px_-1px_3px_rgba(183,201,184,0.2),4px_4px_10px_rgba(183,201,184,0.3),-4px_-4px_10px_rgba(255,255,255,0.8)] flex items-center justify-center text-primary hover:text-secondary transition-colors duration-300">
                      <span className="material-symbols-outlined font-light">
                        favorite_border
                      </span>
                    </div>
                  </div>
                </div>
              </MotionLink>
            </ScrollReveal>

            {/* Small Item 3 (Soft Tactility story card) */}
            <ScrollReveal variant="fade-up" delay={0.3} className="md:col-span-7">
              <MotionLink
                href="/heritage"
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="neomorphic-card group relative h-[550px] overflow-hidden bg-primary-container/5 flex flex-col md:flex-row items-stretch cursor-pointer text-left block w-full"
              >
                <div className="p-10 md:p-14 flex-1 z-20 bg-surface-container-lowest/80 backdrop-blur-xl flex flex-col justify-center">
                  <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-primary/10 text-primary font-label-md text-xs tracking-widest backdrop-blur-md self-start border border-primary/20">
                    STUDIO EXCLUSIVE
                  </span>
                  <h3 className="font-headline-md text-4xl text-on-background mb-6 leading-tight">
                    The Art of <br />
                    <span className="text-secondary italic">Soft Tactility</span>
                  </h3>
                  <p className="font-body-md text-on-surface-variant mb-10 max-w-sm leading-relaxed">
                    Experience jewelry that feels as organic as it looks. Discover
                    the craftsmanship behind our signature neomorphic forms.
                  </p>
                  <div className="inline-flex items-center gap-3 font-label-md text-[13px] tracking-widest text-primary hover:text-secondary transition-colors group/link self-start">
                    READ OUR STORY
                    <span className="material-symbols-outlined font-light text-[20px] group-hover/link:translate-x-2 transition-transform">
                      arrow_right_alt
                    </span>
                  </div>
                </div>
                <div className="flex-1 h-full w-full relative z-10 image-zoom-hover">
                  <img
                    alt="Jeweler workbench close up"
                    className="w-full h-full object-cover object-center absolute inset-0 mix-blend-multiply opacity-90"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoLM2KzC6w4QRCPcsa5oqwRJ4KhVyWxkj5MSQJCGIQqs3TJyM0AB-GUFV0KMKZ6omjy79CyvmH9xx3P-S-KOfJ8rTOddM5Mu66htExIn6KRHAbUIBavA7StiFqE1Qt4ctZ9_YSvI8WXwYXCPGIRv2shb9IAWFZYrpYDEkM0rdNQk3beECGcMT_VSfLIxOLS3RuURWwF5uJraZuhALa3QOPQgfUFUiykKLoWpdNsTZIaYnqMWOaOc6Ba3jmTMrXdIf_CuTSuNEngbDa"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-surface-container-lowest/80 to-transparent md:hidden"></div>
                </div>
              </MotionLink>
            </ScrollReveal>
            
          </div>
        </section>
        
      </main>

      <Footer />
    </>
  );
}
