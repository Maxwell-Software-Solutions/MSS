import { ImageResponse } from 'next/og';
import { OG_SIZE, OgFrame, ogFonts } from '@/lib/brand/og';
import { PAGE_CARDS } from '@/lib/seo/page-image';

/**
 * The share image of each page, in the page's language: the brand frame and the page title (1200 x 630 PNG), at
 * /og/en/<name>.png and /og/lt/<name>.png. All drawn at build time; any other address answers 404. The address ends in
 * .png, so the middleware never sees it. Posts have their own images (blog/[slug]/opengraph-image.tsx).
 */
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams(): Array<{ lang: string; image: string }> {
  return PAGE_CARDS.map(({ lang, name }) => ({ lang, image: `${name}.png` }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ lang: string; image: string }> }
): Promise<Response> {
  const { lang, image } = await params;
  const card = PAGE_CARDS.find((entry) => entry.lang === lang && `${entry.name}.png` === image);
  if (!card) return new Response(null, { status: 404 });

  return new ImageResponse(
    (
      <OgFrame>
        <div
          style={{
            marginTop: 52,
            maxWidth: 860,
            fontSize: 62,
            fontWeight: 500,
            lineHeight: 1.12,
            letterSpacing: '-0.02em',
            textWrap: 'balance',
          }}
        >
          {/* Short words (AI, su, ir, &) stay on the line of the word after them */}
          {card.title.replace(/(?<=^|\s)(\S{1,2}) /g, '$1\u00a0')}
        </div>
      </OgFrame>
    ),
    {
      ...OG_SIZE,
      fonts: await ogFonts(),
      // The address stays when the title changes, so not the default year of "immutable"
      headers: { 'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800' },
    }
  );
}
