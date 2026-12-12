"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Moon, Sun, Volume2, VolumeX, X } from "lucide-react";
import { useEffect, useState } from "react";
import { usePrefs } from "@/components/providers/prefs";
import { site } from "@/lib/site";

const iconBtn = "grid size-10 place-items-center rounded-full border border-line text-muted transition-colors hover:text-fg hover:border-fg/30";

export function TopBar() {
  const { theme, toggleTheme, sound, toggleSound, blip } = usePrefs();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, []);

  return (
    <>
      <header className="relative z-40 flex items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" aria-label="Home" className="font-display text-xl font-bold tracking-tight">{site.initials}<span className="text-accent">.</span></Link>
        <div className="flex items-center gap-2">
          <button type="button" className={iconBtn} onClick={() => { toggleTheme(); blip(520); }} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <button type="button" className={iconBtn} onClick={() => { toggleSound(); }} aria-pressed={sound} aria-label={sound ? "Turn sound off" : "Turn sound on"}>
            {sound ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
          </button>
          <button type="button" className={iconBtn} onClick={() => { setOpen(true); blip(740); }} aria-label="Open menu" aria-expanded={open}>
            <Menu className="size-4" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav aria-label="Main" className="fixed inset-0 z-50 flex flex-col bg-bg/95 px-5 py-5 backdrop-blur-xl sm:px-8"
            initial={{ clipPath: "circle(0% at 100% 0%)" }} animate={{ clipPath: "circle(150% at 100% 0%)" }} exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}>
            <div className="flex justify-end">
              <button type="button" className={iconBtn} onClick={() => setOpen(false)} aria-label="Close menu" autoFocus><X className="size-4" /></button>
            </div>
            <ol className="mx-auto mt-[8vh] w-full max-w-3xl">
              {site.paths.map((p, i) => (
                <motion.li key={p.n} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.07 }} className="border-b border-line">
                  <Link href={p.href} onClick={() => setOpen(false)} className="group flex items-baseline gap-5 py-5">
                    <span className="text-sm text-muted tabular-nums">{p.n}</span>
                    <span className="font-display text-4xl font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-3 sm:text-6xl">{p.title}</span>
                  </Link>
                </motion.li>
              ))}
            </ol>
            <p className="mx-auto mt-auto w-full max-w-3xl text-sm text-muted">Write to me at <a className="text-fg underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a></p>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
