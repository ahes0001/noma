import { describe, it, expect } from "vitest";
import {
  parseDate,
  isVisibleStatus,
  splitActivities,
  extractInstagramUrl,
  getEmbeddedFormUrl,
  parseCsv,
  readSampleJourneys,
} from "./journeys";

describe("parseDate", () => {
  it("parses YYYY-MM-DD", () => {
    const date = parseDate("2026-12-25");
    expect(date).not.toBeNull();
    expect(date!.getFullYear()).toBe(2026);
    expect(date!.getMonth()).toBe(11);
    expect(date!.getDate()).toBe(25);
  });

  it("returns null for empty values", () => {
    expect(parseDate("")).toBeNull();
    expect(parseDate("   ")).toBeNull();
  });

  it("returns null for ambiguous formats", () => {
    expect(parseDate("12/25/2026")).toBeNull();
    expect(parseDate("25/12/2026")).toBeNull();
  });
});

describe("isVisibleStatus", () => {
  it("shows open and empty status", () => {
    expect(isVisibleStatus("open")).toBe(true);
    expect(isVisibleStatus("OPEN")).toBe(true);
    expect(isVisibleStatus("")).toBe(true);
    expect(isVisibleStatus(undefined)).toBe(true);
  });

  it("hides close and closed", () => {
    expect(isVisibleStatus("close")).toBe(false);
    expect(isVisibleStatus("closed")).toBe(false);
    expect(isVisibleStatus("CLOSE")).toBe(false);
    expect(isVisibleStatus("CLOSED")).toBe(false);
  });

  it("shows unknown statuses with a warning", () => {
    expect(isVisibleStatus("draft")).toBe(true);
  });
});

describe("splitActivities", () => {
  it("splits on English and Arabic commas", () => {
    expect(splitActivities("Hiking, Reflection, Tea")).toEqual([
      "Hiking",
      "Reflection",
      "Tea",
    ]);
    expect(splitActivities("مشي جبلي، تأمل، شاي")).toEqual([
      "مشي جبلي",
      "تأمل",
      "شاي",
    ]);
  });

  it("trims and removes empties", () => {
    expect(splitActivities(" Hiking , , Tea ")).toEqual(["Hiking", "Tea"]);
  });

  it("returns empty array for missing value", () => {
    expect(splitActivities(undefined)).toEqual([]);
  });
});

describe("extractInstagramUrl", () => {
  it("extracts from a full embed code", () => {
    const embed = `<blockquote class="instagram-media" data-instgrm-captioned data-instgrm-permalink="https://www.instagram.com/p/DfFJu80tK7X/?utm_source=ig_embed" data-instgrm-version="14"></blockquote>`;
    expect(extractInstagramUrl(embed)).toBe(
      "https://www.instagram.com/p/DfFJu80tK7X/"
    );
  });

  it("extracts from a plain post URL", () => {
    expect(extractInstagramUrl("https://www.instagram.com/p/DfFJu80tK7X/")).toBe(
      "https://www.instagram.com/p/DfFJu80tK7X"
    );
  });

  it("extracts a reel URL", () => {
    const embed = `<blockquote data-instgrm-permalink='https://www.instagram.com/reel/ABC123/'></blockquote>`;
    expect(extractInstagramUrl(embed)).toBe(
      "https://www.instagram.com/reel/ABC123/"
    );
  });

  it("returns null for invalid input", () => {
    expect(extractInstagramUrl("")).toBeNull();
    expect(extractInstagramUrl("not a url")).toBeNull();
    expect(extractInstagramUrl("https://example.com/p/ABC/")).toBeNull();
  });
});

describe("getEmbeddedFormUrl", () => {
  it("adds ?embedded=true to a plain URL", () => {
    expect(
      getEmbeddedFormUrl("https://docs.google.com/forms/d/e/abc/viewform")
    ).toBe("https://docs.google.com/forms/d/e/abc/viewform?embedded=true");
  });

  it("adds &embedded=true to a URL with a query string", () => {
    expect(
      getEmbeddedFormUrl(
        "https://docs.google.com/forms/d/e/abc/viewform?usp=sf_link"
      )
    ).toBe(
      "https://docs.google.com/forms/d/e/abc/viewform?usp=sf_link&embedded=true"
    );
  });

  it("returns undefined for empty URL", () => {
    expect(getEmbeddedFormUrl("")).toBeUndefined();
    expect(getEmbeddedFormUrl(undefined)).toBeUndefined();
  });
});


describe("parseCsv", () => {
  const header =
    "id,status,title_en,title_ar,start_date,end_date,nights,location_en,location_ar,description_en,description_ar,activities_en,activities_ar,instagram_embed,form_url";

  it("parses visible journeys and sorts by start date", () => {
    const csv = [
      header,
      'b,open,B,B,2026-12-20,,0,L,L,D,D,A,A,https://www.instagram.com/p/B/,https://forms.example.com/b',
      'a,open,A,A,2026-12-15,,0,L,L,D,D,A,A,https://www.instagram.com/p/A/,https://forms.example.com/a',
    ].join("\n");

    const journeys = parseCsv(csv);
    expect(journeys).toHaveLength(2);
    expect(journeys[0].id).toBe("a");
    expect(journeys[1].id).toBe("b");
  });

  it("hides close and closed rows", () => {
    const csv = [
      header,
      'open-journey,open,Open,Open,2026-12-20,,0,L,L,D,D,A,A,,',
      'closed-journey,closed,Closed,Closed,2026-12-21,,0,L,L,D,D,A,A,,',
      'close-journey,close,Close,Close,2026-12-22,,0,L,L,D,D,A,A,,',
    ].join("\n");

    const journeys = parseCsv(csv);
    expect(journeys).toHaveLength(1);
    expect(journeys[0].id).toBe("open-journey");
  });

  it("shows past-dated open rows", () => {
    const csv = [
      header,
      'past,open,Past,Past,2020-01-01,,0,L,L,D,D,A,A,,',
    ].join("\n");

    const journeys = parseCsv(csv);
    expect(journeys).toHaveLength(1);
    expect(journeys[0].id).toBe("past");
  });

  it("treats empty status as open", () => {
    const csv = [
      header,
      'empty-status,,Title,Title,2026-12-20,,0,L,L,D,D,A,A,,',
    ].join("\n");

    const journeys = parseCsv(csv);
    expect(journeys).toHaveLength(1);
    expect(journeys[0].status).toBe("open");
  });

  it("throws when expected headers are missing", () => {
    expect(() => parseCsv("id,status\na,open")).toThrow(
      /missing expected headers/
    );
  });
});

describe("readSampleJourneys", () => {
  it("reads and filters the sample CSV", async () => {
    const journeys = await readSampleJourneys();
    expect(journeys.length).toBeGreaterThanOrEqual(2);
    expect(
      journeys.some((j) => j.id === "white-mountain-retreat-2026-12")
    ).toBe(false);
    expect(journeys[0].startDate <= journeys[1].startDate).toBe(true);
  });
});

