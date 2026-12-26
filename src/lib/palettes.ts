import type { Locale } from "@/i18n/routing";

// Ready-made palettes. Each has the same five roles for a light page and a dark
// one. Text and background are at least 7:1 apart, and the primary color is at
// least 3:1 from the background, so buttons keep their outline.

export const moods = [
  "calm",
  "bold",
  "luxury",
  "natural",
  "tech",
  "playful",
  "formal",
] as const;
export type Mood = (typeof moods)[number];

// The main color of a palette, with a dot to stand for it in the filter.
export const hues = {
  green: "#2f8f5b",
  teal: "#17848c",
  blue: "#2f63d8",
  purple: "#7a4bd8",
  pink: "#d6458f",
  red: "#d0313f",
  orange: "#e0702c",
  gold: "#c9a03a",
  mono: "linear-gradient(90deg,#111 50%,#fff 50%)",
} as const;
export type Hue = keyof typeof hues;
export const hueNames = Object.keys(hues) as Hue[];

export const roles = [
  "primary",
  "secondary",
  "background",
  "text",
  "accent",
] as const;
export type Role = (typeof roles)[number];
export type Colors = Record<Role, string>;

export type Palette = {
  id: string;
  name: Record<Locale, string>;
  mood: Mood;
  hue: Hue;
  light: Colors;
  dark: Colors;
};

// Colors are written in the order of `roles`.
function colors(list: string): Colors {
  const values = list.split(" ").map((hex) => `#${hex}`);
  return Object.fromEntries(
    roles.map((role, index) => [role, values[index]]),
  ) as Colors;
}

const palette = (
  id: string,
  ar: string,
  en: string,
  mood: Mood,
  hue: Hue,
  light: string,
  dark: string,
): Palette => ({
  id,
  name: { ar, en },
  mood,
  hue,
  light: colors(light),
  dark: colors(dark),
});

