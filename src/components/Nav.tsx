import { Link, useLocation, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { SITE } from "../data/site";
import { useTheme } from "../lib/theme";
import { scrollToTarget } from "../lib/motion";

const SECTIONS = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

function ThemeToggle() {
  const [theme, toggle] = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[color-mix(in_srgb,var(--ink)_35%,transparent)] transition-colors hover:border-accent"
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        {theme === "dark" ? (
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
          </>
        )}
      </svg>
    </button>
  );
}

export default function Nav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const goSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    if (pathname === "/") scrollToTarget(`#${id}`);
    else navigate(`/#${id}`);
  };

  return (
    <div
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? "border-b border-[color-mix(in_srgb,var(--ink)_18%,transparent)] bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] backdrop-blur-md" : ""
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:bg-bg focus:px-3 focus:py-2">
        Skip to content
      </a>
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-10">
        <Link to="/" className="lettering text-xl font-bold no-underline" aria-label={`${SITE.initials}, ${SITE.name}, home`}>
          {SITE.initials}
        </Link>
        <div className="flex items-center gap-1 md:gap-6">
          <ul className="hidden items-center gap-6 md:flex">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`/#${s.id}`} onClick={goSection(s.id)} className="text-[0.95rem] no-underline hover:underline">
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                to="/projects"
                className={`text-[0.95rem] no-underline hover:underline ${pathname.startsWith("/projects") ? "underline" : ""}`}
              >
                All projects
              </Link>
            </li>
          </ul>
          <Link to="/projects" className="mr-3 text-[0.95rem] no-underline md:hidden">
            Projects
          </Link>
          <ThemeToggle />
        </div>
      </nav>
    </div>
  );
}
