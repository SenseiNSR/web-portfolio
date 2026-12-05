"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, summary, label';

/**
 * Soft gold halo that trails the native cursor and swells over interactive
 * elements. Desktop (fine pointer) only; with reduced motion it follows the
 * cursor exactly instead of trailing.
 */
export function CursorGlow() {
  const haloRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setEnabled(fine.matches);
      setReducedMotion(reduced.matches);
    };
    update();
    fine.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const halo = haloRef.current;
    const ring = ringRef.current;
    if (!halo || !ring) return;

    let targetX = -200;
    let targetY = -200;
    let haloX = targetX;
    let haloY = targetY;
    let ringX = targetX;
    let ringY = targetY;
    let scale = 1;
    let targetScale = 1;
    let visible = false;
    let frame = 0;
    const haloEase = reducedMotion ? 1 : 0.16;
    const ringEase = reducedMotion ? 1 : 0.32;
    const scaleEase = reducedMotion ? 1 : 0.18;

    const tick = () => {
      haloX += (targetX - haloX) * haloEase;
      haloY += (targetY - haloY) * haloEase;
      ringX += (targetX - ringX) * ringEase;
      ringY += (targetY - ringY) * ringEase;
      scale += (targetScale - scale) * scaleEase;
      halo.style.transform = `translate3d(${haloX}px, ${haloY}px, 0) translate(-50%, -50%) scale(${scale})`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${1 + (scale - 1) * 0.9})`;
      frame = requestAnimationFrame(tick);
    };

    const show = (on: boolean) => {
      if (visible === on) return;
      visible = on;
      halo.style.opacity = on ? "1" : "0";
      ring.style.opacity = on ? "1" : "0";
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        haloX = ringX = targetX;
        haloY = ringY = targetY;
      }
      show(true);
      const overInteractive = (e.target as Element | null)?.closest?.(INTERACTIVE);
      targetScale = overInteractive ? 1.9 : 1;
      ring.dataset.active = overInteractive ? "true" : "false";
    };
    const onDown = () => (targetScale = Math.max(0.7, targetScale - 0.35));
    const onUp = (e: PointerEvent) => {
      const overInteractive = (e.target as Element | null)?.closest?.(INTERACTIVE);
      targetScale = overInteractive ? 1.9 : 1;
    };
    const onLeave = () => show(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, [enabled, reducedMotion]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      {/* Soft gold halo */}
      <div
        ref={haloRef}
        className="absolute left-0 top-0 h-14 w-14 rounded-full opacity-0 transition-opacity duration-300 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(242,193,78,0.22) 0%, rgba(242,193,78,0.10) 38%, rgba(242,193,78,0) 70%)",
          filter: "blur(2px)",
        }}
      />
      {/* Thin glowing ring hugging the cursor */}
      <div
        ref={ringRef}
        data-active="false"
        className="cursor-ring absolute left-0 top-0 h-7 w-7 rounded-full opacity-0 transition-[opacity,border-color,box-shadow] duration-300 will-change-transform"
      />
    </div>
  );
}
