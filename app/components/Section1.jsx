import { motion } from "framer-motion";

const words = ["FRESH", "JUICY", "FUN!"];

export default function CitrusBurstFanta() {
  return (
    <section
      id="home"
      className="h-screen w-full bg-[#FFB820] relative overflow-hidden flex flex-col items-center justify-center font-sans"
    >
      {/* 1. SUN-SOAKED BACKGROUND GRADIENT */}
      <div className="absolute inset-0 bg-linear-to-br from-[#FFD700] via-[#FF8C00] to-[#FF4500] opacity-90" />

      {/* 3. MAIN CITRUS CONTENT */}
      <div className="relative z-10 text-center px-6">
        {/* Bubbly Tagline */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="inline-block px-4 py-1 bg-[#32CD32] text-white font-black rounded-full text-xs uppercase tracking-[0.2em] mb-4 shadow-lg shadow-green-900/20"
        >
          100% Refreshing
        </motion.div>

        {/* Bubbly, Irregular Typography */}
        <h1 className="flex flex-col items-center">
          {words.map((word, i) => (
            <motion.span
              key={word}
              initial={{ scale: 0, rotate: -15 }}
              animate={{ scale: 1, rotate: i % 2 === 0 ? 3 : -3 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
                delay: 0.2 + i * 0.1,
              }}
              className="block text-[clamp(4rem,15vw,9rem)] font-black text-white leading-[0.8] drop-shadow-[0_12px_0_#FF4500] italic tracking-tighter"
              style={{
                fontFamily: "'Comic Sans MS', 'Chalkboard SE', cursive",
              }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Sun-Kissed Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-10 text-[#FF4500] font-black text-2xl drop-shadow-[0_2px_0_rgba(255,255,255,0.8)]"
        >
          Squeeze the Day! 🍊
        </motion.p>

        {/* Bouncy CTA */}
        <motion.button
          whileHover={{ scale: 1.1, rotate: -2 }}
          whileTap={{ scale: 0.9 }}
          className="mt-12 px-12 py-5 bg-white text-[#FF8C00] font-black rounded-4xl text-xl uppercase tracking-widest shadow-[0_10px_0_#FFD700] hover:shadow-[0_5px_0_#FFD700] hover:translate-y-1.25 transition-all"
        >
          Taste the Sun
        </motion.button>
      </div>

      {/* Floating Fresh Lime Leaf */}
      <motion.div
        animate={{
          x: [0, 20, 0],
          y: [0, -10, 0],
          rotate: [0, 45, 0],
        }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute bottom-[15%] right-[10%] w-24 h-24 bg-[#32CD32] rounded-tr-[80%] rounded-bl-[80%] shadow-2xl opacity-60 blur-[1px]"
      />

      {/* Corner Citrus Splash */}
      <div className="absolute -bottom-12.5 -left-12.5 w-64 h-64 bg-[#FF4500] rounded-full opacity-10 blur-3xl" />
    </section>
  );
}
