"use client";

import { useEffect, useRef } from "react";

/** A ring that trails the normal mouse pointer and grows over links. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ref.current;
    const allowed = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    if (!ring) return;

    const target = { x: 0, y: 0 };
    const at = { x: 0, y: 0 };
    let frame = 0;
    let last = 0;

    const follow = (now: number) => {
      const ease = 1 - Math.exp(-(now - last) / 70);
      last = now;
      at.x += (target.x - at.x) * ease;
      at.y += (target.y - at.y) * ease;
      ring.style.transform = `translate(${at.x}px, ${at.y}px)`;
      const moving = Math.hypot(target.x - at.x, target.y - at.y) > 0.1;
      frame = moving ? requestAnimationFrame(follow) : 0;
    };
    const hide = () => ring.removeAttribute("data-visible");
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !allowed.matches) return hide();
      target.x = event.clientX;
      target.y = event.clientY;
      if (!ring.hasAttribute("data-visible")) {
        at.x = target.x;
        at.y = target.y;
        ring.setAttribute("data-visible", "");
      }
      ring.toggleAttribute(
        "data-link",
        event.target instanceof Element &&
          event.target.closest("a, button") !== null,
      );
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(follow);
      }
    };
    const down = () => ring.setAttribute("data-pressed", "");
    const up = () => ring.removeAttribute("data-pressed");

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="cursor-ring" />;
}
