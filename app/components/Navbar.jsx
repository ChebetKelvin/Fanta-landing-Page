import { motion } from "framer-motion";

export default function FantaNavbar() {
  const navLinks = ["Home", "Flavour", "Ingredients", "Get Fizzy"];

  return (
    <motion.nav
      id="fanta-nav"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex items-center justify-between bg-transparent backdrop-blur-[2px]"
    >
      {/* 1. FANTA LOGO AREA */}
      <div className="flex items-center gap-3 group cursor-pointer">
        <motion.div
          whileHover={{ rotate: 10, scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 rounded-full overflow-hidden shadow-lg shadow-orange-600/30 border-2 border-orange-400 bg-white"
        >
          <img
            src="/fanta-logo.png"
            alt="Fanta Logo"
            className="w-full h-full object-contain p-1"
          />
        </motion.div>

        <div className="flex flex-col">
          <span className="text-white font-black text-xl tracking-tight leading-none group-hover:text-orange-300 transition-colors">
            FANTA
          </span>
          <span className="text-white/70 text-[8px] font-bold uppercase tracking-[0.3em] leading-none mt-1">
            Est. 1940
          </span>
        </div>
      </div>

      {/* 2. NAVIGATION LINKS */}
      <ul className="hidden md:flex items-center gap-10">
        {navLinks.map((link, i) => (
          <motion.li key={link} whileHover={{ y: -2 }} className="relative">
            <a
              href={`#${link.toLowerCase().replace(" ", "-")}`}
              className="text-white font-black text-sm uppercase tracking-widest hover:text-[#FFD700] transition-colors"
            >
              {link}
            </a>
            {/* Playful underline on hover */}
            <motion.div
              className="absolute -bottom-1 left-0 w-full h-1 bg-[#32CD32] rounded-full"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            />
          </motion.li>
        ))}
      </ul>

      {/* 3. CALL TO ACTION / SEARCH */}
      <div className="flex items-center gap-6">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="text-white p-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05, rotate: -2 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-[#FF8C00] font-black px-6 py-2.5 rounded-full text-xs uppercase tracking-widest shadow-xl hover:shadow-orange-500/20 transition-all border-2 border-transparent hover:border-white/50"
        >
          Get Fizzy
        </motion.button>
      </div>

      {/* Mobile Menu Toggle (Simplified) */}
      <div className="md:hidden flex items-center">
        <button className="text-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="18" y2="18" />
          </svg>
        </button>
      </div>
    </motion.nav>
  );
}
