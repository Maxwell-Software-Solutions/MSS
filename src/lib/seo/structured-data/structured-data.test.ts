/** @jest-environment node */
import { founders } from '@/app/[lang]/about/founders-data';
import { CONTACT_EMAIL, CONTACT_PHONE } from '@/app/[lang]/contact/contact.constants';
import { COMPANY } from '@/lib/legal/company';
import ltDictionary from '@/lib/translations/lt.json';
import { BLOG_POSTS, MORE_SERVICE_KEYS, PAGES, SERVICES, SERVICE_ANCHORS } from '../data';
import { toSchemaDateTime } from './date';
import {
  founderAnchor,
  generateBlogPostingSchema,
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateLocalBusinessSchema,
  generateOrganizationSchema,
  generatePersonSchemas,
  generateServiceCatalogSchema,
  generateServiceSchema,
  generateWebPageSchema,
  generateWebSiteSchema,
  type JsonLdNode,
} from './index';

const SITE = 'https://www.maxwellsoftwaresolutions.com';
const ORG = { '@id': `${SITE}/#organization` };
const WEBSITE = { '@id': `${SITE}/#website` };

/** Every node a page could carry, in both languages */
const allNodes = (): JsonLdNode[] => [
  generateOrganizationSchema(),
  generateWebSiteSchema(),
  generateLocalBusinessSchema(),
  ...generateServiceCatalogSchema('en'),
  ...generateServiceCatalogSchema('lt'),
  ...MORE_SERVICE_KEYS.flatMap((key) => [generateServiceSchema(key, 'en'), generateServiceSchema(key, 'lt')]),
  ...generatePersonSchemas(),
  ...Object.keys(BLOG_POSTS).map(generateBlogPostingSchema),
  generateWebPageSchema({ path: '/about', name: 'About', description: 'About us', lang: 'en', type: 'AboutPage' }),
  generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'About', url: '/about' },
  ]),
  generateFAQSchema([{ question: 'Q?', answer: 'A.' }]),
];

/** Every object nested anywhere in a node */
function walk(value: unknown, visit: (node: Record<string, unknown>) => void): void {
  if (Array.isArray(value)) value.forEach((item) => walk(item, visit));
  else if (value && typeof value === 'object') {
    visit(value as Record<string, unknown>);
    Object.values(value).forEach((item) => walk(item, visit));
  }
}

describe('every node', () => {
  it('carries @context, since each is rendered as its own script element', () => {
    for (const node of allNodes()) expect(node['@context']).toBe('https://schema.org');
  });

  it('serialises to JSON with no en or em dash', () => {
    expect(JSON.stringify(allNodes())).not.toMatch(/[\u2013\u2014]/);
  });

  it('has a single Organization: no other or anonymous Organization node anywhere', () => {
    const organizations: Array<Record<string, unknown>> = [];
    walk(allNodes(), (node) => {
      if (node['@type'] === 'Organization') organizations.push(node);
    });
    expect(organizations).toHaveLength(1);
    expect(organizations[0]!['@id']).toBe(ORG['@id']);
  });

  it('uses only absolute https://www. URLs in url, item and image fields', () => {
    walk(allNodes(), (node) => {
      for (const key of ['url', 'item', 'image', 'contentUrl']) {
        const value = node[key];
        if (typeof value === 'string') expect(value.startsWith(`${SITE}/`)).toBe(true);
      }
    });
  });
});

