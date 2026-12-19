import { IBM_Plex_Sans_Arabic } from "next/font/google";

export const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["latin", "arabic"],
  weight: ["400", "500", "700"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
});
