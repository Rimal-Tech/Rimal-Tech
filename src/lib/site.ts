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
  { key: "home", href: "/#top", section: "top" },
  { key: "gallery", href: "/#gallery", section: "gallery" },
  { key: "palettes", href: "/gallery/palettes", section: "palettes" },
  { key: "components", href: "/#components", section: "offerings" },
  { key: "upcoming", href: "/#upcoming", section: "upcoming" },
  { key: "about", href: "/#about", section: "about" },
] as const;

export const designSections = [
  "hero",
  "navbar",
  "buttons",
  "links",
  "cards",
  "animations",
  "forms",
  "footer",
] as const;
export type DesignSection = (typeof designSections)[number];

export const gallerySections = [...designSections, "palettes"] as const;
export type GallerySection = (typeof gallerySections)[number];

export function galleryHref(section: GallerySection) {
  return `/gallery/${section}`;
}

// Every component a visitor can operate on the home page. The statistic counts
// this list, so keep it in step with components/previews.
export const liveComponents = [
  "design switcher",
  "navbar switcher",
  "footer switcher",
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
  "palette picker",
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
