/** @jest-environment node */
import { NextRequest } from 'next/server';
import { middleware } from '@/middleware';
import { SERVICE_PAGE_SLUGS } from './slugs';

// NextResponse.rewrite reports where it sends the request in this header
const rewrittenTo = (response: Response | void): string | null => {
  const target = response ? response.headers.get('x-middleware-rewrite') : null;
  return target ? new URL(target).pathname : null;
};

describe('service page language routing', () => {
  it.each(SERVICE_PAGE_SLUGS)('serves /services/%s?lang=lt from the Lithuanian build, the plain path in English', (slug) => {
    const lt = middleware(new NextRequest(`http://localhost/services/${slug}?lang=lt`));
    expect(lt?.headers.get('location') ?? null).toBeNull();
    expect(rewrittenTo(lt)).toBe(`/lt/services/${slug}`);
    expect(rewrittenTo(middleware(new NextRequest(`http://localhost/services/${slug}`)))).toBe(`/en/services/${slug}`);
  });
});
