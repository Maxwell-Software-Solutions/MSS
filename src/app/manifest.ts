import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/seo/data';

/** Web app manifest, served at /manifest.webmanifest (the old /manifest.json redirects here). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.name,
    short_name: 'Maxwell',
    description: SITE_CONFIG.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0a0a',
    theme_color: '#0a0a0a',
    icons: [
      { src: '/icon2.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon3.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon4.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    categories: ['business', 'productivity'],
    lang: 'en',
    dir: 'ltr',
  };
}
