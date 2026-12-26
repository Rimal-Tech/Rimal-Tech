import type { Locale } from "@/i18n/routing";
import type messages from "../../messages/ar.json";
import { palettes } from "./palettes";
import type { DesignSection, GallerySection } from "./site";
import sizes from "./thumbnail-sizes.json";

// The designs of the gallery. Each one is a page of its own, with its own
// styles, in public/templates/<section>/<id>.html, and has a picture next to it
// made by `npm run thumbnails`. What it is made for is in messages, under
// Designs.<section>.<id>.

// Styles that feel alike share a filter.
export const styleFamilies = [
  "clean",
  "bold",
  "soft",
  "tech",
  "classic",
  "playful",
] as const;
export type StyleFamily = (typeof styleFamilies)[number];

export const modes = ["light", "dark"] as const;
export type Mode = (typeof modes)[number];

export type StyleName = keyof (typeof messages)["Designs"]["styles"];

export type Design = {
  id: string;
  name: Record<Locale, string>;
  style: StyleName;
  family: StyleFamily;
  mode: Mode;
  animated: boolean;
  language: Locale;
};

const design = (
  id: string,
  name: string | Record<Locale, string>,
  style: StyleName,
  family: StyleFamily,
  mode: Mode,
  { animated = true } = {},
): Design => ({
  id,
  name: typeof name === "string" ? { ar: name, en: name } : name,
  style,
  family,
  mode,
  animated,
  language: typeof name === "string" ? "en" : "ar",
});

