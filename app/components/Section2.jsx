import { motion } from "framer-motion";

export default function Section2() {
  return (
    <section
      id="flavour"
      className="h-screen flex items-center bg-[#0d0603] relative overflow-hidden px-[8vw]"
    >
      {/* Orange glow — top right */}
      <div
        className="absolute -top-40 -right-40 w-150 h-150 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(249,115,22,0.18) 0%, transparent 65%)",
        }}
      />

      {/* Diagonal accent line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true }}
        style={{ transformOrigin: "left" }}
        className="absolute top-[20%] left-0 right-0 h-px bg-linear-to-r from-orange-500/30 via-orange-500/10 to-transparent"
      />

      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true }}
        className="max-w-lg relative z-10"
      >
        <p
          className="text-xs uppercase tracking-[0.4em] text-orange-400/70 mb-6"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          01 — The Flavour
        </p>

        <h2
          className="text-[clamp(3rem,6vw,5.5rem)] font-light leading-[1.05] text-white mb-8"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Bursting
          <br />
          <em className="text-orange-400">with Orange</em>
        </h2>

        <div className="w-12 h-px bg-orange-500/50 mb-8" />

        <p
          className="text-white/40 text-base leading-[1.9]"
          style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}
        >
          Every sip carries the bold, unapologetic taste of sun-ripened oranges.
          No half measures. No compromise. A flavour engineered for those who
          refuse to blend in.
        </p>

        <div className="flex gap-3 mt-10 flex-wrap">
          {["Bold Taste", "Real Fruit", "Zero Compromise"].map((tag, i) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              viewport={{ once: true }}
              className="border border-orange-500/20 text-orange-300/50 text-xs px-5 py-2 rounded-full tracking-widest uppercase"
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
