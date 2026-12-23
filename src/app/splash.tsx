"use client";

import { useEffect, useRef } from "react";
import { up } from "./ui";

// Same-origin through the image optimizer, so the canvas may read its pixels.
const LOGO = `/_next/image?url=${encodeURIComponent(up("2023/10/Logo.png"))}&w=1080&q=75`;
const NAVY = "#0b0f2c";
const ACCENT = [114, 188, 232];

// Timeline in seconds: the colony grows, forms the logo, then the plate opens onto the page.
const GROW = 1.2;
const FORM = 2.3;
const HOLD = 2.9;
const END = 3.8;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => (n < 0.5 ? 4 * n ** 3 : 1 - (-2 * n + 2) ** 3 / 2);
const mix = (a: number, b: number, n: number) => a + (b - a) * n;

// Runs before first paint. Once per tab session, never with reduced motion, and it always
// clears itself, so a failed script or a slow logo cannot leave the page covered.
const start = `try{if(!sessionStorage.splash&&!matchMedia("(prefers-reduced-motion: reduce)").matches){sessionStorage.splash=1;var c=document.documentElement.classList;c.add("splash");setTimeout(function(){c.remove("splash")},7000)}}catch(e){}`;

type Cell = { x: number; y: number; angle: number; color: number[] };

/** Samples the logo into points, in units of the logo's width, measured from its centre. */
function sample(logo: HTMLImageElement): Cell[] {
  const canvas = document.createElement("canvas");
  canvas.width = 260;
  canvas.height = 156;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(logo, 0, 0, 260, 156);
  const { data } = ctx.getImageData(0, 0, 260, 156);
  const cells: Cell[] = [];
  for (let row = 0; row < 156; row += 2) {
    for (let col = 0; col < 260; col += 2) {
      const at = (row * 260 + col) * 4;
      if (data[at + 3] < 128) continue;
      const x = (col - 130) / 260;
      const y = (row - 78) / 260;
      cells.push({ x, y, angle: Math.atan2(y, x), color: [data[at], data[at + 1], data[at + 2]] });
    }
  }
  return cells.sort((a, b) => a.angle - b.angle);
}

export function Splash() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !root.classList.contains("splash")) return;

    let frame = 0;
    let began = 0;
    let skipped = false;
    const finish = () => root.classList.remove("splash");
    const skip = () => {
      skipped = true;
    };

    const logo = new Image();
    logo.onerror = finish;
    logo.onload = () => {
      const cells = sample(logo);
      // The same golden-angle spiral as <Dish>, paired with logo points by angle so the
      // colony flows into the logo instead of scrambling.
      const spiral = cells
        .map((_, i) => ({ reach: Math.sqrt(i / cells.length), angle: (i * 2.39996) % (2 * Math.PI), size: 1 + (i % 3) * 0.35 }))
        .map((dot) => ({ ...dot, angle: dot.angle > Math.PI ? dot.angle - 2 * Math.PI : dot.angle }))
        .sort((a, b) => a.angle - b.angle);

      const draw = (now: number) => {
        began ||= now;
        let t = (now - began) / 1000;
        if (skipped && t < HOLD) {
          began = now - HOLD * 1000;
          t = HOLD;
        }
        if (t >= END) return finish();

        const ratio = Math.min(devicePixelRatio, 2);
        const w = innerWidth;
        const h = innerHeight;
        if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
          canvas.width = Math.round(w * ratio);
          canvas.height = Math.round(h * ratio);
        }
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        ctx.globalAlpha = 1;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = NAVY;
        ctx.fillRect(0, 0, w, h);

        const cx = w / 2;
        const cy = h / 2;
        const plate = Math.min(w, h) * 0.32;
        const width = Math.min(w * 0.95, 720);
        const open = ease(clamp((t - HOLD) / (END - HOLD)));

        // The plate opens and shows the page behind it.
        if (open > 0) {
          ctx.globalCompositeOperation = "destination-out";
          ctx.beginPath();
          ctx.arc(cx, cy, (open * Math.hypot(w, h)) / 2, 0, 2 * Math.PI);
          ctx.fill();
          ctx.globalCompositeOperation = "source-over";
        }

        // Rim: drawn on while the colony grows, gone once it takes the logo's shape.
        const rim = 1 - clamp((t - GROW) / 0.5);
        if (rim > 0) {
          ctx.globalAlpha = rim * 0.5;
          ctx.strokeStyle = "#eef1fa";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy, plate * (1.1 + (1 - rim) * 0.25), -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * ease(clamp(t / 0.8)));
          ctx.stroke();
        }

        const sharp = clamp((t - FORM + 0.1) / 0.3);
        if (sharp < 1) {
          ctx.globalAlpha = 1 - sharp;
          cells.forEach((cell, i) => {
            const dot = spiral[i];
            const born = clamp((t - dot.reach * (GROW - 0.35)) / 0.35);
            if (!born) return;
            const move = ease(clamp((t - GROW - dot.reach * 0.2) / (FORM - GROW - 0.3)));
            const swirl = dot.angle + t * 0.25 + Math.sin(move * Math.PI) * 0.9;
            const r = dot.reach * plate;
            const size = mix(plate * 0.013 * dot.size * born, width * 0.0045, move);
            ctx.fillStyle = `rgb(${cell.color.map((c, k) => Math.round(mix(i % 7 === 3 ? 238 : ACCENT[k], c, move))).join()})`;
            ctx.beginPath();
            ctx.arc(
              mix(cx + r * Math.cos(swirl), cx + cell.x * width, move),
              mix(cy + r * Math.sin(swirl), cy + cell.y * width, move),
              size,
              0,
              2 * Math.PI,
            );
            ctx.fill();
          });
        }

        // The real logo takes over from the dots, then flies to its place in the header.
        if (sharp > 0) {
          const home = document.querySelector("header a img")!.getBoundingClientRect();
          const size = mix(width, home.width, open);
          const x = mix(cx, home.x + home.width / 2, open);
          const y = mix(cy, home.y + home.height / 2, open);
          ctx.globalAlpha = sharp;
          ctx.drawImage(logo, x - size / 2, y - size * 0.3, size, size * 0.6);
        }
        canvas.style.background = "none";
        frame = requestAnimationFrame(draw);
      };
      frame = requestAnimationFrame(draw);
    };
    logo.src = LOGO;

    const events = ["pointerdown", "keydown", "wheel"] as const;
    events.forEach((name) => addEventListener(name, skip, { passive: true }));
    return () => {
      cancelAnimationFrame(frame);
      logo.onload = logo.onerror = null;
      events.forEach((name) => removeEventListener(name, skip));
    };
  }, []);

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: start }} />
      <canvas ref={ref} aria-hidden className="splash-canvas" />
    </>
  );
}
