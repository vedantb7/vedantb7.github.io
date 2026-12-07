import { useSearchParams } from "react-router";
import Plate from "../components/Plate";
import Footer from "../components/Footer";
import { PROJECTS } from "../data/projects";
import { SITE } from "../data/site";
import { useMeta } from "../lib/meta";

const CATEGORIES = [...new Set(PROJECTS.map((p) => p.category))];
const TAGS = [...new Set(PROJECTS.flatMap((p) => p.tags))].sort((a, b) => a.localeCompare(b));

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const category = params.get("category");
  const tag = params.get("tag");
  useMeta(`Projects | ${SITE.name}`, `All projects by ${SITE.name}: systems, security, databases and full-stack web.`, "/projects");

  const shown = PROJECTS.filter((p) => (!category || p.category === category) && (!tag || p.tags.includes(tag)));
  const set = (key: "category" | "tag", value: string | null) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <main id="main" className="mx-auto max-w-[1440px] px-5 pt-32 pb-24 md:px-10 md:pt-40">
        <h1 className="display text-[clamp(2.5rem,6vw,5rem)]">Projects</h1>
        <p className="measure mt-5 text-soft">Everything I've built so far. Filter by area or by the tools used.</p>

        <div className="mt-12 space-y-5">
          <div role="group" aria-label="Filter by area" className="flex flex-wrap gap-2">
            <button type="button" className="chip" aria-pressed={!category} onClick={() => set("category", null)}>
              All areas
            </button>
            {CATEGORIES.map((c) => (
              <button key={c} type="button" className="chip" aria-pressed={category === c} onClick={() => set("category", category === c ? null : c)}>
                {c}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Filter by tool" className="flex flex-wrap gap-2">
            {TAGS.map((t) => (
              <button key={t} type="button" className="chip text-[0.8rem]" aria-pressed={tag === t} onClick={() => set("tag", tag === t ? null : t)}>
                {t}
              </button>
            ))}
          </div>
          <p role="status" className="text-sm text-soft">
            Showing {shown.length} of {PROJECTS.length}
          </p>
        </div>

        {shown.length ? (
          <div className="mt-14 grid grid-cols-1 gap-x-16 gap-y-20 md:grid-cols-2">
            {shown.map((p) => (
              <Plate key={p.slug} project={p} fig={`${PROJECTS.indexOf(p) + 1}`} />
            ))}
          </div>
        ) : (
          <div className="mt-14 border border-dashed border-[color-mix(in_srgb,var(--ink)_40%,transparent)] p-10">
            <p>No project matches both filters.</p>
            <button
              type="button"
              className="btn mt-5"
              onClick={() => setParams(new URLSearchParams(), { replace: true, preventScrollReset: true })}
            >
              Clear filters
            </button>
          </div>
        )}
      </main>
      <Footer sheet="Projects" />
    </>
  );
}
