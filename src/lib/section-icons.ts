import {
  Layers,
  LayoutTemplate,
  Link2,
  type LucideIcon,
  PanelBottom,
  PanelTop,
  SquareMousePointer,
  TextCursorInput,
  Waves,
} from "lucide-react";
import type { GallerySection } from "./site";

export const sectionIcons: Record<GallerySection, LucideIcon> = {
  hero: LayoutTemplate,
  navbar: PanelTop,
  buttons: SquareMousePointer,
  links: Link2,
  cards: Layers,
  animations: Waves,
  forms: TextCursorInput,
  footer: PanelBottom,
};
