export const githubOrgUrl = "https://github.com/Rimal-Tech";
export const githubRepoUrl = "https://github.com/Rimal-Tech/Rimal-Tech";

// Sections of the home page, in order. The ids double as link targets.
export const pageSections = [
  "top",
  "about",
  "offerings",
  "gallery",
  "upcoming",
  "contribute",
] as const;

// `components` is the second half of the pinned "offerings" section.
export const navLinks = [
  { key: "home", target: "top", section: "top" },
  { key: "gallery", target: "gallery", section: "gallery" },
  { key: "components", target: "components", section: "offerings" },
  { key: "upcoming", target: "upcoming", section: "upcoming" },
  { key: "about", target: "about", section: "about" },
] as const;

export const gallerySections = [
  "hero",
  "navbar",
  "buttons",
  "links",
  "cards",
  "animations",
  "forms",
  "footer",
] as const;

export type GallerySection = (typeof gallerySections)[number];

// Temporary: the section pages do not exist yet, so links lead to the section
// card on the home page. Point this at `/gallery/${section}` once they do.
export function gallerySectionTarget(section: GallerySection) {
  return `gallery-${section}`;
}

// Every component a visitor can operate on the home page. The statistic counts
// this list, so keep it in step with components/previews.
export const liveComponents = [
  "layout switcher",
  "sliding tabs",
  "shine button",
  "fill button",
  "status button",
  "underline link",
  "highlight link",
  "arrow link",
  "tilt card",
  "reactive bars",
  "floating label field",
  "switch",
  "color picker",
  "corner slider",
  "direction toggle",
  "copy button",
] as const;

export const technologies = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Three.js",
  "GSAP",
  "Framer Motion",
  "Lenis",
  "React",
] as const;

export const upcomingProjects = ["templates", "themes", "icons"] as const;
