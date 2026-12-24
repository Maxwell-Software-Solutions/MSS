import type { ServicePageContent } from '../../types';

/**
 * Lithuanian text of /services/process-automation?lang=lt, converted word for word on 10 Dec 2026 from the
 * reviewed Markdown marketing/seo-2026-12/content/services/process-automation/lt.md (front matter and body).
 * 18 Dec 2026: written for buyers (services title and H1, who it is for, how to start, what a pilot looks like, who
 * provides it); the post /blog/ai-business-process-automation?lang=lt answers how to do it yourself.
 */
const content: ServicePageContent = {
  slug: 'process-automation',
  lang: 'lt',
  h1: 'Verslo procesų automatizavimo su DI paslaugos įmonėms Lietuvoje ir ES',
  metaTitle: 'Verslo procesų automatizavimo paslaugos su DI',
  metaDescription: 'Verslo procesų automatizavimo su DI paslaugos Lietuvoje ir ES: mažiau rankinio darbo su el. laiškais, užsakymais ir sąskaitomis, pradedant nuo vieno proceso.',
  primaryKeyword: 'verslo procesų automatizavimo paslaugos',
  intro: [
    [
      'Dirbtinis intelektas (DI) gali paruošti kasdien pasikartojančius biuro darbus jūsų jau naudojamuose įrankiuose: perskaityti el. laiškus, suvesti užsakymus, sutikrinti sąskaitas su važtaraščiais ir parengti atsakymus į vis tas pačias užklausas. Tokias verslo procesų automatizavimo su DI paslaugas teikia Maxwell Software Solutions, DI programinės įrangos kūrimo įmonė Vilniuje. Lietuvių ir anglų kalbomis dirbame su mažomis, vidutinėmis ir didesnėmis įmonėmis Lietuvoje ir visoje ES. Siekiame, kad jūsų komandai liktų mažiau rutininio darbo, o svarbius žingsnius ir toliau tvirtintų vardu nurodytas žmogus.',
    ],
    [
      'Pirmiausia automatizuojame vieną procesą ir jį išbandome su jūsų duomenimis, o ar kurti visą sprendimą, nusprendžiate tik tada, kai rezultatai jau išmatuoti.',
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
            'Pradedame nuo vieno proceso, o kitą pridedame tada, kai pirmasis jau veikia. Tipiniai sprendimai:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'El. laiškų ir užklausų tvarkymas:' },
              ' DI perskaito gaunamus el. laiškus ir užklausas, juos surūšiuoja ir parengia atsakymų juodraščius, kuriuos išsiunčia žmogus.',
            ],
            [
              { strong: 'Užsakymų suvedimas:' },
              ' DI perskaito užsakymus iš el. laiškų, PDF dokumentų ar skenuotų failų ir paruošia juos jūsų ERP sistemoje žmogui patvirtinti.',
            ],
            [
              { strong: 'Sąskaitų sutikrinimas:' },
              ' DI palygina tiekėjų sąskaitas su užsakymais ir važtaraščiais, o rastus nesutapimus perduoda žmogui.',
            ],
            [
              { strong: 'Duomenų įvedimas iš dokumentų:' },
              ' DI perkelia duomenis iš sąskaitų, užsakymų ir kitų PDF dokumentų į jūsų apskaitos programą, ERP sistemą ar lenteles.',
            ],
            [
              { strong: 'Įrašų atnaujinimas:' },
              ' DI aiškiai nustatytose ribose atnaujina CRM ir ERP įrašus pagal naujus el. laiškus ir dokumentus.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Žingsnius, kurie visada vyksta pagal tas pačias taisykles, automatizuojame įprastomis priemonėmis, o DI pasitelkiame tik ten, kur reikia skaityti ir vertinti, pavyzdžiui, laisvos formos el. laiškus, PDF dokumentus ir skenuotus failus.',
          ],
        },
      ],
    },
    {
      id: 'kam-tinka-verslo-procesu-automatizavimas-su-di',
      heading: 'Kam tinka verslo procesų automatizavimas su DI',
      blocks: [
        {
          type: 'p',
          content: [
            'Įmonėms, kurių komandos kas savaitę daug valandų skiria tam pačiam biuro darbui: skaito el. laiškus, perrašo užsakymus ir sąskaitas, sutikrina dokumentus tarpusavyje ar perkelia duomenis iš vienos sistemos į kitą. Geriausiai tinka, kai tenkinamos trys sąlygos:',
          ],
        },
        {
          type: 'ul',
          items: [
            ['Procesas vyksta kasdien ar kas savaitę, o jūsų įmonėje už jį atsako vienas žmogus.'],
            ['Darbai prasideda nuo el. laiškų, PDF dokumentų, skenuotų failų ar lentelių.'],
            ['Rezultatą gali patikrinti žmogus, o komanda jau sutaria, kaip procesas turi vykti.'],
          ],
        },
        { type: 'p', content: ['Svarbiau ne verslo šaka, o pats procesas. Tipinės sritys:'] },
        {
          type: 'ul',
          items: [
            [
              { strong: 'Pirkimai, finansai ir apskaita:' },
              ' užsakymai, tiekėjų sąskaitos, važtaraščiai ir duomenų įvedimas.',
            ],
            [
              { strong: 'Pardavimai ir klientų aptarnavimas:' },
              ' užklausos, atsakymai ir CRM įrašų atnaujinimas.',
            ],
            [
              { strong: 'Logistika ir sandėliavimas:' },
              ' važtaraščiai, CMR ir pakavimo lapai, taip pat kitomis kalbomis.',
            ],
            [
              { strong: 'Kokybės kontrolė:' },
              ' sertifikatai ir kiti dokumentai, kurie turi atitikti užsakymą.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Jei jūsų sistemos jau keičiasi struktūrizuotais duomenimis per API, paprastesnis sprendimas gali būti įprasta integracija be DI, ir mes jums tai pasakysime.',
          ],
        },
      ],
    },
    {
      id: 'kaip-vyksta-verslo-procesu-automatizavimas-su-di',
      heading: 'Kaip vyksta verslo procesų automatizavimas su DI',
      blocks: [
        {
          type: 'ol',
          items: [
            [
              { strong: 'Randame, kur pritaikyti DI.' },
              ' Dirbtuvės su jūsų komanda, duomenų ir sistemų apžvalga bei atrinktų DI taikymo galimybių sąrašas, surikiuotas pagal vertę ir įgyvendinimui reikalingas pastangas. Sudarome proceso schemą ir išrenkame žingsnius, kuriuose DI sutaupytų daugiausia laiko.',
            ],
            [
              { strong: 'Prototipu patikriname idėją.' },
              ' Veikiantis prototipas su jūsų duomenimis, kurį išbandome kartu su būsimais naudotojais.',
            ],
            [
              { strong: 'Paruošiame realiam darbui.' },
              ' Integracija su jūsų sistemomis (el. paštu, CRM, ERP, apskaitos programa ar lentelėmis), vertinimai ir testai, stebėsena bei patvirtinimo etapai ten, kur reikia žmogaus sprendimo.',
            ],
            [
              { strong: 'Perduodame ir tobuliname.' },
              ' Mokymai sprendimu besinaudojantiems darbuotojams, dokumentacija ir išmatuoti rezultatai, padedantys nuspręsti, ką automatizuoti toliau.',
            ],
          ],
        },
      ],
    },
    {
      id: 'kaip-pradeti',
      heading: 'Kaip pradėti',
      blocks: [
        {
          type: 'ol',
          items: [
            [
              { strong: '30 minučių pokalbis.' },
              ' Nuotoliu, lietuvių ar anglų kalba: papasakojate, kuris procesas jūsų komandai atima daugiausia laiko, o mes įvertiname, ar jam tinka DI.',
            ],
            [
              { strong: 'Vienas pavyzdinis rinkinys.' },
              ' Pasirašome konfidencialumo sutartį, tada atsiunčiate kelis tipinius to proceso el. laiškus, užsakymus ar sąskaitas.',
            ],
            [
              { strong: 'Rašytinė pastaba.' },
              ' Aprašome, kaip DI tvarkytų šį rinkinį: kuriuos žingsnius jis paruoštų, kurie ir toliau būtų atliekami pagal nustatytas taisykles ir kuriuos tvirtintų vardu nurodytas žmogus.',
            ],
            [
              { strong: 'Bandomojo projekto pasiūlymas.' },
              ' Jei norite tęsti, raštu gaunate darbų apimtį ir kainą, o mokamus darbus pradedame tik jums sutikus.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas.',
          ],
        },
      ],
    },
    {
      id: 'kaip-atrodo-bandomasis-projektas',
      heading: 'Ką apima bandomasis projektas',
      blocks: [
        {
          type: 'p',
          content: [
            'Bandomasis projektas parodo, kaip automatizavimas veikia viename procese, dar prieš jums įsipareigojant daugiau:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'Vienas procesas, vienas atsakingas žmogus.' },
              ' Dirbame su vienu procesu nuo pradžios iki galo, o jūsų įmonėje už jį atsako žmogus, kuris jį gerai išmano ir sprendžia dėl pakeitimų.',
            ],
            [
              { strong: 'Pirmiausia pradiniai rodikliai.' },
              ' Prieš ką nors keisdami, užfiksuojame, kiek laiko užtrunka vienas atvejis, kiek trunka visas apdorojimas, kiek būna taisymų ir išimčių, kad būtų su kuo palyginti.',
            ],
            [
              { strong: 'Jūsų pačių duomenys.' },
              ' Pirmąjį veikiantį prototipą su jūsų tikrais atvejais paprastai parengiame per kelias savaites ir susiejame jį tik su tomis sistemomis, kurių reikia procesui.',
            ],
            [
              { strong: 'Išbandoma kartu su jūsų komanda.' },
              ' Iš pradžių sistema tik teikia pasiūlymus, o žmonės dirba kaip įprasta. Kai rezultatai stabilūs, ji pradeda tvarkyti realius atvejus, o patvirtinimo žingsniai jau veikia.',
            ],
            [
              { strong: 'Sprendimas pagal išmatuotus rezultatus.' },
              ' Matote tuos pačius rodiklius kaip ir prieš projektą, įskaitant laiką, kurį žmonės skyrė rezultatams tikrinti, ir nusprendžiate, ar automatizavimą plėsti, koreguoti, ar sustabdyti.',
            ],
          ],
        },
      ],
    },
    {
      id: 'ka-gaunate',
      heading: 'Ką gaunate',
      blocks: [
        {
          type: 'ul',
          items: [
            [
              'Su jūsų komanda suderintą proceso schemą: kurie žingsniai vyksta pagal nustatytas taisykles, kuriuos paruošia DI ir kuriuos tvirtina vardu nurodytas žmogus.',
            ],
            [
              'Veikiantį automatizuotą procesą jūsų įrankiuose, susietą tik su tomis sistemomis ir duomenimis, kurių jam reikia.',
            ],
            [
              'Visų veiksmų žurnalą, vertinimo rinkinius, kuriais DI žingsniai patikrinami prieš paleidimą, ir kokybės bei sąnaudų stebėseną veikiančioje sistemoje.',
            ],
            [
              'Dokumentaciją, mokymus ir rezultatus, išmatuotus jūsų duomenimis.',
            ],
            [
              'Sprendimo priežiūrą ir tobulinimą po paleidimo, jei to pageidaujate.',
            ],
          ],
        },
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
              'Kontrolę išlaiko žmonės: svarbius žingsnius tvirtina vardu nurodytas žmogus, o kiekvienas veiksmas įrašomas į žurnalą.',
            ],
            [
              'Prieš gaudami kodą ar duomenis, pasirašome konfidencialumo sutartį. Prašome tik tos prieigos, kurios reikia procesui, o kai darbas leidžia, tik skaitymo prieigos arba išvalytų duomenų eksporto.',
            ],
            [
              'Kai jūsų vardu tvarkome asmens duomenis, esame jūsų duomenų tvarkytojas pagal duomenų tvarkymo sutartį (BDAR 28 straipsnis).',
            ],
            [
              'Kai duomenys turi likti jūsų įmonėje, DI žingsniams galima naudoti atviruosius modelius, veikiančius jūsų infrastruktūroje.',
            ],
            [
              'Projektui pasibaigus, jūsų medžiagą ištriname arba grąžiname, kaip pasirinksite, išskyrus tai, ką privalome saugoti pagal teisės aktus.',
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
              { link: 'DI agentų kūrimas verslui', href: '/services/ai-agents' },
              ': agentai, kurie atlieka veiksmus jūsų sistemose.',
            ],
            [
              {
                link: 'Dokumentų tikrinimas ir duomenų išgavimas su DI',
                href: '/services/document-checking',
              },
              ': dokumentų sutikrinimas tarpusavyje arba pagal jūsų taisykles.',
            ],
            [
              { link: 'Sąskaitų faktūrų skaitmenizavimas ir tikrinimas su DI', href: '/services/invoice-checking' },
              ': tiekėjų sąskaitų duomenys, PVM mokėtojo kodas, dublikatai, sumos ir užsakymas.',
            ],
            [
              { link: 'DI diegimas įmonėje: strategija ir mokymai', href: '/services/ai-strategy' },
              ': padedame nuspręsti, kuriuos procesus automatizuoti pirmiausia.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Peržiūrėkite ',
            { link: 'visas paslaugas', href: '/services' },
            ', tarp jų DI produktų kūrimą ir programinės įrangos inžineriją, arba ',
            { link: 'susisiekite su mumis', href: '/contact' },
            '. Tinklaraštyje plačiau rašome apie tai, ',
            {
              link: 'kuriuos procesus pirmiausia automatizuoti naudojant DI',
              href: '/blog/ai-business-process-automation',
            },
            ', ',
            { link: 'kaip apsaugoti duomenis dirbant su DI', href: '/blog/data-security-for-ai' },
            ' ir ',
            { link: 'kaip Lietuvos įmonės naudoja DI', href: '/blog/ai-adoption-lithuania' },
            '. Taip pat parengėme gidus apie ',
            { link: 'užsakymų valdymą', href: '/lt/uzsakymu-valdymas' },
            ', ',
            { link: 'užsakymų importą į „Rivilę“', href: '/lt/rivile-importas' },
            ' ir ',
            { link: 'importą į „Finvaldą“', href: '/lt/finvalda-importas' },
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
        question: 'Kas teikia verslo procesų automatizavimo paslaugas Lietuvoje?',
        answer: 'Maxwell Software Solutions (Maxwell software solutions, MB, įmonės kodas 307462076), DI programinės įrangos kūrimo įmonė Vilniuje, padeda įmonėms visoje Lietuvoje ir ES automatizuoti verslo procesus su DI. Dirbame nuotoliu, lietuvių ir anglų kalbomis: pokalbiai vyksta internetu, o pasirašius konfidencialumo sutartį dokumentus galite atsiųsti el. paštu, todėl vizitų nereikia.',
      },
      {
        question: 'Kokius verslo procesus galite automatizuoti dirbtiniu intelektu?',
        answer: 'Automatizuojame dažnai pasikartojančius biuro procesus, kuriuose yra žingsnių, reikalaujančių skaityti ar vertinti informaciją. Pavyzdžiui, tai gali būti el. laiškų ir užklausų tvarkymas, užsakymų suvedimas, sąskaitų sutikrinimas ir duomenų įvedimas iš dokumentų. Pradžiai gerai tinka procesas, kuris vyksta kasdien ar kas savaitę ir kurio rezultatą gali patikrinti žmogus.',
      },
      {
        question: 'Ar mums reikės keisti dabartines sistemas?',
        answer: 'Paprastai ne. Procesus automatizuojame tuose įrankiuose, kuriuos jūsų komanda jau naudoja, pavyzdžiui, el. pašte, CRM, ERP, apskaitos programoje ar lentelėse. Jei pirmiausia reikia pakeisti programinę įrangą, kodo ir pasirengimo diegti DI auditas parodo, ką sutvarkyti prieš diegiant DI.',
      },
      {
        question: 'Kiek laiko užtrunka automatizuoti procesą dirbtiniu intelektu?',
        answer: 'Pirmąjį veikiantį prototipą su jūsų duomenimis paprastai parengiame per kelias savaites. Kiek truks visas kūrimas, priklauso nuo to, su kiek sistemų sprendimas bus susietas, o etapus ir terminus suderiname rašytiniame pasiūlyme.',
      },
      {
        question: 'Kiek kainuoja verslo procesų automatizavimas su DI?',
        answer: 'Kaina priklauso nuo darbų apimties: su kiek sistemų sprendimas bus susietas, kokius duomenis jis apdoros ir kiek naujo reikės sukurti. Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas. Pavyzdinį rinkinį gali sudaryti keli tipiniai el. laiškai, užsakymai ar sąskaitos. Prieš pradėdami mokamus darbus, raštu pateikiame pasiūlymą su darbų apimtimi ir kaina.',
      },
      {
        question: 'Kas bus, jei DI suklys?',
        answer: 'Taip gali nutikti, todėl DI pats nieko svarbaus netvirtina: jis paruošia darbą, svarbius žingsnius tvirtina vardu nurodytas žmogus, o kiekvienas veiksmas įrašomas į žurnalą. Prieš paleidimą DI žingsnius tikriname vertinimo rinkiniais, o veikiančioje sistemoje stebime jų kokybę.',
      },
      {
        question: 'Kaip tvarkote mūsų duomenis ir laikotės BDAR reikalavimų?',
        answer: 'Prieš gaudami kodą ar duomenis, pasirašome konfidencialumo sutartį ir prašome tik tos prieigos, kurios reikia procesui. Kai jūsų vardu tvarkome asmens duomenis, esame jūsų duomenų tvarkytojas pagal duomenų tvarkymo sutartį (BDAR 28 straipsnis).',
      },
    ],
  },
  cta: {
    id: 'pradekite-nuo-vieno-proceso',
    heading: 'Pradėkite nuo vieno proceso',
    blocks: [
      {
        type: 'p',
        content: [
          { link: 'Parašykite mums', href: '/contact' },
          ', kuris procesas jūsų komandai atima daugiausia laiko, ir įvertinsime, kur galėtų padėti DI, o kur sprendimai liks jūsų žmonėms. Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas.',
        ],
      },
    ],
  },
};

export default content;
