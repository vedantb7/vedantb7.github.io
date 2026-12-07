import { Link } from "react-router";
import { SKILL_GROUPS } from "../data/skills";
import { PROJECTS } from "../data/projects";

const titleOf = (slug: string) => PROJECTS.find((p) => p.slug === slug)?.title ?? slug;

function UsedIn({ slugs }: { slugs?: string[] }) {
  if (!slugs?.length)
    return (
      <>
        <span aria-hidden="true">–</span>
        <span className="sr-only">No listed project</span>
      </>
    );
  return (
    <>
      {slugs.map((slug, k) => (
        <span key={slug}>
          {k > 0 && ", "}
          <Link to={`/projects/${slug}`} className="text-ink">
            {titleOf(slug)}
          </Link>
        </span>
      ))}
    </>
  );
}

/** FIG. 4: skills listed as a bill of materials, each part linked to where it was used. */
export default function BillOfMaterials() {
  let item = 0;
  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-20">
        <div>
          <h2 id="skills-title" className="section-title">
            Skills and tools
          </h2>
          <p className="measure mt-5 text-soft">The parts list behind the projects. Where a part was used in a project, the project is linked; a dash means no listed project uses it yet.</p>
          <p className="mt-6 text-sm text-soft">
            <span className="lettering text-ink">Fig. 4</span>&ensp;Bill of materials.
          </p>
        </div>

        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Skills grouped as programming, tools and security, with the projects that use each</caption>
          <thead>
            <tr className="border-b border-ink text-sm text-soft">
              <th scope="col" className="w-14 py-3 font-normal">Item</th>
              <th scope="col" className="py-3 font-normal">Part</th>
              <th scope="col" className="hidden py-3 font-normal sm:table-cell">Used in</th>
            </tr>
          </thead>
          {SKILL_GROUPS.map((g) => (
            <tbody key={g.name}>
              <tr>
                <th scope="rowgroup" colSpan={3} className="lettering pt-8 pb-2 text-left text-lg font-bold">
                  {g.name}
                </th>
              </tr>
              {g.skills.map((s) => {
                item += 1;
                return (
                  <tr
                    key={s.name}
                    className="group border-t border-[color-mix(in_srgb,var(--ink)_18%,transparent)] transition-colors hover:bg-[color-mix(in_srgb,var(--accent)_8%,transparent)]"
                  >
                    <td className="py-3 pr-4 text-sm text-soft tabular-nums group-hover:text-accent">{String(item).padStart(2, "0")}</td>
                    <td className="py-3 pr-4 text-[1.05rem]">
                      {s.name}
                      <div className="mt-1 text-[0.9rem] text-soft sm:hidden">
                        <UsedIn slugs={s.usedIn} />
                      </div>
                    </td>
                    <td className="hidden py-3 text-[0.95rem] text-soft sm:table-cell">
                      <UsedIn slugs={s.usedIn} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          ))}
        </table>
      </div>
    </section>
  );
}