export const designs = {
  hero: [
    design("seyula", { ar: "سيولة", en: "Seyula" }, "glass", "soft", "dark"),
    design("halden", "Halden", "minimal", "clean", "light"),
    design(
      "mulsaq",
      { ar: "ملصق", en: "Mulsaq" },
      "neubrutalism",
      "bold",
      "light",
    ),
    design("ondine", "Ondine", "luxury", "classic", "dark"),
    design("wejha", { ar: "وجهة", en: "Wejha" }, "bento", "clean", "light"),
    design("slime-courier", "Slime Courier", "pixel", "playful", "dark"),
    design(
      "riwaq",
      { ar: "رواق", en: "Riwaq" },
      "editorial",
      "classic",
      "light",
    ),
    design("nook", "Nook", "neumorphism", "soft", "light", { animated: false }),
    design("kaffa", { ar: "كفّة", en: "Kaffa" }, "colorBlock", "bold", "light"),
    design("backstop", "backstop", "terminal", "tech", "dark"),
    design(
      "farfoor",
      { ar: "فرفور", en: "Farfoor" },
      "clay",
      "playful",
      "light",
    ),
    design("overtone", "Overtone", "kinetic", "bold", "dark"),
    design("mawj", { ar: "موج", en: "Mawj" }, "retro", "playful", "light"),
    design("shiftwell", "Shiftwell", "saas", "clean", "light"),
    design("nadeem", { ar: "نديم", en: "Nadeem" }, "aurora", "tech", "dark"),
    design("sprig", "Sprig", "organic", "soft", "light"),
  ],
  navbar: [
    design("hush", "Hush", "dynamicIsland", "soft", "dark"),
    design("tabaq", { ar: "طبق", en: "Tabaq" }, "mobileApp", "clean", "light"),
    design(
      "suhail",
      { ar: "دار سهيل", en: "Dar Suhail" },
      "luxury",
      "classic",
      "dark",
    ),
    design("portside", "Portside", "corporate", "clean", "light", {
      animated: false,
    }),
    design("pip-and-moss", "Pip & Moss", "handcrafted", "playful", "light"),
    design(
      "suqoor",
      { ar: "نادي الصقور", en: "Suqoor FC" },
      "athletic",
      "bold",
      "dark",
    ),
    design("quarry", "Quarry", "darkTech", "tech", "dark", { animated: false }),
    design(
      "noor",
      { ar: "نور حداد", en: "Noor Haddad" },
      "glass",
      "soft",
      "light",
    ),
    design("hall-nine", "Hall Nine", "brutalism", "bold", "light", {
      animated: false,
    }),
    design(
      "zawya",
      { ar: "زاوية", en: "Zawya" },
      "boutique",
      "classic",
      "light",
    ),
    design("dial-up", "Dial-Up Records", "nineties", "playful", "light", {
      animated: false,
    }),
    design("masar", { ar: "مسار", en: "Masar" }, "dashboard", "tech", "light"),
  ],
  buttons: [
    design("parcelly", "Parcelly", "store", "clean", "light"),
    design(
      "intaliq",
      { ar: "انطلق", en: "Intaliq" },
      "athletic",
      "bold",
      "dark",
    ),
    design("dewdrop", "Dewdrop", "glass", "soft", "dark"),
    design("nabd", { ar: "نبض", en: "Nabd" }, "dashboard", "tech", "light"),
    design("maison-orme", "Maison Orme", "luxury", "classic", "dark"),
    design("gumdrop", "Gumdrop", "clay", "playful", "light"),
    design("tamam", { ar: "تمام", en: "Tamam" }, "saas", "clean", "light"),
    design("thudd", "Thudd", "neubrutalism", "bold", "light"),
    design("nafas", { ar: "نَفَس", en: "Nafas" }, "neumorphism", "soft", "light"),
    design("liftoff", "Liftoff", "darkTech", "tech", "dark"),
    design(
      "warraq",
      { ar: "ورّاق", en: "Warraq" },
      "waxSeal",
      "classic",
      "light",
    ),
    design(
      "arkade",
      { ar: "أركيد", en: "Arkade" },
      "arcade",
      "playful",
      "dark",
    ),
  ],
  links: [
    design("bigmouth", "Bigmouth", "colorBlock", "bold", "light"),
    design("ghaim", { ar: "غيم", en: "Ghaim" }, "aurora", "soft", "dark"),
    design("folio", "Folio", "editorial", "classic", "light"),
    design(
      "daleel",
      { ar: "دليل", en: "Daleel" },
      "mobileApp",
      "clean",
      "light",
    ),
    design("webring", "Gerald’s Kite Page", "nineties", "playful", "light"),
    design("rabit", { ar: "رابط", en: "Rabit" }, "dashboard", "tech", "light"),
    design("ledgerline", "Ledgerline", "minimal", "clean", "light"),
    design("wathba", { ar: "وثبة", en: "Wathba" }, "athletic", "bold", "dark"),
    design("petal-post", "Petal Post", "handcrafted", "soft", "light"),
    design("manpage", "manpage", "terminal", "tech", "dark"),
    design("hibr", { ar: "حبر", en: "Hibr" }, "ink", "classic", "dark"),
    design(
      "natnat",
      { ar: "نطنط", en: "Natnat" },
      "stickers",
      "playful",
      "light",
    ),
  ],
  cards: [
    design("rihla", { ar: "رحلة", en: "Rihla" }, "store", "clean", "light"),
    design("lull", "Lull", "glass", "soft", "dark"),
    design("critterdex", "Critterdex", "holographic", "playful", "light"),
    design("dawri", { ar: "الدوري", en: "Dawri" }, "athletic", "bold", "dark"),
    design("orbit", "Orbit", "darkTech", "tech", "dark"),
    design(
      "dar-aloud",
      { ar: "دار العود", en: "Dar Al-Oud" },
      "luxury",
      "classic",
      "dark",
    ),
    design("loftly", "Loftly", "saas", "clean", "light"),
    design("mazaj", { ar: "مزاج", en: "Mazaj" }, "pastel", "soft", "light"),
    design("kickflip", "Kickflip", "neubrutalism", "bold", "light"),
    design(
      "hassala",
      { ar: "حصّالة", en: "Hassala" },
      "fintech",
      "tech",
      "light",
    ),
    design("verso", "Verso", "editorial", "classic", "light"),
    design("wasfa", { ar: "وصفة", en: "Wasfa" }, "cartoon", "playful", "light"),
  ],
  animations: [
    design(
      "naqsh",
      { ar: "نقش", en: "Naqsh" },
      "islamicGeometry",
      "classic",
      "light",
    ),
    design("bouncehouse", "Bouncehouse", "cartoon", "playful", "light"),
    design("tesser", "Tesser", "darkTech", "tech", "dark"),
    design(
      "masrah",
      { ar: "مسرح الباب", en: "Masrah Al-Bab" },
      "theatre",
      "bold",
      "dark",
    ),
    design("murmur", "Murmur", "generative", "soft", "dark"),
    design("namaa", { ar: "نَماء", en: "Namaa" }, "dataStory", "clean", "light"),
    design("overture", "Overture", "luxury", "classic", "dark"),
    design(
      "qitar",
      { ar: "قطار النوم", en: "Qitar" },
      "storybook",
      "playful",
      "light",
    ),
    design("quake", "Quake", "kinetic", "bold", "light"),
    design(
      "mersal",
      { ar: "مرسال", en: "Mersal" },
      "microInteraction",
      "tech",
      "light",
    ),
    design("zebda", { ar: "زبدة", en: "Zebda" }, "liquid", "soft", "light"),
    design("halyard", "Halyard", "minimal", "clean", "light"),
  ],
  forms: [
    design("moonlit", "Moonlit", "glass", "soft", "dark"),
    design("madfoo", { ar: "مدفوع", en: "Madfoo" }, "fintech", "tech", "light"),
    design("slice-club", "Slice Club", "cartoon", "playful", "light"),
    design(
      "leen",
      { ar: "عيادة لين", en: "Leen Clinic" },
      "mobileApp",
      "clean",
      "light",
    ),
    design("hadeed", { ar: "حديد", en: "Hadeed" }, "athletic", "bold", "dark"),
    design(
      "june-and-tobias",
      "June & Tobias",
      "stationery",
      "classic",
      "light",
    ),
    design("northdesk", "Northdesk", "saas", "clean", "light"),
    design("gharsa", { ar: "غرسة", en: "Gharsa" }, "organic", "soft", "light"),
    design("stacktrace", "stacktrace", "terminal", "tech", "dark"),
    design(
      "shillati",
      { ar: "شلّتي", en: "Shillati" },
      "clay",
      "playful",
      "light",
    ),
    design("shoutbox", "Shoutbox", "brutalism", "bold", "light"),
    design("katib", { ar: "كاتب", en: "Katib" }, "literary", "classic", "dark"),
  ],
  footer: [
    design("ghafwa", { ar: "غفوة", en: "Ghafwa" }, "pastel", "soft", "light"),
    design("offcut", "Offcut", "bigType", "bold", "light"),
    design(
      "rahhal",
      { ar: "رحّال", en: "Rahhal" },
      "departures",
      "playful",
      "dark",
    ),
    design("tidepool", "Tidepool", "underwater", "soft", "dark"),
    design(
      "hamish",
      { ar: "دار الهامش", en: "Dar Al-Hamish" },
      "bookIndex",
      "classic",
      "light",
      { animated: false },
    ),
    design("big-scoop", "Big Scoop", "cartoon", "playful", "light"),
    design(
      "rafeeq",
      { ar: "عيادات رفيق", en: "Rafeeq Clinics" },
      "mapFirst",
      "clean",
      "light",
    ),
    design("vauquelin", "Vauquelin", "luxury", "classic", "dark"),
    design(
      "jawab",
      { ar: "جواب", en: "Jawab" },
      "conversation",
      "tech",
      "light",
    ),
    design("zahma", { ar: "زحمة", en: "Zahma" }, "street", "bold", "dark"),
    design("hopline", "Hopline", "statusBoard", "tech", "dark", {
      animated: false,
    }),
    design("tallybook", "Tallybook", "saas", "clean", "light", {
      animated: false,
    }),
  ],
} satisfies Record<DesignSection, Design[]>;

