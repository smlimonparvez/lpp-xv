"use client";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { usePrefs } from "@/components/providers/prefs";
import { BottomBar } from "./BottomBar";
import { Cursor } from "./Cursor";
import { DotField } from "./DotField";
import { MagneticButton } from "./MagneticButton";
import { Portrait } from "./Portrait";
import { Preloader } from "./Preloader";
import { TopBar } from "./TopBar";

const ease = [0.22, 1, 0.36, 1] as const;
const lines = ["I build the web.", "I study the people in it."];

export function Opening() {
  const router = useRouter();
  const { blip } = usePrefs();
  const [loading, setLoading] = useState<boolean | null>(null);
  const [origin, setOrigin] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    router.prefetch("/hub");
    let seen = false;
    try { seen = sessionStorage.getItem("preloaded") === "1"; } catch {}
    setLoading(!seen);
  }, [router]);

  const finishLoad = () => { try { sessionStorage.setItem("preloaded", "1"); } catch {} setLoading(false); };
  const ready = loading === false;

  const explore = (o: { x: number; y: number }) => { blip(880); try { sessionStorage.setItem("from-opening", "1"); } catch {} setOrigin(o); };

  return (
    <main className="relative flex min-h-dvh flex-col overflow-x-clip">
      <DotField />
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 size-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />
      <Cursor />
      <TopBar />

      <section className="relative z-10 flex flex-1 flex-col items-center justify-center gap-8 px-5 py-10 text-center sm:gap-10 sm:py-14">
        <h1 className="font-display text-[clamp(2.4rem,7.5vw,6.5rem)] leading-[0.95] font-semibold tracking-[-0.035em]">
          {lines.map((l, i) => (
            <span key={l} className="block overflow-hidden pb-[0.08em]">
              <motion.span className="block" initial={{ y: "110%" }} animate={ready ? { y: 0 } : {}} transition={{ duration: 1, ease, delay: 0.1 + i * 0.12 }}>
                {i === 1 ? <span className="text-muted">{l}</span> : l}
              </motion.span>
            </span>
          ))}
        </h1>

        <Portrait ready={ready} />

        <motion.p className="max-w-[52ch] text-[15px] text-muted text-pretty sm:text-lg"
          initial={{ opacity: 0, y: 12 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, ease, delay: 0.6 }}>
          I’m S M Limon Parvez, a full-stack developer from Dhaka and a folklorist by training, now starting an M.A. in Social and Cultural Anthropology at the University of Cologne.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, ease, delay: 0.75 }}>
          <MagneticButton onPress={explore}>Explore my world</MagneticButton>
        </motion.div>
      </section>

      <motion.div className="mt-auto" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 0.9 }}>
        <BottomBar />
      </motion.div>

      <AnimatePresence>{loading && <Preloader onDone={finishLoad} />}</AnimatePresence>

      {origin && (
        <motion.div aria-hidden className="fixed inset-0 z-[70] bg-accent"
          initial={{ clipPath: `circle(0px at ${origin.x}px ${origin.y}px)` }}
          animate={{ clipPath: `circle(150vmax at ${origin.x}px ${origin.y}px)` }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          onAnimationComplete={() => router.push("/hub")} />
      )}
    </main>
  );
}
