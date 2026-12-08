import { useLayoutEffect, useRef, useState } from "react";
import { TIMELINE } from "../data/timeline";
import { prefersReducedMotion } from "../lib/motion";

const YEARS = [...new Set(TIMELINE.map((e) => e.year))];
const N = TIMELINE.length;
const NAV = 64;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * FIG. 5: the journey as a switchback route. The route runs full width left to
 * right, turns down, runs right to left, and so on; each entry is a checkpoint
 * with its text under the marker. Scrolling draws the route; a checkpoint
 * lights up when the line reaches it and the big year rolls to match.
 * On wide screens the section pins while the route draws.
 */
export default function Traverse() {
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const base = useRef<SVGPathElement>(null);
  const draw = useRef<SVGPathElement>(null);
  const head = useRef<SVGCircleElement>(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const ol = list.current!;
    const reduced = prefersReducedMotion();
    let total = 0;
    let lens: number[] = [];
    let pinned = false;
    let extra = 0;
    let last = -2;
    let raf = 0;
    let lastSize = "";

    const build = () => {
      const size = `${ol.clientWidth}x${window.innerWidth >= 768 ? window.innerHeight : 0}`;
      if (size === lastSize) return;
      lastSize = size;
      const W = ol.clientWidth;
      const C = W >= 880 ? 4 : W >= 600 ? 3 : 2;
      const R = W >= 600 ? 56 : 26; // turn radius: how far the U-turn bulges
      const colW = (W - 2 * R) / C;
      const textW = colW - (W >= 600 ? 24 : 10);
      const lis = [...ol.querySelectorAll<HTMLLIElement>(".route-st")];
      lis.forEach((li) => (li.style.width = `${textW}px`));
      const maxH = Math.max(...lis.map((li) => li.offsetHeight));
      const rowH = maxH + (W >= 600 ? 44 : 32);
      const rows = Math.ceil(N / C);
      const pts = lis.map((li, i) => {
        const r = Math.floor(i / C);
        const c = i % C;
        const cc = r % 2 ? C - 1 - c : c;
        const x = R + colW * (cc + 0.5);
        const y = 10 + r * rowH;
        li.style.left = `${x - textW / 2}px`;
        li.style.top = `${y - 10}px`;
        return { x, y, r };
      });
      ol.style.height = `${(rows - 1) * rowH + maxH + 10}px`;

      // path: a straight run per row, a bulging U-turn between rows
      const k = R * 1.2; // bulge peaks at 0.9R, inside the column
      const segs: string[] = [`M 0 ${pts[0].y} L ${pts[0].x} ${pts[0].y}`];
      const marks: number[] = [0];
      for (let i = 1; i < N; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        if (b.r === a.r) segs.push(`L ${b.x} ${b.y}`);
        else {
          const right = a.r % 2 === 0;
          const E = right ? W - R : R;
          const cx = right ? E + k : E - k;
          segs.push(`L ${E} ${a.y} C ${cx} ${a.y} ${cx} ${b.y} ${E} ${b.y} L ${b.x} ${b.y}`);
        }
        marks.push(segs.length);
      }
      const p = draw.current!;
      lens = marks.map((m) => {
        p.setAttribute("d", segs.slice(0, m).join(" "));
        return p.getTotalLength();
      });
      lens[0] = pts[0].x;
      const d = segs.join(" ");
      p.setAttribute("d", d);
      base.current!.setAttribute("d", d);
      total = p.getTotalLength();
      lens[N - 1] = total;
      p.style.strokeDasharray = `${total}`;
      svg.current!.setAttribute("viewBox", `0 0 ${W} ${ol.offsetHeight}`);
      svg.current!.setAttribute("width", String(W));
      svg.current!.setAttribute("height", String(ol.offsetHeight));

      // pin only when the whole drawing fits on screen
      wrap.current!.style.height = "";
      stage.current!.style.position = "";
      pinned = !reduced && window.innerWidth >= 768 && stage.current!.offsetHeight <= window.innerHeight - NAV - 8;
      extra = pinned ? window.innerHeight * 1.4 : 0;
      if (pinned) {
        wrap.current!.style.height = `${stage.current!.offsetHeight + extra}px`;
        stage.current!.style.position = "sticky";
      }
      last = -2;
      update();
    };

    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    const update = () => {
      raf = 0;
      let p: number;
      if (reduced) p = 1;
      else if (pinned) {
        const lead = window.innerHeight * 0.3;
        p = clamp((NAV + lead - wrap.current!.getBoundingClientRect().top) / (extra + lead));
      } else {
        const r = ol.getBoundingClientRect();
        p = clamp((window.innerHeight * 0.7 - r.top) / r.height);
      }
      const len = p * total;
      draw.current!.style.strokeDashoffset = `${total - len}`;
      // a dot rides the tip of the line, so the direction of travel reads on reversed rows
      const h = head.current!;
      if (len > 1 && len < total - 1) {
        const pt = draw.current!.getPointAtLength(len);
        h.setAttribute("cx", String(pt.x));
        h.setAttribute("cy", String(pt.y));
        h.style.opacity = "1";
      } else h.style.opacity = "0";
      let k = -1;
      lens.forEach((l, i) => {
        if (l <= len + 1) k = i;
      });
      if (k === last) return;
      last = k;
      ol.querySelectorAll(".route-st").forEach((li, i) => {
        li.classList.toggle("is-on", i === k);
        li.classList.toggle("is-done", i < k);
      });
      setActive(Math.max(0, k));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const rebuild = () => {
      lastSize = "";
      build();
    };
    build();
    document.fonts?.ready.then(rebuild);
    const ro = new ResizeObserver(build);
    ro.observe(ol);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", build);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", build);
      cancelAnimationFrame(raf);
    };
  }, []);

  const yearIdx = YEARS.indexOf(TIMELINE[active].year);
  const yearBlock = (
    <>
      <p className="year-roll text-[clamp(2.6rem,6vw,5.5rem)]">
        <span style={{ transform: `translateY(${-yearIdx * 0.9}em)` }}>
          {YEARS.map((y) => (
            <span key={y}>{y}</span>
          ))}
        </span>
      </p>
      <div className="pb-1.5">
        <div className="route-bar">
          <span style={{ width: `${((active + 1) / N) * 100}%` }} />
        </div>
        <p className="lettering mt-2 text-sm text-soft">
          {pad(active + 1)} of {N}
        </p>
      </div>
    </>
  );

  return (
    <section id="journey" aria-labelledby="journey-title" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
      <div ref={wrap} className="relative">
        <div ref={stage} className="top-[var(--nav-h,64px)] py-4">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <div>
              <h2 id="journey-title" className="section-title">
                Journey
              </h2>
              <p className="measure mt-4 text-soft">Activities and roles since joining IIT Gandhinagar, checkpoint by checkpoint.</p>
            </div>
            <div className="hidden items-end gap-5 md:flex" aria-hidden="true">
              {yearBlock}
            </div>
          </div>

          <div className="relative">
            {/* phones: the year and progress ride along under the nav while the route scrolls */}
            <div className="route-sticky sticky top-[var(--nav-h,64px)] z-10 -mx-5 mt-8 flex items-end gap-4 px-5 py-3 md:hidden" aria-hidden="true">
              {yearBlock}
            </div>

            <ol ref={list} className="relative mt-6 md:mt-10">
              <svg ref={svg} className="pointer-events-none absolute top-0 left-0 overflow-visible" aria-hidden="true">
                <path ref={base} fill="none" stroke="var(--contour-strong)" strokeWidth="1" />
                <path ref={draw} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
                <circle ref={head} r="4.5" className="route-head" />
              </svg>
              {TIMELINE.map((e, i) => (
                <li key={i} className="route-st absolute text-center">
                  <span className="route-mark mx-auto block" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 20 20">
                      <circle className="route-ring" cx="10" cy="10" r="7.5" />
                      <circle className="route-dot" cx="10" cy="10" r="3" />
                    </svg>
                  </span>
                  <p className="lettering mt-3 text-[0.82rem] text-soft">
                    <time>
                      {e.month} {e.year}
                    </time>
                  </p>
                  <p className="route-act mt-1 text-[0.95rem] leading-snug text-balance md:text-[1rem]">{e.activity}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
      <p className="mt-6 text-sm text-soft">
        <span className="lettering text-ink">Fig. 5</span>&ensp;Traverse, {TIMELINE[0]?.year} to {TIMELINE.at(-1)?.year}.
      </p>
    </section>
  );
}
