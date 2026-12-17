import { policyDocx } from '@/app/[lang]/blog/ai-posts/policy-docx';
import { DOCX_TYPE } from '@/lib/docx';

/**
 * The AI use policy template as a Word file (Lithuanian version), built once at build time from the post's own text
 * (policy-docx.ts). The middleware lets addresses with a dot through unchanged. Not for search results: the page is.
 */
export const dynamic = 'force-static';

export function GET(): Response {
  return new Response(new Uint8Array(policyDocx('lt')), {
    headers: {
      'Content-Type': DOCX_TYPE,
      'Content-Disposition': 'attachment; filename="di-naudojimo-tvarka.docx"',
      'X-Robots-Tag': 'noindex',
    },
  });
}
