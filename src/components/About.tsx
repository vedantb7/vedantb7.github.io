import { useLayoutEffect, useRef } from "react";
import { SITE } from "../data/site";
import { prefersReducedMotion, ScrollTrigger } from "../lib/motion";

const GLYPHS = "0123456789abcdef";
const HIGHLIGHT = ["find", "out", "how", "they", "work."];
const scramble = (w: string) => w.replace(/[^\s]/g, () => GLYPHS[(Math.random() * 16) | 0]);

// The opening sentence becomes the statement; the rest of the bio sits beneath it.
const [first, ...restOfFirst] = SITE.bio[0].split(/(?<=\.)\s+/);
const STATEMENT = first.split(" ");
const BODY = [restOfFirst.join(" "), ...SITE.bio.slice(1)].filter(Boolean);

/**
 * FIG. 3: the opening sentence is set large and arrives as ciphertext; it
 * decrypts word by word as the reader scrolls past, the key phrase resolving
 * in accent. Photo and quote stay pinned beside it. Under reduced motion the
 * sentence is plain text.
 */
export default function About() {
  const root = useRef<HTMLElement>(null);
  const statement = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !statement.current) return;
    const words = Array.from(statement.current.querySelectorAll<HTMLElement>(".cw"));
    const ciphers = words.map((w) => w.querySelector<HTMLElement>(".cw-cipher")!);
    const fixed = STATEMENT.map(scramble); // stable cipher for words not reached yet
    let shown = -1, progress = 0, visible = false;
    const FRONT = 3; // words scrambling at the decrypt front

    const paint = () => {
      const n = Math.floor(progress * (STATEMENT.length + FRONT));
      words.forEach((w, i) => {
        const plain = i < n - FRONT;
        const front = !plain && i < n;
        w.classList.toggle("is-plain", plain);
        w.classList.toggle("is-front", front);
        if (!plain) ciphers[i].textContent = front ? scramble(STATEMENT[i]) : fixed[i];
      });
      shown = n;
    };
    statement.current.classList.add("armed");
    paint();

    const st = ScrollTrigger.create({
      trigger: statement.current,
      start: "top 82%",
      end: "bottom 62%",
      onUpdate: (self) => {
        progress = self.progress;
        paint();
      },
      onToggle: (self) => (visible = self.isActive),
    });
    // keep the decrypt front flickering while it is on screen
    const flicker = window.setInterval(() => {
      if (visible && shown >= 0 && progress < 1) paint();
    }, 90);
    const el = statement.current;
    return () => {
      el.classList.remove("armed");
      st.kill();
      window.clearInterval(flicker);
    };
  }, []);

  return (
    <section ref={root} id="about" aria-labelledby="about-title" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36">
      <div className="grid grid-cols-1 items-start gap-14 md:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] md:gap-20">
        <div>
          <h2 id="about-title" className="section-title">
            About me
          </h2>
          <p ref={statement} className="about-statement mt-10 md:mt-12">
            <span className="sr-only">{first}</span>
            <span aria-hidden="true">
              {STATEMENT.map((w, i) => (
                <span key={i}>
                  <span className={`cw${HIGHLIGHT.includes(w) ? " cw-hi" : ""}`}>
                    <span className="cw-plain">{w}</span>
                    <span className="cw-cipher">{w}</span>
                  </span>{" "}
                </span>
              ))}
            </span>
          </p>
          <div className="mt-12 grid max-w-[780px] gap-x-10 gap-y-6 text-soft md:grid-cols-2">
            {BODY.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
        <figure className="m-0 md:sticky md:top-28 md:mt-4">
          <div className="plate-frame">
            <img src="/img/photo.webp" alt="Portrait of Vedant Bondekar" width={900} height={1200} loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </div>
          <figcaption className="mt-3 text-sm text-soft">
            <span className="lettering text-ink">Fig. 3</span>&ensp;{SITE.name}, {SITE.study}.
          </figcaption>
          <blockquote className="about-quote mt-9 border-t border-[color-mix(in_srgb,var(--ink)_30%,transparent)] pt-6">
            <p className="lettering text-[clamp(1.15rem,1.7vw,1.45rem)] leading-snug">“{SITE.quote}”</p>
          </blockquote>
        </figure>
      </div>
    </section>
  );
}
