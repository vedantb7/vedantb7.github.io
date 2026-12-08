import { useEffect, useRef } from "react";
import { Scenes, clamp, ease, type Palette, type SceneName } from "../lib/scenes";
import { cssVar } from "../lib/theme";
import { finePointer, prefersReducedMotion } from "../lib/motion";

/** Section ids on the home page, in order, and the scene each one shows. */
const ORDER: [string, SceneName][] = [
  ["top", "hero"],
  ["work", "work"],
  ["about", "about"],
  ["skills", "skills"],
  ["journey", "journey"],
  ["contact", "contact"],
];

/**
 * The home page background. Each section has its own drawn scene; over the
 * last 30% of a section the current scene sinks and fades while the next one
 * rises into place, so the backgrounds hand over with depth as you scroll.
 * Phones get lighter scenes; reduced motion gets still frames that crossfade.
 */
export default function SceneField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = prefersReducedMotion();
    const pointer = finePointer() && !still;
    const sc = new Scenes(ctx);
    const target = { x: 0, y: 0, px: -9999, py: -9999 };
    let tops: number[] = [], end = 0, raf = 0, last = 0, frames = 0, smooth = window.scrollY;

    const readPalette = () => {
      const p: Palette = {
        bg: cssVar("--bg"), raise: cssVar("--bg-raise"), strong: cssVar("--contour-strong"),
        mid: cssVar("--scene-mid"), pale: cssVar("--scene-pale"), ink: cssVar("--ink"), acc: cssVar("--accent"),
        dark: document.documentElement.dataset.theme !== "light",
      };
      sc.setPalette(p);
    };
    // Section starts in page coordinates. The pinned hero lives inside a GSAP
    // pin spacer, so the hero scene runs from 0 to wherever the work section starts.
    const measure = () => {
      const y = window.scrollY;
      tops = ORDER.map(([id], i) => {
        if (i === 0) return 0;
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + y : Infinity;
      });
      end = document.documentElement.scrollHeight;
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = window.innerWidth, h = window.innerHeight;
      sc.light = w < 760 || !finePointer() ? 0.45 : 1;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sc.resize(w, h);
      measure();
    };

    const render = (scrollY: number) => {
      const H = sc.H, mid = scrollY + H * 0.5;
      let i = 0;
      for (let k = 0; k < tops.length; k++) if (mid >= tops[k]) i = k;
      const top = tops[i], bottom = i < tops.length - 1 ? tops[i + 1] : Math.max(end, top + H);
      const local = clamp((mid - top) / Math.max(1, bottom - top));
      const k = i < ORDER.length - 1 ? ease(clamp((local - 0.7) / 0.3)) : 0;
      sc.clear();
      // reduced motion: no slide, only a crossfade between still frames
      const slide = still ? 0 : sc.H * 0.45;
      sc.draw(ORDER[i][1], { a: 1 - k, yOff: -k * slide, lp: scrollY - top + H, local });
      if (k > 0) sc.draw(ORDER[i + 1][1], { a: k, yOff: (1 - k) * slide, lp: scrollY - tops[i + 1] + H, local: 0 });
      sc.clicks.length = 0;
    };

    readPalette();
    resize();
    // layout settles after fonts, images and the GSAP pin spacer: measure again
    const settle = window.setTimeout(() => { measure(); render(window.scrollY); }, 400);
    render(window.scrollY);

    const themeObs = new MutationObserver(() => { readPalette(); render(smooth); });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    const onResize = () => { resize(); render(window.scrollY); };
    window.addEventListener("resize", onResize);

    if (still) {
      const onScroll = () => render(window.scrollY);
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => {
        window.clearTimeout(settle);
        themeObs.disconnect();
        ro.disconnect();
        window.removeEventListener("resize", onResize);
        window.removeEventListener("scroll", onScroll);
      };
    }

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX / sc.W - 0.5;
      target.y = e.clientY / sc.H - 0.5;
      target.px = e.clientX;
      target.py = e.clientY;
      if (sc.M.px < -999) { sc.M.px = e.clientX; sc.M.py = e.clientY; }
    };
    const onLeave = () => { target.px = sc.M.px = -9999; target.py = sc.M.py = -9999; };
    const onDown = (e: PointerEvent) => {
      if ((e.target as Element).closest("a,button,input,textarea,select,[role=button],.plate-frame,svg")) return;
      sc.clicks.push({ x: e.clientX, y: e.clientY });
    };
    if (pointer) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      window.addEventListener("pointerdown", onDown);
    }

    // Draw every frame so the scenes move in step with the scroll. Each frame's draw
    // cost is tracked; a device that can't keep up drops to ~30 fps instead of stuttering.
    let budget = 0, cost = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (document.hidden || now - last < budget) return;
      const dt = Math.min(now - last, 100) / 1000;
      last = now;
      sc.t += dt;
      sc.step = dt * 30;
      if (++frames % 20 === 0) measure();
      // time-based easing: same feel at 30, 60 or 120 Hz. Scroll eases only lightly,
      // since Lenis already smooths it; the pointer eases more for a soft follow.
      const ease = (rate: number) => 1 - Math.exp(-rate * dt);
      smooth += (window.scrollY - smooth) * ease(30);
      if (Math.abs(window.scrollY - smooth) < 0.5) smooth = window.scrollY;
      const M = sc.M;
      M.x += (target.x - M.x) * ease(5);
      M.y += (target.y - M.y) * ease(5);
      if (target.px > -999) { M.px += (target.px - M.px) * ease(14); M.py += (target.py - M.py) * ease(14); }
      const t0 = performance.now();
      render(smooth);
      cost = cost * 0.9 + (performance.now() - t0) * 0.1;
      if (frames > 30) budget = cost > (sc.light < 1 ? 7 : 9) ? 32 : cost < 4 ? 0 : budget;
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(settle);
      themeObs.disconnect();
      ro.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-screen w-screen" />;
}
