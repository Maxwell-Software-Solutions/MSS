import Image from 'next/image';
import type { ReactElement } from 'react';
import { MICROSOFT_STORE_URL, STORE_BADGE } from './content';
import type { LegalLanguage } from '@/lib/legal/types';

interface StoreBadgeProps {
  language: LegalLanguage;
  /** `auto` follows the site theme (dark badge on the light theme); `light` is for the always-dark band */
  tone?: 'auto' | 'light';
}

/**
 * Microsoft's official Store badge, unchanged and served from this site (no request to Microsoft until a visitor
 * clicks). The link carries the badge's words, so the pictures themselves are decorative.
 */
export default function StoreBadge({ language, tone = 'auto' }: StoreBadgeProps): ReactElement {
  const badge = STORE_BADGE[language];
  const dark = badge.src;
  const light = badge.src.replace('-dark.svg', '-light.svg');
  return (
    <a
      href={MICROSOFT_STORE_URL}
      className={`ra-store-badge ra-store-badge-${tone}`}
      aria-label={badge.alt}
      target="_blank"
      rel="noopener noreferrer"
    >
      {tone === 'auto' && (
        <Image className="ra-badge-dark" src={dark} alt="" width={161} height={44} unoptimized aria-hidden="true" />
      )}
      <Image className="ra-badge-light" src={light} alt="" width={161} height={44} unoptimized aria-hidden="true" />
    </a>
  );
}
