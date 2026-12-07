import { useState } from "react";
import { SITE } from "../data/site";

export default function Contact() {
  const [status, setStatus] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setStatus("Email copied");
    } catch {
      setStatus("Couldn't copy. Select the address above instead.");
    }
    window.setTimeout(() => setStatus(""), 2600);
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-[1440px] px-5 pt-24 pb-20 md:px-10 md:pt-36">
      <h2 id="contact-title" className="section-title">
        Get in touch
      </h2>
      <p className="measure mt-5 text-soft">Email is the fastest way to reach me. I'm also on GitHub and LinkedIn.</p>
      <a
        href={`mailto:${SITE.email}`}
        className="display mt-10 inline-block text-[clamp(1.5rem,5.2vw,4.5rem)] no-underline hover:text-accent"
      >
        {SITE.email.split("@")[0]}
        <wbr />@{SITE.email.split("@")[1]}
      </a>
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <button type="button" onClick={copy} className="btn btn-accent">
          Copy email
        </button>
        <a href={`mailto:${SITE.email}`} className="btn">
          Open mail app
        </a>
        <a href={SITE.github} target="_blank" rel="noopener" className="btn">
          GitHub
        </a>
        <a href={SITE.linkedin} target="_blank" rel="noopener" className="btn">
          LinkedIn
        </a>
        <span role="status" aria-live="polite" className="text-sm text-accent">
          {status}
        </span>
      </div>
    </section>
  );
}
