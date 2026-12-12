"use client";
import Image from "next/image";
import { motion, useReducedMotion, useTime, useTransform, type MotionValue } from "motion/react";
import { site } from "@/lib/site";

function Chip({ i, total, time }: { i: number; total: number; time: MotionValue<number> }) {
  const angle = useTransform(time, (t) => (t / 9000) * Math.PI * 2 + (i / total) * Math.PI * 2);
  const x = useTransform(angle, (a) => Math.cos(a) * 1.0);
  const y = useTransform(angle, (a) => Math.sin(a) * 0.82);
  const left = useTransform(x, (v) => `${50 + v * 50}%`);
  const top = useTransform(y, (v) => `${50 + v * 50}%`);
  const scale = useTransform(y, (v) => 0.86 + (v + 1) * 0.1);
  const zIndex = useTransform(y, (v) => (v > 0 ? 20 : 0));
  const opacity = useTransform(y, (v) => (v > -0.2 ? 1 : 0.55));
  return (
    <motion.span style={{ left, top, scale, zIndex, opacity }}
      className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-line bg-surface/80 px-3 py-1 text-xs font-medium whitespace-nowrap backdrop-blur sm:text-sm">
      {site.roles[i]}
    </motion.span>
  );
}

export function Portrait({ ready }: { ready: boolean }) {
  const time = useTime();
  const reduce = useReducedMotion();
  const frozen = useTransform(time, () => 0);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, filter: "blur(12px)" }}
      animate={ready ? { opacity: 1, scale: 1, filter: "blur(0px)" } : {}}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="relative mx-auto aspect-square w-[min(70vw,340px)] sm:w-[360px] lg:w-[400px]">
      <div className="blob absolute inset-[13%] overflow-hidden bg-surface shadow-[0_0_80px_-20px_var(--accent)]">
        <Image src="/limon.webp" alt="Portrait of S M Limon Parvez" fill priority sizes="360px" className="object-cover object-[50%_25%] scale-110" />
      </div>
      <div aria-hidden className="absolute inset-[4%] rounded-full border border-dashed border-line" />
      <p className="sr-only">Roles: {site.roles.join(", ")}</p>
      <div aria-hidden>
        {site.roles.map((_, i) => <Chip key={i} i={i} total={site.roles.length} time={reduce ? frozen : time} />)}
      </div>
    </motion.div>
  );
}
