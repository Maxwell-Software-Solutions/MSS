import type { Metadata } from 'next';
import Link from '@/app/components/IntentLink';
import type { ReactElement } from 'react';
import StructuredData from '@/app/components/StructuredData';
import ListCompareTool from './ListCompareTool';
import { PAGES } from '@/lib/seo/data';
import { generateBreadcrumbSchema, generateWebPageSchema } from '@/lib/seo/structured-data';
import { generateMetadata as genMeta } from '@/lib/seo/utils';

/**
 * Free Lithuanian tool: paste two lists (say an invoice and a delivery note) and see what does not match.
 *
 * Everything runs in the visitor's browser: no upload, no server call, no storage, no analytics on the content.
 * Same rules as the document-check page it leads to: its own /lt/ address, which the middleware serves from the
 * Lithuanian build, so it renders <html lang="lt">; no price, client name or statistic in the copy. What is free
 * follows the owner's one rule (10 Dec 2026), word for word as on the document-check page.
 */
const PAGE = PAGES.listCompareLt!;

// Lithuanian only: whole title, Lithuanian locale, canonical and hreflang pointing at itself (from the registry)
export const metadata: Metadata = genMeta('listCompareLt', 'lt');

export default function ListComparePage(): ReactElement {
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Pradžia', url: '/?lang=lt' },
    { name: 'Sąrašų palyginimas', url: PAGE.canonical },
  ]);
  const webPage = generateWebPageSchema({ path: PAGE.canonical, name: PAGE.title, description: PAGE.description, lang: 'lt' });

  return (
    <>
      <StructuredData schema={[breadcrumb, webPage]} />

      <header className="wrap page-head">
        <div className="eyebrow">Nemokamas įrankis</div>
        <h1>Palyginkite du sąrašus ir pamatykite, kas nesutampa</h1>
        <p className="lead">
          Įklijuokite du sąrašus, nukopijuotus iš Excel ar PDF, pavyzdžiui, sąskaitos ir važtaraščio eilutes. Iš karto
          matysite, kurie kodai ar kiekiai skiriasi.
        </p>
      </header>

      <section aria-labelledby="tool-heading" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2 id="tool-heading">Įklijuokite sąrašus</h2>
          </div>
          <ListCompareTool />
        </div>
      </section>

      <section className="band" aria-labelledby="more-heading">
        <div className="wrap band-split">
          <h2 id="more-heading">Reikia daugiau nei paprastų sąrašų?</h2>
          <p>
            Sudėtingesniems dokumentams (PDF, skenuoti, užsienio kalbomis) siūlome DI agentą su žmogaus patvirtinimu.
            Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas.
            Prieš gaudami jūsų dokumentus, pasirašome konfidencialumo sutartį.
          </p>
          <p className="measure mt-4 text-secondary">
            Sąskaitų faktūrų nuskaitymą ir tikrinimą aprašome puslapyje{' '}
            <Link href="/services/invoice-checking?lang=lt" className="link">
              Sąskaitų faktūrų skaitmenizavimas ir tikrinimas su DI
            </Link>
            .
          </p>
          <div className="band-actions">
            <Link href="/lt/dokumentu-sutikrinimas" className="btn btn-accent btn-lg">
              Dokumentų sutikrinimas su DI agentu
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
