import type { ReactNode } from 'react';
import Link from '@/app/components/IntentLink';
import { localizedHref } from '@/lib/localize';

const TOKEN = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;
const LINK = /^\[([^\]]+)\]\(([^)\s]+)\)$/;

function renderLink(label: string, href: string, key: number, lang: string): ReactNode {
  if (href.startsWith('/')) {
    // A file such as /.well-known/security.txt is not a page of the app, so it gets a plain link
    if (/\.[a-z0-9]+$/i.test(href)) {
      return (
        <a key={key} className="link" href={href}>
          {label}
        </a>
      );
    }
    // A page with a Lithuanian version keeps a Lithuanian reader in Lithuanian (/privacy?lang=lt)
    return (
      <Link key={key} className="link" href={localizedHref(href, lang)}>
        {label}
      </Link>
    );
  }
  if (href.startsWith('https://')) {
    return (
      <a key={key} className="link" href={href} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    );
  }
  if (href.startsWith('#') || href.startsWith('mailto:')) {
    return (
      <a key={key} className="link" href={href}>
        {label}
      </a>
    );
  }
  // Any other scheme is not a link we publish: show the words only
  return label;
}

/**
 * Turns the small inline markup of the legal texts into React nodes. Plain text stays plain text.
 * `lang` is the page language: on Lithuanian pages, links to pages with a Lithuanian version get `?lang=lt`.
 */
export function renderInline(text: string, lang = 'en'): ReactNode[] {
  return text
    .split(TOKEN)
    .filter((part) => part !== '')
    .map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
        return <code key={index}>{part.slice(1, -1)}</code>;
      }
      const link = LINK.exec(part);
      if (link?.[1] && link[2]) {
        return renderLink(link[1], link[2], index, lang);
      }
      return part;
    });
}