describe('Organization', () => {
  const org = generateOrganizationSchema();

  it('has the company facts', () => {
    expect(org).toMatchObject({
      '@type': 'Organization',
      '@id': ORG['@id'],
      name: 'Maxwell Software Solutions',
      legalName: 'Maxwell software solutions, MB',
      url: `${SITE}/`,
      logo: { '@type': 'ImageObject', '@id': `${SITE}/#logo`, url: `${SITE}/icon3.png` },
      foundingDate: '2025-10-03',
      identifier: { '@type': 'PropertyValue', value: COMPANY.code },
      iso6523Code: `0200:${COMPANY.code}`,
      address: {
        streetAddress: COMPANY.street,
        postalCode: 'LT-10240',
        addressLocality: 'Vilnius',
        addressCountry: 'LT',
      },
      telephone: CONTACT_PHONE,
    });
  });

  it('gives admin@ as the email everywhere, never support@', () => {
    expect(CONTACT_EMAIL).toBe('admin@maxwellsoftwaresolutions.com');
    expect(org.email).toBe(CONTACT_EMAIL);
    expect(org.contactPoint).toEqual([expect.objectContaining({ contactType: 'sales', email: CONTACT_EMAIL })]);
    expect(generateLocalBusinessSchema().email).toBe(CONTACT_EMAIL);
    expect(JSON.stringify(allNodes())).not.toMatch(/support@/);
  });

  it('names the three founders by their Person ids', () => {
    expect(org.founder).toEqual([
      { '@type': 'Person', '@id': `${SITE}/about#mantas-maxwell-brasiunas`, name: 'Mantas Maxwell Brasiunas' },
      { '@type': 'Person', '@id': `${SITE}/about#petras-rolinskij`, name: 'Petras Rolinskij' },
      { '@type': 'Person', '@id': `${SITE}/about#marek-wolosewicz`, name: 'Marek Wolosewicz' },
    ]);
  });

  it('lists the eleven live profiles in sameAs', () => {
    const sameAs = org.sameAs as string[];
    expect(sameAs).toHaveLength(11);
    expect(new Set(sameAs).size).toBe(11);
    for (const host of ['linkedin.com', 'github.com', 'rekvizitai.vz.lt', 'x.com', 'youtube.com', 'crunchbase.com',
      'f6s.com', 'wellfound.com', 'clutch.co', 'goodfirms.co', 'eu-startups.com']) {
      expect(sameAs.some((url) => new URL(url).host.endsWith(host))).toBe(true);
    }
  });
});

describe('WebSite and ProfessionalService', () => {
  it('WebSite has @id, name, url, both languages and the Organization as publisher', () => {
    expect(generateWebSiteSchema()).toMatchObject({
      '@type': 'WebSite',
      '@id': WEBSITE['@id'],
      name: 'Maxwell Software Solutions',
      url: `${SITE}/`,
      inLanguage: ['en', 'lt'],
      publisher: ORG,
    });
  });

  it('ProfessionalService has address, geo, phone, hours, url and the Organization as parent, and no prices', () => {
    const business = generateLocalBusinessSchema();
    expect(business).toMatchObject({
      '@type': 'ProfessionalService',
      '@id': `${SITE}/#localbusiness`,
      url: `${SITE}/`,
      telephone: CONTACT_PHONE,
      address: { streetAddress: COMPANY.street },
      geo: { '@type': 'GeoCoordinates', latitude: 54.6872, longitude: 25.2797 },
      parentOrganization: ORG,
      image: `${SITE}/opengraph-image`,
    });
    expect(business.openingHoursSpecification).toEqual([
      expect.objectContaining({ opens: '09:00', closes: '17:00' }),
    ]);
    expect(business).not.toHaveProperty('priceRange');
    expect(business).not.toHaveProperty('hasOfferCatalog');
  });
});

