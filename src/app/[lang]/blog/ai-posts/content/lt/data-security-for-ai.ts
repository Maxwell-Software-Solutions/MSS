import type { AiPostContent } from '../../types';

/**
 * Lithuanian text of /blog/data-security-for-ai?lang=lt. Source: the fact-checked, native-reviewed Markdown
 * marketing/seo-2026-12/content/posts/data-security-for-ai/lt.md, which since 18 Dec 2026 holds the whole page text,
 * key points and links included; keep the two identical.
 * `keyPoints` (added 11 Dec 2026): main answers from this text that "In short" does not give.
 */
const content: AiPostContent = {
  lang: 'lt',
  title: 'Duomenų saugumas naudojant DI: BDAR, duomenų tvarkymo sutartis ir DI aktas',
  intro: [
    [
      'Duomenų saugumas naudojant DI (dirbtinį intelektą) reiškia, kad žinote, kokie duomenys patenka į kiekvieną DI įrankį, turite teisinį pagrindą pagal Bendrąjį duomenų apsaugos reglamentą (BDAR), kai tai asmens duomenys, ir siunčiate tik tai, ko reikia užduočiai. Tai taip pat reiškia, kad su kiekvienu DI tiekėju, kuris asmens duomenis tvarko jūsų vardu, turite rašytinę duomenų tvarkymo sutartį, o tiekėjo nustatymus parenkate taip, kad duomenys nebūtų naudojami modeliams mokyti, būtų ištrinami nustatytu laiku ir tvarkomi jūsų pasirinktoje vietoje. Šiame vadove aptariame, kaip BDAR taikomas DI sprendimams 2026 m. gruodį, ką turi apimti ši sutartis, duomenų tvarkymo vietą ir perdavimą už Europos ekonominės erdvės (EEE) ribų, ES Dirbtinio intelekto akto (DI akto) terminus ir ką papildomai nustatė Lietuva, o pabaigoje pateikiame praktinį kontrolinį sąrašą.',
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
        'Su DI tiekėju, kuris asmens duomenis tvarko jūsų vardu, reikia sudaryti rašytinę sutartį su BDAR 28 straipsnyje nurodytomis sąlygomis, o duomenims perduoti už EEE ribų reikia BDAR numatyto pagrindo, pavyzdžiui, sprendimo dėl tinkamumo ar standartinių sutarčių sąlygų.',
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
      id: 'turimu-duomenu-analize-naudojant-di',
      text: 'Turimų duomenų analizė naudojant DI',
    },
    {
      type: 'p',
      content: [
        'Kai jau turimus duomenis, pavyzdžiui, pardavimų įrašus ar klientų užklausas, analizuojate su DI, dažnai tai būna naujas tikslas. Jei nesiremiate asmens sutikimu ar tai konkrečiai numatančiu ES ar nacionaliniu teisės aktu, ',
        { link: 'BDAR 6 straipsnio 4 dalis', href: 'https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:02016R0679-20160504#art_6' },
        ' reikalauja įvertinti, ar naujas tikslas suderinamas su pradiniu. Reikia atsižvelgti, be kita ko, į sąsajas tarp tikslų, aplinkybes, kuriomis duomenys buvo surinkti, duomenų pobūdį, galimas pasekmes žmonėms ir „tinkamų apsaugos priemonių, kurios gali apimti šifravimą ar pseudonimų suteikimą, buvimą“. Net jei naujas tikslas suderinamas, prieš pradėdami duomenis tvarkyti nauju tikslu turite apie jį informuoti žmones (13 straipsnio 3 dalis ir 14 straipsnio 4 dalis).',
      ],
    },
    {
      type: 'p',
      content: [
        'Praktiškai analizei naudokite duomenis, kuriems suteikti pseudonimai, arba apibendrintus duomenis, o atitikmenų lentelę ar raktą laikykite savo sistemose. BDAR netaikomas visiškai anonimiškai informacijai, tačiau pagal 26 konstatuojamąją dalį reikia atsižvelgti į visas priemones, pavyzdžiui, išskyrimą, kurias, pagrįstai tikėtina, galima panaudoti asmens tapatybei tiesiogiai ar netiesiogiai nustatyti, todėl vien pašalinus vardus duomenys gali ir netapti anonimiški.',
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
        'Tiekėjus palyginkite pagal keturis kriterijus: ar duomenys naudojami modeliams mokyti, kiek laiko jie saugomi, kuriame regione tvarkomi ir ar juos peržiūri žmonės. Štai kaip supratome jų verslo API sąlygas, dar kartą patikrintas 2026 m. gruodžio 18 d. (jos dažnai keičiasi, todėl prieš jomis remdamiesi pasitikrinkite dar kartą):',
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
          ' užklausos ir rezultatai neperduodami OpenAI ir be jūsų leidimo nenaudojami baziniams modeliams mokyti. ES valstybėje narėje sukurti „DataZone“ diegimai duomenis tvarko tik ES valstybėse narėse, o EEE diegimų piktnaudžiavimo atvejus peržiūrintys žmonės dirba EEE, nebent taikomos dokumentuotos išimtys. Patikrinkite, kurį diegimo tipą pasirenkate. Microsoft taip pat nurodo, kad modeliams, kurie pirmą kartą bus pasiūlyti 2027 m. sausio 15 d. ar vėliau, nebebus galima pasirinkti pakeistos piktnaudžiavimo stebėsenos (angl. modified abuse monitoring), kuri išjungia užklausų ir rezultatų saugojimą žmonių peržiūrai.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Tiekėjo nustatymai apima tik tai, ką saugo tiekėjas. Už kopijas jūsų pačių sistemose atsakote jūs. Čia aprašytos verslui skirtų API sąlygos, o apie pokalbių įrankius, kuriais naudojasi darbuotojai, rašome straipsnyje „',
        { link: 'Kurį DI įrankį rinktis įmonei', href: '/blog/choosing-ai-tools-for-business' },
        '“.',
      ],
    },
    {
      type: 'h2',
      id: 'duomenu-tvarkymo-sutartis-su-di-tiekeju-ko-reikalauja-bdar-28-straipsnis',
      text: 'Duomenų tvarkymo sutartis su DI tiekėju: ko reikalauja BDAR 28 straipsnis',
    },
    {
      type: 'p',
      content: [
        'Jei DI tiekėjas asmens duomenis tvarko jūsų vardu, jis yra jūsų duomenų tvarkytojas ir pagal ',
        { link: 'BDAR 28 straipsnį', href: 'https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:02016R0679-20160504#art_28' },
        ' su juo reikia sudaryti jį saistančią sutartį. Tiekėjai ją vadina ',
        { link: 'duomenų tvarkymo sutartimi', href: '/ai-glossary#data-processing-agreement' },
        ' arba priedu (angl. DPA), kartais duomenų apsaugos sutartimi; Microsoft savo dokumentą vadina duomenų apsaugos priedu (angl. data protection addendum). Pasitelkti galima tik tuos duomenų tvarkytojus, kurie „pakankamai užtikrina, kad tinkamos techninės ir organizacinės priemonės bus įgyvendintos“ (28 straipsnio 1 dalis), o sutartis turi būti sudaryta „raštu, įskaitant elektronine forma“ (28 straipsnio 9 dalis).',
      ],
    },
    {
      type: 'p',
      content: [
        'Pagal 28 straipsnio 3 dalį sutartyje nustatomi „duomenų tvarkymo dalykas ir trukmė, duomenų tvarkymo pobūdis ir tikslas, asmens duomenų rūšis ir duomenų subjektų kategorijos bei duomenų valdytojo prievolės ir teisės“. Joje taip pat turi būti nustatyta, kad tiekėjas:',
      ],
    },
    {
      type: 'ol',
      items: [
        [
          'asmens duomenis tvarko „tik pagal duomenų valdytojo dokumentais įformintus nurodymus“, įskaitant nurodymus dėl perdavimo už EEE ribų, nebent Sąjungos ar valstybės narės teisė reikalauja kitaip;',
        ],
        [
          'užtikrina, kad duomenis tvarkantys asmenys būtų įsipareigoję užtikrinti konfidencialumą;',
        ],
        [
          'imasi 32 straipsnyje reikalaujamų saugumo priemonių;',
        ],
        [
          'kitus duomenų tvarkytojus pasitelkia tik gavęs jūsų išankstinį rašytinį leidimą ir jiems nustato tas pačias prievoles (28 straipsnio 2 ir 4 dalys);',
        ],
        [
          'padeda jums atsakyti į žmonių prašymus pasinaudoti savo teisėmis;',
        ],
        [
          'padeda jums vykdyti prievoles, susijusias su saugumu, pranešimais apie pažeidimus, poveikio duomenų apsaugai vertinimu ir išankstinėmis konsultacijomis (32-36 straipsniai);',
        ],
        [
          'jūsų pasirinkimu, užbaigus teikti paslaugas, ištrina arba grąžina visus asmens duomenis ir ištrina esamas jų kopijas, nebent teisė reikalauja juos saugoti;',
        ],
        [
          'pateikia visą informaciją, būtiną atitikčiai įrodyti, sudaro sąlygas atlikti auditą, įskaitant patikrinimus, ir padeda jį atlikti.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Europos Komisija yra paskelbusi šiuos reikalavimus atitinkančias standartines sutarčių sąlygas (Įgyvendinimo sprendimas (ES) 2021/915). Jas galite pasiūlyti, jei tiekėjas neturi savo sutarties, tačiau duomenims perduoti už Europos ekonominės erdvės ribų vien jų nepakanka (žr. kitą skyrių).',
      ],
    },
    {
      type: 'h3',
      id: 'i-ka-atkreipti-demesi-di-irankio-sutartyje',
      text: 'Į ką atkreipti dėmesį DI įrankio sutartyje',
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Modelių mokymas:' },
          ' ar jūsų duomenys naudojami tiekėjo modeliams mokyti arba tobulinti? Tiekėjas, kuris jūsų duomenis naudoja savo tikslais, tai darydamas veikia ne pagal jūsų nurodymus. Pagal 28 straipsnio 10 dalį, jei duomenų tvarkytojas, nustatydamas duomenų tvarkymo tikslus ir priemones, pažeidžia BDAR, „to duomenų tvarkymo atžvilgiu duomenų tvarkytojas yra laikomas duomenų valdytoju“. Pasirūpinkite, kad sutartis modelių mokymą uždraustų arba kad jis būtų išjungtas paskyros nustatymuose, nebent su tuo sutikote atskirai įvertinę.',
        ],
        [
          { strong: 'Saugojimo terminai ir žurnalai:' },
          ' kiek laiko saugomos užklausos, rezultatai, piktnaudžiavimo stebėsenos žurnalai ir pažymėtas turinys? Anksčiau aptarti tiekėjai rodo, kaip skiriasi terminai: OpenAI API piktnaudžiavimo stebėsenos žurnalus saugo iki 30 dienų, o Anthropic sistemų pažymėtas turinys gali būti saugomas iki 2 metų.',
        ],
        [
          { strong: 'Kiti duomenų tvarkytojai:' },
          ' kuriuos modelių teikėjus, debesijos paslaugų teikėjus ir pagalbos komandas tiekėjas pasitelkia ir kuriose šalyse? Jei leidimas bendras, tiekėjas turi jus informuoti apie planuojamus pakeitimus, „tokiu būdu suteikdamas duomenų valdytojui galimybę nesutikti su tokiais pakeitimais“ (28 straipsnio 2 dalis).',
        ],
        [
          { strong: 'Vieta ir perdavimas:' },
          ' kur duomenys saugomi ir tvarkomi, įskaitant atsargines kopijas ir prieigą pagalbos tikslais, ir koks pagrindas taikomas kiekvienai valstybei už EEE ribų?',
        ],
        [
          { strong: 'Pranešimas apie pažeidimą:' },
          ' tiekėjas, „sužinojęs apie asmens duomenų saugumo pažeidimą, nepagrįstai nedelsdamas apie tai praneša duomenų valdytojui“ (',
          { link: '33 straipsnio 2 dalis', href: 'https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:02016R0679-20160504#art_33' },
          '). Patikrinkite, ar sutartyje nurodyta, kaip ir per kiek laiko.',
        ],
        [
          { strong: 'Taikymo sritis:' },
          ' ar sutartis apima būtent tą produktą ir planą, kuriuos naudoja jūsų darbuotojai? Vartotojams skirtoms programėlėms gali galioti kitos sąlygos.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Nacionalinis kibernetinio saugumo centras (NKSC) duomenų tvarkymo sutartį ir duomenų saugojimą ES taip pat mini tarp minimalių DI tiekėjo pasirinkimo kriterijų.',
      ],
    },
    {
      type: 'h2',
      id: 'duomenu-tvarkymo-vieta-es-ir-perdavimas-uz-eee-ribu',
      text: 'Duomenų tvarkymo vieta ES ir perdavimas už EEE ribų',
    },
    {
      type: 'p',
      content: [
        { link: 'Duomenų tvarkymo vieta', href: '/ai-glossary#data-residency' },
        ', t. y. vieta, kurioje tiekėjas saugo ir tvarko jūsų duomenis, yra svarbi, bet vien ji nelemia, ar taikomos BDAR duomenų perdavimo taisyklės: jos taikomos, kai asmens duomenys perduodami arba tampa prieinami kitai organizacijai valstybėje už EEE ribų. BDAR nereikalauja duomenų tvarkyti tik ES, tačiau pagal ',
        { link: '44 straipsnį', href: 'https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:02016R0679-20160504#art_44' },
        ' asmens duomenys į valstybę už EEE ribų (BDAR ją vadina trečiąja valstybe) perduodami „tik tuo atveju“, jei duomenų valdytojas ir duomenų tvarkytojas laikosi V skyriuje nustatytų sąlygų, taip pat ir tolesnio perdavimo atveju. Kiekvienam perdavimui reikia V skyriuje numatyto pagrindo; pagrindiniai iš jų:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Sprendimas dėl tinkamumo' },
          ' (',
          { link: '45 straipsnis', href: 'https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:02016R0679-20160504#art_45' },
          '): Komisija yra nusprendusi, kad valstybė „užtikrina tinkamo lygio apsaugą“, ir tokiam perdavimui „specialaus leidimo nereikia“. JAV atveju sprendimas dėl ES ir JAV duomenų privatumo sistemos (Įgyvendinimo sprendimas (ES) 2023/1795) taikomas tik organizacijoms, įtrauktoms į JAV prekybos departamento tvarkomą Duomenų privatumo sistemos sąrašą (angl. Data Privacy Framework List), todėl patikrinkite, ar jūsų tiekėjas jame yra. ES Bendrasis Teismas 2025 m. rugsėjo 3 d. atmetė ieškinį dėl šio sprendimo panaikinimo (byla T-553/23); Teisingumo Teisme nagrinėjamas apeliacinis skundas (byla C-703/25 P); 2026 m. gruodžio 18 d. sprendimas šioje byloje dar nebuvo priimtas.',
        ],
        [
          { strong: 'Standartinės sutarčių sąlygos' },
          ' (',
          { link: '46 straipsnio 2 dalies c punktas', href: 'https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:02016R0679-20160504#art_46' },
          '): Komisijos patvirtintos duomenų perdavimo sąlygos (Įgyvendinimo sprendimas (ES) 2021/914). Pagal jų 14 sąlygą šalys, t. y. jūs ir tiekėjas, garantuoja, kad „neturi pagrindo manyti“, jog paskirties valstybės įstatymai ir praktika trukdo tiekėjui vykdyti šias sąlygas, ir susitaria šį vertinimą įforminti dokumentais bei priežiūros institucijos prašymu jai pateikti.',
        ],
        [
          { strong: 'Nukrypti leidžianti nuostata' },
          ' (',
          { link: '49 straipsnis', href: 'https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:02016R0679-20160504#art_49' },
          ') tik tada, kai nėra sprendimo dėl tinkamumo ar kitų tinkamų apsaugos priemonių, pavyzdžiui, standartinių sutarčių sąlygų ar įmonei privalomų taisyklių, ir tik konkrečiais atvejais, pavyzdžiui, kai žmogus aiškiai sutiko su perdavimu po to, kai buvo informuotas apie galimus pavojus.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Pasirinktas ES regionas sumažina perdavimų skaičių, bet savaime klausimo neišsprendžia:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Išimtys.' },
          ' OpenAI nurodo, kad duomenų tvarkymo vietos nustatymai netaikomi sisteminiams duomenims (angl. system data), kurie gali būti saugomi ir tvarkomi už pasirinkto regiono ribų, o Datadog nurodo, kad AI Guard visus vertinimus atlieka JAV, nesvarbu, kurį Datadog regioną naudojate. Perskaitykite kiekvienos naudojamos funkcijos dokumentaciją.',
        ],
        [
          { strong: 'Nuotolinė prieiga.' },
          ' EDAV nuotolinę prieigą iš valstybės už EEE ribų, kai tenkinami jos nustatyti kriterijai, laiko duomenų perdavimu net tada, kai asmens duomenys tik rodomi ekrane, pavyzdžiui, teikiant pagalbą (Gairės 05/2021).',
        ],
        [
          { strong: 'Užsienio teisė.' },
          ' ES įsikūrusiam tiekėjui gali būti taikoma valstybės už EEE ribų teisė. EDAV pažymi, kad gali kilti abejonių dėl duomenų tvarkytojo patikimumo, jei ta teisė gali jam trukdyti vykdyti duomenų tvarkytojo prievoles, o patikimumas svarbus vertinant, ar tvarkytojas pakankamai užtikrina apsaugą, kaip reikalauja 28 straipsnio 1 dalis.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Kiekvienam DI įrankiui užfiksuokite, kur duomenys saugomi ir tvarkomi (įskaitant prieigą pagalbos tikslais ir kitus duomenų tvarkytojus), koks perdavimo pagrindas taikomas kiekvienai valstybei už EEE ribų ir kur saugomi tai patvirtinantys dokumentai.',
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
        ' įsigaliojo 2024 m. rugpjūčio 1 d. Nuo 2026 m. liepos 27 d. galiojantis Reglamentas (ES) 2026/1744 (Bendrasis skaitmeninės srities dokumentų rinkinys dėl dirbtinio intelekto) perkėlė kelis terminus ir įvedė naujų draudimų:',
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
          'Nauji draudimai, taikomi DI sistemoms, kurios generuoja atpažįstamų žmonių intymius vaizdus, vaizdo ar garso įrašus be jų sutikimo arba seksualinės prievartos prieš vaikus medžiagą; terminas generatyvinio DI sistemoms, rinkai pateiktoms iki 2026 m. rugpjūčio 2 d., pažymėti DI sugeneruotą turinį kompiuterio skaitomu formatu (50 straipsnio 2 dalis)',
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
        ' apie tai, kokius duomenis į kurį įrankį galima įkelti. Jei DI naudojate užimtumo ar kitoje III priedo srityje, pasirenkite iki 2027 m. gruodžio. Ką DI aktas reiškia įmonei ir ką padaryti dabar, rašome straipsnyje „',
        { link: 'DI aktas įmonėms: ką tikrai reikia padaryti', href: '/blog/ai-act-for-companies' },
        '“.',
      ],
    },
    {
      type: 'p',
      content: [
        'Planuokite pagal dabar galiojantį BDAR: 2026 m. gruodžio 18 d. atskiras pasiūlymas dėl BDAR pakeitimų (Skaitmeninio sektoriaus bendrasis rinkinys, angl. Digital Omnibus) dar nebuvo priimtas. Taryba derybinius įgaliojimus patvirtino 2026 m. spalio 21 d., o Europos Parlamente pasiūlymas dar laukė komiteto balsavimo.',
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
          ' su išjungtu modelių mokymu ir rašytine duomenų tvarkymo sutartimi, apimančia 28 straipsnio 3 dalies reikalavimus.',
        ],
        [
          { strong: 'Nustatykite saugojimo terminus' },
          ' tiekėjo duomenims ir savo žurnalams, pokalbių įrašams bei indeksams.',
        ],
        [
          { strong: 'Regioną pasirinkite kurdami projektą' },
          ', nes kai kurie tiekėjai jį susieja su projektu ir vėliau pakeisti neleidžia. Užfiksuokite ir perdavimo pagrindą kiekvienai valstybei už EEE ribų.',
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
      'ES regionas perdavimų visiškai nepašalina: pagal EDAV gaires nuotolinė prieiga iš valstybės už EEE ribų, net ir teikiant pagalbą, gali būti duomenų perdavimas.',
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
        answer: 'Su kai kuriais tiekėjais galima. OpenAI reikalavimus atitinkančioms organizacijoms siūlo projektus Europos regione (EEE ir Šveicarija), o ES valstybėje narėje sukurti Microsoft „DataZone“ diegimai duomenis tvarko tik ES valstybėse narėse. 2026 m. gruodžio 18 d. tiesiogiai per Anthropic API buvo galima rinktis tik „global“ arba „us“ (JAV) užklausų apdorojimo vietą. Taip pat patikrinkite tiekėjo išimtis ir prieigą pagalbos tikslais.',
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
        answer: 'Sąrašą nustato BDAR 28 straipsnio 3 dalis: duomenų tvarkymo dalykas, trukmė, pobūdis ir tikslas, duomenų rūšys ir žmonių kategorijos; tvarkymas tik pagal jūsų dokumentais įformintus nurodymus; konfidencialumas; 32 straipsnio saugumo priemonės; kitų duomenų tvarkytojų pasitelkimo taisyklės; pagalba atsakant į žmonių prašymus, suvaldant pažeidimus ir atliekant poveikio vertinimą; duomenų ištrynimas arba grąžinimas pasibaigus paslaugai; informacija ir auditai, įrodantys atitiktį. Atskirai paklauskite, ar jūsų duomenys bus naudojami tiekėjo modeliams mokyti.',
      },
      {
        question: 'Ar pakanka pasirinkti ES duomenų regioną, kad būtų laikomasi BDAR?',
        answer: 'Savaime ne. Patikrinkite tiekėjo išimtis, pavyzdžiui, už regiono ribų saugomus sisteminius duomenis, ir nuotolinę prieigą pagalbos tikslais iš valstybių už EEE ribų, kuri pagal EDAV gaires gali būti duomenų perdavimas. Kiekvienam perdavimui už EEE ribų reikia pagrindo, pavyzdžiui, sprendimo dėl tinkamumo (JAV įmonėms, įtrauktoms į Duomenų privatumo sistemos sąrašą, tai ES ir JAV duomenų privatumo sistema) arba standartinių sutarčių sąlygų.',
      },
    ],
  },
  sources: {
    heading: 'Šaltiniai',
    items: [
      {
        title: 'Reglamentas (ES) 2016/679 (Bendrasis duomenų apsaugos reglamentas), 5, 6, 13, 14, 28, 32, 33, 35, 44-46 ir 49 straipsniai bei 26 konstatuojamoji dalis, Europos Sąjungos oficialusis leidinys, 2016 m. gegužės 4 d.',
        url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
      },
      {
        title: 'Komisijos įgyvendinimo sprendimas (ES) 2021/915 dėl duomenų valdytojų ir duomenų tvarkytojų standartinių sutarčių sąlygų, Europos Sąjungos oficialusis leidinys, 2021 m. birželio 7 d.',
        url: 'https://eur-lex.europa.eu/eli/dec_impl/2021/915/oj',
      },
      {
        title: 'Komisijos įgyvendinimo sprendimas (ES) 2021/914 dėl standartinių sutarčių sąlygų, kuriomis asmens duomenys perduodami į trečiąsias valstybes, 14 sąlyga, Europos Sąjungos oficialusis leidinys, 2021 m. birželio 7 d.',
        url: 'https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj',
      },
      {
        title: 'Komisijos įgyvendinimo sprendimas (ES) 2023/1795 dėl tinkamo asmens duomenų apsaugos lygio pagal ES ir JAV duomenų privatumo sistemą, 1 straipsnis, Europos Sąjungos oficialusis leidinys, 2023 m. rugsėjo 20 d.',
        url: 'https://eur-lex.europa.eu/eli/dec_impl/2023/1795/oj',
      },
      {
        title: '2025 m. rugsėjo 3 d. Bendrojo Teismo sprendimas byloje T-553/23 Latombe / Komisija, EUR-Lex',
        url: 'https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:62023TJ0553',
      },
      {
        title: '2025 m. spalio 31 d. Philippe Latombe pateiktas apeliacinis skundas, byla C-703/25 P, Europos Sąjungos oficialusis leidinys, 2025 m. gruodžio 22 d.',
        url: 'https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:62025CN0703',
      },
      {
        title: 'Guidelines 05/2021 on the interplay between the application of Article 3 and the provisions on international transfers as per Chapter V of the GDPR, 2.0 versija, Europos duomenų apsaugos valdyba, 2023 m. vasario 14 d.',
        url: 'https://www.edpb.europa.eu/documents/guideline/guidelines-052021-on-the-interplay-between-the-application-of-article-3-and-the_en',
      },
      {
        title: 'EDPB opinion on AI models: GDPR principles support responsible AI (Opinion 28/2024), Europos duomenų apsaugos valdyba, 2024 m. gruodžio 18 d.',
        url: 'https://www.edpb.europa.eu/news/news/2024/edpb-opinion-ai-models-gdpr-principles-support-responsible-ai_en',
      },
      {
        title: 'Your data, OpenAI API dokumentacija, žiūrėta 2026 m. gruodžio 18 d.',
        url: 'https://developers.openai.com/api/docs/guides/your-data',
      },
      {
        title: 'Data residency, OpenAI API dokumentacija, žiūrėta 2026 m. gruodžio 18 d.',
        url: 'https://developers.openai.com/api/docs/guides/data-residency',
      },
      {
        title: 'API and data retention, Claude Platform dokumentacija (Anthropic), žiūrėta 2026 m. gruodžio 18 d.',
        url: 'https://platform.claude.com/docs/en/manage-claude/api-and-data-retention',
      },
      {
        title: 'Data residency, Claude Platform dokumentacija (Anthropic), žiūrėta 2026 m. gruodžio 18 d.',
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
        title: 'Data, privacy, and security for Foundry Models sold by Azure in Microsoft Foundry, Microsoft Learn, atnaujinta 2026 m. gruodžio 15 d., žiūrėta 2026 m. gruodžio 18 d.',
        url: 'https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy',
      },
      {
        title: 'AI Guard, Datadog dokumentacija, žiūrėta 2026 m. gruodžio 18 d.',
        url: 'https://docs.datadoghq.com/security/ai_guard/',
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
        title: 'Procedure 2025/0360(COD), Digital Omnibus, Legislative Observatory, Europos Parlamentas, žiūrėta 2026 m. gruodžio 18 d.',
        url: 'https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025%2F0360%28COD%29',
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