// prettier-ignore
export const palettes: Palette[] = [
  palette("quiet-shore", "شاطئ هادئ", "Quiet Shore", "calm", "teal", "2f7f86 cfe4e1 f5faf9 17343a e79a6b", "7cc7c9 234248 0f1f23 e4f1f0 f0b48c"),
  palette("wildfire", "لهب", "Wildfire", "bold", "red", "d7263d ffd9a0 fff9f2 2b0d12 ff8a00", "ff5a6b 5a1621 1c080c ffe9e6 ffb347"),
  palette("oud", "عود", "Oud", "luxury", "gold", "8a5a1e ebddc7 fbf8f3 2a1b10 7a2e2e", "d9a85e 43301d 17100a f5ebdd c97a6b"),
  palette("deep-forest", "غابة", "Deep Forest", "natural", "green", "2d6a4f d8edd2 f6faf2 1b3022 c46d2d", "86cfa0 26452f 0e1a12 e8f3e6 eba269"),
  palette("orbit", "مدار", "Orbit", "tech", "blue", "2557d6 dce6ff f7f9fe 121c38 00a37a", "7ea6ff 20336b 0b1124 e8eeff 3fdca9"),
  palette("cotton-candy", "غزل البنات", "Cotton Candy", "playful", "pink", "c93a86 cfefff fff7fb 43193a 2f86d6", "ff93c6 54234a 210f1e ffe9f4 85cdff"),
  palette("boardroom", "قاعة الاجتماعات", "Boardroom", "formal", "blue", "1f3a68 dfe6f0 f8f9fb 152238 9a6b1f", "9db8e8 263b5e 0e1624 e9eef6 ddb469"),
  palette("lavender", "لافندر", "Lavender Field", "calm", "purple", "6e62b6 e1dcf5 f9f8fe 2b2747 e59bb5", "b3a8f0 38325e 191629 ece9fa f2b7cb"),
  palette("night-match", "مباراة ليلية", "Night Match", "bold", "blue", "1537e0 ddf857 f4f6ff 0a1240 ff4d2e", "7c93ff 1d2a7a 080c2a edf0ff d3f34b"),
  palette("emerald-vault", "زمرد", "Emerald Vault", "luxury", "green", "0b5d4a d8e6dc f6f9f6 0c2a22 b08a3c", "5dc2a1 144236 071a15 e6f3ec ddbb72"),
  palette("desert-dune", "كثبان", "Desert Dune", "natural", "gold", "9a5b13 f3e1be fdf9f0 3a2510 2f7c86", "e7b263 4b351a 1c130a f8eedd 77c3cb"),
  palette("neon-grid", "شبكة نيون", "Neon Grid", "tech", "purple", "5b3df5 e2ddff f8f7ff 17103d e0218a", "9d8bff 2f2370 0e0a26 ece8ff ff6bbd"),
  palette("watermelon", "بطيخ", "Watermelon", "playful", "red", "d6304c cff0d2 fff8f8 3a1019 2f9e55", "ff7a8e 24502f 200b10 ffe9eb 79d993"),
  palette("law-library", "مكتبة القانون", "Law Library", "formal", "red", "7a2230 ece3dc faf8f6 2a1a1a 3f5c7a", "e69aa5 47262b 1a1112 f4ebe9 9dbbd9"),
  palette("morning-fog", "ضباب الصباح", "Morning Fog", "calm", "blue", "4a6fa5 d9e3f0 f6f8fb 22303f d9a441", "9dbce6 2c3b50 141b25 e6edf6 ebc277"),
  palette("fuchsia-punch", "فوشيا", "Fuchsia Punch", "bold", "pink", "d4006f ffe45c fff6fa 33001b 00a6a6", "ff6cb5 5c0e3a 1f0413 ffe8f3 ffe45c"),
  palette("burgundy-velvet", "مخمل خمري", "Burgundy Velvet", "luxury", "red", "6d1a36 eedadf fcf8f8 2c0c17 b98b4a", "de8aa4 4a1427 1a080e f8e8ec d9b27a"),
  palette("olive-grove", "زيتون", "Olive Grove", "natural", "green", "5c6b1f e8eccb fafbf2 2a2f14 a8442a", "bfd06a 3d4520 161a0c f1f4df ec8c70"),
  palette("green-terminal", "طرفية", "Green Terminal", "tech", "green", "0a7d3e d5f2df f5fbf7 0d2617 2f5fd0", "4be38a 164529 07150d ddf7e6 8ab0ff"),
  palette("lemonade", "ليمونادة", "Lemonade", "playful", "gold", "a86500 fff0a3 fffdf0 3a2a05 e0487e", "ffd84d 55430f 1d1706 fff7d9 ff8db4"),
  palette("private-bank", "مصرف خاص", "Private Bank", "formal", "green", "1e5543 dde8e2 f8faf9 15281f 8a6a2a", "85c7ac 244638 0d1914 e8f1ec d8b877"),
  palette("mint-tea", "شاي بالنعناع", "Mint Tea", "calm", "green", "3c7f5b d4ebdc f5fbf6 1e3528 d98f4e", "8bd0a6 274636 101d16 e3f3e8 edb585"),
  palette("blood-orange", "برتقال أحمر", "Blood Orange", "bold", "orange", "c93f00 ffd3b0 fff8f2 33130a 2d4be0", "ff8a4c 5b260f 1e0d06 ffece0 8fa2ff"),
  palette("royal-night", "ليل ملكي", "Royal Night", "luxury", "blue", "1b2a5e dce0ee f8f8fb 0f1733 b58a2f", "d8b45e 26346b 0a1026 eef0f8 8fa6f0"),
  palette("coral-reef", "شعاب مرجانية", "Coral Reef", "natural", "orange", "c24a32 cdebea f6fbfb 16323a 0f8b8d", "ff9c82 17454c 0a1d22 e3f4f4 5cc9c8"),
  palette("silicon-teal", "سيليكون", "Silicon Teal", "tech", "teal", "08717a d3eef0 f5fafb 0e2a30 6e46d9", "3fd8df 134850 06171b def5f7 b29bff"),
  palette("grape-soda", "عنب", "Grape Soda", "playful", "purple", "7b34c9 d8f7c4 fbf7ff 2e1250 4e9e1f", "c799ff 47207a 190a2c f3e8ff a6e878"),
  palette("broadsheet", "جريدة", "Broadsheet", "formal", "mono", "222222 e3e3e0 fbfbfa 1b1b1b a61c1c", "ededea 383838 141414 f2f2f0 f08a8a"),
  palette("dried-rose", "وردة مجففة", "Dried Rose", "calm", "pink", "a3566a f2dadf fdf7f8 3d232b 7c9a92", "e3a0b0 4d2d37 20151a f7e8ec a9c6be"),
  palette("high-voltage", "جهد عالٍ", "High Voltage", "bold", "purple", "6a00f4 e6d4ff fbf8ff 1d0540 d98c00", "b483ff 3f137d 12042b f2e9ff ffd43b"),
  palette("imperial-plum", "برقوق", "Imperial Plum", "luxury", "purple", "4e2a6b e7ddf0 faf8fc 24122f b8863b", "c9a0e6 3b2152 150b1d f3eaf8 e0bc7c"),
  palette("clay-pot", "فخار", "Clay Pot", "natural", "orange", "a4502d efd9cb fbf6f3 38211a 50756b", "e79b78 4b2e23 1d130f f6e9e3 93bdb1"),
  palette("server-room", "غرفة الخوادم", "Server Room", "tech", "mono", "30363f dee3ea f6f7f9 171b21 e05a1c", "c7d0dc 323a46 101318 e9edf2 ff9a5c"),
  palette("parrot", "ببغاء", "Parrot", "playful", "green", "0b8457 ffe3a3 f7fdf8 0f3325 e5481f", "4fdb9c 1c5039 081d14 e2f9ec ff9a6b"),
  palette("clean-clinic", "عيادة", "Clean Clinic", "formal", "teal", "0b6e78 d9eef0 f7fbfc 12313a 3d63c4", "76cbd3 1b454c 0b1a1f e5f3f5 9cb4f5"),
  palette("soft-cloud", "غيمة", "Soft Cloud", "calm", "mono", "3f4854 e1e5ea f7f8f9 1f252c 6c9bd1", "d5dce5 343b45 16191e eef1f4 8fb8e6"),
  palette("street-poster", "ملصق شارع", "Street Poster", "bold", "mono", "111111 ffe600 ffffff 111111 e8112d", "ffe600 3a3a3a 101010 ffffff ff5c6c"),
  palette("black-marble", "رخام أسود", "Black Marble", "luxury", "mono", "1a1a1c e4e2de fafaf9 1a1a1c a17c3a", "e9e4d8 34332f 0e0e0f f5f3ee cda760"),
  palette("mountain-lake", "بحيرة جبلية", "Mountain Lake", "natural", "teal", "14697a d2e8ea f4fafa 12303a 7a9a2e", "71c4d4 1d4450 0a1b21 e3f2f4 b9d66b"),
  palette("data-sun", "شمس البيانات", "Data Sun", "tech", "gold", "8a6100 ffefc0 fefcf5 2b220b 2463c9", "ffc93c 4a3b12 17130a fbf3dd 82b1ff"),
  palette("pool-party", "يوم مسبح", "Pool Party", "playful", "blue", "0577b8 ffd9c7 f5fbff 0b2f47 e4572e", "5cc4ff 12496b 061b29 e1f4ff ff9e80"),
  palette("civic-violet", "بنفسجي رسمي", "Civic Violet", "formal", "purple", "46407e e3e2f1 f9f9fc 1e1c38 b0762a", "b5afee 34305f 121122 edecf8 e3b470"),
];

