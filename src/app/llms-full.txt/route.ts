import { buildLlmsFull } from '@/lib/seo/llms-full';

/**
 * /llms-full.txt: the full text behind /llms.txt (public/llms.txt links it), built from the same content as the pages
 * (src/lib/seo/llms-full.ts). Rendered once at build time. The middleware matcher skips .txt addresses, so one
 * address serves both languages.
 */
export const dynamic = 'force-static';

export function GET(): Response {
  return new Response(buildLlmsFull(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