describe('Service catalog', () => {
  it.each(['en', 'lt'] as const)('%s: an OfferCatalog of six complete Service nodes', (lang) => {
    const [catalog, ...services] = generateServiceCatalogSchema(lang);
    expect(catalog).toMatchObject({ '@type': 'OfferCatalog', '@id': `${SITE}/#services`, numberOfItems: 6 });
    expect(catalog!.itemListElement).toEqual(SERVICE_ANCHORS.map((a) => ({ '@id': `${SITE}/#service-${a}` })));
    expect(services).toHaveLength(6);
    services.forEach((service, i) => {
      const anchor = SERVICE_ANCHORS[i]!;
      // the url is the service's own page, /services/<slug>, in the page language
      const page = PAGES[SERVICES[anchor].pageKey]!;
      expect(page.canonical).toMatch(/^\/services\/[a-z-]+$/);
      expect(service).toMatchObject({
        '@type': 'Service',
        '@id': `${SITE}/#service-${anchor}`,
        url: `${SITE}${page.canonical}${lang === 'lt' ? '?lang=lt' : ''}`,
        provider: ORG,
        areaServed: [
          { '@type': 'Country', name: 'Lithuania' },
          { '@type': 'Place', name: 'European Union' },
        ],
      });
      for (const key of ['name', 'description', 'serviceType']) expect(service[key]).toEqual(expect.any(String));
    });
  });

  it('names the six core services of the wide AI offer', () => {
    const names = generateServiceCatalogSchema('en')
      .slice(1)
      .map((s) => s.name as string)
      .join(' | ');
    for (const phrase of [
      'Custom AI solutions',
      'AI agents and automation',
      'Business process automation',
      'document checking and data extraction',
      'AI adoption and strategy',
      'AI product development',
    ]) {
      expect(names).toContain(phrase);
    }
  });

  it.each(['en', 'lt'] as const)('%s: the service page carries the same Service node as the catalog', (lang) => {
    const catalog = generateServiceCatalogSchema(lang).slice(1);
    SERVICE_ANCHORS.forEach((anchor, i) => expect(generateServiceSchema(anchor, lang)).toEqual(catalog[i]));
  });

  it('gives every core service its own bilingual page in the registry', () => {
    const keys = SERVICE_ANCHORS.map((anchor) => SERVICES[anchor].pageKey);
    expect(new Set(keys).size).toBe(SERVICE_ANCHORS.length);
    for (const key of keys) {
      expect(PAGES[key]).toBeDefined();
      expect(PAGES[key]!.lt).toBeDefined();
    }
  });

  it.each(['en', 'lt'] as const)('%s: invoice checking has its own Service node outside the catalog, related to document checking', (lang) => {
    const catalog = generateServiceCatalogSchema(lang);
    for (const id of ['invoice-checking'] as const) {
      const service = SERVICES[id];
      const page = PAGES[service.pageKey]!;
      const node = generateServiceSchema(id, lang);
      expect(catalog.map((item) => item['@id'])).not.toContain(`${SITE}/#service-${id}`);
      expect(node).toEqual({
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${SITE}/#service-${id}`,
        name: service[lang].name,
        alternateName: service[lang === 'lt' ? 'en' : 'lt'].name,
        serviceType: service.serviceType,
        description: service[lang].description,
        url: `${SITE}${page.canonical}${lang === 'lt' ? '?lang=lt' : ''}`,
        provider: ORG,
        areaServed: [
          { '@type': 'Country', name: 'Lithuania' },
          { '@type': 'Place', name: 'European Union' },
        ],
        audience: expect.objectContaining({ '@type': 'BusinessAudience' }),
        // schema.org has availableLanguage on ServiceChannel, not on Service
        availableChannel: {
          '@type': 'ServiceChannel',
          serviceUrl: `${SITE}/contact${lang === 'lt' ? '?lang=lt' : ''}`,
          availableLanguage: ['lt', 'en'],
        },
        isRelatedTo: { '@id': `${SITE}/#service-${service.partOf}` },
      });
      // the page's own meta description, and a bilingual page of its own
      expect(service[lang].description).toBe(lang === 'lt' ? page.lt!.description : page.description);
      expect(service.partOf).toBe('document-checking');
    }
    // AI training names neither (its released node is unchanged)
    expect(generateServiceSchema('ai-training', lang)).not.toHaveProperty('isRelatedTo');
    expect(generateServiceSchema('ai-training', lang)).not.toHaveProperty('availableChannel');
  });

  it('writes the Lithuanian catalog in Lithuanian', () => {
    const [catalog, first] = generateServiceCatalogSchema('lt');
    expect(catalog!.name).toBe('DI paslaugos');
    expect(first!.name).toBe('Individualūs DI sprendimai verslui');
    expect(first!.alternateName).toBe('Custom AI solutions for business');
  });
});

