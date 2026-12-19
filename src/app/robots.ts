import type { MetadataRoute } from "next";
import { SITE_DOMAIN } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/[...notFound]", "/ar/[...notFound]"],
    },
    sitemap: `${SITE_DOMAIN}/sitemap.xml`,
  };
}
