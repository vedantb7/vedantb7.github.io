import { useEffect, useRef } from "react";
import { drawTerrain, type TerrainColors, type TerrainState } from "../lib/contours";
import { cssVar } from "../lib/theme";
import { finePointer, prefersReducedMotion } from "../lib/motion";

/**
 * Fixed survey terrain behind every page. Drifts slowly, shifts elevation with
 * scroll position, and swells under the cursor. Static under reduced motion.
 */
export default function ContourField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = prefersReducedMotion();
    const pointer = finePointer() && !still;
    const st: TerrainState = { t: 0, z: 0, mx: null, my: null, swell: 0 };
    const target = { mx: 0, my: 0, swell: 0 };
    let w = 0, h = 0, cell = 10, raf = 0, last = 0;
    let colors: TerrainColors = { line: "", index: "", accent: "" };

    const readColors = () => {
      colors = { line: cssVar("--contour"), index: cssVar("--contour-strong"), accent: cssVar("--accent") };
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      cell = w < 700 ? 14 : 10;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const render = () => drawTerrain(ctx, w, h, cell, st, colors);

    readColors();
    resize();
    render();

    const themeObs = new MutationObserver(() => {
      readColors();
      render();
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const onResize = () => {
      resize();
      render();
    };
    window.addEventListener("resize", onResize);

    if (still) {
      return () => {
        themeObs.disconnect();
        window.removeEventListener("resize", onResize);
      };
    }

    const onMove = (e: PointerEvent) => {
      target.mx = e.clientX;
      target.my = e.clientY;
      target.swell = 1;
      if (st.mx === null) {
        st.mx = e.clientX;
        st.my = e.clientY;
      }
    };
    const onLeave = () => (target.swell = 0);
    if (pointer) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (document.hidden || now - last < 33) return; // ~30 fps cap
      const dt = Math.min(now - last, 100) / 1000;
      last = now;
      st.t += dt * 0.012;
      st.z = window.scrollY * 0.00045;
      if (st.mx !== null && st.my !== null) {
        st.mx += (target.mx - st.mx) * 0.12;
        st.my += (target.my - st.my) * 0.12;
      }
      st.swell += (target.swell - st.swell) * 0.06;
      render();
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      themeObs.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-screen w-screen" />;
}
