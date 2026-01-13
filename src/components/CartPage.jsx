import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Minus, Plus, ArrowLeft, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Gulshan-e-Noor (Yellow Flowers)",
      price: 3850,
      size: "M",
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&q=80",
    },
    {
      id: 2,
      name: "Vintage Radiance Set",
      price: 2750,
      size: "S",
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80",
    },
  ]);

  const updateQuantity = (id, delta) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-white pt-32 pb-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="flex justify-between items-end border-b border-gray-100 pb-10 mb-14">
          <div>
            <h1 className="text-4xl font-serif italic">Your Bag</h1>
            <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400 mt-3">
              {cartItems.length} items selected
            </p>
          </div>

          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-gray-500 hover:text-black transition"
          >
            <ArrowLeft size={14} /> Continue Shopping
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          {/* CART ITEMS */}
          <div className="lg:col-span-8">
            <AnimatePresence>
              {cartItems.length > 0 ? (
                cartItems.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex gap-8 py-10 border-b border-gray-100"
                  >
                    {/* IMAGE */}
                    <div className="w-28 aspect-[3/4] bg-gray-50 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      />
                    </div>

                    {/* DETAILS */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <h3 className="text-sm uppercase tracking-wide">
                            {item.name}
                          </h3>
                          <p className="text-[10px] uppercase tracking-widest text-gray-400">
                            Size: {item.size}
                          </p>
                        </div>

                        <p className="text-sm font-serif">
                          ₹{item.price.toLocaleString()}
                        </p>
                      </div>

                      <div className="flex justify-between items-center pt-6">
                        {/* QUANTITY */}
                        <div className="flex items-center border border-gray-200">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-2 hover:bg-gray-50 transition"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="px-5 text-xs">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-2 hover:bg-gray-50 transition"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        {/* REMOVE */}
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-gray-300 hover:text-black transition"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="py-24 text-center text-gray-400 italic">
                  Your bag is currently empty.
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* ORDER SUMMARY */}
          <div className="lg:col-span-4">
            <div className="bg-[#fafafa] p-10 space-y-8 sticky top-40">
              <h2 className="text-[11px] uppercase tracking-[0.35em] border-b border-gray-200 pb-4">
                Order Summary
              </h2>

              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Shipping</span>
                  <span className="text-[10px] uppercase tracking-widest text-green-600">
                    Complimentary
                  </span>
                </div>

                <div className="pt-4 border-t border-gray-200 flex justify-between items-center">
                  <span className="text-[11px] uppercase tracking-widest">
                    Total
                  </span>
                  <span className="text-xl font-serif">
                    ₹{subtotal.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="w-full bg-black text-white py-4 text-[10px] uppercase tracking-[0.25em] hover:bg-gray-800 transition"
              >
                Proceed to Checkout
              </button>

              <div className="flex items-center justify-center gap-2 text-[9px] uppercase tracking-widest text-gray-400">
                <ShieldCheck size={14} /> Secure Checkout
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
