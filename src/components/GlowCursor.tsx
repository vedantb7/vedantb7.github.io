import { useEffect, useRef } from "react";
import { finePointer, gsap, prefersReducedMotion } from "../lib/motion";

/** Soft accent light that trails the pointer on desktop. The native cursor stays. */
export default function GlowCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = typeof window !== "undefined" && finePointer() && !prefersReducedMotion();

  useEffect(() => {
    if (!enabled || !ref.current) return;
    const el = ref.current;
    gsap.set(el, { xPercent: -50, yPercent: -50 });
    const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      el.style.opacity = "1";
      x(e.clientX);
      y(e.clientY);
    };
    const leave = () => (el.style.opacity = "0");
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 -z-[5] h-[420px] w-[420px] rounded-full opacity-0 transition-opacity duration-700"
      style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 9%, transparent) 0%, transparent 65%)" }}
    />
  );
}
