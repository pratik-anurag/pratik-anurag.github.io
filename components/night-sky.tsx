"use client";

import { useEffect, useRef } from "react";
import catalog from "@/lib/sky-catalog.json";
import { useTheme } from "@/components/theme-provider";
import { drawCity } from "@/lib/city-scene";
import { drawSunset } from "@/lib/sunset-scene";

// Equatorial catalog coordinates; a composed winter-sky view, not a live local sky.
export function NightSky() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme, effects } = useTheme();
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, last = 0, visible = true;
    const draw = (time: number) => {
      if (!motion.matches && effects && visible && !document.hidden) frame = requestAnimationFrame(draw);
      if (time - last < 40 && time !== 0) return;
      last = time;
      const bounds = canvas.parentElement!.getBoundingClientRect();
      const w = Math.max(1, Math.round(bounds.width)), h = Math.max(1, Math.round(bounds.height));
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const pixelWidth = Math.round(w * dpr), pixelHeight = Math.round(h * dpr);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth; canvas.height = pixelHeight;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (theme === "light") {
        drawSunset(ctx, w, h, time, effects && !motion.matches);
        return;
      }
      const scale = Math.max(w / 2.7, h / 1.8);
      const rad = Math.PI / 180;
      const project = (ra: number, dec: number) => {
        const lon = (ra - 85) * rad, lat = dec * rad, center = 22 * rad;
        const depth = Math.sin(center) * Math.sin(lat) + Math.cos(center) * Math.cos(lat) * Math.cos(lon);
        const k = 2 / (1 + depth);
        return [w * .64 - scale * k * Math.cos(lat) * Math.sin(lon),
          h * .38 - scale * k * (Math.cos(center) * Math.sin(lat) - Math.sin(center) * Math.cos(lat) * Math.cos(lon)), depth];
      };
      if (effects) {
        ctx.strokeStyle = "rgba(159,193,218,.22)"; ctx.lineWidth = .65;
        for (const group of catalog.constellations) for (const line of group.lines) {
          ctx.beginPath();
          let connected = false;
          for (const [ra, dec] of line) {
            const [x,y,z] = project(ra,dec);
            if (z < .2) { connected = false; continue; }
            if (connected) ctx.lineTo(x,y); else ctx.moveTo(x,y);
            connected = true;
          }
          ctx.stroke();
        }
      }
      for (const [ra, dec, mag, bv] of catalog.stars) {
        const [x,y,z] = project(ra,dec);
        if (z < .2 || x < -10 || x > w+10 || y < -10 || y > h+10) continue;
        const size = Math.max(.35, 1.75 - mag * .23);
        const alpha = Math.max(.14, Math.min(1, 1.1 - mag * .16));
        const twinkle = motion.matches || !effects ? 1 : .9 + .1 * Math.sin(time * .0017 + ra * 4) * Math.sin(time * .0007 + dec);
        const color = bv > 1 ? "255,210,163" : bv < .2 ? "185,213,255" : "239,237,223";
        if (mag < 2) {
          const glow = ctx.createRadialGradient(x,y,0,x,y,9-size);
          glow.addColorStop(0, "rgba(" + color + ",.26)"); glow.addColorStop(1,"rgba(" + color + ",0)");
          ctx.fillStyle = glow; ctx.fillRect(x-10,y-10,20,20);
        }
        ctx.fillStyle = "rgba(" + color + "," + alpha * twinkle + ")";
        ctx.beginPath(); ctx.arc(x,y,size,0,Math.PI*2); ctx.fill();
      }
      drawCity(ctx, w, h);
    };
    const restart = () => { cancelAnimationFrame(frame); last=0; draw(0); };
    restart();
    window.addEventListener("resize",restart); motion.addEventListener("change",restart);
    document.addEventListener("visibilitychange", restart);
    const resize = new ResizeObserver(restart);
    resize.observe(canvas.parentElement!);
    const intersection = new IntersectionObserver(entries => { visible = entries[0]?.isIntersecting ?? true; restart(); });
    intersection.observe(canvas);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("resize",restart); motion.removeEventListener("change",restart); document.removeEventListener("visibilitychange", restart); resize.disconnect(); intersection.disconnect(); };
  }, [effects, theme]);
  return <canvas className="night-sky" data-scene={theme} ref={canvasRef} aria-hidden="true" />;
}
