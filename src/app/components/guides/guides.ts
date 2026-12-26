import type { Block, FaqItem, Inline, ServicePageSection, SourceItem } from '@/app/[lang]/services/service-pages/types';

/**
 * Lithuanian guides for people who move orders and invoices into their system, fill in a CMR, a domestic consignment
 * note, a packing list or a VAT invoice, or need a PDF table in Excel, each on its own /lt/ address. Topics follow what
 * Google suggests in Lithuania (23 and 25 Dec 2026): "rivilė duomenų importas", "rivilė sąskaitų importas", "finvalda
 * API", "užsakymų valdymas", "cmr važtaraštis", "krovinio važtaraštis", "pakavimo lapas", "pvm sąskaita faktūra
 * pavyzdys", "pdf į excel". Facts about the systems come from the makers' own pages and facts about the law from the
 * law and the tax office, linked where they are used; what nobody states in public is left out or called open. The
 * prices are the makers', not ours.
 */
export type GuideKey =
  | 'rivileImportLt'
  | 'rivileInvoicesLt'
  | 'finvaldaImportLt'
  | 'orderIntakeLt'
  | 'cmrGuideLt'
  | 'waybillLt'
  | 'packingListLt'
  | 'vatInvoiceLt'
  | 'pdfToExcelLt';

export interface Guide {
  /** The last breadcrumb */
  crumb: string;
  h1: string;
  intro: Inline[][];
  sections: ServicePageSection[];
  faq: FaqItem[];
  sources: SourceItem[];
  cta: { id: string; heading: string; text: string };
}

const RIVILE = 'https://gidas.rivile.lt';
const API = `${RIVILE}/internetiniai_moduliai/api_rest`;
const CLOUD = 'https://guide.rivile.cloud';
const FIN = 'https://finvalda.lt/wp-content/uploads';
const LTSA = 'https://ltsa.lrv.lt/lt/duk/';
const XL_IMPORT = 'https://support.microsoft.com/lt-lt/excel/import-data-from-data-sources-power-query';
const XL_SOURCES = 'https://support.microsoft.com/lt-lt/excel/power-query-data-sources-in-excel-versions';
const XL_PICTURE = 'https://support.microsoft.com/lt-lt/excel/insert-data-from-picture';
const WORD_PDF = 'https://support.microsoft.com/lt-lt/word/training/edit-a-pdf';
const PQ_PDF = 'https://learn.microsoft.com/en-us/power-query/connectors/pdf';
const GDRIVE = 'https://support.google.com/drive/answer/176692?hl=lt';
const LINAVA = 'https://lmc.linava.lt/cmr-vaztarastis-4-lapu-be-numeracijos-2/';
const IRU_MODEL = 'https://www.iru.org/sites/default/files/2017-01/how-to-fill-cmr-model-iru-2007-en.pdf';
const IRU_FAQ = 'https://www.iru.org/system/files/CMR%20%E2%80%93%20Frequently%20Asked%20Questions.pdf';
const CMR_LT = 'https://www.e-tar.lt/portal/lt/legalAct/TAR.4DE2607E5B8D';
const CMR_EN = 'https://www.legislation.gov.uk/ukpga/1965/37/schedule';
const LAT = 'https://liteko.teismai.lt/viesasprendimupaieska/tekstas.aspx?id=69a8f27d-49e1-4494-b30b-1c3f0447566f';
const MGK = 'https://mgk.lrv.lt/public/canonical/1762767542/1252/2025-09-12_Sprendimas_Nr.S-156_(7-2025-98).pdf';
const MGK_WEIGHT = 'https://mgk.lrv.lt/media/viesa/saugykla/2023/10/BS0deg1HPqE.pdf';
const VMI_COMMENT =
  'https://www.vmi.lt/evmi/documents/20142/390965/PVM%C4%AE+komentaras+(aktuali+redakcija+2026-09-23).pdf/f6d2b91a-2a6b-19fe-8606-8a163daddb36?t=1790168548991';
const EU_1912 = 'https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:32018R1912';
const PVM_LAW = 'https://www.e-tar.lt/portal/lt/legalAct/TAR.ED68997709F5/asr';
const KTK = 'https://www.e-tar.lt/portal/lt/legalAct/TAR.65AD818F5F9C/asr';
const IVAZ = 'https://www.vmi.lt/evmi/i.vaz?lang=lt';
const IVAZ_RULES = 'https://www.e-tar.lt/portal/lt/legalAct/c2974f20f80111e5a52397090a2fa158/asr';
const ECMR = 'https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/TAIS.344741';
const EFTI = 'https://transport.ec.europa.eu/transport-themes/logistics-and-multimodal-transport/efti-regulation_en';
const A2M_DOCS = 'https://trade.ec.europa.eu/access-to-markets/en/content/additional-customs-clearance-documents';
const A2M_TERM = 'https://trade.ec.europa.eu/access-to-markets/lt/glossary/packing-list';
const UCC = 'https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:32013R0952';
const PVM_LAW_2027 = 'https://www.e-tar.lt/portal/lt/legalAct/TAR.ED68997709F5/aehNuryNOF';
const PVM_LAW_2026 = 'https://www.e-tar.lt/portal/lt/legalAct/TAR.ED68997709F5/SyuwJSCZTS';
const VMI_INVOICE_INFO = 'https://www.vmi.lt/evmi/pvm-s%C4%85skaitos-fakt%C5%ABros-rekvizitai-80-str.-';
const VMI_REGISTER = 'https://www.vmi.lt/evmi/apskaita-pvm-s%C4%85skait%C5%B3-fakt%C5%ABr%C5%B3-registras-78-str.-';
const RULES_780 = 'https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/TAIS.167576/asr';
const FA_LAW = 'https://www.e-tar.lt/portal/lt/legalAct/TAR.43178AA9832E/asr';
const ISAF_TERMS = 'https://www.vmi.lt/evmi/pvm-s%C4%85skait%C5%B3-fakt%C5%ABr%C5%B3-registr%C5%B3-duomen%C5%B3-teikimas-ir-tikslinimas';

const p = (...content: Inline[]): Block => ({ type: 'p', content });
const ul = (...items: Inline[][]): Block => ({ type: 'ul', items });
const link = (text: string, href: string): Inline => ({ link: text, href });
const b = (strong: string): Inline => ({ strong });

/** The owner's rule of what is free, word for word as on every page */
const FREE_RULE = 'Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas.';

/** What an import does not do, and the pages that go on from there: the same section in both system guides */
const FROM_EMAIL = (system: string): ServicePageSection => ({
  id: 'jei-uzsakymai-ateina-el-pastu',
  heading: 'Jei užsakymai ateina el. paštu',
  blocks: [
    p(
      `Failu ar per API į „${system}“ įkeliama tik tai, kas jau surašyta į laukus. Jei klientas užsako laišku, PDF ar „Excel“ failu, pirma kažkas turi užsakymą perskaityti, surasti prekių kodus ir perskaičiuoti pakuotes.`
    ),
    p(
      'Kaip šį darbą gali atlikti dirbtinis intelektas (DI), o užsakymus patvirtinti žmogus, rašome puslapyje apie ',
      link('verslo procesų automatizavimą su DI', '/services/process-automation'),
      '. Kitus būdus priimti užsakymus palyginome gide apie ',
      link('užsakymų valdymą', '/lt/uzsakymu-valdymas'),
      '.'
    ),
  ],
});

