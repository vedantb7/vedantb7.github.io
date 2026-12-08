import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { FEATURED, PROJECTS } from "../data/projects";
import { finePointer, gsap, prefersReducedMotion } from "../lib/motion";

const letter = (i: number) => String.fromCharCode(97 + i);
const REST = PROJECTS.filter((p) => !p.featured);

/**
 * FIG. 2: featured projects as a drawing index. On desktop, hovering (or
 * focusing) a row brings its image up beside the cursor; on phones each row
 * carries its own thumbnail. The index ends on a frame that leads to every
 * project, showing the ones not listed here.
 */
export default function FeaturedWork() {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".idx-row", {
        x: -40,
        opacity: 0,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ".idx-list", start: "top 80%", once: true },
      });
      gsap.from(".idx-more", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: { trigger: ".idx-more", start: "top 90%", once: true },
      });
    }, root);
    if (!finePointer() || !preview.current) return () => ctx.revert();

    // the preview trails the cursor and leans into the direction of travel
    const el = preview.current;
    gsap.set(el, { xPercent: -50, yPercent: -50 });
    const x = gsap.quickTo(el, "x", { duration: 0.55, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.55, ease: "power3.out" });
    const r = gsap.quickTo(el, "rotation", { duration: 0.6, ease: "power3.out" });
    let lastX = 0;
    const onMove = (e: PointerEvent) => {
      const px = Math.min(e.clientX + 240, window.innerWidth - 200);
      x(px);
      y(e.clientY);
      r(Math.max(-6, Math.min(6, (e.clientX - lastX) * 0.4)));
      lastX = e.clientX;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      ctx.revert();
    };
  }, []);

  // keyboard focus: park the preview beside the focused row
  const parkAt = (row: HTMLElement) => {
    if (!preview.current) return;
    const b = row.getBoundingClientRect();
    gsap.to(preview.current, { x: Math.min(b.left + b.width * 0.62, window.innerWidth - 200), y: b.top + b.height / 2, rotation: 0, duration: 0.5, ease: "power3.out" });
  };

  return (
    <section ref={root} id="work" aria-labelledby="work-title" className="mx-auto max-w-[1440px] px-5 pt-28 pb-24 md:px-10 md:pt-40">
      <h2 id="work-title" className="section-title">
        Selected work
      </h2>
      <p className="measure mt-4 text-soft">A few projects across security, systems and the web. Each one has its own page.</p>

      <ol className="idx-list mt-14 border-t border-ink md:mt-20" onPointerLeave={() => setActive(null)}>
        {FEATURED.map((p, i) => (
          <li key={p.slug} className="idx-row">
            <Link
              to={`/projects/${p.slug}`}
              viewTransition
              className="idx-link group grid grid-cols-[96px_1fr] items-center gap-x-5 gap-y-1 border-b border-contour py-6 no-underline md:grid-cols-[88px_minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1.4fr)_64px] md:gap-6 md:py-8"
              onPointerEnter={() => setActive(i)}
              onFocus={(e) => {
                setActive(i);
                parkAt(e.currentTarget);
              }}
              onBlur={() => setActive(null)}
            >
              {/* phones: thumbnail in the row */}
              <span className="plate-tone col-start-1 row-span-3 row-start-1 block aspect-[3/2] overflow-hidden border border-ink/40 md:hidden">
                <img src={p.thumbnail} alt="" width={240} height={160} loading="lazy" decoding="async" className="plate-img h-full w-full object-cover" />
              </span>
              <span className="lettering text-sm text-accent max-md:col-start-2 max-md:row-start-1">Fig. 2{letter(i)}</span>
              <h3 className="idx-title max-md:col-start-2 lettering text-[clamp(1.6rem,3vw,2.6rem)] font-bold leading-none">{p.title}</h3>
              <span className="text-soft max-md:col-start-2 max-md:text-sm">{p.category}</span>
              <span className="hidden flex-wrap gap-1.5 md:flex">
                {p.tags.slice(0, 3).map((t) => (
                  <span key={t} className="chip cursor-[inherit]">
                    {t}
                  </span>
                ))}
              </span>
              <span className="lettering hidden text-right text-soft md:block">{p.year}</span>
            </Link>
          </li>
        ))}
      </ol>

      {/* the way on: every project not listed above */}
      <Link
        to="/projects"
        viewTransition
        className="idx-more group mt-14 grid gap-8 border border-accent p-6 no-underline md:mt-20 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:items-center md:p-10"
      >
        <div>
          <p className="lettering text-[clamp(1.5rem,2.4vw,2.1rem)] font-bold leading-tight">
            {REST.length} more {REST.length === 1 ? "project" : "projects"}
          </p>
          <p className="mt-1 text-soft">{REST.map((p) => p.title).join(", ")}</p>
          <span className="btn btn-accent mt-7">See all {PROJECTS.length} projects</span>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {REST.slice(0, 4).map((p, i) => (
            <figure key={p.slug} className="m-0 transition-transform duration-500 ease-out-expo group-hover:-translate-y-1.5" style={{ transitionDelay: `${i * 50}ms` }}>
              <span className="plate-tone block aspect-[3/2] overflow-hidden border border-ink/35 p-1">
                <img src={p.thumbnail} alt="" width={300} height={200} loading="lazy" decoding="async" className="plate-img h-full w-full object-cover" />
              </span>
              <figcaption className="mt-2 text-sm text-soft">{p.title}</figcaption>
            </figure>
          ))}
        </div>
      </Link>

      {/* desktop hover preview: one frame, images crossfade between projects */}
      <div
        ref={preview}
        aria-hidden="true"
        className={`idx-preview pointer-events-none fixed top-0 left-0 z-30 hidden w-[min(380px,30vw)] transition-[opacity,scale] duration-300 md:block ${active === null ? "scale-90 opacity-0" : "scale-100 opacity-100"}`}
      >
        <div className="plate-frame bg-bg">
          <div className="relative aspect-[3/2] overflow-hidden">
            {FEATURED.map((p, i) => (
              <img
                key={p.slug}
                src={p.thumbnail}
                alt=""
                width={760}
                height={507}
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${active === i ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
