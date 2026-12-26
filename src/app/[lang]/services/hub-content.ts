import type { ServiceAnchor } from '@/lib/seo/data';

/**
 * Every word of the services hub (/services and /services?lang=lt), in English and Lithuanian.
 *
 * The page component renders it and the page file builds the FAQPage structured data from the same questions, so the
 * markup always equals the visible text. Links are written as English site paths; the page adds `?lang=lt` on the
 * Lithuanian version where the target page has a Lithuanian version (English-only and /lt/ pages stay as they are).
 * No prices, client names, statistics or dashes belong in this file (services.test.tsx checks the rendered page).
 */

export type HubLang = 'en' | 'lt';

/** A link: its visible text and the site path it opens. */
export interface HubLink {
  text: string;
  href: string;
}

/** Plain text, or text with links inside it (strings and links, read in order). */
export type RichText = string | ReadonlyArray<string | HubLink>;

/** One of the six core AI services: its own section with an H2, the text, and its own call to action. */
export interface HubSection {
  /** Section id: the anchor of the section on /services and the Service node id (`/#service-<id>`) */
  id: ServiceAnchor;
  heading: string;
  /** The first paragraph is the lead */
  paragraphs: readonly RichText[];
  cta: HubLink;
  /** The service's own page (/services/<slug>), linked beside the call to action */
  page: HubLink;
  /** Further links shown beside the call to action, such as a page that goes deeper into part of the service */
  more?: readonly HubLink[];
}

/** An engineering service card */
export interface HubCard {
  title: string;
  body: string;
  tagline: string;
}

/** A card pointing to an engineering page or tool; the title is the link when there is one target */
export interface HubLinkCard {
  title: string;
  href?: string;
  text: RichText;
}

export interface HubFaqItem {
  question: string;
  answer: string;
}

export interface HubContent {
  breadcrumb: { home: string; services: string };
  hero: { eyebrow: string; title: string; lead: string; description: string; note: string; location: string };
  sections: readonly HubSection[];
  process: {
    heading: string;
    description: string;
    steps: ReadonlyArray<{ title: string; body: string }>;
    note: string;
  };
  engineering: { heading: string; intro: string; cards: readonly HubCard[]; links: readonly HubLinkCard[] };
  faq: { heading: string; items: readonly HubFaqItem[] };
  cta: { title: string; body: string; primary: HubLink; secondary: HubLink };
}

/** The text of a RichText without its links */
export function plainText(text: RichText): string {
  return typeof text === 'string' ? text : text.map((part) => (typeof part === 'string' ? part : part.text)).join('');
}

const CONTACT = '/contact';

