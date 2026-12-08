import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";
import Assembly, { ASSEMBLED, EXPLODED } from "./Assembly";
import { SITE } from "../data/site";
import { findProject } from "../data/projects";
import { finePointer, gsap, prefersReducedMotion, scrollToTarget } from "../lib/motion";

/**
 * FIG. 1: the hero is pinned while scroll position pulls the assembly apart.
 * Scrolling back reassembles it. The cursor tilts the drawing a few degrees.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const still = prefersReducedMotion();
  const [sel, setSel] = useState<number | null>(null);
  const layer = sel === null ? null : SITE.layers[sel];

  useEffect(() => {
    if (sel === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSel(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sel]);

  useLayoutEffect(() => {
    if (still) return;
    const ctx = gsap.context(() => {
      const layers = gsap.utils.toArray<SVGGElement>(".layer", svg.current);
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=130%",
          pin: true,
          scrub: 0.8,
        },
      });
      layers.forEach((g) => {
        const i = Number(g.dataset.i);
        tl.fromTo(g, { y: ASSEMBLED[i] }, { y: EXPLODED[i], duration: 1 }, 0);
        const leader = g.querySelector(".leader");
        const label = g.querySelector(".label");
        tl.fromTo(leader, { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.35 + i * 0.08);
        tl.fromTo(label, { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 0.3 }, 0.45 + i * 0.08);
      });
      tl.to(".hero-cue", { opacity: 0, duration: 0.2 }, 0);
      tl.to(".hero-copy", { yPercent: -18, duration: 1 }, 0);
      tl.to({}, { duration: 0.25 }); // hold the exploded view before release

      if (finePointer()) {
        const rx = gsap.quickTo(tilt.current, "rotationX", { duration: 0.9, ease: "power3.out" });
        const ry = gsap.quickTo(tilt.current, "rotationY", { duration: 0.9, ease: "power3.out" });
        const onMove = (e: PointerEvent) => {
          rx(((e.clientY / window.innerHeight) - 0.5) * -6);
          ry(((e.clientX / window.innerWidth) - 0.5) * 8);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      }
    }, root);
    return () => ctx.revert();
  }, [still]);

  return (
    <header ref={root} id="top" className="relative h-svh min-h-[640px] overflow-hidden">
      <p className="absolute top-24 left-10 hidden whitespace-nowrap text-sm text-soft md:block">
        <span className="lettering text-ink">Fig. 1</span>&ensp;The stack I work across, in exploded view.
      </p>
      <div className="mx-auto grid h-full max-w-[1440px] grid-cols-1 grid-rows-[1fr_auto] px-5 pt-20 pb-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:grid-rows-1 md:px-10 md:pb-12">
        <div className="relative order-1 min-h-0 [perspective:1400px] md:order-2">
          <div ref={tilt} className="h-full w-full will-change-transform">
            <Assembly ref={svg} exploded={still} selected={sel} onSelect={(i) => setSel((s) => (s === i ? null : i))} />
          </div>
          {layer && (
            <aside
              aria-label={`${layer.name} layer`}
              aria-live="polite"
              className="layer-panel absolute right-0 bottom-4 z-10 w-[min(340px,100%)] border border-ink bg-bg/90 p-5 backdrop-blur-sm"
            >
              <div className="flex items-start justify-between gap-4">
                <p className="lettering text-lg font-bold">
                  <span className="text-accent">{4 - sel!}</span>&ensp;{layer.name}
                </p>
                <button type="button" className="text-sm text-soft underline-offset-4 hover:underline" onClick={() => setSel(null)}>
                  Close
                </button>
              </div>
              <p className="mt-3 text-sm text-soft">Skills</p>
              <ul className="mt-1.5 flex flex-wrap gap-1.5">
                {layer.skills.map((s) => (
                  <li key={s} className="chip cursor-default">
                    {s}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-soft">Projects</p>
              <ul className="mt-1.5 space-y-1">
                {layer.projects.map((slug) => {
                  const p = findProject(slug);
                  return p ? (
                    <li key={slug}>
                      <Link to={`/projects/${slug}`} viewTransition className="lettering underline-offset-4 hover:text-accent hover:underline">
                        {p.title}
                      </Link>
                    </li>
                  ) : null;
                })}
              </ul>
            </aside>
          )}
        </div>
        <div className="hero-copy order-2 flex flex-col justify-end md:order-1 md:pb-6">
          <h1 className="display text-[clamp(2.75rem,7.4vw,6rem)]">
            Vedant
            <br />
            Bondekar
          </h1>
          <p className="mt-5 max-w-[34ch] text-[clamp(1.15rem,1.8vw,1.5rem)] leading-snug">{SITE.line}</p>
          <p className="mt-2 text-soft">{SITE.study}</p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <a
              href="#work"
              className="btn btn-accent"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("#work");
              }}
            >
              See the work
            </a>
            {!still && (
            <span className="hero-cue flex items-center gap-2 text-sm text-soft">
              <svg width="14" height="22" viewBox="0 0 14 22" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                <rect x="1" y="1" width="12" height="20" rx="6" />
                <path d="M7 5v5" className="animate-pulse" />
              </svg>
              Scroll to take it apart
            </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
