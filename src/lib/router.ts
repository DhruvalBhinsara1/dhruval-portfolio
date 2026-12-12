import { useEffect, useState } from "react";

export type AppRoute = "/" | "/projects" | "/resume";

const ROUTE_CHANGE_EVENT = "app:routechange";

export function normalizeRoute(pathname: string, hash = ""): AppRoute {
  if (hash === "#/more") return "/projects";
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/projects") return "/projects";
  if (clean === "/resume") return "/resume";
  return "/";
}

export function getCurrentRoute(): AppRoute {
  if (typeof window === "undefined") return "/";
  return normalizeRoute(window.location.pathname, window.location.hash);
}

export function scrollToSection(id: string) {
  let attempts = 0;
  const scroll = () => {
    const el = document.getElementById(id);
    if (el) {
      const top = Math.max(el.getBoundingClientRect().top + window.scrollY - 24, 0);
      window.scrollTo({ top, behavior: "smooth" });
      return;
    }
    if (attempts < 30) {
      attempts += 1;
      window.requestAnimationFrame(scroll);
    }
  };
  scroll();
}

export function navigate(to: AppRoute, sectionId?: string) {
  const current = getCurrentRoute();
  if (current !== to || window.location.hash) {
    window.history.pushState({}, "", to);
    window.dispatchEvent(new Event(ROUTE_CHANGE_EVENT));
  }

  if (sectionId) {
    window.setTimeout(() => scrollToSection(sectionId), current === to ? 0 : 60);
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

export function goSection(id: string) {
  if (id === "home") {
    navigate("/");
    return;
  }
  navigate("/", id);
}

export function useRoute(): AppRoute {
  const [route, setRoute] = useState<AppRoute>(getCurrentRoute);

  useEffect(() => {
    // Normalize legacy #/more hash URLs on initial load
    if (window.location.hash === "#/more") {
      window.history.replaceState({}, "", "/projects");
    }

    const sync = () => setRoute(getCurrentRoute());
    window.addEventListener("popstate", sync);
    window.addEventListener(ROUTE_CHANGE_EVENT, sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener(ROUTE_CHANGE_EVENT, sync);
    };
  }, []);

  return route;
}
