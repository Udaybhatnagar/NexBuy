import { motion } from "framer-motion";
import products from "../data/products"; // adjust path if needed

const ProductCard = () => {
  return (
    <section className="px-6 md:px-16 py-20">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-16">
        {products.map((product) => (
          <motion.div
            key={product.id}
            whileHover={{ y: -10 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="group cursor-pointer"
          >
            {/* IMAGE CONTAINER */}
            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-6">

              {/* TAG */}
              <span className="absolute top-4 left-4 z-20 border border-gray-200 bg-white/90 px-3 py-1 text-[9px] uppercase tracking-[0.35em]">
                New
              </span>

              {/* MAIN IMAGE */}
              <img
                src={product.image}
                alt={product.name}
                className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700 group-hover:opacity-0"
              />

              {/* HOVER IMAGE */}
              <img
                src={product.hoverImage}
                alt={product.name}
                className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
              />

              {/* SOFT OVERLAY */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-700" />
            </div>

            {/* TEXT */}
            <div className="space-y-1">
              <h3 className="text-[13px] md:text-sm font-light tracking-wide text-gray-900 leading-snug">
                {product.name}
              </h3>

              <p className="text-[13px] font-medium tracking-wide text-gray-700">
                {product.price}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProductCard;
