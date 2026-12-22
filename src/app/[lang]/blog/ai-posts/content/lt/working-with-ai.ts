import type { AiPostContent } from '../../types';

/**
 * Lithuanian text of /blog/working-with-ai?lang=lt, converted word for word on 10 Dec 2026 from the
 * fact-checked, native-reviewed Markdown marketing/seo-2026-12/content/posts/working-with-ai/lt.md.
 * The Markdown holds the same text as this file, `keyPoints` included (added 11 Dec 2026: main answers from this text
 * that "In short" does not give); it was brought up to date with the later site changes on 18 Dec 2026.
 * 18 Dec 2026: working with AI agents, asking what is missing before a bigger task, and the AI adoption and strategy
 * service.
 */
const content: AiPostContent = {
  lang: 'lt',
  title: 'Darbas su dirbtiniu intelektu: kaip naudoti DI darbe verslo ir IT komandose',
  intro: [
    [
      'Darbas su dirbtiniu intelektu (DI) atsiperka, kai DI asistentą laikote greitu, bet galinčiu suklysti pagalbininku: duodate jam vieną aiškią užduotį ir reikiamą kontekstą, jo darbą tikrinate pagal riziką, o už viską, kas svarbu, atsako konkretus žmogus. Tyrimai rodo realią naudą tose užduotyse, kurioms DI tinka, ir prastesnius rezultatus tose, kurioms netinka, todėl poveikį matuokite savo komandoje ir nesivadovaukite vien įspūdžiu. Toliau paaiškiname, kaip naudoti DI darbe verslo ir programinės įrangos kūrimo komandose ir kaip pradėti jį diegti įmonėje.',
    ],
  ],
  summary: {
    label: 'Trumpai',
    items: [
      ['Vienu metu duokite vieną aiškią užduotį ir tiek konteksto, kiek jo reikėtų naujam kolegai.'],
      ['DI rezultatus tikrinkite pagal riziką, nes DI atsakymai dažnai būna beveik, bet ne visai teisingi.'],
      [
        'Žingsnius, kuriuos sunku atšaukti, pavyzdžiui, mokėjimus, sutartis ir žinutes klientams, tegu tvirtina žmogus.',
      ],
      [
        'Matuokite rodiklius prieš pokytį ir po jo. 2025 m. tyrime patyrę programuotojai su 2025 m. pradžios DI įrankiais jautėsi dirbantys greičiau, nors iš tikrųjų dirbo lėčiau.',
      ],
      [
        'Pradėkite nuo mažų žingsnių: kelios mažos rizikos užduotys, vieno puslapio DI naudojimo taisyklės, praktiniai mokymai ir pradiniai rodikliai.',
      ],
    ],
  },
  body: [
    {
      type: 'h2',
      id: 'kaip-darbas-su-dirbtiniu-intelektu-atrodo-praktikoje',
      text: 'Kaip darbas su dirbtiniu intelektu atrodo praktikoje',
    },
    {
      type: 'p',
      content: [
        'DI asistentai geriausiai dirba su tekstu, kodu ir struktūrizuotais duomenimis. Daugiausia naudos jie duoda tada, kai žmogus rezultatą gali patikrinti greičiau, nei pats jį parengtų.',
      ],
    },
    { type: 'h3', id: 'verslo-komandose', text: 'Verslo komandose' },
    {
      type: 'ul',
      items: [
        ['El. laiškų, komercinių pasiūlymų ir atsakymų klientams juodraščiai pagal jūsų pastabas.'],
        ['Ilgų dokumentų, pasitarimų užrašų ar klientų atsiliepimų santraukos.'],
        ['Duomenų iš sąskaitų faktūrų, sutarčių ar formų perkėlimas į lentelę.'],
        ['Dviejų dokumento versijų palyginimas ir pakeitimų sąrašas.'],
        ['Vertimas iš lietuvių kalbos į anglų ir kitas kalbas bei atvirkščiai.'],
      ],
    },
    { type: 'h3', id: 'programines-irangos-kurimo-komandose', text: 'Programinės įrangos kūrimo komandose' },
    {
      type: 'p',
      content: [
        'Dažniausiai DI naudojamas nepažįstamam kodui paaiškinti, pirmosioms testų versijoms rašyti, kodui pertvarkyti, dokumentacijai rengti ir pirmajai pakeitimų peržiūrai atlikti. Už kodą vis tiek atsako jį pateikęs programuotojas, kaip plačiau aiškiname ',
        {
          link: 'straipsnyje apie DI naudojimą kuriant programinę įrangą',
          href: '/blog/ai-in-software-development',
        },
        '.',
      ],
    },
    { type: 'h3', id: 'dirbant-su-di-agentais', text: 'Dirbant su DI agentais' },
    {
      type: 'p',
      content: [
        'DI agentai žengia toliau nei pokalbių asistentai: jie patys atlieka kelis žingsnius, pavyzdžiui, perskaito užklausą, suranda įrašą sistemoje, jį atnaujina ir parengia atsakymo juodraštį. Darbas su agentu labiau primena užduoties patikėjimą naujam kolegai: duokite jam aiškų tikslą ir tik užduočiai reikalingą prieigą, registruokite jo veiksmus, o viską, ką sunku atšaukti arba kas siunčiama už įmonės ribų, tvirtinkite patys. Kaip pradėti, aiškiname straipsnyje apie ',
        { link: 'DI agentus verslui', href: '/blog/ai-agents-for-business' },
        '.',
      ],
    },
    { type: 'h3', id: 'kur-di-netinka', text: 'Kur DI netinka' },
    {
      type: 'p',
      content: [
        'Atsargumo reikia ten, kur DI trūksta reikiamų faktų, kur sprendimą tenka priimti be aiškiai teisingo atsakymo ir kur net nedidelė klaida brangiai kainuoja ir yra sunkiai pastebima. Riba ne visada akivaizdi: toliau aprašytame konsultantų eksperimente su DI kai kurios užduotys buvo atliktos geriau, o kita, iš pažiūros panašiai sudėtinga, prasčiau. DI gali padėti tokį darbą parengti, bet sprendžia žmogus.',
      ],
    },
    {
      type: 'h2',
      id: 'kaip-naudoti-di-darbe-penki-svarbiausi-iprociai',
      text: 'Kaip naudoti DI darbe: penki svarbiausi įpročiai',
    },
    { type: 'h3', id: '1-duokite-viena-aiskia-uzduoti', text: '1. Duokite vieną aiškią užduotį' },
    {
      type: 'p',
      content: [
        'Pasakykite, ko jums reikia, kam, kokiu formatu ir kada darbą laikysite atliktu. Palyginkite užklausą „Apibendrink šią sutartį“ su užklausa „Apibendrink šią tiekimo sutartį mūsų operacijų vadovui dešimčia trumpų teiginių: šalys, galiojimo terminas, mokėjimo sąlygos, pristatymo įsipareigojimai, netesybos ir nutraukimas. Prie kiekvieno teiginio nurodyk sutarties punkto numerį, o neaiškius dalykus išvardyk atskirai.“ Antrojo varianto rezultatą patikrinti greičiau, o DI sunkiau suklysti. Didelius darbus suskaidykite į etapus ir kiekvieną etapą patikrinkite prieš pereidami prie kito. Prieš didesnę užduotį paklauskite asistento, kas jam neaišku ar ko trūksta. Jei atsakymas netinka, patobulinkite užduoties aprašą, užuot dar kartą uždavę tą patį klausimą.',
      ],
    },
    { type: 'p', content: ['Daugumai darbo užduočių pakanka trumpo aprašo:'] },
    {
      type: 'ul',
      items: [
        [{ strong: 'Tikslas:' }, ' ko jums reikia ir kodėl.'],
        [{ strong: 'Adresatas:' }, ' kas skaitys ar naudos rezultatą.'],
        [{ strong: 'Pradiniai duomenys:' }, ' kokius dokumentus ar duomenis naudoti.'],
        [{ strong: 'Taisyklės:' }, ' sąvokų apibrėžtys, tonas, apribojimai ir tai, ko reikia vengti.'],
        [{ strong: 'Formatas:' }, ' apimtis, struktūra ir kalba.'],
        [
          { strong: 'Patikra:' },
          ' kaip sužinosite, kad rezultatas teisingas, pavyzdžiui, „prie kiekvieno skaičiaus nurodyk šaltinį“.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Pasiteisinusius aprašus išsaugokite ir dalykitės jais su kolegomis, kad geros užklausos neliktų vieno žmogaus galvoje.',
      ],
    },
    { type: 'h3', id: '2-pateikite-tinkama-konteksta', text: '2. Pateikite tinkamą kontekstą' },
    {
      type: 'p',
      content: [
        'Asistentas nieko nežino apie jūsų įmonę, klientus ar taisykles, kol jam to nepasakote. Pridėkite šaltinio dokumentą, savo sąvokų apibrėžtis, vieną gerą pavyzdį ir taikomas taisykles, o visa kita praleiskite, nes ilga ir perkrauta įvestis gali pabloginti atsakymus. Plačiau apie tai rašome ',
        { link: 'vadove, kaip pateikti DI tinkamą kontekstą', href: '/blog/ai-context-engineering' },
        '. Įrankiui teikite tik tokius duomenis, kuriuos leidžiama juo tvarkyti: konfidencialūs ir asmens duomenys turi būti tvarkomi įmonės patvirtintuose įrankiuose su verslo klientams taikomomis duomenų tvarkymo sąlygomis, o ne asmeninėse paskyrose.',
      ],
    },
    { type: 'h3', id: '3-patikrinkite-rezultata', text: '3. Patikrinkite rezultatą' },
    {
      type: 'p',
      content: [
        'Kiekvieną DI rezultatą laikykite juodraščiu. 2025 m. Stack Overflow programuotojų apklausoje (daugiau nei 49 000 atsakymų) dažniausia nepasitenkinimo DI įrankiais priežastis, kurią nurodė 66 proc. programuotojų, buvo „DI sprendimai, kurie beveik teisingi, bet ne visai“, o 45 proc. teigė, kad DI sugeneruoto kodo derinimas (klaidų paieška ir taisymas) užima daugiau laiko. Patikros apimtį rinkitės pagal riziką:',
      ],
    },
    {
      type: 'ul',
      items: [
        [{ strong: 'Maža rizika' }, ' (vidiniai užrašai, pirmieji juodraščiai): pakanka greitai perskaityti.'],
        [
          { strong: 'Vidutinė rizika' },
          ' (viskas, ką mato klientai, ir skaičiai, kuriais grindžiami sprendimai): faktus, skaičius, vardus ir pavadinimus sutikrinkite su šaltiniu.',
        ],
        [
          { strong: 'Didelė rizika' },
          ' (sutartys, mokėjimai, asmens duomenys, į veikiančias sistemas diegiamas kodas): išsami atsakingo žmogaus peržiūra ir testai arba antra patikra.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Patikrai skiriamas laikas yra tikras darbas. 2026 m. investicijų grąžos (ROI) ataskaitoje Google DORA tyrėjų komanda jį vadina „patikros mokesčiu“ (angl. verification tax) ir laiko viena iš priežasčių, dėl kurių DI diegimo pradžioje tikimasi laikino produktyvumo nuosmukio. Organizacijoms ji pataria šį nuosmukį iš anksto numatyti biudžete.',
      ],
    },
    {
      type: 'h3',
      id: '4-svarbiems-zingsniams-palikite-zmogaus-patvirtinima',
      text: '4. Svarbiems žingsniams palikite žmogaus patvirtinimą',
    },
    {
      type: 'p',
      content: [
        'Tegu DI rengia juodraščius ir teikia pasiūlymus, o viską, ką sunku atšaukti arba kas susiję su pinigais, klientais, sutartimis, asmens duomenimis ar veikiančiomis sistemomis, tvirtina konkretus atsakingas žmogus. Toks principas vadinamas ',
        { link: 'žmogaus dalyvavimu procese', href: '/ai-glossary#human-in-the-loop' },
        '. Panašią ribą brėžia ir programuotojai: 2026 m. Stack Overflow apklausoje 48 proc. jų teigė pasitikintys DI rezultatais, kai gali juos lengvai patikrinti, o svarbius darbo sprendimus DI patiki mažiau nei 7 proc. Patvirtinimų turėtų būti nedaug, o kiekvienas jų turi būti prasmingas, kitaip žmonės nustos juos skaityti.',
      ],
    },
    { type: 'h3', id: '5-matuokite-rezultatus', text: '5. Matuokite rezultatus' },
    {
      type: 'p',
      content: [
        'Prieš keisdami darbo procesą, kiekvienai užduočiai užfiksuokite pradinius rodiklius, o po kelių savaičių palyginkite tuos pačius skaičius. Nepasikliaukite įspūdžiu: toliau aprašytame programuotojų tyrime žmonės jautėsi dirbantys greičiau, nors iš tikrųjų dirbo lėčiau. Ta pati DORA ataskaita pabrėžia, kad pradinius rodiklius reikia išmatuoti, o nuosmukį diegimo pradžioje vadina „J kreive“, t. y. „laikinu produktyvumo nuosmukiu ir nestabilumo laikotarpiu“. Pakanka paprastų rodiklių:',
      ],
    },
    {
      type: 'table',
      head: ['Darbas', 'Ką matuoti prieš ir po'],
      rows: [
        ['Atsakymai ir dokumentai', 'Minutės vienam atsakymui ar dokumentui, pataisymai prieš išsiunčiant'],
        ['Duomenų išgavimas', 'Apdoroti dokumentai per valandą, atrankinių patikrų metu rastos klaidos'],
        [
          'Programinės įrangos pakeitimai',
          'Laikas nuo darbo pradžios iki išleidimo, perdarymai po peržiūros, vėliau rasti defektai',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'ka-rodo-tyrimai-apie-di-ir-produktyvuma',
      text: 'Ką rodo tyrimai apie DI ir produktyvumą',
    },
    {
      type: 'p',
      content: [
        'Kai užduotys parinktos tinkamai, DI gali padidinti produktyvumą, tačiau poveikis labai skiriasi, o kai kurie kruopščiai atlikti tyrimai naudos nenustatė. Naudingiausi rezultatai (2026 m. gruodžio duomenimis):',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Klientų aptarnavimas.' },
          ' Recenzuotas tyrimas, kuriame dalyvavo 5172 klientų aptarnavimo darbuotojai, parodė, kad DI pagalba vidutiniškai 15 proc. padidino per valandą išsprendžiamų kreipinių skaičių. Mažiau patyrusių darbuotojų darbo greitis ir kokybė pagerėjo labiausiai, o patyrusiausių greitis šiek tiek padidėjo, bet kokybė šiek tiek suprastėjo.',
        ],
        [
          { strong: 'Konsultavimas.' },
          ' 2023 m. atliktame, iš anksto užregistruotame eksperimente su 758 konsultantais tie, kurie su didžiuoju kalbos modeliu GPT-4 sprendė užduotis, patenkančias į DI galimybių ribas, atliko 12,2 proc. daugiau užduočių, dirbo 25,1 proc. greičiau, o jų darbo kokybė buvo reikšmingai geresnė. Sprendžiant užduotį, kuri buvo parinkta taip, kad būtų už šių ribų, jų tikimybė pateikti teisingą atsakymą buvo 19 proc. mažesnė nei konsultantų, nenaudojusių DI.',
        ],
        [
          { strong: 'Programuotojai.' },
          ' 2025 m. METR atsitiktinių imčių tyrime 16 patyrusių atvirojo kodo programuotojų sprendė 246 realias užduotis projektuose, prie kurių patys prisidėjo ne vienus metus, o DI naudoti buvo leidžiama arba draudžiama atsitiktine tvarka. Su 2025 m. pradžios DI įrankiais jie užduotims sugaišo 19 proc. daugiau laiko, nors tikėjosi dirbti 24 proc. greičiau, o po tyrimo vis dar manė, kad DI jų darbą pagreitino 20 proc. Dabar METR pažymi, kad šie rezultatai jau pasenę ir neatspindi dabartinių modelių. Tolesnio METR tyrimo su 57 programuotojais rezultatai rodė trumpesnę užduočių trukmę, tačiau dėl statistinės neapibrėžties negalima atmesti ir sulėtėjimo. Naujus duomenis METR vadina „nepatikimu signalu“, daugiausia todėl, kad vis daugiau programuotojų verčiau atsisako dalyvauti tyrime, nei sutinka dirbti be DI.',
        ],
        [
          { strong: 'Programinės įrangos kūrimo komandos.' },
          ' 2025 m. Google DORA apklausa, kurioje dalyvavo beveik 5000 technologijų specialistų, parodė, kad 90 proc. jų darbe naudoja DI, daugiau nei 80 proc. mano, kad DI padidino jų produktyvumą, tačiau 30 proc. mažai arba visai nepasitiki DI sugeneruotu kodu. DORA vadina DI stiprintuvu, kuris didina jau esamas organizacijos stiprybes ir silpnybes. DI naudojimas dabar siejamas su didesne pakeitimų pristatymo sparta, bet ir toliau su didesniu pristatymo nestabilumu.',
        ],
        [
          { strong: 'Platesnė ekonomika.' },
          ' Danijos tyrimas, kuriame apklausų apie pokalbių robotų naudojimą duomenys susieti su nacionaliniais užimtumo registrais, praėjus dvejiems metams po ChatGPT pristatymo nerado išmatuojamo poveikio nei darbo užmokesčiui, nei užregistruotoms darbo valandoms: didesnį nei 2 proc. poveikį tyrėjai atmeta. Tuo pat metu darbdaviai pertvarkė darbą, įtraukdami naujas užduotis, pavyzdžiui, DI priežiūrą. Tai dar nerecenzuotas darbinis dokumentas.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Praktinė išvada: rinkitės užduotis, kuriose DI stiprus, numatykite patikrą ir matuokite poveikį savo aplinkoje.',
      ],
    },
    { type: 'h2', id: 'kokiu-klaidu-vengti', text: 'Kokių klaidų vengti' },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Aklas pasitikėjimas sklandžiais atsakymais.' },
          ' Užtikrintas tonas nieko nepasako apie tikslumą.',
        ],
        [
          { strong: 'Naudojimo, o ne rezultatų skaičiavimas.' },
          ' Prisijungimai rodo aktyvumą, o vertę rodo sutaupytas laikas ir išvengtos klaidos.',
        ],
        [
          { strong: 'Kiekvienas su savo įrankiu.' },
          ' Duomenys nukeliauja į asmenines paskyras, o geros užklausos lieka vieno žmogaus galvoje. DORA tarp septynių praktikų, kurios sustiprina DI naudą, nurodo aiškią ir visiems paaiškintą organizacijos poziciją dėl DI: darbuotojai žino, ko iš jų tikimasi, kokius įrankius leidžiama naudoti ir kaip jiems taikomos DI naudojimo taisyklės.',
        ],
        [
          { strong: 'Bandomojo projekto vertinimas po pirmosios savaitės.' },
          ' Pirmosiomis savaitėmis žmonės mokosi ir daugiau laiko skiria patikrai, todėl vertinkite viso bandomojo laikotarpio tendenciją.',
        ],
        [
          { strong: 'Pasikliovimas DI vietoj supratimo.' },
          ' Darbas, kurio niekas komandoje nesupranta, yra rizika, kad ir kaip gerai jis atrodytų.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'kaip-pradeti-savo-imoneje-septyni-zingsniai',
      text: 'Kaip pradėti savo įmonėje: septyni žingsniai',
    },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Paskirkite atsakingą asmenį ir parašykite vieno puslapio DI naudojimo taisykles:' },
          ' kokie įrankiai patvirtinti, kokius duomenis į juos galima įkelti, kam visada reikia žmogaus patikros ir į ką kreiptis kilus klausimų. Pradėti galite nuo ',
          { link: 'mūsų parengto tvarkos teksto', href: '/blog/ai-use-policy' },
          '.',
        ],
        [
          { strong: 'Pasirinkite nuo trijų iki penkių užduočių' },
          ' komandoje, kuri nori tokios pagalbos: dažnų, mažos rizikos ir greitai patikrinamų.',
        ],
        [
          { strong: 'Sukurkite patvirtintas verslo paskyras' },
          ' su aiškiomis duomenų tvarkymo sąlygomis, o kiekvienai užduočiai parenkite bendrą aprašą ir pavyzdį.',
        ],
        [
          { strong: 'Mokykite žmones naudoti DI jų pačių užduotims' },
          ' per ',
          { link: 'trumpus praktinius užsiėmimus', href: '/services/ai-training' },
          ' ir veskite paprastą vidinę mokymų apskaitą. Pagal ES Dirbtinio intelekto akto (DI akto) 4 straipsnį patys mokymai nėra privalomi, o jų apskaita nenustatyta, tačiau DI sistemų tiekėjai ir diegėjai turi imtis priemonių, padedančių ugdyti darbuotojų raštingumą DI srityje. Europos Komisija nurodo, kad ši pareiga taikoma net įmonei, kurios darbuotojai ChatGPT naudoja reklamos tekstams rašyti ar vertimams (daugiau apie tai toliau, DUK skyriuje).',
        ],
        [{ strong: 'Užfiksuokite pradinius rodiklius:' }, ' kaip kiekviena užduotis atliekama šiandien.'],
        [
          { strong: 'Kelias savaites vykdykite bandomąjį projektą' },
          ' su nedidele grupe ir registruokite klaidas, kurias DI padarė arba pastebėjo.',
        ],
        [
          { strong: 'Spręskite dėl kiekvienos užduoties atskirai:' },
          ' tęsti, koreguoti ar sustabdyti, remdamiesi skaičiais. Pasikartojančios užduotys, kurios pasiteisino, tinka ',
          { link: 'verslo procesų automatizavimui su DI', href: '/blog/ai-business-process-automation' },
          ', išlaikant žmogaus patikros taškus.',
        ],
      ],
    },
    { type: 'h2', id: 'kaip-galime-padeti', text: 'Kaip galime padėti' },
    {
      type: 'p',
      content: [
        'Maxwell Software Solutions kuria individualius DI sprendimus (dar vadinamus AI sprendimais) įmonėms Lietuvoje ir ES. Mūsų sritys: DI diegimas ir strategija, DI agentai ir automatizavimas, verslo procesų automatizavimas, dokumentų tikrinimas ir duomenų išgavimas, DI produktai. Taip pat teikiame programinės įrangos inžinerijos paslaugas: kodo auditą, ne visu etatu dirbančio technologijų vadovo (CTO) pagalbą ir programinės įrangos kūrimą. Įmonei, kuri tik pradeda naudoti DI, mūsų ',
        { link: 'DI diegimo ir strategijos paslauga', href: '/services/ai-strategy' },
        ' padeda išsirinkti DI panaudojimo atvejus, kuriuos verta įgyvendinti, parengti DI naudojimo taisykles ir mokyti darbuotojus. Peržiūrėkite mūsų ',
        { link: 'paslaugas', href: '/services' },
        ' arba ',
        { link: 'susisiekite su mumis', href: '/contact' },
        ', kad aptartume, kur DI galėtų padėti jūsų komandai.',
      ],
    },
  ],
  keyPoints: {
    heading: 'Svarbiausia',
    items: [
      'DI asistentai geriausiai dirba su tekstu, kodu ir struktūrizuotais duomenimis, o daugiausia naudos duoda, kai žmogus rezultatą patikrina greičiau, nei pats jį parengtų.',
      'DI netinka ten, kur jam trūksta reikiamų faktų, kur nėra aiškiai teisingo atsakymo arba kur net nedidelė klaida brangiai kainuoja ir yra sunkiai pastebima.',
      'Kai užduotis tinka DI, nauda yra reali: recenzuotame 5172 klientų aptarnavimo darbuotojų tyrime DI vidutiniškai 15 proc. padidino per valandą išsprendžiamų kreipinių skaičių.',
      'Pirmiausia paskirkite atsakingą asmenį ir parašykite vieno puslapio DI naudojimo taisykles: kokie įrankiai patvirtinti, kokie duomenys leidžiami, kam būtina žmogaus patikra ir į ką kreiptis.',
      'ES DI aktas nuo 2025 m. vasario 2 d. reikalauja imtis priemonių DI naudojančių darbuotojų raštingumui DI srityje ugdyti; Europos Komisija nurodo, kad sertifikato nereikia.',
    ],
  },
  faq: {
    heading: 'DUK',
    items: [
      {
        question: 'Ar darbas su dirbtiniu intelektu iš tiesų padidina komandų produktyvumą?',
        answer: 'Gali, jei DI patikite jam tinkamas užduotis. Recenzuotame tyrime, kuriame dalyvavo 5172 klientų aptarnavimo darbuotojai, DI pagalba vidutiniškai 15 proc. padidino per valandą išsprendžiamų kreipinių skaičių. Tačiau 2025 m. tyrime patyrę programuotojai su 2025 m. pradžios DI įrankiais užduotims sugaišo 19 proc. daugiau laiko, nors manė, kad dirba greičiau. Prieš plačiau diegdami DI, išmatuokite jo poveikį savo komandoje.',
      },
      {
        question: 'Kokias užduotis įmonei verta pirmiausia patikėti DI?',
        answer: 'Pradėkite nuo dažnų, mažos rizikos užduočių, kurias greita patikrinti, pavyzdžiui, el. laiškų juodraščių rengimo, dokumentų apibendrinimo, duomenų išgavimo iš formų ar pirmųjų testų versijų rašymo. Nepradėkite nuo sričių, kuriose klaida brangiai kainuoja ir yra sunkiai pastebima, pavyzdžiui, mokėjimų, sutarčių ar veikiančių sistemų.',
      },
      {
        question: 'Kuriems žingsniams visada reikia žmogaus patvirtinimo?',
        answer: 'Bet kuriam žingsniui, kurį sunku atšaukti arba kuris susijęs su pinigais, klientais, sutartimis, asmens duomenimis ar veikiančiomis sistemomis. Tegu DI rengia juodraščius ir ruošia darbą, bet kiekvieną išsiuntimą, pasirašymą, apmokėjimą ar diegimą turi patvirtinti konkretus atsakingas žmogus.',
      },
      {
        question: 'Kaip sužinoti, ar DI iš tiesų padeda?',
        answer: 'Prieš ką nors keisdami, užfiksuokite pradinius rodiklius, pavyzdžiui, vienos užduoties trukmę, klaidų dažnį ir perdarymų apimtį, o po kelių savaičių realaus naudojimo palyginkite tuos pačius rodiklius. Tikėkitės laikino nuosmukio, kol žmonės mokosi ir tikrina DI rezultatus: Google DORA tyrėjai tai vadina J kreive. Rezultatą vertinkite pagal skaičius, o ne pagal tai, kiek greitai, jūsų manymu, vyksta darbas.',
      },
      {
        question: 'Ar prieš naudojant DI darbe reikia mokyti darbuotojus?',
        answer: [
          'Taip, rekomenduojame, nors pagal ES Dirbtinio intelekto akto (DI akto) 4 straipsnį patys mokymai nėra privalomi. Nuo 2025 m. vasario 2 d. šis straipsnis reikalauja, kad DI sistemų tiekėjai ir diegėjai, įskaitant įmones, kurių darbuotojai darbe naudoja DI įrankius, imtųsi priemonių, susijusių su raštingumu DI srityje. Po 2026 m. liepos pakeitimo jie turi imtis priemonių, kurios padėtų ugdyti darbuotojų raštingumą DI srityje, tačiau konkretaus lygio garantuoti neprivalo. ',
          { link: 'Europos Komisija', href: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers' },
          ' nurodo, kad sertifikato nereikia ir kad šios pareigos laikymąsi nuo 2026 m. rugpjūčio 2 d. prižiūri ir užtikrina nacionalinės rinkos priežiūros institucijos. Lietuvos ',
          { link: 'įstatyme Nr. XV-1250', href: 'https://www.e-tar.lt/portal/lt/legalAct/e2429c72e1c111f1ab45d33e859b1b3f' },
          ', galiojančiame nuo 2026 m. gruodžio 1 d., rinkos priežiūros institucijos išvardytos, bet nenurodyta, kuri iš jų prižiūri šios pareigos laikymąsi. Pareiga vis tiek galioja, o kiekvienas, turintis pagrindo manyti, kad DI aktas pažeistas, gali pateikti skundą rinkos priežiūros institucijai (įstatymo 14 straipsnis). Ar už pareigos nesilaikymą gresia bauda, paaiškiname straipsnyje „',
          { link: 'DI aktas įmonėms: ką tikrai reikia padaryti', href: '/blog/ai-act-for-companies' },
          '“. Gera pradžia: trumpi praktiniai mokymai, pritaikyti jūsų užduotims, įrankiams ir duomenų naudojimo taisyklėms.',
        ],
      },
    ],
  },
  sources: {
    heading: 'Šaltiniai',
    note: 'Šaltiniai patikrinti 2026 m. gruodžio 9 ir 22 d.',
    items: [
      {
        title: 'Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity, METR, 2025 m. liepos 10 d.',
        url: 'https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/',
      },
      {
        title: 'We are Changing our Developer Productivity Experiment Design, METR, 2026 m. vasario 24 d.',
        url: 'https://metr.org/blog/2026-02-24-uplift-update/',
      },
      {
        title: '2025 State of AI-assisted Software Development, DORA (Google Cloud), 2025 m. rugsėjis',
        url: 'https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf',
      },
      {
        title: 'The ROI of AI-assisted Software Development, DORA (Google Cloud), 2026.1 versija',
        url: 'https://services.google.com/fh/files/misc/dora-roi-of-ai-assisted-software-development-2026.pdf',
      },
      {
        title: '2025 Developer Survey: AI, Stack Overflow, 2025 m.',
        url: 'https://survey.stackoverflow.co/2025/ai',
      },
      {
        title: 'Stack Overflow Developer Survey 2026: AI data, Stack Overflow, 2026 m. spalio 6 d.',
        url: 'https://survey.stackoverflow.co/2026/ai/data',
      },
      {
        title: 'Generative AI at Work, Brynjolfsson, Li ir Raymond, Quarterly Journal of Economics 140(2), 2025 m.',
        url: 'https://doi.org/10.1093/qje/qjae044',
      },
      {
        title: "Navigating the Jagged Technological Frontier, Dell'Acqua ir kt., Organization Science 37(2), 2026 m. kovas",
        url: 'https://doi.org/10.1287/orsc.2025.21838',
      },
      {
        title: 'Still Waters, Rapid Currents: Early Labor Market Transformation under Generative AI, Humlum ir Vestergaard, NBER Working Paper 33777, 2025 m.',
        url: 'https://www.nber.org/papers/w33777',
      },
      {
        title: 'Regulation (EU) 2026/1744 (Digital Omnibus on AI), Europos Sąjungos oficialusis leidinys, 2026 m. liepos 24 d.',
        url: 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj',
      },
      {
        title: 'AI Literacy: Questions & Answers, Europos Komisija, atnaujinta 2026 m. lapkričio 26 d.',
        url: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers',
      },
      {
        title: 'Lietuvos Respublikos įstatymas dėl Europos Sąjungos Dirbtinio intelekto akto įgyvendinimo Nr. XV-1250, Teisės aktų registras, 2026 m. lapkričio 16 d., Nr. 2026-18063',
        url: 'https://www.e-tar.lt/portal/lt/legalAct/e2429c72e1c111f1ab45d33e859b1b3f',
      },
    ],
  },
};

export default content;
