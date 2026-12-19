import Link from "next/link";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { getDictionary } from "@/lib/dictionary";
import { JsonLd } from "./JsonLd";

interface LegalPageProps {
  locale: "en" | "ar";
  pageKey: "privacy" | "cancellation" | "terms";
}

export function LegalPage({ locale, pageKey }: LegalPageProps) {
  const dict = getDictionary(locale);
  const content = dict.legal[pageKey];

  return (
    <>
      <JsonLd journeys={[]} locale={locale} />
      <Navbar dict={dict} locale={locale} />

      <main className="flex-1">
        <article className="mx-auto max-w-3xl px-4 py-24 md:px-6 lg:py-32">
          <h1 className="text-3xl font-bold text-pine md:text-4xl">
            {content.title}
          </h1>

          {pageKey === "privacy" && "intro" in content && (
            <p className="mt-4 text-pine/80">{content.intro}</p>
          )}

          <div className="mt-8 space-y-6 text-pine/80 leading-relaxed">
            <p>{content.body}</p>
          </div>

          {pageKey === "privacy" && "thirdParties" in content && (
            <ul className="mt-6 space-y-2">
              <li>
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-base text-moss underline underline-offset-4 hover:text-pine"
                >
                  {(content as { thirdParties: { google: string } }).thirdParties.google}
                </a>
              </li>
              <li>
                <a
                  href="https://privacycenter.instagram.com/policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-base text-moss underline underline-offset-4 hover:text-pine"
                >
                  {(content as { thirdParties: { instagram: string } }).thirdParties.instagram}
                </a>
              </li>
              <li>
                <a
                  href="https://www.whatsapp.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-base text-moss underline underline-offset-4 hover:text-pine"
                >
                  {(content as { thirdParties: { whatsapp: string } }).thirdParties.whatsapp}
                </a>
              </li>
            </ul>
          )}

          <p className="mt-8 rounded-xl bg-glow/10 p-4 text-sm text-pine/80">
            {content.review}
          </p>

          <div className="mt-8">
            <Link
              href={locale === "en" ? "/" : "/ar"}
              className="text-moss underline underline-offset-4 hover:text-pine"
            >
              {locale === "en" ? "Back to home" : "العودة للرئيسية"}
            </Link>
          </div>
        </article>
      </main>

      <Footer dict={dict} locale={locale} />
    </>
  );
}
