import { useLayoutEffect, useRef } from "react";
import { TIMELINE } from "../data/timeline";
import { gsap, prefersReducedMotion } from "../lib/motion";

/**
 * FIG. 5: the journey as a survey traverse. Scroll position draws the line;
 * each station's marker lights up as the line reaches it. Text is always readable.
 */
export default function Traverse() {
  const root = useRef<HTMLElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        line.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: ".traverse-list", start: "top 70%", end: "bottom 60%", scrub: 0.6 },
        },
      );
      // Only the survey marker fades; station text stays at full contrast.
      gsap.utils.toArray<HTMLElement>(".station").forEach((el) => {
        gsap.fromTo(
          el.querySelector("svg"),
          { opacity: 0.3, scale: 0.7, transformOrigin: "50% 60%" },
          {
            opacity: 1,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 72%", end: "top 58%", scrub: true },
          },
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="journey" ref={root} aria-labelledby="journey-title" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-20">
        <div className="md:sticky md:top-28 md:self-start">
          <h2 id="journey-title" className="section-title">
            Journey
          </h2>
          <p className="measure mt-5 text-soft">Activities and roles since joining IIT Gandhinagar, surveyed station by station.</p>
          <p className="mt-6 text-sm text-soft">
            <span className="lettering text-ink">Fig. 5</span>&ensp;Traverse, {TIMELINE[0]?.year} to {TIMELINE.at(-1)?.year}.
          </p>
        </div>

        <div className="traverse-list relative">
          {/* the survey line: faint full length, drawn line on top */}
          <div className="axis absolute top-2 bottom-2 left-[7px]" aria-hidden="true" />
          <div ref={line} className="absolute top-2 bottom-2 left-[7px] w-[2px] origin-top bg-accent" aria-hidden="true" />
          <ol className="relative">
            {TIMELINE.map((e, i) => (
              <li key={i} className="station relative grid grid-cols-[2.5rem_1fr] pb-10 last:pb-0">
                <svg width="16" height="16" viewBox="0 0 16 16" className="mt-1.5 text-accent" aria-hidden="true">
                  <path d="M8 2 L14 13 H2 Z" fill="var(--bg)" stroke="currentColor" strokeWidth="1.4" />
                  <circle cx="8" cy="9.5" r="1.4" fill="currentColor" />
                </svg>
                <div>
                  <p className="lettering text-sm text-soft">
                    <time>
                      {e.month} {e.year}
                    </time>
                  </p>
                  <p className="mt-1 text-[1.1rem] leading-snug">{e.activity}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
