import { type Colors, roles } from "@/lib/palettes";

// The five colors side by side.
export function PaletteStrip({
  colors,
  className = "",
}: {
  colors: Colors;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`flex overflow-hidden border border-line ${className}`}
    >
      {roles.map((role) => (
        <span
          key={role}
          style={{ background: colors[role] }}
          className="flex-1 transition-colors duration-500"
        />
      ))}
    </span>
  );
}
