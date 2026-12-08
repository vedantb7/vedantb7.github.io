import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, Outlet, useLocation } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./styles/global.css";
import Nav from "./components/Nav";
import ContourField from "./components/ContourField";
import SceneField from "./components/SceneField";
import GlowCursor from "./components/GlowCursor";
import StationCursor from "./components/StationCursor";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ProjectPage from "./pages/ProjectPage";
import NotFound from "./pages/NotFound";
import { ScrollTrigger, scrollToTarget, startSmoothScroll } from "./lib/motion";
import { useInteractions } from "./lib/interactions";

function Layout() {
  const { pathname, hash } = useLocation();
  useInteractions(pathname);

  useEffect(() => {
    startSmoothScroll();
  }, []);

  // New page: start at the top (or at the section in the hash), then re-measure triggers.
  useEffect(() => {
    scrollToTarget(0, true);
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
      if (hash) scrollToTarget(hash);
    }, 60);
    return () => window.clearTimeout(id);
  }, [pathname, hash]);

  return (
    <>
      {pathname === "/" ? <SceneField key="scenes" /> : <ContourField key="contours" />}
      <GlowCursor />
      <Nav />
      <Outlet />
      <StationCursor />
    </>
  );
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/projects", element: <Projects /> },
      { path: "/projects/:slug", element: <ProjectPage /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
