import { SITE } from "../data/site";

/** Title block, as on the corner of a drawing sheet. */
export default function Footer({ sheet }: { sheet: string }) {
  const cell = "border-[color-mix(in_srgb,var(--ink)_35%,transparent)] px-4 py-3";
  return (
    <footer className="mx-auto max-w-[1440px] px-5 pb-10 md:px-10">
      <div className="grid grid-cols-2 border border-[color-mix(in_srgb,var(--ink)_35%,transparent)] text-sm md:grid-cols-4">
        <div className={`${cell} col-span-2 border-b md:col-span-1 md:border-r md:border-b-0`}>
          <span className="lettering font-bold">{SITE.name}</span>
        </div>
        <div className={`${cell} border-r text-soft`}>Sheet: {sheet}</div>
        <div className={`${cell} text-soft md:border-r`}>© {new Date().getFullYear()}</div>
        <div className={`${cell} col-span-2 flex gap-5 border-t py-0 md:col-span-1 md:border-t-0`}>
          <a href={SITE.github} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center">
            GitHub
          </a>
          <a href={SITE.linkedin} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center">
            LinkedIn
          </a>
          <a href={`mailto:${SITE.email}`} className="inline-flex min-h-11 items-center">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
