import { useEffect, useRef } from "react";
import { finePointer, prefersReducedMotion } from "../lib/motion";

const TARGETS = 'a, button, [role="button"], label, select, summary, .chip';
const TEXT_FIELDS = 'input, textarea, [contenteditable="true"]';
const ACCENT_FILLS = ".btn-accent, .bg-accent";

/**
 * Desktop cursor drawn as a survey station, the same ring-and-dot as the
 * journey checkpoints: an accent dot on the pointer and a ring that trails it.
 * Over a link or button the ring opens up; a click sends out a ping. Over an
 * accent fill the marks switch to the sheet colour. Text fields keep the native
 * caret. Touch devices keep native behaviour; under reduced motion the ring
 * follows without lag and there is no ping.
 */
export default function StationCursor() {
  const root = useRef<HTMLDivElement>(null);
  const enabled = typeof window !== "undefined" && finePointer();

  useEffect(() => {
    const el = root.current;
    if (!enabled || !el) return;
    const reduced = prefersReducedMotion();
    const dot = el.querySelector<HTMLElement>(".sc-dot")!;
    const ring = el.querySelector<HTMLElement>(".sc-ring")!;
    const ping = el.querySelector<HTMLElement>(".sc-ping")!;
    document.documentElement.classList.add("has-station-cursor");

    const p = { x: -100, y: -100 };
    const r = { x: -100, y: -100 };
    let raf = 0;
    let last = 0;
    const place = (n: HTMLElement, x: number, y: number) => (n.style.transform = `translate3d(${x}px, ${y}px, 0)`);

    const tick = (now: number) => {
      const dt = Math.min(now - (last || now), 100) / 1000;
      last = now;
      const k = reduced ? 1 : 1 - Math.exp(-9 * dt);
      r.x += (p.x - r.x) * k;
      r.y += (p.y - r.y) * k;
      place(ring, r.x, r.y);
      // stop the loop once the ring has caught up; the next move restarts it
      if (Math.abs(p.x - r.x) + Math.abs(p.y - r.y) > 0.3) raf = requestAnimationFrame(tick);
      else raf = last = 0;
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      const first = p.x < 0;
      p.x = e.clientX;
      p.y = e.clientY;
      if (first) {
        r.x = p.x;
        r.y = p.y;
      }
      place(dot, p.x, p.y);
      place(ping, p.x, p.y);
      const t = e.target instanceof Element ? e.target : null;
      const field = !!t?.closest(TEXT_FIELDS);
      el.classList.toggle("is-shown", !field);
      el.classList.toggle("is-on", !!t?.closest(TARGETS));
      el.classList.toggle("is-inv", !!t?.closest(ACCENT_FILLS));
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => el.classList.remove("is-shown");
    const down = () => {
      el.classList.add("is-down");
      if (reduced) return;
      ping.classList.remove("is-pinging");
      void ping.offsetWidth; // restart the animation
      ping.classList.add("is-pinging");
    };
    const up = () => el.classList.remove("is-down");

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
      document.documentElement.classList.remove("has-station-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div ref={root} className="station-cursor" aria-hidden="true">
      <span className="sc-ping" />
      <span className="sc-ring" />
      <span className="sc-dot" />
    </div>
  );
}
