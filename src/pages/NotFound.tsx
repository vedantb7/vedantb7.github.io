import { Link } from "react-router";
import Footer from "../components/Footer";
import { SITE } from "../data/site";
import { useMeta } from "../lib/meta";

export default function NotFound() {
  useMeta(`Not found | ${SITE.name}`, "This page does not exist.", "/404");
  return (
    <>
      <main id="main" className="mx-auto flex min-h-[80svh] max-w-[1440px] flex-col justify-center px-5 pt-28 md:px-10">
        <h1 className="display text-[clamp(2.5rem,6vw,5rem)]">No sheet here.</h1>
        <p className="measure mt-5 text-soft">This page doesn't exist. It may have moved when the site was redrawn.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" viewTransition className="btn btn-accent">
            Go to the home page
          </Link>
          <Link to="/projects" viewTransition className="btn">
            See all projects
          </Link>
        </div>
      </main>
      <Footer sheet="Not found" />
    </>
  );
}