describe('Person', () => {
  it('turns names into card anchors', () => {
    expect(founderAnchor('Mantas Maxwell Brasiunas')).toBe('mantas-maxwell-brasiunas');
    expect(founderAnchor('Petras Rolinskij')).toBe('petras-rolinskij');
    expect(founderAnchor('Marek Wolosewicz')).toBe('marek-wolosewicz');
    expect(founderAnchor('  Ąžuolas   Šimkus-Žvirblis ')).toBe('azuolas-simkus-zvirblis');
  });

  it('gives every founder a Person node at their About card, working for the Organization', () => {
    const people = generatePersonSchemas();
    expect(people).toHaveLength(founders.length);
    people.forEach((person, i) => {
      const founder = founders[i]!;
      const id = `${SITE}/about#${founderAnchor(founder.name)}`;
      expect(person).toMatchObject({
        '@type': 'Person',
        '@id': id,
        url: id,
        name: founder.name,
        jobTitle: founder.role,
        worksFor: ORG,
      });
      if (founder.photo) expect(person.image).toBe(`${SITE}${founder.photo}`);
    });
  });

  it('gives the role in the page language: on the Lithuanian About page, the role its card shows', () => {
    const lt = generatePersonSchemas('lt');
    expect(lt.map((person) => person['@id'])).toEqual(generatePersonSchemas().map((person) => person['@id']));
    expect(lt[0]).toMatchObject({
      name: 'Mantas Maxwell Brasiunas',
      jobTitle: 'Įkūrėjas, DI programinės įrangos inžinierius',
    });
    lt.forEach((person, i) => {
      const key = founders[i]!.name.split(' ')[0]!.toLowerCase();
      expect(person.jobTitle).toBe((ltDictionary as Record<string, string>)[`about.founder.${key}.role`]);
    });
    expect(generatePersonSchemas('en')[0]?.jobTitle).toBe('Founder, AI software engineer');
  });
});

describe('BlogPosting', () => {
  it.each(Object.keys(BLOG_POSTS))('%s: headline, dates, author, publisher, image', (slug) => {
    const post = BLOG_POSTS[slug]!;
    const url = `${SITE}/blog/${slug}`;
    const node = generateBlogPostingSchema(slug);
    expect(node).toMatchObject({
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      url,
      mainEntityOfPage: { '@id': url },
      isPartOf: WEBSITE,
      inLanguage: 'en',
      headline: post.title,
      description: post.description,
      datePublished: toSchemaDateTime(post.publishedTime),
      dateModified: toSchemaDateTime(post.modifiedTime),
      publisher: ORG,
      image: { '@type': 'ImageObject', url: `${url}/opengraph-image/og`, width: 1200, height: 630 },
    });
    expect((node.headline as string).length).toBeLessThanOrEqual(110);
    // Owner decision: the older posts keep the company as author; the AI posts name Mantas Maxwell Brasiunas
    const mantas = `${SITE}/about#mantas-maxwell-brasiunas`;
    expect(node.author).toEqual(
      post.author === 'Maxwell Software Solutions'
        ? ORG
        : { '@type': 'Person', '@id': mantas, name: 'Mantas Maxwell Brasiunas', url: mantas }
    );
    expect(Date.parse(String(node.dateModified))).toBeGreaterThanOrEqual(Date.parse(String(node.datePublished)));
  });

  it('names a founder as a Person with name and url when a post is theirs', () => {
    const slug = 'solid-principles';
    const original = BLOG_POSTS[slug]!.author;
    BLOG_POSTS[slug]!.author = 'Mantas Maxwell Brasiunas';
    try {
      const id = `${SITE}/about#mantas-maxwell-brasiunas`;
      expect(generateBlogPostingSchema(slug).author).toEqual({
        '@type': 'Person',
        '@id': id,
        name: 'Mantas Maxwell Brasiunas',
        url: id,
      });
    } finally {
      BLOG_POSTS[slug]!.author = original;
    }
  });

  it('throws for a slug that is not in the registry', () => {
    expect(() => generateBlogPostingSchema('no-such-post')).toThrow();
  });
});

