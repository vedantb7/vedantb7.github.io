import { Link } from "react-router";
import type { Project } from "../data/projects";

/** A project drawn as a figure plate: framed image, caption, figure reference. */
export default function Plate({ project, fig, priority = false }: { project: Project; fig: string; priority?: boolean }) {
  return (
    <article className="group">
      <Link to={`/projects/${project.slug}`} viewTransition className="block no-underline">
        <div className="plate-frame transition-colors duration-500 group-hover:border-accent">
          <div className="plate-tone aspect-[3/2] overflow-hidden">
            <img
              src={project.thumbnail}
              alt=""
              width={1200}
              height={800}
              loading={priority ? "eager" : "lazy"}
              decoding="async"
              className="plate-img h-full w-full object-cover"
              style={{ viewTransitionName: `shot-${project.slug}` }}
            />
          </div>
          <span aria-hidden="true" className="plate-sheen" />
          <span aria-hidden="true" className="plate-glow" />
        </div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <h3 className="lettering text-[clamp(1.4rem,2.2vw,1.9rem)] font-bold leading-tight group-hover:underline">{project.title}</h3>
          {/* leader: drops from the frame's corner tick, elbows in and lands on the figure reference */}
          <span className="lettering relative mt-1 shrink-0 pr-5 text-sm text-soft">
            Fig. {fig}
            <span aria-hidden="true" className="absolute right-[-6px] top-[calc(-1.5rem+6px)] h-[calc(1.5rem-6px+0.65em)] w-px bg-accent" />
            <span aria-hidden="true" className="absolute right-[-6px] top-[0.65em] h-px w-[14px] bg-accent" />
            <span aria-hidden="true" className="absolute right-[6px] top-[calc(0.65em-2px)] h-[5px] w-[5px] rounded-full bg-accent" />
          </span>
        </div>
      </Link>
      <p className="mt-2 max-w-[52ch] text-soft">{project.summary}</p>
      <p className="mt-3 text-sm">
        {project.category}, {project.year}
      </p>
      <ul className="mt-3 flex flex-wrap gap-2" aria-label="Built with">
        {project.tags.map((t) => (
          <li key={t} className="chip cursor-default">
            {t}
          </li>
        ))}
      </ul>
    </article>
  );
}
