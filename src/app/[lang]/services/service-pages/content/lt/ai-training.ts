import type { ServicePageContent } from '../../types';

/**
 * Lithuanian text of /services/ai-training?lang=lt, written on 18 Dec 2026, Lithuanian first, and revised the same day
 * after the Lithuanian, legal and editor checks. The training facts are the owner's of 18 Dec (trainer, live online by
 * video call, the two formats, the four topics); every other fact is one the site already states, most of it in the
 * same words (the AI Act section from the working with AI and AI use policy posts, the processor sentence from the
 * other service pages). No prices, dates, language of delivery, group size, tools, materials, certificates or promised
 * results: the format list, the steps and "Ką gausite iš mokymų" take those once the owner gives them.
 */
const content: ServicePageContent = {
  slug: 'ai-training',
  lang: 'lt',
  h1: 'Dirbtinio intelekto mokymai įmonėms: darbuotojams, vadovams ir komandoms',
  metaTitle: 'Dirbtinio intelekto mokymai įmonėms ir vadovams',
  metaDescription: 'Dirbtinio intelekto mokymai įmonėms gyvai nuotoliu: saugus DI naudojimas, įmonės DI taisyklės, DI vadovams ir praktika. Trukmė: 2 valandos arba pusė dienos.',
  primaryKeyword: 'dirbtinio intelekto mokymai įmonėms',
  intro: [
    [
      'Dirbtinio intelekto (DI, angl. AI) mokymus įmonėms veda Mantas Maxwell Brasiunas, Maxwell Software Solutions įkūrėjas ir DI programinės įrangos inžinierius. Aptariame, kaip saugiai naudoti DI darbe, kaip sudaryti įmonės DI naudojimo taisykles ir kur DI atsiperka, o praktinėje dalyje dirbame su vienos jūsų komandos užduotimis. Mokymai vyksta gyvai nuotoliu, vaizdo skambučiu, dviem formatais:',
    ],
  ],
  introList: [
    [{ strong: 'DI mokymai visiems darbuotojams:' }, ' 2 valandų užsiėmimas.'],
    [{ strong: 'Dirbtuvės vadovams arba vienai komandai:' }, ' pusės dienos užsiėmimas.'],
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
              ' Aptariame, kuris formatas jums tinka, kiek žmonių dalyvautų ir kokiais DI įrankiais jie naudojasi.',
            ],
            [
              { strong: 'Rašytinis pasiūlymas.' },
              ' Raštu pateikiame darbų apimtį ir kainą, o mokamus darbus pradedame tik jums sutikus.',
            ],
            [
              { strong: 'Konfidencialumo sutartis.' },
              ' Jei praktikoje naudojami tikri dokumentai, pirmiausia ją pasirašome.',
            ],
            [
              { strong: 'Mokymai.' },
              ' ',
              { link: 'Mantas Maxwell Brasiunas', href: '/about' },
              ', įkūrėjas ir DI programinės įrangos inžinierius, juos veda gyvai nuotoliu, vaizdo skambučiu, jūsų pasirinktu formatu.',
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
            'Pagal ES Dirbtinio intelekto akto (DI akto) 4 straipsnį patys mokymai nėra privalomi, o jų apskaita nenustatyta, tačiau DI sistemų tiekėjai ir diegėjai turi imtis priemonių, padedančių ugdyti darbuotojų ',
            { link: 'raštingumą DI srityje', href: '/ai-glossary#ai-literacy' },
            '. Europos Komisija nurodo, kad ši pareiga taikoma net įmonei, kurios darbuotojai ChatGPT naudoja reklamos tekstams rašyti ar vertimams.',
          ],
        },
        {
          type: 'p',
          content: [
            'Po 2026 m. liepos pakeitimo jie turi imtis priemonių, kurios padėtų ugdyti darbuotojų raštingumą DI srityje, tačiau konkretaus lygio garantuoti neprivalo. Europos Komisija nurodo, kad sertifikato nereikia, o mokymų apskaitą organizacija gali tvarkyti pati. Šios pareigos vykdymą nacionalinės institucijos prižiūri nuo 2026 m. rugpjūčio 2 d. (2026 m. gruodžio duomenimis).',
          ],
        },
        {
          type: 'p',
          content: [
            'Mokymai yra geroji praktika: juos rengti pataria Ryšių reguliavimo tarnyba (RRT), o NKSC siūlo kartoti bent kartą per metus. Mūsų DI naudojimo tvarkos šablono 7 taisyklė numato, kad darbuotojas, prieš pradėdamas naudoti DI įrankius, dalyvauja trumpuose mokymuose apie DI naudojimo tvarką, būdingas DI klaidas ir duomenų taisykles, o mokymai rengiami bent kartą per metus ir dalyvavimas registruojamas. Gera pradžia: trumpi praktiniai mokymai, pritaikyti jūsų užduotims, įrankiams ir duomenų naudojimo taisyklėms.',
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
          content: ['Aptariame:'],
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
            'Šioje temoje aptariame, kaip sudaryti jūsų įmonės DI taisykles pagal mūsų nemokamą ',
            { link: 'DI naudojimo tvarkos šabloną', href: '/blog/ai-use-policy' },
            '. Šabloną sudaro dešimt taisyklių su pavyzdžiais; jį galima nusikopijuoti arba atsisiųsti kaip Word failą ir pritaikyti savo įmonei. Taisyklės apima leidžiamus įrankius, duomenis, rezultatų tikrinimą, tik žmogaus priimamus sprendimus, mokymus ir incidentus. Tai pavyzdinis tekstas, o ne teisinė konsultacija, todėl prieš tvirtindami parodykite jį teisininkui ar duomenų apsaugos pareigūnui.',
          ],
        },
        {
          type: 'p',
          content: [
            'Aptariame ir tai, kaip informuoti darbo tarybą. Jei įmonėje vidutiniškai dirba 20 ar daugiau darbuotojų, apie DI naudojimo tvarką darbo tarybą informuokite likus ne mažiau kaip 10 darbo dienų iki planuojamo jos tvirtinimo, o jei ji to pareikalauja, su ja konsultuokitės (Darbo kodekso 206 straipsnis). Tokiu atveju nuo informavimo iki tvarkos tvirtinimo numatykite apie mėnesį.',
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
          content: ['Vadovams: kur DI atsiperka, kaip pradėti ir kokias sąnaudas bei rizikas reikia įvertinti.'],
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
            'Praktinėje dalyje dirbame su vienos jūsų komandos užduotimis, pavyzdžiui, buhalterijos ar dokumentų tvarkymo. Pirmiausia pasirašome konfidencialumo sutartį ir tik tada dirbame su tikrais dokumentais. Jei dokumentuose yra asmens duomenų, kurių užduočiai nereikia, užtamsinkite juos prieš pateikdami. Kai tvarkome asmens duomenis jūsų vardu, veikiame kaip jūsų duomenų tvarkytojas pagal duomenų tvarkymo sutartį (BDAR 28 straipsnis).',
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
            ['Mūsų nemokamą DI naudojimo tvarkos šabloną: Word failą su dešimčia taisyklių ir pavyzdžiais, kurį galite pritaikyti savo įmonei.'],
            [
              { link: 'Darbo tarybos informavimo ir konsultavimosi žingsnius', href: '/blog/ai-use-policy#pries-tvarkai-isigaliojant-lietuvoje-darbo-taryba-ir-paskelbimas' },
              ' Lietuvoje su terminais, įskaitant tai, ką daryti, jei darbo tarybos nėra.',
            ],
            ['Praktiką su vienos jūsų komandos užduotimis, pavyzdžiui, buhalterijos ar dokumentų tvarkymo.'],
          ],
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
        answer: 'Siūlome du formatus: 2 valandų užsiėmimą visiems darbuotojams ir pusės dienos dirbtuves vadovams arba vienai komandai.',
      },
      {
        question: 'Ar DI mokymai vyksta nuotoliu?',
        answer: 'Taip. Mokymai vyksta gyvai nuotoliu, vaizdo skambučiu, todėl vizitų nereikia.',
      },
      {
        question: 'Ar rengiate DI mokymus vadovams?',
        answer: 'Taip. Pusės dienos dirbtuvės skirtos vadovams arba vienai komandai.',
      },
      {
        question: 'Ar DI gali suklysti?',
        answer: 'Gali, todėl mokymuose aptariame, kaip patikrinti DI atsakymus. Mūsų DI naudojimo tvarkos šablone nurodyta: už DI parengtą rezultatą atsako jį naudojantis darbuotojas, todėl faktus ir skaičius jis patikrina pagal pirminį šaltinį.',
      },
      {
        question: 'Ar pagal ES DI aktą DI mokymai darbuotojams privalomi?',
        answer: 'Pagal ES Dirbtinio intelekto akto (DI akto) 4 straipsnį patys mokymai nėra privalomi, tačiau DI sistemų tiekėjai ir diegėjai, įskaitant įmones, kurių darbuotojai darbe naudoja DI įrankius, turi imtis priemonių, padedančių ugdyti darbuotojų raštingumą DI srityje (2026 m. gruodžio duomenimis). Europos Komisija nurodo, kad sertifikato nereikia, o mokymų apskaitą organizacija gali tvarkyti pati.',
      },
      {
        question: 'Ar reikia sertifikato ir kokią mokymų apskaitą vesti?',
        answer: 'Ne. Europos Komisija nurodo, kad sertifikato nereikia, o mokymų apskaitą organizacija gali tvarkyti pati. Mūsų DI naudojimo tvarkos šablonas numato registruoti, kas dalyvavo mokymuose.',
      },
      {
        question: 'Ar padedate parengti įmonės DI naudojimo tvarką?',
        answer: 'Taip. Viena mokymų tema skirta įmonės DI naudojimo taisyklėms: aptariame, kaip jas sudaryti pagal mūsų nemokamą DI naudojimo tvarkos šabloną ir kaip informuoti darbo tarybą. Jei norite, kad taisykles nustatytume kartu su jūsų komanda, tai yra mūsų DI diegimo ir strategijos paslaugos dalis.',
      },
      {
        question: 'Kiek kainuoja DI mokymai?',
        answer: 'Mokymų kainų neskelbiame. Prieš pradėdami mokamus darbus, raštu pateikiame pasiūlymą su darbų apimtimi ir kaina, o juos pradedame tik jums sutikus. Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas.',
      },
      {
        question: 'Kaip užsisakyti DI mokymus?',
        answer: [
          'Rezervuokite ',
          { link: 'nemokamą 30 minučių pokalbį', href: '/contact' },
          ' arba parašykite adresu admin@maxwellsoftwaresolutions.com. Per pokalbį aptarsime, kuris formatas jums tinka.',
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
          ' papasakokite, kuris formatas jums tinka, kiek žmonių dalyvautų ir kokiais DI įrankiais jie naudojasi. Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas.',
        ],
      },
    ],
  },
};

export default content;
