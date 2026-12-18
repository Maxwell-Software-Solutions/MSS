import type { AiPostContent } from '../../types';

/**
 * Lithuanian text of /blog/data-security-for-ai?lang=lt, converted word for word on 10 Dec 2026 from the
 * fact-checked, native-reviewed Markdown marketing/seo-2026-12/content/posts/data-security-for-ai/lt.md.
 * One change: the link to /services points at /services/ai-strategy, the matching service page.
 * Not in the Markdown: `keyPoints` (added 11 Dec 2026): main answers from this text that "In short" does not give.
 */
const content: AiPostContent = {
  lang: 'lt',
  title: 'Duomenų saugumas naudojant DI: BDAR ir DI akto kontrolinis sąrašas ES įmonėms',
  intro: [
    [
      'Duomenų saugumas naudojant DI (dirbtinį intelektą) reiškia, kad žinote, kokie duomenys patenka į kiekvieną DI įrankį, turite teisinį pagrindą pagal Bendrąjį duomenų apsaugos reglamentą (BDAR), kai tai asmens duomenys, ir siunčiate tik tai, ko reikia užduočiai. Tai taip pat reiškia, kad tiekėjo nustatymus parenkate taip, kad duomenys nebūtų naudojami modeliams mokyti, būtų ištrinami nustatytu laiku ir tvarkomi jūsų pasirinktoje vietoje. Šiame vadove aptariame, kaip BDAR taikomas DI sprendimams 2026 m. gruodį, kokie yra ES Dirbtinio intelekto akto (DI akto) terminai ir ką papildomai nustatė Lietuva, o pabaigoje pateikiame praktinį kontrolinį sąrašą.',
    ],
  ],
  summary: {
    label: 'Trumpai',
    items: [
      [
        'Į DI įrankį siunčiamiems asmens duomenims taikomas BDAR: turėkite teisinį pagrindą ir siųskite tik tai, ko reikia užduočiai.',
      ],
      [
        'Kai naudojimas gali kelti didelį pavojų, pavyzdžiui, kai žmonės vertinami automatizuotai ir tai turi reikšmingų pasekmių, iš anksto reikia atlikti poveikio duomenų apsaugai vertinimą (angl. DPIA).',
      ],
      [
        'OpenAI, Anthropic, Google ir Microsoft teigia, kad per jų mokamas verslo API sąsajas siunčiami duomenys pagal numatytuosius nustatymus nenaudojami modeliams mokyti; saugojimo terminai ir galimybės tvarkyti duomenis ES skiriasi.',
      ],
      [
        'Po 2026 m. pakeitimų ES DI akto didelės rizikos taisyklės III priedo sritims, pavyzdžiui, užimtumui, bus taikomos nuo 2027 m. gruodžio 2 d., o pareiga rūpintis raštingumu DI srityje jau galioja.',
      ],
    ],
  },
  body: [
    {
      type: 'h2',
      id: 'bdar-ir-dirbtinis-intelektas-taisykles-kurios-jau-galioja',
      text: 'BDAR ir dirbtinis intelektas: taisyklės, kurios jau galioja',
    },
    {
      type: 'p',
      content: [
        'BDAR neturi atskiro skyriaus apie DI, todėl jo bendrosios taisyklės taikomos visada, kai DI įrankis tvarko asmens duomenis, nesvarbu, ar tai pokalbių robotas, DI agentas ar automatinis duomenų išgavimo procesas. Kai užklausoje, faile ar dokumente yra asmens duomenų, svarbiausios yra trys taisyklės:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Teisinis pagrindas:' },
          ' bent vienas iš šešių pagrindų (sutikimas, sutartis, teisinė prievolė, gyvybiniai interesai, viešojo intereso užduotis arba teisėti interesai), nustatytų BDAR 6 straipsnio 1 dalyje.',
        ],
        [
          { strong: 'Duomenų kiekio mažinimas:' },
          ' duomenys turi būti „adekvatūs, tinkami ir tik tokie, kurių reikia siekiant tikslų, dėl kurių jie tvarkomi“ (5 straipsnio 1 dalies c punktas).',
        ],
        [
          { strong: 'Poveikio duomenų apsaugai vertinimas:' },
          ' jį reikia atlikti iš anksto, kai tvarkymas gali kelti didelį pavojų, „visų pirma, kai naudojamos naujos technologijos“ (35 straipsnio 1 dalis).',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Atakas prieš pačią DI sistemą, pavyzdžiui, įvesties manipuliaciją (angl. prompt injection), aptariame straipsnyje apie ',
        { link: 'DI saugumo rizikas', href: '/blog/ai-security-risks' },
        '.',
      ],
    },
    {
      type: 'h2',
      id: 'teisinis-pagrindas-ir-duomenu-kiekio-mazinimas-kasdienese-di-uzduotyse',
      text: 'Teisinis pagrindas ir duomenų kiekio mažinimas kasdienėse DI užduotyse',
    },
    {
      type: 'p',
      content: [
        'Teisinį pagrindą užfiksuokite kiekvienam tikslui atskirai, nes tas pats DI asistentas gali būti naudojamas labai skirtingiems tikslams. Teisėti interesai taip pat gali būti pagrindas: Europos duomenų apsaugos valdyba (EDAV) 2024 m. gruodžio mėn. nuomonėje 28/2024 nurodė, kad DI modeliams jie gali tikti, jei tenkinamos trijų pakopų testo sąlygos. Jei jais remiatės, testą atlikite ir užfiksuokite raštu.',
      ],
    },
    {
      type: 'p',
      content: [
        'Ta pati nuomonė svarbi ir tada, kai modelį papildomai mokote savo duomenimis (angl. fine-tuning) arba renkatės tiekėjo modelį. Modelis laikomas anoniminiu tik tada, kai „labai mažai tikėtina“ tiek tai, kad būtų galima nustatyti žmones, kurių duomenys buvo panaudoti jį kuriant, tiek tai, kad jų duomenis būtų galima išgauti užklausomis. O jei modelis buvo sukurtas naudojant neteisėtai tvarkytus asmens duomenis, tai gali paveikti jo diegimo teisėtumą, nebent modelis buvo tinkamai anonimizuotas.',
      ],
    },
    { type: 'p', content: ['Duomenų kiekio mažinimas įprastose užduotyse:'] },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Klientų el. laiškų santraukos:' },
          ' vardus, pavardes, el. pašto adresus ir telefono numerius pakeiskite sąlyginiais žymenimis (pavyzdžiui, „Klientas 1“), o atitikmenų lentelę laikykite savo sistemose. Taip tiekėjas mato mažiau, tačiau kol turite šią lentelę, tekstą vis tiek tvarkykite kaip asmens duomenis.',
        ],
        [
          { strong: 'Duomenų išgavimas iš sąskaitų faktūrų ar sutarčių:' },
          ' išsaugokite tik tuos laukus, kurių jums reikia.',
        ],
        [
          { strong: 'Atsakymai pagal įmonės dokumentus:' },
          ' indeksuokite tik užduočiai reikalingus aplankus, neįtraukite personalo ir darbo užmokesčio failų ir užtikrinkite, kad atsakymai paisytų kiekvieno naudotojo esamų prieigos teisių.',
        ],
        [
          { strong: 'Kandidatų paraiškų rūšiavimas:' },
          ' nuo pat pradžių laikykite jį didelės rizikos naudojimo atveju. Jis patenka į DI akto III priedo užimtumo sritį ir greičiausiai pareikalaus poveikio duomenų apsaugai vertinimo.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Užklausų žurnaluose, pokalbių įrašuose, vektoriniuose indeksuose ir stebėsenos įrankių sekimo duomenyse gali būti tų pačių asmens duomenų, todėl jiems taikykite tas pačias duomenų kiekio mažinimo ir ištrynimo taisykles.',
      ],
    },
    {
      type: 'h3',
      id: 'paprasta-taisykle-kiekvienai-duomenu-klasei',
      text: 'Paprasta taisyklė kiekvienai duomenų klasei',
    },
    {
      type: 'table',
      head: ['Duomenų klasė', 'Pavyzdžiai', 'Praktinė taisyklė'],
      rows: [
        [
          'Vieši arba ne asmens duomenys',
          'Paskelbti tekstai, produktų aprašymai',
          'Bet kuris patvirtintas įrankis',
        ],
        [
          'Vidiniai ne asmens duomenys',
          'Procesų aprašai, kodas be slaptažodžių ir prieigos raktų',
          'Verslo paskyros su išjungtu modelių mokymu',
        ],
        [
          'Asmens duomenys',
          'Klientų el. laiškai, gyvenimo aprašymai',
          'Užfiksuotas teisinis pagrindas, pašalinti identifikatoriai, tiekėjas su duomenų tvarkymo sutartimi',
        ],
        [
          'Specialių kategorijų arba konfidencialūs duomenys',
          'Sveikatos duomenys, darbo užmokestis, komercinės paslaptys',
          'Tik rizikos vertinimą praėję įrankiai (kai privaloma, atliktas poveikio duomenų apsaugai vertinimas); pageidautina tvarkyti ES',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'kada-di-irankiui-reikia-poveikio-duomenu-apsaugai-vertinimo',
      text: 'Kada DI įrankiui reikia poveikio duomenų apsaugai vertinimo',
    },
    {
      type: 'p',
      content: [
        'Pagal BDAR 35 straipsnio 3 dalį poveikio duomenų apsaugai vertinimas visų pirma privalomas šiais atvejais:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          'kai vykdomas sistemingas ir išsamus žmonių asmeninių aspektų vertinimas, grindžiamas automatizuotu tvarkymu, įskaitant profiliavimą, ir juo remiantis priimami sprendimai, turintys teisinį ar panašiai didelį poveikį;',
        ],
        ['kai dideliu mastu tvarkomi specialių kategorijų duomenys, pavyzdžiui, sveikatos duomenys;'],
        ['kai dideliu mastu sistemingai stebimos viešos vietos.'],
      ],
    },
    {
      type: 'p',
      content: [
        'Todėl DI įrankiui, kuris reitinguoja kandidatus į darbą arba dideliu mastu skaito medicinos dokumentus, poveikio vertinimo reikėtų, o įrankiui, kuris rengia įprastus laiškus tiekėjams, jo greičiausiai nereikės (užfiksuokite, kodėl). Naudingas poveikio vertinimas atsako į šiuos klausimus: kokie duomenys patenka į įrankį ir kodėl, ar visi jie reikalingi, kur jie tvarkomi ir saugomi, kas mato rezultatus, kokia rizika kyla žmonėms ir kaip ją sumažinsite.',
      ],
    },
    {
      type: 'h2',
      id: 'tiekeju-nustatymai-modeliu-mokymas-saugojimo-terminai-ir-tvarkymo-vieta',
      text: 'Tiekėjų nustatymai: modelių mokymas, saugojimo terminai ir tvarkymo vieta',
    },
    {
      type: 'p',
      content: [
        'Tiekėjus palyginkite pagal keturis kriterijus: ar duomenys naudojami modeliams mokyti, kiek laiko jie saugomi, kuriame regione tvarkomi ir ar juos peržiūri žmonės. Štai kaip supratome jų verslo API sąlygas 2026 m. gruodžio 9 d. (jos dažnai keičiasi, todėl prieš jomis remdamiesi pasitikrinkite dar kartą):',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'OpenAI API:' },
          ' duomenys nenaudojami modeliams mokyti, nebent patys aiškiai su tuo sutinkate (taip yra nuo 2023 m. kovo 1 d.); piktnaudžiavimo stebėsenos žurnalai pagal numatytuosius nustatymus saugomi iki 30 dienų; duomenų nesaugojimo režimas (angl. zero data retention) galimas tik gavus OpenAI patvirtinimą. Reikalavimus atitinkančios organizacijos gali kurti projektus Europos regione, apimančiame Europos ekonominę erdvę (EEE) ir Šveicariją: palaikomiems modeliams duomenys saugomi ir užklausos apdorojamos šiame regione. Regionas nustatomas kuriant projektą ir vėliau negali būti pakeistas, o sisteminiai duomenys (angl. system data) vis tiek gali būti saugomi ir tvarkomi už jo ribų.',
        ],
        [
          { strong: 'Anthropic API:' },
          ' duomenys niekada nenaudojami modeliams mokyti be jūsų aiškaus leidimo; įvesties ir išvesties duomenys pagal numatytuosius nustatymus ištrinami per 30 dienų (jei automatinės sistemos turinį pažymi kaip pažeidžiantį naudojimo politiką, jis saugomas iki 2 metų); duomenų nesaugojimo režimas galimas susitarus, tačiau modeliams, kuriuos Anthropic vadina „Covered Models“, privalomas 30 dienų saugojimas. Tiesiogiai per Anthropic API galima rinktis tik „global“ arba „us“ užklausų apdorojimo vietą. Naudojant Claude per Amazon Bedrock arba Google valdomą Claude Google Cloud platformoje, regioną lemia galinis taškas (angl. endpoint), o duomenų tvarkytojas yra debesijos paslaugų teikėjas.',
        ],
        [
          { strong: 'Google Gemini API:' },
          ' mokamų paslaugų užklausos ir atsakymai nenaudojami Google produktams tobulinti, tačiau ribotą laiką registruojami piktnaudžiavimui aptikti. Nemokamos versijos duomenys gali būti naudojami produktams tobulinti ir juos gali skaityti žmonės, atliekantys peržiūrą. Vis dėlto EEE ir Šveicarijos naudotojams mokamų paslaugų duomenų sąlygos taikomos visoms paslaugoms, įskaitant Google AI Studio ir nemokamą kvotą.',
        ],
        [
          { strong: 'Azure parduodami Foundry modeliai (Microsoft, įskaitant Azure OpenAI):' },
          ' užklausos ir rezultatai neperduodami OpenAI ir be jūsų leidimo nenaudojami baziniams modeliams mokyti. ES valstybėje narėje sukurti „DataZone“ diegimai duomenis tvarko tik ES valstybėse narėse, o EEE diegimų piktnaudžiavimo atvejus peržiūrintys žmonės dirba EEE. Patikrinkite, kurį diegimo tipą pasirenkate.',
        ],
      ],
    },
    {
      type: 'p',
      content: ['Tiekėjo nustatymai apima tik tai, ką saugo tiekėjas. Už kopijas jūsų pačių sistemose atsakote jūs.'],
    },
    { type: 'h3', id: 'ka-patikrinti-duomenu-tvarkymo-sutartyje', text: 'Ką patikrinti duomenų tvarkymo sutartyje' },
    {
      type: 'p',
      content: [
        'Jei DI tiekėjas asmens duomenis tvarko jūsų vardu, pagal BDAR 28 straipsnį su juo reikia sudaryti sutartį. Prieš pasirašydami patikrinkite, ar joje atsakyta į šiuos klausimus:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Tikslas ir trukmė:' },
          ' kokius duomenis, kokiu tikslu ir kiek laiko tiekėjas tvarkys ir ar tai darys tik pagal jūsų dokumentais įformintus nurodymus?',
        ],
        [
          { strong: 'Modelių mokymas:' },
          ' ar jūsų duomenys bus naudojami modeliams mokyti? Jei su tuo nesutinkate, pasirūpinkite, kad sutartyje tai būtų uždrausta.',
        ],
        [
          { strong: 'Kiti duomenų tvarkytojai:' },
          ' ką dar tiekėjas pasitelkia, pavyzdžiui, modelio ar debesijos paslaugų teikėją, ir ar apie pakeitimus praneš iš anksto, kad galėtumėte nesutikti?',
        ],
        [
          { strong: 'Vieta:' },
          ' ar asmens duomenys perduodami už Europos ekonominės erdvės ribų, o jei taip, kokiu BDAR numatytu pagrindu, pavyzdžiui, sprendimu dėl tinkamumo?',
        ],
        [
          { strong: 'Saugumas:' },
          ' kokiomis priemonėmis duomenys saugomi ir ar prieigą prie jų turintys žmonės įsipareigoję užtikrinti konfidencialumą?',
        ],
        [
          { strong: 'Pagalba:' },
          ' ar tiekėjas padės atsakyti į žmonių prašymus dėl jų duomenų, suvaldyti duomenų saugumo pažeidimus ir atlikti poveikio duomenų apsaugai vertinimą?',
        ],
        [
          { strong: 'Paslaugos pabaiga:' },
          ' ar, pasibaigus paslaugai, duomenys bus ištrinti arba grąžinti, kaip pasirinksite?',
        ],
        [
          { strong: 'Įrodymai:' },
          ' ar gausite informaciją, įrodančią, kad reikalavimų laikomasi, ir ar galėsite atlikti auditą?',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Europos Komisija yra paskelbusi 28 straipsnio reikalavimus atitinkančias standartines sutarčių sąlygas (Įgyvendinimo sprendimas (ES) 2021/915). Jas galite pasiūlyti, jei tiekėjas neturi savo sutarties, tačiau duomenims perduoti už Europos ekonominės erdvės ribų vien jų nepakanka. Nacionalinis kibernetinio saugumo centras (NKSC) duomenų tvarkymo sutartį ir duomenų saugojimą ES taip pat mini tarp minimalių DI tiekėjo pasirinkimo kriterijų.',
      ],
    },
    {
      type: 'h2',
      id: 'es-di-akto-terminai-padetis-2026-m-gruodi',
      text: 'ES DI akto terminai: padėtis 2026 m. gruodį',
    },
    {
      type: 'p',
      content: [
        { link: 'DI aktas', href: '/ai-glossary#eu-ai-act' },
        ' įsigaliojo 2024 m. rugpjūčio 1 d. Nuo 2026 m. liepos 27 d. galiojantis Reglamentas (ES) 2026/1744 (skaitmeninis omnibusas dėl DI) perkėlė kelis terminus ir įvedė naujų draudimų:',
      ],
    },
    {
      type: 'table',
      head: ['Data', 'Kas taikoma'],
      rows: [
        ['2025 m. vasario 2 d.', 'Tam tikros DI praktikos draudimai; pareiga rūpintis raštingumu DI srityje'],
        ['2025 m. rugpjūčio 2 d.', 'Bendrosios paskirties DI modelių taisyklės'],
        ['2026 m. rugpjūčio 2 d.', 'Dauguma kitų taisyklių, įskaitant 50 straipsnio skaidrumo pareigas'],
        [
          '2026 m. gruodžio 2 d.',
          'Nauji draudimai, taikomi DI sistemoms, kurios generuoja atpažįstamų žmonių intymius vaizdus be jų sutikimo arba seksualinės prievartos prieš vaikus medžiagą; terminas generatyvinio DI sistemoms, rinkai pateiktoms iki 2026 m. rugpjūčio 2 d., pažymėti DI sugeneruotą turinį kompiuterio skaitomu formatu (50 straipsnio 2 dalis)',
        ],
        [
          '2027 m. gruodžio 2 d.',
          'Didelės rizikos taisyklės III priede nurodytiems naudojimo atvejams tokiose srityse kaip užimtumas, švietimas, biometrija ir ypatingos svarbos infrastruktūra',
        ],
        ['2028 m. rugpjūčio 2 d.', 'Didelės rizikos taisyklės DI, integruotam į I priede nurodytus produktus'],
      ],
    },
    {
      type: 'p',
      content: [
        'Įmonė, kuri savo veikloje naudoja DI sistemas, pagal DI aktą paprastai laikoma ',
        { link: 'diegėju', href: '/ai-glossary#provider-and-deployer' },
        ', todėl pareiga rūpintis raštingumu DI srityje jai jau taikoma. Pagal 2026 m. liepą pakeistą formuluotę tiekėjai ir diegėjai turi imtis priemonių, kurios padėtų jų darbuotojams ugdyti raštingumą DI srityje, tačiau neprivalo užtikrinti konkretaus lygio. Pradėkite nuo ',
        { link: 'trumpo darbuotojų mokymo', href: '/services/ai-training' },
        ' apie tai, kokius duomenis į kurį įrankį galima įkelti. Jei DI naudojate užimtumo ar kitoje III priedo srityje, pasirenkite iki 2027 m. gruodžio.',
      ],
    },
    {
      type: 'p',
      content: [
        'Planuokite pagal dabar galiojantį BDAR: 2026 m. lapkričio 20 d. atskiras skaitmeninio omnibuso pasiūlymas dėl BDAR pakeitimų dar nebuvo priimtas (Taryba derybinius įgaliojimus patvirtino 2026 m. spalio 21 d., o Europos Parlamentas savo pozicijos dar nebuvo priėmęs).',
      ],
    },
    { type: 'h2', id: 'ka-papildomai-nustate-lietuva', text: 'Ką papildomai nustatė Lietuva' },
    {
      type: 'p',
      content: [
        '2026 m. lapkričio 5 d. Seimas priėmė Europos Sąjungos dirbtinio intelekto akto įgyvendinimo įstatymą (Nr. XV-1250). Jis galioja nuo 2026 m. gruodžio 1 d. ir atsakomybę Lietuvoje paskirsto taip: Ryšių reguliavimo tarnyba (RRT) yra kontaktinis punktas ir koordinuoja rinkos priežiūrą, o Inovacijų agentūra yra notifikuojančioji institucija. Užimtumo srityje didelės rizikos DI sistemų rinkos priežiūrą vykdo Valstybinė darbo inspekcija (VDI). Kai kuriose kitose III priedo srityse, tokiose kaip biometrija, ją vykdo Valstybinė duomenų apsaugos inspekcija (VDAI), kuri taip pat konsultuoja asmens duomenų ir privatumo apsaugos klausimais.',
      ],
    },
    {
      type: 'p',
      content: [
        'Nacionalinis kibernetinio saugumo centras (NKSC) 2025 m. lapkritį paskelbė praktines rekomendacijas, kaip saugiai naudoti DI sprendimus organizacijose. Įmonės vidaus dokumentuose vartokite oficialius lietuviškus terminus: BDAR (angl. GDPR), poveikio duomenų apsaugai vertinimas (angl. DPIA) ir DI aktas (angl. AI Act).',
      ],
    },
    {
      type: 'h2',
      id: 'duomenu-saugumas-naudojant-di-praktinis-kontrolinis-sarasas',
      text: 'Duomenų saugumas naudojant DI: praktinis kontrolinis sąrašas',
    },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Surašykite visus naudojamus DI įrankius' },
          ', įskaitant nemokamas paskyras, kurias darbuotojai susikūrė patys.',
        ],
        [
          { strong: 'Aprašykite kiekvieną naudojimo atvejį:' },
          ' kokie duomenys patenka, koks tiekėjas, kuris regionas, kas saugoma ir kiek laiko.',
        ],
        [
          { strong: 'Suskirstykite duomenis į klases' },
          ' (ne asmens, asmens, specialių kategorijų ir konfidencialūs duomenys) ir kiekvienai klasei nustatykite taisyklę, pavyzdžiui, į kuriuos įrankius juos galima siųsti.',
        ],
        [
          { strong: 'Užfiksuokite teisinį pagrindą' },
          ' kiekvienam tikslui, o jei remiatės teisėtais interesais, raštu aprašykite trijų pakopų testą.',
        ],
        [
          { strong: 'Mažinkite duomenų kiekį:' },
          ' pašalinkite identifikatorius ir siųskite tik reikalingus laukus.',
        ],
        [
          { strong: 'Nuspręskite dėl poveikio vertinimo' },
          ' kiekvienam naudojimo atvejui ir, jei jis privalomas, atlikite jį prieš paleidimą.',
        ],
        [
          { strong: 'Naudokite verslo paskyras arba API' },
          ' su išjungtu modelių mokymu ir pasirašyta duomenų tvarkymo sutartimi.',
        ],
        [
          { strong: 'Nustatykite saugojimo terminus' },
          ' tiekėjo duomenims ir savo žurnalams, pokalbių įrašams bei indeksams.',
        ],
        [
          { strong: 'Regioną pasirinkite kurdami projektą' },
          ', nes kai kurie tiekėjai jį susieja su projektu ir vėliau pakeisti neleidžia.',
        ],
        [
          { strong: 'Ribokite prieigą' },
          ' naudodami vieningą prisijungimą (SSO), vaidmenis ir atskirus API raktus kiekvienam projektui; dokumentų paieška turi paisyti esamų prieigos teisių.',
        ],
        [
          { strong: 'Sprendimus dėl žmonių palikite žmogui' },
          ', registruokite DI veiksmus ir iš stebėsenos įrašų pašalinkite asmens duomenis (žr. mūsų straipsnį apie ',
          {
            link: 'DI sistemų stebėseną su Datadog ir panašiais įrankiais',
            href: '/blog/datadog-ai-security-monitoring',
          },
          ').',
        ],
        [
          { strong: 'Įgyvendinkite pagrindinius DI akto reikalavimus' },
          ' (raštingumas DI srityje, 50 straipsnio skaidrumo pareigos, patikra, ar naudojimas nepatenka į III priedo sritis) ir peržiūrėkite kiekvieną naudojimo atvejį, kai keičiasi tiekėjo sąlygos.',
        ],
      ],
    },
    { type: 'h2', id: 'kaip-galime-padeti', text: 'Kaip galime padėti' },
    {
      type: 'p',
      content: [
        'Kuriame individualius DI (AI) sprendimus įmonėms Lietuvoje ir ES: DI agentus ir automatizavimą, verslo procesų automatizavimą, dokumentų tikrinimą ir duomenų išgavimą, DI diegimą ir strategiją bei DI produktus. Taip pat teikiame programinės įrangos inžinerijos paslaugas: kodo auditą, ne visu etatu dirbančio technologijų vadovo (CTO) pagalbą ir programinės įrangos kūrimą. Duomenų apsaugą įtraukiame į kiekvieno sprendimo projektą nuo pat pradžių ir dirbame kartu su jūsų teisininku ar duomenų apsaugos pareigūnu, kuris atsako už teisinį vertinimą. Peržiūrėkite mūsų ',
        { link: 'DI diegimo ir strategijos paslaugą', href: '/services/ai-strategy' },
        ' arba ',
        { link: 'susisiekite su mumis', href: '/contact' },
        '.',
      ],
    },
  ],
  keyPoints: {
    heading: 'Svarbiausia',
    items: [
      'Rūpintis duomenų saugumu naudojant DI pradėkite nuo visų naudojamų DI įrankių sąrašo, įskaitant nemokamas paskyras, kurias darbuotojai susikūrė patys.',
      'DI įrankiui, kuris reitinguoja kandidatus į darbą, reikėtų poveikio duomenų apsaugai vertinimo, o įrankiui, kuris rengia įprastus laiškus tiekėjams, jo greičiausiai nereikės.',
      'DI užklausų žurnaluose, pokalbių įrašuose, vektoriniuose indeksuose ir stebėsenos duomenyse gali būti asmens duomenų, todėl jiems taikykite tas pačias duomenų kiekio mažinimo ir ištrynimo taisykles.',
      'DI užklausoms apdoroti Europoje OpenAI siūlo projektus Europos regione reikalavimus atitinkančioms organizacijoms, o Microsoft siūlo ES „DataZone“ diegimus; OpenAI neleidžia vėliau pakeisti projekto regiono.',
      'Nuo 2026 m. gruodžio 1 d. Lietuvoje galioja Europos Sąjungos dirbtinio intelekto akto įgyvendinimo įstatymas; rinkos priežiūrą koordinuoja Ryšių reguliavimo tarnyba (RRT).',
    ],
  },
  faq: {
    heading: 'DUK',
    items: [
      {
        question: 'Ar DI tiekėjai moko savo modelius mūsų duomenimis?',
        answer: '2026 m. gruodžio mėn. duomenimis, OpenAI, Anthropic ir Microsoft teigia, kad per jų verslo API sąsajas siunčiami duomenys nenaudojami modeliams mokyti be jūsų sutikimo ar leidimo, o Google nurodo, kad mokamų Gemini API paslaugų duomenys nenaudojami Google produktams tobulinti. Vartotojams skirtoms programėlėms gali galioti kitos sąlygos, todėl darbuotojams suteikite verslo paskyras.',
      },
      {
        question: 'Ar galima užtikrinti, kad DI įrankiai duomenis tvarkytų tik ES?',
        answer: 'Su kai kuriais tiekėjais galima. OpenAI reikalavimus atitinkančioms organizacijoms siūlo projektus Europos regione (EEE ir Šveicarija), o ES valstybėje narėje sukurti Microsoft „DataZone“ diegimai duomenis tvarko tik ES valstybėse narėse. 2026 m. gruodžio 9 d. tiesiogiai per Anthropic API buvo galima rinktis tik „global“ arba „us“ (JAV) užklausų apdorojimo vietą.',
      },
      {
        question: 'Ar kiekvienam DI įrankiui reikia poveikio duomenų apsaugai vertinimo?',
        answer: 'Ne. BDAR reikalauja jį atlikti prieš tokį tvarkymą, kuris gali kelti didelį pavojų, ypač kai žmonės vertinami automatizuotai ir tai turi teisinių ar panašiai reikšmingų pasekmių, kai dideliu mastu tvarkomi specialių kategorijų duomenys arba kai dideliu mastu stebimos viešos vietos. Mažesnės rizikos atvejais užfiksuokite, kodėl nusprendėte, kad vertinimo nereikia.',
      },
      {
        question: 'Kada pradedamos taikyti ES DI akto didelės rizikos taisyklės?',
        answer: 'Pagal 2026 m. liepos 8 d. Reglamentą (ES) 2026/1744, kuriuo iš dalies pakeistas DI aktas, jos bus taikomos nuo 2027 m. gruodžio 2 d. III priede nurodytiems naudojimo atvejams tokiose srityse kaip užimtumas, o nuo 2028 m. rugpjūčio 2 d. DI, integruotam į I priede nurodytus produktus. Draudimai, pareiga rūpintis raštingumu DI srityje, bendrosios paskirties DI modelių taisyklės ir 50 straipsnio skaidrumo taisyklės jau taikomos.',
      },
      {
        question: 'Kas turi būti duomenų tvarkymo sutartyje su DI tiekėju?',
        answer: 'Sąrašą nustato BDAR 28 straipsnis: kokie duomenys, kokiu tikslu ir kiek laiko tvarkomi; tvarkymas tik pagal jūsų dokumentais įformintus nurodymus; konfidencialumas ir saugumas; kitų duomenų tvarkytojų pasitelkimas; pagalba atsakant į žmonių prašymus ir suvaldant duomenų saugumo pažeidimus; duomenų ištrynimas arba grąžinimas pasibaigus paslaugai; atitikties įrodymai ir auditai. Atskirai paklauskite, ar jūsų duomenys bus naudojami modeliams mokyti.',
      },
    ],
  },
  sources: {
    heading: 'Šaltiniai',
    items: [
      {
        title: 'Reglamentas (ES) 2016/679 (Bendrasis duomenų apsaugos reglamentas), 5, 6, 28 ir 35 straipsniai, Europos Sąjungos oficialusis leidinys, 2016 m. gegužės 4 d.',
        url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
      },
      {
        title: 'Komisijos įgyvendinimo sprendimas (ES) 2021/915 dėl duomenų valdytojų ir duomenų tvarkytojų standartinių sutarčių sąlygų, Europos Sąjungos oficialusis leidinys, 2021 m. birželio 7 d.',
        url: 'https://eur-lex.europa.eu/eli/dec_impl/2021/915/oj',
      },
      {
        title: 'EDPB opinion on AI models: GDPR principles support responsible AI (Opinion 28/2024), Europos duomenų apsaugos valdyba, 2024 m. gruodžio 18 d.',
        url: 'https://www.edpb.europa.eu/news/news/2024/edpb-opinion-ai-models-gdpr-principles-support-responsible-ai_en',
      },
      {
        title: 'Your data, OpenAI API dokumentacija, žiūrėta 2026 m. gruodžio 9 d.',
        url: 'https://developers.openai.com/api/docs/guides/your-data',
      },
      {
        title: 'Data residency, OpenAI API dokumentacija, žiūrėta 2026 m. gruodžio 9 d.',
        url: 'https://developers.openai.com/api/docs/guides/data-residency',
      },
      {
        title: 'API and data retention, Claude Platform dokumentacija (Anthropic), žiūrėta 2026 m. gruodžio 9 d.',
        url: 'https://platform.claude.com/docs/en/manage-claude/api-and-data-retention',
      },
      {
        title: 'Data residency, Claude Platform dokumentacija (Anthropic), žiūrėta 2026 m. gruodžio 9 d.',
        url: 'https://platform.claude.com/docs/en/manage-claude/data-residency',
      },
      {
        title: "How long do you store my organization's data?, Anthropic Privacy Center, 2026 m. liepos 1 d.",
        url: 'https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data',
      },
      {
        title: 'Gemini API Additional Terms of Service, Google, galioja nuo 2026 m. kovo 23 d.',
        url: 'https://aistudio.google.com/docs/terms',
      },
      {
        title: 'Data, privacy, and security for Foundry Models sold by Azure in Microsoft Foundry, Microsoft Learn, žiūrėta 2026 m. gruodžio 9 d.',
        url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/responsible-ai/openai/data-privacy',
      },
      {
        title: 'AI Act, Europos Komisija, atnaujinta 2026 m. lapkričio 27 d.',
        url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai',
      },
      {
        title: 'Regulation (EU) 2026/1744 of 8 July 2026 (Digital Omnibus on AI), pakeisto DI akto 4, 111 ir 113 straipsniai, Europos Sąjungos oficialusis leidinys, 2026 m. liepos 24 d.',
        url: 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj',
      },
      {
        title: 'The Digital Omnibus Regulation Proposal, European Parliament Legislative Train, atnaujinta 2026 m. lapkričio 20 d.',
        url: 'https://www.europarl.europa.eu/legislative-train/spotlight-JD26/file-digital-package',
      },
      {
        title: 'Lietuvos Respublikos įstatymas dėl Europos Sąjungos Dirbtinio intelekto akto įgyvendinimo (Nr. XV-1250), Teisės aktų registras (TAR), Nr. 2026-18063, 2026 m. lapkričio 16 d.',
        url: 'https://www.e-tar.lt/portal/lt/legalAct/e2429c72e1c111f1ab45d33e859b1b3f',
      },
      {
        title: 'Seimas patvirtino saugesnę ir aiškesnę aplinką DI sprendimams, LRT (BNS), 2026 m. lapkričio 5 d.',
        url: 'https://www.lrt.lt/naujienos/mokslas-ir-it/11/3105200/seimas-patvirtino-saugesne-ir-aiskesne-aplinka-di-sprendimams',
      },
      {
        title: 'Nacionalinės kompetentingos institucijos, Lietuvos Respublikos ekonomikos ir inovacijų ministerija, atnaujinta 2026 m. lapkričio 26 d.',
        url: 'https://eimin.lrv.lt/lt/veiklos-sritys/skaitmenine-politika/dirbtinis-intelektas/di-akto-igyvendinimas/nacionalines-kompetentingos-institucijos/',
      },
      {
        title: 'Rekomendacijos saugiam dirbtinio intelekto (DI) sprendimų naudojimui organizacijoje, Nacionalinis kibernetinio saugumo centras (NKSC), 2025 m. lapkritis',
        url: 'https://www.nksc.lt/doc/biuleteniai/R7-leidinys.pdf',
      },
    ],
  },
};

export default content;
