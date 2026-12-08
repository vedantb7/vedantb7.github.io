import { Link, useLocation, useNavigate } from "react-router";
import { useEffect, useRef, useState } from "react";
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
      className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[color-mix(in_srgb,var(--ink)_35%,transparent)] transition-colors hover:border-accent"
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

const TRACKED = ["top", "work", "about", "skills", "journey", "contact"];

/** The home section in view, so its nav link can be marked. */
function useSection(pathname: string) {
  const [section, setSection] = useState("top");
  useEffect(() => {
    if (pathname !== "/") return;
    let raf = 0;
    const read = () => {
      raf = 0;
      let cur = "top";
      for (const id of TRACKED) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = id;
      }
      setSection(cur);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);
  return pathname === "/" ? section : "";
}

export default function Nav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const section = useSection(pathname);

  // slide away on scroll down, back on scroll up; stay put near the top, with the menu open, or while focused
  useEffect(() => {
    let lastY = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      const focused = bar.current?.contains(document.activeElement);
      setScrolled(y > 24);
      // compare against the last turning point, not the last event: smooth scrolling
      // moves a few pixels per event, which would never cross a per-event threshold
      if (y < 120 || open || focused) {
        setHidden(false);
        lastY = y;
      } else if (Math.abs(y - lastY) > 8) {
        setHidden(y > lastY);
        lastY = y;
      }
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [open]);
  useEffect(() => setHidden(false), [pathname]);
  // sticky things below the nav follow it up and down
  useEffect(() => {
    document.documentElement.style.setProperty("--nav-h", hidden ? "0px" : "64px");
  }, [hidden]);

  // phone menu: close on route change, Escape, or a tap outside
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panel.current?.contains(t) && !menuBtn.current?.contains(t)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const goSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    if (pathname === "/") scrollToTarget(`#${id}`);
    else navigate(`/#${id}`, { viewTransition: true });
  };

  return (
    <div ref={bar} className={`site-nav fixed inset-x-0 top-0 z-50 ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""} ${hidden ? "is-hidden" : ""}`} onFocus={() => setHidden(false)}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:bg-bg focus:px-3 focus:py-2">
        Skip to content
      </a>
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-10">
        <Link to="/" viewTransition className="nav-mark" aria-label={`${SITE.initials}, ${SITE.name}, home`}>
          {SITE.initials}
        </Link>
        <div className="flex items-center gap-1 md:gap-6">
          <ul className="hidden items-center gap-6 md:flex">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`/#${s.id}`}
                  onClick={goSection(s.id)}
                  className="nav-link"
                  aria-current={section === s.id ? "location" : undefined}
                >
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <Link to="/projects" viewTransition className="nav-chip" aria-current={pathname.startsWith("/projects") ? "page" : undefined}>
                All projects
              </Link>
            </li>
          </ul>
          <button
            ref={menuBtn}
            type="button"
            className="menu-btn md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="menu-icon" aria-hidden="true">
              <span />
              <span />
            </span>
            {open ? "Close" : "Menu"}
          </button>
          <ThemeToggle />
        </div>
      </nav>
      <div ref={panel} id="mobile-menu" className="mobile-menu md:hidden" data-open={open} hidden={!open}>
        <ul className="mx-auto max-w-[1440px] px-5 pt-2 pb-6">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a href={`/#${s.id}`} onClick={goSection(s.id)}>
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <Link to="/projects" viewTransition aria-current={pathname.startsWith("/projects") ? "page" : undefined}>
              All projects
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
