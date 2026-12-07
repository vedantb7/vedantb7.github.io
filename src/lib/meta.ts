import { useEffect } from "react";
import { SITE } from "../data/site";

/** Keeps title, description and canonical in step with the route. */
export function useMeta(title: string, description: string, path: string) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", SITE.url + path);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", SITE.url + path);
  }, [title, description, path]);
}
