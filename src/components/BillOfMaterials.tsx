import { SKILL_GROUPS } from "../data/skills";

/** FIG. 4: skills as chip rows, one row per group. Independent of projects. */
export default function BillOfMaterials() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
      <h2 id="skills-title" className="section-title">
        Skills and tools
      </h2>
      <p className="measure mt-5 text-soft">Languages, tools and security kit I work with.</p>

      <dl className="skill-rows mt-12 border-t border-ink md:mt-16">
        {SKILL_GROUPS.map((g) => (
          <div key={g.name} className="skill-row grid grid-cols-1 gap-3 py-6 md:grid-cols-[200px_1fr] md:items-center md:gap-8 md:py-7">
            <dt className="lettering text-[0.95rem] text-accent">{g.name}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2.5" aria-label={g.name}>
                {g.skills.map((s) => (
                  <li key={s.name} className="skill-chip">
                    {s.name}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
