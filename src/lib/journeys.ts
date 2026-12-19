import Papa from "papaparse";
import { readFile } from "fs/promises";
import { join } from "path";
import { JOURNEYS_CSV_URL } from "@/config/site";
import { Journey } from "./journey-types";

export type { Journey } from "./journey-types";
export { getEmbeddedFormUrl } from "./journey-types";

interface RawJourneyRow {
  id?: string;
  status?: string;
  title_en?: string;
  title_ar?: string;
  start_date?: string;
  end_date?: string;
  nights?: string;
  location_en?: string;
  location_ar?: string;
  description_en?: string;
  description_ar?: string;
  activities_en?: string;
  activities_ar?: string;
  instagram_embed?: string;
  form_url?: string;
  [key: string]: string | undefined;
}

const EXPECTED_HEADERS = [
  "id",
  "status",
  "title_en",
  "title_ar",
  "start_date",
  "end_date",
  "nights",
  "location_en",
  "location_ar",
  "description_en",
  "description_ar",
  "activities_en",
  "activities_ar",
  "instagram_embed",
  "form_url",
];

/**
 * Parse a date string. Accepts YYYY-MM-DD first; logs and returns null for
 * ambiguous formats so we never guess the wrong date.
 */
export function parseDate(value: string): Date | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  const isoMatch = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoMatch) {
    const [, year, month, day] = isoMatch;
    const date = new Date(Number(year), Number(month) - 1, Number(day));
    if (
      date.getFullYear() === Number(year) &&
      date.getMonth() === Number(month) - 1 &&
      date.getDate() === Number(day)
    ) {
      return date;
    }
  }

  console.warn(`[journeys] Unrecognised date format, skipping: "${value}"`);
  return null;
}

export function isVisibleStatus(status?: string): boolean {
  if (!status || status.trim() === "") return true;
  const normalized = status.trim().toLowerCase();
  if (normalized === "close" || normalized === "closed") return false;
  if (normalized === "open") return true;
  console.warn(`[journeys] Unknown status "${status}" — showing row`);
  return true;
}

export function splitActivities(value?: string): string[] {
  if (!value) return [];
  return value
    .split(/[,،]/)
    .map((a) => a.trim())
    .filter(Boolean);
}

export function extractInstagramUrl(raw?: string): string | null {
  if (!raw) return null;

  const permalinkMatch = raw.match(
    /data-instgrm-permalink=["'](https:\/\/www\.instagram\.com\/[^"']+)["']/i
  );
  if (permalinkMatch?.[1]) {
    return cleanInstagramUrl(permalinkMatch[1]);
  }

  const urlMatch = raw.match(
    /https:\/\/www\.instagram\.com\/(p|reel|tv)\/[^/\s"']+/i
  );
  if (urlMatch?.[0]) {
    return cleanInstagramUrl(urlMatch[0]);
  }

  return null;
}

function cleanInstagramUrl(url: string): string {
  try {
    const parsed = new URL(url);
    if (!parsed.hostname.includes("instagram.com")) return url;
    parsed.search = "";
    parsed.hash = "";
    return parsed.toString();
  } catch {
    return url;
  }
}

function normalizeRow(row: RawJourneyRow): Journey | null {
  const id = row.id?.trim();
  const title = row.title_en?.trim();
  const titleAr = row.title_ar?.trim();
  const startDate = parseDate(row.start_date || "");

  if (!id || !title || !titleAr || !startDate) {
    console.warn("[journeys] Skipping row with missing required fields", row);
    return null;
  }

  const endDate = parseDate(row.end_date || "");

  return {
    id,
    status: row.status?.trim() || "open",
    title,
    titleAr,
    startDate,
    endDate: endDate ?? undefined,
    nights: Number(row.nights ?? 0) || 0,
    location: row.location_en?.trim() || "",
    locationAr: row.location_ar?.trim() || "",
    description: row.description_en?.trim() || "",
    descriptionAr: row.description_ar?.trim() || "",
    activities: splitActivities(row.activities_en),
    activitiesAr: splitActivities(row.activities_ar),
    instagramEmbed: extractInstagramUrl(row.instagram_embed) || undefined,
    formUrl: row.form_url?.trim() || undefined,
  };
}

export function parseCsv(csvText: string): Journey[] {
  const parsed = Papa.parse<RawJourneyRow>(csvText, {
    header: true,
    skipEmptyLines: true,
  });

  if (parsed.errors.length > 0) {
    parsed.errors.forEach((e) => console.warn("[journeys] CSV parse error:", e));
  }

  const headers = parsed.meta.fields || [];
  const missing = EXPECTED_HEADERS.filter((h) => !headers.includes(h));
  if (missing.length > 0) {
    throw new Error(
      `[journeys] CSV missing expected headers: ${missing.join(", ")}`
    );
  }

  const journeys = parsed.data
    .map((row) => {
      if (!row.id?.trim()) return null;
      return normalizeRow(row);
    })
    .filter((j): j is Journey => j !== null && isVisibleStatus(j.status));

  return journeys.sort(
    (a, b) => a.startDate.getTime() - b.startDate.getTime()
  );
}

export async function getJourneys(): Promise<Journey[]> {
  const url = JOURNEYS_CSV_URL?.trim();

  if (!url) {
    console.log("[journeys] No JOURNEYS_CSV_URL set, using sample CSV");
    return readSampleJourneys();
  }

  try {
    const response = await fetch(url, { next: { revalidate: 300 } });
    if (!response.ok) {
      throw new Error(
        `[journeys] Failed to fetch CSV: ${response.status} ${response.statusText}`
      );
    }
    const csvText = await response.text();
    return parseCsv(csvText);
  } catch (error) {
    console.error("[journeys] Live CSV fetch failed:", error);
    throw error;
  }
}

export async function readSampleJourneys(): Promise<Journey[]> {
  const filePath = join(process.cwd(), "public", "data", "journeys-sample.csv");
  const csvText = await readFile(filePath, "utf-8");
  return parseCsv(csvText);
}

