"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

type Theme = "dark" | "light";
type Prefs = { theme: Theme; toggleTheme: () => void; sound: boolean; toggleSound: () => void; blip: (f?: number) => void };
const Ctx = createContext<Prefs | null>(null);

export function PrefsProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [sound, setSound] = useState(false);
  const audio = useRef<AudioContext | null>(null);

  useEffect(() => {
    setTheme((document.documentElement.dataset.theme as Theme) || "dark");
    try { setSound(localStorage.getItem("sound") === "on"); } catch {}
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch {}
      return next;
    });
  }, []);

  const blip = useCallback((freq = 660) => {
    if (!sound) return;
    audio.current ??= new AudioContext();
    const ctx = audio.current, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.05, ctx.currentTime + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);
    o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.13);
  }, [sound]);

  const toggleSound = useCallback(() => {
    setSound((s) => { try { localStorage.setItem("sound", s ? "off" : "on"); } catch {} return !s; });
  }, []);

  return <Ctx.Provider value={{ theme, toggleTheme, sound, toggleSound, blip }}>{children}</Ctx.Provider>;
}

export function usePrefs() {
  const v = useContext(Ctx);
  if (!v) throw new Error("usePrefs must be used inside PrefsProvider");
  return v;
}
