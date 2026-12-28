"use client";

import { useEffect, useRef } from "react";

const GAP = 18; // distance between dots
const MAX_RADIUS = 6.5; // size of the largest dots
const FRAME_MS = 33; // about 30 drawings a second is plenty for slow waves

/** Purple halftone: a print-style dot grid whose dots swell in slow waves. */
export function Background() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;

    const draw = (seconds: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = getComputedStyle(canvas).color;
      ctx.beginPath();
      for (let row = 0; row * GAP < height + GAP; row++) {
        const y = row * GAP;
        // Every second row is shifted, like the angled screen used in print
        for (let x = (row % 2) * (GAP / 2); x < width + GAP; x += GAP) {
          const wave =
            Math.sin(x * 0.0052 + seconds * 0.55) +
            Math.sin(y * 0.0075 - seconds * 0.42) +
            Math.sin((x + y) * 0.0042 + seconds * 0.33);
          // Smaller dots in the middle, and on phones, where the text is
          const side = width < 768 ? 0.25 : Math.abs(x / width - 0.5) * 2;
          const radius =
            Math.max(0, (wave + 1.4) / 4.4) * MAX_RADIUS * (0.3 + 0.7 * side);
          if (radius < 0.4) continue;
          ctx.moveTo(x + radius, y);
          ctx.arc(x, y, radius, 0, Math.PI * 2);
        }
      }
      ctx.fill();
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < FRAME_MS) return;
      last = now;
      draw(now / 1000);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      if (still.matches) draw(0);
      else frame = requestAnimationFrame(tick);
    };
    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * scale;
      canvas.height = height * scale;
      ctx.scale(scale, scale);
      draw(still.matches ? 0 : performance.now() / 1000);
    };

    resize();
    start();
    // Redraw when the theme changes, for visitors who see the still version
    const theme = new MutationObserver(start);
    theme.observe(document.documentElement, { attributeFilter: ["class"] });
    window.addEventListener("resize", resize);
    still.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(frame);
      theme.disconnect();
      window.removeEventListener("resize", resize);
      still.removeEventListener("change", start);
    };
  }, []);

  return (
    <div aria-hidden="true" className="site-background">
      <canvas ref={ref} />
    </div>
  );
}
