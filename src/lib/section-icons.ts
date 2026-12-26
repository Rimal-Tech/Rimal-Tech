import {
  Layers,
  LayoutTemplate,
  Link2,
  type LucideIcon,
  Palette,
  PanelBottom,
  PanelTop,
  SquareMousePointer,
  TextCursorInput,
  Waves,
  Component,
  FlaskConical,
  GalleryVerticalEnd,
  HandHeart,
  House,
  Info,
  Package,
} from "lucide-react";
import type { GallerySection, navLinks, pageSections } from "./site";

export const sectionIcons: Record<GallerySection, LucideIcon> = {
  hero: LayoutTemplate,
  navbar: PanelTop,
  buttons: SquareMousePointer,
  links: Link2,
  cards: Layers,
  animations: Waves,
  forms: TextCursorInput,
  footer: PanelBottom,
  palettes: Palette,
};

export const pageIcons: Record<(typeof pageSections)[number], LucideIcon> = {
  top: House,
  about: Info,
  offerings: Package,
  gallery: GalleryVerticalEnd,
  upcoming: FlaskConical,
  contribute: HandHeart,
};

export const navIcons: Record<(typeof navLinks)[number]["key"], LucideIcon> = {
  home: House,
  gallery: GalleryVerticalEnd,
  palettes: Palette,
  components: Component,
  upcoming: FlaskConical,
  about: Info,
};
