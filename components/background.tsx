"use client";

import { useEffect, useRef } from "react";

const LINK = 150; // points closer than this are joined by a line
const MOUSE_LINK = 210; // the mouse joins points within this distance

type Point = { x: number; y: number; vx: number; vy: number; r: number };

/** Drifting, connected data points and two faint purple glows behind the page. */
export function Background() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = { x: -999, y: -999 };
    const points: Point[] = [];
    let width = 0;
    let height = 0;
    let color = "";
    let frame = 0;
    let last = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      const line = (
        a: Point,
        x: number,
        y: number,
        max: number,
        top: number,
      ) => {
        const distance = Math.hypot(a.x - x, a.y - y);
        if (distance >= max) return;
        ctx.globalAlpha = (1 - distance / max) * top;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(x, y);
        ctx.stroke();
      };
      points.forEach((point, i) => {
        for (let j = i + 1; j < points.length; j++) {
          line(point, points[j].x, points[j].y, LINK, 0.22);
        }
        line(point, mouse.x, mouse.y, MOUSE_LINK, 0.45);
        ctx.globalAlpha = 0.4;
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
        mouse.x = mouse.y = -999;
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
        });
      }
      draw();
    };

    const readColor = () => {
      color = getComputedStyle(canvas).color;
      draw();
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || still.matches) return;
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };
    const leave = () => {
      mouse.x = mouse.y = -999;
    };

    resize();
    readColor();
    start();
    const theme = new MutationObserver(readColor);
    theme.observe(document.documentElement, { attributeFilter: ["class"] });
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    still.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(frame);
      theme.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      still.removeEventListener("change", start);
    };
  }, []);

  return (
    <div aria-hidden="true" className="site-background">
      <span className="glow glow-a" />
      <span className="glow glow-b" />
      <canvas ref={ref} className="text-brand-text" />
    </div>
  );
}
