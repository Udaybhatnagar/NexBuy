import React, { useState, useEffect } from "react";
import MovingBar from "./Movingbar";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, User, Menu, X, Heart } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";


const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const { cartCount } = useCart();
  const navigate=useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = ["New Arrivals", "Collections", "Zewar", "About"];

  return (
    <header className="fixed top-0 w-full z-50">
      <MovingBar />

      <nav
        className={`px-6 md:px-12 flex justify-between items-center border-b border-gray-100 transition-all ${
          isScrolled ? "bg-white/90 backdrop-blur-md py-4" : "bg-white py-5"
        }`}
      >
        {/* Left */}
        <div className="flex-1 flex items-center gap-6">
          <button
            onClick={() => setMobileMenu(true)}
            className="lg:hidden"
          >
            <Menu size={20} />
          </button>

          <div className="hidden lg:flex gap-8">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-[11px] uppercase tracking-widest"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* Center */}
        <div className="text-center">
          <motion.h1 className="text-2xl font-serif tracking-widest">
            NexBuy
          </motion.h1>
        </div>

        {/* Right */}
        <div className="flex-1 flex justify-end items-center gap-5">
          <Heart size={18} />
          <User size={18} />

          <button className="relative" onClick={()=>navigate('/cart')}>
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            className="fixed inset-0 bg-black/20"
            onClick={() => setMobileMenu(false)}
          />
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
