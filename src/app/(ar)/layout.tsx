import type { Metadata } from "next";
import "../globals.css";
import { ibmPlexSansArabic } from "@/lib/fonts";
import { MotionProvider } from "@/components/MotionProvider";
import { UIStateProvider } from "@/components/UIStateProvider";
import { SITE_DOMAIN } from "@/config/site";

export const metadata: Metadata = {
  title: "نوما | رحلات ومبيتات متجذرة في الطبيعة بالمملكة العربية السعودية",
  description:
    "تحرك بنية. تواصل بعمق. نوما تقدم رحلات هادئة للتأمل في الطبيعة ومبيتات عبر السعودية.",
  metadataBase: new URL(SITE_DOMAIN),
  alternates: {
    canonical: "/ar",
    languages: {
      "en-US": "/",
      "ar-SA": "/ar",
    },
  },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: "/ar",
    siteName: "نوما",
    images: ["/images/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/og-image.png"],
  },
};

export default function ArRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${ibmPlexSansArabic.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-sand text-pine">
        <UIStateProvider>
          <MotionProvider>{children}</MotionProvider>
        </UIStateProvider>
      </body>
    </html>
  );
}
