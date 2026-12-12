"use client";
import { AnimatePresence, motion } from "motion/react";
import { Check, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { usePrefs } from "@/components/providers/prefs";
import { site } from "@/lib/site";
import { GithubIcon, LinkedinIcon, XIcon } from "./BrandIcons";

const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", hour: "2-digit", minute: "2-digit" });
const iconCls = "relative grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-fg/5 hover:text-fg";

function Tip({ show, children }: { show: boolean; children: React.ReactNode }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.span role="status" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}
          className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 rounded-md border border-line bg-surface px-2 py-1 text-xs whitespace-nowrap text-fg">
          {children}
        </motion.span>
      )}
    </AnimatePresence>
  );
}

export function BottomBar() {
  const { blip } = usePrefs();
  const [time, setTime] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [hover, setHover] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(fmt.format(new Date()));
    tick(); const id = setInterval(tick, 10_000); return () => clearInterval(id);
  }, []);

  const copy = async () => {
    try { await navigator.clipboard.writeText(site.email); setCopied(true); blip(990); setTimeout(() => setCopied(false), 1600); }
    catch { location.href = `mailto:${site.email}`; }
  };

  const socials = [
    { href: site.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: site.github, label: "GitHub", Icon: GithubIcon },
    { href: site.x, label: "X", Icon: XIcon },
  ];

  return (
    <footer className="relative z-10 px-5 pb-[max(env(safe-area-inset-bottom),12px)] sm:px-8">
      <div aria-hidden className="h-px w-full bg-gradient-to-r from-transparent via-line to-transparent" />
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4 py-3 text-sm">
        <ul className="flex items-center gap-0.5" aria-label="Social links">
          {socials.map(({ href, label, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noreferrer" aria-label={label} className={iconCls}
                onPointerEnter={() => setHover(label)} onPointerLeave={() => setHover(null)} onFocus={() => setHover(label)} onBlur={() => setHover(null)}>
                <Icon className="size-[17px]" /><Tip show={hover === label}>{label}</Tip>
              </a>
            </li>
          ))}
          <li>
            <button type="button" onClick={copy} aria-label={`Copy email ${site.email}`} className={iconCls}
              onPointerEnter={() => setHover("mail")} onPointerLeave={() => setHover(null)}>
              {copied ? <Check className="size-[18px] text-ok" /> : <Mail className="size-[18px]" />}
              <Tip show={copied || hover === "mail"}>{copied ? "Email copied" : "Copy email"}</Tip>
            </button>
          </li>
        </ul>

        <p className="hidden min-w-0 items-center justify-center gap-2 truncate text-muted lg:flex">
          <span className="rounded-full border border-line px-2 py-0.5 text-[11px] font-medium tracking-wider text-accent uppercase">Now</span>
          <span className="truncate">{site.now.label}, <span className="text-fg">{site.now.place}</span></span>
        </p>

        <p className="flex items-center justify-end gap-2.5 text-muted">
          <span className="relative flex size-2"><span className="absolute inset-0 animate-ping rounded-full bg-ok/60" /><span className="relative size-2 rounded-full bg-ok" /></span>
          <span className="hidden sm:inline">Open to collaborate</span>
          <span className="hidden text-line sm:inline">/</span>
          <span className="tabular-nums">Dhaka <span className="text-fg">{time ?? "--:--"}</span> <span className="hidden md:inline">GMT+6</span></span>
        </p>
      </div>
    </footer>
  );
}
