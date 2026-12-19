import type { Metadata } from "next";
import "../globals.css";
import { ibmPlexSansArabic } from "@/lib/fonts";
import { MotionProvider } from "@/components/MotionProvider";
import { UIStateProvider } from "@/components/UIStateProvider";
import { SITE_DOMAIN } from "@/config/site";

export const metadata: Metadata = {
  title: "Noma | Nature-rooted hiking journeys and retreats in Saudi Arabia",
  description:
    "Move with intention. Reconnect deeply. Noma offers calm, reflective hiking journeys and nature retreats across Saudi Arabia.",
  metadataBase: new URL(SITE_DOMAIN),
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
      "ar-SA": "/ar",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Noma",
    images: ["/images/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/og-image.png"],
  },
};

export default function EnRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" className={`${ibmPlexSansArabic.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-sand text-pine">
        <UIStateProvider>
          <MotionProvider>{children}</MotionProvider>
        </UIStateProvider>
      </body>
    </html>
  );
}
