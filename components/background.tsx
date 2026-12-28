"use client";

import { useEffect, useRef } from "react";

const LINK = 150; // points closer than this are joined by a line

type Point = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  tone: 0 | 1;
};

/** Two-tone (purple and teal) glows and connected data points behind the page. */
export function Background() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const points: Point[] = [];
    let width = 0;
    let height = 0;
    let tones = ["", ""];
    let frame = 0;
    let last = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      points.forEach((point, i) => {
        for (let j = i + 1; j < points.length; j++) {
          const other = points[j];
          const distance = Math.hypot(point.x - other.x, point.y - other.y);
          if (distance >= LINK) continue;
          // Lines blend from one point's tone to the other's
          const blend = ctx.createLinearGradient(
            point.x,
            point.y,
            other.x,
            other.y,
          );
          blend.addColorStop(0, tones[point.tone]);
          blend.addColorStop(1, tones[other.tone]);
          ctx.strokeStyle = blend;
          ctx.globalAlpha = (1 - distance / LINK) * 0.35;
          ctx.beginPath();
          ctx.moveTo(point.x, point.y);
          ctx.lineTo(other.x, other.y);
          ctx.stroke();
        }
        ctx.fillStyle = tones[point.tone];
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.arc(point.x, point.y, point.r, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const tick = (now: number) => {
      const seconds = Math.min((now - last) / 1000, 0.05);
      last = now;
      for (const point of points) {
        point.x += point.vx * seconds;
        point.y += point.vy * seconds;
        if (point.x < 0 || point.x > width) {
          point.vx = Math.abs(point.vx) * (point.x < 0 ? 1 : -1);
        }
        if (point.y < 0 || point.y > height) {
          point.vy = Math.abs(point.vy) * (point.y < 0 ? 1 : -1);
        }
      }
      draw();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (still.matches) {
        draw();
      } else {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      const oldWidth = width;
      const oldHeight = height;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * scale;
      canvas.height = height * scale;
      ctx.scale(scale, scale);
      const count = Math.round(
        Math.min(70, Math.max(24, (width * height) / 17000)),
      );
      // Keep existing points in proportion, then add or drop to fit
      for (const point of points) {
        point.x *= width / (oldWidth || width);
        point.y *= height / (oldHeight || height);
      }
      points.length = Math.min(points.length, count);
      while (points.length < count) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 14 + Math.random() * 20;
        points.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.5 + Math.random() * 2,
          tone: points.length % 2 ? 1 : 0,
        });
      }
      draw();
    };

    const readTones = () => {
      tones = [...(canvas.parentElement?.querySelectorAll("i") ?? [])].map(
        (swatch) => getComputedStyle(swatch).color,
      );
    };

    readTones();
    resize();
    start();
    const theme = new MutationObserver(() => {
      readTones();
      draw();
    });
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
      <span className="glow glow-a" />
      <span className="glow glow-b" />
      {/* Colour swatches the drawing reads its two tones from */}
      <i />
      <i />
      <canvas ref={ref} />
    </div>
  );
}
