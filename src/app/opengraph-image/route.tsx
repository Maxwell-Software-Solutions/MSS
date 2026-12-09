import { ImageResponse } from 'next/og';
import { OG_SIZE, OgFrame, ogFonts } from '@/lib/brand/og';
import { SITE_CONFIG } from '@/lib/seo/data';

/**
 * The site's share image at /opengraph-image: the brand frame and the site title (1200 x 630 PNG).
 *
 * A route handler, not an `opengraph-image.tsx` file: a metadata image file here would belong to the root segment
 * above the [lang] root layout, which has no metadataBase, and every non-Vercel build would warn about it. Pages name
 * this image themselves with an absolute URL (SITE_OG_IMAGE in @/lib/seo/utils).
 */

export const runtime = 'edge';

export async function GET(): Promise<ImageResponse> {
  return new ImageResponse(
    (
      <OgFrame>
        <div
          style={{
            marginTop: 52,
            maxWidth: 760,
            fontSize: 62,
            fontWeight: 500,
            lineHeight: 1.12,
            letterSpacing: '-0.02em',
          }}
        >
          {/* A non-breaking space keeps the ampersand with the word it joins */}
          {SITE_CONFIG.title.replace('& ', '&\u00a0')}
        </div>
      </OgFrame>
    ),
    { ...OG_SIZE, fonts: await ogFonts() }
  );
}
