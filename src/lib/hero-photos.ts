import { readdir } from "fs/promises";
import { join } from "path";

/**
 * Read every .jpg / .jpeg in /public/heroslideshow at build time,
 * sorted by file name. Returns public paths (without /public prefix).
 * Filenames are URL-encoded so special characters such as spaces and
 * ampersands survive the trip through next/image.
 */
export async function getHeroPhotos(): Promise<string[]> {
  const dir = join(process.cwd(), "public", "heroslideshow");
  const files = await readdir(dir);

  return files
    .filter((file) => /\.(jpg|jpeg)$/i.test(file))
    .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }))
    .map((file) => `/heroslideshow/${encodeURIComponent(file)}`);
}
