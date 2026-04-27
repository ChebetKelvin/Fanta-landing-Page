import { motion } from "framer-motion";

export default function Section4() {
  return (
    <section
      id="get-fizzy"
      className="h-screen flex flex-col items-center justify-center bg-[#0a0a0a] relative overflow-hidden"
    >
      {/* Large ambient glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          style={{
            width: "800px",
            height: "800px",
            background:
              "radial-gradient(circle, rgba(249,115,22,0.08) 0%, transparent 65%)",
            borderRadius: "50%",
          }}
        />
      </div>

      {/* Top + bottom border lines */}
      <div className="absolute inset-x-0 top-[12%] h-px bg-white/5" />
      <div className="absolute inset-x-0 bottom-[12%] h-px bg-white/5" />

      {/* Corner labels */}
      <p
        className="absolute top-8 left-8 text-white/15 text-xs tracking-[0.3em] uppercase"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        Fanta® 2025
      </p>
      <p
        className="absolute bottom-8 right-8 text-white/15 text-xs tracking-[0.3em] uppercase"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        330ml · Orange
      </p>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true }}
        className="text-center relative z-10 mt-48"
      >
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.8em" }}
          whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
          transition={{ duration: 1.2, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-xs uppercase text-orange-400/60 mb-8"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Ready?
        </motion.p>

        <h2
          className="text-[clamp(4rem,10vw,9rem)] font-light text-white leading-none mb-14"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Get Your
          <br />
          <em>Can.</em>
        </h2>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="relative group border border-orange-500/40 text-orange-300/70 px-14 py-4 rounded-full text-xs uppercase tracking-[0.35em] overflow-hidden"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          {/* Button hover fill */}
          <span className="absolute inset-0 bg-orange-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
          <span className="relative group-hover:text-white transition-colors duration-300">
            Order Now
          </span>
        </motion.button>

        {/* Sub-text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-white/15 text-xs tracking-widest uppercase mt-8"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Free delivery on orders over $25
        </motion.p>
      </motion.div>

      {/* Bottom scroll line */}
      <div className="absolute bottom-[12%] left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <p
          className="text-white/10 text-xs tracking-[0.3em] uppercase"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          fin
        </p>
        <div className="w-px h-8 bg-linear-to-b from-white/10 to-transparent" />
      </div>
    </section>
  );
}
