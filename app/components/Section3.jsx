import { motion } from "framer-motion";

const ingredients = [
  { name: "Orange Extract", desc: "Cold-pressed from sun-ripened citrus" },
  { name: "Citrus Zest", desc: "A sharp top note of natural lemon peel" },
  { name: "Sparkling Water", desc: "Triple-filtered for pure effervescence" },
];

export default function Section3() {
  return (
    <section
      id="ingredients"
      className="h-screen flex items-center justify-end px-[8vw] relative overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/fanta-bg.jpg"
          alt="Citrus splash background"
          className="w-full h-full object-cover"
        />

        {/* 🔥 Gradient overlay for readability */}
        <div className="absolute inset-0 bg-linear-to-l from-black/70 via-black/40 to-transparent" />
      </div>

      {/* Vertical rule — left edge */}
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true }}
        style={{ transformOrigin: "top" }}
        className="absolute left-[8vw] top-[15%] bottom-[15%] w-px bg-linear-to-b from-transparent via-white/10 to-transparent"
      />

      {/* Horizontal accent line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true }}
        style={{ transformOrigin: "right" }}
        className="absolute bottom-[20%] left-0 right-0 h-px bg-linear-to-l from-white/10 via-white/5 to-transparent"
      />

      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true }}
        className="max-w-lg relative z-10 text-right"
      >
        <p
          className="text-xs uppercase tracking-[0.4em] text-white/50 mb-6 font-black"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          02 — What's Inside
        </p>

        <h2
          className="text-[clamp(3rem,6vw,5.5rem)] font-bold leading-[1.05] text-white mb-8"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Real Fruit.
          <br />
          <em className="text-white font-black not-italic drop-shadow-sm">
            Real Bold.
          </em>
        </h2>

        <div className="w-16 h-1 bg-white/40 mb-10 ml-auto" />

        {/* Ingredient list */}
        <div className="flex flex-col gap-6">
          {ingredients.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}
              viewport={{ once: true }}
              className="flex items-start gap-5 group"
            >
              {/* Index number - Bolder and higher opacity */}
              <span
                className="text-sm text-orange-500 font-black mt-1 w-6 shrink-0"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                0{i + 1}
              </span>

              <div className="border-t-2 border-white/20 pt-4 flex-1">
                <p
                  className="text-white text-base tracking-wide mb-1 font-black"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  {item.name}
                </p>
                <p
                  className="text-white/70 text-sm leading-relaxed font-bold"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tags - Bolder text and borders */}
        <div className="flex gap-3 mt-10 flex-wrap justify-end">
          {["Natural Flavour", "Citrus Zest", "Refreshing"].map((tag, i) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
              viewport={{ once: true }}
              className="border-2 border-white/30 text-white font-black text-xs px-6 py-2.5 rounded-full tracking-widest uppercase"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
