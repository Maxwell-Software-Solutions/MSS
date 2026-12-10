'use client';

import Link from 'next/link';
import { useState, type ComponentProps, type ReactElement } from 'react';

export type IntentLinkProps = ComponentProps<typeof Link>;

/**
 * next/link that prefetches its page once the visitor shows intent: the pointer over it, a touch, or keyboard focus.
 * Plain next/link prefetches every link that comes near the screen, so each page fetched 4 to 6 others right after
 * load, the hidden phone menu's links included. Takes the same props as next/link and renders the same markup.
 * An explicit `prefetch` is passed on unchanged, and the caller's own mouse, touch and focus handlers still run.
 * The pattern of the Next.js 15.5 prefetching guide (HoverPrefetchLink): `prefetch={false}` until intent, then `null`
 * (the default), and the link, being on screen, prefetches at once.
 */
export default function IntentLink({
  prefetch,
  onMouseEnter,
  onTouchStart,
  onFocus,
  ...props
}: IntentLinkProps): ReactElement {
  const [intent, setIntent] = useState(false);
  return (
    <Link
      {...props}
      prefetch={prefetch !== undefined ? prefetch : intent ? null : false}
      onMouseEnter={(event) => {
        setIntent(true);
        onMouseEnter?.(event);
      }}
      onTouchStart={(event) => {
        setIntent(true);
        onTouchStart?.(event);
      }}
      onFocus={(event) => {
        setIntent(true);
        onFocus?.(event);
      }}
    />
  );
}
