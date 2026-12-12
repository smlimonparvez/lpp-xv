"use client";
import { useEffect, useRef } from "react";

/** Dot grid that swells and drifts away from the pointer. */
export function DotField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gap = 26, radius = 160;
    let w = 0, h = 0, raf = 0;
    const mouse = { x: -999, y: -999, tx: -999, ty: -999 };

    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const move = (e: PointerEvent) => { mouse.tx = e.clientX; mouse.ty = e.clientY; };
    const leave = () => { mouse.tx = -999; mouse.ty = -999; };

    const draw = () => {
      mouse.x += (mouse.tx - mouse.x) * 0.12;
      mouse.y += (mouse.ty - mouse.y) * 0.12;
      const styles = getComputedStyle(document.documentElement);
      const dot = styles.getPropertyValue("--dot").trim();
      const accent = styles.getPropertyValue("--accent").trim();
      ctx.clearRect(0, 0, w, h);
      for (let x = gap / 2; x < w; x += gap) {
        for (let y = gap / 2; y < h; y += gap) {
          const dx = x - mouse.x, dy = y - mouse.y;
          const d = Math.hypot(dx, dy);
          const k = Math.max(0, 1 - d / radius);
          const push = k * 10;
          ctx.beginPath();
          ctx.fillStyle = k > 0.05 ? accent : dot;
          ctx.globalAlpha = k > 0.05 ? 0.25 + k * 0.75 : 1;
          ctx.arc(x + (dx / (d || 1)) * push, y + (dy / (d || 1)) * push, 1 + k * 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize(); draw();
    addEventListener("resize", resize);
    addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); removeEventListener("pointermove", move); document.removeEventListener("pointerleave", leave); };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]" />;
}
