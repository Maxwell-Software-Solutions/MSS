import type { Metadata } from 'next';
import Link from '@/app/components/IntentLink';
import { Fragment, type ReactElement } from 'react';
import StructuredData from '@/app/components/StructuredData';
import DemoClip from './DemoClip';
import { CONTACT_EMAIL } from '@/app/[lang]/contact/contact.constants';
import { BOOKING_URL } from '@/lib/booking';
import { PAGES, SITE_CONFIG } from '@/lib/seo/data';
import { generateBreadcrumbSchema, generateFAQSchema, generateWebPageSchema } from '@/lib/seo/structured-data';
import { generateMetadata as genMeta } from '@/lib/seo/utils';

/**
 * Lithuanian landing page for document cross-checking.
 *
 * Plain invoice scanning is already offered in Lithuania, so the pitch is the check between documents:
 * an AI flags what does not match, and a named person approves each line, all remotely. Reading and checking incoming
 * invoices is offered too; the first question links the invoice checking service page.
 *
 * Its own /lt/ address (not the site's cookie or `?lang=` switch) so search engines and shared links always get
 * Lithuanian text. The middleware serves /lt/ addresses from the Lithuanian build, which renders <html lang="lt">.
 * No price, client name or figure belongs on this page. What is free, one rule on every page (owner, 10 Dec 2026):
 * the first call and a written note on one sample set are free; the pilot is paid.
 */
const PAGE = PAGES.documentCrossCheckLt!;
const PAGE_URL = `${SITE_CONFIG.url}${PAGE.canonical}`;

/** Where the main button writes to, subject filled in. No documents yet: the non-disclosure agreement comes first. */
const CHECK_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Dėl dokumentų sutikrinimo')}`;
const CHECK_LABEL = 'Parašykite mums ir gausite rašytinę pastabą dėl vieno rinkinio';
const BOOK_LABEL = 'Rezervuoti 30 min. pokalbį';
/** The owner's wording of what is free, word for word; the same sentence stands on /lt/sarasu-palyginimas. */
const FREE_RULE = 'Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas.';

// Lithuanian only: whole title, Lithuanian locale, canonical and hreflang pointing at itself (from the registry)
export const metadata: Metadata = genMeta('documentCrossCheckLt', 'lt');

const examples = [
  {
    title: 'Siuntos rinkinys',
    body: 'Sąskaita, važtaraštis, CMR ir pakavimo lapas, dažnai skirtingomis kalbomis. Lyginame kiekius, svorius, prekių kodus, gavėją ir datas.',
    flag: 'Pavyzdys: sąskaitoje didesnis kiekis nei važtaraštyje.',
  },
  {
    title: 'Brėžinys ir detalių sąrašas',
    body: 'Brėžinio pozicijos prieš detalių sąrašą ar užsakymą. Tikriname pozicijas, kiekius, medžiagas ir žymėjimus.',
    flag: 'Pavyzdys: brėžinyje nurodyta viena medžiaga, o užsakyme kita.',
  },
  {
    title: 'Sertifikatai',
    body: 'Kokybės ir medžiagų sertifikatai prie gautos siuntos. Tikriname partiją, produktą, standartą ir galiojimo datą.',
    flag: 'Pavyzdys: sertifikate kita partija nei važtaraštyje arba pasibaigęs galiojimas.',
  },
];

const steps = [
  {
    title: 'Atsiunčiate',
    body: 'Vieną dokumentų rinkinį el. paštu: PDF arba skenuotus failus. Prieš tai pasirašome konfidencialumo sutartį.',
  },
  {
    title: 'DI palygina',
    body: 'DI sutikrina dokumentus tarpusavyje ir pažymi rastus nesutapimus: kuriuose dokumentuose ir kokios reikšmės skiriasi.',
  },
  {
    title: 'Žmogus tvirtina',
    body: 'Jums grąžiname patikrintą rinkinį, o kiekvieną pažymėtą eilutę patvirtina arba atmeta jūsų paskirtas darbuotojas.',
  },
];

/** An answer: text and links, read in order. The FAQPage structured data gets the same words without the links. */
type AnswerPart = string | { text: string; href: string };

const questions: Array<{ question: string; answer: AnswerPart[] }> = [
  {
    question: 'Ar tai sąskaitų nuskaitymas?',
    answer: [
      'Ne, šiame puslapyje kalbame apie dokumentų sutikrinimą: lyginame dokumentus tarpusavyje ir ieškome, kas nesutampa. Sąskaitų faktūrų nuskaitymą ir tikrinimą aprašome puslapyje „',
      { text: 'Sąskaitų faktūrų skaitmenizavimas ir tikrinimas su DI', href: '/services/invoice-checking?lang=lt' },
      '“.',
    ],
  },
  {
    question: 'Ar dokumentai gali būti ne lietuvių kalba?',
    answer: ['Taip. Pavyzdžiui, CMR ir pakavimo lapai iš užsienio tiekėjų dažnai būna kitomis kalbomis.'],
  },
  {
    question: 'Ar DI gali suklysti?',
    answer: ['Gali, todėl jis nieko netvirtina pats. Kiekvieną eilutę patvirtina arba atmeta žmogus.'],
  },
  {
    question: 'Ką daryti su asmens duomenimis dokumentuose?',
    answer: [
      'Jei dokumentuose yra asmens duomenų, kurių patikrai nereikia, prieš siųsdami juos užtamsinkite. Konfidencialumo sutartį pasirašome prieš gaudami jūsų dokumentus. Kaip tvarkome duomenis, aprašyta ',
      { text: 'Privatumo politikoje', href: '/privacy?lang=lt' },
      '.',
    ],
  },
];

