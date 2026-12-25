import type { ServicePageContent } from '../../types';

/**
 * Lithuanian text of /services/ai-agents?lang=lt, converted word for word on 10 Dec 2026 from the
 * reviewed Markdown marketing/seo-2026-12/content/services/ai-agents/lt.md (front matter and body).
 * 18 Dec 2026: written for buyers (who it is for, approval steps, how to start, what a pilot
 * looks like, who builds them); the post /blog/ai-agents-for-business?lang=lt explains agents and compares platforms.
 */
const content: ServicePageContent = {
  slug: 'ai-agents',
  lang: 'lt',
  h1: 'DI agentų kūrimas verslui: agentai, kurie dirba jūsų sistemose',
  metaTitle: 'DI agentų kūrimas verslui Lietuvoje ir ES',
  metaDescription: 'DI agentų kūrimas įmonėms Lietuvoje ir ES: agentai rūšiuoja užklausas, atnaujina CRM ir ERP įrašus, o svarbius veiksmus prieš juos atliekant tvirtina žmogus.',
  primaryKeyword: 'DI agentų kūrimas verslui',
  intro: [
    [
      'Kuriame individualius dirbtinio intelekto (DI) agentus, kurie skaito informaciją, priima sprendimus ir atlieka veiksmus jūsų komandos jau naudojamuose įrankiuose, pavyzdžiui, CRM ar ERP sistemoje, el. pašte, dokumentų saugykloje ar užklausų valdymo sistemoje. Maxwell Software Solutions yra įsikūrusi Vilniuje ir dirba su mažomis, vidutinėmis ir didesnėmis įmonėmis visoje Lietuvoje ir ES. Toks DI agentų kūrimas verslui reiškia, kad rutininį darbą jūsų sistemose atlieka agentas, o svarbius žingsnius tvirtina vardu nurodytas žmogus.',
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
            'Pradedame nuo vienos aiškios, pasikartojančios užduoties. Tipiniai pavyzdžiai:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'Užklausų tvarkymas:' },
              ' surūšiuoja gaunamus el. laiškus ir užklausas bei parengia atsakymų juodraščius, kuriuos išsiunčia žmogus.',
            ],
            [
              { strong: 'Užsakymų ir sąskaitų suvedimas:' },
              ' perskaito užsakymus ir tiekėjų sąskaitas el. laiškuose, PDF failuose ar skenuotuose dokumentuose, tada suveda jų duomenis į jūsų ERP sistemą ar apskaitos programą.',
            ],
            [
              { strong: 'CRM ir ERP įrašai:' },
              ' atnaujina klientų, užsakymų ir tiekėjų įrašus pagal naujus el. laiškus ir dokumentus.',
            ],
            [
              { strong: 'Dokumentų tikrinimas:' },
              ' sutikrina dokumentą su sąrašu ar kitu dokumentu, pavyzdžiui, sąskaitą su važtaraščiu, ir pažymi rastus nesutapimus.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Žingsnius, kuriems visada galioja tos pačios taisyklės, atlieka įprastos automatizavimo priemonės, o agentas imasi tų, kuriuose reikia skaityti ir vertinti. Agentai gali dirbti lietuvių ir anglų kalbomis, o jų apdorojami dokumentai gali būti ir kitomis kalbomis.',
          ],
        },
      ],
    },
    {
      id: 'kam-tinka-individualus-di-agentai',
      heading: 'Kam tinka individualūs DI agentai',
      blocks: [
        {
          type: 'p',
          content: [
            'Įmonėms, kuriose žmonės tą pačią užduotį dabar atlieka rankiniu būdu keliose sistemose: atsako į užklausas, suveda užsakymus, atnaujina įrašus ar tikrina dokumentus. Agentas geriausiai tinka, kai tenkinamos trys sąlygos:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              'Įvestis nestruktūrizuota, pavyzdžiui, el. laiškai, žinutės ar PDF failai, o žingsniai kiekvienu atveju skiriasi.',
            ],
            ['Galimų veiksmų nedaug, o rezultatą galima patikrinti pagal ankstesnius atvejus.'],
            ['Klaidas galima pastebėti, kol jos dar nepadarė žalos, arba jas pigu ištaisyti.'],
          ],
        },
        { type: 'p', content: ['Tipinės sritys:'] },
        {
          type: 'ul',
          items: [
            [
              { strong: 'Klientų aptarnavimas ir pardavimai:' },
              ' užklausos, atsakymai ir CRM įrašų atnaujinimas.',
            ],
            [
              { strong: 'Pirkimai ir finansai:' },
              ' užsakymai, sąskaitos ir tiekėjų dokumentai.',
            ],
            [
              { strong: 'Logistika ir sandėliavimas:' },
              ' važtaraščiai, CMR ir pakavimo lapai.',
            ],
            [
              { strong: 'Administravimas ir IT:' },
              ' vidinės užklausos, kreipiniai ir įrašai.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Svarbiau ne verslo šaka, o aiški, pasikartojanti užduotis. Jei žingsniai niekada nesikeičia, paprastesnė ir pigesnė bus automatizuota darbo eiga, ir mes ją pasiūlysime: žr. ',
            { link: 'verslo procesų automatizavimo su DI paslaugą', href: '/services/process-automation' },
            '.',
          ],
        },
      ],
    },
    {
      id: 'kaip-vyksta-di-agentu-kurimas-verslui',
      heading: 'Kaip vyksta DI agentų kūrimas verslui',
      blocks: [
        {
          type: 'p',
          content: [
            'Agentą kuriame tais pačiais keturiais žingsniais kaip ir visus kitus mūsų DI sprendimus:',
          ],
        },
        {
          type: 'ol',
          items: [
            [
              { strong: 'Randame, kur pritaikyti DI.' },
              ' Dirbtuvės su jūsų komanda, duomenų ir sistemų apžvalga bei atrinktų užduočių sąrašas, surikiuotas pagal vertę ir reikalingas pastangas.',
            ],
            [
              { strong: 'Prototipu patikriname idėją.' },
              ' Veikiantis agento prototipas su jūsų duomenimis, išbandytas su žmonėmis, kurie juo naudosis. Tik tada nusprendžiate, ar kurti visą sprendimą.',
            ],
            [
              { strong: 'Paruošiame realiam darbui.' },
              ' Integracija su jūsų sistemomis, vertinimo rinkiniai ir testai, stebėsena bei patvirtinimo etapai ten, kur reikia žmogaus sprendimo. Modelį kiekvienam žingsniui parenkame pagal tai, kaip jis iš tiesų veikia.',
            ],
            [
              { strong: 'Perduodame ir tobuliname.' },
              ' Komandos mokymai, dokumentacija ir rezultatų matavimai, padedantys nuspręsti, kokios užduoties imtis toliau.',
            ],
          ],
        },
      ],
    },
    {
      id: 'patvirtinimo-zingsniai-pries-agentui-keiciant-duomenis',
      heading: 'Patvirtinimo žingsniai prieš agentui keičiant jūsų sistemų duomenis',
      blocks: [
        {
          type: 'p',
          content: [
            'Prieš paleisdami agentą, su jumis kiekvienam įrankiui atskirai susitariame, ką agentas gali daryti savarankiškai, o kas laukia žmogaus sprendimo:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'Skaitymas ir juodraščiai' },
              ' (įrašų paieška, užklausų rūšiavimas, atsakymų juodraščiai): agentas dirba savarankiškai, o kiekvienas žingsnis registruojamas.',
            ],
            [
              { strong: 'Atšaukiami pakeitimai jūsų sistemose' },
              ' (CRM laukas, užsakymo juodraštis): leidžiami sutartose ribose, registruojami ir atrankiniu būdu tikrinami.',
            ],
            [
              { strong: 'Išoriniai ar sunkiai atšaukiami veiksmai' },
              ' (žinutė klientui, mokėjimas, trynimas, teisių keitimas): agentas sustoja, o kiekvieną tokį veiksmą tvirtina vardu nurodytas žmogus.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Sustabdymą nustatome platformoje ar kode, o ne vien agento instrukcijose. Tvirtinantis žmogus mato tikslų veiksmą, paimtą iš paties įrankio iškvietimo, o ne agento pateiktą jo santrauką. Numatytoji taisyklė: jei į prašymą niekas neatsako, veiksmas neatliekamas. Straipsnyje apie ',
            { link: 'DI agentus verslui', href: '/blog/ai-agents-for-business' },
            ' palyginome 13 DI agentų platformų patvirtinimo žingsnius.',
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
              ' Nuotoliu, lietuvių ar anglų kalba: papasakojate, kokią užduotį norėtumėte patikėti agentui ir kokias sistemas ji apima.',
            ],
            [
              { strong: 'Vienas pavyzdinis rinkinys.' },
              ' Pasirašome konfidencialumo sutartį, tada atsiunčiate kelias tipines užklausas ar dokumentus, kuriuos agentas tvarkytų.',
            ],
            [
              { strong: 'Rašytinė pastaba.' },
              ' Aprašome, kaip agentas tvarkytų šį rinkinį: kokių įrankių jam reikėtų, ką jis darytų savarankiškai ir kuriuos žingsnius tvirtintų vardu nurodytas žmogus.',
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
            'Bandomasis projektas parodo, kaip agentas atlieka vieną užduotį, dar prieš suteikiant jam daugiau prieigos:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'Viena užduotis, iš pradžių tik skaitymo prieiga.' },
              ' Agentas gali ieškoti informacijos ir rengti juodraščius, bet nieko nekeičia, kol jo rezultatai nėra stabilūs.',
            ],
            [
              { strong: 'Jūsų ankstesni atvejai kaip testų rinkinys.' },
              ' Kelios dešimtys tikrų atvejų su žinomais rezultatais, įskaitant keblius, parodo, kaip dažnai agentas atlieka užduotį teisingai.',
            ],
            [
              { strong: 'Toliau juodraščių režimas.' },
              ' Agentas siūlo, jūsų darbuotojai sprendžia, o rezultatai palyginami su tuo, kaip užduotis atliekama dabar.',
            ],
            [
              { strong: 'Teisės keisti duomenis suteikiamos po vieną įrankį.' },
              ' Dėl kiekvieno įrankio susitariame, ar jo veiksmus tvirtina žmogus, ir nustatome žingsnių, pakartotinių bandymų bei išlaidų ribas.',
            ],
            [
              { strong: 'Sprendimas pagal išmatuotus rezultatus.' },
              ' Nusprendžiate, ar agento darbą plėsti, koreguoti, ar sustabdyti.',
            ],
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
              'Veikiantis agentas jūsų pačių įrankiuose, susietas tik su tomis sistemomis ir duomenimis, kurių reikia jo užduočiai.',
            ],
            [
              'Sutartos ribos: ką agentas atlieka savarankiškai ir kuriuos žingsnius tvirtina vardu nurodytas žmogus.',
            ],
            [
              'Visų agento veiksmų žurnalas: matysite, ką ir kada jis padarė.',
            ],
            [
              'Testavimas vertinimo rinkiniais prieš paleidimą ir po modelio ar instrukcijų pakeitimų.',
            ],
            [
              'Kokybės, delsos ir sąnaudų stebėsena veikiančioje sistemoje.',
            ],
            ['Dokumentacija ir jūsų komandos mokymai.'],
            [
              'Išmatuoti rezultatai, parodantys, kurią užduotį patikėti agentui toliau.',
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
              'Svarbius žingsnius tvirtina vardu nurodytas žmogus, o kiekvienas veiksmas įrašomas į žurnalą.',
            ],
            [
              'Prieš gaudami prieigą prie jūsų sistemų ar duomenų, pasirašome konfidencialumo sutartį.',
            ],
            [
              'Prašome tik tos prieigos, kurios reikia užduočiai, o kai darbas leidžia, tik skaitymo prieigos arba išvalytų duomenų eksporto.',
            ],
            [
              'Slaptažodžių, raktų ir prieigos žetonų nelaikome šaltinio kode ir nesiunčiame el. paštu.',
            ],
            [
              'Kai tvarkome asmens duomenis jūsų vardu, veikiame kaip duomenų tvarkytojas pagal duomenų tvarkymo sutartį, numatytą Bendrojo duomenų apsaugos reglamento (BDAR) 28 straipsnyje.',
            ],
            [
              'Agentus kuriame naudodami pagrindinių tiekėjų modelius arba, kai duomenys turi likti jūsų įmonėje, atviruosius modelius, veikiančius jūsų infrastruktūroje.',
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
              { link: 'Verslo procesų automatizavimas su DI', href: '/services/process-automation' },
              ': kartu su jūsų komanda aprašome procesą ir automatizuojame jį žingsnis po žingsnio.',
            ],
            [
              {
                link: 'Dokumentų tikrinimas dirbtiniu intelektu ir duomenų išgavimas',
                href: '/services/document-checking',
              },
              ': dokumentus sutikriname tarpusavyje ar su jūsų sąrašais, o jų duomenis perkeliame į jūsų sistemas.',
            ],
            [
              { link: 'DI diegimas įmonėje: strategija ir mokymai', href: '/services/ai-strategy' },
              ': jei dar nežinote, nuo kurios užduoties pradėti.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Peržiūrėkite visas mūsų paslaugas, nuo DI strategijos iki programinės įrangos inžinerijos, ',
            { link: 'paslaugų puslapyje', href: '/services' },
            ' arba ',
            { link: 'susisiekite su mumis', href: '/contact' },
            '. Daugiau apie tai, ',
            { link: 'ką gali DI agentai ir kaip pradėti', href: '/blog/ai-agents-for-business' },
            ' bei ',
            { link: 'kaip mažinti dirbtinio intelekto saugumo rizikas', href: '/blog/ai-security-risks' },
            ', rašome tinklaraštyje.',
          ],
        },
      ],
    },
  ],
  faq: {
    heading: 'DUK',
    items: [
      {
        question: 'Kas kuria individualius DI agentus įmonėms Lietuvoje?',
        answer: 'Maxwell Software Solutions (Maxwell software solutions, MB, įmonės kodas 307462076), DI programinės įrangos kūrimo įmonė Vilniuje, kuria individualius DI agentus įmonėms Lietuvoje, kitose Baltijos šalyse ir visoje ES. Dirbame nuotoliu, lietuvių ir anglų kalbomis: pokalbiai vyksta internetu, o pasirašius konfidencialumo sutartį dokumentus galite atsiųsti el. paštu.',
      },
      {
        question: 'Ar DI agentas gali suklysti? Kas išlaiko kontrolę?',
        answer: 'Gali, todėl pats nieko svarbaus netvirtina. Kiekvienas agentas veikia aiškiai nustatytose ribose, svarbius žingsnius tvirtina vardu nurodytas žmogus, o visi agento veiksmai įrašomi į žurnalą. Prieš paleidimą agentą tikriname vertinimo rinkiniais, todėl modelio ar instrukcijų pakeitimai patikrinami anksčiau, nei pasiekia jūsų naudotojus.',
      },
      {
        question: 'Kokiose sistemose gali dirbti DI agentas?',
        answer: 'DI agentas dirba jūsų komandos jau naudojamuose įrankiuose, pavyzdžiui, CRM ar ERP sistemoje, el. pašte, dokumentų saugykloje ar užklausų valdymo sistemoje, todėl paprastai nieko keisti nereikia. Agentui suteikiama tik ta prieiga, kurios reikia jo užduočiai.',
      },
      {
        question: 'Kiek laiko trunka DI agento kūrimas?',
        answer: 'Pirmąjį veikiantį prototipą su jūsų duomenimis paprastai parengiame per kelias savaites. Kiek truks viso sprendimo kūrimas, priklauso nuo to, su kiek sistemų agentas bus susietas. Etapus ir terminus suderiname rašytiniame pasiūlyme.',
      },
      {
        question: 'Kiek kainuoja individualus DI agentas?',
        answer: 'Kaina priklauso nuo darbų apimties: su kiek sistemų agentas bus susietas, kiek ir kokių duomenų jis apdoros ir kiek naujo reikės sukurti. Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas. Pavyzdinį rinkinį gali sudaryti kelios tipinės užklausos ar dokumentai, kuriuos agentas tvarkytų. Prieš pradėdami mokamus darbus, raštu pateikiame pasiūlymą su darbų apimtimi ir kaina.',
      },
      {
        question: 'Kaip tvarkote mūsų duomenis ir kaip laikotės BDAR?',
        answer: 'Prieš gaudami prieigą prie jūsų sistemų ar duomenų, pasirašome konfidencialumo sutartį ir prašome tik tos prieigos, kurios reikia užduočiai. Kai tvarkome asmens duomenis jūsų vardu, veikiame kaip duomenų tvarkytojas pagal duomenų tvarkymo sutartį (BDAR 28 straipsnis). Projektui pasibaigus jūsų medžiagą ištriname arba grąžiname, kaip pasirinksite, išskyrus tai, ką privalome saugoti pagal teisės aktus.',
      },
      {
        question: 'Ar DI agentas turi informuoti, kad yra DI?',
        answer: 'Taip, jei agentas pats rašo žmonėms ar su jais kalbasi, nebent akivaizdu, kad jie bendrauja su DI. To nuo 2026 m. rugpjūčio 2 d. reikalauja ES dirbtinio intelekto akto 50 straipsnis. Jei atsakymą tinkamai peržiūri ir išsiunčia žmogus, to daryti nereikia.',
      },
    ],
  },
  cta: {
    id: 'pradekite-nuo-vienos-uzduoties',
    heading: 'Pradėkite nuo vienos užduoties',
    blocks: [
      {
        type: 'p',
        content: [
          { link: 'Susisiekite su mumis', href: '/contact' },
          ' ir papasakokite, kokią užduotį norėtumėte patikėti agentui: įvertinsime, kaip jis galėtų ją atlikti jūsų sistemose. Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas.',
        ],
      },
    ],
  },
};

export default content;
