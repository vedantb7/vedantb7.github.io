import { SITE } from "../data/site";

/** FIG. 3: bio, photo plate and quote. */
export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36">
      <div className="grid grid-cols-1 items-start gap-14 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-20">
        <div>
          <h2 id="about-title" className="section-title">
            About me
          </h2>
          <div className="measure mt-8 space-y-5 text-[1.125rem]">
            {SITE.bio.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <blockquote className="mt-14 max-w-[30ch] border-t border-[color-mix(in_srgb,var(--ink)_30%,transparent)] pt-6">
            <p className="lettering text-[clamp(1.3rem,2.2vw,1.75rem)] leading-snug">“{SITE.quote}”</p>
          </blockquote>
        </div>
        <figure className="md:mt-24">
          <div className="plate-frame">
            <img src="/img/photo.webp" alt="Portrait of Vedant Bondekar" width={675} height={1430} loading="lazy" className="aspect-[4/5] w-full object-cover object-top" />
          </div>
          <figcaption className="mt-3 text-sm text-soft">
            <span className="lettering text-ink">Fig. 3</span>&ensp;{SITE.name}, {SITE.study}.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
