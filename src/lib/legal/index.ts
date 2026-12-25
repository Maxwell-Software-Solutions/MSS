import { LEGAL_UPDATED, READ_ALOUD_PRIVACY_UPDATED } from './company';
import { privacyEn } from './privacy-en';
import { privacyLt } from './privacy-lt';
import { readAloudPrivacyEn } from './read-aloud-privacy-en';
import { readAloudPrivacyLt } from './read-aloud-privacy-lt';
import { securityEn } from './security-en';
import { securityLt } from './security-lt';
import { termsEn } from './terms-en';
import { termsLt } from './terms-lt';
import type { LegalDoc, LegalLanguage } from './types';

/** Every legal page in both languages. The two versions are kept side by side so they say the same thing. */
export const LEGAL_DOCS = {
  privacy: { en: privacyEn, lt: privacyLt },
  terms: { en: termsEn, lt: termsLt },
  security: { en: securityEn, lt: securityLt },
  readAloudPrivacy: { en: readAloudPrivacyEn, lt: readAloudPrivacyLt },
} as const satisfies Record<string, Record<LegalLanguage, LegalDoc>>;

export type LegalKind = keyof typeof LEGAL_DOCS;

/** When each document's current wording dates from. The three site pages share one date; a product's policy has its own. */
export const LEGAL_DATES: Record<LegalKind, { iso: string } & Record<LegalLanguage, string>> = {
  privacy: LEGAL_UPDATED,
  terms: LEGAL_UPDATED,
  security: LEGAL_UPDATED,
  readAloudPrivacy: READ_ALOUD_PRIVACY_UPDATED,
};
