import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Lock, Truck, CheckCircle2 } from 'lucide-react';

const CheckoutPage = () => {
  const [step, setStep] = useState(1); // 1: Information, 2: Shipping, 3: Payment

  const breadcrumbs = ["Information", "Shipping", "Payment"];

  return (
    <div className="min-h-screen bg-white pt-24 pb-20 px-6 md:px-12 lg:px-24 text-[#1a1a1a]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* Left Column: Checkout Form */}
        <div className="lg:col-span-7 py-8">
          <header className="mb-12">
            <h1 className="text-3xl font-serif tracking-tight mb-6">NexBuy</h1>
            <nav className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-gray-400">
              {breadcrumbs.map((b, i) => (
                <React.Fragment key={b}>
                  <span className={step === i + 1 ? "text-black font-bold" : ""}>{b}</span>
                  {i < 2 && <ChevronRight size={10} />}
                </React.Fragment>
              ))}
            </nav>
          </header>

          <div className="space-y-12">
            {/* Contact Information */}
            <section>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-light italic">Contact Information</h2>
                <span className="text-xs text-gray-400">Already have an account? <button className="underline">Log in</button></span>
              </div>
              <input 
                type="email" 
                placeholder="Email or mobile phone number" 
                className="w-full border border-gray-200 p-3 text-sm font-light focus:border-black outline-none transition"
              />
            </section>

            {/* Shipping Address */}
            <section className="space-y-4">
              <h2 className="text-lg font-light italic">Shipping Address</h2>
              <div className="grid grid-cols-2 gap-4">
                <input placeholder="First name" className="border border-gray-200 p-3 text-sm font-light focus:border-black outline-none transition" />
                <input placeholder="Last name" className="border border-gray-200 p-3 text-sm font-light focus:border-black outline-none transition" />
              </div>
              <input placeholder="Address" className="w-full border border-gray-200 p-3 text-sm font-light focus:border-black outline-none transition" />
              <div className="grid grid-cols-3 gap-4">
                <input placeholder="City" className="border border-gray-200 p-3 text-sm font-light focus:border-black outline-none transition" />
                <input placeholder="State" className="border border-gray-200 p-3 text-sm font-light focus:border-black outline-none transition" />
                <input placeholder="PIN code" className="border border-gray-200 p-3 text-sm font-light focus:border-black outline-none transition" />
              </div>
            </section>

            <div className="flex justify-between items-center pt-8 border-t border-gray-100">
              <button className="text-xs uppercase tracking-widest flex items-center gap-2 hover:opacity-50">
                <ChevronRight size={14} className="rotate-180" /> Return to cart
              </button>
              <button 
                onClick={() => setStep(step + 1)}
                className="bg-black text-white px-10 py-5 text-[10px] uppercase tracking-[0.2em] font-medium hover:bg-gray-800 transition-all"
              >
                Continue to Shipping
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary (Gray Sidebar) */}
        <div className="lg:col-span-5 bg-[#fafafa] border-l border-gray-100 p-8 lg:p-12 h-fit lg:min-h-screen">
          <div className="space-y-6">
            {/* Small Product Preview */}
            <div className="flex items-center gap-4">
              <div className="relative w-20 h-24 bg-white border border-gray-100 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&q=80" alt="product" className="object-cover h-full w-full" />
                <span className="absolute -top-2 -right-2 bg-gray-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">1</span>
              </div>
              <div className="flex-1">
                <h3 className="text-xs font-medium uppercase tracking-tight">Gulshan-e-Noor Set</h3>
                <p className="text-[10px] text-gray-400">M / Yellow</p>
              </div>
              <p className="text-sm font-serif">₹3,850</p>
            </div>

            {/* Discount Code */}
            <div className="flex gap-2 py-6 border-y border-gray-200">
              <input placeholder="Discount code" className="flex-1 bg-white border border-gray-200 p-3 text-xs outline-none focus:border-black transition" />
              <button className="bg-gray-200 px-6 py-3 text-[10px] uppercase tracking-widest font-bold text-gray-500 hover:bg-black hover:text-white transition">Apply</button>
            </div>

            {/* Totals */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-500 font-light">
                <span>Subtotal</span>
                <span>₹3,850</span>
              </div>
              <div className="flex justify-between text-gray-500 font-light">
                <span>Shipping</span>
                <span className="text-[10px] uppercase tracking-widest italic">Calculated at next step</span>
              </div>
              <div className="flex justify-between font-bold pt-4 text-lg border-t border-gray-200">
                <span className="font-serif">Total</span>
                <span className="flex items-center gap-2"><span className="text-[10px] text-gray-400 font-sans">INR</span> ₹3,850</span>
              </div>
            </div>

            {/* Security Trust Badges */}
            <div className="pt-10 flex flex-col gap-4">
              <div className="flex items-center gap-3 text-gray-400">
                <Lock size={14} />
                <span className="text-[10px] uppercase tracking-[0.1em]">Secure SSL Encryption</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Truck size={14} />
                <span className="text-[10px] uppercase tracking-[0.1em]">Worldwide Tracked Shipping</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;