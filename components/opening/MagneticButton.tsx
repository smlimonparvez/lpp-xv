"use client";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

export function MagneticButton({ onPress, children }: { onPress: (origin: { x: number; y: number }) => void; children: React.ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });

  const move = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.35);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.45);
  };
  const reset = () => { x.set(0); y.set(0); };
  const press = () => { const r = ref.current!.getBoundingClientRect(); onPress({ x: r.left + r.width / 2, y: r.top + r.height / 2 }); };

  return (
    <motion.button ref={ref} type="button" onPointerMove={move} onPointerLeave={reset} onClick={press} style={{ x, y }}
      whileTap={{ scale: 0.96 }}
      className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-fg/25 px-7 py-3.5 text-[15px] font-medium">
      <span className="absolute inset-0 translate-y-full rounded-full bg-fg transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover:translate-y-0" />
      <span className="relative transition-colors duration-500 group-hover:text-bg">{children}</span>
      <ArrowRight className="relative size-4 transition-all duration-500 group-hover:translate-x-1 group-hover:text-bg" aria-hidden />
    </motion.button>
  );
}
