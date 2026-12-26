import {
  Bell,
  Bookmark,
  Camera,
  Cloud,
  Compass,
  Heart,
  Home,
  Map,
  MessageCircle,
  Moon,
  Search,
  Settings,
  Star,
  Sun,
  User,
  Wind,
} from "lucide-react";
import { SectionThumbnail } from "@/components/previews/section-thumbnail";

export function TemplatesVisual() {
  return (
    <div className="grid -rotate-6 grid-cols-2 gap-3">
      {(["hero", "cards", "forms", "buttons"] as const).map((section) => (
        <SectionThumbnail
          key={section}
          section={section}
          className="h-44 rounded-2xl border border-line bg-raised px-5"
        />
      ))}
    </div>
  );
}

export function ThemesVisual() {
  const shades = [
    ["#0a1433", "#14285a", "#254294", "#4f74cf", "#a9c1f5"],
    ["#5f4508", "#8f6b14", "#c9a03a", "#e9c873", "#fff1c9"],
    ["#0d3b2e", "#1d6b53", "#2f9e76", "#74cfae", "#d3f3e7"],
  ];

  return (
    <div className="flex h-full rotate-6 flex-col justify-center gap-3">
      {shades.map((row) => (
        <div key={row[0]} className="flex gap-3">
          {row.map((shade) => (
            <span
              key={shade}
              style={{ background: shade }}
              className="aspect-square flex-1 rounded-full"
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export function IconsVisual() {
  const icons = [
    Sun,
    Moon,
    Wind,
    Compass,
    Map,
    Cloud,
    Star,
    Home,
    Heart,
    Bell,
    Search,
    User,
    Camera,
    Settings,
    Bookmark,
    MessageCircle,
  ];

  return (
    <div className="grid h-full -rotate-6 grid-cols-4 content-center gap-3">
      {icons.map((Icon, index) => (
        <span
          key={index}
          className={`grid aspect-square place-items-center rounded-2xl border border-line ${index % 5 === 0 ? "bg-sand text-ink" : "bg-raised"}`}
        >
          <Icon className="size-7" />
        </span>
      ))}
    </div>
  );
}