function channels(hex: string) {
  return [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
}

function luminance(hex: string) {
  const [r, g, b] = channels(hex).map((value) => {
    const share = value / 255;
    return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// The WCAG contrast ratio of two colors, from 1 to 21.
export function contrast(one: string, other: string) {
  const [dark, light] = [luminance(one), luminance(other)].sort(
    (a, b) => a - b,
  );
  return (light + 0.05) / (dark + 0.05);
}

// One of the two always reaches 4.5:1.
export function readableOn(hex: string) {
  return contrast(hex, "#ffffff") >= 4.5 ? "#ffffff" : "#050505";
}

export function mix(one: string, other: string, share: number) {
  const [a, b] = [channels(one), channels(other)];
  return `#${a
    .map((value, index) =>
      Math.round(value + (b[index] - value) * share)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
}

// The five colors and the ones that follow from them, under the names the
// gallery designs use. There, `secondary` is the color of quieter text.
export function designTokens({ primary, background, text, accent }: Colors) {
  const isDark = luminance(background) < 0.2;
  return {
    "--bg": background,
    "--text": text,
    "--primary": primary,
    "--on-primary": readableOn(primary),
    "--secondary": mix(text, background, 0.25),
    "--accent": accent,
    "--card": isDark ? mix(background, text, 0.08) : "#ffffff",
  };
}

const rows = (pairs: [string, string][], indent = "  ") =>
  pairs.map(([name, value]) => `${indent}${name}: ${value};`).join("\n");

const named = (colors: Colors, prefix: string) =>
  [
    ...roles.map((role): [string, string] => [prefix + role, colors[role]]),
    [`${prefix}on-primary`, readableOn(colors.primary)],
  ] as [string, string][];

export const formats = {
  css: ({ light, dark }: Palette) =>
    `:root {\n${rows(named(light, "--"))}\n}\n\n[data-theme="dark"] {\n${rows(named(dark, "--"))}\n}\n`,
  // Tailwind 4 reads its colors from CSS.
  tailwind: ({ light, dark }: Palette) =>
    `@import "tailwindcss";\n\n@theme {\n${rows(named(light, "--color-"))}\n}\n\n@layer base {\n  [data-theme="dark"] {\n${rows(named(dark, "--color-"), "    ")}\n  }\n}\n`,
};
export type Format = keyof typeof formats;
