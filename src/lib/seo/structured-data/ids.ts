import { SITE_CONFIG } from '../data';

/** The site's origin, no trailing slash: https://www.maxwellsoftwaresolutions.com */
export const SITE = SITE_CONFIG.url;

/** Node ids every page shares. Other nodes point at these with `{ '@id': ... }` only. */
export const ORG_ID = `${SITE}/#organization`;
export const WEBSITE_ID = `${SITE}/#website`;
export const LOGO_ID = `${SITE}/#logo`;
export const LOCAL_BUSINESS_ID = `${SITE}/#localbusiness`;
export const SERVICES_ID = `${SITE}/#services`;

/** The site's share image (the route at /opengraph-image), absolute. */
export const SITE_IMAGE_URL = `${SITE}/opengraph-image`;

/** A reference to another node by its id. */
export const ref = (id: string): { '@id': string } => ({ '@id': id });

/** Absolute URL for a site path such as "/", "/services?lang=lt" or "/about#x"; absolute input is returned as is. */
export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`;
}

/** Areas the company serves, as schema.org places. */
export const AREA_SERVED = [
  { '@type': 'Country', name: 'Lithuania' },
  { '@type': 'Place', name: 'European Union' },
] as const;

/** Monday to Friday, 9:00 to 17:00 (Vilnius time), the hours the footer shows. */
export const OPENING_HOURS = [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '17:00',
  },
] as const;
