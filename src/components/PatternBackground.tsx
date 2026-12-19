import { readFile } from "fs/promises";
import { join } from "path";

interface PatternBackgroundProps {
  color?: string;
  className?: string;
  opacity?: number;
}

/**
 * Inlines the brand pattern SVG and recolours it with currentColor.
 * TODO: run the source SVG through SVGO before launch to reduce size.
 */
export async function PatternBackground({
  color = "currentColor",
  className = "",
  opacity = 0.08,
}: PatternBackgroundProps) {
  const filePath = join(process.cwd(), "public", "images", "pattern.svg");
  let svg = await readFile(filePath, "utf-8");

  // Strip XML declaration and comments that can break inline SVG.
  svg = svg.replace(/<\?xml[^?]*\?>/, "");
  svg = svg.replace(/<!--[\s\S]*?-->/g, "");

  // Recolour the grey fills so they inherit currentColor.
  svg = svg
    .replace(/fill:\s*#e6e6e6;/g, `fill: ${color};`)
    .replace(/fill:\s*#ccc;/g, `fill: ${color};`)
    .replace(/fill="#[a-fA-F0-9]+"/g, `fill="${color}"`);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ color, opacity }}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
