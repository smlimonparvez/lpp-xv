"use client";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

/** Magnetic CTA: orbiting light border, label roll, accent fill that floods from the arrow. */
export function MagneticButton({ onPress, children, hoverLabel = "Let’s go" }: { onPress: (origin: { x: number; y: number }) => void; children: React.ReactNode; hoverLabel?: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });

  const move = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.3);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.4);
  };
  const reset = () => { x.set(0); y.set(0); };
  const press = () => { const r = ref.current!.getBoundingClientRect(); onPress({ x: r.left + r.width / 2, y: r.top + r.height / 2 }); };

  return (
    <motion.div style={{ x, y }} className="relative inline-block">
      <span aria-hidden className="absolute -inset-4 rounded-full bg-accent/25 blur-2xl" style={{ animation: "breathe 3.5s ease-in-out infinite" }} />
      <motion.button ref={ref} type="button" onPointerMove={move} onPointerLeave={reset} onClick={press} whileTap={{ scale: 0.95 }}
        className="group relative block overflow-hidden rounded-full p-px">
        <span aria-hidden className="cta-ring absolute -inset-[60%]" />
        <span className="relative flex items-center gap-5 overflow-hidden rounded-full bg-bg py-2 pr-2 pl-7 text-[15px] font-medium">
          {/* fill that floods from the arrow */}
          <span aria-hidden className="absolute top-1/2 right-2 size-10 -translate-y-1/2 scale-100 rounded-full bg-accent transition-transform duration-700 ease-[cubic-bezier(.76,0,.24,1)] group-hover:scale-[14]" />
          <span className="relative h-6 overflow-hidden transition-colors duration-500 group-hover:text-on-accent">
            <span className="block transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover:-translate-y-1/2">
              <span className="block h-6 leading-6">{children}</span>
              <span className="block h-6 leading-6">{hoverLabel}</span>
            </span>
          </span>
          <span className="relative grid size-10 place-items-center overflow-hidden rounded-full bg-fg text-bg transition-colors duration-500 group-hover:bg-on-accent group-hover:text-accent">
            <ArrowRight className="absolute size-4 transition-transform duration-500 group-hover:translate-x-8" aria-hidden />
            <ArrowRight className="absolute size-4 -translate-x-8 transition-transform duration-500 group-hover:translate-x-0" aria-hidden />
          </span>
        </span>
      </motion.button>
    </motion.div>
  );
}
