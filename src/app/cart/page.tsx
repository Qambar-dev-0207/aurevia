"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface CartItem {
  id: string;
  name: string;
  price: number;
  collection: string;
  img: string;
  quantity: number;
}

export default function Cart() {
  const [items, setItems] = useState<CartItem[]>([
    {
      id: "detail",
      name: "L'Éclat Rose Pendant",
      price: 4250,
      collection: "Bespoke Collection",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtJ4HggRWB5O_DXveZ3vTZdhT0bcfU7TvF8rFVBUUzJEkg4n38law5PeZ78vNg6DwarExZmY8YYg1WFF8G5eEeeryagp4cjRm_yF9FCj5f4r_83BxeotF0g3c5wo7R-QgF3CUzqykZIfDkt41IM9PD67NPOH-dJDQ7JwPDQkHFuN1BNeZjN3LsuhXUi9MLNxPoEQeKoO84HzJstzaze73WcDiNOeRhlZ6u5LX0cmeAYBb8hK-3WIIGc92iHl35oQEIqMw9i26pnN8K",
      quantity: 1,
    },
    {
      id: "lumina-drops",
      name: "Lumina Drops",
      price: 450,
      collection: "Luminous Ivory",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1RDC1Sx4W-FxQQX5-n9YEQUuyfWTzOSB9VRDJTqKwVUmDza37xpRT7-_o6F1siQqDyItANXFl_gB_yCVy_oSFBg1qlWiU9lLP02dc8zx6uHEr80HdqZo-jhUFM3xYaXI8V3Bn4rtvG4Nvfp1cOYVcFr7w4zJtTAmfgC9WigZ6f-B_v2nJdqvoGv_olFn7vARmckDOhqxdLtwW1fY7BrS5EHS9PKfo4n15sEUHO2vHtoDkvACyhX5RjRKP-enKFBRjVryFFiqMmGvi",
      quantity: 1,
    },
  ]);

  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const handleRemove = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const calculateSubtotal = () => {
    return items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length > 0) {
      setCheckoutComplete(true);
    }
  };

  const subtotal = calculateSubtotal();
  const tax = subtotal * 0.08;
  const shipping = subtotal > 1000 ? 0 : 50;
  const total = subtotal + tax + shipping;

  return (
    <>
      <Header />

      <main className="pt-[140px] pb-section-gap px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto w-full">
        {/* Header */}
        <header className="mb-16 text-center max-w-2xl mx-auto mt-8">
          <h1 className="font-display-lg text-display-lg text-primary mb-6 text-glow">
            Your Bag
          </h1>
        </header>

        {checkoutComplete ? (
          <div className="max-w-xl mx-auto glass-panel p-12 rounded-[2.5rem] shadow-[-15px_-15px_40px_rgba(255,255,255,0.9),20px_20px_50px_rgba(183,201,184,0.4)] text-center animate-fade-in border border-white/60">
            <span className="material-symbols-outlined text-primary text-6xl mb-6">
              done_all
            </span>
            <h2 className="font-display-lg text-4xl text-primary mb-4">
              Thank You for Your Order
            </h2>
            <p className="font-body-lg text-on-surface-variant mb-8">
              Your luxury order has been placed successfully. A representative will contact you shortly to coordinate secure armored global delivery.
            </p>
            <Link
              href="/collections"
              className="rose-gold-gradient text-on-secondary font-label-md text-xs tracking-widest px-10 py-4 rounded-full shadow-md hover:scale-[1.02] active:scale-[0.98] transition-transform duration-300 inline-block"
            >
              CONTINUE SHOPPING
            </Link>
          </div>
        ) : items.length === 0 ? (
          <div className="max-w-xl mx-auto text-center py-16">
            <span className="material-symbols-outlined text-secondary text-5xl mb-6 opacity-60">
              shopping_bag
            </span>
            <p className="font-body-lg text-secondary mb-10">
              Your bag is currently empty.
            </p>
            <Link
              href="/collections"
              className="rose-gold-gradient text-on-secondary font-label-md text-xs tracking-widest px-10 py-5 rounded-full shadow-md hover:scale-[1.02] active:scale-[0.98] transition-transform duration-300 inline-block"
            >
              EXPLORE COLLECTIONS
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
            {/* Left Column: Cart Items List (Spans 7 columns) */}
            <div className="lg:col-span-7 flex flex-col gap-6 text-left">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="glass-panel p-6 rounded-[2rem] shadow-[-8px_-8px_20px_#FFFFFF,8px_8px_20px_#E8E4D9] flex flex-col sm:flex-row items-center gap-6 border border-white/60 relative"
                >
                  {/* Remove Button */}
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="absolute top-4 right-4 text-secondary hover:text-primary hover:scale-110 transition-all duration-200"
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>
                      close
                    </span>
                  </button>

                  <div className="w-24 h-28 rounded-xl overflow-hidden flex-shrink-0 bg-surface border border-primary/5">
                    <img
                      className="w-full h-full object-cover"
                      src={item.img}
                      alt={item.name}
                    />
                  </div>

                  <div className="flex-grow text-center sm:text-left">
                    <span className="font-label-md text-[10px] text-secondary tracking-widest uppercase mb-1 block">
                      {item.collection}
                    </span>
                    <h3 className="font-headline-md text-2xl text-primary mb-2">
                      {item.name}
                    </h3>
                    <div className="flex items-center justify-between sm:justify-start gap-6 mt-4">
                      <span className="font-body-lg text-lg text-primary">
                        ${item.price.toLocaleString()}
                      </span>
                      <span className="text-xs text-on-surface-variant font-light bg-surface-container-low px-3 py-1 rounded-full border border-white/50">
                        Qty: {item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Checkout Billing/Summary (Spans 5 columns) */}
            <form
              onSubmit={handleCheckoutSubmit}
              className="lg:col-span-5 glass-panel p-8 md:p-10 rounded-[2.5rem] shadow-[-15px_-15px_40px_rgba(255,255,255,0.9),20px_20px_50px_rgba(183,201,184,0.4)] flex flex-col gap-6 text-left border border-white/60"
            >
              <h2 className="font-display-lg text-3xl text-primary mb-2">
                Order Details
              </h2>

              {/* Order Calculations */}
              <div className="space-y-4 font-body-md text-on-surface-variant border-b border-primary/10 pb-6">
                <div className="flex justify-between">
                  <span className="font-light">Subtotal</span>
                  <strong>${subtotal.toLocaleString()}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="font-light">Tax (8%)</span>
                  <strong>${tax.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="font-light">Secure Courier</span>
                  <strong>{shipping === 0 ? "Complimentary" : `$${shipping}`}</strong>
                </div>
                <div className="flex justify-between text-primary text-xl border-t border-primary/5 pt-4">
                  <span>Total</span>
                  <strong className="font-semibold">${total.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong>
                </div>
              </div>

              {/* Delivery Info */}
              <div className="space-y-4">
                <h3 className="font-label-md text-xs tracking-wider text-secondary uppercase font-bold">
                  Armored Shipping Details
                </h3>
                
                <div>
                  <input
                    required
                    type="text"
                    placeholder="Recipient Name"
                    className="w-full px-5 py-3 rounded-xl neomorphic-inset bg-surface-container-lowest/50 border-none focus:outline-none text-sm text-on-background font-body-md"
                  />
                </div>
                <div>
                  <input
                    required
                    type="text"
                    placeholder="Courier Delivery Address"
                    className="w-full px-5 py-3 rounded-xl neomorphic-inset bg-surface-container-lowest/50 border-none focus:outline-none text-sm text-on-background font-body-md"
                  />
                </div>
              </div>

              {/* Mock Payment */}
              <div className="space-y-4">
                <h3 className="font-label-md text-xs tracking-wider text-secondary uppercase font-bold">
                  Card Details
                </h3>
                
                <div>
                  <input
                    required
                    type="text"
                    placeholder="Card Number"
                    maxLength={16}
                    className="w-full px-5 py-3 rounded-xl neomorphic-inset bg-surface-container-lowest/50 border-none focus:outline-none text-sm text-on-background font-body-md font-mono"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    placeholder="MM/YY"
                    maxLength={5}
                    className="px-5 py-3 rounded-xl neomorphic-inset bg-surface-container-lowest/50 border-none focus:outline-none text-sm text-on-background font-body-md font-mono text-center"
                  />
                  <input
                    required
                    type="password"
                    placeholder="CVV"
                    maxLength={3}
                    className="px-5 py-3 rounded-xl neomorphic-inset bg-surface-container-lowest/50 border-none focus:outline-none text-sm text-on-background font-body-md font-mono text-center"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-5 rounded-full rose-gold-gradient btn-glow text-on-secondary font-label-md text-xs tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-transform duration-300 flex items-center justify-center gap-3 cursor-pointer"
              >
                PLACE SECURE ORDER
                <span className="material-symbols-outlined text-[18px]">
                  lock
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
