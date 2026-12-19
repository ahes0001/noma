import { Journey } from "@/lib/journey-types";
import {
  SITE_DOMAIN,
  INSTAGRAM,
  LICENSE,
  ORG_NAME,
  CITY,
} from "@/config/site";

interface JsonLdProps {
  journeys: Journey[];
  locale: "en" | "ar";
}

export function JsonLd({ journeys, locale }: JsonLdProps) {
  const orgName = ORG_NAME[locale];
  const base = SITE_DOMAIN;

  const travelAgency = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: orgName,
    url: base,
    logo: `${base}/images/logo-pine.png`,
    sameAs: [INSTAGRAM.url],
    areaServed: {
      "@type": "Country",
      name: "Saudi Arabia",
    },
    identifier: {
      "@type": "PropertyValue",
      name: "Tourism License",
      value: LICENSE.number,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: CITY[locale],
      addressCountry: "SA",
    },
  };

  const tripSchemas = journeys.map((journey) => {
    const name = locale === "ar" ? journey.titleAr : journey.title;
    const description =
      locale === "ar" ? journey.descriptionAr : journey.description;
    const location =
      locale === "ar" ? journey.locationAr : journey.location;

    return {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      name,
      description,
      url: `${base}${locale === "ar" ? "/ar" : ""}#book/${journey.id}`,
      startDate: journey.startDate.toISOString(),
      endDate: journey.endDate
        ? journey.endDate.toISOString()
        : journey.startDate.toISOString(),
      location: {
        "@type": "Place",
        name: location,
        address: {
          "@type": "PostalAddress",
          addressLocality: location,
          addressCountry: "SA",
        },
      },
      organizer: {
        "@type": "TravelAgency",
        name: orgName,
        url: base,
      },
    };
  });

  const schemas = [travelAgency, ...tripSchemas];

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
