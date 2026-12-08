import { Link, useParams } from "react-router";
import Footer from "../components/Footer";
import NotFound from "./NotFound";
import { PROJECTS, findProject } from "../data/projects";
import { SITE } from "../data/site";
import { useMeta } from "../lib/meta";

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mt-14">
      <h2 className="lettering text-xl font-bold">{title}</h2>
      <ul className="mt-5 border-t border-[color-mix(in_srgb,var(--ink)_25%,transparent)]">
        {items.map((it) => (
          <li key={it} className="flex gap-4 border-b border-[color-mix(in_srgb,var(--ink)_25%,transparent)] py-3">
            <span aria-hidden="true" className="mt-[0.7em] h-px w-4 shrink-0 bg-accent" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function ProjectPage() {
  const { slug = "" } = useParams();
  const project = findProject(slug);
  useMeta(
    project ? `${project.title} | ${SITE.name}` : `Not found | ${SITE.name}`,
    project ? project.summary : "This page does not exist.",
    `/projects/${slug}`,
  );
  if (!project) return <NotFound />;

  const i = PROJECTS.indexOf(project);
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];

  return (
    <>
      <main id="main" className="mx-auto max-w-[1440px] px-5 pt-28 pb-24 md:px-10 md:pt-36">
        <Link to="/projects" className="btn mb-10 py-2 text-sm" viewTransition>
          <svg width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
            <path d="M17 5H1M5 1 1 5l4 4" />
          </svg>
          Back to all projects
        </Link>
        <h1 className="display text-[clamp(2.25rem,6vw,5.25rem)] [overflow-wrap:anywhere]">{project.title}</h1>
        <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-20">
          <div>
            <p className="text-[1.2rem] leading-snug">{project.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {project.links.live && (
                <a href={project.links.live} target="_blank" rel="noopener" className="btn btn-accent">
                  Open live site
                </a>
              )}
              {project.links.repo && (
                <a href={project.links.repo} target="_blank" rel="noopener" className={`btn ${project.links.live ? "" : "btn-accent"}`}>
                  View source on GitHub
                </a>
              )}
              {project.links.more?.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noopener" className="btn">
                  {l.label}
                </a>
              ))}
            </div>
          </div>
          <figure>
            <div className="plate-frame">
              <img
                src={project.thumbnail}
                alt={project.thumbnailAlt ?? `Screenshot of ${project.title}`}
                width={1200}
                height={800}
                className="aspect-[3/2] w-full object-cover"
                style={{ viewTransitionName: `shot-${project.slug}` }}
              />
            </div>
            <figcaption className="mt-3 text-sm text-soft">
              <span className="lettering text-ink">Fig. {i + 1}</span>&ensp;{project.title}.
            </figcaption>
          </figure>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-14 md:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] md:gap-20">
        <div className="max-w-[70ch]">
          <section>
            <h2 className="lettering text-xl font-bold">Overview</h2>
            <div className="mt-5 space-y-4 text-[1.1rem]">
              {project.overview.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </section>
          <List title="Features" items={project.features} />
          {project.results?.length ? <List title="Results" items={project.results} /> : null}
        </div>
        {/* Title block: the project's spec sheet, as on a drawing */}
        <aside aria-label="Project details" className="md:sticky md:top-28 md:self-start">
          <dl className="border border-[color-mix(in_srgb,var(--ink)_35%,transparent)] text-[0.95rem]">
            {[
              ["Project", project.title],
              ["Area", project.category],
              ["Year", project.year],
              ["Built with", project.tags.join(", ")],
              ["Figure", `Fig. ${i + 1} of ${PROJECTS.length}`],
            ].map(([k, v], n) => (
              <div key={k} className={`grid grid-cols-[7.5rem_1fr] ${n ? "border-t border-[color-mix(in_srgb,var(--ink)_35%,transparent)]" : ""}`}>
                <dt className="border-r border-[color-mix(in_srgb,var(--ink)_35%,transparent)] px-4 py-3 text-soft">{k}</dt>
                <dd className={`px-4 py-3 ${n === 0 ? "lettering font-bold" : ""}`}>{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
        </div>

        <nav aria-label="More projects" className="mt-24 grid grid-cols-2 border-t border-ink pt-6">
          <Link to={`/projects/${prev.slug}`} className="no-underline hover:underline" viewTransition>
            <span className="block text-sm text-soft">Previous</span>
            <span className="lettering text-lg font-bold">{prev.title}</span>
          </Link>
          <Link to={`/projects/${next.slug}`} className="text-right no-underline hover:underline" viewTransition>
            <span className="block text-sm text-soft">Next</span>
            <span className="lettering text-lg font-bold">{next.title}</span>
          </Link>
        </nav>
      </main>
      <Footer sheet={project.title} />
    </>
  );
}
