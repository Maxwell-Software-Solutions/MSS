import type { ServicePageContent } from '../../types';

/**
 * Lithuanian text of /services/ai-training?lang=lt, written on 18 Dec 2026, Lithuanian first. The training facts are the
 * owner's of that day (trainer, live online by video call, the two formats, the four topics); every other fact is one
 * the site already states (the AI Act sentence as in the working with AI and AI use policy posts). No prices, dates,
 * language of delivery, group size, certificates or promised results.
 */
const content: ServicePageContent = {
  slug: 'ai-training',
  lang: 'lt',
  h1: 'Dirbtinio intelekto mokymai įmonėms: darbuotojams, vadovams ir komandoms',
  metaTitle: 'Dirbtinio intelekto mokymai įmonėms ir vadovams',
  metaDescription: 'Dirbtinio intelekto mokymai įmonėms gyvai nuotoliu: saugus DI naudojimas, įmonės DI taisyklės, DI vadovams ir praktika. 2 valandų arba pusės dienos formatas.',
  primaryKeyword: 'dirbtinio intelekto mokymai įmonėms',
  intro: [
    [
      'Dirbtinio intelekto (DI, angl. AI) mokymus įmonėms veda Mantas Maxwell Brasiunas, Maxwell Software Solutions įkūrėjas. Mokymai vyksta gyvai nuotoliu, vaizdo skambučiu. Siūlome du formatus: 2 valandų užsiėmimą visiems darbuotojams ir pusės dienos dirbtuves vadovams arba vienai komandai. Aptariame, kaip saugiai naudoti DI darbe, kaip sudaryti įmonės DI naudojimo taisykles ir kur DI atsiperka, o praktinėje dalyje dirbame su vienos jūsų komandos užduotimis.',
    ],
  ],
  sections: [
    {
      id: 'kaip-vyksta-mokymai',
      heading: 'Kaip vyksta mokymai',
      blocks: [
        {
          type: 'p',
          content: [
            'Mokymus veda ',
            { link: 'Mantas Maxwell Brasiunas', href: '/about' },
            ', Maxwell Software Solutions įkūrėjas. Jis yra ir mūsų ',
            { link: 'straipsnių apie DI', href: '/blog' },
            ' autorius.',
          ],
        },
        {
          type: 'p',
          content: [
            'Mokymai vyksta gyvai nuotoliu, vaizdo skambučiu, todėl vizitų nereikia. Juos galima rengti kartu su DI diegimo strategija arba atskirai. Galite rinktis vieną iš dviejų formatų:',
          ],
        },
        {
          type: 'ul',
          items: [
            [{ strong: '2 valandų užsiėmimas' }, ' visiems darbuotojams.'],
            [{ strong: 'Pusės dienos dirbtuvės' }, ' vadovams arba vienai komandai.'],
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
          content: ['Ši tema skirta kasdieniam darbui su DI įrankiais. Aptariame:'],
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
            'Pavyzdžiui, mūsų DI naudojimo tvarkos šablone nurodyta, kad slaptažodžių ir prieigos raktų į DI įrankius nekeliame niekada, o vidinę informaciją, asmens duomenis ir konfidencialią informaciją keliame tik į sąraše tam numatytus įrankius ir tik tiek, kiek reikia užduočiai.',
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
            'Šioje temoje įmonės DI naudojimo taisyklės sudaromos pagal mūsų nemokamą ',
            { link: 'DI naudojimo tvarkos šabloną', href: '/blog/ai-use-policy' },
            '. Jį sudaro dešimt taisyklių su pavyzdžiais, kurias galima nusikopijuoti arba atsisiųsti kaip Word failą ir pritaikyti savo įmonei. Taisyklės apima leidžiamus įrankius, duomenis, rezultatų tikrinimą, sprendimus, kuriuos priima tik žmogus, mokymus ir incidentus. Tai pavyzdinis tekstas, o ne teisinė konsultacija, todėl prieš tvirtindami parodykite jį teisininkui ar duomenų apsaugos pareigūnui.',
          ],
        },
        {
          type: 'p',
          content: [
            'Į šią temą įeina ir darbo tarybos informavimas. Jei įmonėje vidutiniškai dirba 20 ar daugiau darbuotojų, apie DI naudojimo tvarką darbo tarybą informuokite likus ne mažiau kaip 10 darbo dienų iki planuojamo jos tvirtinimo (Darbo kodekso 206 straipsnis).',
          ],
        },
        {
          type: 'p',
          content: [
            'DI naudojimo taisyklės taip pat yra mūsų DI diegimo ir strategijos paslaugos dalis: kartu su jūsų komanda nustatome, kas ką tvirtina, kokius duomenis galima naudoti ir kaip tikrinami rezultatai.',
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
          content: ['Vadovams skirta tema apima tris klausimus:'],
        },
        {
          type: 'ul',
          items: [
            ['Kur DI atsiperka.'],
            ['Kaip pradėti.'],
            ['Kokias sąnaudas ir rizikas reikia įvertinti.'],
          ],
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
            'Praktinėje dalyje dirbame su vienos jūsų komandos užduotimis, pavyzdžiui, buhalterijos ar dokumentų tvarkymo. Pirmiausia pasirašome konfidencialumo sutartį, tik tada dirbame su tikrais dokumentais.',
          ],
        },
        {
          type: 'p',
          content: [
            'Jei paaiškėja, kad kurį nors darbą su dokumentais verta automatizuoti, tai jau atskiras projektas, pavyzdžiui, ',
            { link: 'dokumentų tikrinimas dirbtiniu intelektu', href: '/services/document-checking' },
            '.',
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
        question: 'Kas veda DI mokymus?',
        answer: 'Mantas Maxwell Brasiunas, Maxwell Software Solutions įkūrėjas. Jis yra ir mūsų straipsnių apie DI autorius.',
      },
      {
        question: 'Ar rengiate DI mokymus vadovams?',
        answer: 'Taip. Pusės dienos dirbtuvės skirtos vadovams arba vienai komandai. Vadovams skirta tema apima tai, kur DI atsiperka, kaip pradėti ir kokias sąnaudas bei rizikas reikia įvertinti.',
      },
      {
        question: 'Ar rengiate DI mokymus buhalteriams?',
        answer: 'Taip. Praktinėje dalyje dirbame su vienos komandos užduotimis, pavyzdžiui, buhalterijos ar dokumentų tvarkymo. Pirmiausia pasirašome konfidencialumo sutartį, tik tada dirbame su tikrais dokumentais.',
      },
      {
        question: 'Ar DI gali suklysti?',
        answer: 'Gali, todėl mokymuose aptariame, kaip patikrinti DI atsakymus. Mūsų DI naudojimo tvarkos šablone nurodyta: už DI parengtą rezultatą atsako jį naudojantis darbuotojas, todėl faktus ir skaičius jis patikrina pagal pirminį šaltinį.',
      },
      {
        question: 'Ar DI mokymai darbuotojams privalomi?',
        answer: 'Pagal ES Dirbtinio intelekto akto (DI akto) 4 straipsnį patys mokymai nėra privalomi, tačiau DI sistemų tiekėjai ir diegėjai, įskaitant įmones, kurių darbuotojai darbe naudoja DI įrankius, turi imtis priemonių, padedančių ugdyti darbuotojų raštingumą DI srityje. Europos Komisija nurodo, kad sertifikato nereikia. Gera pradžia: trumpi praktiniai mokymai, pritaikyti jūsų užduotims, įrankiams ir duomenų naudojimo taisyklėms.',
      },
      {
        question: 'Ar padedate parengti įmonės DI naudojimo tvarką?',
        answer: 'Taip. Viena mokymų tema skirta įmonės DI naudojimo taisyklėms: jos sudaromos pagal mūsų nemokamą DI naudojimo tvarkos šabloną, aptariamas ir darbo tarybos informavimas. DI naudojimo taisyklės taip pat yra mūsų DI diegimo ir strategijos paslaugos dalis.',
      },
      {
        question: 'Kiek kainuoja DI mokymai?',
        answer: 'Kainoraščio neskelbiame. Prieš pradėdami mokamus darbus, raštu pateikiame pasiūlymą su darbų apimtimi ir kaina, o mokamus darbus pradedame tik jums sutikus. Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas.',
      },
      {
        question: 'Kaip užsisakyti DI mokymus?',
        answer: 'Rezervuokite nemokamą 30 minučių pokalbį arba parašykite adresu admin@maxwellsoftwaresolutions.com. Per pokalbį aptarsime, kuris formatas jums tinka.',
      },
    ],
  },
  cta: {
    id: 'aptarkite-di-mokymus-savo-imonei',
    heading: 'Aptarkite DI mokymus savo įmonei',
    blocks: [
      {
        type: 'p',
        content: [
          'Per ',
          { link: 'kontaktų puslapį', href: '/contact' },
          ' papasakokite, kuris formatas jums tinka ir kas dalyvautų mokymuose. Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas.',
        ],
      },
    ],
  },
};

export default content;
