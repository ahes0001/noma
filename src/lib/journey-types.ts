export interface Journey {
  id: string;
  status: string;
  title: string;
  titleAr: string;
  startDate: Date;
  endDate?: Date;
  nights: number;
  location: string;
  locationAr: string;
  description: string;
  descriptionAr: string;
  activities: string[];
  activitiesAr: string[];
  instagramEmbed?: string;
  formUrl?: string;
}

/**
 * Append ?embedded=true to a Google Form URL, handling existing query strings.
 */
export function getEmbeddedFormUrl(url?: string): string | undefined {
  if (!url || !url.trim()) return undefined;
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}embedded=true`;
}

