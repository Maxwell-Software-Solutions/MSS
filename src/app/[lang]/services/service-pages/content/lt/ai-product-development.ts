import type { ServicePageContent } from '../../types';

/**
 * Lithuanian text of /services/ai-product-development?lang=lt, converted word for word on 10 Dec 2026 from the
 * reviewed Markdown marketing/seo-2026-12/content/services/ai-product-development/lt.md (front matter and body).
 */
const content: ServicePageContent = {
  slug: 'ai-product-development',
  lang: 'lt',
  h1: 'DI produktų kūrimas ir prototipai įmonėms Lietuvoje ir ES',
  metaTitle: 'DI produktų kūrimas ir prototipai Lietuvoje ir ES',
  metaDescription: 'DI produktų kūrimas įmonėms Lietuvoje ir ES: idėją per kelias savaites išbandote veikiančiu prototipu, o paleidus produktą svarbius žingsnius tvirtina žmonės.',
  primaryKeyword: 'DI produktų kūrimas',
  intro: [
    [
      'Dirbtinio intelekto (DI) produktų kūrimas paverčia produkto idėją veikiančia programine įranga: didžiaisiais kalbos modeliais (LLM) pagrįstomis funkcijomis, žinių asistentais ir DI integracijomis jūsų komandai arba klientams. Vilniuje įsikūrusi Maxwell Software Solutions tokius sprendimus kuria mažoms, vidutinėms ir didesnėms įmonėms Lietuvoje ir visoje ES. Dirbame lietuvių ir anglų kalbomis. Pirmiausia veikiantį prototipą išbandote savo duomenimis, paprastai per kelias savaites, o kai idėja pasiteisina, produktą paruošiame realiam darbui. Paleistame produkte svarbius žingsnius tvirtina vardu nurodytas žmogus.',
    ],
  ],
  sections: [
    {
      id: 'ka-kuriame',
      heading: 'Ką kuriame',
      blocks: [
        {
          type: 'p',
          content: [
            'Pradedame nuo problemos, su kuria susiduria jūsų naudotojai, o ne nuo modelio. Tipiniai sprendimai:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'Žinių asistentai' },
              ', kurie atsako į klausimus remdamiesi jūsų pačių naudojimo instrukcijomis, vidaus taisyklėmis ar informacija apie produktus; juos kuriame taikydami paieška papildytą generavimą (RAG).',
            ],
            [
              { strong: 'LLM pagrįstos funkcijos jūsų internetinėje programoje' },
              ', pavyzdžiui, paieška, santraukos ar klientams skirtų atsakymų juodraščiai.',
            ],
            [
              { strong: 'DI integracijos' },
              ', kurios jūsų produktą ar vidinius įrankius susieja su pagrindinių tiekėjų modeliais arba su atviraisiais ir vietoje veikiančiais modeliais.',
            ],
            [
              { strong: 'Turinio rengimo ir tikrinimo įrankiai' },
              ', kurie parengia ir patikrina komercinius pasiūlymus, produktų aprašymus ar atsakymus, o žmogus juos patvirtina.',
            ],
            [
              { strong: 'Prototipai ir pirmosios versijos (MVP)' },
              ', kuriais nauja idėja išbandoma su tikrais naudotojais ir realiais duomenimis dar prieš kuriant visą produktą.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Įprastas kodas atlieka žingsnius, kuriems galioja nustatytos taisyklės, o DI patikime tik tuos, kuriuose reikia įvertinti ir nuspręsti.',
          ],
        },
      ],
    },
    {
      id: 'kaip-vyksta-di-produktu-kurimas',
      heading: 'Kaip vyksta DI produktų kūrimas',
      blocks: [
        {
          type: 'ol',
          items: [
            [
              { strong: 'Randame, kur pritaikyti DI.' },
              ' Dirbtuvės su jūsų komanda, duomenų ir sistemų apžvalga bei atrinktų produkto idėjų ar funkcijų sąrašas, surikiuotas pagal vertę ir įgyvendinimui reikalingas pastangas.',
            ],
            [
              { strong: 'Prototipu patikriname idėją.' },
              ' Veikiantis prototipas, naudojantis jūsų duomenis ir išbandytas su tikrais naudotojais. Tik tada nusprendžiate, ar kurti visą produktą.',
            ],
            [
              { strong: 'Paruošiame realiam darbui.' },
              ' Integracija su jūsų sistemomis, testai ir vertinimo rinkiniai, stebėsena, diegimas etapais, funkcijų jungikliai ir žmogaus patvirtinimas ten, kur jo reikia.',
            ],
            [
              { strong: 'Perduodame ir tobuliname.' },
              ' Dokumentacija ir jūsų komandos mokymai bei rezultatų matavimai, padedantys nuspręsti, ką kurti toliau.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Prieš pradėdami mokamus darbus, raštu pateikiame pasiūlymą su darbų apimtimi ir kaina.',
          ],
        },
      ],
    },
    {
      id: 'ka-gausite',
      heading: 'Ką gausite',
      blocks: [
        {
          type: 'ul',
          items: [
            [
              'Veikiantis prototipas su jūsų duomenimis, išbandytas su tikrais naudotojais.',
            ],
            [
              'Paleistas ir su jūsų sistemomis susietas DI produktas ar funkcija, su patvirtinimo etapais ten, kur reikia žmogaus sprendimo.',
            ],
            [
              'Jūsų DI funkcijų vertinimo rinkiniai: modelio ir užklausų pakeitimus prieš paleidimą tikriname kaip ir bet kurį kitą kodą.',
            ],
            [
              'Kokybės, delsos ir sąnaudų stebėsena, žurnalai ir sekimo įrašai, iš kurių matyti kiekvienas DI žingsnis.',
            ],
            ['Dokumentacija ir jūsų komandos mokymai.'],
            ['Priežiūra ir tobulinimas po paleidimo, jei to pageidaujate.'],
          ],
        },
      ],
    },
    {
      id: 'kur-tinka-di-produktai',
      heading: 'Kur tinka DI produktai',
      blocks: [
        {
          type: 'p',
          content: [
            'DI produktai padeda ten, kur daug laiko užima informacijos paieška, skaitymas ar rašymas, o rezultatą gali patikrinti žmogus. Tipinės sritys:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'Produktų komandos:' },
              ' nauja DI funkcija internetinėje programoje ar klientų portale.',
            ],
            [
              { strong: 'Klientų aptarnavimas:' },
              ' atsakymai į pasikartojančius klausimus remiantis naudojimo instrukcijomis, vidaus taisyklėmis ir informacija apie produktus.',
            ],
            [
              { strong: 'Įmonės žinios:' },
              ' kai informacija išsibarsčiusi po įvairius dokumentus ir bendrinamus diskus, asistentas padeda darbuotojams rasti atsakymus.',
            ],
            [
              { strong: 'Pardavimai ir rinkodara:' },
              ' komerciniai pasiūlymai, aprašymai ir atsakymai, kuriuos parengia DI, o patvirtina žmogus.',
            ],
          ],
        },
        { type: 'p', content: ['Svarbiau ne sritis, o aiški produkto idėja.'] },
      ],
    },
    {
      id: 'duomenys-ir-saugumas',
      heading: 'Duomenys ir saugumas',
      blocks: [
        {
          type: 'ul',
          items: [
            [
              'Kontrolę išlaiko žmonės: svarbius žingsnius tvirtina vardu nurodytas žmogus, o kiekvienas DI veiksmas įrašomas į žurnalą.',
            ],
            [
              'Prieš gaudami kodą ar duomenis, pasirašome konfidencialumo sutartį ir prašome tik tos prieigos, kurios reikia užduočiai: kai darbas leidžia, tik skaitymo prieigos arba išvalytų duomenų eksporto.',
            ],
            [
              'Slaptažodžių, raktų ir prieigos žetonų nelaikome šaltinio kode ir nesiunčiame el. paštu.',
            ],
            [
              'Kai tvarkome asmens duomenis jūsų vardu, veikiame kaip jūsų duomenų tvarkytojas pagal duomenų tvarkymo sutartį, numatytą Bendrojo duomenų apsaugos reglamento (BDAR) 28 straipsnyje.',
            ],
            [
              'Kai duomenys turi likti jūsų įmonėje, produktas gali naudoti atviruosius modelius, veikiančius jūsų infrastruktūroje.',
            ],
            [
              'Projektui pasibaigus jūsų medžiagą ištriname arba grąžiname, kaip pasirinksite, išskyrus tai, ką privalome saugoti pagal teisės aktus.',
            ],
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
              { link: 'Individualūs DI sprendimai įmonėms', href: '/services/custom-ai-solutions' },
              ': DI sprendimas, sukurtas vienai konkrečiai verslo problemai spręsti.',
            ],
            [
              { link: 'DI agentų kūrimas verslui', href: '/services/ai-agents' },
              ': agentai, kurie skaito informaciją, priima sprendimus ir atlieka veiksmus jūsų CRM, ERP, dokumentų ir užklausų valdymo sistemose.',
            ],
            [
              { link: 'DI diegimas įmonėje: strategija ir mokymai', href: '/services/ai-strategy' },
              ': padedame pasirinkti, kurią idėją įgyvendinti pirmiausia, parengiame veiksmų planą ir mokome jūsų komandą.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Peržiūrėkite ',
            { link: 'visas mūsų paslaugas', href: '/services' },
            ', nuo procesų automatizavimo ir dokumentų tikrinimo iki programinės įrangos inžinerijos, arba ',
            { link: 'susisiekite su mumis', href: '/contact' },
            '. Daugiau skaitykite straipsniuose apie ',
            { link: 'tinkamą kontekstą dirbtiniam intelektui', href: '/blog/ai-context-engineering' },
            ' ir ',
            { link: 'veikiančių DI sistemų stebėseną', href: '/blog/datadog-ai-security-monitoring' },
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
        question: 'Kiek laiko trunka DI prototipo kūrimas?',
        answer: 'Pirmąjį veikiantį prototipą su jūsų duomenimis paprastai parengiame per kelias savaites, o aiškiai apibrėžtą prototipą galima sukurti ir per fiksuotą dviejų savaičių sprintą. Kiek truks viso produkto kūrimas, priklauso nuo to, su kiek sistemų jis bus susietas. Etapus ir terminus suderiname rašytiniame pasiūlyme.',
      },
      {
        question: 'Kiek kainuoja DI produkto kūrimas?',
        answer: 'Kaina priklauso nuo darbų apimties: su kiek sistemų produktas bus susietas, kokius duomenis jis apdoros ir kiek naujo reikės sukurti. Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas. Pavyzdinį rinkinį gali sudaryti keli tipiniai dokumentai ar klausimai, kuriuos apdorotų produktas. Prieš pradėdami mokamus darbus, raštu pateikiame pasiūlymą su darbų apimtimi ir kaina.',
      },
      {
        question: 'Ar galite mūsų jau naudojamą programinę įrangą papildyti DI funkcijomis?',
        answer: 'Taip. Ne tik kuriame naujus produktus, bet ir papildome DI funkcijomis jau naudojamą programinę įrangą, pavyzdžiui, jūsų internetinę programą. Tokiu atveju pirmasis žingsnis gali apimti kodo ir pasirengimo diegti DI auditą: jis parodo, ką sutvarkyti prieš diegiant DI.',
      },
      {
        question: 'Kokius DI modelius naudojate ir ar mūsų duomenys gali likti įmonėje?',
        answer: 'Naudojame pagrindinių tiekėjų modelius arba, kai duomenys turi likti jūsų įmonėje, atviruosius modelius, veikiančius jūsų infrastruktūroje. Kiekvienam žingsniui modelį parenkame pagal tai, kaip jis iš tiesų veikia, o ne pagal populiarumą: savo pačių darbui naudojame vidinę platformą, kuri užduotis paskirsto keliems modeliams ir patikrina rezultatus.',
      },
      {
        question: 'Kas kontroliuoja, ką atlieka DI?',
        answer: 'Jūsų žmonės. DI gali suklysti, todėl pats nieko svarbaus netvirtina: tai daro vardu nurodytas žmogus, o kiekvienas veiksmas įrašomas į žurnalą. Prieš paleidimą DI funkcijas tikriname vertinimo rinkiniais, kaip ir bet kurį kitą kodą.',
      },
    ],
  },
  cta: {
    id: 'pradekite-nuo-vienos-produkto-idejos',
    heading: 'Pradėkite nuo vienos produkto idėjos',
    blocks: [
      {
        type: 'p',
        content: [
          'Papasakokite ',
          { link: 'kontaktų puslapyje', href: '/contact' },
          ', kokį produktą ar funkciją norėtumėte sukurti, o per pirmąjį pokalbį aptarsime jūsų tikslus, bendradarbiavimo galimybes ir greičiausią kelią iki veikiančio prototipo. Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas.',
        ],
      },
    ],
  },
};

export default content;
