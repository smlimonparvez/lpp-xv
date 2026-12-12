"use client";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useState } from "react";

export function Preloader({ onDone }: { onDone: () => void }) {
  const count = useMotionValue(0);
  const shown = useTransform(count, (v) => String(Math.round(v)).padStart(3, "0"));
  const width = useTransform(count, (v) => `${v}%`);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const c = animate(count, 100, { duration: 1.8, ease: [0.65, 0, 0.35, 1], onComplete: () => setLeaving(true) });
    return () => c.stop();
  }, [count]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col justify-end bg-bg p-6 sm:p-10"
      initial={{ y: 0 }}
      animate={leaving ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => leaving && onDone()}
      aria-label="Loading"
      role="status"
    >
      <div className="flex items-end justify-between gap-6">
        <p className="max-w-[16ch] font-display text-xl text-muted sm:text-2xl">S M Limon Parvez</p>
        <motion.span className="font-display text-[22vw] leading-[0.8] font-semibold tracking-tight tabular-nums sm:text-[14vw]">{shown}</motion.span>
      </div>
      <div className="mt-6 h-px w-full bg-line"><motion.div className="h-px bg-accent" style={{ width }} /></div>
    </motion.div>
  );
}
