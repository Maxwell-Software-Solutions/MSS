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
          Įklijuokite du sąrašus, nukopijuotus iš „Excel“ ar PDF, pavyzdžiui, sąskaitos ir važtaraščio eilutes. Iš karto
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

      <section aria-labelledby="formula-heading" className="section">
        <div className="wrap">
          <div className="split split-sticky border-t border-border-strong pt-6">
            <h2 id="formula-heading">Kaip palyginti du stulpelius „Excel“ formule</h2>
            <div>
              <p className="measure text-secondary">
                Jei kodai jau yra „Excel“ lape, pavyzdžiui, A ir B stulpeliuose, į langelį C2 įrašykite šią formulę ir
                nukopijuokite ją žemyn:
              </p>
              <p className="note mt-4">
                <code>=IF(COUNTIF(B:B;A2)=0;&quot;nėra&quot;;&quot;yra&quot;)</code>
              </p>
              <p className="mt-4 measure text-secondary">
                Prie kiekvieno A stulpelio kodo matysite, ar jis yra B stulpelyje. Jei „Excel“ formulės nepriima, vietoj kabliataškių rašykite kablelius. Funkciją COUNTIF ir jos apribojimus aprašo{' '}
                <a
                  href="https://support.microsoft.com/lt-lt/excel/get-started/use-the-countif-function-in-microsoft-excel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link"
                >
                  „Microsoft“<span className="sr-only"> (atsidaro naujame skirtuke)</span>
                </a>
                .
              </p>
              <p className="mt-4 measure text-secondary">
                Formulė parodo tik tai, ar A stulpelio kodas yra B stulpelyje. Didžiųjų ir mažųjų raidžių ji neskiria, kodus 00451 ir 451 laiko vienodais, o dėl tarpo kodo pradžioje ar gale gali parašyti „nėra“, nors kodas yra. Kiekių ji nelygina.
                Įrankis šio puslapio viršuje palygina ir kodus, ir kiekius, o tarpų kodo pradžioje ir gale nepaiso.
              </p>
            </div>
          </div>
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
            Sąskaitų faktūrų nuskaitymą ir tikrinimą aprašome puslapyje „
            <Link href="/services/invoice-checking?lang=lt" className="link">
              Sąskaitų faktūrų skaitmenizavimas ir tikrinimas su DI
            </Link>
            “, o{' '}
            <Link href="/lt/pdf-i-excel" className="link">
              kaip konvertuoti PDF į „Excel“
            </Link>
            , rašome atskirame gide.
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
