// Central site configuration.
// Values that must be replaced before launch are marked with TODO and $P.H$.

export const SITE_DOMAIN = "https://noma.sa"; // TODO: confirm final domain

export const WHATSAPP_MAIN = {
  number: "966569223269",
  display: "+966 56 922 3269",
};

export const WHATSAPP_SINAI = {
  number: "966554133228",
  display: "+966 55 413 3228",
  label: { en: "Sinai Retreat", ar: "ريتريت سينا" },
};

// Pre-filled messages, URL-encoded by the helper below.
const WHATSAPP_MESSAGES = {
  en: "Hi Noma, I'd like to know more about your journeys",
  ar: "مرحبًا نوما، أود معرفة المزيد عن رحلاتكم",
};

export function getWhatsAppUrl(
  number: string,
  lang: "en" | "ar" = "en"
): string {
  const text = encodeURIComponent(WHATSAPP_MESSAGES[lang]);
  return `https://wa.me/${number}?text=${text}`;
}

// TODO: replace with real email; kept as placeholder per instructions.
export const EMAIL = {
  display: "hello@noma.sa $P.H$",
  href: "#",
};

export const INSTAGRAM = {
  handle: "noma.sa",
  url: "https://instagram.com/noma.sa",
};

export const LICENSE = {
  body: "Ministry of Tourism of Saudi Arabia", // TODO: confirm issuing body
  number: "73105750",
};

// TODO: replace with real CR and VAT numbers.
export const COMPANY_NUMBERS = {
  cr: "CR No. 1010XXXXXX $P.H$",
  vat: "VAT No. 3XXXXXXXXXXXXX3 $P.H$",
};

export const CITY = {
  en: "Jeddah",
  ar: "جدة",
};

export const JOURNEYS_CSV_URL =
  process.env.JOURNEYS_CSV_URL ||
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vRhSXLRCoNkEE27oH71ZdA1c_hPtjudyvpteYf0Xc1wdfoq_rNoDsB44uumwBs2aEnF8C7DxArn3uEL/pub?gid=487780027&single=true&output=csv";

export const FEATURE_FLAGS = {
  // Set to false to hide the placeholder testimonials section at launch.
  showTestimonials: true,
};

// Used in JSON-LD and legal pages.
export const ORG_NAME = {
  en: "Noma",
  ar: "نوما",
};