describe('BreadcrumbList', () => {
  it('writes absolute item URLs, keeps ?lang=lt and takes its @id from the last item', () => {
    const node = generateBreadcrumbSchema([
      { name: 'Pradžia', url: '/?lang=lt' },
      { name: 'Paslaugos', url: '/services?lang=lt' },
    ]);
    expect(node).toEqual({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': `${SITE}/services?lang=lt#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Pradžia', item: `${SITE}/?lang=lt` },
        { '@type': 'ListItem', position: 2, name: 'Paslaugos', item: `${SITE}/services?lang=lt` },
      ],
    });
  });

  it('gives the home item the slash URL', () => {
    const node = generateBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Privacy Policy', url: '/privacy' },
    ]);
    expect((node.itemListElement as Array<{ item: string }>)[0]!.item).toBe(`${SITE}/`);
  });
});

describe('WebPage', () => {
  it('links a Lithuanian page to the WebSite, the Organization, its breadcrumb and its English version', () => {
    const node = generateWebPageSchema({
      path: '/services?lang=lt',
      name: 'DI ir programinės įrangos kūrimo paslaugos | Maxwell',
      description: PAGES.services!.lt!.description,
      lang: 'lt',
    });
    expect(node).toEqual({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${SITE}/services?lang=lt#webpage`,
      url: `${SITE}/services?lang=lt`,
      name: 'DI ir programinės įrangos kūrimo paslaugos | Maxwell',
      description: PAGES.services!.lt!.description,
      inLanguage: 'lt',
      isPartOf: WEBSITE,
      about: ORG,
      publisher: ORG,
      primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE}/og/lt/services.png`, width: 1200, height: 630 },
      breadcrumb: { '@id': `${SITE}/services?lang=lt#breadcrumb` },
      dateModified: '2026-12-22T00:00:00.000Z',
      translationOfWork: { '@id': `${SITE}/services#webpage` },
    });
  });

  it('gives the home page no breadcrumb and points English pages at their Lithuanian version', () => {
    const node = generateWebPageSchema({ path: '/', name: 'Home', description: 'Home page', lang: 'en' });
    expect(node['@id']).toBe(`${SITE}/#webpage`);
    expect(node).not.toHaveProperty('breadcrumb');
    expect(node.workTranslation).toEqual({ '@id': `${SITE}/?lang=lt#webpage` });
  });

  it('points at its main entity when given', () => {
    const node = generateWebPageSchema({
      path: '/services/ai-agents?lang=lt',
      name: 'x',
      description: 'y',
      lang: 'lt',
      mainEntity: `${SITE}/#service-ai-agents`,
    });
    expect(node.mainEntity).toEqual({ '@id': `${SITE}/#service-ai-agents` });
    expect(node.translationOfWork).toEqual({ '@id': `${SITE}/services/ai-agents#webpage` });
    expect(generateWebPageSchema({ path: '/about', name: 'x', description: 'y', lang: 'en' })).not.toHaveProperty(
      'mainEntity'
    );
  });

  it('takes the page type and date when given; /lt/ pages have no translation', () => {
    const node = generateWebPageSchema({
      path: '/lt/dokumentu-sutikrinimas',
      name: 'x',
      description: 'y',
      lang: 'lt',
      type: 'CollectionPage',
      dateModified: '2026-01-01',
    });
    expect(node['@type']).toBe('CollectionPage');
    expect(node.dateModified).toBe('2026-01-01T00:00:00.000Z');
    expect(node).not.toHaveProperty('workTranslation');
    expect(node).not.toHaveProperty('translationOfWork');
  });
});

describe('FAQPage', () => {
  it('keeps the plain-text questions and answers and takes an optional id and language', () => {
    const items = [{ question: 'Kiek kainuoja?', answer: 'Priklauso nuo apimties.' }];
    expect(generateFAQSchema(items, { id: `${SITE}/services?lang=lt#faq`, lang: 'lt' })).toEqual({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${SITE}/services?lang=lt#faq`,
      inLanguage: 'lt',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Kiek kainuoja?',
          acceptedAnswer: { '@type': 'Answer', text: 'Priklauso nuo apimties.' },
        },
      ],
    });
    expect(generateFAQSchema(items)).not.toHaveProperty('@id');
  });
});
