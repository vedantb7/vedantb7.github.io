import { useEffect } from "react";
import { finePointer, gsap, prefersReducedMotion } from "./motion";

const GLYPHS = "0123456789abcdef";

/**
 * Section titles arrive scrambled and resolve left to right, once, when they
 * scroll into view (and again on hover). The real text stays in aria-label.
 */
function decrypt(el: HTMLElement) {
  const node = el.firstChild;
  if (!node || node.nodeType !== Node.TEXT_NODE || el.childNodes.length !== 1) return;
  const text = el.dataset.plain ?? node.nodeValue ?? "";
  el.dataset.plain = text;
  if (el.dataset.running) return;
  el.dataset.running = "1";
  el.style.minHeight = `${el.offsetHeight}px`; // scrambled glyphs may wrap differently
  const total = 700, start = performance.now();
  const tick = (now: number) => {
    const k = Math.min(1, (now - start) / total);
    const shown = Math.floor(k * text.length);
    let out = text.slice(0, shown);
    for (let i = shown; i < text.length; i++) out += text[i] === " " ? " " : GLYPHS[(Math.random() * 16) | 0];
    node.nodeValue = out;
    if (k < 1) requestAnimationFrame(tick);
    else {
      node.nodeValue = text;
      el.style.minHeight = "";
      delete el.dataset.running;
    }
  };
  requestAnimationFrame(tick);
}

/**
 * Site-wide pointer interactions, attached by delegation so they follow route changes:
 *  - decrypting section titles
 *  - plates: 3D tilt toward the cursor, a sheen, and a border glow that tracks it
 *  - buttons: a short magnetic pull toward the cursor and a spotlight inside
 * Off for coarse pointers and reduced motion (titles simply render as text).
 */
export function useInteractions(pathname: string) {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let io: IntersectionObserver | null = null;
    const hovers: [HTMLElement, () => void][] = [];
    // wait a frame so the new route's DOM is in place
    const id = window.setTimeout(() => {
      const titles = Array.from(document.querySelectorAll<HTMLElement>(".section-title"));
      titles.forEach((t) => t.setAttribute("aria-label", t.textContent ?? ""));
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            decrypt(e.target as HTMLElement);
            io?.unobserve(e.target);
          }),
        { rootMargin: "0px 0px -15% 0px" },
      );
      titles.forEach((t) => {
        io!.observe(t);
        if (finePointer()) {
          const on = () => decrypt(t);
          t.addEventListener("pointerenter", on);
          hovers.push([t, on]);
        }
      });
    }, 80);
    return () => {
      window.clearTimeout(id);
      io?.disconnect();
      hovers.forEach(([t, on]) => t.removeEventListener("pointerenter", on));
    };
  }, [pathname]);

  useEffect(() => {
    if (prefersReducedMotion() || !finePointer()) return;
    let plate: HTMLElement | null = null;
    let btn: HTMLElement | null = null;

    const releasePlate = () => {
      if (!plate) return;
      gsap.to(plate, { rotationX: 0, rotationY: 0, duration: 0.7, ease: "power3.out" });
      plate.classList.remove("is-lit");
      plate = null;
    };
    const releaseBtn = () => {
      if (!btn) return;
      gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
      btn = null;
    };

    const onMove = (e: PointerEvent) => {
      const target = e.target as Element;
      const p = target.closest<HTMLElement>(".plate-frame");
      if (p !== plate) releasePlate();
      if (p) {
        plate = p;
        const r = p.getBoundingClientRect();
        const u = (e.clientX - r.left) / r.width, v = (e.clientY - r.top) / r.height;
        p.classList.add("is-lit");
        p.style.setProperty("--gx", `${(u * 100).toFixed(1)}%`);
        p.style.setProperty("--gy", `${(v * 100).toFixed(1)}%`);
        gsap.to(p, { rotationY: (u - 0.5) * 8, rotationX: (0.5 - v) * 6, transformPerspective: 900, duration: 0.5, ease: "power3.out" });
      }
      const b = target.closest<HTMLElement>(".btn");
      if (b !== btn) releaseBtn();
      if (b) {
        btn = b;
        const r = b.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        b.style.setProperty("--gx", `${e.clientX - r.left}px`);
        b.style.setProperty("--gy", `${e.clientY - r.top}px`);
        gsap.to(b, { x: dx * 0.22, y: dy * 0.3, duration: 0.35, ease: "power3.out" });
      }
    };
    const onLeave = () => {
      releasePlate();
      releaseBtn();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);
}
