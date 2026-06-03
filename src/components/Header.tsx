"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Collections", href: "/collections" },
    { name: "Bespoke", href: "/detail" }, // Bespoke details page
    { name: "Heritage", href: "/heritage" },
    { name: "Custom Request", href: "/custom" },
    { name: "Showcase", href: "/design-system" }, // Design system styles guide
  ];

  return (
    <header
      id="main-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-surface-container-lowest/90 shadow-[0_10px_40px_rgba(183,201,184,0.15)] border-white/50 backdrop-blur-2xl py-4"
          : "bg-surface/80 border-white/10 backdrop-blur-3xl py-6"
      }`}
    >
      <div className="flex justify-between items-center w-full px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto">
        
        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-primary hover:opacity-80 transition-opacity duration-300 focus:outline-none"
        >
          <span className="material-symbols-outlined">
            {mobileMenuOpen ? "close" : "menu"}
          </span>
        </button>

        {/* Brand Logo */}
        <Link
          href="/"
          className="font-headline-md text-[28px] tracking-[0.2em] text-primary hover:opacity-90 transition-opacity"
        >
          AUREVIA
          <span className="text-secondary font-body-md text-[14px] tracking-normal italic ml-1">
            .studio
          </span>
        </Link>

        {/* Navigation Links (Desktop) */}
        <nav className="hidden md:flex gap-10 items-center font-label-md text-[13px] tracking-widest">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`transition-all duration-300 pb-1 ${
                  isActive
                    ? "text-primary font-semibold border-b border-primary"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Trailing Icons */}
        <div className="flex gap-6 items-center text-primary">
          <Link
            href="/cart"
            className="hover:opacity-80 transition-opacity duration-300 hover:scale-95 transition-transform duration-200 flex items-center justify-center"
          >
            <span className="material-symbols-outlined font-light">
              shopping_bag
            </span>
          </Link>
          <Link
            href="/contact"
            className="hover:opacity-80 transition-opacity duration-300 hover:scale-95 transition-transform duration-200 hidden md:flex items-center justify-center"
          >
            <span className="material-symbols-outlined font-light">
              calendar_month
            </span>
          </Link>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden w-full bg-surface-container-lowest border-b border-white/50 px-edge-margin-mobile py-6 shadow-lg animate-fade-in">
          <nav className="flex flex-col gap-4 font-label-md text-xs tracking-wider">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 border-b border-surface-container-low ${
                  pathname === link.href ? "text-primary font-bold" : "text-on-surface-variant"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-on-surface-variant flex items-center gap-2"
            >
              <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>
                calendar_month
              </span>
              Book Consultation
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