export function isDesignSection(section: string): section is DesignSection {
  return section in designs;
}

// How many things there are to look at in a section.
export function sectionSize(section: GallerySection) {
  return section === "palettes" ? palettes.length : designs[section].length;
}

// These are small enough to use right in the list. Bars take a row each.
export function worksInPlace(section: DesignSection) {
  return section !== "hero";
}

export function isBar(section: DesignSection) {
  return section === "navbar" || section === "footer";
}

export function designUrl(section: DesignSection, id: string) {
  return `/templates/${section}/${id}.html`;
}

// The page of the section, with the design open.
export function designHref(section: DesignSection, id: string) {
  return `/gallery/${section}#${id}`;
}

// The picture of a design, in the size it's shown at.
export function thumbnail(section: DesignSection, id: string) {
  const [width, height] = sizes[section];
  return { src: `/templates/${section}/${id}.webp`, width, height };
}

// Designs that stay good-looking in any palette, because nearly all of their
// colors come from the six in `:root`.
export const recolorable: { section: DesignSection; id: string }[] = [
  { section: "hero", id: "halden" },
  { section: "hero", id: "riwaq" },
  { section: "hero", id: "overtone" },
  { section: "cards", id: "loftly" },
  { section: "forms", id: "leen" },
  { section: "animations", id: "namaa" },
  { section: "navbar", id: "hall-nine" },
  { section: "forms", id: "northdesk" },
  { section: "buttons", id: "parcelly" },
  { section: "forms", id: "june-and-tobias" },
];

export function findDesign(section: DesignSection, id: string) {
  return (designs[section] as Design[]).find((design) => design.id === id);
}
