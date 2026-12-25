import { ImageResponse } from 'next/og';
import { OG_COLORS, OG_SIZE, OgFrame, ogFonts } from '@/lib/brand/og';
import { AI_BLOG_POSTS, isAiPostSlug } from '@/lib/seo/blog-ai-posts';
import { BLOG_POSTS, isValidBlogSlug } from '@/lib/seo/data';

/**
 * Dynamic blog post Open Graph images: the brand frame with the category, title, excerpt and read time.
 * Data source: BLOG_POSTS registry from central data management.
 *
 * The AI posts exist in English and Lithuanian, so they get two images: `og` (English) and `og-lt` (Lithuanian),
 * each with the category, title, description, author and read time of that version.
 *
 * @param params - Route parameters containing blog slug
 * @param id - The image id from generateImageMetadata ("og", or "og-lt" for the Lithuanian version of an AI post)
 */

export const runtime = 'edge';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image({ params, id }: { params: { slug: string }; id?: string }): Promise<ImageResponse> {
  const fonts = await ogFonts();

  if (isAiPostSlug(params.slug)) {
    const post = AI_BLOG_POSTS[params.slug];
    const version = id === 'og-lt' ? post.lt : post;
    return new ImageResponse(
      (
        <OgFrame ribbon={0.4}>
          <div style={{ marginTop: 40, fontSize: 24, color: OG_COLORS.accent }}>{version.category}</div>
          <div
            style={{
              marginTop: 12,
              maxWidth: 1000,
              fontSize: 46,
              fontWeight: 500,
              lineHeight: 1.14,
              letterSpacing: '-0.02em',
            }}
          >
            {version.title}
          </div>
          <div style={{ marginTop: 18, maxWidth: 900, fontSize: 24, lineHeight: 1.45, color: OG_COLORS.secondary }}>
            {version.description}
          </div>
          <div style={{ marginTop: 'auto', display: 'flex', fontSize: 22, color: OG_COLORS.muted }}>
            {`${post.author}  •  ${version.readTime}`}
          </div>
        </OgFrame>
      ),
      { ...size, fonts }
    );
  }

  if (!isValidBlogSlug(params.slug)) {
    return new ImageResponse(
      (
        <OgFrame>
          <div style={{ marginTop: 52, fontSize: 48, fontWeight: 500 }}>Blog Post Not Found</div>
        </OgFrame>
      ),
      { ...size, fonts }
    );
  }

  const post = BLOG_POSTS[params.slug]!;

  return new ImageResponse(
    (
      <OgFrame ribbon={0.4}>
        <div style={{ marginTop: 44, fontSize: 24, color: OG_COLORS.accent }}>{post.category}</div>
        <div
          style={{
            marginTop: 14,
            maxWidth: 980,
            fontSize: 54,
            fontWeight: 500,
            lineHeight: 1.14,
            letterSpacing: '-0.02em',
          }}
        >
          {post.title}
        </div>
        <div style={{ marginTop: 20, maxWidth: 880, fontSize: 24, lineHeight: 1.45, color: OG_COLORS.secondary }}>
          {post.excerpt}
        </div>
        <div style={{ marginTop: 'auto', fontSize: 22, color: OG_COLORS.muted }}>{post.readTime}</div>
      </OgFrame>
    ),
    { ...size, fonts }
  );
}

/**
 * Generate alt text for OG image
 * Uses blog post title from central data (the same alt the post's og:image carries); an AI post has one image per
 * language, each with the title of that version.
 */
export async function generateImageMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Array<{ id: string; alt: string; size: typeof OG_SIZE; contentType: string }>> {
  if (isAiPostSlug(params.slug)) {
    const post = AI_BLOG_POSTS[params.slug];
    return [
      { id: 'og', alt: post.title, size, contentType },
      { id: 'og-lt', alt: post.lt.title, size, contentType },
    ];
  }
  const alt = isValidBlogSlug(params.slug) ? BLOG_POSTS[params.slug]!.title : 'Blog Post';
  return [{ id: 'og', alt, size, contentType }];
}
