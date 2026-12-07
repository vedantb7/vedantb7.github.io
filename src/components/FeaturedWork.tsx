import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router";
import Plate from "./Plate";
import { FEATURED, PROJECTS } from "../data/projects";
import { gsap, prefersReducedMotion } from "../lib/motion";

const letter = (i: number) => String.fromCharCode(97 + i);

/** FIG. 2: featured projects in two staggered columns that travel at different speeds. */
export default function FeaturedWork() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.fromTo(
          ".col-slow",
          { yPercent: 6 },
          { yPercent: -6, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
        );
        gsap.fromTo(
          ".col-fast",
          { yPercent: 14 },
          { yPercent: -10, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const left = FEATURED.filter((_, i) => i % 2 === 0);
  const right = FEATURED.filter((_, i) => i % 2 === 1);

  return (
    <section ref={root} id="work" aria-labelledby="work-title" className="mx-auto max-w-[1440px] px-5 pt-28 pb-24 md:px-10 md:pt-40">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 id="work-title" className="section-title">
            Selected work
          </h2>
          <p className="measure mt-4 text-soft">
            A few projects across security, systems and the web. Each one has its own page.
          </p>
        </div>
        <Link to="/projects" className="btn" viewTransition>
          Explore all {PROJECTS.length} projects
        </Link>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-x-16 gap-y-20 md:grid-cols-2">
        <div className="col-slow flex flex-col gap-20">
          {left.map((p) => (
            <Plate key={p.slug} project={p} fig={`2${letter(FEATURED.indexOf(p))}`} priority={false} />
          ))}
        </div>
        <div className="col-fast flex flex-col gap-20 md:pt-40">
          {right.map((p) => (
            <Plate key={p.slug} project={p} fig={`2${letter(FEATURED.indexOf(p))}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