export const GUIDES: Readonly<Record<GuideKey, Guide>> = {
  rivileImportLt: {
    crumb: 'Užsakymai į „Rivilę“',
    h1: 'Duomenų importas į „Rivilę“: kaip įkelti užsakymus failu ar per API',
    intro: [
      [
        'Į „Rivile GAMA“ pardavimo užsakymą galima įkelti failu arba per API, o debesijos programa „Rivile ERP“ turi savo API. Čia surašėme, ko reikia kiekvienam būdui, kiek jis kainuoja ir ką verta išbandyti pirmiausia.',
      ],
      [
        'Informaciją rinkome iš „Rivilės“ puslapių 2026 m. gruodžio 23 d., nuorodos yra tekste. Patys į veikiančią kliento „Rivilę“ užsakymų dar nesame įkėlę, todėl apie tai, kaip sekasi praktikoje, čia nerašome.',
      ],
    ],
    sections: [
      {
        id: 'keliai-i-gama',
        heading: 'Kaip užsakymas patenka į „Rivile GAMA“',
        blocks: [
          ul(
            [
              b('Failu.'),
              ' Daugumoje langų yra mygtukas „Importas“, kuriuo įkeliamas ',
              link('„Rivilės“ EIP formato failas', `${RIVILE}/valdymo_principai/importas_eksportas`),
              '. Failą paprastai pasirenka žmogus.',
            ],
            [
              b('Per API tiesiai į pardavimus.'),
              ' Metodas ',
              link('EDIT_I06_FULL', `${API}/edit_i06_full`),
              ' sukuria pardavimo dokumentą su eilutėmis. Pardavimo užsakymas yra ',
              link('operacijos tipas 53', `${API}/edit_i06`),
              '.',
            ],
            [
              b('Per API į importo sąrašą.'),
              ' Metodas ',
              link('EDIT_B00', `${API}/edit_b00`),
              ' tą patį dokumentą padeda į GAMA importo sąrašą. Iš jo užsakymą importuoja žmogus arba pati GAMA, jei įjungtas automatinis importas.',
            ],
            [
              b('Iš „Excel“ ar CSV.'),
              ' Tam yra funkcija ',
              link('API_XLS_IMP_SP', `${RIVILE}/sistemos_programavimas/funkcijos/vartotoju_funkcijos/api_xls_imp_sp`),
              ', skirta „Rivilės“ konsultantams ir atstovams. Jai reikia versijų prieigos ir internetinių produktų nuomos sutarčių.',
            ],
            [
              b('Per EDI.'),
              ' Užsakymai iš ',
              link('„Edisoft“', `${RIVILE}/integraciniai_sprendimai/rivile_edi/edisoft_edi`),
              ' ir ',
              link('„Telema“', `${RIVILE}/integraciniai_sprendimai/rivile_edi/telema_edi`),
              ' į GAMA patenka kaip to paties 53 tipo užsakymai. 2026 m. gruodžio 22 d. „Rivilė“ ',
              link('pranešė, kad sustabdė „Rivile EDI“', 'https://www.rivile.lt/aktualijos/kibernetine-ataka-pries-riviles-sistemas-saugumo-informacija'),
              ', todėl pirma pasiteiraukite, ar ši sistema jau veikia.',
            ]
          ),
          p('Apie tiekėjų sąskaitas rašome atskirai: ', link('sąskaitų importas į „Rivilę“', '/lt/rivile-saskaitu-importas'), '.'),
        ],
      },
      {
        id: 'ko-reikia-api',
        heading: 'Ko reikia „Rivile GAMA“ API ir kiek jis kainuoja',
        blocks: [
          ul(
            [
              link('GAMA 119 ar naujesnė versija ir versijų prieigos sutartis', API),
              ' arba ',
              link('GAMA-2 paketas', 'https://www.rivile.lt/kainos/gama/nuoma'),
              ', duomenų bazė SQL Server 2008 R2, Sybase 11 arba naujesnė.',
            ],
            [
              'Programa ',
              link('„Manorivile-Gateway“', `${API}/manorivile-gateway`),
              ' kompiuteryje, kuris pasiekia duomenų bazę. Ji diegiama kaip „Windows“ paslauga, tam reikia administratoriaus teisių.',
            ],
            ['API paslauga, užsakyta iš „Rivilės“ arba jos atstovo. Iš jų gaunate ir prisijungimo kodus.']
          ),
          p('Kaina priklauso nuo užklausų skaičiaus per mėnesį. ', link('„Rivilės“ kainoraštyje', 'https://www.rivile.lt/kainos/gama/nuoma'), ' 2026 m. gruodžio 23 d. buvo:'),
          {
            type: 'table',
            caption: '„Rivile GAMA“ API kaina pagal užklausų skaičių per mėnesį',
            head: ['Užklausų per mėnesį', 'Kaina per mėnesį'],
            rows: [
              ['Mažiau nei 100', 'Nemokamai, vienam duomenų bazės raktui'],
              ['Mažiau nei 1 000', '18 EUR'],
              ['Mažiau nei 10 000', '36 EUR'],
            ],
          },
          p(
            'Ar į kainą įskaičiuotas PVM, puslapyje nenurodyta. Prieš rinkdamiesi suskaičiuokite užklausas: vienam užsakymui jų gali reikėti kelių, pavyzdžiui, kliento kainai pasitikrinti ir pačiam užsakymui įrašyti.'
          ),
        ],
      },
      {
        id: 'uzsakymo-laukai',
        heading: 'Kokius duomenis paruošti užsakymui',
        blocks: [
          {
            type: 'table',
            caption: 'Pardavimo užsakymo laukai „Rivile GAMA“ API',
            head: ['Laukas', 'Kas tai', 'Ar būtinas'],
            rows: [
              ['I06_OP_TIP', 'Operacijos tipas, užsakymui 53', 'Taip'],
              ['I06_KODAS_KS', 'Kliento kodas, iki 12 ženklų', 'Taip'],
              ['I06_DOK_NR', 'Dokumento numeris, iki 20 ženklų', 'Taip, jei GAMA nenumeruoja pati'],
              ['I07_KODAS', 'Prekės kodas, iki 12 ženklų', 'Taip, nebent siunčiate brūkšninį kodą'],
              ['I07_KODAS_IS', 'Padalinys arba sandėlis', 'Taip'],
              ['I06_DOK_REG', 'Užsakymo numeris kitoje sistemoje', 'Ne, bet pravers ieškant'],
            ],
          },
          p(
            'Laukus aprašo „Rivilės“ puslapiai apie ',
            link('dokumento antraštę', `${API}/edit_i06`),
            ' ir ',
            link('eilutes', `${API}/edit_i07`),
            '. Eilutėse dar nurodomi kiekis, mato vienetas ir kaina. Taigi reikia tvarkingo klientų ir prekių kodų sąrašo: jei kliento laiške kodo nėra, jį pirma turi kas nors surasti.'
          ),
        ],
      },
      {
        id: 'kaip-perziuri-zmogus',
        heading: 'Kaip įkeltą užsakymą peržiūri žmogus',
        blocks: [
          ul(
            [
              b('Importo sąrašas.'),
              ' Žmogus pažymi užsakymą ir ',
              link('importuoja jį pats', `${RIVILE}/valdymo_principai/importas_eksportas`),
              '. Eilutes su klaidomis sistema pažymi, jas pirma reikia pataisyti.',
            ],
            [
              b('Neperkeltas dokumentas.'),
              ' Tiesiai įrašytas užsakymas lieka ',
              link('neperkeltas', `${API}/edit_i06`),
              ', o žmogus iš jo ',
              link('padaro važtaraštį', `${RIVILE}/pardavimai/duk/duk_009`),
              '.',
            ],
            [
              b('Tvirtinimas.'),
              ' GAMA gali prašyti, kad dokumentą ',
              link('patvirtintų nurodyti žmonės', `${RIVILE}/valdymo_principai/dokumentu_tvirtinimas`),
              '.',
            ]
          ),
        ],
      },
      {
        id: 'rivile-erp',
        heading: 'Debesijos programa „Rivile ERP“',
        blocks: [
          p(
            '„Rivile ERP“ yra atskira programa su savo ',
            link('viešu API aprašu', 'https://erp.rivile.cloud/public-api/api-docs/v3'),
            '. Užsakymui ',
            link('būtinas', `${CLOUD}/integrative_solutions/api/api_usage`),
            ' kliento kodas, o kiekvienai eilutei prekės kodas, mato vienetas, kiekis ir padalinys. Vienoje užklausoje telpa iki 100 eilučių.'
          ),
          ul(
            [
              'Raktą klientas ',
              link('susikuria pats', `${CLOUD}/integrative_solutions/api/api_key`),
              ' programos nustatymuose.',
            ],
            [
              link('Kaina', 'https://www.rivile.lt/kainos/erp'),
              ' 2026 m. gruodžio 23 d.: iki 100 užklausų per mėnesį pirmam raktui nemokamai, iki 1 000 už 15 EUR, iki 10 000 už 30 EUR. Ar įskaičiuotas PVM, nenurodyta.',
            ],
            [
              'Užsakymą galima įkelti kaip juodraštį. Programoje žmogus paspaudžia ',
              link('„Patvirtinti“', `${CLOUD}/modules/sale/sales_orders/task_000001`),
              ', tada rezervuojamos ir prekės.',
            ],
            ['Iš „Excel“ galima įkelti tik ', link('jau atidaryto užsakymo eilutes', `${CLOUD}/user_interfaces/data_processing/import_export/detailed_lines`), '.']
          ),
        ],
      },
      {
        id: 'kur-lengva-suklysti',
        heading: 'Kur lengva suklysti',
        blocks: [
          ul(
            [
              b('Kiekis gali sumažėti.'),
              ' Kai importuojamas pardavimo dokumentas, o prekių sandėlyje trūksta, GAMA pagal numatytąjį nustatymą ',
              link('paima tik tiek, kiek yra', `${RIVILE}/sistemos_programavimas/funkcijos/init/pard_006`),
              '. Nustatymą galima pakeisti. Ar tas pats galioja užsakymams, pasitikrinkite bandydami.',
            ],
            [
              b('Dėžės ir vienetai.'),
              ' API skiria pagrindinį ir ',
              link('alternatyvų mato vienetą', `${API}/edit_i07`),
              '. Išbandykite prekę, kurią parduodate ir dėžėmis, ir vienetais.',
            ],
            [
              b('Tas pats užsakymas du kartus.'),
              ' GAMA turi ',
              link('nustatymą', `${RIVILE}/parametrai/kiti_parametrai`),
              ', pagal kurį sistema perspėja apie pasikartojantį dokumento numerį arba neleidžia jo įrašyti. Kaip jis veikia importuojant, aprašyme neradome. Įkelkite tą patį failą du kartus ir pažiūrėkite.',
            ]
          ),
        ],
      },
      {
        id: 'kaip-isbandyti',
        heading: 'Kaip išbandyti nerizikuojant savo duomenimis',
        blocks: [
          p(
            '„Rivilė“ siūlo atsisiųsti ',
            link('mokomąją versiją', `${RIVILE}/sistemos_administravimas/rivile_demo_instaliavimas`),
            ' su pavyzdine įmone. Joje suveskite vieną užsakymą ranka, susikurkite eksporto šabloną, užsakymą eksportuokite ir pagal gautą failą paruoškite savąjį. Taip pamatysite tikrą failo sandarą.'
          ),
          p('Tada išbandykite sudėtingesnius atvejus: nežinomą prekės kodą, didesnį kiekį nei sandėlyje, lietuviškas raides ir kodą, kuris prasideda nuliu.'),
        ],
      },
      FROM_EMAIL('Rivilę'),
    ],
    faq: [
      {
        question: 'Kiek kainuoja „Rivilės“ API?',
        answer:
          'Pagal „Rivilės“ kainoraštį 2026 m. gruodžio 23 d. „Rivile GAMA“ API kaina per mėnesį tokia: mažiau nei 100 užklausų nemokamai (vienam duomenų bazės raktui), mažiau nei 1 000 už 18 EUR, mažiau nei 10 000 už 36 EUR. „Rivile ERP“ API: iki 100 užklausų pirmam raktui nemokamai, iki 1 000 už 15 EUR, iki 10 000 už 30 EUR. Ar į kainas įskaičiuotas PVM, „Rivilės“ puslapiuose nenurodyta.',
      },
      {
        question: 'Ar užsakymus galima importuoti iš „Excel“?',
        answer:
          'Į „Rivile GAMA“ galima per funkciją, kurią „Rivilė“ skiria savo konsultantams ir atstovams. Mygtuku „Importas“ įkeliamas „Rivilės“ EIP formato, o ne „Excel“ failas. Į „Rivile ERP“ iš „Excel“ įkeliamos tik jau atidaryto užsakymo eilutės.',
      },
      {
        question: 'Ar jūs jau esate įkėlę užsakymą į „Rivilę“?',
        answer:
          'Į veikiančią kliento „Rivilę“ dar ne. Įkėlimą pirmiausia išbandytume su bandomaisiais duomenimis, o ne jūsų tikroje sistemoje.',
      },
    ],
    sources: [
      { title: 'Importas ir eksportas, „Rivile GAMA“ gidas', url: `${RIVILE}/valdymo_principai/importas_eksportas` },
      { title: 'API aprašas ir reikalavimai, „Rivile GAMA“ gidas', url: API },
      { title: 'Nuomos kainos, „Rivilė“', url: 'https://www.rivile.lt/kainos/gama/nuoma' },
      { title: '„Rivile ERP“ kainos, „Rivilė“', url: 'https://www.rivile.lt/kainos/erp' },
      { title: 'API naudojimas, „Rivile ERP“ gidas', url: `${CLOUD}/integrative_solutions/api/api_usage` },
    ],
    cta: {
      id: 'uzsakymai-laiskais-ir-rivile',
      heading: 'Užsakymai ateina laiškais, o dirbate su „Rivile“?',
      text: `Per 30 minučių pokalbį aptarsime, kaip dabar gaunate užsakymus, ką galėtų perimti DI ir kuris įkėlimo į „Rivilę“ būdas tiktų jums. ${FREE_RULE}`,
    },
  },

  rivileInvoicesLt: {
    crumb: 'Sąskaitos į „Rivilę“',
    h1: 'Tiekėjų sąskaitų importas į „Rivilę“: failu, per API ar iš PDF',
    intro: [
      [
        'Tiekėjo sąskaitą į „Rivile GAMA“ galima įkelti failu arba per API, o debesijos programa „Rivile ERP“ ir pati perskaito PDF. Čia surašėme, ką gali kiekviena programa, kokių duomenų reikia ir ką turi patikrinti žmogus, kol sąskaita dar neįtraukta į apskaitą.',
      ],
      [
        'Informaciją rinkome iš „Rivilės“ puslapių 2026 m. gruodžio 23 d., nuorodos yra tekste. Patys į veikiančią kliento „Rivilę“ sąskaitų dar nesame įkėlę, todėl apie tai, kaip sekasi praktikoje, čia nerašome.',
      ],
    ],
    sections: [
      {
        id: 'ar-rivile-perskaito-pdf',
        heading: 'Ar „Rivilė“ pati perskaito PDF sąskaitą',
        blocks: [
          ul(
            [
              b('„Rivile ERP“ perskaito.'),
              ' Jos ',
              link('dokumentų skaitmeninimas (OCR)', 'https://www.rivile.lt/produktai/dokumentu-skaitmeninimas'),
              ' atpažįsta tiekėją, sąskaitos numerį, datą, sumą, PVM ir eilutes. Iki 10 dokumentų per mėnesį nemokamai, toliau ',
              link('kaina', 'https://www.rivile.lt/kainos/erp'),
              ' priklauso nuo kiekio. Sąskaitą įkeliate patys arba programa ją ',
              link('paima iš pašto dėžutės', `${CLOUD}/modules/purchase/document_digitization/task_00002`),
              '.',
            ],
            [
              b('Su „Rivile GAMA“ tam naudojamos partnerių programos.'),
              ' „Rivilės“ ',
              link('funkcijų sąraše', `${RIVILE}/aktualijos/sprendimai_pagal_veiklas/prekybos_imonems`),
              ' prie GAMA nurodyti partnerių sprendimai, kurie duomenis perduoda per API. Jų ieškokite ',
              link('„Rivilės“ partnerių programų puslapyje', 'https://www.rivile.lt/apps'),
              '.',
            ]
          ),
          p('Jei dirbate su „Rivile ERP“, pradėkite nuo joje esančio skaitmeninimo: jį galite išbandyti nemokamai, ir gali būti, kad daugiau nieko nereikės.'),
        ],
      },
      {
        id: 'saskaita-i-gama',
        heading: 'Kaip sąskaita patenka į „Rivile GAMA“',
        blocks: [
          ul(
            [
              b('Failu.'),
              ' Mygtuku „Importas“ įkeliamas ',
              link('„Rivilės“ EIP formato failas', `${RIVILE}/valdymo_principai/importas_eksportas`),
              '. Nuo 117.0000+DI versijos pirkimo eilutes su klaidomis sistema pažymi, jas pataiso žmogus.',
            ],
            [
              b('Per API tiesiai į pirkimus.'),
              ' Metodas ',
              link('EDIT_I06_FULL', `${API}/edit_i06_full`),
              ' sukuria pirkimo dokumentą su eilutėmis. Pirkimo sąskaita yra ',
              link('operacijos tipas 1', `${API}/edit_i06`),
              '.',
            ],
            [
              b('Per API į importo sąrašą.'),
              ' Metodas ',
              link('EDIT_B00', `${API}/edit_b00`),
              ' sąskaitą padeda į GAMA importo sąrašą. Iš ten ją importuoja žmogus arba pati GAMA, jei įjungtas automatinis importas.',
            ],
            [
              b('Per „Rivile EDI“.'),
              ' Taip galima gauti sąskaitą iš tiekėjo, kuris irgi dirba su GAMA. 2026 m. gruodžio 22 d. „Rivilė“ ',
              link('pranešė, kad šią sistemą sustabdė', 'https://www.rivile.lt/aktualijos/kibernetine-ataka-pries-riviles-sistemas-saugumo-informacija'),
              ', todėl pirma pasiteiraukite, ar ji jau veikia.',
            ]
          ),
          p(
            'Ko reikia GAMA API ir kiek jis kainuoja, surašėme gide apie ',
            link('duomenų importą į „Rivilę“', '/lt/rivile-importas#ko-reikia-api'),
            '.'
          ),
        ],
      },
      {
        id: 'saskaitos-laukai',
        heading: 'Kokius duomenis paruošti',
        blocks: [
          {
            type: 'table',
            caption: 'Pirkimo sąskaitos laukai „Rivile GAMA“ API',
            head: ['Laukas', 'Kas tai', 'Ar būtinas'],
            rows: [
              ['I06_OP_TIP', 'Operacijos tipas, pirkimo sąskaitai 1', 'Taip'],
              ['I06_KODAS_KS', 'Tiekėjo kodas GAMA sistemoje, iki 12 ženklų', 'Taip'],
              ['I06_DOK_NR', 'Sąskaitos numeris, iki 20 ženklų', 'Taip, jei GAMA nenumeruoja pati'],
              ['I07_KODAS', 'Prekės ar paslaugos kodas, iki 12 ženklų', 'Taip, nebent siunčiate brūkšninį kodą'],
              ['I07_KODAS_IS', 'Padalinys arba sandėlis', 'Taip'],
            ],
          },
          p(
            'Laukus aprašo „Rivilės“ puslapiai apie ',
            link('dokumento antraštę', `${API}/edit_i06`),
            ' ir ',
            link('eilutes', `${API}/edit_i07`),
            '. Datų, kiekio, kainos ir sumų laukai nepažymėti kaip būtini, bet sąskaitoje šie duomenys yra, todėl siųskite ir juos. Mokesčio kodo (I06_KODAS_XS) sąskaitoje nėra: jei jo nenurodote, GAMA paima jį iš tiekėjo kortelės.'
          ),
        ],
      },
      {
        id: 'tiekejo-ir-prekiu-kodai',
        heading: 'Daugiausia darbo su kodais',
        blocks: [
          ul(
            [
              b('Tiekėjas.'),
              ' Sąskaitoje paprastai yra tiekėjo įmonės ir PVM mokėtojo kodai, o importui reikia tiekėjo kodo jūsų GAMA sistemoje. Todėl pirma ',
              link('surandama tiekėjo kortelė', `${API}/get_n08_list`),
              ', o nauja ',
              link('kuriama tik jos neradus', `${API}/naudojimo_pagrindai`),
              '.',
            ],
            [
              b('Prekės.'),
              ' Tiekėjas rašo savo prekės kodą, o jums reikia savojo. GAMA turi ',
              link('prekės tiekėjo kodų lentelę', `${API}/edit_n87`),
              ': prie jūsų prekės įrašomas kodas ir pavadinimas, kuriuos naudoja tiekėjas. Jei siunčiamas brūkšninio kodo laukas, importuodama prekę GAMA (nuo 118.0201+DI versijos) ',
              link('pirmiausia ieško šioje lentelėje', `${RIVILE}/sistemos_programavimas/funkcijos/init/pirk_007`),
              '. Ar tas pats galioja tiesiogiai įrašant per API, neradome, todėl pasitikrinkite bandydami.',
            ],
            [
              b('Paslaugos.'),
              ' Sąskaitose už nuomą, ryšio paslaugas ar remontą prekės kodo dažnai nėra. Iš anksto nuspręskite, kuriuo paslaugos kodu ir kuriam padaliniui jas įrašysite.',
            ]
          ),
        ],
      },
      {
        id: 'ka-patikrina-zmogus',
        heading: 'Ką patikrina žmogus',
        blocks: [
          ul(
            [
              b('Perkėlimas.'),
              ' Įkelta sąskaita dar nepatenka į didžiąją knygą ir nekeičia prekių likučių bei skolos tiekėjui. Tai įvyksta dokumentą ',
              link('perkėlus', `${RIVILE}/pirkimai/prekiu_pirkimas`),
              '. Perkelti galima ir ',
              link('per API', `${API}/edit_i06`),
              ', todėl iš anksto sutarkite, kad tai darytų žmogus.',
            ],
            [
              b('Tvirtinimas.'),
              ' MGAMA portale pirkimo dokumentą, kol jis dar neįtrauktas į apskaitą, gali ',
              link('patvirtinti arba atmesti vadovas', `${RIVILE}/internetiniai_moduliai/mgama/mgama_pirkimai/mgama_po_veikimas`),
              '.',
            ],
            [
              b('Ta pati sąskaita du kartus.'),
              ' GAMA turi ',
              link('nustatymą', `${RIVILE}/parametrai/kiti_parametrai`),
              ', pagal kurį perspėja apie pasikartojantį dokumento numerį arba neleidžia jo įrašyti. Kaip jis veikia importuojant, aprašyme neradome. Įkelkite tą pačią sąskaitą du kartus ir pažiūrėkite.',
            ],
            [
              b('Pasikeitusi banko sąskaita.'),
              ' Paskambinkite tiekėjui numeriu, kurį turėjote anksčiau, o ne tuo, kuris nurodytas naujoje sąskaitoje faktūroje. Atidžiai tikrinti pasikeitusius mokėjimo rekvizitus ',
              link('pataria ir „Rivilė“', 'https://www.rivile.lt/aktualijos/kibernetine-ataka-pries-riviles-sistemas-saugumo-informacija'),
              '.',
            ]
          ),
          p(
            'Kad tikrinti būtų greičiau, prie pirkimo dokumento prisekite patį PDF: GAMA leidžia tai padaryti ',
            link('ranka', `${RIVILE}/valdymo_principai/dokumentu_prisegimas`),
            ' (mygtuką pirma reikia įjungti) arba ',
            link('per API', `${API}/edit_i06_doc`),
            '.'
          ),
        ],
      },
      {
        id: 'rivile-erp-saskaitos',
        heading: '„Rivile ERP“: skaitmeninimas, API ir „Excel“',
        blocks: [
          ul(
            [
              b('Po skaitmeninimo'),
              ' sąskaita lieka juodraštis. Žmogus ją patikrina ir paspaudžia ',
              link('„Keisti į Naujas“', `${CLOUD}/modules/purchase/document_digitization/task_00001`),
              ', o į apskaitą ji patenka tik ',
              link('užregistruota', `${CLOUD}/modules/purchase/invoices/purchase_invoices`),
              '.',
            ],
            [
              b('Per API'),
              ' pirkimo sąskaitai ',
              link('būtinas', `${CLOUD}/integrative_solutions/api/api_usage`),
              ' tiekėjo kodas, o kiekvienai eilutei prekės kodas, mato vienetas, kiekis ir padalinys. Tiekėjo sąskaitos numerį siųskite visada: jo negavusi, sistema suteiks savo.',
            ],
            [
              b('Iš „Excel“'),
              ' įkeliamos tik ',
              link('jau atidarytos sąskaitos eilutės', `${CLOUD}/user_interfaces/data_processing/import_export/detailed_lines`),
              ', o ne visa sąskaita.',
            ]
          ),
        ],
      },
      {
        id: 'kaip-isbandyti-saskaitas',
        heading: 'Kaip išbandyti',
        blocks: [
          p(
            '„Rivilė“ siūlo atsisiųsti ',
            link('mokomąją GAMA versiją', `${RIVILE}/sistemos_administravimas/rivile_demo_instaliavimas`),
            '. Paimkite dešimt skirtingų sąskaitų: už prekes ir už paslaugas, kreditinę, užsienio tiekėjo, kelių puslapių, skenuotą. Suveskite jas ranka, tada importuokite ir pažiūrėkite, kas nesutampa.'
          ),
          p('Skaičiuokite ne tik suvedimo, bet ir taisymo laiką. Jei importuotas sąskaitas taisote beveik taip pat ilgai, kaip suvestumėte ranka, pirma sutvarkykite kodus.'),
        ],
      },
      {
        id: 'kai-saskaita-reikia-patikrinti',
        heading: 'Kai sąskaitą reikia dar ir patikrinti',
        blocks: [
          p('Importas sąskaitos duomenis tik įkelia ir parodo klaidas, pavyzdžiui, nerastą kodą. Ar kaina tokia, kokią sutarėte, ir ar prekės gautos, turi patikrinti žmogus arba atskiras įrankis.'),
          p(
            'Kaip sąskaitas pagal jūsų užsakymus ir taisykles tikrina DI, o sprendžia žmogus, rašome puslapyje apie ',
            link('gaunamų sąskaitų tikrinimą', '/services/invoice-checking'),
            '. Vienos sąskaitos ir važtaraščio eilutes patys palyginsite ',
            link('sąrašų palyginimo įrankiu', '/lt/sarasu-palyginimas'),
            '.'
          ),
        ],
      },
    ],
    faq: [
      {
        question: 'Ar tiekėjų sąskaitas į „Rivilę“ galima importuoti iš „Excel“?',
        answer:
          'Į „Rivile GAMA“ galima per funkciją, kurią „Rivilė“ skiria savo konsultantams ir atstovams. Mygtuku „Importas“ įkeliamas „Rivilės“ EIP formato, o ne „Excel“ failas. Į „Rivile ERP“ iš „Excel“ įkeliamos tik jau atidarytos pirkimo sąskaitos eilutės.',
      },
      {
        question: 'Ar į „Rivilę“ galima įkelti e. sąskaitą (XML) arba i.SAF duomenis?',
        answer:
          '„Rivilės“ gide radome tik tai, kaip pardavimo sąskaitos siunčiamos į SABIS ir kaip parengiami i.SAF duomenys. Kaip pirkimo sąskaitas įkelti iš e. sąskaitos XML failo, SABIS ar i.SAF, neradome. Jei to reikia, paklauskite „Rivilės“ ar jos atstovo.',
      },
      {
        question: 'Ar jūs jau esate įkėlę sąskaitą į „Rivilę“?',
        answer:
          'Į veikiančią kliento „Rivilę“ dar ne. Įkėlimą pirmiausia išbandytume su bandomaisiais duomenimis, o ne jūsų tikroje sistemoje.',
      },
    ],
    sources: [
      { title: 'Prekių pirkimas, „Rivile GAMA“ gidas', url: `${RIVILE}/pirkimai/prekiu_pirkimas` },
      { title: 'Importas ir eksportas, „Rivile GAMA“ gidas', url: `${RIVILE}/valdymo_principai/importas_eksportas` },
      { title: 'Pirkimo ir pardavimo dokumentas per API, „Rivile GAMA“ gidas', url: `${API}/edit_i06_full` },
      { title: 'Dokumentų skaitmeninimas (OCR), „Rivilė“', url: 'https://www.rivile.lt/produktai/dokumentu-skaitmeninimas' },
      { title: 'Dokumentų skaitmeninimas, „Rivile ERP“ gidas', url: `${CLOUD}/integrative_solutions/ocr` },
      {
        title: '„Rivilės“ saugumo pranešimas apie „Rivile EDI“ sustabdymą, 2026 m. gruodžio 22 d.',
        url: 'https://www.rivile.lt/aktualijos/kibernetine-ataka-pries-riviles-sistemas-saugumo-informacija',
      },
    ],
    cta: {
      id: 'saskaitos-ir-rivile',
      heading: 'Tiekėjų sąskaitas į „Rivilę“ vis dar suvedate ranka?',
      text: `Per 30 minučių pokalbį pažiūrėsime, ar jums pakanka „Rivilės“ arba jos partnerių įrankių, ar verta kurti savą. ${FREE_RULE}`,
    },
  },

  finvaldaImportLt: {
    crumb: 'Užsakymai į „Finvaldą“',
    h1: 'Užsakymų importas į „Finvaldą“ iš „Excel“ ir per API',
    intro: [
      [
        'Klientų užsakymus į „Finvaldą“ galima įkelti iš „Excel“ failo arba per „Finvaldos“ žiniatinklio paslaugą (API). Abiem atvejais užsakymas tampa pardavimo rezervavimu: taip „Finvaldoje“ vadinamas dokumentas kliento užsakytoms prekėms.',
      ],
      [
        'Informaciją rinkome iš viešų „Finvaldos“ instrukcijų 2026 m. gruodžio 23 d., nuorodos yra tekste. Patys į veikiančią kliento „Finvaldą“ užsakymų dar nesame įkėlę.',
      ],
    ],
    sections: [
      {
        id: 'importas-is-excel',
        heading: 'Importas iš „Excel“ žingsnis po žingsnio',
        blocks: [
          {
            type: 'ol',
            items: [
              [
                'Atidarykite meniu „Programos“, „Duomenų importas iš xls/xlsx“, ',
                link('„Operacijų importas“', `${FIN}/2024/05/operaciju-importas.pdf`),
                '.',
              ],
              ['Pasirinkite operacijos klasę „Pardavimo rezervavimas“.'],
              ['Importo lange nurodykite, kuris failo stulpelis atitinka kurį lauką.'],
              ['Datą, operacijos tipą ir sandėlį imkite iš failo arba nurodykite importo lange.'],
            ],
          },
          {
            type: 'table',
            caption: 'Kas turi būti „Excel“ faile, kai importuojate pardavimo rezervavimą',
            head: ['Duomenys', 'Ar būtini'],
            rows: [
              ['Kliento kodas, įmonės kodas arba PVM kodas', 'Taip, vienas iš trijų'],
              ['Operacijos dokumentas (užsakymo numeris)', 'Taip'],
              ['Prekės kodas', 'Taip'],
              ['Data, operacijos tipas, sandėlis', 'Iš failo arba iš importo lango'],
              ['Kiekis, suma, PVM suma', 'Yra instrukcijos pavyzdyje'],
            ],
          },
        ],
      },
      {
        id: 'kur-lengva-suklysti',
        heading: 'Kur lengva suklysti',
        blocks: [
          ul(
            [
              b('Užsakymas išsiskaido.'),
              ' Vieno užsakymo eilutės faile turi eiti iš eilės, su tuo pačiu numeriu, data, klientu ir tipu. Kitaip ',
              link('jos pateks į skirtingus dokumentus', `${FIN}/2021/05/FvsExcel.pdf`),
              '.',
            ],
            [
              b('Mato vieneto stulpelio nėra.'),
              ' Taip yra 2021 m. instrukcijoje. Jei klientas užsako dėžėmis, o prekę skaičiuojate vienetais, kiekį perskaičiuokite prieš importą.',
            ],
            [
              b('Failas neatpažįstamas.'),
              ' Toje pačioje instrukcijoje rašoma, kad .xls failų, sukurtų „OpenOffice“ ar „LibreOffice“ programa, importas neatpažįsta.',
            ]
          ),
        ],
      },
      {
        id: 'finvalda-api',
        heading: '„Finvaldos“ API: ką žinoti prieš pradedant',
        blocks: [
          p(
            '„Finvaldos“ žiniatinklio paslauga vadinasi FIN WEB SERVICE. Pagal ',
            link('viešai paskelbtą instrukcijos kopiją', 'https://raw.githubusercontent.com/arturas88/finvalda-sdk/main/docs/FVS_Webservice.md'),
            ' operacijas ji priima metodu InsertNewOperation, o pardavimo rezervavimo klasė yra PardRezDok. Naujausios instrukcijos prašykite tiesiai iš „Finvaldos“.'
          ),
          ul(
            [
              'Reikia „Finvaldos“ naudotojo ir importo parametro. Jei jungiamasi iš interneto, pasirūpinkite saugiu (https) adresu. Kas tai paruošia, paklauskite „Finvaldos“.',
            ],
            [
              'Per API nurodykite ir sumas: jos yra tarp būtinų eilutės laukų, kaip ir prekės kodas, sandėlis ir kiekis.',
            ],
            [
              'Kiekis skaičiuojamas antruoju mato vienetu, nebent nurodote, kad tai pirmasis. Čia lengva suklysti dėl dėžių ir vienetų.',
            ]
          ),
        ],
      },
      {
        id: 'moduliai-ir-kaina',
        heading: 'Kokių modulių reikia',
        blocks: [
          p(
            '„Finvaldos“ puslapiuose apie tai rašoma skirtingai. ',
            link('2021 m. palyginime', `${FIN}/2021/02/Palyginimas-2021.pdf`),
            ' importo modulis ir FIN WEB SERVICE yra mokami priedai MIDI ir MAXI versijoms, o MINI versijai nesiūlomi. ',
            link('Vėlesniame puslapyje', 'https://finvalda.lt/naujienos/duomenu-importas-is-kitu-programu/'),
            ' rašoma, kad importu iš „Excel“ galima naudotis WEB, MINI, MIDI ir MAXI versijose.'
          ),
          p(
            'Todėl paklauskite „Finvaldos“, kas įeina į jūsų versiją. ',
            link('„Finvalda WEB“', 'https://finvalda.lt/vvs-finvalda-web-versija/'),
            ' nuomos kaina jos puslapyje 2026 m. gruodžio 23 d. buvo 15 EUR per mėnesį be PVM.'
          ),
        ],
      },
      {
        id: 'ar-rezervavimas-juda-sandelyje',
        heading: 'Ar rezervavimas nurašo prekes',
        blocks: [
          p(
            link('„Finvaldos“ rezervavimų instrukcijoje', `${FIN}/2020/11/Operacijos-pardavim%C5%B3-rezervavimai.pdf`),
            ' rašoma, kad rezervavimas prekių iš sandėlio nenurašo ir skolų nekeičia. Todėl įkeltą užsakymą žmogus gali ramiai peržiūrėti prieš pardavimą. Tos pačios instrukcijos trečiame puslapyje yra ir priešingas sakinys, tad pasitikrinkite savo versijoje.'
          ),
          p('Patogu įkeltiems užsakymams skirti atskirą žurnalą: tada iš karto matyti, kas nauja ir dar neperžiūrėta.'),
        ],
      },
      {
        id: 'kaip-isbandyti',
        heading: 'Kaip išbandyti',
        blocks: [
          p(
            '„Finvalda“ siūlo atsisiųsti ',
            link('MIDI ir MAXI demonstracinę versiją', 'https://finvalda.lt/demo-versijos/'),
            ' su pagrindinėmis funkcijomis, o versijos su daugiau modulių reikia prašyti el. paštu. Prieš atsisiųsdami paklauskite, ar joje yra importas iš „Excel“.'
          ),
        ],
      },
      FROM_EMAIL('Finvaldą'),
    ],
    faq: [
      {
        question: 'Ar „Finvalda“ turi API?',
        answer:
          'Taip, FIN WEB SERVICE. Pagal 2021 m. „Finvaldos“ palyginimą tai mokamas priedas MIDI ir MAXI versijoms. Dabartinės kainos ir instrukcijos prašykite iš „Finvaldos“.',
      },
      {
        question: 'Kaip „Finvaldoje“ vadinasi kliento užsakymas?',
        answer:
          'Pardavimo rezervavimas. Šią klasę ir renkatės importuodami užsakymus iš „Excel“. Jei naudojate atskirą užsakymų modulį, klasė gali būti kita, todėl paklauskite administratoriaus.',
      },
      {
        question: 'Ar jūs jau esate įkėlę užsakymą į „Finvaldą“?',
        answer:
          'Į veikiančią kliento „Finvaldą“ dar ne. Įkėlimą pirmiausia išbandytume su bandomaisiais duomenimis, o ne jūsų tikroje sistemoje.',
      },
    ],
    sources: [
      { title: 'Operacijų importas, „Finvalda“, 2024 m.', url: `${FIN}/2024/05/operaciju-importas.pdf` },
      { title: 'Importas iš „Excel“, „Finvalda“, 2021 m.', url: `${FIN}/2021/05/FvsExcel.pdf` },
      { title: 'Pardavimų rezervavimai, „Finvalda“, 2020 m.', url: `${FIN}/2020/11/Operacijos-pardavim%C5%B3-rezervavimai.pdf` },
      { title: 'Versijų palyginimas, „Finvalda“, 2021 m.', url: `${FIN}/2021/02/Palyginimas-2021.pdf` },
    ],
    cta: {
      id: 'uzsakymai-laiskais-ir-finvalda',
      heading: 'Užsakymai ateina laiškais, o dirbate su „Finvalda“?',
      text: `Per 30 minučių pokalbį aptarsime, kaip dabar gaunate užsakymus, ką galėtų perimti DI ir kuris įkėlimo į „Finvaldą“ būdas tiktų jums. ${FREE_RULE}`,
    },
  },

  orderIntakeLt: {
    crumb: 'Užsakymų valdymas',
    h1: 'Užsakymų priėmimas ir valdymas: nuo el. laiško iki sistemos',
    intro: [
      [
        'Klientai užsako taip, kaip jiems patogu: laišku, PDF, „Excel“ failu ar telefonu. Čia palyginome užsakymų priėmimo būdus, parašėme, kada kuris tinka, ir įdėjome užsakymo formos pavyzdį, kurį galite atsisiųsti.',
      ],
    ],
    sections: [
      {
        id: 'penki-budai',
        heading: 'Penki būdai priimti užsakymus',
        blocks: [
          {
            type: 'table',
            caption: 'Užsakymų priėmimo būdai, kada jie tinka ir ko reikia iš kliento',
            head: ['Būdas', 'Kada tinka', 'Ko reikia iš kliento'],
            rows: [
              ['Laisvos formos laiškas', 'Užsakymų nedaug, klientus gerai pažįstate', 'Nieko, bet kažkas viską perrašo ranka'],
              ['Jūsų užsakymo forma', 'Klientai užsako nuolat ir sutinka ją pildyti', 'Pildyti formą su jūsų prekių kodais'],
              ['Savitarna internete (B2B)', 'Klientai užsako dažnai ir patys renkasi iš asortimento', 'Prisijungti ir užsakyti pačiam'],
              ['EDI (elektroniniai duomenų mainai)', 'Dideli prekybos tinklai ir nuolatiniai dideli kiekiai', 'Turėti EDI ir susitarti dėl formato'],
              ['Laiškai, kuriuos perskaito dirbtinis intelektas (DI)', 'Daug klientų, kiekvienas rašo savaip', 'Nieko, klientas užsako kaip visada'],
            ],
          },
          p(
            'Gali prireikti ir ne vieno: didieji klientai pereina prie EDI ar savitarnos, o kiti toliau rašo laiškus. Todėl pirma suskaičiuokite, kiek užsakymų ateina kiekvienu būdu.'
          ),
        ],
      },
      {
        id: 'uzsakymo-formos-pavyzdys',
        heading: 'Prekių užsakymo formos pavyzdys',
        blocks: [
          p('Palikite tik tuos laukus, kurių tikrai reikia. Viršuje pakanka kliento pavadinimo, įmonės kodo, kliento užsakymo numerio, pristatymo adreso ir datos. Eilutėms pakanka penkių stulpelių:'),
          {
            type: 'table',
            caption: 'Prekių užsakymo formos eilučių pavyzdys, prekės išgalvotos',
            head: ['Prekės kodas', 'Pavadinimas', 'Kiekis', 'Mato vienetas', 'Pastaba'],
            rows: [
              ['100234', 'Biuro popierius A4, 80 g, 500 lapų', '100', 'pak.', ''],
              ['200118', 'Lipni juosta ruda, 48 mm x 66 m', '12', 'vnt.', ''],
              ['300410', 'Burbulinė plėvelė, 1,0 m x 50 m', '2', 'rul.', 'Jei nėra, tinka 1,2 m'],
            ],
          },
          p(
            link('Atsisiųskite tuščią formą („Excel“)', '/data/prekiu-uzsakymo-forma.xlsx'),
            '. Mato vienetas joje rašomas atskirame stulpelyje, o prekės kodo stulpeliui nustatytas teksto formatas, kad nedingtų nuliai kodo pradžioje.'
          ),
        ],
      },
      {
        id: 'ko-reikia-sistemai',
        heading: 'Kokių duomenų reikia, kad užsakymą priimtų sistema',
        blocks: [
          p('Apskaitos programai ar ERP neužtenka to, ką parašė klientas. Prieš įkeliant užsakymą reikia:'),
          ul(
            ['kliento kodo jūsų sistemoje, ne tik įmonės pavadinimo;'],
            ['jūsų prekės kodo kiekvienai eilutei;'],
            ['kiekio tuo mato vienetu, kuriuo prekę skaičiuoja sistema;'],
            ['sandėlio ar padalinio ir datos;'],
            ['kliento užsakymo numerio, kad klientui paklausus „Kur mano užsakymas?“ greitai rastumėte atsakymą.']
          ),
          p(
            'Kaip tai atrodo konkrečiose programose, aprašėme atskirai: ',
            link('užsakymų importas į „Rivilę“', '/lt/rivile-importas'),
            ' ir ',
            link('užsakymų importas į „Finvaldą“', '/lt/finvalda-importas'),
            '.'
          ),
        ],
      },
      {
        id: 'pdf-i-excel',
        heading: 'Kaip PDF užsakymą perkelti į „Excel“',
        blocks: [
          p(
            'Jei PDF faile yra tekstas, lentelę gali perskaityti pati „Excel“: ',
            link('duomenų importas iš PDF', 'https://support.microsoft.com/lt-lt/excel/import-data-from-data-sources-power-query'),
            ' yra ',
            link('„Microsoft 365“ versijoje, skirtoje „Windows“', 'https://support.microsoft.com/lt-lt/excel/power-query-data-sources-in-excel-versions'),
            ', meniu „Duomenys“, „Gauti duomenis“, „iš failo“, „iš PDF“. Su nuotrauka ar skenuotu lapu tai gali nepavykti.'
          ),
          p('Tai tinka failams su tvarkinga, vienodai sudaryta lentele. Prekių kodų „Excel“ nesuranda ir pakuočių neperskaičiuoja, o kitaip sudarytą PDF teks tvarkyti atskirai.'),
          p('Kitus būdus ir dažnas klaidas aprašėme atskirai: ', link('kaip konvertuoti PDF į „Excel“', '/lt/pdf-i-excel'), '.'),
        ],
      },
      {
        id: 'kada-reikia-sistemos',
        heading: 'Kada reikia užsakymų valdymo sistemos ar automatizavimo',
        blocks: [
          p('Kol užsakymų nedaug ir juos suveda vienas žmogus, pakanka pašto dėžutės ir apskaitos programos. Ieškoti sprendimo verta, kai:'),
          ul(
            ['užsakymų eilutės perrašomos kasdien ir tam skiriamos ištisos valandos;'],
            ['klaidos kode ar kiekyje paaiškėja tik sandėlyje arba pas klientą;'],
            ['niekas negali greitai pasakyti, kurie užsakymai dar nesuvesti.']
          ),
          p(
            'Kad žinotumėte, kiek laiko tai atima dabar, vieną savaitę užsirašykite, kiek užsakymų suvedate ir kiek minučių trunka vieno suvedimas. Jei klientai ir toliau rašys laiškus, juos gali perskaityti DI, o užsakymą patvirtinti jūsų darbuotojas. Kaip tai vyksta, rašome puslapyje apie ',
            link('verslo procesų automatizavimą su DI', '/services/process-automation'),
            '.'
          ),
        ],
      },
    ],
    faq: [
      {
        question: 'Kas turi būti prekių užsakymo formoje?',
        answer:
          'Kliento pavadinimas ir įmonės kodas, užsakymo numeris, pristatymo adresas ir data, o kiekvienoje eilutėje prekės kodas, pavadinimas, kiekis, mato vienetas ir vieta pastabai.',
      },
      {
        question: 'Ar verta prašyti, kad klientai pildytų mūsų formą?',
        answer:
          'Verta pabandyti su nuolatiniais klientais. Dalis jų ir toliau rašys laiškus, todėl ranka suvedamų užsakymų sumažėja, bet visai jie išnyksta retai.',
      },
      {
        question: 'Ar DI gali perskaityti nuotrauką ar skenuotą užsakymą?',
        answer:
          'Gali, bet tekstą pirma reikia atpažinti, o prastame vaizde lengva supainioti raidę ar skaičių. Todėl tokį užsakymą prieš įkeliant turi peržiūrėti žmogus. Jei galite, paprašykite kliento atsiųsti PDF su tekstu arba „Excel“ failą.',
      },
    ],
    sources: [
      { title: 'Duomenų importas iš duomenų šaltinių, „Microsoft“', url: 'https://support.microsoft.com/lt-lt/excel/import-data-from-data-sources-power-query' },
      { title: 'Duomenų šaltiniai „Excel“ versijose, „Microsoft“', url: 'https://support.microsoft.com/lt-lt/excel/power-query-data-sources-in-excel-versions' },
    ],
    cta: {
      id: 'parodykite-kaip-gaunate-uzsakymus',
      heading: 'Parodykite, kaip gaunate užsakymus',
      text: `Per 30 minučių pokalbį kartu pažiūrėsime, kuriuos užsakymus verta perkelti į formą ar savitarną, o kuriuos galėtų perskaityti DI ir patvirtinti jūsų darbuotojas. ${FREE_RULE}`,
    },
  },

  cmrGuideLt: {
    crumb: 'CMR važtaraštis',
    h1: 'CMR važtaraštis: užpildytas pavyzdys ir pildymas langelis po langelio',
    intro: [
      [
        'Čia rasite CMR važtaraščio pavyzdį su užpildytais langeliais, tuščią formą ir sužinosite, dėl kokių klaidų dokumentai paskui nesutampa arba sunku pagrįsti 0 proc. PVM tarifą. ',
        link('Atsisiųskite pavyzdį ir tuščią formą PDF', '/data/cmr-vaztarastis-pavyzdys.pdf'),
        ' arba ',
        link('„Excel“ formatu', '/data/cmr-vaztarastis-pavyzdys.xlsx'),
        '.',
      ],
      [
        'Informaciją rinkome iš CMR konvencijos, įstatymų, VMI puslapių ir paskelbtų sprendimų 2026 m. gruodžio 23 d., nuorodos yra tekste. Tai bendra informacija, o ne teisinė ar mokesčių konsultacija.',
      ],
    ],
    sections: [
      {
        id: 'cmr-pavyzdys',
        heading: 'Užpildytas CMR pavyzdys',
        blocks: [
          p(
            'Vilniaus įmonė siunčia į Rygą 9 paletes prekių, vežėją samdo ir vežimą apmoka pati. Įmonės, adresai ir numeriai išgalvoti. Langelių numeriai tokie pat kaip ',
            link('įprastame Lietuvoje parduodamame blanke', LINAVA),
            '. Kituose blankuose ta pati informacija gali būti pažymėta kitu numeriu: pavyzdžiui, vežėjo pastabos čia yra 18 langelyje, o ',
            link('IRU 2007 m. pavyzdyje', IRU_MODEL),
            ' jos rašomos 8 langelyje. Todėl žiūrėkite į langelio pavadinimą.'
          ),
          {
            type: 'table',
            caption: 'Užpildytas CMR važtaraštis: langeliai ir įrašai',
            head: ['Langelis', 'Įrašas'],
            rows: [
              ['1. Siuntėjas', 'UAB „Pavyzdžio lentynos“, Pavyzdžio g. 1, Vilnius, Lietuva'],
              ['2. Gavėjas', 'SIA „Parauga noliktava“, Parauga iela 5, Rīga, Latvija'],
              ['3. Krovinio iškrovimo vieta', 'Parauga iela 5, Rīga, Latvija'],
              ['4. Krovinio pakrovimo vieta ir data', 'Pavyzdžio g. 1, Vilnius, Lietuva; 2027-01-12'],
              ['5. Pridedami dokumentai', 'PVM sąskaita faktūra PAV Nr. 0127, 2027-01-12; pakavimo lapas Nr. 0127-P, 2027-01-12'],
              ['13. Siuntėjo nurodymai, pareikšta vertė', 'Saugoti nuo drėgmės. Perkrauti draudžiama. Sąjungos prekės, muitinės formalumų nėra. Vertė nedeklaruojama'],
              ['14. Grąžinimas (apmokėjimas pristačius)', 'Nėra'],
              ['15. Apmokėjimo sąlygos', 'DAP Parauga iela 5, Rīga (Incoterms® 2020). Už vežimą moka siuntėjas'],
              ['16. Vežėjas', 'UAB „Pavyzdžio vežimai“, Pavyzdžio g. 2, Kaunas, Lietuva'],
              ['17. Kitas vežėjas', 'Nėra'],
              ['18. Vežėjo sąlygos ir pastabos', 'Pastabų nėra'],
              ['19. Apmokėjimui', 'Vežimo kaina 380,00 EUR, moka siuntėjas'],
              ['20. Ypatingos suderintos sąlygos', 'Pristatyti iki 2027-01-13, 12.00 val.'],
              ['21. Surašyta (vieta, data)', 'Vilnius, 2027-01-12'],
              ['22. Siuntėjo parašas, atvykimas ir išvykimas', 'Atvyko 9.00, išvyko 9.50. Siuntėjo atstovo vardas, pavardė ir parašas'],
              ['23. Vežėjo parašas, kelionės lapas', 'Kelionės lapas Nr. 0009. Vairuotojo vardas, pavardė ir parašas'],
              ['24. Krovinys gautas', 'Rīga, 2027-01-13. Atvyko 9.30, išvyko 10.05. Gautos 9 paletės. SIA „Parauga noliktava“ atstovo vardas, pavardė ir parašas'],
              ['25. Registracinis numeris', 'Vilkiko ir puspriekabės valstybiniai numeriai'],
              ['26. Markė', 'Vilkiko ir puspriekabės markės'],
            ],
          },
          p('Prekės surašomos 6-12 langeliuose. Visos jos sukrautos ant EUR palečių ir apvyniotos plėvele (8 langelis), o paletės sunumeruotos nuo 1/9 iki 9/9 (6 langelis).'),
          {
            type: 'table',
            caption: 'Prekės CMR pavyzdyje: 7, 9, 10, 11 ir 12 langeliai',
            head: ['Krovinio pavadinimas (9)', 'Vietų (7)', 'Statistinis Nr. (10)', 'Bruto, kg (11)', 'Tūris, m³ (12)'],
            rows: [
              ['Metalinės sandėlio lentynos, 96 vnt.', '4', '9403 20 80', '1 348', '5,76'],
              ['Plastikinės dėžės, 360 vnt.', '3', '3923 10 90', '585', '5,04'],
              ['Gofruotojo kartono dėžės, 1 000 vnt.', '2', '4819 10 00', '374', '2,40'],
              ['Iš viso', '9', '', '2 307', '13,20'],
            ],
          },
          p('Statistiniai numeriai čia yra tik pavyzdys: savo prekės kodą pasitikrinkite, nes jis priklauso nuo konkrečios prekės. Tarifų langeliai (27-29) pavyzdyje praleisti. 18 langelis pildomas pakraunant, 24 langelis iškraunant, o ne iš anksto. Įrašas „Sąjungos prekės, muitinės formalumų nėra“ tinka tik Sąjungos prekėms, vežamoms ES viduje.'),
          p('Tuščią formą išspausdinkite trimis egzemplioriais, kiekvieną pasirašo siuntėjas ir vežėjas. Pavojingiems kroviniams ji netinka be papildomų duomenų.'),
        ],
      },
      {
        id: 'kas-pildo-cmr',
        heading: 'Kas pildo ir kas atsako',
        blocks: [
          ul(
            [b('Siuntėjas'), ' pildo 1-15, 21 ir 22 langelius ir už juos atsako. Taip nurodyta ', link('blanko paraštėje', LINAVA), '.'],
            [b('Vežėjas'), ' pildo 16, 17, 18, 19 ir 23 langelius.'],
            [b('Gavėjas'), ' pasirašo 24 langelyje, kai gauna krovinį.']
          ),
          p(
            'Pagal ',
            link('CMR konvencijos', CMR_LT),
            ' 7 straipsnį siuntėjas atsako vežėjui už netikslius duomenis, kuriuos pateikė. Jei jo prašymu juos įrašė vežėjas, laikoma, kad tai padaryta siuntėjo vardu, kol neįrodyta kitaip. 5 straipsnis reikalauja trijų egzempliorių: vieno siuntėjui, antro kartu su kroviniu, trečio vežėjui.'
          ),
        ],
      },
      {
        id: 'kas-cmr-privaloma',
        heading: 'Kas CMR važtaraštyje privaloma',
        blocks: [
          p('Konvencijos 6 straipsnis reikalauja nurodyti:'),
          ul(
            ['surašymo vietą ir datą;'],
            ['siuntėjo, vežėjo ir gavėjo pavadinimus ir adresus;'],
            ['krovinio priėmimo vietą ir datą, pristatymo vietą;'],
            ['krovinio pavadinimą, įpakavimą, vietų skaičių, ženklus ir numerius;'],
            ['bruto masę arba kitaip išreikštą kiekį;'],
            ['su vežimu susijusius mokėjimus ir nurodymus muitinės formalumams;'],
            ['kad vežimui taikoma CMR konvencija.']
          ),
          p('Prireikus važtaraštyje dar turi būti: įrašas, kad perkrauti draudžiama, siuntėjo apmokamos išlaidos, pristatant išieškoma suma, deklaruota vertė, nurodymai dėl krovinio apdraudimo, sutartas pristatymo terminas ir perduotų dokumentų sąrašas. Vežant pavojingus krovinius, nurodomi ir jų duomenys.'),
          p(
            'Vieno privalomo blanko ',
            link('konvencija nenustato', IRU_FAQ),
            ', o Lietuvos Aukščiausiasis Teismas yra nurodęs, kad ',
            link('ne visi blanko langeliai privalo būti užpildyti', LAT),
            '. Konvencijos 6 straipsnio sąraše nėra PVM kodo, tūrio ir „Incoterms“ sąlygos, bet šie duomenys padeda susieti CMR su sąskaita. Vilkiko numerio ten taip pat nėra, bet jį įrašykite visada: mokesčių administratorius pagal jį tikrina, ar prekės tikrai išvežtos.'
          ),
          p(
            'Jei formą darotės patys, būtinai įrašykite sakinį, kad vežimui, nepaisant jokių priešingų susitarimų, taikoma CMR konvencija. Jei jo nėra, už nuostolius, kurie dėl to atsirado, atsako vežėjas (7 straipsnis). Mūsų tuščioje formoje šis sakinys yra.'
          ),
        ],
      },
      {
        id: 'cmr-klaidos',
        heading: 'Klaidos, kurios kainuoja',
        blocks: [
          p(
            '2025 m. rugsėjį Mokestinių ginčų komisija ',
            link('patvirtino VMI sprendimą', MGK),
            ' dėl įmonės, kuri aliejaus pardavimui dviem Prancūzijos ir vienai Belgijos įmonei taikė 0 proc. PVM. Iš viso papildomai apskaičiuota 87 205 EUR PVM, 43 602,50 EUR baudos ir 21 767,64 EUR delspinigių.'
          ),
          p(
            'CMR trūkumai buvo tik viena iš priežasčių: dėl pardavimo vienam pirkėjui CMR iš viso nepateiktas, trūko sutarčių, užsakymų ir pirkėjų patvirtinimų, o baudos dydį lėmė ir tai, kad įmonė nebendradarbiavo su VMI. Ar sprendimas apskųstas teismui, nežinome. Štai kokius CMR trūkumus nustatė VMI, o komisija su jos vertinimu sutiko:'
          ),
          ul(
            [b('Pakrovimo vieta (4).'), ' Nurodytas tik miestas, data dažnai neįskaitoma. Rašykite visą adresą ir datą.'],
            [b('Iškrovimo vieta (3).'), ' Kai kur nurodyta tik šalis, kai kur adresas be šalies. Reikia ir adreso, ir šalies.'],
            [b('Gavėjas (2).'), ' Kai kur nurodyta tik šalis arba adresas, nesusietas su pirkėju. Rašykite pirkėjo pavadinimą, adresą ir šalį.'],
            [b('Siuntėjas (1).'), ' Nurodyta kita įmonė, ne pardavėjas. Jei prekes išsiunčia kas nors kitas, turėkite dokumentą, kuris tai paaiškina.'],
            [b('Kiekiai (6-12).'), ' Kai kur kiekiai buvo neįskaitomi arba be mato vieneto, o įskaitomi nesutapo su sąskaitomis. Šalia bruto svorio rašykite ir kiekį tuo pačiu mato vienetu kaip sąskaitoje.'],
            [b('Krovinys gautas (24).'), ' Parašas be vardo ir pavardės, neaišku, ar pasirašė pirkėjas. Paprašykite vardo, pavardės, datos ir įmonės pavadinimo.']
          ),
          p(
            'Svorio skirtumą tarp dokumentų gali tekti aiškinti ir komisijoje. Vienoje muitinio tranzito byloje ',
            link('muitinės atstovas atkreipė dėmesį į svorį', MGK_WEIGHT),
            ': tranzito deklaracijoje 20 988 kg, Baltarusijos muitinės rašte 20 628 kg. Įmonė pateikė skaičiavimus ir tvirtino, kad nesutapimo nėra. Komisija muitinės sprendimą panaikino ir grąžino skundą nagrinėti iš naujo.'
          ),
        ],
      },
      {
        id: 'saskaita-pakavimo-lapas-cmr',
        heading: 'Kaip sutikrinti sąskaitą, pakavimo lapą ir CMR',
        blocks: [
          p('Ta pati siunta trijuose dokumentuose. Vienas skaičius nesutampa:'),
          {
            type: 'table',
            caption: 'Ta pati siunta sąskaitoje, pakavimo lape ir CMR važtaraštyje',
            head: ['Kas lyginama', 'Sąskaita', 'Pakavimo lapas', 'CMR'],
            rows: [
              ['Lentynos, vnt.', '96', '96', '96'],
              ['Plastikinės dėžės, vnt.', '360', '360', '360'],
              ['Kartono dėžės, vnt.', '1 000', '1 000', '1 000'],
              ['Paletės', 'Nenurodyta', '9', '9'],
              ['Bruto, kg', 'Nenurodyta', '2 082', '2 307'],
              ['Pristatymo vieta', 'Ryga', 'Ryga', 'Ryga'],
            ],
          },
          p(
            'Skirtumas yra 225 kg, arba 9 paletės po 25 kg: ',
            link('pakavimo lape', '/lt/pakavimo-lapas'),
            ' jų svoris nepridėtas. Prekių nei trūksta, nei per daug, bet skirtumo priežastį verta užrašyti iš karto, pavyzdžiui, „bruto su paletėmis“.'
          ),
          p(
            'Dviejų dokumentų eilutes galite palyginti ',
            link('nemokamu sąrašų palyginimo įrankiu', '/lt/sarasu-palyginimas'),
            '. Kai dokumentų daug arba jie skirtingomis kalbomis, juos gali ',
            link('sutikrinti DI, o patvirtinti žmogus', '/lt/dokumentu-sutikrinimas'),
            '.'
          ),
        ],
      },
      {
        id: 'cmr-pastabos-ir-terminai',
        heading: 'Pastabos ir terminai',
        blocks: [
          ul(
            [b('Pakraunant.'), ' Vežėjas patikrina vietų skaičių, ženklinimą ir išorinę būklę. Jei pastabų neįrašo, laikoma, kad krovinys ir pakuotė iš išorės buvo tvarkingi, o vietų skaičius ir ženklinimas atitiko įrašus, kol neįrodyta kitaip (8 ir 9 straipsniai).'],
            [b('Pastabos pavyzdys (18).'), ' „6/9 paletė: plėvelė įplyšusi viename kampe, dėžės iš išorės sveikos. Pastebėta pakraunant 2027-01-12, 9.40 val.“ Siuntėją ji saisto tik tada, kai jis važtaraštyje nurodo, kad su ja sutinka, bet įrašyti ją visuose egzemplioriuose verta visada.'],
            [b('Matomas trūkumas ar pažeidimas.'), ' Gavėjas pastabą įrašo iš karto, priimdamas krovinį.'],
            [
              b('Paslėptas pažeidimas.'),
              ' Gavėjas pastabą pateikia raštu per 7 dienas nuo pristatymo, neskaitant sekmadienių ir švenčių dienų. Lietuviškame vertime rašoma „per 7 darbo dienas“ ir čia pat „neskaitant sekmadienių ir šventės dienų“. Autentiški yra ',
              link('anglų', CMR_EN),
              ' ir prancūzų kalbų tekstai, juose darbo dienos neminimos, todėl saugiau į terminą įskaičiuoti ir šeštadienius.',
            ],
            [b('Vėlavimas.'), ' Pretenzija raštu per 21 dieną (30 straipsnis).']
          ),
          p('Praleidus terminą pranešti apie pažeidimą, laikoma, kad krovinys gautas toks, koks aprašytas važtaraštyje, kol neįrodyta kitaip. Praleidus pretenzijos dėl vėlavimo terminą, kompensacijos dėl vėlavimo reikalauti nebegalima. Ieškinio senatis paprastai yra vieni metai (32 straipsnis).'),
        ],
      },
      {
        id: 'cmr-ir-pvm',
        heading: 'CMR ir 0 proc. PVM tarifas',
        blocks: [
          p(
            'Kai prekės parduodamos į kitą ES šalį, VMI ',
            link('PVM įstatymo komentare', VMI_COMMENT),
            ' važtaraštį vadina pagrindiniu dokumentu, pagrindžiančiu išgabenimą, jei jame yra žymos su parašais, iš kurių matyti, kad prekės išvežtos į kitą valstybę narę. Vieno privalomo dokumentų rinkinio nėra: svarbu, kad turimi dokumentai kartu aiškiai tai įrodytų.'
          ),
          p('Egzemplioriuje, kurį pasiliekate pakraunant, gavėjo parašo dar nėra. Paprašykite, kad vežėjas atsiųstų CMR kopiją su užpildytu 24 langeliu.'),
          p('Vien išgabenimo įrodymų nepakanka. Dar reikia įrodyti, kad pirkėjas yra kitoje valstybėje narėje registruotas PVM mokėtojas ir kad jam perėjo teisė disponuoti prekėmis.'),
          p(
            'ES taisyklėse yra ir ',
            link('prezumpcija', EU_1912),
            ', pagal kurią laikoma, kad prekės išgabentos: kai jas išgabena pardavėjas, reikia bent dviejų vienas kitam neprieštaraujančių reglamente nurodytų dokumentų, kuriuos išdavė du skirtingi asmenys, nepriklausomi vienas nuo kito, nuo pardavėjo ir nuo pirkėjo. Tarp tokių dokumentų reglamente nurodyti pasirašytas CMR, vežėjo sąskaita ir banko dokumentas, kad už vežimą sumokėta. Dviejų dokumentų, kuriuos išdavė ta pati įmonė, prezumpcijai nepakanka. Kas laikomas CMR išdavusiu asmeniu, kai jį pildo pardavėjas, o pasirašo ir vežėjas, VMI komentare nepaaiškinta. Kai vežimu rūpinasi pirkėjas, reikia ir jo raštiško patvirtinimo.'
          ),
          p(
            'Prezumpciją mokesčių administratorius gali nuginčyti. O jei jos sąlygų neatitinkate, 0 proc. tarifą dar galite pagrįsti ',
            link('kitais įrodymais', PVM_LAW),
            ' (PVM įstatymo 56 straipsnis). Ar jūsų dokumentų pakanka, paklauskite buhalterio ar mokesčių konsultanto.'
          ),
        ],
      },
      {
        id: 'cmr-ar-vaztarastis-i-vaz',
        heading: 'CMR, vietinis važtaraštis ir i.VAZ',
        blocks: [
          ul(
            [
              b('CMR'),
              ' reikalingas, kai krovinys vežamas už atlygį, o pakrovimo ir pristatymo vietos yra skirtingose šalyse (konvencijos 1 straipsnis).',
            ],
            [
              b('Vietinis krovinio važtaraštis'),
              ' naudojamas vežant Lietuvoje, jo formą rasite ',
              link('atskirame gide', '/lt/krovinio-vaztarastis'),
              '. Pagal ',
              link('Kelių transporto kodekso', KTK),
              ' 29 straipsnį jame dar turi būti transporto priemonės markė ir valstybinis numeris, pakrovimo laikas ir važtaraščio numeris.',
            ],
            [
              b('i.VAZ.'),
              ' Vietinio važtaraščio duomenys į i.VAZ paprastai teikiami, kai krovinys pakraunamas ir vežamas tik Lietuvoje, o siuntėjas ir gavėjas vykdo ekonominę veiklą. Pateikti reikia ne vėliau kaip iki važtaraštyje nurodyto išgabenimo laiko. Jei prekės iš užsienio atvyko su CMR, o Lietuvos sandėlyje perkraunamos ir toliau vežamos su nauju važtaraščiu, jo duomenis ',
              link('privaloma pateikti į i.VAZ', IVAZ),
              '. Jei jos toliau vežamos su tuo pačiu CMR, teikti nereikia. Kitos išimtys surašytos ',
              link('i.VAZ taisyklių', IVAZ_RULES),
              ' 11 punkte.',
            ]
          ),
        ],
      },
      {
        id: 'elektroninis-cmr',
        heading: 'Elektroninis CMR (e-CMR)',
        blocks: [
          p(
            'Lietuvoje ',
            link('e-CMR protokolas', ECMR),
            ' galioja nuo 2011 m. birželio 5 d. Jo reikalavimus atitinkantis elektroninis važtaraštis prilygsta popieriniam. Važtaraščio tikrumas patvirtinamas patikimu elektroniniu parašu arba kitu būdu, kurį leidžia šalies įstatymai, o vežimo dalyviai susitaria, kaip juo naudojasi. Pasitikrinkite, ar prie protokolo prisijungė ir kita valstybė, į kurią ar iš kurios vežate. Popierinio CMR nuotrauka telefone nėra e-CMR.'
          ),
          p(
            'Nuo 2027 m. liepos 9 d. ES valstybių institucijos ',
            link('turės priimti elektroninius krovinių duomenis', EFTI),
            ', pateiktus per sertifikuotas eFTI platformas. Tai institucijų pareiga.'
          ),
        ],
      },
    ],
    faq: [
      {
        question: 'Ar CMR važtaraštyje būtinas gavėjo antspaudas?',
        answer: [
          'CMR konvencija antspaudo nereikalauja, nebent dėl jo susitarė vežimo sutarties šalys. Taip yra nurodęs ir ',
          link('Lietuvos Aukščiausiasis Teismas', LAT),
          '. Tačiau VMI komentare antspaudai vis dar minimi, todėl, jei gavėjas antspaudą turi, paprašykite ir jo. Parašo, vardo, pavardės ir datos prašykite visada.',
        ],
      },
      {
        question: 'Kiek CMR egzempliorių reikia?',
        answer:
          'Konvencija reikalauja trijų: vienas lieka siuntėjui, antras keliauja su kroviniu, trečias lieka vežėjui. Parduodami ir 4, 5 ar 6 lapų rinkiniai.',
      },
      {
        question: 'Ar CMR galioja, jei jame yra klaida?',
        answer:
          'Vežimo sutartis galioja ir tada, kai važtaraščio nėra arba jis užpildytas neteisingai (konvencijos 4 straipsnis). Tačiau dėl klaidos gali kilti ginčas su vežėju ar mokesčių administratoriumi. Kaip taisyti popierinį važtaraštį, konvencija nenurodo, ji tik reikalauja trijų siuntėjo ir vežėjo pasirašytų egzempliorių (5 straipsnis). Todėl patariame klaidą taisyti kartu su vežėju, kol visi egzemplioriai dar vietoje: seną įrašą perbraukti taip, kad liktų įskaitomas, naują įrašyti visuose egzemplioriuose, o šalia abiem pasirašyti ir nurodyti datą. Jei krovinys jau išvežtas ar pristatytas, savo egzemplioriaus patariame netaisyti, o surašyti atskirą abiejų pasirašytą paaiškinimą.',
      },
    ],
    sources: [
      { title: 'Tarptautinio krovinių vežimo keliais sutarties konvencija (CMR), Teisės aktų registras', url: CMR_LT },
      { title: 'CMR konvencijos tekstas anglų kalba, legislation.gov.uk', url: CMR_EN },
      { title: 'Lietuvos Aukščiausiasis Teismas, 2018 m. balandžio 20 d. nutartis Nr. e3K-3-166-421/2018', url: LAT },
      { title: 'Mokestinių ginčų komisija, 2025 m. rugsėjo 12 d. sprendimas Nr. S-156 (7-2025/98)', url: MGK },
      { title: 'PVM įstatymo komentaras, 56 straipsnis, VMI, 2026 m. lapkričio 25 d. redakcija', url: VMI_COMMENT },
      { title: 'Kelių transporto kodeksas, Teisės aktų registras', url: KTK },
      { title: 'Dažni klausimai apie CMR, IRU (anglų kalba)', url: IRU_FAQ },
    ],
    cta: {
      id: 'cmr-ir-saskaitos',
      heading: 'Sąskaitas, pakavimo lapus ir CMR lyginate ranka?',
      text: `Per 30 minučių pokalbį parodysime, kaip DI sutikrina tokius dokumentus, o kiekvieną pažymėtą eilutę patvirtina arba atmeta žmogus. ${FREE_RULE}`,
    },
  },

  waybillLt: {
    crumb: 'Krovinio važtaraštis',
    h1: 'Krovinio važtaraštis: forma, užpildytas pavyzdys ir i.VAZ',
    intro: [
      [
        'Čia rasite užpildytą krovinio važtaraščio pavyzdį, tuščią formą ir sužinosite, kas važtaraštyje privaloma, kiek egzempliorių reikia ir kada duomenis teikti į i.VAZ. ',
        link('Atsisiųskite formą ir pavyzdį PDF', '/data/krovinio-vaztarastis.pdf'),
        ' arba ',
        link('„Excel“ formatu', '/data/krovinio-vaztarastis.xlsx'),
        '.',
      ],
      [
        'Šis važtaraštis naudojamas krovinius vežant Lietuvoje. Kai krovinys keliais už atlygį vežamas iš Lietuvos į kitą šalį arba iš kitos šalies į Lietuvą, paprastai naudojamas ',
        link('CMR važtaraštis', '/lt/cmr-vaztarastis'),
        '. Informaciją 2026 m. gruodžio 24 d. patikrinome teisės aktuose ir institucijų puslapiuose. Čia minimi Kelių transporto kodekso straipsniai 2027 m. redakcijoje liko tokie patys. Tai bendra informacija, o ne teisinė konsultacija.',
      ],
    ],
    sections: [
      {
        id: 'uzpildytas-vaztarascio-pavyzdys',
        heading: 'Užpildytas pavyzdys',
        blocks: [
          p('Vilniaus įmonė siunčia 3 paletes prekių klientui Kaune, krovinį veža samdytas vežėjas. Įmonės, asmenys, transporto priemonės, adresai ir numeriai išgalvoti. Parašų pavyzdyje nėra: siuntėjas, vežėjas ir gavėjas ant išspausdinto važtaraščio pasirašo ranka.'),
          {
            type: 'table',
            caption: 'Užpildytas krovinio važtaraščio pavyzdys (be parašų)',
            head: ['Laukas', 'Įrašas'],
            rows: [
              ['Važtaraščio serija ir numeris', 'VZ Nr. 0015'],
              ['Surašymo vieta ir data', 'Vilnius, 2027-01-14'],
              ['Siuntėjas (pavadinimas, adresas, įmonės kodas)', 'UAB „Pavyzdžio lentynos“, Pavyzdžio g. 1, Vilnius; įmonės kodas 000000001'],
              ['Gavėjas (pavadinimas, adresas, įmonės kodas)', 'UAB „Pavyzdžio prekyba“, Pavyzdžio g. 3, Kaunas; įmonės kodas 000000002'],
              ['Vežėjas (pavadinimas, adresas, įmonės kodas)', 'UAB „Pavyzdžio vežimai“, Pavyzdžio g. 2, Kaunas; įmonės kodas 000000003'],
              ['Transporto priemonės markė ir valstybinis numeris', 'Vilkikas „Pavyzdys“, PVZ 0000; puspriekabė „Pavyzdys“, PVP 0000'],
              ['Pakrovimo vieta ir laikas', 'Pavyzdžio g. 1, Vilnius; 2027-01-14, 8.30 val.'],
              ['Iškrovimo vieta', 'Pavyzdžio g. 3, Kaunas'],
              ['Krovinio pavadinimas, kiekis ir svoris bruto', 'Metalinės sandėlio lentynos, 48 vnt., 2 paletės, 674 kg; plastikinės dėžės, 120 vnt., 1 paletė, 195 kg'],
              ['Iš viso', '3 paletės, svoris bruto 869 kg'],
              ['Mokestis už vežimą ir suteiktas paslaugas', '90,00 EUR, moka siuntėjas'],
              ['Pavojingas krovinys: klasė ir numeris', 'Nepavojingas'],
              ['Pridedami dokumentai', 'PVM sąskaita faktūra PAV Nr. 0131, 2027-01-14'],
              ['Vežėjo pastabos priimant krovinį', 'Pastabų nėra'],
              ['Siuntėjas perdavė (vardas, pavardė, parašas)', 'Jonas Pavyzdys, sandėlininkas (pasirašo ranka)'],
              ['Vežėjas priėmė (vardas, pavardė, parašas)', 'Petras Pavyzdys, vairuotojas (pasirašo ranka)'],
              ['Gavėjas gavo (data, laikas, vardas, pavardė, parašas)', '2027-01-14, 10.40 val. Gautos 3 paletės. Rūta Pavyzdienė, sandėlininkė (pasirašo ranka)'],
            ],
          },
          p('Vienos formos, kurią privaloma naudoti, Kelių transporto kodekso 29 straipsnyje nėra: svarbu, kad būtų visi privalomi duomenys.'),
        ],
      },
      {
        id: 'kas-vaztarastyje-privaloma',
        heading: 'Kas važtaraštyje privaloma',
        blocks: [
          p('Pagal ', link('Kelių transporto kodekso', KTK), ' 29 straipsnį siuntėjas nurodo:'),
          ul(
            ['važtaraščio numerį (arba seriją ir numerį), surašymo vietą ir datą;'],
            ['siuntėjo ir gavėjo pavadinimus (fizinių asmenų vardus ir pavardes), vežėjo pavadinimą ir visų trijų adresus;'],
            ['transporto priemonės markę ir valstybinį numerį;'],
            ['krovinio pavadinimą, svorį ar kiekį;'],
            ['pakrovimo vietą ir laiką, iškrovimo vietą;'],
            ['mokestį už vežimą ir suteiktas paslaugas;'],
            ['pavojingo krovinio klasę ir numerį, jei toks vežamas.']
          ),
          p(
            'Atskiro važtaraščio gali ir nereikėti: Lietuvos transporto saugos administracija nurodo, kad ',
            link('PVM sąskaita faktūra laikoma važtaraščiu', LTSA),
            ', jei joje yra visi šie duomenys. Pasitikrinkite, ar joje nurodytas vežėjas, transporto priemonė ir pakrovimo laikas: įprastoje sąskaitoje jų gali nebūti.'
          ),
        ],
      },
      {
        id: 'egzemplioriai-ir-parasai',
        heading: 'Egzemplioriai ir parašai',
        blocks: [
          ul(
            [b('Popierinis.'), ' Surašomi trys egzemplioriai: siuntėjui, gavėjui ir vežėjui. Antrasis ir trečiasis keliauja su kroviniu ir pateikiami valstybinę kelių transporto priežiūrą vykdančio pareigūno prašymu (30 straipsnis).'],
            [b('Elektroninis.'), ' Surašomas vienas egzempliorius (30 straipsnis). Reikia išankstinio vežėjo ir gavėjo sutikimo (29 straipsnis).'],
            [b('Siuntėjas'), ' pasirašytą važtaraštį vežėjui įteikia kartu su kroviniu ir atsako už krovinio duomenų teisingumą.'],
            [b('Vežėjas'), ' važtaraštyje pažymi pakuotės trūkumus arba tai, kad duomenų patikrinti negalėjo (31 straipsnis).'],
            [b('Gavėjas'), ' patikrina svorį ar kiekį, pakuotę ir būklę. Krovinio trūkumą ar sužalojimą įrašo važtaraštyje arba atskirame akte (35 straipsnis).']
          ),
        ],
      },
      {
        id: 'kada-teikti-i-vaz',
        heading: 'Kada duomenis teikti į i.VAZ',
        blocks: [
          p('Pagal ', link('VMI taisykles', IVAZ_RULES), ' duomenis teikti privaloma, jei pagal teisės aktus reikia išrašyti važtaraštį ir tenkinamos visos trys sąlygos:'),
          ul(
            ['krovinys pakraunamas ir kelių transporto priemonėmis vežamas tik Lietuvoje;'],
            ['siuntėjas ir gavėjas vykdo ekonominę veiklą;'],
            ['yra komerciniai vežimo santykiai.']
          ),
          p('Duomenis teikia važtaraščio rengėjas: ne anksčiau kaip prieš 7 dienas ir ne vėliau kaip iki važtaraštyje nurodytos išgabenimo datos ir laiko. Jei gavėjas pasikeičia kelyje, duomenis reikia patikslinti per 5 darbo dienas po pristatymo.'),
          p('Net jei visos trys sąlygos tenkinamos, duomenų teikti neprivaloma, pavyzdžiui, kai:'),
          ul(
            ['siuntėjas ir gavėjas yra tas pats asmuo;'],
            ['siuntėjas nėra PVM mokėtojas;'],
            ['siuntėjas yra PVM mokėtojas, bet jo atlygis be PVM už Lietuvoje patiektas prekes ir suteiktas paslaugas per paskutinius 12 mėnesių iš viso neviršijo 45 000 EUR;'],
            ['vežamos Lietuvos Respublikos muitinės prižiūrimos prekės.']
          ),
          p('Kitos išimtys, pavyzdžiui, dėl akcizais apmokestinamų prekių, žemės ūkio produktų ir atliekų, surašytos taisyklių 11 punkte.'),
        ],
      },
      {
        id: 'vaztarastis-ir-saskaita',
        heading: 'Kai važtaraštis ir sąskaita nesutampa',
        blocks: [
          p('Jei prekes priima sandėlis, o sąskaitą vėliau gauna buhalterija, skirtumas gali paaiškėti tik tada, kai prekės jau išdėliotos. Patikrinkite iš karto:'),
          ul(
            ['ar tie patys prekių kodai ir mato vienetai;'],
            ['ar gautas kiekis toks, koks parašytas važtaraštyje ir sąskaitoje;'],
            ['ar važtaraštyje įrašytas trūkumas atsispindi sąskaitoje arba kreditinėje sąskaitoje.']
          ),
          p(
            'Eilutes palyginti galite ',
            link('nemokamu sąrašų palyginimo įrankiu', '/lt/sarasu-palyginimas'),
            '. Kai dokumentų daug, juos gali ',
            link('sutikrinti DI, o patvirtinti žmogus', '/lt/dokumentu-sutikrinimas'),
            '.'
          ),
        ],
      },
    ],
    faq: [
      {
        question: 'Ar reikia važtaraščio, kai savo prekes vežu savo transportu?',
        answer: [
          'Kelių transporto kodekso 38 straipsnyje rašoma, kad reikia važtaraščio, įrodančio, jog vežate savo krovinį. Lietuvos transporto saugos administracija savo puslapyje nurodo, kad tinka ir ',
          link('kitas tai įrodantis dokumentas', LTSA),
          ', pavyzdžiui, pardavėjo sąskaita. Saugiau turėti važtaraštį.',
        ],
      },
      {
        question: 'Ar važtaraštis gali būti elektroninis?',
        answer: 'Taip, jei vežėjas ir gavėjas iš anksto sutinka ir užtikrinama, kad dokumentas tikras ir įskaitomas, o jo duomenys nepakeisti, išskyrus ištaisytas technines klaidas. Vienas iš kodekse nurodytų būdų tai užtikrinti yra VMI i.VAZ paslauga.',
      },
      {
        question: 'Kuo krovinio važtaraštis skiriasi nuo CMR?',
        answer:
          'Krovinio važtaraštis naudojamas vežant Lietuvoje, o CMR paprastai naudojamas, kai krovinys keliais už atlygį vežamas iš vienos šalies į kitą ir bent viena iš jų yra CMR konvencijos šalis. Lietuviškame važtaraštyje privalomi transporto priemonės markė ir numeris, pakrovimo laikas ir važtaraščio numeris, kurių CMR konvencijos sąraše nėra.',
      },
    ],
    sources: [
      { title: 'Kelių transporto kodeksas (29, 30, 31, 35 ir 38 straipsniai), Teisės aktų registras', url: KTK },
      { title: 'Važtaraščių duomenų teikimo taisyklės (VMI įsakymas Nr. VA-36), Teisės aktų registras', url: IVAZ_RULES },
      { title: 'Dažni klausimai, Lietuvos transporto saugos administracija', url: LTSA },
      { title: 'i.VAZ, VMI', url: IVAZ },
    ],
    cta: {
      id: 'vaztarasciai-ir-saskaitos',
      heading: 'Važtaraščius ir sąskaitas lyginate ranka?',
      text: `Per 30 minučių pokalbį parodysime, kaip DI sutikrina tokius dokumentus, o kiekvieną pažymėtą eilutę patvirtina arba atmeta žmogus. ${FREE_RULE}`,
    },
  },

  packingListLt: {
    crumb: 'Pakavimo lapas',
    h1: 'Pakavimo lapas (packing list): užpildytas pavyzdys ir forma',
    intro: [
      [
        'Čia rasite užpildytą pakavimo lapo (angl. packing list) pavyzdį lietuvių ir anglų kalbomis, tuščią formą ir sužinosite, kurie skaičiai turi sutapti su sąskaita faktūra ir CMR važtaraščiu. ',
        link('Atsisiųskite užpildytą pavyzdį', '/data/pakavimo-lapas-pavyzdys.xlsx'),
        ' arba ',
        link('tuščią formą „Excel“ formatu', '/data/pakavimo-lapas-forma.xlsx'),
        '.',
      ],
      [
        'Informaciją 2026 m. gruodžio 26 d. rinkome iš Europos Komisijos prekybos portalo „Access2Markets“, Sąjungos muitinės kodekso ir CMR konvencijos, nuorodos yra tekste. Tai bendra informacija, o ne teisinė ar muitinės konsultacija.',
      ],
    ],
    sections: [
      {
        id: 'kas-yra-pakavimo-lapas',
        heading: 'Kas yra pakavimo lapas ir kada jo prašo',
        blocks: [
          p(
            'Pakavimo lapas yra prekybos dokumentas, kuris keliauja kartu su ',
            link('sąskaita faktūra', '/lt/pvm-saskaita-faktura-pavyzdys'),
            ' ir transporto dokumentais. Jame surašyta, kaip siunta supakuota: kiek yra vietų, kas sudėta kiekvienoje, kiek jos sveria ir kokie jų matmenys. Taip jį aprašo ',
            link('Europos Komisijos prekybos portalas', A2M_DOCS),
            '. To paties portalo žodynėlio mašininiame vertime į lietuvių kalbą jis vadinamas ',
            link('pakuočių sąrašu', A2M_TERM),
            ', o Lietuvos įmonės vartoja ir pavadinimą „pakavimo lapas“.'
          ),
          ul(
            [
              b('Muitinė.'),
              ' Portale rašoma, kad atliekant muitinės formalumus pakavimo lapo gali prireikti kaip atvežto krovinio aprašo. Pagal ',
              link('Sąjungos muitinės kodekso', UCC),
              ' 163 straipsnį deklarantas, pateikdamas standartinę muitinės deklaraciją, turi turėti ir laikyti muitinės žinioje deklaraciją papildančius dokumentus, būtinus pasirinktai muitinės procedūrai. Muitinei jie pateikiami, kai to reikalaujama pagal Sąjungos teisės aktus arba kai jų reikia muitiniam tikrinimui atlikti. Kodekse pakavimo lapas atskirai neminimas. Ar jūsų siuntai jo reikės, paklauskite muitinės tarpininko.',
            ],
            [
              b('Vežėjas ir ekspeditorius.'),
              ' CMR važtaraštyje turi būti nurodytas įpakavimo būdas, vietų skaičius, jų ženklai ir numeriai, bruto masė arba kitaip išreikštas krovinio kiekis (',
              link('CMR konvencijos', CMR_LT),
              ' 6 straipsnis). Šiuos duomenis galima imti iš pakavimo lapo. Dokumentus, kurių reikia muitinės ir kitiems formalumams, siuntėjas turi pridėti prie važtaraščio arba, kaip rašoma konvencijos tekste anglų kalba, perduoti vežėjui (11 straipsnis).',
            ],
            [b('Pirkėjas ir jo sandėlis.'), ' Pagal pakavimo lapą sandėlis suskaičiuoja vietas ir randa, kurioje paletėje ar dėžėje yra kuri prekė.'],
            [b('Bankas.'), ' Jei atsiskaitoma akredityvu ir tarp akredityve nurodytų dokumentų yra pakavimo lapas, jį reikės pateikti bankui kartu su kitais dokumentais.']
          ),
          p(
            'Vienos privalomos formos nėra: eksportuotojas pakavimo lapą parengia pagal įprastą prekybos praktiką. Teisės akto, pagal kurį pakavimo lapas būtų privalomas kiekvienai siuntai, neradome. Jo gali reikalauti sutartis su pirkėju, akredityvas, vežėjas arba muitinė.'
          ),
        ],
      },
      {
        id: 'pakavimo-lapo-pavyzdys',
        heading: 'Užpildytas pakavimo lapo pavyzdys',
        blocks: [
          p(
            'Vilniaus įmonė siunčia į Rygą 9 paletes prekių. Tai ta pati siunta kaip mūsų ',
            link('CMR važtaraščio pavyzdyje', '/lt/cmr-vaztarastis'),
            ', todėl abu dokumentus galite palyginti. Įmonės, adresai ir numeriai išgalvoti. Tai siunta ES viduje, todėl muitinės formalumų jai nėra; muitinei skirta dalis aktuali, kai prekės vežamos į ES nepriklausančią šalį arba iš jos.'
          ),
          {
            type: 'table',
            caption: 'Užpildytas pakavimo lapas: laukai ir įrašai',
            head: ['Laukas', 'Įrašas'],
            rows: [
              ['Pakavimo lapo numeris ir data', 'Nr. 0127-P, 2027-01-12'],
              ['Sąskaita faktūra', 'PVM sąskaita faktūra PAV Nr. 0127, 2027-01-12'],
              ['Pardavėjas (siuntėjas)', 'UAB „Pavyzdžio lentynos“, Pavyzdžio g. 1, Vilnius, Lietuva'],
              ['Pirkėjas', 'SIA „Parauga noliktava“, Parauga iela 5, Rīga, Latvija'],
              ['Gavėjas ir pristatymo vieta', 'SIA „Parauga noliktava“, Parauga iela 5, Rīga, Latvija'],
              ['Pristatymo sąlygos', 'DAP Parauga iela 5, Rīga (Incoterms® 2020)'],
              ['Vežėjas ir transporto dokumentas', 'UAB „Pavyzdžio vežimai“, kelių transportas, CMR važtaraštis'],
              ['Pakuotė', '9 EUR paletės, apvyniotos plėvele'],
              ['Ženklai ir numeriai', 'Nuo 1/9 iki 9/9'],
              ['Bruto svoris su paletėmis?', 'Taip, 9 paletės po 25 kg'],
              ['Parengė', 'Jonas Pavyzdys, vadybininkas (pasirašo ranka)'],
            ],
          },
          p('Kiekvienai vienodų palečių grupei skirta viena eilutė:'),
          {
            type: 'table',
            caption: 'Prekės pakavimo lapo pavyzdyje: vietos, kiekiai, svoris ir matmenys',
            head: ['Vietos Nr.', 'Prekė', 'Vienoje paletėje, vnt.', 'Iš viso, vnt.', 'Neto, kg', 'Bruto, kg', 'Vienos paletės matmenys, cm', 'Tūris, m³'],
            rows: [
              ['1-4 (4 paletės)', 'Metalinės sandėlio lentynos', '24', '96', '1 200', '1 348', '120 × 80 × 150', '5,76'],
              ['5-7 (3 paletės)', 'Plastikinės dėžės', '120', '360', '504', '585', '120 × 80 × 175', '5,04'],
              ['8-9 (2 paletės)', 'Gofruotojo kartono dėžės', '500', '1 000', '320', '374', '120 × 80 × 125', '2,40'],
              ['Iš viso: 9 paletės', '', '', '', '2 024', '2 307', '', '13,20'],
            ],
          },
          p(
            'Viena lentynų paletė sveria 300 kg neto ir 337 kg bruto, plastikinių dėžių paletė 168 kg ir 195 kg, kartono dėžių paletė 160 kg ir 187 kg. Pasitikrinkime bruto svorį: 4 × 337 + 3 × 195 + 2 × 187 = 2 307 kg. Neto: 4 × 300 + 3 × 168 + 2 × 160 = 2 024 kg.'
          ),
          p('Tuščioje „Excel“ formoje šias sumas skaičiuoja formulės, o užpildytame pavyzdyje yra jau apskaičiuoti skaičiai, be formulių.'),
        ],
      },
      {
        id: 'pakavimo-lapo-laukai',
        heading: 'Ką rašyti kiekviename lauke',
        blocks: [
          p(
            'Europos Komisijos portalas išvardija, kas pakavimo lape paprastai nurodoma: eksportuotojas, importuotojas ir vežėjas, išdavimo data, sąskaitos numeris (portale: „number of the freight invoice“), pakuotės rūšis, vietų skaičius, kiekvienos vietos turinys, ženklai ir numeriai, neto ir bruto svoris, matmenys. Mūsų formoje yra šie laukai (sąskaitos laukas skirtas prekių sąskaitai faktūrai) ir keli papildomi.'
          ),
          ul(
            [b('Numeris ir data.'), ' Pakavimo lapui suteikite numerį, susietą su sąskaitos numeriu. Pavyzdyje sąskaita yra PAV Nr. 0127, pakavimo lapas Nr. 0127-P.'],
            [b('Sąskaita faktūra.'), ' Įrašykite sąskaitos, prie kurios pridedamas pakavimo lapas, numerį ir datą. Pagal juos dokumentus lengviau susieti.'],
            [b('Pardavėjas, pirkėjas, gavėjas.'), ' Pavadinimai ir adresai tokie pat kaip sąskaitoje ir CMR. Jei prekes priima ne pirkėjas, o jo sandėlis ar kita įmonė, nurodykite abu.'],
            [b('Pristatymo sąlygos.'), ' Portalo sąraše jų nėra, bet įrašyti verta. Sąlyga turi būti ta pati kaip sąskaitoje.'],
            [b('Vietos numeris.'), ' Sunumeruokite kiekvieną vietą: paletę, dėžę ar ryšulį. Pavyzdyje paletės sunumeruotos nuo 1/9 iki 9/9.'],
            [b('Pakuotės rūšis.'), ' Paletė, dėžė, statinė, maišas. Jei dėžės sukrautos ant palečių, parašykite ir palečių, ir dėžių skaičių.'],
            [b('Ženklai ir numeriai.'), ' Tai, kas užrašyta ant pačios pakuotės. Dokumente jie turi būti tokie pat kaip ant pakuotės ir kaip CMR važtaraštyje.'],
            [b('Prekės aprašymas ir kiekis.'), ' Rašykite tais pačiais žodžiais ir tuo pačiu mato vienetu kaip sąskaitoje. Jei sąskaitoje vienetai, o pakavimo lape dėžės, parašykite, kiek vienetų yra dėžėje.'],
            [b('Neto svoris.'), ' Pačių prekių svoris be pakuotės.'],
            [b('Bruto svoris.'), ' Prekių svoris kartu su pakuote. Parašykite, ar į jį įskaičiuotos paletės: pavyzdyje 9 paletės sveria 225 kg, todėl be jų bruto būtų 2 082 kg.'],
            [b('Matmenys ir tūris.'), ' Ilgis, plotis ir aukštis centimetrais, tūris kubiniais metrais. Pagal juos vežėjas planuoja vietą transporto priemonėje.'],
            [b('Parašas.'), ' Portale rašoma, kad pakavimo lapo paprastai pasirašyti nereikia, bet praktikoje originalas ir kopija dažnai pasirašomi. Paprastai pateikiamas originalas ir bent viena kopija.'],
            [b('Kainos.'), ' Portalo sąraše kainų ir sumų nėra, joms skirta sąskaita. Mūsų formoje jų taip pat nėra.']
          ),
        ],
      },
      {
        id: 'pakavimo-lapas-saskaita-cmr',
        heading: 'Kuo pakavimo lapas skiriasi nuo sąskaitos ir CMR',
        blocks: [
          ul(
            [b('Sąskaita faktūra'), ' parodo, kas parduota ir už kiek.'],
            [b('Pakavimo lapas'), ' parodo, kaip tai supakuota: vietos, svoris, matmenys.'],
            [b('CMR važtaraštis'), ' parodo, kas, iš kur ir kur veža krovinį. Jį pasirašo siuntėjas ir vežėjas.']
          ),
          p('Ta pati siunta trijuose dokumentuose. Šie duomenys turi sutapti:'),
          {
            type: 'table',
            caption: 'Kas turi sutapti sąskaitoje, pakavimo lape ir CMR važtaraštyje',
            head: ['Kas lyginama', 'Sąskaita', 'Pakavimo lapas', 'CMR'],
            rows: [
              ['Lentynos, vnt.', '96', '96', '96'],
              ['Plastikinės dėžės, vnt.', '360', '360', '360'],
              ['Kartono dėžės, vnt.', '1 000', '1 000', '1 000'],
              ['Vietų (palečių) skaičius', 'Nenurodyta', '9', '9'],
              ['Ženklai ir numeriai', 'Nenurodyta', 'Nuo 1/9 iki 9/9', 'Nuo 1/9 iki 9/9'],
              ['Neto, kg', 'Nenurodyta', '2 024', 'Nenurodyta'],
              ['Bruto, kg', 'Nenurodyta', '2 307', '2 307'],
              ['Tūris, m³', 'Nenurodyta', '13,20', '13,20'],
              ['Sąskaitos numeris', 'PAV Nr. 0127', 'PAV Nr. 0127', 'PAV Nr. 0127 (5 langelis)'],
              ['Pristatymo vieta', 'Ryga', 'Ryga', 'Ryga'],
            ],
          },
          p(
            'Dar turi sutapti pardavėjo ir pirkėjo pavadinimai, adresai ir pristatymo sąlygos. ',
            link('CMR gide', '/lt/cmr-vaztarastis'),
            ' ta pati siunta parodyta su klaida: pakavimo lape įrašyta 2 082 kg bruto, nes nepridėtas palečių svoris, o CMR važtaraštyje 2 307 kg. Skirtumas yra 225 kg, arba 9 paletės po 25 kg.'
          ),
        ],
      },
      {
        id: 'pakavimo-lapo-klaidos',
        heading: 'Pakavimo lapo klaidos, dėl kurių dokumentai nesutampa',
        blocks: [
          ul(
            [b('Bruto svoris su paletėmis ir be jų.'), ' Viename dokumente palečių svoris pridėtas, kitame ne. Prekių nei trūksta, nei per daug, bet skaičiai skiriasi.'],
            [b('Vietos skaičiuojamos skirtingai.'), ' Pakavimo lape 40 dėžių, CMR važtaraštyje 2 paletės. Rašykite abu skaičius: 2 paletės, jose 40 dėžių.'],
            [b('Suma nesutampa su eilutėmis.'), ' Viena eilutė pataisyta ranka, o eilutė „Iš viso“ liko nepakeista.'],
            [b('Neto didesnis už bruto.'), ' Patikrinkite, ar skaičiai nesukeisti vietomis.'],
            [b('Kitas mato vienetas.'), ' Sąskaitoje 1 000 vienetų, pakavimo lape 2 paletės, o kiek vienetų paletėje, neparašyta.'],
            [b('Kitas prekės pavadinimas.'), ' Sąskaitoje pavadinimas lietuviškas, pakavimo lape sutrumpintas arba išverstas kitaip, todėl eilučių nepavyksta susieti.'],
            [b('Senas sąskaitos numeris ar data.'), ' Failas nukopijuotas nuo ankstesnės siuntos, o antraštė nepakeista.'],
            [b('Ženklai nesutampa.'), ' Ant palečių užrašyta viena, dokumente kita, arba paletės nesunumeruotos.'],
            [b('Pakrauta ne tiek, kiek planuota.'), ' Viena paletė netilpo ir liko sandėlyje, o pakavimo lapas ir sąskaita nepataisyti.']
          ),
          p(
            'Priimdamas krovinį, vežėjas turi patikrinti, ar važtaraštyje teisingai nurodytas vietų skaičius, ženklai ir numeriai, o jei patikrinti negali, įrašo tai važtaraštyje (CMR konvencijos 8 straipsnis). Todėl vietų skaičiaus neatitikimas gali paaiškėti jau pakraunant. Svorio skirtumą tarp dokumentų gali tekti aiškinti ir ginče su muitine: vieną muitinio tranzito bylą aprašėme ',
            link('CMR gide', '/lt/cmr-vaztarastis'),
            '. Jei muitinės ar kitiems formalumams reikalingų dokumentų trūksta arba jie netikslūs, už nuostolius, kurie dėl to atsirado, vežėjui atsako siuntėjas, išskyrus atvejus, kai kaltas pats vežėjas (11 straipsnis).'
          ),
        ],
      },
      {
        id: 'packing-list-lietuviskai',
        heading: 'Laukų pavadinimai lietuviškai ir angliškai',
        blocks: [
          {
            type: 'table',
            caption: 'Pakavimo lapo laukų pavadinimai lietuvių ir anglų kalbomis',
            head: ['Lietuviškai', 'Angliškai'],
            rows: [
              ['Pakavimo lapas', 'Packing list'],
              ['Numeris ir data', 'No. and date'],
              ['Sąskaita faktūra', 'Commercial invoice'],
              ['Pardavėjas (siuntėjas)', 'Seller (shipper)'],
              ['Pirkėjas', 'Buyer'],
              ['Gavėjas', 'Consignee'],
              ['Pristatymo vieta', 'Place of delivery'],
              ['Pristatymo sąlygos', 'Delivery terms'],
              ['Vežėjas', 'Carrier'],
              ['Vietos numeris', 'Package No.'],
              ['Vietų skaičius', 'Number of packages'],
              ['Pakuotės rūšis', 'Type of packaging'],
              ['Ženklai ir numeriai', 'Marks and numbers'],
              ['Prekės aprašymas', 'Description of goods'],
              ['Kiekis vienoje vietoje', 'Quantity per package'],
              ['Neto svoris', 'Net weight'],
              ['Bruto svoris', 'Gross weight'],
              ['Ilgis, plotis, aukštis', 'Length, width, height'],
              ['Tūris', 'Volume'],
              ['Iš viso', 'Total'],
              ['Paletė, dėžė, statinė, maišas', 'Pallet, box, drum, bag'],
            ],
          },
          p(
            'Pavadinimai „type of packaging“, „number of packages“, „marks and numbers“, „net weight“ ir „gross weight“ yra tokie pat kaip Europos Komisijos portale. Ten pat rašoma, kad pakavimo lapą galima parengti bet kuria kalba, bet patariama turėti vertimą į anglų kalbą. Todėl mūsų formoje kiekvienas laukas užrašytas abiem kalbomis.'
          ),
        ],
      },
      {
        id: 'pakavimo-lapas-excel',
        heading: 'Kaip nesuklysti pildant „Excel“ formą',
        blocks: [
          ul(
            [b('Sumas tegul skaičiuoja formulės.'), ' Mūsų formoje eilutė „Iš viso“ pati sudeda vietas, neto svorį, bruto svorį ir tūrį.'],
            [b('Vienos vietos svorį ir vietų skaičių rašykite atskirai.'), ' Eilutės svorį apskaičiuoja formulė, todėl pakeitus palečių skaičių pasikeičia ir suma.'],
            [b('Langelyje tik skaičius.'), ' Jei šalia skaičiaus įrašysite „kg“, formulė jo nebesudės.'],
            [b('Pavadinimus ir kiekius kopijuokite iš sąskaitos.'), ' Rašant iš naujo atsiranda kitoks pavadinimas ar kitas skaičius.'],
            [b('Kiekvienai siuntai pradėkite nuo tuščios formos.'), ' Kopijuojant ankstesnės siuntos failą lieka senas numeris, data ar gavėjas.'],
            [b('Prieš išsiųsdami palyginkite su CMR.'), ' Trys dalykai: vietų skaičius, bruto svoris, ženklai.'],
            [b('Siųskite PDF.'), ' „Excel“ failą pasilikite sau, o pirkėjui ir vežėjui siųskite PDF, kad skaičių niekas netyčia nepakeistų.'],
            [b('Jei pakrauta ne tiek, kiek planuota, taisykite visus dokumentus.'), ' Pakavimo lapą, sąskaitą ir CMR, o ne tik vieną iš jų.']
          ),
          p(
            'Dviejų dokumentų eilutes galite palyginti ',
            link('nemokamu sąrašų palyginimo įrankiu', '/lt/sarasu-palyginimas'),
            '.'
          ),
        ],
      },
      {
        id: 'pakavimo-lapas-ir-di',
        heading: 'Kur padeda DI',
        blocks: [
          p(
            'Kai siuntų daug, o dokumentai ateina PDF failais, nuotraukomis ir skirtingomis kalbomis, juos gali perskaityti DI. Tokia sistema, kokias kuriame mes, iš sąskaitos, pakavimo lapo ir CMR paima tuos pačius laukus ir sudeda juos greta. Ji gali patikrinti:'
          ),
          ul(
            ['ar eilučių sumos sutampa su eilute „Iš viso“;'],
            ['ar vietų skaičius, bruto svoris ir ženklai tokie pat pakavimo lape ir CMR;'],
            ['ar prekių kiekiai tokie pat pakavimo lape ir sąskaitoje;'],
            ['ar visuose dokumentuose tas pats sąskaitos numeris, pardavėjas ir pirkėjas;'],
            ['ar neto svoris nėra didesnis už bruto.']
          ),
          p(
            'Ko ji nepadaro: nepasveria krovinio, nemato, kas iš tikrųjų pakrauta, ir nenusprendžia, kuris iš dviejų skirtingų skaičių teisingas. Skaitydamas prastą nuotrauką ar ranka rašytą skaičių, DI gali suklysti. Todėl kiekvieną pažymėtą nesutapimą patvirtina arba atmeta žmogus. Plačiau: ',
            link('dokumentų sutikrinimas su DI', '/lt/dokumentu-sutikrinimas'),
            ' ir ',
            link('CMR važtaraščio pildymas', '/lt/cmr-vaztarastis'),
            '.'
          ),
        ],
      },
    ],
    faq: [
      {
        question: 'Ar pakavimo lapas privalomas?',
        answer: [
          'Teisės akto, pagal kurį jis būtų privalomas kiekvienai siuntai, neradome. ',
          link('Europos Komisijos portale', A2M_DOCS),
          ' rašoma, kad jo gali prireikti atliekant muitinės formalumus. Jo taip pat gali reikalauti sutartis, akredityvas ar vežėjas. Ar jo reikia jūsų siuntai, paklauskite muitinės tarpininko.',
        ],
      },
      {
        question: 'Ar pakavimo lape reikia nurodyti kainas?',
        answer:
          'Europos Komisijos portale išvardyta, kas paprastai nurodoma pakavimo lape. Kainų tame sąraše nėra: ten minimos pakuotės, kiekiai, svoris ir matmenys. Kainos rašomos sąskaitoje faktūroje.',
      },
      {
        question: 'Ar pakavimo lapą reikia pasirašyti?',
        answer:
          'Europos Komisijos portale rašoma, kad paprastai pasirašyti nereikia, bet praktikoje originalas ir kopija dažnai pasirašomi. Jei pirkėjas, bankas ar paskirties šalies muitinė prašo parašo, pasirašykite.',
      },
      {
        question: 'Kokia kalba rašyti pakavimo lapą?',
        answer:
          'Europos Komisijos portale rašoma, kad pakavimo lapą galima parengti bet kuria kalba, bet patariama turėti vertimą į anglų kalbą. Mūsų forma yra dvikalbė: lietuvių ir anglų.',
      },
      {
        question: 'Ar bruto svoris rašomas su paletėmis?',
        answer:
          'Vienos taisyklės visiems dokumentams neradome. Svarbiausia, kad pakavimo lape ir CMR būtų tas pats skaičius ir būtų parašyta, ar palečių svoris įskaičiuotas. Kaip svorį nurodyti muitinės deklaracijoje, paklauskite muitinės tarpininko.',
      },
    ],
    sources: [
      { title: 'Papildomi muitinės formalumų dokumentai, Europos Komisijos portalas „Access2Markets“ (anglų kalba)', url: A2M_DOCS },
      { title: 'Žodynėlio terminas „Pakuočių sąrašas“ (mašininis vertimas), Europos Komisijos portalas „Access2Markets“', url: A2M_TERM },
      { title: 'Sąjungos muitinės kodeksas, Reglamentas (ES) Nr. 952/2013, EUR-Lex', url: UCC },
      { title: 'Tarptautinio krovinių vežimo keliais sutarties konvencija (CMR), Teisės aktų registras', url: CMR_LT },
      { title: 'CMR konvencijos tekstas anglų kalba, legislation.gov.uk', url: CMR_EN },
    ],
    cta: {
      id: 'pakavimo-lapai-ir-cmr',
      heading: 'Pakavimo lapus, sąskaitas ir CMR lyginate ranka?',
      text: `Per 30 minučių pokalbį parodysime, kaip DI sutikrina tokius dokumentus, o kiekvieną pažymėtą eilutę patvirtina arba atmeta žmogus. ${FREE_RULE}`,
    },
  },

  vatInvoiceLt: {
    crumb: 'PVM sąskaita faktūra',
    h1: 'PVM sąskaita faktūra: užpildytas pavyzdys, rekvizitai ir forma',
    intro: [
      [
        'Čia rasite užpildytą PVM sąskaitos faktūros pavyzdį, privalomus rekvizitus pagal PVM įstatymo 80 straipsnį ir tuščią formą lietuvių ir anglų kalbomis. ',
        link('Atsisiųskite užpildytą pavyzdį', '/data/pvm-saskaita-faktura-pavyzdys.xlsx'),
        ' arba ',
        link('tuščią formą „Excel“ formatu', '/data/pvm-saskaita-faktura-forma.xlsx'),
        '.',
      ],
      [
        'Informaciją 2026 m. gruodžio 26 d. rinkome iš PVM įstatymo redakcijos, galiojančios nuo 2027 m. sausio 1 d., VMI komentaro ir Vyriausybės nutarimo Nr. 780, nuorodos yra tekste. Tai bendra informacija, o ne mokesčių ar teisinė konsultacija.',
      ],
    ],
    sections: [
      {
        id: 'kas-yra-pvm-saskaita-faktura',
        heading: 'Kas yra PVM sąskaita faktūra ir kada ją išrašyti',
        blocks: [
          p(
            'PVM sąskaita faktūra yra dokumentas, kuriuo įforminamas prekių tiekimas arba paslaugų teikimas. Pareiga ją išrašyti nustatyta ',
            link('PVM įstatymo', PVM_LAW_2027),
            ' 79 straipsnyje, o privalomi rekvizitai išvardyti 80 straipsnyje. Abu straipsniai nuo 2027 m. sausio 1 d. nesikeičia: palyginome redakciją, galiojančią iki 2026 m. gruodžio 31 d., su redakcija, galiojančia nuo 2027 m. sausio 1 d.'
          ),
          p(
            'Nustatytos formos nėra. ',
            link('VMI komentare', VMI_COMMENT),
            ' rašoma, kad PVM sąskaita faktūra yra laisvos formos dokumentas, kuriame turi būti visi įstatyme nustatyti rekvizitai. Todėl ją galima parengti ir apskaitos programa, ir „Excel“ programa.'
          ),
          ul(
            [
              b('Kada išrašyti.'),
              ' Nedelsiant, kai prekės patiektos ar paslaugos suteiktos (79 straipsnio 2 dalis). VMI komentare tai paaiškinta taip: per trumpiausią terminą, per kurį įmanoma tai padaryti.',
            ],
            [
              b('Ilgalaikės paslaugos ir energija.'),
              ' Už nuomą, telekomunikacijų paslaugas, ilgą laiką tiekiamą elektrą, dujas ar šilumą sąskaitą galima išrašyti už visą mėnesį, ne vėliau kaip iki kito mėnesio 10 dienos.',
            ],
            [
              b('Prekės į kitą ES šalį.'),
              ' Kai prekės tiekiamos į kitą valstybę narę taikant 0 proc. tarifą (PVM įstatymo VI skyrius), sąskaita išrašoma ne vėliau kaip iki kito mėnesio 15 dienos (79 straipsnio 2 dalies 2 punktas).',
            ],
            [
              b('Avansas.'),
              ' Jei gaunamas avansas, dėl kurio pagal PVM įstatymo 14 straipsnį atsiranda prievolė apskaičiuoti PVM, avanso gavimas įforminamas PVM sąskaita faktūra, o galutinėje sąskaitoje atlygis sumažinamas gautu avansu (79 straipsnio 4 dalis). Ar dėl jūsų avanso tokia prievolė atsiranda, sprendžia buhalteris.',
            ]
          ),
        ],
      },
      {
        id: 'pvm-saskaitos-fakturos-pavyzdys',
        heading: 'Užpildytas PVM sąskaitos faktūros pavyzdys',
        blocks: [
          p(
            'Vilniaus įmonė parduoda prekes pirkėjui Kaune. Prekės tiekiamos Lietuvoje, jų tiekimas apmokestinamas PVM, joms netaikomas nei lengvatinis, nei 0 proc. tarifas, todėl taikomas standartinis 21 proc. PVM tarifas (PVM įstatymo 2 ir 19 straipsniai). Tai ta pati siunta kaip mūsų ',
            link('krovinio važtaraščio pavyzdyje', '/lt/krovinio-vaztarastis'),
            '. Įmonės, kodai, adresai ir kainos išgalvoti.'
          ),
          {
            type: 'table',
            caption: 'Užpildyta PVM sąskaita faktūra: laukai ir įrašai',
            head: ['Laukas', 'Įrašas'],
            rows: [
              ['Dokumento pavadinimas', 'PVM sąskaita faktūra'],
              ['Serija ir numeris', 'PAV Nr. 0131'],
              ['Išrašymo data', '2027-01-14'],
              ['Prekių tiekimo data', 'Ta pati diena, todėl atskirai nerašoma'],
              ['Pardavėjas', 'UAB „Pavyzdžio lentynos“, Pavyzdžio g. 1, Vilnius; įmonės kodas 000000001; PVM mokėtojo kodas LT000000001'],
              ['Pirkėjas', 'UAB „Pavyzdžio prekyba“, Pavyzdžio g. 3, Kaunas; įmonės kodas 000000002; PVM mokėtojo kodas LT000000002'],
              ['Apmokestinamoji vertė (suma be PVM)', '3 072,00 EUR'],
              ['PVM tarifas', '21 proc.'],
              ['PVM suma eurais', '645,12 EUR'],
              ['Iš viso su PVM', '3 717,12 EUR'],
              ['Apmokėti iki (neprivaloma)', '2027-02-13'],
              ['Sąskaitą išrašė (neprivaloma)', 'Jonas Pavyzdys, vadybininkas'],
            ],
          },
          p('Kiekvienai prekei skirta viena eilutė:'),
          {
            type: 'table',
            caption: 'Prekės PVM sąskaitos faktūros pavyzdyje: kiekis, kaina ir suma',
            head: ['Eil. Nr.', 'Prekės pavadinimas', 'Mato vnt.', 'Kiekis', 'Kaina be PVM, EUR', 'Suma be PVM, EUR', 'PVM tarifas'],
            rows: [
              ['1', 'Metalinės sandėlio lentynos', 'vnt.', '48', '48,50', '2 328,00', '21 proc.'],
              ['2', 'Plastikinės dėžės', 'vnt.', '120', '6,20', '744,00', '21 proc.'],
              ['', 'Iš viso be PVM', '', '', '', '3 072,00', ''],
            ],
          },
          p(
            'Pasitikrinkime. Eilutės: 48 × 48,50 = 2 328,00 ir 120 × 6,20 = 744,00, kartu 3 072,00 EUR. PVM: 3 072,00 × 21 / 100 = 645,12 EUR. Iš viso: 3 072,00 + 645,12 = 3 717,12 EUR.'
          ),
          p('Tuščioje „Excel“ formoje šias sumas skaičiuoja formulės, o užpildytame pavyzdyje yra jau apskaičiuoti skaičiai, be formulių.'),
        ],
      },
      {
        id: 'pvm-saskaitos-fakturos-rekvizitai',
        heading: 'Privalomi PVM sąskaitos faktūros rekvizitai (80 straipsnis)',
        blocks: [
          p(
            'PVM įstatymo 80 straipsnio 1 dalyje išvardyta, kas PVM sąskaitoje faktūroje privalo būti nurodyta. Lentelėje yra pirmieji 13 punktų ir tai, kaip jie atrodo mūsų pavyzdyje. Tą patį sąrašą savo lentelėje pateikia ir ',
            link('VMI', VMI_INVOICE_INFO),
            '.'
          ),
          {
            type: 'table',
            caption: 'Privalomi PVM sąskaitos faktūros rekvizitai pagal PVM įstatymo 80 straipsnio 1 dalį',
            head: ['Punktas', 'Kas privaloma', 'Pavyzdyje'],
            rows: [
              ['1', 'Išrašymo data', '2027-01-14'],
              ['2', 'Serija ir numeris, pagal kuriuos sąskaitą galima atpažinti', 'PAV Nr. 0131'],
              ['3', 'Pardavėjo PVM mokėtojo kodas', 'LT000000001'],
              ['4', 'Pirkėjo PVM mokėtojo kodas, kurį jis nurodė pirkdamas; tiekiant Lietuvoje nurodomas visada, jei pirkėjas yra PVM mokėtojas', 'LT000000002'],
              ['5', 'Pardavėjo pavadinimas (fizinio asmens vardas ir pavardė) ir adresas', 'UAB „Pavyzdžio lentynos“, Pavyzdžio g. 1, Vilnius'],
              ['6', 'Pirkėjo pavadinimas (fizinio asmens vardas ir pavardė) ir adresas', 'UAB „Pavyzdžio prekyba“, Pavyzdžio g. 3, Kaunas'],
              ['7', 'Prekių ar paslaugų pavadinimas ir kiekis', 'Metalinės sandėlio lentynos, 48 vnt.; plastikinės dėžės, 120 vnt.'],
              ['8', 'Tiekimo data, jei ji nesutampa su išrašymo data', 'Sutampa, todėl nerašoma'],
              ['9', 'Vieneto kaina be PVM ir į ją neįtrauktos nuolaidos', '48,50 EUR ir 6,20 EUR; nuolaidų nėra'],
              ['10', 'Vienodu tarifu apmokestinamų prekių ar paslaugų apmokestinamoji vertė', '3 072,00 EUR'],
              ['11', 'PVM tarifas', '21 proc.'],
              ['12', 'PVM suma eurais', '645,12 EUR'],
              ['13', 'Nuoroda, kad prekės ar paslaugos neapmokestinamos arba apmokestinamos 0 proc. tarifu', 'Netaikoma; žr. antrą pavyzdį'],
            ],
          },
          p(
            'Kiti šeši punktai (nuo 14 iki 19) skirti ypatingiems atvejams. Tai į kitą valstybę narę tiekiama nauja transporto priemonė, maržos schemos, fiskalinis agentas ir trys nuorodos: „Atvirkštinis apmokestinimas“, kai PVM turi apskaičiuoti pirkėjas, „Pinigų apskaitos sistema“ ir „Sąskaitų faktūrų išsirašymas“, kai sąskaitą pardavėjo vardu išrašo pirkėjas. Ar jūsų sandoriui reikia kurios nors iš šių nuorodų, sprendžia buhalteris.'
          ),
          p(
            'Kodėl tai svarbu ir pirkėjui: ',
            link('Vyriausybės nutarime Nr. 780', RULES_780),
            ' nustatyta, kad PVM sąskaita faktūra, kurioje nėra visų teisės aktuose nustatytų privalomų rekvizitų, juridinės galios neturi, o pirkimo PVM pagal ją negali būti pripažintas atskaitomu, išskyrus nutarimu patvirtintose taisyklėse nustatytus atvejus. Ar konkreti klaida turi tokių pasekmių, sprendžia buhalteris.'
          ),
        ],
      },
      {
        id: 'kaip-israsyti-saskaita-faktura',
        heading: 'Kaip išrašyti sąskaitą faktūrą: ką rašyti kiekviename lauke',
        blocks: [
          ul(
            [
              b('Serija ir numeris.'),
              ' Pagal nutarimu Nr. 780 patvirtintas taisykles numeris sudaromas didėjančia seka ir yra paremtas viena ar keliomis serijomis, sudarytomis iš raidžių arba skaitmenų. Tas pats numeris su ta pačia serija negali būti dviejose sąskaitose. Pavyzdyje serija yra PAV, numeris 0131. VMI komentare rašoma, kad žodžius „serija“ ir „numeris“ galima rašyti arba nerašyti.',
            ],
            [b('Išrašymo data.'), ' Diena, kai sąskaita išrašoma.'],
            [
              b('Tiekimo data.'),
              ' Rašoma tik tada, kai prekės patiektos ar paslaugos suteiktos ne tą dieną, kurią išrašyta sąskaita. Jei sąskaita išrašoma avansui, rašoma avanso gavimo diena, kai ji nesutampa su išrašymo data.',
            ],
            [
              b('Pardavėjo ir pirkėjo PVM mokėtojų kodai.'),
              ' Kai Lietuvos įmonė tiekia prekes ar teikia paslaugas Lietuvoje, pirkėjo PVM mokėtojo kodas, jei pirkėjas yra PVM mokėtojas, nurodomas visais atvejais (80 straipsnio 1 dalies 4 punktas).',
            ],
            [
              b('Pavadinimai ir adresai.'),
              ' Juridinis asmuo nurodo pavadinimą ir adresą, fizinis asmuo vardą, pavardę ir adresą. VMI komentare, remiantis ES Teisingumo Teismo sprendimu, rašoma, kad tinka adresas, kuriuo su asmeniu galima susisiekti.',
            ],
            [
              b('Įmonių kodai ir dokumento pavadinimas.'),
              ' Jų 80 straipsnio sąraše nėra, bet ',
              link('Finansinės apskaitos įstatymo', FA_LAW),
              ' 7 straipsnyje tarp apskaitos dokumente privalomos informacijos nurodytas ūkinę operaciją atlikusio subjekto pavadinimas ir juridinio asmens kodas, taip pat dokumento pavadinimas ir gavėjo pavadinimas bei kodas, išskyrus atvejus, kai pagal mokesčių įstatymus ar jų pagrindu priimtus teisės aktus ši informacija neprivaloma. VMI komentare rašoma, kad pavadinimas „PVM sąskaita faktūra“ nėra privaloma informacija. Tačiau Finansinės apskaitos įstatymo 7 straipsnio 1 dalies 1 punkte, kuriame nurodytas ūkinę operaciją atlikusio subjekto kodas, minėtos išimties nėra. Be to, nutarime Nr. 780 nustatyta, kad išlaidos pagal PVM sąskaitą faktūrą gali būti pripažintos sąnaudomis tik tada, kai joje nurodytas pardavėjo kodas ir pirkėjo pavadinimas bei kodas (2.7 papunktis). Todėl pavyzdyje įrašėme abu įmonių kodus ir dokumento pavadinimą. Kokį kodą rašyti, kai pardavėjas ar pirkėjas yra fizinis asmuo arba užsienio įmonė, paklauskite buhalterio.',
            ],
            [
              b('Prekės pavadinimas ir kiekis.'),
              ' Rašykite taip, kad būtų aišku, kas parduota, ir tuo pačiu mato vienetu kaip užsakyme ar važtaraštyje.',
            ],
            [
              b('Vieneto kaina ir nuolaidos.'),
              ' Kaina rašoma be PVM. Nuolaida, kuri neįtraukta į vieneto kainą, rašoma atskirai. VMI komentare rašoma, kad paslaugos vieneto kaina nurodoma tik tada, kai paslaugos apimtį galima išreikšti kiekiu.',
            ],
            [
              b('Apmokestinamoji vertė, tarifas ir PVM suma.'),
              ' Jei sąskaitoje yra skirtingais tarifais apmokestinamų prekių, apmokestinamoji vertė rašoma kiekvienam tarifui atskirai. PVM suma rašoma eurais. Pagal VMI komentarą kainą ir apmokestinamąją vertę prireikus galima nurodyti ir eurais, ir užsienio valiuta, o PVM sumą kita valiuta galima pridėti kaip papildomą informaciją.',
            ],
            [
              b('Parašas, antspaudas, banko sąskaita, apmokėjimo terminas, suma žodžiais.'),
              ' PVM įstatymo 80 straipsnio sąraše jų nėra. Formoje banko sąskaitos, apmokėjimo termino ir sumos žodžiais laukai pažymėti kaip neprivalomi, o parašui ir antspaudui atskirų laukų nėra. Pildykite ar pridėkite juos, jei taip susitarėte su pirkėju ar taip įprasta jūsų įmonėje.',
            ]
          ),
        ],
      },
      {
        id: 'pvm-saskaita-i-kita-es-sali',
        heading: 'Antras pavyzdys: sąskaita pirkėjui kitoje ES šalyje ir 0 proc. PVM',
        blocks: [
          p(
            'Ta pati Vilniaus įmonė 9 paletes prekių parduoda pirkėjui Rygoje. Tai siunta iš mūsų ',
            link('pakavimo lapo', '/lt/pakavimo-lapas'),
            ' ir ',
            link('CMR važtaraščio', '/lt/cmr-vaztarastis'),
            ' pavyzdžių, o ši sąskaita yra juose minima PVM sąskaita faktūra PAV Nr. 0127.'
          ),
          p(
            'Pagal PVM įstatymo 49 straipsnio 1 dalį 0 proc. PVM tarifas taikomas prekėms, kurios tiekiamos kitoje valstybėje narėje įregistruotam PVM mokėtojui, nurodžiusiam pardavėjui tos valstybės jam suteiktą PVM mokėtojo kodą, ir išgabenamos iš Lietuvos į kitą valstybę narę. To paties straipsnio 6 dalyje nustatyta, kad 1 dalis netaikoma, jei pardavėjas nepateikia prekių tiekimo į kitas valstybes nares ataskaitos (88¹ straipsnis) arba joje nepateikia teisingos informacijos apie šį tiekimą ir negali to tinkamai pagrįsti. Pavyzdyje laikome, kad visos sąlygos įvykdytos: pirkėjas yra Latvijos PVM mokėtojas, nurodęs savo PVM mokėtojo kodą, prekės išvežamos į Rygą, o tiekimas įrašomas į ataskaitą. Todėl sąskaitoje nurodytas 0 proc. tarifas, o PVM suma lygi nuliui.'
          ),
          {
            type: 'table',
            caption: 'PVM sąskaita faktūra pirkėjui Latvijoje: kas skiriasi',
            head: ['Laukas', 'Įrašas'],
            rows: [
              ['Serija ir numeris, data', 'PAV Nr. 0127, 2027-01-12'],
              ['Pardavėjas', 'UAB „Pavyzdžio lentynos“, Pavyzdžio g. 1, Vilnius, Lietuva; PVM mokėtojo kodas LT000000001'],
              ['Pirkėjas', 'SIA „Parauga noliktava“, Parauga iela 5, Rīga, Latvija; PVM mokėtojo kodas LV00000000000'],
              ['Pristatymo sąlygos (neprivaloma)', 'DAP Parauga iela 5, Rīga (Incoterms® 2020)'],
              ['Apmokestinamoji vertė (suma be PVM)', '7 738,00 EUR'],
              ['PVM tarifas', '0 proc.'],
              ['PVM suma eurais', '0,00 EUR'],
              ['Nuoroda', 'PVM įstatymo 49 straipsnis. Prekės tiekiamos į kitą Europos Sąjungos valstybę narę'],
              ['Iš viso', '7 738,00 EUR'],
            ],
          },
          {
            type: 'table',
            caption: 'Prekės sąskaitoje PAV Nr. 0127: kiekis, kaina ir suma',
            head: ['Eil. Nr.', 'Prekės pavadinimas', 'Mato vnt.', 'Kiekis', 'Kaina be PVM, EUR', 'Suma be PVM, EUR', 'PVM tarifas'],
            rows: [
              ['1', 'Metalinės sandėlio lentynos', 'vnt.', '96', '48,50', '4 656,00', '0 proc.'],
              ['2', 'Plastikinės dėžės', 'vnt.', '360', '6,20', '2 232,00', '0 proc.'],
              ['3', 'Gofruotojo kartono dėžės', 'vnt.', '1 000', '0,85', '850,00', '0 proc.'],
              ['', 'Iš viso be PVM', '', '', '', '7 738,00', ''],
            ],
          },
          p('Prekių tiekimo datos eilutė šiame pavyzdyje palikta tuščia. Tiekimo datą nurodyti privaloma, kai ji nesutampa su sąskaitos išrašymo data (80 straipsnio 1 dalies 8 punktas). Prekių tiekimu laikomas jų perdavimas, kai pirkėjas pagal sandorio sąlygas įgyja teisę jomis disponuoti kaip savininkas (4 straipsnio 1 dalis). Šios siuntos prekės pakrautos sausio 12 d., o pristatytos sausio 13 d. Tokiu atveju tiekimo data priklauso nuo sutarties ir pristatymo sąlygų, todėl prieš palikdami šią eilutę tuščią pasitarkite su buhalteriu.'),
          ul(
            [
              b('Nuoroda privaloma.'),
              ' Kai taikomas 0 proc. tarifas, sąskaitoje turi būti nuoroda į PVM įstatymo arba Direktyvos 2006/112/EB nuostatą arba kita nuoroda, kad taikomas 0 proc. tarifas (80 straipsnio 1 dalies 13 punktas). VMI komentare pateikti pavyzdžiai: „PVM įstatymo 49 straipsnis“, „Direktyvos 2006/112/EB 138(1) straipsnis“ arba sakinys „Prekės tiekiamos į kitą Europos Sąjungos valstybę“.',
            ],
            [
              b('Pirkėjo PVM mokėtojo kodas.'),
              ' VMI komentare jis vadinamas labai svarbia informacija prekiaujant su kitomis ES valstybėmis narėmis. Tai, kad pirkėjas pardavėjui nurodė kitos valstybės narės jam suteiktą PVM mokėtojo kodą, yra viena iš 49 straipsnio 1 dalies sąlygų.',
            ],
            [b('Terminas.'), ' Tokia sąskaita išrašoma ne vėliau kaip iki kito mėnesio 15 dienos: sausį patiektų prekių sąskaita iki vasario 15 dienos.'],
            [
              b('Įrodymai.'),
              ' Pritaikęs 0 proc. tarifą, pardavėjas privalo turėti įrodymus, kad prekės išgabentos iš Lietuvos ir kad pirkėjas yra kitoje valstybėje narėje registruotas PVM mokėtojas (56 straipsnis). Apie važtaraštį kaip įrodymą rašome ',
              link('CMR gide', '/lt/cmr-vaztarastis'),
              '.',
            ]
          ),
          p('Ar jūsų sandoriui galima taikyti 0 proc. tarifą ir ar turimų įrodymų pakanka, sprendžia buhalteris ar mokesčių konsultantas.'),
        ],
      },
      {
        id: 'pvm-saskaita-ir-kiti-dokumentai',
        heading: 'PVM sąskaita faktūra, supaprastinta sąskaita ir ne PVM mokėtojo sąskaita faktūra',
        blocks: [
          {
            type: 'table',
            caption: 'PVM sąskaita faktūra ir panašūs dokumentai: kas išrašo ir kuo skiriasi',
            head: ['Dokumentas', 'Kas ir kada išrašo', 'Kuo skiriasi', 'Kur nustatyta'],
            rows: [
              [
                'PVM sąskaita faktūra',
                'PVM mokėtojas, patiekęs prekes ar suteikęs paslaugas',
                'Visi 80 straipsnio 1 dalyje nurodyti rekvizitai',
                'PVM įstatymo 79 ir 80 straipsniai',
              ],
              [
                'Supaprastinta PVM sąskaita faktūra',
                'Galima, kai visa sąskaitos suma su PVM neviršija 100 eurų, taip pat kai sąskaitą išrašo PVM mokėtojas, taikantis smulkiojo verslo schemą Lietuvoje, arba kitoje valstybėje narėje įsisteigęs apmokestinamasis asmuo, taikantis šią schemą Lietuvoje, išskyrus 79 straipsnio 14 dalyje nurodytus atvejus',
                'Privalomų rekvizitų sąraše nėra pirkėjo pavadinimo ir adreso, pardavėjo adreso, tiekimo datos, kiekio ir vieneto kainos',
                'PVM įstatymo 79 straipsnio 13 dalis ir 80 straipsnio 9 dalis',
              ],
              [
                'Sąskaita faktūra (ne PVM mokėtojo)',
                'Ūkio subjektas ne PVM mokėtojas; fiziniams asmenims taisyklėse padaryta išimtis',
                'Privalomi serija ir numeris, pirkėjo pavadinimas ir kodas (ekonominės veiklos nevykdančio fizinio asmens duomenys rašomi tik jo pageidavimu), prekės ar paslaugos pavadinimas ir kaina; PVM tarifo ir PVM sumos tarp privalomų rekvizitų nėra',
                'Nutarimu Nr. 780 patvirtintų taisyklių 3, 5 ir 6 punktai',
              ],
              [
                'PVM sąskaita faktūra avansui',
                'Kai gaunamas avansas, dėl kurio atsiranda prievolė apskaičiuoti PVM',
                'Galutinėje sąskaitoje atlygis sumažinamas gautu avansu',
                'PVM įstatymo 79 straipsnio 4 dalis',
              ],
              [
                'Kreditinis dokumentas (kreditinė sąskaita)',
                'Tas, kas išrašė pradinę sąskaitą, kai po to pasikeičia vertė ar kiekis, suteikiama nuolaida ar prekės grąžinamos',
                'Įformina jau išrašytos sąskaitos pasikeitimus',
                'PVM įstatymo 83 straipsnis',
              ],
            ],
          },
          p(
            'Supaprastintos sąskaitos negalima išrašyti, kai prekės tiekiamos į kitą valstybę narę taikant 0 proc. tarifą (79 straipsnio 14 dalis). Mūsų forma skirta įprastai PVM sąskaitai faktūrai. Kaip sandorius įformina individualią veiklą vykdantis gyventojas ar smulkiojo verslo schemą taikanti įmonė, čia nenagrinėjame: paklauskite buhalterio.'
          ),
        ],
      },
      {
        id: 'pvm-saskaitos-fakturos-klaidos',
        heading: 'Klaidos, kurių verta ieškoti išrašant ir gaunant sąskaitą',
        blocks: [
          ul(
            [b('Nėra pirkėjo PVM mokėtojo kodo.'), ' Pirkėjas yra PVM mokėtojas, o sąskaitoje jo PVM mokėtojo kodo nėra arba vietoj šio kodo įrašytas įmonės kodas.'],
            [b('Sumos nesutampa.'), ' Eilučių suma nelygi apmokestinamajai vertei, PVM apskaičiuotas ne pagal nurodytą tarifą arba bendra suma nelygi apmokestinamosios vertės ir PVM sumai.'],
            [b('Ne tas pirkėjas.'), ' Failas nukopijuotas nuo ankstesnės sąskaitos ir liko senas pavadinimas, adresas ar kodas.'],
            [b('Numeris kartojasi.'), ' Dvi sąskaitos su ta pačia serija ir numeriu arba numeris mažesnis už ankstesnį.'],
            [b('Nėra nuorodos prie 0 proc. tarifo.'), ' Tarifas 0 proc., o kodėl, neparašyta.'],
            [b('Nėra tiekimo datos.'), ' Prekės patiektos vieną dieną, sąskaita išrašyta kitą, o parašyta tik išrašymo data.'],
            [b('Per bendras pavadinimas.'), ' Parašyta „prekės“ arba „paslaugos“, o kiekio ar mato vieneto nėra.'],
            [b('PVM suma ne eurais.'), ' Sąskaita kita valiuta, o PVM sumos eurais nėra.'],
            [b('Kiekis nesutampa su važtaraščiu ar užsakymu.'), ' Sąskaitoje 48 vienetai, važtaraštyje 46.']
          ),
          p(
            'Lietuvoje registruoti PVM mokėtojai, išskyrus taikančius smulkiojo verslo schemą, išrašomų ir gaunamų PVM sąskaitų faktūrų registrų duomenis VMI teikia per i.SAF: mėnesio ar ketvirčio duomenis iki kito mėnesio 20 dienos, pusmečio duomenis iki kito pusmečio pirmo mėnesio 20 dienos. ',
            link('VMI nurodo', ISAF_TERMS),
            ', kad pateiktų duomenų savo iniciatyva netaiso, o apie klaidas ir neatitikimus mokesčių mokėtoją informuoja elektroniniu būdu. Todėl klaidą geriau pastebėti prieš išsiunčiant sąskaitą arba ją gavus, o ne po registro pateikimo.'
          ),
        ],
      },
      {
        id: 'saskaita-faktura-excel',
        heading: 'Kaip nesuklysti pildant sąskaitos faktūros „Excel“ formą',
        blocks: [
          ul(
            [b('Sumas tegul skaičiuoja formulės.'), ' Mūsų formoje eilutės suma yra kiekis, padaugintas iš kainos, atėmus nuolaidą. Apmokestinamąją vertę, PVM sumą ir bendrą sumą forma apskaičiuoja pati.'],
            [b('Tarifą rašykite skaičiumi.'), ' Langelyje 21, be ženklo „%“. Forma sudeda eilutes pagal tarifus 21, 12, 5 ir 0 proc. ir parodo, jei kuri nors eilutė liko su kitu tarifu.'],
            [b('Forma PVM skaičiuoja nuo visos vienu tarifu apmokestinamos vertės.'), ' Jei jūsų apskaitos programa PVM skaičiuoja kiekvienai eilutei atskirai, gali atsirasti kelių centų skirtumas. Kurį būdą taikyti, paklauskite buhalterio.'],
            [b('Numerį imkite iš sąskaitų registro.'), ' Ne iš ankstesnio failo: numeriai turi didėti ir nesikartoti.'],
            [b('Kiekvienai sąskaitai pradėkite nuo tuščios formos.'), ' Kopijuojant ankstesnę sąskaitą lieka senas pirkėjas, data ar nuoroda.'],
            [b('Pavadinimus ir kodus kopijuokite.'), ' Iš sutarties ar užsakymo. Iš atminties nerašykite.'],
            [b('Siųskite PDF.'), ' „Excel“ failą pasilikite sau. Elektroninė PVM sąskaita faktūra gali būti naudojama tik tada, kai yra išankstinis pirkėjo sutikimas (79 straipsnio 11 dalis).'],
            [b('Išrašytos sąskaitos neperrašykite.'), ' Jei po išrašymo pasikeitė kiekis ar kaina arba prekės grąžintos, pasikeitimas įforminamas kreditiniu dokumentu (83 straipsnis).'],
            [b('Saugokite.'), ' PVM sąskaitos faktūros, kuriomis įformintas tiekimas Lietuvoje, ir gautos PVM sąskaitos faktūros saugomos 10 metų nuo išrašymo dienos (78 straipsnio 7 dalis).']
          ),
          p(
            'Formos laukai užrašyti lietuviškai ir angliškai, todėl ją galima siųsti ir užsienio pirkėjui. Sąskaitos ir važtaraščio ar užsakymo eilutes galite palyginti ',
            link('nemokamu sąrašų palyginimo įrankiu', '/lt/sarasu-palyginimas'),
            '.'
          ),
        ],
      },
      {
        id: 'pvm-saskaitos-ir-di',
        heading: 'Kur padeda DI',
        blocks: [
          p(
            'Vieną sąskaitą patikrinti nesunku. Sunkiau, kai tiekėjų sąskaitų per mėnesį ateina šimtai: PDF failais, nuotraukomis, skirtingų formų. Tokias sąskaitas gali perskaityti DI. Sistema, kokias kuriame mes, iš kiekvienos sąskaitos paima tuos pačius laukus ir patikrina:'
          ),
          ul(
            ['ar yra privalomi rekvizitai: serija ir numeris, data, abiejų šalių pavadinimai, adresai ir PVM mokėtojų kodai;'],
            ['ar eilučių suma lygi apmokestinamajai vertei, ar PVM apskaičiuotas pagal nurodytą tarifą ir ar sutampa bendra suma;'],
            ['ar tiekėjas ir jo kodai tokie pat kaip jūsų tiekėjų sąraše;'],
            ['ar tokia sąskaita jau nebuvo užregistruota;'],
            ['ar kiekiai ir kainos sutampa su užsakymu.']
          ),
          p(
            'Ko ji nepadaro: nenusprendžia, ar PVM galima atskaityti, kuris tarifas turėjo būti taikomas ir ar sandoris iš tikrųjų įvyko. Skaitydamas prastą nuotrauką ar ranka rašytą skaičių, DI gali suklysti. Todėl kiekvieną pažymėtą sąskaitą patvirtina arba atmeta žmogus. Plačiau: ',
            link('sąskaitų nuskaitymas ir tikrinimas su DI', '/services/invoice-checking'),
            ' ir ',
            link('sąskaitų importas į „Rivilę“', '/lt/rivile-saskaitu-importas'),
            '.'
          ),
        ],
      },
    ],
    faq: [
      {
        question: 'Ar yra privaloma PVM sąskaitos faktūros forma?',
        answer: [
          'Ne. ',
          link('VMI komentare', VMI_COMMENT),
          ' rašoma, kad nustatytos formos nėra: tai laisvos formos dokumentas, kuriame turi būti visi įstatyme nustatyti rekvizitai. Jie išvardyti PVM įstatymo 80 straipsnyje.',
        ],
      },
      {
        question: 'Ar PVM sąskaitą faktūrą reikia pasirašyti ir dėti antspaudą?',
        answer: [
          'PVM įstatymo 80 straipsnio sąraše parašo ir antspaudo nėra. ',
          link('Finansinės apskaitos įstatymo', FA_LAW),
          ' 7 straipsnyje parašas minimas kalbant apie dokumentus, kuriais pagrindžiamos grynųjų pinigų operacijos, ir tai su išimtimis. Jei atsiskaitoma grynaisiais arba pirkėjas prašo parašo, paklauskite buhalterio.',
        ],
      },
      {
        question: 'Per kiek laiko reikia išrašyti PVM sąskaitą faktūrą?',
        answer:
          'Nedelsiant, kai prekės patiektos ar paslaugos suteiktos. Už ilgalaikes paslaugas ir ilgą laiką tiekiamą elektrą, dujas ar šilumą sąskaitą galima išrašyti už visą mėnesį ne vėliau kaip iki kito mėnesio 10 dienos, o kai prekės tiekiamos į kitą ES valstybę narę taikant 0 proc. tarifą, ne vėliau kaip iki kito mėnesio 15 dienos (PVM įstatymo 79 straipsnio 2 dalis).',
      },
      {
        question: 'Kada galima išrašyti supaprastintą PVM sąskaitą faktūrą?',
        answer:
          'Kai visa sąskaitoje nurodytų prekių ir paslaugų vertė su PVM neviršija 100 eurų, taip pat kai sąskaitą išrašo PVM mokėtojas, taikantis smulkiojo verslo schemą Lietuvoje, arba kitoje valstybėje narėje įsisteigęs apmokestinamasis asmuo, taikantis šią schemą Lietuvoje (PVM įstatymo 79 straipsnio 13 dalis). To paties straipsnio 14 dalyje išvardyti atvejai, kai supaprastintos sąskaitos išrašyti negalima, pavyzdžiui, kai prekės tiekiamos į kitą valstybę narę taikant 0 proc. tarifą. Ką supaprastintoje sąskaitoje privaloma nurodyti, išvardyta 80 straipsnio 9 dalyje.',
      },
      {
        question: 'Ar PVM sąskaitą faktūrą galima siųsti el. paštu?',
        answer:
          'Pagal PVM įstatymo 79 straipsnio 11 dalį PVM sąskaitos faktūros gali būti popierinės ir elektroninės. Elektroninė yra ta, kuri išrašyta ir gauta elektroniniu formatu, ir ją galima naudoti tik tada, kai yra išankstinis pirkėjo sutikimas.',
      },
      {
        question: 'Ar sumas galima rašyti ne eurais?',
        answer: [
          'PVM suma turi būti nurodyta eurais (80 straipsnio 1 dalies 12 punktas). Pagal ',
          link('VMI komentarą', VMI_COMMENT),
          ' vieneto kainą ir apmokestinamąją vertę prireikus galima nurodyti ir eurais, ir užsienio valiuta, o PVM sumą kita valiuta galima pridėti kaip papildomą informaciją.',
        ],
      },
      {
        question: 'Kiek laiko saugoti PVM sąskaitas faktūras?',
        answer:
          'Pagal PVM įstatymo 78 straipsnio 7 dalį PVM sąskaitos faktūros, kuriomis įformintas prekių tiekimas ar paslaugų teikimas Lietuvoje, ir Lietuvoje įsikūrusių apmokestinamųjų asmenų gautos PVM sąskaitos faktūros saugomos 10 metų nuo jų išrašymo dienos.',
      },
    ],
    sources: [
      { title: 'Lietuvos Respublikos pridėtinės vertės mokesčio įstatymas, suvestinė redakcija nuo 2027 m. sausio 1 d. (2, 4, 14, 19, 49, 56, 78, 79, 80, 83 ir 88¹ straipsniai), Teisės aktų registras', url: PVM_LAW_2027 },
      { title: 'Lietuvos Respublikos pridėtinės vertės mokesčio įstatymas, suvestinė redakcija nuo 2026 m. liepos 1 d. iki 2026 m. gruodžio 31 d., Teisės aktų registras', url: PVM_LAW_2026 },
      { title: 'PVM įstatymo komentaras (2, 79 ir 80 straipsniai), VMI, 2026 m. lapkričio 25 d. redakcija', url: VMI_COMMENT },
      { title: 'PVM sąskaitos faktūros informacija (80 str.), VMI, KM1209, 2026 m. balandžio 27 d.', url: VMI_INVOICE_INFO },
      { title: 'Vyriausybės 2002 m. gegužės 29 d. nutarimas Nr. 780 ir juo patvirtintos Mokesčiams apskaičiuoti naudojamų apskaitos dokumentų išrašymo ir pripažinimo taisyklės, suvestinė redakcija nuo 2022 m. gegužės 1 d., Seimo teisės aktų registras', url: RULES_780 },
      { title: 'Lietuvos Respublikos finansinės apskaitos įstatymas, suvestinė redakcija nuo 2025 m. gegužės 1 d. (3 ir 7 straipsniai), Teisės aktų registras', url: FA_LAW },
      { title: 'Apskaita, PVM sąskaitų faktūrų registras (78 str.), VMI, KM1236, 2025 m. liepos 10 d.', url: VMI_REGISTER },
      { title: 'PVM sąskaitų faktūrų registrų duomenų teikimas ir tikslinimas, VMI, žiūrėta 2026 m. gruodžio 26 d.', url: ISAF_TERMS },
    ],
    cta: {
      id: 'saskaitu-tikrinimas',
      heading: 'Tiekėjų sąskaitas tikrinate ir suvedate ranka?',
      text: `Per 30 minučių pokalbį parodysime, kaip DI perskaito tiekėjų sąskaitas ir patikrina rekvizitus bei sumas, o kiekvieną pažymėtą sąskaitą patvirtina arba atmeta žmogus. ${FREE_RULE}`,
    },
  },

  pdfToExcelLt: {
    crumb: 'PDF į „Excel“',
    h1: 'Kaip konvertuoti PDF į „Excel“: keturi būdai ir ką po to patikrinti',
    intro: [
      [
        'Lentelę iš PDF į „Excel“ galima perkelti neperrašant ranka, bet tinkamas būdas priklauso nuo to, ar faile yra tekstas, ar tik vaizdas. Čia palyginome keturis būdus ir surašėme, kur po konvertavimo gali likti klaidų.',
      ],
      ['Informaciją rinkome iš „Microsoft“ ir „Google“ pagalbos puslapių 2026 m. gruodžio 23 d., nuorodos yra tekste.'],
    ],
    sections: [
      {
        id: 'tekstas-ar-vaizdas',
        heading: 'Pirma patikrinkite, ar PDF faile yra tekstas',
        blocks: [
          p('Atidarykite PDF ir pabandykite pele pažymėti vieną žodį. Jei pavyksta, faile yra tekstas, ir lentelę paprastai galima perkelti be teksto atpažinimo. Jei žodžio pažymėti nepavyksta arba pažymimas visas puslapis, greičiausiai tai skenuotas lapas ar nuotrauka, todėl tekstą pirma reikia atpažinti.'),
        ],
      },
      {
        id: 'keturi-budai',
        heading: 'Keturi būdai',
        blocks: [
          {
            type: 'table',
            caption: 'Keturi būdai perkelti PDF lentelę į „Excel“',
            head: ['Būdas', 'Kada tinka', 'Ką žinoti'],
            rows: [
              ['„Excel“, duomenys iš PDF', 'PDF su tekstu ir tvarkinga lentele', 'Yra „Microsoft 365“ versijoje, skirtoje „Windows“'],
              ['„Word“ ir kopijavimas', 'Viena trumpa lentelė', 'Eilučių ir puslapių lūžiai gali pasikeisti'],
              ['„Excel“, duomenys iš paveikslėlio', 'Nuotrauka ar ekrano iškarpa', 'Lietuvių kalbos tarp palaikomų nėra'],
              ['„Google“ diskas', 'Skenuotas tekstas be lentelės', 'Failas iki 2 MB, lentelės greičiausiai neišliks'],
            ],
          },
          p(
            'Šaltiniai: ',
            link('„Excel“ duomenų šaltiniai pagal versijas', XL_SOURCES),
            ', ',
            link('PDF redagavimas „Word“ programoje', WORD_PDF),
            ', ',
            link('duomenys iš paveikslėlio', XL_PICTURE),
            ', ',
            link('„Google“ disko pagalba', GDRIVE),
            '.'
          ),
        ],
      },
      {
        id: 'excel-is-pdf-zingsniai',
        heading: '„Excel“: žingsnis po žingsnio',
        blocks: [
          {
            type: 'ol',
            items: [
              ['Skirtuke „Duomenys“ pasirinkite ', link('„Gauti duomenis“, „iš failo“, „iš PDF“', XL_IMPORT), '.'],
              ['Nurodykite failą. Kairėje pamatysite faile rastų lentelių ir puslapių sąrašą.'],
              ['Pasirinkite lentelę ir patikrinkite, kaip ji atrodo peržiūroje. Spauskite „Įkelti“ arba, jei pirma reikia sutvarkyti stulpelius, „Transformuoti duomenis“.'],
              ['Pasitikrinkite eilučių skaičių ir bendrą sumą.'],
            ],
          },
          p(
            'Jei lentelė tęsiasi per kelis puslapius, panašias lenteles iš gretimų puslapių „Excel“ ',
            link('pagal numatytuosius nustatymus sujungia', PQ_PDF),
            '. Kelis vienodos formos PDF failus galima iš karto įkelti iš vieno aplanko.'
          ),
        ],
      },
      {
        id: 'ka-patikrinti-po-konvertavimo',
        heading: 'Ką patikrinti po konvertavimo',
        blocks: [
          ul(
            [b('Bendra suma.'), ' Susumuokite stulpelį ir palyginkite su suma PDF faile. Taip greitai pastebėsite dingusią eilutę.'],
            [b('Kablelis ir taškas.'), ' 1.250 gali reikšti ir 1 250, ir 1,25. Pasižiūrėkite, kaip skaičius parašytas PDF faile.'],
            [b('Nuliai kodo pradžioje.'), ' Jei kodas 00451 virto 451, „Power Query“ rengyklėje pakeiskite stulpelio duomenų tipą į „Tekstas“, pasirinkite „Pakeisti dabartinį“ ir įkelkite iš naujo. Langelių formatas pačiame lape dingusių nulių negrąžina.'],
            [b('Dvi eilutės vietoj vienos.'), ' Ilgo prekės pavadinimo pabaiga gali atsidurti atskiroje eilutėje, kurioje nėra kiekio.'],
            [b('Lietuviškos raidės.'), ' Ypač jei tekstas atpažintas iš nuotraukos.']
          ),
          p('Ar perkeltas sąrašas sutampa su tuo, kurį jau turite, patikrinsite ', link('nemokamu sąrašų palyginimo įrankiu', '/lt/sarasu-palyginimas'), '.'),
        ],
      },
      {
        id: 'internetiniai-konverteriai',
        heading: 'Prieš įkeliant failą į internetinį konverterį',
        blocks: [
          p('Sąskaitose, užsakymuose ir kainoraščiuose yra klientų duomenų ir kainų. Įkeldami tokį failą į internetinį konverterį ar „Google“ diską, paprastai perduodate jį kitai įmonei. Pasižiūrėkite, kas ji, kur ir kiek laiko saugo failus, o jei to nerandate, naudokite programą savo kompiuteryje.'),
          p('Plačiau apie tai rašome straipsnyje apie ', link('duomenų saugumą naudojant DI', '/blog/data-security-for-ai'), '.'),
        ],
      },
      {
        id: 'kada-konvertuoti-nebeverta',
        heading: 'Kada konvertuoti nebeverta',
        blocks: [
          p('Vienam kainoraščiui per mėnesį „Excel“ pakanka. Kai skirtingos formos užsakymus ar sąskaitas gaunate kasdien, vis tiek kaskart tenka tvarkyti stulpelius ir ieškoti savo prekių kodų.'),
          p(
            'Tada duomenis iš tokių failų gali perkelti DI, o juos patvirtina žmogus. Kaip tai vyksta, rašome puslapiuose apie ',
            link('verslo procesų automatizavimą su DI', '/services/process-automation'),
            ' ir ',
            link('gaunamų sąskaitų tikrinimą', '/services/invoice-checking'),
            '. Jei PDF failais gaunate užsakymus, gide apie ',
            link('užsakymų valdymą', '/lt/uzsakymu-valdymas'),
            ' rasite „Excel“ formą, kurią klientai gali pildyti vietoj PDF.'
          ),
        ],
      },
    ],
    faq: [
      {
        question: 'Kaip nemokamai konvertuoti PDF į „Excel“?',
        answer:
          'Jei „Windows“ kompiuteryje jau turite „Microsoft 365“, papildomai mokėti nereikia: „Excel“ lentelę iš PDF nuskaito be kitų programų. Skenuotą tekstą nemokamai atpažįsta „Google“ diskas, bet lentelės stulpeliai greičiausiai neišliks.',
      },
      {
        question: 'Kodėl „Excel“ skenuotame PDF faile nieko neranda?',
        answer:
          'Skenuotame faile yra puslapio vaizdas, o ne tekstas. Pirma reikia teksto atpažinimo (OCR). „Excel“ funkcijos „Duomenys iš paveikslėlio“ palaikomų kalbų sąraše lietuvių kalbos nėra, todėl patikrinkite ir raides, ir skaičius.',
      },
      {
        question: 'Ar galima iš karto perkelti kelis PDF failus?',
        answer: 'Taip, „Excel“ gali įkelti visus vieno aplanko failus. Visų failų lentelėse turi būti tie patys stulpeliai ir antraštės.',
      },
    ],
    sources: [
      { title: 'Duomenų importas iš duomenų šaltinių, „Microsoft“', url: XL_IMPORT },
      { title: 'Duomenų šaltiniai „Excel“ versijose, „Microsoft“', url: XL_SOURCES },
      { title: 'PDF jungtis, „Power Query“ dokumentacija, „Microsoft“ (anglų kalba)', url: PQ_PDF },
      { title: 'Duomenų įterpimas iš paveikslėlio, „Microsoft“', url: XL_PICTURE },
      { title: 'PDF ir nuotraukų pavertimas tekstu, „Google“ disko pagalba (anglų kalba)', url: GDRIVE },
    ],
    cta: {
      id: 'pdf-kiekviena-diena',
      heading: 'PDF lenteles į sistemą perkeliate kiekvieną dieną?',
      text: `Per 30 minučių pokalbį papasakosite, kokius failus gaunate, o mes pasakysime, ar užtenka „Excel“, ar šį darbą verta automatizuoti. ${FREE_RULE}`,
    },
  },
};
