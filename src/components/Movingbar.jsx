import { motion } from 'framer-motion';

const MovingBar = () => {
  const tickerText = "Complimentary Shipping on all Domestic Orders • New Collection: Zewar Now Live • Handcrafted Elegance • ";

  return (
    <div className="bg-black text-white overflow-hidden whitespace-nowrap py-2 border-b border-white/10">
      <motion.div
        className="flex"
        animate={{ x: [0, -1000] }} // Adjust -1000 based on text length
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {/* Duplicate the text multiple times to ensure no gaps in the loop */}
        {[...Array(4)].map((_, i) => (
          <span key={i} className="text-[10px] uppercase tracking-[0.3em] font-light px-8">
            {tickerText}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default MovingBar;