import { useScroll, useTransform, motion } from "framer-motion";

export default function FloatingCan() {
  const { scrollYProgress } = useScroll();

  // 🔄 Rotation: 0° → 360° → 720° → back to 720° (pauses on last section)
  const rotate = useTransform(
    scrollYProgress,
    [0, 0.33, 0.66, 1],
    [0, 360, 360, 720],
  );

  // ↔️ Horizontal movement: center → right → left → center
  const x = useTransform(
    scrollYProgress,
    [0, 0.33, 0.66, 1],
    [-400, 280, -280, 400],
  );

  // ↕️ Vertical drift
  const y = useTransform(scrollYProgress, [0, 0.33, 0.66, 1], [0, 40, 40, 0]);

  // 🔍 Scale: full → smaller → smaller → big
  const scale = useTransform(scrollYProgress, [0, 0.33, 0.66, 1], [1, 1, 1, 1]);

  return (
    <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50">
      <motion.img
        src="/fanta-can.png"
        alt="Fanta Can"
        style={{ rotate, x, y, scale }}
        className="h-[55vh] w-auto drop-shadow-2xl"
      />
    </div>
  );
}
