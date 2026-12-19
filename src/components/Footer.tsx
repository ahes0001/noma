import Link from "next/link";
import Image from "next/image";
import { Dictionary } from "@/content/en";
import {
  getWhatsAppUrl,
  WHATSAPP_MAIN,
  WHATSAPP_SINAI,
  EMAIL,
  INSTAGRAM,
  LICENSE,
  COMPANY_NUMBERS,
} from "@/config/site";

interface FooterProps {
  dict: Dictionary;
  locale: "en" | "ar";
}

export function Footer({ dict, locale }: FooterProps) {
  const year = new Date().getFullYear();

  const links = [
    { label: dict.nav.journeys, href: `/${locale === "ar" ? "ar/" : ""}#journeys` },
    { label: dict.nav.about, href: `/${locale === "ar" ? "ar/" : ""}#about` },
    { label: dict.nav.guides, href: `/${locale === "ar" ? "ar/" : ""}#guides` },
    { label: dict.nav.faq, href: `/${locale === "ar" ? "ar/" : ""}#faq` },
    { label: dict.legal.privacy.title, href: `/${locale === "ar" ? "ar/" : ""}privacy` },
    { label: dict.legal.cancellation.title, href: `/${locale === "ar" ? "ar/" : ""}cancellation` },
    { label: dict.legal.terms.title, href: `/${locale === "ar" ? "ar/" : ""}terms` },
  ];

  return (
    <footer id="contact" className="bg-pine text-sand">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href={locale === "en" ? "/" : "/ar"} className="relative inline-block h-10 w-36">
              <Image
                src="/images/logo-white.png"
                alt="Noma"
                fill
                className="object-contain object-start"
              />
            </Link>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-sand/80">
              {dict.footer.description}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-sand/60">
              {dict.footer.quickLinks}
            </h3>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-sand/80 hover:text-sand"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-sand/60">
              {dict.footer.contact}
            </h3>
            <ul className="space-y-3 text-sm text-sand/80">
              <li>
                <a
                  href={getWhatsAppUrl(WHATSAPP_MAIN.number, locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sand"
                  dir="ltr"
                >
                  {WHATSAPP_MAIN.display}
                </a>
              </li>
              <li>
                <span className="block text-sand/60">
                  {WHATSAPP_SINAI.label[locale]}
                </span>
                <a
                  href={getWhatsAppUrl(WHATSAPP_SINAI.number, locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sand"
                  dir="ltr"
                >
                  {WHATSAPP_SINAI.display}
                </a>
              </li>
              <li>
                <a href={EMAIL.href} className="hover:text-sand">
                  {EMAIL.display}
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sand"
                >
                  @{INSTAGRAM.handle}
                </a>
              </li>
              <li>{dict.footer.city}</li>
              <li dir="ltr">{dict.footer.license}</li>
              <li dir="ltr">{COMPANY_NUMBERS.cr}</li>
              <li dir="ltr">{COMPANY_NUMBERS.vat}</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-sand/10 pt-8 text-sm text-sand/60 md:flex-row md:items-center">
          <p>{dict.footer.copyright.replace("{{year}}", String(year))}</p>
          <p>
            {locale === "en" ? "Licensed by" : "مرخصة من"}{" "}
            {LICENSE.body} · {LICENSE.number}
          </p>
        </div>
      </div>
    </footer>
  );
}
