import { CONTACT_EMAIL, CONTACT_PHONE } from '@/app/[lang]/contact/contact.constants';

const DOMAIN = 'maxwellsoftwaresolutions.com';
/** The one public mailbox for privacy, security and legal mail. */
const SUPPORT_EMAIL = `support@${DOMAIN}`;

/** Provider details shown in the footer and in the legal pages. One source, so they cannot drift apart. */
export const COMPANY = {
  /** Name exactly as the Register of Legal Entities holds it. */
  registerName: 'Maxwell software solutions, MB',
  brand: 'Maxwell Software Solutions',
  code: '307462076',
  street: 'Gvazdikų Sodų 4-oji g. 4',
  city: 'LT-10240 Vilnius',
  site: `https://www.${DOMAIN}`,
  domain: DOMAIN,
  phone: CONTACT_PHONE,
  /** The same number in readable groups, e.g. +370 663 60662 */
  phoneDisplay: CONTACT_PHONE.replace(/^(\+370)(\d{3})(\d{5})$/, '$1 $2 $3'),
  emails: {
    /** The address shown in the footer and on the contact page. */
    general: CONTACT_EMAIL,
    privacy: SUPPORT_EMAIL,
    security: SUPPORT_EMAIL,
    legal: SUPPORT_EMAIL,
  },
} as const;

/** Date of the current wording of the three legal pages. Change it whenever their text changes. */
export const LEGAL_UPDATED = {
  iso: '2026-12-10',
  en: '10 December 2026',
  lt: '2026 m. gruodžio 10 d.',
} as const;

/** Date of the current wording of the Read Aloud for Code privacy policy. Change it whenever its text changes. */
export const READ_ALOUD_PRIVACY_UPDATED = {
  iso: '2026-12-25',
  en: '25 December 2026',
  lt: '2026 m. gruodžio 25 d.',
} as const;

export const VDAI = {
  site: 'https://vdai.lrv.lt',
  email: 'ada@ada.lt',
  phone: '+370 5 271 2804',
  address: 'L. Sapiegos g. 17, 10312 Vilnius',
} as const;

/** `[address](mailto:address)` for the inline markup. */
export function mail(address: string): string {
  return `[${address}](mailto:${address})`;
}
