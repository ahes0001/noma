import { describe, it, expect } from "vitest";
import { en } from "@/content/en";
import { ar } from "@/content/ar";
import { getDictionary } from "@/lib/dictionary";
import { getWhatsAppUrl, WHATSAPP_MAIN } from "@/config/site";

describe("project setup", () => {
  it("loads both dictionaries with matching keys", () => {
    expect(en.nav.book).toBe("Book a journey");
    expect(ar.nav.book).toBe("احجز رحلة");
    expect(Object.keys(en)).toEqual(Object.keys(ar));
  });

  it("returns the right dictionary by locale", () => {
    expect(getDictionary("en").hero.headline).toBe(
      "Move with intention. Reconnect deeply."
    );
    expect(getDictionary("ar").hero.headline).toBe("تحرك بنية. تواصل بعمق.");
  });

  it("builds a WhatsApp URL with encoded message", () => {
    const url = getWhatsAppUrl(WHATSAPP_MAIN.number, "en");
    expect(url).toContain("966569223269");
    expect(url).toContain(encodeURIComponent("Hi Noma"));
  });
});
