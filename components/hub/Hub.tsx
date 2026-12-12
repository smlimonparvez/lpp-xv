"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Code, GraduationCap, HeartHandshake, Rocket, Route } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BottomBar } from "@/components/opening/BottomBar";
import { Cursor } from "@/components/opening/Cursor";
import { DotField } from "@/components/opening/DotField";
import { TopBar } from "@/components/opening/TopBar";
import { usePrefs } from "@/components/providers/prefs";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

const icons = { code: Code, school: GraduationCap, rocket: Rocket, heart: HeartHandshake };
type Journey = (typeof site.journeys)[number];

function Preview({ j }: { j: Journey }) {
  return (
    <div className="relative min-h-24 flex-1 overflow-hidden rounded-xl border border-line bg-bg/60">
      <div aria-hidden className="absolute -top-10 -right-10 size-48 rounded-full bg-accent/20 blur-3xl" />
      {j.slug === "developer" ? (
        <pre className="relative p-4 font-mono text-xs leading-6 text-muted"><code>
          <span className="text-accent">const</span> me = {"{"}{"\n"}  role: <span className="text-fg">&quot;full-stack&quot;</span>,{"\n"}  stack: [<span className="text-fg">&quot;Next.js&quot;</span>, <span className="text-fg">&quot;Node&quot;</span>],{"\n"}  shipping: <span className="text-accent">true</span><span className="animate-[caret_1s_steps(1)_infinite]">▍</span>{"\n"}{"}"}
        </code></pre>
      ) : (
        <p className="relative p-4 text-xs text-muted">Preview loop or screenshots go here.</p>
      )}
      <ul className="absolute right-3 bottom-3 left-3 flex flex-wrap gap-1.5">
        {j.tags.map((t) => <li key={t} className="rounded-full border border-line bg-surface/80 px-2.5 py-1 text-[11px] text-muted backdrop-blur">{t}</li>)}
      </ul>
    </div>
  );
}

export function Hub() {
  const router = useRouter();
  const { blip } = usePrefs();
  const [active, setActive] = useState(0);
  const [reveal, setReveal] = useState(false);
  const [leave, setLeave] = useState<{ rect: DOMRect; slug: string } | null>(null);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    try { if (sessionStorage.getItem("from-opening") === "1") { sessionStorage.removeItem("from-opening"); setReveal(true); } } catch {}
    site.journeys.forEach((j) => router.prefetch(`/journey/${j.slug}`));
  }, [router]);

  const select = (i: number) => { if (i !== active) { setActive(i); blip(440 + i * 90); } };
  const enter = (i: number, tour = false) => {
    const el = refs.current[i]; if (!el) return;
    blip(880);
    setLeave({ rect: el.getBoundingClientRect(), slug: site.journeys[i].slug + (tour ? "?tour=1" : "") });
  };

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const n = Number(e.key);
      if (n >= 1 && n <= 4) select(n - 1);
    };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  });

  return (
    <main className="relative flex min-h-dvh flex-col overflow-x-clip">
      <DotField /><Cursor /><TopBar />

      <section className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-5 py-6 sm:px-8 sm:py-10">
        <div className="flex items-center gap-5">
          <div className="blob relative size-16 shrink-0 overflow-hidden bg-surface sm:size-20">
            <Image src="/limon.webp" alt="S M Limon Parvez" fill sizes="80px" className="object-cover object-[50%_25%] scale-110" />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-2xl font-semibold tracking-tight sm:text-4xl">Choose a path into my world</h1>
            <p className="mt-1 text-sm text-muted">Four sides of the same person. Hover, tap or press <kbd className="rounded border border-line px-1.5 text-xs text-fg">1</kbd>–<kbd className="rounded border border-line px-1.5 text-xs text-fg">4</kbd>.</p>
          </div>
        </div>

        <div className="flex h-[640px] flex-col gap-3 md:h-[min(62vh,560px)] md:min-h-[440px] md:flex-row">
          {site.journeys.map((j, i) => {
            const Icon = icons[j.icon as keyof typeof icons];
            const on = active === i;
            return (
              <motion.article key={j.slug} ref={(el) => { refs.current[i] = el; }}
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                onPointerEnter={(e) => e.pointerType === "mouse" && select(i)}
                className={cn("relative min-h-0 min-w-0 basis-0 overflow-hidden rounded-2xl border bg-surface transition-[flex-grow,border-color] duration-700 ease-[cubic-bezier(.76,0,.24,1)]", on ? "grow-[5] border-accent/50 md:grow-[3.2]" : "grow-[0.55] border-line md:grow-[1]")}>
                <button type="button" onClick={() => (on ? enter(i) : select(i))} onFocus={() => select(i)} aria-expanded={on}
                  aria-label={`${j.n} ${j.title}${on ? ", open journey" : ""}`} className="absolute inset-0 z-10 rounded-2xl" />
                <div className="relative flex h-full flex-col p-4 sm:p-5">
                  <div className="flex items-center justify-between text-sm text-muted">
                    <span className="tabular-nums">{j.n}</span><Icon className={cn("size-5 transition-colors", on && "text-accent")} />
                  </div>
                  {!on && (
                    <p className="mt-3 font-display text-lg font-semibold md:mt-auto md:text-2xl md:[writing-mode:vertical-rl] md:rotate-180">{j.title}</p>
                  )}
                  {on && (
                    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.5 }} className="mt-3 flex min-h-0 flex-1 flex-col gap-3">
                      <Preview j={j} />
                      <div>
                        <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{j.title}</h2>
                        <p className="mt-1 text-sm text-muted">{j.line}</p>
                      </div>
                      <dl className="grid grid-cols-3 gap-2">
                        {j.stats.map(([v, l]) => (
                          <div key={l} className="rounded-lg border border-line px-3 py-2"><dd className="font-display text-lg font-semibold">{v}</dd><dt className="text-[11px] text-muted">{l}</dt></div>
                        ))}
                      </dl>
                      <span className="relative z-0 inline-flex w-fit items-center gap-2 rounded-full bg-fg px-5 py-2 text-sm font-medium text-bg">Enter <ArrowRight className="size-4" /></span>
                    </motion.div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="flex flex-col items-center justify-center gap-3 text-sm sm:flex-row sm:gap-4">
          <span className="text-muted">Not sure where to begin?</span>
          <button type="button" onClick={() => enter(0, true)} className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:bg-accent/10">
            <Route className="size-4 text-accent" /> Take the full tour 1 → 4
          </button>
        </div>
      </section>

      <BottomBar extra={
        <Link href="/" className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /> Back to start
        </Link>} />

      {reveal && (
        <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-[70] bg-accent" initial={{ clipPath: "circle(150vmax at 50% 70%)" }} animate={{ clipPath: "circle(0px at 50% 70%)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }} onAnimationComplete={() => setReveal(false)} />
      )}
      {leave && (
        <motion.div aria-hidden className="fixed z-[70] bg-surface border border-accent/50"
          initial={{ top: leave.rect.top, left: leave.rect.left, width: leave.rect.width, height: leave.rect.height, borderRadius: 16 }}
          animate={{ top: 0, left: 0, width: "100vw", height: "100dvh", borderRadius: 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }} onAnimationComplete={() => router.push(`/journey/${leave.slug}`)} />
      )}
    </main>
  );
}
