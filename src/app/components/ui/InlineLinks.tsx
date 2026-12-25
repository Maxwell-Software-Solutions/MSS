import { Fragment, type ReactElement } from 'react';
import Link from '@/app/components/IntentLink';

/** Text with links inside it: plain strings and links, read in order. */
export type InlinePart = string | { text: string; href: string };

/**
 * A sentence with links inside it, for pages whose copy comes from the translation files: each part is translated on
 * its own, so a language can put the link where its word order needs it. Links get the site's inline link style.
 */
export function InlineLinks({ parts }: { parts: readonly InlinePart[] }): ReactElement {
  return (
    <>
      {parts.map((part, index) => (
        <Fragment key={index}>
          {typeof part === 'string' ? (
            part
          ) : (
            <Link href={part.href} className="link">
              {part.text}
            </Link>
          )}
        </Fragment>
      ))}
    </>
  );
}

export default InlineLinks;