const answerText = (parts: AnswerPart[]): string => parts.map((part) => (typeof part === 'string' ? part : part.text)).join('');

export default function DocumentCrossCheckPage(): ReactElement {
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Pradžia', url: '/?lang=lt' },
    { name: 'Dokumentų sutikrinimas', url: PAGE.canonical },
  ]);
  const webPage = {
    ...generateWebPageSchema({ path: PAGE.canonical, name: PAGE.title, description: PAGE.description, lang: 'lt' }),
    about: {
      '@type': 'Service',
      name: 'Dokumentų sutikrinimas su DI',
      description: PAGE.description,
      serviceType: 'Dokumentų sutikrinimas',
      areaServed: { '@type': 'Country', name: 'Lietuva' },
      provider: { '@id': `${SITE_CONFIG.url}/#organization` },
    },
  };
  const faq = generateFAQSchema(
    questions.map((item) => ({ question: item.question, answer: answerText(item.answer) })),
    { id: `${PAGE_URL}#faq`, lang: 'lt' }
  );

  return (
    <>
      <StructuredData schema={[breadcrumb, webPage, faq]} />

      <header className="wrap page-head">
        <div className="doc-hero">
          <div className="doc-hero-copy">
            <h1>Dokumentų sutikrinimas su DI</h1>
            <p className="lead">Sąskaitoje vienas kiekis, važtaraštyje kitas. Mes randame nesutapimus.</p>
            <p className="lead">
              Dirbtinis intelektas (DI) palygina jūsų dokumentus tarpusavyje (sąskaitą su važtaraščiu, CMR su pakavimo
              lapu, brėžinį su detalių sąrašu, sertifikatus su užsakymu) ir pažymi, kas nesutampa. Kiekvieną eilutę
              tvirtina žmogus.
            </p>
            <p>
              Tai ne sąskaitų nuskaitymas. Mes lyginame skirtingų tipų dokumentus, taip pat užsienio kalbomis, ir parodome,
              kur jie prieštarauja vienas kitam.
            </p>
            <p>
              {FREE_RULE} Pirmiausia pasirašome konfidencialumo sutartį, tada atsiunčiate dokumentus. Viskas vyksta
              nuotoliu, vizitų nereikia. Jei laiško langas neatsidaro, rašykite adresu {CONTACT_EMAIL}.
            </p>
            <div className="page-actions">
              <a href={CHECK_MAILTO} className="btn btn-accent btn-lg">
                {CHECK_LABEL}
              </a>
              <a href={BOOKING_URL} className="btn btn-lg" target="_blank" rel="noopener noreferrer">
                {BOOK_LABEL}
              </a>
            </div>
            <p className="form-note">
              Paprastus sąrašus galite palyginti patys:{' '}
              <Link href="/lt/sarasu-palyginimas" className="link">
                nemokamas sąrašų palyginimo įrankis
              </Link>
              . Jei važtaraščius pildote patys, pravers{' '}
              <Link href="/lt/cmr-vaztarastis" className="link">
                užpildytas CMR pavyzdys
              </Link>{' '}
              ir{' '}
              <Link href="/lt/krovinio-vaztarastis" className="link">
                krovinio važtaraščio forma
              </Link>
              .
            </p>
          </div>
          <DemoClip />
        </div>
      </header>

      <section aria-labelledby="examples-heading" className="section">
        <div className="wrap">
          <div className="section-head section-head-split">
            <h2 id="examples-heading">Ką sutikriname: trys pavyzdžiai</h2>
            <p className="lead">Dokumentai, kurie turėtų sutapti, bet ne visada sutampa. Štai kaip atrodo patikra.</p>
          </div>
          <div className="columns columns-3">
            {examples.map((example) => (
              <article key={example.title} className="service">
                <h3>{example.title}</h3>
                <p>{example.body}</p>
                <p className="service-meta">{example.flag}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="approval-heading" className="section section-tone">
        <div className="wrap">
          <div className="section-head section-head-split">
            <h2 id="approval-heading">Kiekvieną eilutę tvirtina žmogus</h2>
            <p className="lead">
              DI siūlo, sprendžia žmogus. Kiekvieną pažymėtą eilutę peržiūri ir patvirtina arba atmeta jūsų paskirtas
              darbuotojas, o ne programa.
            </p>
          </div>
          <ol className="steps steps-3">
            {steps.map((step, index) => (
              <li key={step.title} className="step">
                <div className="step-index">{index + 1}</div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-heading" className="section">
        <div className="wrap split split-sticky">
          <h2 id="faq-heading">Dažni klausimai</h2>
          <div>
            {questions.map((item) => (
              <div key={item.question} className="qa-item">
                <h3>{item.question}</h3>
                <p>
                  {item.answer.map((part, index) => (
                    <Fragment key={index}>
                      {typeof part === 'string' ? (
                        part
                      ) : (
                        <Link href={part.href} className="link">
                          {part.text}
                        </Link>
                      )}
                    </Fragment>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="start-heading">
        <div className="wrap band-split">
          <h2 id="start-heading">Pradėkite nuo vieno rinkinio</h2>
          <p>
            Parašykite adresu {CONTACT_EMAIL}. Pirmiausia pasirašome konfidencialumo sutartį, tada atsiunčiate vieną
            dokumentų rinkinį, o mes raštu aprašome, kaip DI jį tikrintų ir ką tvirtintų žmogus. {FREE_RULE} Viskas
            vyksta nuotoliu.
          </p>
          <div className="band-actions">
            <a href={CHECK_MAILTO} className="btn btn-accent btn-lg">
              {CHECK_LABEL}
            </a>
            <a href={BOOKING_URL} className="btn btn-lg" target="_blank" rel="noopener noreferrer">
              {BOOK_LABEL}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
