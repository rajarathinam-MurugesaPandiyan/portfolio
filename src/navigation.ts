export const SECTION_ROUTES: Record<string, string> = {
  home: "/",
  service: "/services",
  skills: "/skills",
  experience: "/experience",
  project: "/projects",
  contact: "/contact",
  "cinder-ui-spotlight": "/projects/cinder-ui",
  "callora-spotlight": "/projects/callora",
  "tectriad-spotlight": "/projects/tectriad",
  "dev-dojo": "/dojo",
};

const ROUTE_TO_SECTION: Record<string, string> = Object.entries(
  SECTION_ROUTES,
).reduce<Record<string, string>>((acc, [sectionId, routePath]) => {
  acc[routePath] = sectionId;
  return acc;
}, {});

export const getRoutePath = (sectionId: string): string => {
  return SECTION_ROUTES[sectionId] || "/";
};

export const normalizePathname = (pathname: string): string => {
  if (!pathname || pathname === "/portfolio" || pathname === "/portfolio/") {
    return "/";
  }
  const withoutBase = pathname.startsWith("/portfolio/")
    ? pathname.slice("/portfolio".length)
    : pathname;
  return withoutBase.length > 1
    ? withoutBase.replace(/\/+$/, "").toLowerCase()
    : "/";
};

export const getSectionIdFromPath = (pathname: string): string | null => {
  const normalized = normalizePathname(pathname);
  return ROUTE_TO_SECTION[normalized] || null;
};

export const navigateToSection = (sectionId: string, updateUrl = true) => {
  if (typeof window === "undefined") return;

  if (updateUrl) {
    const nextPath = getRoutePath(sectionId);
    try {
      if (window.location.pathname !== nextPath) {
        window.history.pushState({ sectionId }, "", nextPath);
      }
    } catch {
      // Ignore history errors in restricted test environments
    }
  }

  if (sectionId === "home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const element = document.getElementById(sectionId);
  if (element) {
    const offset = 100;
    const elementPosition = element.getBoundingClientRect().top;
    window.scrollTo({
      top: elementPosition + window.scrollY - offset,
      behavior: "smooth",
    });
  }
};
