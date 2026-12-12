"use client";
import { Check, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { usePrefs } from "@/components/providers/prefs";
import { site } from "@/lib/site";
import { GithubIcon, LinkedinIcon, XIcon } from "./BrandIcons";

const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", hour: "2-digit", minute: "2-digit" });
const pill = "group relative inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-sm text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:bg-accent/10 hover:text-fg focus-visible:-translate-y-0.5 focus-visible:text-fg";

export function BottomBar({ extra }: { extra?: React.ReactNode }) {
  const { blip } = usePrefs();
  const [time, setTime] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const tick = () => setTime(fmt.format(new Date()));
    tick(); const id = setInterval(tick, 10_000); return () => clearInterval(id);
  }, []);

  const copy = async () => {
    try { await navigator.clipboard.writeText(site.email); setCopied(true); blip(990); setTimeout(() => setCopied(false), 1800); }
    catch { location.href = `mailto:${site.email}`; }
  };

  const socials = [
    { href: site.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: site.github, label: "GitHub", Icon: GithubIcon },
    { href: site.x, label: "X", Icon: XIcon },
  ];

  return (
    <footer className="relative z-20 mt-auto px-5 pb-6 sm:px-8 sm:pb-8">
      <div aria-hidden className="mb-8 h-px w-full bg-gradient-to-r from-transparent via-line to-transparent" />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 md:flex-row md:justify-between">
        <ul className="flex flex-wrap items-center justify-center gap-2.5" aria-label="Social links">
          {socials.map(({ href, label, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noreferrer" aria-label={label} className={pill}>
                <Icon className="size-4 transition-transform duration-300 group-hover:scale-110" />
                <span className="hidden sm:inline">{label}</span>
              </a>
            </li>
          ))}
          <li>
            <button type="button" onClick={copy} className={pill} aria-label={`Copy email ${site.email}`}>
              {copied ? <Check className="size-4 text-ok" /> : <Mail className="size-4 transition-transform duration-300 group-hover:scale-110" />}
              <span>{copied ? "Copied" : "Copy email"}</span>
            </button>
          </li>
        </ul>

        {extra}

        <p className="flex items-center gap-3 text-sm text-muted">
          <span className="relative flex size-2"><span className="absolute inset-0 animate-ping rounded-full bg-ok/60" /><span className="relative size-2 rounded-full bg-ok" /></span>
          <span>Open to collaborate</span>
          <span aria-hidden className="h-3 w-px bg-line" />
          <span className="tabular-nums">Dhaka <span className="text-fg">{time ?? "--:--"}</span></span>
        </p>
      </div>
      <p className="mt-8 text-center text-xs text-muted/70">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}
