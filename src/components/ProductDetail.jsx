import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronRight,
  Ruler,
  Truck,
  RefreshCcw,
  ShieldCheck,
} from "lucide-react";
import YouMayLike from "./YouMayLike";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";

const ProductDetail = ({ product }) => {
  const [selectedSize, setSelectedSize] = useState("M");
  const [mainImage, setMainImage] = useState(product.images[0]);
  const { addToCart } = useCart();

  return (
    <div className="min-h-screen pt-28 px-6 md:px-14 lg:px-28">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-gray-400 mb-12">
        <span>Home</span>
        <ChevronRight size={10} />
        <span className="text-gray-700">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-12 gap-20">
        {/* IMAGES */}
        <div className="lg:col-span-6 flex gap-6">
          {/* Thumbnails */}
          <div className="flex flex-col gap-4">
            {product.images.map((img) => (
              <button
                key={img}
                onClick={() => setMainImage(img)}
                className={`border transition ${
                  mainImage === img
                    ? "border-black"
                    : "border-gray-200 hover:border-gray-400"
                }`}
              >
                <img
                  src={img}
                  alt=""
                  className="w-20 h-28 object-cover"
                />
              </button>
            ))}
          </div>

          {/* Main Image */}
          <motion.img
            key={mainImage}
            src={mainImage}
            alt={product.name}
            initial={{ opacity: 0.8 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-[460px] aspect-[3/4] object-cover"
          />
        </div>

        {/* DETAILS */}
        <div className="lg:col-span-6 space-y-10">
          <div className="space-y-3">
            <h1 className="text-4xl font-serif leading-tight">
              {product.name}
            </h1>
            <p className="text-xl text-gray-600 tracking-wide">
              {product.price}
            </p>
          </div>

          {/* SIZE */}
          <div className="space-y-3">
            <div className="flex justify-between items-center text-[11px] uppercase tracking-widest">
              <span>Select Size</span>
              <span className="flex items-center gap-2 text-gray-500 cursor-pointer hover:text-black">
                <Ruler size={14} /> Size Guide
              </span>
            </div>

            <div className="flex gap-4">
              {["XS", "S", "M", "L", "XL"].map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 text-xs tracking-widest transition ${
                    selectedSize === size
                      ? "bg-black text-white"
                      : "border border-gray-300 hover:border-black"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="space-y-4">
            <button
              onClick={addToCart}
              className="w-full py-4 border border-black uppercase text-[11px] tracking-widest hover:bg-black hover:text-white transition"
            >
              Add to Cart
            </button>

            <button className="w-full py-4 bg-black text-white uppercase text-[11px] tracking-widest hover:bg-gray-900 transition">
              Buy Now
            </button>
          </div>

          {/* TRUST */}
          <div className="grid grid-cols-3 gap-6 pt-6 border-t text-center text-[11px] tracking-wide text-gray-500">
            <div className="flex flex-col items-center gap-2">
              <Truck size={18} />
              <span>15–20 Days</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <RefreshCcw size={18} />
              <span>No Returns</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <ShieldCheck size={18} />
              <span>Secure Checkout</span>
            </div>
          </div>
        </div>
      </div>

      {/* RELATED */}
      <div className="mt-28">
        <YouMayLike products={products} currentId={product.id} />
      </div>
    </div>
  );
};

export default ProductDetail;
