import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { products } from "../data/products";

const ProductSection = () => {
  const navigate = useNavigate();

  return (
    <section className="px-6 md:px-16 py-20">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-16">
        {products.map((product) => (
          <motion.div
            key={product.id}
            whileHover={{ y: -10 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            onClick={() => navigate(`/product/${product.id}`)}
            className="group cursor-pointer"
          >
            {/* IMAGE */}
            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-6">
              {/* Main Image */}
              <img
                src={product.images[0]}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 group-hover:opacity-0"
              />

              {/* Hover Image */}
              {product.images[1] && (
                <img
                  src={product.images[1]}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                />
              )}

              {/* Soft Overlay */}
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

export default ProductSection;