export const HUB_CONTENT: Readonly<Record<HubLang, HubContent>> = {
  en: {
    breadcrumb: { home: 'Home', services: 'Services' },
    hero: {
      eyebrow: 'Services',
      title: 'AI services for companies in Lithuania and the EU',
      lead: 'We help companies adopt AI, build AI agents and launch AI products, with the testing, monitoring and safe rollout that production needs.',
      description:
        'Every engagement starts from a business problem, not a model. We find where AI pays off, prove it with a working prototype, and take it into production inside your systems.',
      note: 'Start with one use case, prove its value, then expand.',
      location:
        'We are in Vilnius, Lithuania, and work with companies across Lithuania and the EU, in Lithuanian and English.',
    },
    sections: [
      {
        id: 'custom-ai-solutions',
        heading: 'Custom AI solutions',
        paragraphs: [
          'Every engagement starts from one business problem, not from a model.',
          'We take a process that costs your team time, or a product idea you want to test, and build the AI around it: the right model, the connection to your systems, the checks and the approval steps. We work with the major model providers, or with open models that run on your own infrastructure when your data must stay in-house. A working prototype on your own data usually takes a few weeks; we test it with the people who will use it, and only then do you decide on the full build.',
          'From the first release the solution is evaluated and its quality and cost are tracked, so you can see how well it works and what it costs to run. Good places to start: incoming e-mails and requests, orders and invoices, documents that must match each other, a knowledge assistant for your team or a new AI feature for your customers. Before any paid work starts, you get a written proposal with the scope and the price, and at the end your team gets documentation and training.',
        ],
        cta: { text: 'Discuss your AI project', href: CONTACT },
        page: { text: 'Learn more about custom AI solutions', href: '/services/custom-ai-solutions' },
      },
      {
        id: 'ai-agents',
        heading: 'Custom AI agents for business',
        paragraphs: [
          'An AI agent reads, decides and acts across your tools.',
          'We build agents that handle real tasks inside the systems you already use, such as your CRM or ERP, your document storage or your ticketing system, and that leave the decisions that matter to people. An agent can, for example, sort incoming requests and prepare replies, enter orders, update records, or check a document against a list and flag what does not match. Each agent works within clear limits: people approve the steps that matter, and every action it takes is logged, so you can see what it did and when.',
          'Before release we test the agent with evaluation sets, and in production we track its quality, latency and cost. We start with one task, prove its value on your own data and add the next task once the first one works. Before we get access to your systems or data we sign a non-disclosure agreement, and we ask only for the access the task needs. We build agents for companies in Lithuania, the other Baltic states and across the EU.',
        ],
        cta: { text: 'Discuss an AI agent', href: CONTACT },
        page: { text: 'Learn more about custom AI agents', href: '/services/ai-agents' },
      },
      {
        id: 'process-automation',
        heading: 'Business process automation with AI',
        paragraphs: [
          'Much office work repeats every day: reading e-mails, copying order details into the ERP, matching invoices with delivery notes, answering the same requests.',
          'Steps that always follow the same rules we automate with ordinary tools; AI takes the steps that need reading and judgement, such as free-text e-mails, PDFs and scanned documents. Together with your team we map the process, pick the steps where AI saves the most time and build the automation into the tools you already use. People keep the decisions: the AI prepares the work, a person approves the steps that matter, and every action is logged.',
          'We start with one process, measure the result on your own data and only then move to the next one. The automation can connect to your e-mail, CRM, ERP, accounting software or spreadsheets. At the end you get the working automation inside your tools, documentation, training for the people who use it and measured results that show what to automate next. This suits small and mid-sized companies as well as larger teams, in Lithuania and across the EU.',
        ],
        cta: { text: 'Talk about a process to automate', href: CONTACT },
        page: { text: 'Learn more about AI business process automation', href: '/services/process-automation' },
      },
      {
        id: 'document-checking',
        heading: 'AI document checking and data extraction',
        paragraphs: [
          'AI reads contracts, invoices, delivery notes, CMR, packing lists, drawings and certificates, checks them against each other or against your lists and rules, and flags the lines that do not match.',
          'For example, the invoice shows a larger quantity than the delivery note, the drawing names one material and the order another, or a certificate belongs to a different batch. Documents can be in different languages, as PDF files or scans. You get back the checked set with the differences found, showing which documents and values differ. The AI approves nothing on its own: a named person on your team approves or rejects every flagged line. This helps wherever documents from different sources must agree, for example in purchasing, logistics, warehousing or quality control.',
          [
            'The same reading step can also pull the data out of orders, invoices and other PDF documents and put it into your accounting software, ERP or spreadsheets. To start, we sign a non-disclosure agreement, then you send us one set of documents and we describe in writing how AI would check it and what a person would approve. For simple lists there is also a ',
            { text: 'free list comparison tool', href: '/lt/sarasu-palyginimas' },
            ' that runs in your browser (in Lithuanian).',
          ],
        ],
        cta: { text: 'Ask about document checking', href: CONTACT },
        page: { text: 'Learn more about AI document checking and data extraction', href: '/services/document-checking' },
        more: [
          { text: 'Learn more about AI invoice processing and checking', href: '/services/invoice-checking' },
          { text: 'More about document checking (in Lithuanian)', href: '/lt/dokumentu-sutikrinimas' },
        ],
      },
      {
        id: 'ai-strategy',
        heading: 'AI consultancy: adoption, strategy and training',
        paragraphs: [
          'If you are not yet sure where AI would help most, we start there.',
          'In workshops with your team we list the processes and ideas where AI could help, look at your data and systems, and rank the use cases by value and effort. You get a readiness check, a roadmap with quick wins and the risks to manage, and rules for how your company uses AI: who approves what, which data may be used and how results are checked. Where your software has to change first, a code and AI readiness audit shows what to fix before AI goes in.',
          'We then train your team to work with the new tools and processes, so the knowledge stays in your company. The usual next step is a prototype of the first chosen use case on your own data. We start where AI pays off, so the first proposals are the ones that bring value soonest. Workshops can run remotely, and we work with the people who know the processes best, so the list rests on real work rather than assumptions. This works for small and mid-sized companies as well as larger teams.',
        ],
        cta: { text: 'Plan your first AI use case', href: CONTACT },
        page: { text: 'Learn more about AI adoption strategy', href: '/services/ai-strategy' },
        more: [{ text: 'Learn more about AI training for companies', href: '/services/ai-training' }],
      },
      {
        id: 'ai-products',
        heading: 'AI product development and prototyping',
        paragraphs: [
          'For new products we build LLM features, knowledge assistants and AI integrations, on the major model providers or on open and local models when your data must stay in-house.',
          'We run our own work across several models, so we choose the model for each step on how it actually performs, not on how popular it is. First comes a working proof of concept, in weeks, so you can test the idea with real users and real data before committing to a full build. When the idea holds, we take it to production with tests and evaluation sets, monitoring, staged releases and human approval where it is needed, and hand it over with documentation and training for your team.',
          'Examples: an assistant that answers questions from your own documents, an AI feature inside your web application, or a tool that drafts and checks content for a person to approve. A prototype can also run as a fixed 2-week sprint, and after launch we can keep maintaining and improving the product.',
        ],
        cta: { text: 'Discuss a product idea', href: CONTACT },
        page: { text: 'Learn more about AI product development', href: '/services/ai-product-development' },
      },
    ],
    process: {
      heading: 'How we work',
      description:
        'A clear sequence from first question to a running system: find the value, prove it, build it properly and keep it working.',
      steps: [
        {
          title: 'Find the use case',
          body: 'Workshops with your team, a look at your data and systems, and a shortlist ranked by value and effort.',
        },
        {
          title: 'Prove it with a prototype',
          body: 'A working proof of concept on your own data, tested with the people who will use it.',
        },
        {
          title: 'Build for production',
          body: 'Integration with your systems, evaluations and tests, monitoring, and approval steps where people need them.',
        },
        {
          title: 'Hand over and improve',
          body: 'Training for your team, documentation, and measured results to decide what comes next.',
        },
      ],
      note: 'Before any paid work starts, you get a written proposal with the scope and the price. For existing software, step 1 can include a code and AI readiness audit.',
    },
    engineering: {
      heading: 'Software engineering services',
      intro:
        'AI features are still software. These services make them production-grade with audits, tests and evaluations, monitoring and safe rollout, and they stand on their own for any codebase.',
      cards: [
        {
          title: 'Code and AI readiness audit',
          body: 'Static analysis, architecture review and test coverage mapping, with a prioritised plan that shows what to fix before AI goes in.',
          tagline: 'Fast insight, clear roadmap',
        },
        {
          title: 'Testing and AI evaluations',
          body: 'A practical test pyramid, flaky test control and evaluation sets for AI features, so model and prompt changes are checked like any other code.',
          tagline: 'Confidence you can measure',
        },
        {
          title: 'Refactoring and modernisation',
          body: 'Pay down technical debt step by step and give AI features clean interfaces and reliable data to work with.',
          tagline: 'Less drag, more flow',
        },
        {
          title: 'Reliability and monitoring',
          body: 'SLOs, error budgets, tracing and incident drills, extended to AI: quality, latency and cost tracked in production.',
          tagline: 'Stability you can prove',
        },
        {
          title: 'CI/CD and safe rollout',
          body: 'Fast pipelines with quality gates, preview environments and staged releases, so new AI behaviour ships under control.',
          tagline: 'Ship faster, safer',
        },
      ],
      links: [
        {
          title: 'Code audit',
          href: '/services/code-audit',
          text: 'Independent review of architecture, testing, CI/CD, security, performance and maintainability, with a prioritised roadmap in 5 business days.',
        },
        {
          title: 'Sprint-in-a-Box',
          href: '/start-a-sprint',
          text: 'A focused 2-week sprint for an MVP, a feature or a proof of concept, at a fixed price agreed before it starts.',
        },
        {
          title: 'Senior developers',
          href: '/services/hire-developer',
          text: 'Senior React, Next.js and Node.js engineers for your team, on a sprint or a monthly retainer.',
        },
        {
          title: 'Fractional CTO',
          href: '/services/fractional-cto',
          text: 'Part-time technical leadership: architecture, hiring, vendor choices and investor due diligence.',
        },
        {
          title: 'CTO-in-a-Box',
          href: '/advisory',
          text: 'Async technical advice for founders on a monthly subscription.',
        },
        {
          title: 'All packages',
          href: '/services/packages',
          text: 'Compare the five engineering packages side by side.',
        },
        {
          title: 'Free tools',
          text: [
            { text: 'Code Health Score quiz', href: '/code-health-score' },
            ', ',
            { text: 'website scanner', href: '/website-scanner' },
            ', ',
            { text: 'list comparison tool', href: '/lt/sarasu-palyginimas' },
            ' (in Lithuanian).',
          ],
        },
      ],
    },
    faq: {
      heading: 'Frequently asked questions',
      items: [
        {
          question: 'How much does an AI project cost?',
          // The last sentence is the owner's rule of what is free, word for word, as on every page (10 Dec 2026)
          answer:
            'It depends on the scope: how many systems the solution connects to, how much and what kind of data it handles, and how much has to be built new. That is why we do not publish a price list. After the first 30-minute call you get a written proposal with the scope and the price, and paid work starts only when you agree to it. The first call and a written note on one sample set are free; the pilot is paid.',
        },
        {
          question: 'How long does an AI project take?',
          answer:
            'A first working prototype on your own data usually takes a few weeks. How long the full build takes depends on how many systems it connects to; we agree the stages and dates in the written proposal. A small, clearly scoped piece of work can also run as a fixed 2-week sprint.',
        },
        {
          question: 'How do we start?',
          answer:
            'Book a free 30-minute call or write to admin@maxwellsoftwaresolutions.com. Tell us about one process or product idea. In the call we look at fit, goals and the fastest path to a working result. If you want documents checked, we first sign a non-disclosure agreement, then you send us one set and get a written note on how AI would check it.',
        },
        {
          question: 'Which companies and industries do you work with?',
          answer:
            'Companies of any sector in Lithuania and the EU, small and mid-sized as well as larger ones. What matters is a clear process or product idea. Our case studies show AI that processes legal documents and an AI agent that updates a live website, with a person approving each change before it goes live. Our service pages describe other typical uses, for example checking invoices against delivery notes and CMR, or checking drawings and certificates.',
        },
        {
          question: 'How do you keep our data secure? Do you follow the GDPR?',
          answer:
            'Yes. We sign a non-disclosure agreement before we receive code or data. We work only with the access you give us for the project and, where the work allows, ask for read-only access or a sanitised export. Passwords, keys and tokens stay out of source code and e-mail. Where we handle personal data for you, we act as your processor under a data processing agreement (GDPR Article 28). When the project ends we delete or return your material, as you choose, except what the law requires us to keep.',
        },
        {
          question: 'Where is our data processed?',
          answer:
            'That depends on your data and your choice. We can build on the major model providers: some can keep processing in the EU, others process data in the US or worldwide. When your data must stay in-house, we can build on open models that run on your own infrastructure. Where we handle personal data for you, the processing follows the data processing agreement we sign with you.',
        },
        {
          question: 'Which languages do you work in?',
          answer:
            'Lithuanian and English. The documents we process can also be in other languages, for example CMR and packing lists from foreign suppliers.',
        },
        {
          question: 'Do you support the solution after launch?',
          answer:
            'Yes. Every project ends with training for your team, documentation and measured results that show what to do next. After that we can keep improving and maintaining the solution and keep tracking its quality and cost in production.',
        },
        {
          question: 'Can the AI make mistakes? Who stays in control?',
          answer:
            'It can, so it does not approve anything important on its own. Agents work within clear limits, people approve the steps that matter, and every action is logged. Before release we test AI features with evaluation sets, like any other code, so model and prompt changes are checked before they reach your users.',
        },
        {
          question: 'Where are you based? Do we need to meet in person?',
          answer:
            'We are in Vilnius, Lithuania: Maxwell software solutions, MB, company code 307462076, registered office Gvazdikų Sodų 4-oji g. 4, LT-10240 Vilnius. We work remotely with companies across Lithuania and the EU: calls are online and, once a non-disclosure agreement is signed, documents can be sent by e-mail, so no visits are needed.',
        },
      ],
    },
    cta: {
      title: 'Book a discovery call',
      body: 'Tell us about the process or product you have in mind. In one short call we look at fit, goals and the fastest path to a working result. No obligation.',
      primary: { text: 'Book a discovery call', href: CONTACT },
      secondary: { text: 'See case studies', href: '/case-studies' },
    },
  },

  lt: {
    breadcrumb: { home: 'Pradžia', services: 'Paslaugos' },
    hero: {
      eyebrow: 'Paslaugos',
      title: 'DI paslaugos įmonėms Lietuvoje ir ES',
      lead: 'Padedame įmonėms pritaikyti dirbtinį intelektą (DI), kurti DI agentus ir paleisti DI produktus. Pasirūpiname testavimu, stebėsena ir saugiu diegimu, kurių reikia kasdien naudojamoms sistemoms.',
      description:
        'Kiekvienas projektas prasideda nuo verslo problemos, o ne nuo modelio. Randame, kur DI atsiperka, įrodome tai veikiančiu prototipu ir įdiegiame sprendimą jūsų sistemose.',
      note: 'Pradėkite nuo vieno DI pritaikymo, įsitikinkite jo verte, tada plėskite DI naudojimą.',
      location: 'Esame Vilniuje. Su įmonėmis visoje Lietuvoje ir ES dirbame lietuvių bei anglų kalbomis.',
    },
    sections: [
      {
        id: 'custom-ai-solutions',
        heading: 'Individualūs DI sprendimai įmonėms',
        paragraphs: [
          'Kiekvienas projektas prasideda nuo verslo problemos, o ne nuo modelio.',
          'Išsirenkame procesą, kuris jūsų komandai atima daug laiko, arba produkto idėją, kurią norite išbandyti, ir sukuriame tam pritaikytą DI sprendimą: parenkame modelį, susiejame jį su jūsų sistemomis, numatome patikras ir patvirtinimo etapus. Dirbame su pagrindinių tiekėjų modeliais, o kai duomenys turi likti jūsų įmonėje, su atviraisiais modeliais, veikiančiais jūsų infrastruktūroje. Veikiantį prototipą su jūsų duomenimis paprastai parengiame per kelias savaites. Jį išbandome su žmonėmis, kurie juo naudosis, ir tik tada nusprendžiate, ar kurti visą sistemą.',
          'Nuo pirmojo diegimo sprendimą vertiname, stebime jo kokybę ir sąnaudas, todėl matote, ar jis gerai veikia ir kiek kainuoja jį naudoti. Nuo ko galima pradėti: gaunami el. laiškai ir užklausos, užsakymai ir sąskaitos, dokumentai, kurie turi sutapti, žinių asistentas komandai arba nauja DI funkcija jūsų klientams. Prieš pradėdami mokamus darbus, raštu pateikiame pasiūlymą su darbų apimtimi ir kaina, o projekto pabaigoje perduodame dokumentaciją ir mokome jūsų komandą. Kiekvieno etapo rezultatus aptariame kartu, todėl žinote, kas jau padaryta ir kas bus daroma toliau.',
        ],
        cta: { text: 'Aptarti DI projektą', href: CONTACT },
        page: { text: 'Daugiau apie individualius DI sprendimus', href: '/services/custom-ai-solutions' },
      },
      {
        id: 'ai-agents',
        heading: 'DI agentų kūrimas verslui',
        paragraphs: [
          'DI agentas skaito informaciją, priima sprendimus ir atlieka veiksmus jūsų naudojamuose įrankiuose.',
          'Kuriame agentus, kurie atlieka konkrečias užduotis jūsų jau naudojamose sistemose, pavyzdžiui, CRM ar ERP sistemoje, dokumentų saugykloje ar užklausų valdymo sistemoje, o svarbius sprendimus palieka žmonėms. Toks agentas gali surūšiuoti gaunamas užklausas ir paruošti atsakymus, suvesti užsakymus, atnaujinti įrašus arba sutikrinti dokumentą su sąrašu ir pažymėti, kas nesutampa. Kiekvienas agentas veikia aiškiai nustatytose ribose: svarbius veiksmus tvirtina žmonės, o kiekvienas jo veiksmas įrašomas į žurnalą, todėl matote, ką ir kada jis padarė.',
          'Prieš paleisdami agentą, jį tikriname vertinimo rinkiniais, o veikiančioje sistemoje stebime jo kokybę, delsą ir sąnaudas. Pradedame nuo vienos užduoties, jūsų duomenimis įrodome jos naudą ir tik tada pridedame kitą. Prieš gaudami prieigą prie jūsų sistemų ar duomenų, pasirašome konfidencialumo sutartį ir prašome tik tos prieigos, kurios reikia užduočiai. Agentai gali dirbti lietuvių ir anglų kalbomis, o jų apdorojami dokumentai gali būti ir kitomis kalbomis. DI agentus kuriame įmonėms Lietuvoje, kitose Baltijos šalyse ir visoje ES.',
        ],
        cta: { text: 'Aptarti DI agentą', href: CONTACT },
        page: { text: 'Daugiau apie DI agentų kūrimą', href: '/services/ai-agents' },
      },
      {
        id: 'process-automation',
        heading: 'Verslo procesų automatizavimas su DI',
        paragraphs: [
          'Daug biuro darbų kartojasi kasdien: el. laiškų skaitymas, užsakymų duomenų perkėlimas į ERP, sąskaitų sutikrinimas su važtaraščiais, atsakymai į tas pačias užklausas.',
          'Tai, kas visada vyksta pagal tas pačias taisykles, automatizuojame įprastomis priemonėmis, o DI pasitelkiame ten, kur reikia skaityti ir vertinti, pavyzdžiui, laisvos formos laiškus, PDF ir skenuotus dokumentus. Kartu su jūsų komanda aprašome procesą, atrenkame žingsnius, kuriuose DI sutaupytų daugiausia laiko, ir automatizavimą įdiegiame jūsų jau naudojamuose įrankiuose. Sprendimus ir toliau priima žmonės: DI paruošia darbą, svarbius žingsnius tvirtina žmogus, o kiekvienas veiksmas įrašomas į žurnalą.',
          'Pradedame nuo vieno proceso, rezultatą pamatuojame jūsų duomenimis ir tik tada imamės kito. Automatizavimą galima susieti su el. paštu, CRM, ERP, apskaitos programa ar lentelėmis. Pabaigoje gaunate veikiantį automatizavimą jūsų įrankiuose, dokumentaciją, mokymus darbuotojams, kurie juo naudosis, ir išmatuotus rezultatus, kurie padeda nuspręsti, ką automatizuoti toliau. Prieš pradėdami pasirašome konfidencialumo sutartį ir dirbame tik su ta prieiga, kurią suteikiate projektui. Tinka ir mažoms bei vidutinėms įmonėms, ir didesnėms komandoms Lietuvoje bei visoje ES.',
          [
            'Susiję gidai: ',
            { text: 'užsakymų valdymas', href: '/lt/uzsakymu-valdymas' },
            ', ',
            { text: 'duomenų importas į „Rivilę“', href: '/lt/rivile-importas' },
            ' ir ',
            { text: 'užsakymų įkėlimas į „Finvaldą“', href: '/lt/finvalda-importas' },
            '.',
          ],
        ],
        cta: { text: 'Aptarti procesą', href: CONTACT },
        page: { text: 'Daugiau apie verslo procesų automatizavimą', href: '/services/process-automation' },
      },
      {
        id: 'document-checking',
        heading: 'Dokumentų tikrinimas ir duomenų išgavimas su DI',
        paragraphs: [
          'DI perskaito sutartis, sąskaitas, važtaraščius, CMR, pakavimo lapus, brėžinius ir sertifikatus, sutikrina juos tarpusavyje arba su jūsų sąrašais bei taisyklėmis ir pažymi nesutampančias eilutes.',
          'Pavyzdžiui, sąskaitoje nurodytas didesnis kiekis nei važtaraštyje, brėžinyje nurodyta viena medžiaga, o užsakyme kita, arba sertifikatas išduotas kitai partijai. Dokumentai gali būti įvairiomis kalbomis, PDF formato arba skenuoti. Jums grąžiname patikrintą rinkinį, kuriame nurodyti rasti nesutapimai: kuriuose dokumentuose ir kokios reikšmės skiriasi. DI pats nieko netvirtina: kiekvieną pažymėtą eilutę patvirtina arba atmeta jūsų paskirtas darbuotojas. Tai naudinga visur, kur skirtingų šaltinių dokumentai turi sutapti, pavyzdžiui, pirkimuose, logistikoje, sandėlyje ar kokybės kontrolėje.',
          [
            'Viskas vyksta nuotoliu, vizitų nereikia. DI taip pat gali ištraukti duomenis iš užsakymų, sąskaitų ir kitų PDF dokumentų ir perkelti juos į jūsų apskaitos programą, ERP ar lenteles. Pradedame nuo konfidencialumo sutarties: ją pasirašius, atsiunčiate vieną dokumentų rinkinį, o mes raštu aprašome, kaip DI jį tikrintų ir ką tvirtintų žmogus. Paprastus sąrašus galite palyginti ir patys, naudodami mūsų ',
            { text: 'nemokamą sąrašų palyginimo įrankį', href: '/lt/sarasu-palyginimas' },
            ' naršyklėje.',
          ],
          [
            'Susiję gidai: ',
            { text: 'CMR važtaraščio pildymas', href: '/lt/cmr-vaztarastis' },
            ', ',
            { text: 'krovinio važtaraštis', href: '/lt/krovinio-vaztarastis' },
            ', ',
            { text: 'pakavimo lapas', href: '/lt/pakavimo-lapas' },
            ', ',
            { text: 'PVM sąskaitos faktūros pavyzdys', href: '/lt/pvm-saskaita-faktura-pavyzdys' },
            ', ',
            { text: 'sąskaitų importas į „Rivilę“', href: '/lt/rivile-saskaitu-importas' },
            ' ir ',
            { text: 'PDF lentelių perkėlimas į „Excel“', href: '/lt/pdf-i-excel' },
            '.',
          ],
        ],
        cta: { text: 'Peržiūrėti sutikrinimo pavyzdžius', href: '/lt/dokumentu-sutikrinimas' },
        page: { text: 'Daugiau apie dokumentų tikrinimą ir duomenų išgavimą', href: '/services/document-checking' },
        more: [{ text: 'Daugiau apie sąskaitų faktūrų skaitmenizavimą ir tikrinimą su DI', href: '/services/invoice-checking' }],
      },
      {
        id: 'ai-strategy',
        heading: 'DI diegimas įmonėje: strategija ir mokymai',
        paragraphs: [
          'Jei dar nežinote, kur DI jūsų įmonėje būtų naudingiausias, pradedame nuo to.',
          'Per dirbtuves su jūsų komanda surašome procesus ir idėjas, kur DI galėtų padėti, peržiūrime duomenis bei sistemas ir sudarome DI taikymo galimybių sąrašą, surikiuotą pagal vertę ir reikalingas pastangas. Gausite pasirengimo įvertinimą, veiksmų planą su greitai pasiekiamais rezultatais ir rizikomis, kurias reikia suvaldyti, bei DI naudojimo taisykles: kas ką tvirtina, kokius duomenis galima naudoti ir kaip tikrinami rezultatai. Jei pirmiausia reikia pakeisti programinę įrangą, kodo ir pasirengimo diegti DI auditas parodo, ką sutvarkyti prieš diegiant DI.',
          'Tada mokome jūsų komandą dirbti su naujais įrankiais ir procesais, kad žinios liktų įmonėje. Įprastas kitas žingsnis yra pirmojo pasirinkto DI pritaikymo prototipas su jūsų duomenimis. Pradedame ten, kur DI atsiperka, todėl pirmiausia siūlome tai, kas greičiausiai duoda naudos. Dirbtuvės gali vykti nuotoliu. Dirbame su žmonėmis, kurie geriausiai žino jūsų procesus, todėl sąrašas remiasi tikru darbu, o ne prielaidomis. Tinka ir mažoms bei vidutinėms įmonėms, ir didesnėms komandoms.',
        ],
        cta: { text: 'Suplanuoti pirmąjį DI pritaikymą', href: CONTACT },
        page: { text: 'Daugiau apie DI diegimą įmonėje', href: '/services/ai-strategy' },
        more: [{ text: 'Daugiau apie dirbtinio intelekto mokymus įmonėms', href: '/services/ai-training' }],
      },
      {
        id: 'ai-products',
        heading: 'DI produktų kūrimas ir prototipai',
        paragraphs: [
          'Naujiems produktams kuriame didžiaisiais kalbos modeliais (LLM) pagrįstas funkcijas, žinių asistentus ir DI integracijas.',
          'Naudojame pagrindinių tiekėjų modelius, o kai duomenys turi likti jūsų įmonėje, atviruosius ir vietoje veikiančius modelius. Patys dirbame su keliais modeliais, todėl kiekvienam žingsniui modelį parenkame pagal tai, kaip jis iš tiesų veikia, o ne pagal populiarumą. Pirmiausia per kelias savaites parengiame veikiantį prototipą, kad idėją išbandytumėte su tikrais naudotojais ir realiais duomenimis prieš pradėdami kurti visą sprendimą. Kai idėja pasiteisina, sprendimą paruošiame realiam darbui: pasirūpiname testais ir vertinimo rinkiniais, stebėsena, diegimu etapais ir žmogaus patvirtinimu ten, kur jo reikia. Sprendimą perduodame su dokumentacija ir komandos mokymais.',
          'Pavyzdžiui, tai gali būti asistentas, kuris atsako į klausimus remdamasis jūsų dokumentais, DI funkcija jūsų internetinėje programoje arba įrankis, kuris paruošia ir patikrina turinį, o žmogus jį patvirtina. Sprendimas gali būti skirtas ir jūsų komandai, ir jūsų klientams. Prototipą taip pat galima sukurti per fiksuotą dviejų savaičių sprintą, o po paleidimo produktą galime toliau prižiūrėti ir tobulinti.',
        ],
        cta: { text: 'Aptarti produkto idėją', href: CONTACT },
        page: { text: 'Daugiau apie DI produktų kūrimą', href: '/services/ai-product-development' },
      },
    ],
    process: {
      heading: 'Kaip dirbame',
      description:
        'Aiški eiga nuo pirmojo klausimo iki veikiančios sistemos: randame, kur galime sukurti vertę, tai įrodome, kokybiškai įgyvendiname sprendimą ir palaikome jo veikimą.',
      steps: [
        {
          title: 'Randame, kur pritaikyti DI',
          body: 'Dirbtuvės su jūsų komanda, duomenų ir sistemų apžvalga bei atrinktų DI taikymo galimybių sąrašas, surikiuotas pagal vertę ir įgyvendinimui reikalingas pastangas.',
        },
        {
          title: 'Prototipu patikriname idėją',
          body: 'Veikiantis prototipas, naudojantis jūsų duomenis ir išbandytas su būsimais naudotojais.',
        },
        {
          title: 'Paruošiame realiam darbui',
          body: 'Integracija su jūsų sistemomis, vertinimai ir testai, stebėsena bei patvirtinimo etapai, kai reikia žmogaus sprendimo.',
        },
        {
          title: 'Perduodame ir tobuliname',
          body: 'Komandos mokymai, dokumentacija ir rezultatų matavimai, padedantys nuspręsti, ką daryti toliau.',
        },
      ],
      note: 'Prieš pradėdami mokamus darbus, raštu pateikiame pasiūlymą su darbų apimtimi ir kaina. Jei jau turite programinę įrangą, pirmasis žingsnis gali apimti kodo ir pasirengimo diegti DI auditą.',
    },
    engineering: {
      heading: 'Programinės įrangos inžinerijos paslaugos',
      intro:
        'DI funkcijos taip pat yra programinė įranga. Auditai, testai ir vertinimai, stebėsena bei saugus diegimas paruošia jas realiam darbui. Šias paslaugas teikiame ir atskirai, dirbdami su bet kurios programinės įrangos kodu.',
      cards: [
        {
          title: 'Kodo ir pasirengimo diegti DI auditas',
          body: 'Statinė analizė, architektūros peržiūra ir testų aprėpties įvertinimas. Pagal prioritetus sudarytas planas parodo, ką sutvarkyti prieš diegiant DI.',
          tagline: 'Greitos įžvalgos, aiškus planas',
        },
        {
          title: 'Testavimas ir DI vertinimai',
          body: 'Praktiška testų piramidė, nestabilių testų valdymas ir DI funkcijų vertinimo rinkiniai padeda tikrinti modelio ir užklausų pakeitimus kaip bet kurį kitą kodą.',
          tagline: 'Pasitikėjimas, pagrįstas matavimais',
        },
        {
          title: 'Refaktoringas ir modernizavimas',
          body: 'Techninę skolą mažiname žingsnis po žingsnio ir DI funkcijoms paruošiame aiškias sąsajas bei patikimus duomenis.',
          tagline: 'Mažiau trukdžių, sklandesnis darbas',
        },
        {
          title: 'Patikimumas ir stebėsena',
          body: 'SLO, leistinos klaidų ribos, užklausų sekimas ir incidentų valdymo pratybos taikomi ir DI. Veikiančioje sistemoje stebime kokybę, delsą ir sąnaudas.',
          tagline: 'Stabilumas, kurį galite įrodyti',
        },
        {
          title: 'CI/CD ir saugus diegimas',
          body: 'Greiti automatizuoti kūrimo ir diegimo procesai su kokybės patikromis, peržiūros aplinkomis ir diegimu etapais leidžia kontroliuoti, kaip diegiami DI elgsenos pakeitimai.',
          tagline: 'Greitesnis ir saugesnis diegimas',
        },
      ],
      links: [
        {
          title: 'Kodo auditas',
          href: '/services/code-audit',
          text: 'Nepriklausoma architektūros, testavimo, CI/CD, saugumo, našumo ir prižiūrimumo peržiūra bei pagal prioritetus sudarytas veiksmų planas per 5 darbo dienas (anglų k.).',
        },
        {
          title: 'Paslauga „Sprint-in-a-Box“',
          href: '/start-a-sprint',
          text: 'Dviejų savaičių sprintas MVP, funkcijai ar idėjos patikrai už fiksuotą kainą, sutartą prieš pradžią (anglų k.).',
        },
        {
          title: 'Patyrę programuotojai',
          href: '/services/hire-developer',
          text: 'Patyrę React, Next.js ir Node.js programuotojai jūsų komandai: vienam sprintui arba nuolatiniam darbui su mėnesiniu abonementu (anglų k.).',
        },
        {
          title: 'Technologijų vadovas (CTO) ne visu etatu',
          href: '/services/fractional-cto',
          text: 'Architektūra, komandos samdymas, tiekėjų pasirinkimas ir pasirengimas investuotojų patikrai (anglų k.).',
        },
        {
          title: 'Paslauga „CTO-in-a-Box“',
          href: '/advisory',
          text: 'Techniniai patarimai startuolių steigėjams nuotoliu, pagal mėnesinį abonementą (anglų k.).',
        },
        {
          title: 'Visi paketai',
          href: '/services/packages',
          text: 'Visų paketų palyginimas (anglų k.).',
        },
        {
          title: 'Nemokami įrankiai',
          text: [
            { text: 'Kodo būklės testas', href: '/code-health-score' },
            ' (anglų k.), ',
            { text: 'svetainės skeneris', href: '/website-scanner' },
            ' (anglų k.), ',
            { text: 'sąrašų palyginimo įrankis', href: '/lt/sarasu-palyginimas' },
            '.',
          ],
        },
      ],
    },
    faq: {
      heading: 'Dažni klausimai',
      items: [
        {
          question: 'Kiek kainuoja DI projektas?',
          // The last sentence is the owner's rule of what is free, word for word, as on every page (10 Dec 2026)
          answer:
            'Kaina priklauso nuo darbų apimties: kiek sistemų reikės susieti, kiek ir kokių duomenų sprendimas apdoros ir kiek naujo reikės sukurti. Todėl kainoraščio neskelbiame. Po pirmojo 30 minučių pokalbio raštu pateikiame pasiūlymą su darbų apimtimi ir kaina, o mokamus darbus pradedame tik jums sutikus. Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas.',
        },
        {
          question: 'Kiek laiko trunka DI projektas?',
          answer:
            'Pirmąjį veikiantį prototipą su jūsų duomenimis paprastai parengiame per kelias savaites. Kiek truks visas diegimas, priklauso nuo to, su kiek sistemų sprendimas bus susietas. Etapus ir terminus suderiname rašytiniame pasiūlyme. Nedidelę, aiškiai apibrėžtą užduotį galima atlikti per fiksuotą dviejų savaičių sprintą.',
        },
        {
          question: 'Kaip pradėti?',
          answer:
            'Rezervuokite nemokamą 30 minučių pokalbį arba parašykite adresu admin@maxwellsoftwaresolutions.com. Papasakokite apie vieną procesą ar produkto idėją. Per pokalbį aptarsime jūsų tikslus, bendradarbiavimo galimybes ir greičiausią kelią iki veikiančio sprendimo. Jei norite patikrinti dokumentus, pirmiausia pasirašome konfidencialumo sutartį, tada atsiunčiate vieną dokumentų rinkinį ir gaunate rašytinę pastabą, kaip DI jį tikrintų.',
        },
        {
          question: 'Su kokiomis įmonėmis ir kokiose srityse dirbate?',
          answer:
            'Su įvairių sričių įmonėmis Lietuvoje ir ES, tiek mažomis bei vidutinėmis, tiek didesnėmis. Svarbiausia, kad būtų aiškus procesas ar produkto idėja. Atvejų studijose rodome, kaip DI apdoroja teisinius dokumentus ir kaip DI agentas taiso veikiančią svetainę, o kiekvieną pakeitimą prieš paskelbiant patvirtina žmogus. Paslaugų puslapiuose aprašome ir kitus tipinius DI pritaikymus, pavyzdžiui, sąskaitų sutikrinimą su važtaraščiais ir CMR arba brėžinių ir sertifikatų tikrinimą.',
        },
        {
          question: 'Kaip saugote mūsų duomenis? Ar laikotės BDAR?',
          answer:
            'Taip. Prieš gaudami kodą ar duomenis pasirašome konfidencialumo sutartį. Dirbame tik su ta prieiga, kurią suteikiate projektui, o kai darbas leidžia, prašome tik skaitymo prieigos arba išvalytų duomenų eksporto. Slaptažodžių, raktų ir prieigos žetonų nelaikome šaltinio kode ir nesiunčiame el. paštu. Kai tvarkome asmens duomenis jūsų vardu, veikiame kaip duomenų tvarkytojas pagal duomenų tvarkymo sutartį (BDAR 28 straipsnis). Projektui pasibaigus jūsų medžiagą ištriname arba grąžiname, kaip pasirinksite, išskyrus tai, ką privalome saugoti pagal teisės aktus.',
        },
        {
          question: 'Kur apdorojami mūsų duomenys?',
          answer:
            'Tai priklauso nuo jūsų duomenų ir pasirinkimo. Galime naudoti pagrindinių tiekėjų modelius: vieni tiekėjai duomenis gali apdoroti ES, kiti juos apdoroja JAV arba visame pasaulyje. Kai duomenys turi likti jūsų įmonėje, galime naudoti atviruosius modelius, veikiančius jūsų infrastruktūroje. Kai tvarkome asmens duomenis jūsų vardu, jie tvarkomi pagal su jumis pasirašytą duomenų tvarkymo sutartį.',
        },
        {
          question: 'Kokiomis kalbomis dirbate?',
          answer:
            'Lietuvių ir anglų. Apdorojami dokumentai gali būti ir kitomis kalbomis, pavyzdžiui, CMR ir pakavimo lapai iš užsienio tiekėjų.',
        },
        {
          question: 'Ar padedate ir po paleidimo?',
          answer:
            'Taip. Kiekvieną projektą užbaigiame komandos mokymais, dokumentacija ir rezultatų matavimais, kurie padeda nuspręsti, ką daryti toliau. Vėliau sprendimą galime toliau prižiūrėti ir tobulinti, stebėti jo kokybę ir sąnaudas.',
        },
        {
          question: 'Ar DI gali suklysti? Kas kontroliuoja sprendimus?',
          answer:
            'Gali, todėl svarbių sprendimų DI pats netvirtina. Agentai veikia aiškiai nustatytose ribose, svarbius veiksmus tvirtina žmonės, o kiekvienas veiksmas įrašomas į žurnalą. Prieš paleidimą DI funkcijas tikriname vertinimo rinkiniais, kaip ir bet kurį kitą kodą, kad klaidas pastebėtume anksčiau nei jūsų naudotojai.',
        },
        {
          question: 'Kur esate įsikūrę? Ar reikia susitikti gyvai?',
          answer:
            'Esame Vilniuje: Maxwell software solutions, MB, įmonės kodas 307462076, buveinė Gvazdikų Sodų 4-oji g. 4, LT-10240 Vilnius. Su įmonėmis visoje Lietuvoje ir ES dirbame nuotoliu: pokalbiai vyksta internetu, o pasirašius konfidencialumo sutartį dokumentus galite atsiųsti el. paštu, todėl vizitų nereikia.',
        },
      ],
    },
    cta: {
      title: 'Suplanuokite pažintinį pokalbį',
      body: 'Papasakokite, kokį procesą ar produktą turite omenyje. Per trumpą pokalbį aptarsime jūsų tikslus, bendradarbiavimo galimybes ir greičiausią kelią iki veikiančio sprendimo. Be įsipareigojimų.',
      primary: { text: 'Suplanuoti pokalbį', href: CONTACT },
      secondary: { text: 'Žiūrėti atvejų studijas', href: '/case-studies' },
    },
  },
};
