import type { ServicePageContent } from '../../types';

/**
 * Lithuanian text of /services/ai-training?lang=lt, written on 18 Dec 2026, Lithuanian first, and revised the same day
 * after three rounds of Lithuanian, legal and editor checks. The training facts are the owner's of 18 Dec: trainer,
 * live online on the client's own video platform, Lithuanian or English, the three formats and what each covers, no
 * fixed group size, the tools, the slides, template and attendance list, no recording unless agreed, and only the
 * first call free on this page (training has no sample set or pilot). Every other fact is one the site already states,
 * most of it in the same words. No prices, dates or lead time, no promised results, and the attendance list is never
 * called a legal requirement.
 */
const content: ServicePageContent = {
  slug: 'ai-training',
  lang: 'lt',
  h1: 'Dirbtinio intelekto mokymai įmonėms: darbuotojams, vadovams ir komandoms',
  metaTitle: 'Dirbtinio intelekto mokymai įmonėms ir vadovams',
  metaDescription: 'Dirbtinio intelekto (AI) mokymai įmonėms nuotoliu, realiuoju laiku: saugus naudojimas, įmonės taisyklės, DI vadovams ir praktika. 2 valandos arba pusė dienos.',
  primaryKeyword: 'dirbtinio intelekto mokymai įmonėms',
  intro: [
    [
      'Dirbtinio intelekto (DI, angl. AI) mokymus įmonėms veda Mantas Maxwell Brasiunas, vienas iš Maxwell Software Solutions įkūrėjų ir DI programinės įrangos inžinierius. Mokymai vyksta gyvai nuotoliu, vaizdo skambučiu, lietuvių arba anglų kalba, šiais formatais:',
    ],
  ],
  introList: [
    [
      { strong: 'DI mokymai visiems darbuotojams:' },
      ' 2 valandų užsiėmimas apie saugų DI naudojimą darbe ir apie tai, ką darbuotojams reiškia jūsų įmonės DI taisyklės.',
    ],
    [
      { strong: 'Dirbtuvės vadovams:' },
      ' pusės dienos užsiėmimas. Aptariame, kur DI atsiperka, kaip pradėti ir kokias sąnaudas bei rizikas reikia įvertinti. Kartu rengiame jūsų įmonės DI taisykles pagal mūsų šabloną ir aptariame, kaip informuoti darbo tarybą ir su ja konsultuotis.',
    ],
    [
      { strong: 'Dirbtuvės vienai komandai:' },
      ' pusės dienos praktika su tos komandos užduotimis, pavyzdžiui, buhalterijos ar dokumentų tvarkymo.',
    ],
  ],
  sections: [
    {
      id: 'kaip-vyksta-mokymai',
      heading: 'Kaip vyksta mokymai',
      blocks: [
        {
          type: 'ol',
          items: [
            [
              { strong: 'Nemokamas 30 minučių pokalbis.' },
              ' Aptariame, kuris formatas ir kuri kalba jums tinka, kiek žmonių dalyvautų ir kokiais DI įrankiais jie naudojasi.',
            ],
            [
              { strong: 'Rašytinis pasiūlymas.' },
              ' Raštu pateikiame darbų apimtį ir kainą, o mokamus darbus pradedame tik jums sutikus.',
            ],
            [
              { strong: 'Konfidencialumo sutartis.' },
              ' Jei dirbtuvėse vienai komandai naudojami tikri dokumentai, pirmiausia pasirašome šią sutartį.',
            ],
            [
              { strong: 'Mokymai.' },
              ' ',
              { link: 'Mantas Maxwell Brasiunas', href: '/about' },
              ', įkūrėjas ir DI programinės įrangos inžinierius, juos veda gyvai nuotoliu, per jūsų naudojamą vaizdo skambučių platformą, jūsų pasirinktu formatu.',
            ],
          ],
        },
      ],
    },
    {
      id: 'rastingumas-di-srityje-ir-di-aktas',
      heading: 'Raštingumas DI srityje ir DI aktas',
      blocks: [
        {
          type: 'p',
          content: [
            'Nuo 2025 m. vasario 2 d. ES Dirbtinio intelekto akto (DI akto) 4 straipsnis reikalauja, kad DI sistemų tiekėjai ir diegėjai, įskaitant įmones, kurių darbuotojai darbe naudoja DI įrankius, imtųsi priemonių, susijusių su ',
            { link: 'raštingumu DI srityje', href: '/ai-glossary#ai-literacy' },
            '. Po 2026 m. liepos pakeitimo tiekėjai ir diegėjai neprivalo garantuoti konkretaus raštingumo lygio. Patys mokymai nėra privalomi, o jų apskaita nenustatyta.',
          ],
        },
        {
          type: 'p',
          content: [
            { link: 'Europos Komisija', href: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers' },
            ' nurodo, kad pareiga rūpintis raštingumu DI srityje taikoma net įmonei, kurios darbuotojai ChatGPT naudoja reklamos tekstams rašyti ar vertimams, kad sertifikato nereikia ir kad mokymų apskaitą organizacija gali tvarkyti pati. Komisija taip pat nurodo, kad šios pareigos laikymąsi nuo 2026 m. rugpjūčio 2 d. prižiūri ir užtikrina nacionalinės rinkos priežiūros institucijos. Lietuvos ',
            { link: 'įstatyme Nr. XV-1250', href: 'https://www.e-tar.lt/portal/lt/legalAct/e2429c72e1c111f1ab45d33e859b1b3f' },
            ', galiojančiame nuo 2026 m. gruodžio 1 d., rinkos priežiūros institucijos išvardytos, bet nenurodyta, kuri iš jų prižiūri šios pareigos laikymąsi. Pareiga vis tiek galioja, o kiekvienas, turintis pagrindo manyti, kad DI aktas pažeistas, gali pateikti skundą rinkos priežiūros institucijai (įstatymo 14 straipsnis). Ar už pareigos nesilaikymą gresia bauda, paaiškiname straipsnyje „',
            { link: 'DI aktas įmonėms: ką tikrai reikia padaryti', href: '/blog/ai-act-for-companies' },
            '“.',
          ],
        },
        {
          type: 'p',
          content: [
            'Mokymai yra geroji praktika: juos rengti pataria ',
            { link: 'Ryšių reguliavimo tarnyba (RRT)', href: 'https://rrt.lt/veiklos-sritys/skaitmenine-erdve/di-informacija/di-veiklos-vykdytojams' },
            ', o ',
            { link: 'Nacionalinis kibernetinio saugumo centras (NKSC)', href: 'https://www.nksc.lt/doc/biuleteniai/R7-leidinys.pdf' },
            ' siūlo kartoti bent kartą per metus. Mūsų DI naudojimo tvarkos šablono 7 taisyklė numato, kad darbuotojas, prieš pradėdamas naudoti DI įrankius, dalyvauja trumpuose mokymuose apie DI naudojimo tvarką, būdingas DI klaidas ir duomenų taisykles, o mokymai rengiami bent kartą per metus ir dalyvavimas registruojamas. Gera pradžia: trumpi praktiniai mokymai, pritaikyti jūsų užduotims, įrankiams ir duomenų naudojimo taisyklėms.',
          ],
        },
      ],
    },
    {
      id: 'saugus-di-naudojimas-darbe',
      heading: 'Saugus DI naudojimas darbe',
      blocks: [
        {
          type: 'p',
          content: [
            'Dirbame su DI įrankiais, kuriuos jūsų įmonė naudoja arba yra patvirtinusi, pavyzdžiui, ChatGPT, Microsoft Copilot ar Gemini. Per 2 valandų užsiėmimą visiems darbuotojams aptariame:',
          ],
        },
        {
          type: 'ul',
          items: [
            ['Ką DI įrankiai gali ir ko negali.'],
            ['Kaip patikrinti jų atsakymus.'],
            ['Kokių duomenų į juos niekada nekelti.'],
          ],
        },
        {
          type: 'p',
          content: [
            'Pavyzdžiui, mūsų DI naudojimo tvarkos šablone nurodyta, kad darbuotojai slaptažodžių ir prieigos raktų į DI įrankius niekada nekelia, o vidinę informaciją, asmens duomenis ir konfidencialią informaciją kelia tik į leidžiamų DI įrankių sąraše tam numatytus įrankius ir tik tiek, kiek reikia užduočiai.',
          ],
        },
        {
          type: 'p',
          content: [
            'Tinklaraštyje plačiau rašome apie tai, ',
            { link: 'kaip naudoti DI darbe', href: '/blog/working-with-ai' },
            ', ir apie ',
            { link: 'duomenų saugumą naudojant DI', href: '/blog/data-security-for-ai' },
            '.',
          ],
        },
      ],
    },
    {
      id: 'imones-di-naudojimo-taisykles',
      heading: 'Įmonės DI naudojimo taisyklės',
      blocks: [
        {
          type: 'p',
          content: [
            'Per 2 valandų užsiėmimą darbuotojai sužino, ką jiems reiškia jūsų įmonės DI taisyklės, o jei taisyklių dar neturite, susipažįsta su mūsų nemokamo ',
            { link: 'DI naudojimo tvarkos šablono', href: '/blog/ai-use-policy' },
            ' taisyklėmis. Dirbtuvėse vadovams kartu rengiame jūsų įmonės DI taisykles pagal šabloną ir aptariame, kaip informuoti darbo tarybą ir su ja konsultuotis.',
          ],
        },
        {
          type: 'p',
          content: [
            'Šabloną sudaro dešimt taisyklių su pavyzdžiais; jį galima nusikopijuoti arba atsisiųsti kaip Word failą ir pritaikyti savo įmonei. Taisyklės apima leidžiamus įrankius, duomenis, rezultatų tikrinimą, tik žmogaus priimamus sprendimus, mokymus ir incidentus. Tai pavyzdinis tekstas, o ne teisinė konsultacija, todėl prieš tvirtindami parodykite jį teisininkui ar duomenų apsaugos pareigūnui.',
          ],
        },
        {
          type: 'p',
          content: [
            'Jei įmonėje vidutiniškai dirba 20 ar daugiau darbuotojų, apie DI naudojimo tvarką darbo tarybą informuokite likus ne mažiau kaip 10 darbo dienų iki planuojamo jos tvirtinimo, o jei taryba to pareikalauja, su ja konsultuokitės (Darbo kodekso 206 straipsnis). Tokiu atveju nuo informavimo iki tvarkos tvirtinimo numatykite apie mėnesį. ',
            { link: 'Darbo tarybos informavimo ir konsultavimosi žingsnius', href: '/blog/ai-use-policy#pries-tvarkai-isigaliojant-lietuvoje-darbo-taryba-ir-paskelbimas' },
            ' Lietuvoje su terminais, įskaitant tai, ką daryti, jei darbo tarybos nėra, rasite straipsnyje apie DI naudojimo tvarką.',
          ],
        },
      ],
    },
    {
      id: 'di-vadovams-kur-di-atsiperka-ir-kaip-pradeti',
      heading: 'DI vadovams: kur DI atsiperka ir kaip pradėti',
      blocks: [
        {
          type: 'p',
          content: ['Dirbtuvėse vadovams aptariame, kur DI atsiperka, kaip pradėti ir kokias sąnaudas bei rizikas reikia įvertinti.'],
        },
        {
          type: 'p',
          content: [
            'DI pritaikymų galima rasti bet kuriame skyriuje, pavyzdžiui, pirkimų, finansų, pardavimų, klientų aptarnavimo, logistikos ar kokybės kontrolės. Mūsų patarimas: pradėkite nuo vieno DI pritaikymo, įsitikinkite jo verte, tada plėskite DI naudojimą.',
          ],
        },
        {
          type: 'p',
          content: [
            'Kai reikia išsamesnio plano, kitas žingsnis gali būti ',
            { link: 'DI diegimo strategija', href: '/services/ai-strategy' },
            ': DI taikymo galimybių sąrašas, surikiuotas pagal vertę ir reikalingas pastangas, duomenų ir sistemų pasirengimo įvertinimas ir veiksmų planas.',
          ],
        },
      ],
    },
    {
      id: 'praktika-su-jusu-komandos-uzduotimis',
      heading: 'Praktika su jūsų komandos užduotimis',
      blocks: [
        {
          type: 'p',
          content: [
            'Pusės dienos dirbtuvėse vienai komandai dirbame su tos komandos užduotimis, pavyzdžiui, buhalterijos ar dokumentų tvarkymo. Pirmiausia pasirašome konfidencialumo sutartį ir tik tada dirbame su tikrais dokumentais. Jei dokumentuose yra asmens duomenų, kurių užduočiai nereikia, užtamsinkite juos prieš pateikdami. Kai tvarkome asmens duomenis jūsų vardu, veikiame kaip jūsų duomenų tvarkytojas pagal duomenų tvarkymo sutartį (BDAR 28 straipsnis).',
          ],
        },
      ],
    },
    {
      id: 'ka-gausite-is-mokymu',
      heading: 'Ką gausite iš mokymų',
      blocks: [
        {
          type: 'ul',
          items: [
            ['Dalyviai gauna mokymų skaidres ir mūsų DI naudojimo tvarkos šabloną Word failu.'],
            ['Jūsų įmonė gauna dalyvių sąrašą, kuriuo gali parodyti, kad ėmėsi priemonių raštingumui DI srityje ugdyti.'],
          ],
        },
        {
          type: 'p',
          content: ['Mokymų neįrašome, nebent iš anksto susitariame kitaip ir apie įrašymą prieš pradžią informuojami visi dalyviai.'],
        },
      ],
    },
    {
      id: 'kada-verta-rinktis-di-mokymus',
      heading: 'Kada verta rinktis DI mokymus',
      blocks: [
        {
          type: 'p',
          content: [
            'Mokymai tinka, kai darbuotojai jau patys naudojasi DI įrankiais ir norite bendrų taisyklių, kai ruošiatės patvirtinti leidžiamų DI įrankių sąrašą ar DI naudojimo tvarką arba kai viena komanda, pavyzdžiui, buhalterija, nori išbandyti DI savo darbe. Juos galima užsakyti atskirai arba kartu su DI diegimo strategija.',
          ],
        },
      ],
    },
    {
      id: 'susijusios-paslaugos',
      heading: 'Susijusios paslaugos',
      blocks: [
        {
          type: 'ul',
          items: [
            [
              { link: 'Dirbtinio intelekto diegimas įmonėje', href: '/services/ai-strategy' },
              ': DI taikymo galimybių sąrašas, pasirengimo įvertinimas, veiksmų planas ir DI naudojimo taisyklės.',
            ],
            [
              { link: 'Dokumentų tikrinimas dirbtiniu intelektu', href: '/services/document-checking' },
              ': DI sutikrina sąskaitas su važtaraščiais, sutartimis ar jūsų sąrašais, o kiekvieną pažymėtą eilutę patvirtina arba atmeta vardu nurodytas žmogus.',
            ],
            [
              { link: 'Verslo procesų automatizavimas su DI', href: '/services/process-automation' },
              ': pasikartojantys biuro procesai, automatizuojami po vieną.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Peržiūrėkite ',
            { link: 'visas mūsų paslaugas', href: '/services' },
            ' arba ',
            { link: 'susisiekite su mumis', href: '/contact' },
            '. Tinklaraštyje rašome ir apie ',
            { link: 'DI naudojimą Lietuvos įmonėse', href: '/blog/ai-adoption-lithuania' },
            ', o pagrindinių DI terminų paaiškinimus rasite ',
            { link: 'DI terminų žodyne', href: '/ai-glossary' },
            '.',
          ],
        },
      ],
    },
  ],
  faq: {
    heading: 'DUK',
    items: [
      {
        question: 'Kiek trunka DI mokymai?',
        answer: 'Siūlome tris formatus: 2 valandų užsiėmimą visiems darbuotojams, pusės dienos dirbtuves vadovams ir pusės dienos dirbtuves vienai komandai.',
      },
      {
        question: 'Kiek žmonių gali dalyvauti?',
        answer: 'Fiksuoto dalyvių skaičiaus nėra: grupės dydį suderiname per pirmąjį pokalbį. Užsiėmimą visiems darbuotojams galima pakartoti kitoms grupėms.',
      },
      {
        question: 'Ar DI mokymai vyksta nuotoliu?',
        answer: 'Taip. Mokymai vyksta gyvai nuotoliu, lietuvių arba anglų kalba, per jūsų naudojamą vaizdo skambučių platformą, todėl vizitų nereikia.',
      },
      {
        question: 'Ar rengiate DI mokymus vadovams?',
        answer: 'Taip. Pusės dienos dirbtuvėse vadovams aptariame, kur DI atsiperka, kaip pradėti ir kokias sąnaudas bei rizikas reikia įvertinti, ir kartu rengiame jūsų įmonės DI taisykles pagal mūsų šabloną.',
      },
      {
        question: 'Ar DI gali suklysti?',
        answer: 'Gali, todėl mokymuose aptariame, kaip patikrinti DI atsakymus. Mūsų DI naudojimo tvarkos šablone nurodyta: už DI parengtą rezultatą atsako jį naudojantis darbuotojas, todėl faktus ir skaičius jis patikrina pagal pirminį šaltinį.',
      },
      {
        question: 'Ar DI mokymai darbuotojams privalomi pagal ES DI aktą?',
        answer: 'Pagal ES Dirbtinio intelekto akto (DI akto) 4 straipsnį patys mokymai nėra privalomi, tačiau DI sistemų tiekėjai ir diegėjai, įskaitant įmones, kurių darbuotojai darbe naudoja DI įrankius, turi imtis priemonių, padedančių ugdyti darbuotojų raštingumą DI srityje (2026 m. gruodžio duomenimis).',
      },
      {
        question: 'Ar reikia sertifikato ir kokią mokymų apskaitą vesti?',
        answer: [
          'Ne. ',
          { link: 'Europos Komisija', href: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers' },
          ' nurodo, kad sertifikato nereikia, o mokymų apskaitą organizacija gali tvarkyti pati. Mūsų DI naudojimo tvarkos šablonas numato registruoti, kas dalyvavo mokymuose, o dalyvių sąrašą gausite iš mūsų.',
        ],
      },
      {
        question: 'Ar padedate parengti įmonės DI naudojimo tvarką?',
        answer: 'Taip. Dirbtuvėse vadovams kartu rengiame jūsų įmonės DI taisykles pagal mūsų nemokamą DI naudojimo tvarkos šabloną ir aptariame, kaip informuoti darbo tarybą bei su ja konsultuotis. DI naudojimo taisyklės taip pat yra mūsų DI diegimo ir strategijos paslaugos dalis.',
      },
      {
        question: 'Kiek kainuoja DI mokymai?',
        answer: 'Mokymų kainų neskelbiame. Prieš pradėdami mokamus darbus, raštu pateikiame pasiūlymą su darbų apimtimi ir kaina, o juos pradedame tik jums sutikus. Pirmas pokalbis nemokamas.',
      },
      {
        question: 'Kaip užsisakyti DI mokymus?',
        answer: [
          'Rezervuokite ',
          { link: 'nemokamą 30 minučių pokalbį', href: '/contact' },
          ' arba parašykite adresu admin@maxwellsoftwaresolutions.com. Per pokalbį aptarsime, kuris formatas ir kuri kalba jums tinka.',
        ],
      },
    ],
  },
  cta: {
    id: 'pradekite-nuo-vieno-uzsiemimo',
    heading: 'Pradėkite nuo vieno užsiėmimo',
    blocks: [
      {
        type: 'p',
        content: [
          'Per ',
          { link: 'kontaktų puslapį', href: '/contact' },
          ' papasakokite, kuris formatas ir kuri kalba jums tinka, kiek žmonių dalyvautų ir kokiais DI įrankiais jie naudojasi. Pirmas pokalbis nemokamas.',
        ],
      },
    ],
  },
};

export default content;
