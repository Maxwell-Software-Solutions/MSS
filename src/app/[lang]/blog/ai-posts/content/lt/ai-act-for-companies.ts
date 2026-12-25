import type { AiPostContent } from '../../types';

/**
 * Lithuanian text of /blog/ai-act-for-companies?lang=lt, converted word for word on 22 Dec 2026 from
 * the approved Markdown marketing/seo-2026-12/content/posts/ai-act-for-companies/lt.md (checked against its sources
 * and reviewed for law, Lithuanian and editing). Change the Markdown first, then this file.
 */
const content: AiPostContent = {
  lang: 'lt',
  title: 'DI aktas įmonėms: ką tikrai reikia padaryti',
  intro: [
    [
      {
        link: 'ES dirbtinio intelekto aktas',
        href: 'https://eur-lex.europa.eu/legal-content/LT/TXT/HTML/?uri=CELEX:02024R1689-20260727',
      },
      ' (DI aktas, Reglamentas (ES) 2024/1689) yra visose ES valstybėse narėse tiesiogiai taikomas reglamentas, kuris dirbtinio intelekto (DI) sistemoms nustato taisykles pagal jų keliamą riziką. Jei jūsų darbuotojai naudoja ChatGPT, Copilot ar kitą jau sukurtą DI įrankį, pagal DI aktą jūsų įmonė paprastai laikoma DI sistemos diegėja. Šiandien tokiai įmonei taikomi trys reikalavimai: imtis priemonių darbuotojų DI raštingumui ugdyti, nenaudoti draudžiamos DI praktikos ir laikytis skaidrumo pareigų, kai jos taikomos. Skaidrumo pareigos atsiranda, pavyzdžiui, kai jūsų svetainės pokalbių robotas bendrauja su klientais arba skelbiate DI sukurtus tikroviškus vaizdus, garso ar vaizdo įrašus, kuriuos galima palaikyti tikrais. Griežtesnės didelės rizikos taisyklės, pavyzdžiui, DI naudojimui atrenkant kandidatus į darbą, bus taikomos nuo 2027 m. gruodžio 2 d. Lietuvoje nuo 2026 m. gruodžio 1 d. galioja DI akto įgyvendinimo įstatymas, kuriame nustatyta, kurios institucijos prižiūri DI akto laikymąsi.',
    ],
    [
      'Toliau rasite trumpą sprendimų schemą, kontrolinį sąrašą, ką dokumentuoti ir ko daugumai įmonių daryti nereikia. Tai praktinė apžvalga, o ne teisinė konsultacija. Teisės aktai patikrinti 2026 m. gruodžio 22 d.',
    ],
  ],
  summary: {
    label: 'Trumpai',
    items: [
      [
        'Darbe DI naudojanti įmonė paprastai yra diegėja. Jei DI sistemą ji sukuria pati arba užsako ir pradeda naudoti savo vardu, ji yra ir tos sistemos tiekėja.',
      ],
      [
        'Pareiga imtis priemonių darbuotojų DI raštingumui ugdyti galioja nuo 2025 m. vasario 2 d. Sertifikato ir konkretaus žinių lygio nereikia.',
      ],
      [
        'Skaidrumo pareigos (DI akto 50 straipsnis) taikomos nuo 2026 m. rugpjūčio 2 d., o Lietuvoje jų laikymąsi prižiūri Ryšių reguliavimo tarnyba (RRT).',
      ],
      [
        'Didelės rizikos taisyklės III priedo sritims, pavyzdžiui, darbuotojų atrankai ar fizinių asmenų kreditingumo vertinimui, taikomos nuo 2027 m. gruodžio 2 d.',
      ],
      [
        'Daugumai įmonių nereikia registruotis ES duomenų bazėje, skirti DI pareigūno ar atlikti poveikio pagrindinėms teisėms vertinimo.',
      ],
    ],
  },
  body: [
    {
      type: 'h2',
      id: 'sprendimu-schema-sesi-klausimai-apie-kiekviena-di-iranki',
      text: 'Sprendimų schema: šeši klausimai apie kiekvieną DI įrankį',
    },
    {
      type: 'p',
      content: [
        'Atsakykite į šiuos klausimus apie kiekvieną DI įrankį ar naudojimo atvejį. Užtenka lentelės, kurioje kiekvienam įrankiui skirta viena eilutė.',
      ],
    },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Ar tai DI sistema?' },
          ' DI aktas taikomas mašininėms sistemoms, kurios iš gaunamų įvedinių daro išvadą, kaip generuoti išvedinius, pavyzdžiui, predikcijas, turinį, rekomendacijas ar sprendimus (3 straipsnio 1 punktas). ChatGPT, Copilot ir kiti pokalbių asistentai yra DI sistemos. Paprasti taisyklėmis grįsti automatiniai atsakymai, pavyzdžiui, įprastas pranešimas „esu atostogose“, ',
          {
            link: 'Europos Komisijos 50 straipsnio gairėse',
            href: 'https://eur-lex.europa.eu/eli/C/2026/6005/oj',
          },
          ' DI sistemomis nelaikomi. ',
          { em: 'Jei tai ne DI sistema, DI aktas netaikomas.' },
        ],
        [
          { strong: 'Koks jūsų vaidmuo?' },
          ' Jei įrankį sukūrė kita bendrovė, o jūs jį naudojate darbe, esate diegėjas. Jei DI sistemą sukūrėte patys arba ją jums sukūrė kiti, o jūs pradedate ją naudoti savo vardu, esate jos tiekėjas, dažnai kartu ir diegėjas. ',
          { em: 'Kada vaidmuo pasikeičia, paaiškiname skyriuje „Tiekėjas ar diegėjas: koks jūsų vaidmuo“.' },
        ],
        [
          { strong: 'Ar tai draudžiama praktika?' },
          ' Pavyzdžiui, DI naudojimas darbuotojų ar kandidatų į darbą emocijoms numanyti iš veido, balso ar kitų biometrinių duomenų, įskaitant emocijų analizę darbo pokalbiuose vaizdo skambučiu. ',
          { em: 'Jei taip, tokio naudojimo atsisakykite: draudimai taikomi nuo 2025 m. vasario 2 d.' },
        ],
        [
          { strong: 'Ar naudojimas patenka į III priedo sritis?' },
          ' Pavyzdžiui, kandidatų atranka, darbuotojų rezultatų stebėjimas ir vertinimas, užduočių skirstymas pagal asmenybės bruožus, fizinių asmenų kreditingumo vertinimas, gyvybės ar sveikatos draudimo kainodara. ',
          {
            em: 'Jei taip, nuo 2027 m. gruodžio 2 d. paprastai taikomos didelės rizikos taisyklės (išimtis aprašyta poskyryje „Didelės rizikos DI sistemos“).',
          },
        ],
        [
          {
            strong: 'Ar jūsų siūloma DI sistema tiesiogiai sąveikauja su klientais ar kitais žmonėmis (pavyzdžiui, pokalbių robotas ar balso agentas jūsų svetainėje), ar naudodami DI kuriate tikroviškus vaizdus, garso ar vaizdo įrašus, kuriuos galima palaikyti tikrais, ar tekstus, kuriuos skelbiate visuomenei informuoti viešojo intereso klausimais?',
          },
          ' ',
          {
            em: 'Jei taip, taikomos 50 straipsnio skaidrumo pareigos (nuo 2026 m. rugpjūčio 2 d.). Vien tai, kad įmonės viduje naudojamas ChatGPT ar Copilot, šių pareigų nesukuria: pranešti naudotojui, kad jis sąveikauja su DI sistema, turi įrankio tiekėjas. Europos Komisijos teigimu, įprasti reklamos tekstai ir gaminių aprašymai nėra viešojo intereso tekstai, nebent juose yra teiginių, pavyzdžiui, apie sveikatą, vartotojų saugą ar tvarumą.',
          },
        ],
        [
          { strong: 'Ar žmonės, kurie naudoja įrankį, žino jo ribas ir jūsų taisykles?' },
          ' ',
          { em: 'DI raštingumo pareiga taikoma visais atvejais (nuo 2025 m. vasario 2 d.).' },
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Jei į 3, 4 ir 5 klausimus atsakėte neigiamai, jums lieka DI raštingumo pareiga. Asmens duomenims, kaip ir anksčiau, taikomas Bendrasis duomenų apsaugos reglamentas (BDAR).',
      ],
    },
    { type: 'p', content: ['Pavyzdžiui, trys dažni atvejai tokioje lentelėje atrodytų taip:'] },
    {
      type: 'table',
      head: ['DI įrankis ir paskirtis', 'Vaidmuo', 'Kas taikoma'],
      rows: [
        [
          'ChatGPT reklamos tekstams rašyti ir versti',
          'Diegėjas',
          'DI raštingumas: darbuotojai žino konkrečias rizikas, pavyzdžiui, haliucinacijas',
        ],
        [
          'Svetainės pokalbių robotas, kurį jums sukūrė programuotojai ir kuris veikia jūsų vardu',
          'Greičiausiai tiekėjas ir diegėjas',
          'Skaidrumas: pranešti, kad žmogus sąveikauja su DI sistema, nebent tai akivaizdu (50 straipsnio 1 dalis), ir pažymėti generuojamą tekstą kompiuterio skaitomu formatu (50 straipsnio 2 dalis); DI raštingumas',
        ],
        [
          'Iš tiekėjo įsigytas gyvenimo aprašymų atrankos įrankis',
          'Diegėjas',
          'Didelė rizika (III priedo 4 punktas): nuo 2027 m. gruodžio 2 d. diegėjo pareigos pagal 26 straipsnį, pavyzdžiui, žmogaus atliekama priežiūra ir žurnalų saugojimas; DI raštingumas',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Pasitikrinti padeda ir Europos Komisijos ',
        {
          link: 'DI akto atitikties tikrinimo priemonė',
          href: 'https://ai-act-service-desk.ec.europa.eu/en/eu-ai-act-compliance-checker',
        },
        ' (angl. Compliance Checker). Ji dar bandomoji, o Komisija pabrėžia, kad jos rezultatai yra tik informaciniai ir nėra teisinė konsultacija.',
      ],
    },
    {
      type: 'h2',
      id: 'kontrolinis-sarasas-ka-padaryti-dabar',
      text: 'Kontrolinis sąrašas: ką padaryti dabar',
    },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Surašykite DI įrankius ir naudojimo atvejus,' },
          ' įskaitant nemokamas paskyras, naršyklės plėtinius ir DI funkcijas įprastose programose. Kaip sudaryti tokį sąrašą, rašome ',
          {
            link: 'DI naudojimo tvarkos straipsnyje',
            href: '/blog/ai-use-policy#leidziamu-di-irankiu-sarasas-kaip-ji-sudaryti-ir-atnaujinti',
          },
          '.',
        ],
        [
          { strong: 'Prie kiekvieno įrankio įrašykite' },
          ' savo vaidmenį (tiekėjas ar diegėjas), rizikos lygį ir tai, ar taikomos skaidrumo pareigos.',
        ],
        [
          { strong: 'Atsisakykite draudžiamos praktikos,' },
          ' pavyzdžiui, nenaudokite DI darbuotojų ar kandidatų emocijoms numanyti iš veido ar balso.',
        ],
        [
          { strong: 'Pažymėkite III priedo atvejus' },
          ' ir pasirenkite iki 2027 m. gruodžio 2 d.: tiekėjo naudojimo instrukcija, už priežiūrą atsakingi žmonės, žurnalų saugojimas ir darbuotojų informavimas.',
        ],
        [
          { strong: 'Užtikrinkite skaidrumą:' },
          ' pokalbių robotas turi pranešti, kad jis yra DI, nebent tai akivaizdu; jei teikiate savo sistemą, kuri generuoja tekstą, vaizdus, garso ar vaizdo įrašus, jos išvediniai turi būti pažymėti kompiuterio skaitomu formatu (galima remtis modelio tiekėjo žymėjimu, jei jis atitinka 50 straipsnio 2 dalį); sintetinės sankaitos (angl. deepfake) turi būti paženklintos.',
        ],
        [{ strong: 'Imkitės DI raštingumo priemonių' }, ' pagal darbuotojų pareigybes ir jas užfiksuokite.'],
        [
          { strong: 'Patikrinkite asmens duomenų tvarkymą.' },
          ' DI aktas nedaro poveikio BDAR (2 straipsnio 7 dalis). Ką patikrinti, rašome straipsnyje apie ',
          { link: 'duomenų saugumą naudojant DI', href: '/blog/data-security-for-ai' },
          '.',
        ],
        [
          { strong: 'Jei DI stebi, vertina ar skirsto darbuotojų darbą,' },
          ' atsižvelkite ir į naują ',
          {
            link: 'Darbo kodekso 27 straipsnio 4 dalį',
            href: 'https://www.e-tar.lt/portal/lt/legalAct/3214cc32f53d11f1931cb92cd695db49',
          },
          ', kuri įsigalioja 2027 m. sausio 1 d. Ką ji reiškia, aiškiname ',
          {
            link: 'DI naudojimo tvarkos straipsnyje',
            href: '/blog/ai-use-policy#jei-di-stebi-vertina-ar-skirsto-darbuotoju-darba',
          },
          '.',
        ],
        [
          { strong: 'Paskirkite žmogų, kuris prižiūrės sąrašą,' },
          ' ir nustatykite peržiūros datą. Tai mūsų rekomendacija, o ne DI akto reikalavimas.',
        ],
      ],
    },
    { type: 'h2', id: 'ka-dokumentuoti', text: 'Ką dokumentuoti' },
    {
      type: 'table',
      head: ['Ką užfiksuoti', 'Ar to reikalauja DI aktas', 'Nuo kada'],
      rows: [
        [
          'DI įrankių sąrašas: paskirtis, vaidmuo, rizikos lygis, skaidrumo pareigos, atsakingas žmogus',
          'Ne. Tai mūsų rekomendacija: taip lengviau parodyti, ką darote',
          'Dabar',
        ],
        [
          'DI raštingumo priemonės: data, dalyviai, temos',
          'Pareiga imtis priemonių yra, o konkrečios formos nėra. Komisija nurodo, kad sertifikato nereikia ir apskaitą galima vesti vidaus dokumentuose',
          'Pareiga galioja nuo 2025 m. vasario 2 d.',
        ],
        [
          'Kur ir kaip žmonės informuojami apie DI',
          'Pareiga informuoti yra (50 straipsnis), o jos dokumentavimas yra mūsų rekomendacija',
          'Pareiga galioja nuo 2026 m. rugpjūčio 2 d.',
        ],
        [
          'Didelės rizikos sistemos žurnalai',
          'Taip, diegėjui, ne trumpiau kaip 6 mėnesius, jei žurnalai jo žinioje (26 straipsnio 6 dalis)',
          'Nuo 2027 m. gruodžio 2 d.',
        ],
        [
          'Darbuotojų ir jų atstovų informavimas prieš naudojant didelės rizikos DI darbo vietoje',
          'Taip (26 straipsnio 7 dalis)',
          'Nuo 2027 m. gruodžio 2 d.',
        ],
        [
          'Poveikio pagrindinėms teisėms vertinimas',
          'Tik 27 straipsnyje nurodytiems diegėjams',
          'Nuo 2027 m. gruodžio 2 d.',
        ],
        [
          'Tiekėjo vertinimas, kad jo III priedo sistema nėra didelės rizikos',
          'Taip, tiekėjui; jis taip pat ES duomenų bazėje užsiregistruoja pats ir užregistruoja sistemą (6 straipsnio 4 dalis, 49 straipsnio 2 dalis)',
          'Kai taikomos III priedo taisyklės, t. y. nuo 2027 m. gruodžio 2 d.',
        ],
      ],
    },
    { type: 'h2', id: 'ko-daugumai-imoniu-daryti-nereikia', text: 'Ko daugumai įmonių daryti nereikia' },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Registruotis ES duomenų bazėje.' },
          ' Diegėjai tai daro tik tada, kai yra valdžios institucijos, ES institucijos ar asmenys, veikiantys jų vardu, ir naudoja III priedo didelės rizikos sistemas (49 straipsnio 3 dalis).',
        ],
        [
          { strong: 'Gauti DI raštingumo sertifikato ar tikrinti darbuotojų žinių.' },
          ' 4 straipsnis nereikalauja garantuoti konkretaus lygio, o Komisija nurodo, kad nei sertifikato, nei žinių matavimo nereikia.',
        ],
        [
          { strong: 'Skirti DI pareigūno ar steigti DI komiteto.' },
          ' Komisijos teigimu, 4 straipsnio pareigai įvykdyti jokia konkreti valdymo struktūra neprivaloma.',
        ],
        [
          { strong: 'Atlikti poveikio pagrindinėms teisėms vertinimo,' },
          ' jei nesate viešosios teisės reglamentuojama įstaiga ar viešąsias paslaugas teikiantis privatus subjektas ir nenaudojate didelės rizikos DI kreditingumui vertinti ar gyvybės ir sveikatos draudimo kainai nustatyti (27 straipsnio 1 dalis).',
        ],
        [
          { strong: 'Atlikti atitikties vertinimo, rengti ES atitikties deklaracijos ar žymėti CE ženklu,' },
          ' jei nesate didelės rizikos DI sistemos tiekėjas. Tai tiekėjo pareigos (16 straipsnis).',
        ],
        [
          { strong: 'Ženklinti kiekvieno DI padėto parašyti teksto.' },
          ' Diegėjo pareiga taikoma tekstams, skelbiamiems visuomenei informuoti viešojo intereso klausimais, ir netaikoma, jei tekstą peržiūrėjo žmogus ar jam taikyta redakcinė kontrolė, o kas nors prisiima redakcinę atsakomybę (50 straipsnio 4 dalis). Paprastos rašybos patikros nepakanka: Komisija tikisi, kad bus peržiūrėtas turinys, įskaitant faktų patikrą.',
        ],
        [
          { strong: 'Vykdyti bendrosios paskirties DI modelių tiekėjų pareigų,' },
          ' jei modelio nekuriate, o tik jį naudojate ar jungiate į savo sistemą. Šios pareigos tenka modelių tiekėjams (V skyrius). Jūsų sistemai 50 straipsnio pareigos vis tiek taikomos.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'kas-pasikeite-2026-m-nauji-terminai-ir-lietuvos-istatymas',
      text: 'Kas pasikeitė 2026 m.: nauji terminai ir Lietuvos įstatymas',
    },
    {
      type: 'p',
      content: [
        '2026 m. liepos 8 d. priimtas ',
        {
          link: 'Reglamentas (ES) 2026/1744',
          href: 'https://eur-lex.europa.eu/legal-content/LT/TXT/HTML/?uri=CELEX:32026R1744',
        },
        ', kuriuo iš dalies pakeistas DI aktas (oficialus trumpasis pavadinimas: Bendrasis skaitmeninės srities dokumentų rinkinys dėl dirbtinio intelekto, dar vadinamas skaitmeniniu omnibusu dėl DI, angl. Digital Omnibus on AI). Jis paskelbtas Europos Sąjungos oficialiajame leidinyje 2026 m. liepos 24 d. ir įsigaliojo liepos 27 d. Įmonei svarbiausi keturi pakeitimai:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Didelės rizikos taisyklės atidėtos.' },
          ' III priede išvardytoms sritims jos taikomos nuo 2027 m. gruodžio 2 d., o DI sistemoms, susijusioms su I priede nurodytais gaminiais, nuo 2028 m. rugpjūčio 2 d. (113 straipsnis).',
        ],
        [
          { strong: 'DI raštingumo pareiga liko, bet suformuluota iš naujo.' },
          ' Tiekėjai ir diegėjai turi imtis priemonių, kurios padėtų ugdyti darbuotojų raštingumą DI srityje, tačiau neprivalo garantuoti konkretaus raštingumo lygio nė vienam žmogui (4 straipsnis).',
        ],
        [
          { strong: 'Du nauji draudimai.' },
          ' Nuo 2026 m. gruodžio 2 d. draudžiamos DI sistemos, kuriomis be asmens aiškaus sutikimo kuriami tikroviški jo intymaus pobūdžio vaizdai ar įrašai, ir sistemos, kuriomis kuriama vaikų seksualinio išnaudojimo medžiaga (5 straipsnio 1 dalies ba ir bb punktai).',
        ],
        [
          { strong: 'Pereinamasis turinio žymėjimo laikotarpis.' },
          ' Generatyvinio DI sistemų, pateiktų rinkai iki 2026 m. rugpjūčio 2 d., tiekėjai 50 straipsnio 2 dalies žymėjimo pareigą turėjo įvykdyti iki 2026 m. gruodžio 2 d. (111 straipsnio 4 dalis).',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Lietuvos Respublikos Seimas 2026 m. lapkričio 5 d. priėmė ',
        {
          link: 'Įstatymą dėl Europos Sąjungos Dirbtinio intelekto akto įgyvendinimo',
          href: 'https://www.e-tar.lt/portal/lt/legalAct/e2429c72e1c111f1ab45d33e859b1b3f',
        },
        ' (Nr. XV-1250), kuris įsigaliojo 2026 m. gruodžio 1 d. Jame nustatyta, kurios institucijos prižiūri DI akto laikymąsi, kaip nagrinėjami skundai, atliekami tyrimai ir skiriamos sankcijos.',
      ],
    },
    {
      type: 'table',
      head: ['Nuo kada', 'Kas pradedama taikyti', 'Kam aktualu'],
      rows: [
        [
          '2025 m. vasario 2 d.',
          'Draudžiama DI praktika (5 straipsnis) ir DI raštingumo pareiga (4 straipsnis)',
          'Visoms DI kuriančioms ir naudojančioms įmonėms',
        ],
        [
          '2025 m. rugpjūčio 2 d.',
          'Bendrosios paskirties DI modelių taisyklės (V skyrius)',
          'Modelių tiekėjams, pavyzdžiui, didžiųjų kalbos modelių kūrėjams',
        ],
        [
          '2026 m. rugpjūčio 2 d.',
          'Skaidrumo pareigos (50 straipsnis) ir dauguma kitų nuostatų',
          'Pokalbių robotų ir generatyvinio DI tiekėjams, sintetines sankaitas skelbiantiems diegėjams',
        ],
        [
          '2026 m. gruodžio 1 d.',
          'Lietuvos įstatymas dėl DI akto įgyvendinimo',
          'Visiems veiklos vykdytojams Lietuvoje',
        ],
        [
          '2026 m. gruodžio 2 d.',
          'Nauji draudimai: intymaus pobūdžio vaizdai be sutikimo ir vaikų seksualinio išnaudojimo medžiaga',
          'Visiems',
        ],
        [
          '2027 m. gruodžio 2 d.',
          'Didelės rizikos taisyklės III priedo sritims',
          'Pavyzdžiui, įmonėms, kurios DI naudoja kandidatams atrinkti, darbuotojams vertinti ar kreditingumui vertinti',
        ],
        [
          '2028 m. rugpjūčio 2 d.',
          'Didelės rizikos taisyklės I priedo gaminiams',
          'Gaminių, pavyzdžiui, medicinos priemonių ar liftų, gamintojams',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'tiekejas-ar-diegejas-koks-jusu-vaidmuo',
      text: 'Tiekėjas ar diegėjas: koks jūsų vaidmuo',
    },
    {
      type: 'p',
      content: [
        'DI aktas pareigas skirsto pagal vaidmenį. ',
        { strong: 'Tiekėjas' },
        ' yra tas, kas kuria DI sistemą arba nurodo ją sukurti ir pateikia rinkai ar pradeda naudoti savo vardu ar su savo prekių ženklu, už atlygį arba nemokamai (3 straipsnio 3 punktas). Pradėti naudoti reiškia ir pateikti sistemą savo reikmėms (3 straipsnio 11 punktas). ',
        { strong: 'Diegėjas' },
        ' yra tas, kas DI sistemą naudoja pagal savo įgaliojimus, išskyrus asmeninį neprofesinį naudojimą (3 straipsnio 4 punktas). Plačiau šias sąvokas aiškiname ',
        { link: 'DI žodyne', href: '/ai-glossary#provider-and-deployer' },
        '.',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Darbuotojai naudoja ChatGPT, Copilot ar vertimo programą.' },
          ' Diegėjas yra įmonė. Europos Komisijos gairėse paaiškinta, kad darbuotojai, veikiantys pagal įmonės nurodymus ir jai kontroliuojant, atskirais diegėjais nelaikomi.',
        ],
        [
          { strong: 'Svetainės pokalbių robotą jums sukūrė programuotojai, o jis veikia jūsų vardu.' },
          ' Pagal apibrėžtį tiekėjas greičiausiai esate jūs, nes sistemą užsakėte ir pradėjote naudoti savo vardu. Komisijos gairėse tiekėjo pavyzdys yra ir organizacija, kuri pokalbių robotą susikūrė pati ir naudoja savo reikmėms savo vardu. Kartu esate ir diegėjas.',
        ],
        [
          { strong: 'Jungiate kalbos modelį per API į savo programą.' },
          ' Esate savo DI sistemos tiekėjas: DI aktas tokį tiekėją vadina tolesnės grandies tiekėju (3 straipsnio 68 punktas). Bendrosios paskirties DI modeliams taikomos pareigos (V skyrius) tenka patiems modelių tiekėjams, tačiau 50 straipsnio pareigos jūsų sistemai tenka jums. Jei ji tiesiogiai sąveikauja su žmonėmis, turi pranešti, kad jie sąveikauja su DI sistema, o jei generuoja turinį, jos išvediniai paprastai turi būti pažymėti kompiuterio skaitomu formatu (žr. skaidrumo pareigas toliau).',
        ],
        [
          { strong: 'Užsakote reklamą agentūrai ir nesprendžiate, ar ir kaip ji naudos DI.' },
          ' Komisijos gairėse nurodyta, kad tokia įmonė diegėja nelaikoma.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Vaidmuo gali pasikeisti. Nuo 2027 m. gruodžio 2 d. (I priedo gaminiams nuo 2028 m. rugpjūčio 2 d.) diegėjas laikomas didelės rizikos DI sistemos tiekėju trimis atvejais (25 straipsnio 1 dalis). Pirma, jei uždeda savo pavadinimą ar prekių ženklą ant rinkai jau pateiktos didelės rizikos sistemos. Antra, jei atlieka esminį jos pakeitimą. Trečia, jei pakeičia DI sistemos, įskaitant bendrosios paskirties DI sistemą, numatytąją paskirtį taip, kad ji tampa didelės rizikos sistema. Todėl, jei svarstote bendrosios paskirties pokalbių asistentą naudoti, pavyzdžiui, kandidatams į darbą atrinkti, šį klausimą pirmiausia aptarkite su teisininku.',
      ],
    },
    {
      type: 'h2',
      id: 'kuriam-rizikos-lygiui-priklauso-jusu-di-naudojimas',
      text: 'Kuriam rizikos lygiui priklauso jūsų DI naudojimas',
    },
    {
      type: 'p',
      content: [
        {
          link: 'Europos Komisija',
          href: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai',
        },
        ' DI akto taisykles aiškina keturiais rizikos lygiais: nepriimtina rizika (draudžiama praktika), didelė rizika, skaidrumo rizika ir minimali rizika arba jokios rizikos.',
      ],
    },
    { type: 'h3', id: 'draudziama-di-praktika-5-straipsnis', text: 'Draudžiama DI praktika (5 straipsnis)' },
    { type: 'p', content: ['Draudimai taikomi nuo 2025 m. vasario 2 d. Daugumai įmonių aktualiausi šie:'] },
    {
      type: 'ul',
      items: [
        [
          'DI naudojimas fizinio asmens emocijoms numanyti darbo ir švietimo įstaigų srityse iš biometrinių duomenų, pavyzdžiui, veido ar balso, išskyrus atvejus, kai to reikia dėl medicininių ar saugos priežasčių; ',
          {
            link: 'Komisijos gairėse dėl draudžiamos DI praktikos',
            href: 'https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-prohibited-artificial-intelligence-ai-practices-defined-ai-act',
          },
          ' nurodyta, kad draudimas taikomas ir kandidatams atrankos metu, o emocijų numanymas iš rašytinio teksto į jį nepatenka;',
        ],
        [
          'DI, kuris manipuliuoja žmonėmis ar juos apgaudinėja arba išnaudoja jų pažeidžiamumą dėl amžiaus, negalios ar socialinės ar ekonominės padėties, kai tai daro ar gali daryti didelę žalą;',
        ],
        [
          'socialinis reitingavimas, kai dėl jo su žmonėmis elgiamasi žalingai ar nepalankiai kitame kontekste nei tame, kuriame buvo surinkti duomenys, arba nepagrįstai ar neproporcingai;',
        ],
        [
          'biometrinis kategorizavimas, siekiant nustatyti ar numanyti žmonių rasę, politines pažiūras, narystę profesinėse sąjungose, religinius ar filosofinius įsitikinimus, lytinį gyvenimą ar seksualinę orientaciją;',
        ],
        [
          'netikslingas veido atvaizdų rinkimas iš interneto ar vaizdo stebėjimo įrašų, siekiant sukurti ar išplėsti veido atpažinimo duomenų bazes.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Nuo 2026 m. gruodžio 2 d. draudžiamos ir DI sistemos, kuriomis be asmens aiškaus sutikimo kuriami tikroviški jo intymaus pobūdžio vaizdai ar įrašai, ir sistemos, kuriomis kuriama vaikų seksualinio išnaudojimo medžiaga (5 straipsnio 1 dalies ba ir bb punktai).',
      ],
    },
    {
      type: 'h3',
      id: 'dideles-rizikos-di-sistemos-6-straipsnis-i-ir-iii-priedai',
      text: 'Didelės rizikos DI sistemos (6 straipsnis, I ir III priedai)',
    },
    {
      type: 'p',
      content: [
        'Didelės rizikos (kartais vadinamos ir aukštos rizikos) DI sistemos yra dviejų rūšių. Pirmoji: DI, kuris yra I priedo gaminio, pavyzdžiui, medicinos priemonės, saugos komponentas arba pats yra toks gaminys, kai gaminio atitikties vertinimą turi atlikti trečioji šalis. Antroji: DI, naudojamas III priede išvardytose srityse. Daugumai įmonių aktualiausi III priedo atvejai:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Užimtumas ir darbuotojų valdymas (4 punktas):' },
          ' DI įdarbinimui ar atrankai, pavyzdžiui, tiksliniams darbo skelbimams teikti, darbo prašymams analizuoti ir filtruoti, kandidatams vertinti; DI, naudojamas priimant sprendimus dėl darbo santykių sąlygų, paaukštinimo ar atleidimo, skirstant užduotis pagal individualų elgesį ar asmenybės bruožus, stebint ir vertinant darbuotojų rezultatus bei elgesį.',
        ],
        [
          { strong: 'Kreditingumas (5 punkto b papunktis):' },
          ' DI fizinių asmenų kreditingumui vertinti ar kredito reitingui nustatyti, išskyrus finansinio sukčiavimo atvejų aptikimą.',
        ],
        [
          { strong: 'Gyvybės ir sveikatos draudimas (5 punkto c papunktis):' },
          ' DI fizinių asmenų rizikai vertinti ir kainai nustatyti.',
        ],
        [
          { strong: 'Biometrija (1 punktas):' },
          ' nuotolinis biometrinis tapatybės nustatymas, biometrinis kategorizavimas pagal neskelbtinus požymius ir emocijų atpažinimas. Biometrinis sutikrinimas, kuriuo tik patvirtinama, kad žmogus yra tas, kuo prisistato, čia nepatenka.',
        ],
        [
          { strong: 'Kitos sritys:' },
          ' ypatingos svarbos infrastruktūra, švietimas ir profesinis mokymas, pagrindinės viešosios paslaugos ir išmokos, teisėsauga, migracija, teisingumo vykdymas ir demokratiniai procesai.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Ne kiekviena sistema, veikianti III priedo srityje, automatiškai yra didelės rizikos. Ji tokia nelaikoma, jei nekelia didelės rizikos, susijusios su žala sveikatai, saugai ar pagrindinėms teisėms, pavyzdžiui, atlieka tik siaurą procedūrinę ar parengiamąją užduotį (6 straipsnio 3 dalis). Tačiau III priedo sistema, kuri profiliuoja fizinius asmenis, visada laikoma didelės rizikos. Tiekėjas, nusprendęs, kad jo III priedo sistema nėra didelės rizikos, savo vertinimą turi dokumentuoti prieš pateikdamas sistemą rinkai ar pradėdamas ją naudoti (6 straipsnio 4 dalis). ',
        {
          link: 'Europos Komisijos gairės dėl didelės rizikos sistemų klasifikavimo',
          href: 'https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-high-risk-systems',
        },
        ' dar nepriimtos: Komisijos puslapyje, atnaujintame 2026 m. gruodžio 1 d., skelbiamas jų projektas.',
      ],
    },
    {
      type: 'p',
      content: ['Jei didelės rizikos sistemą naudojate kaip diegėjas, nuo 2027 m. gruodžio 2 d. turėsite:'],
    },
    {
      type: 'ul',
      items: [
        ['naudoti ją pagal tiekėjo naudojimo instrukciją (26 straipsnio 1 dalis);'],
        [
          'žmogaus atliekamą priežiūrą pavesti žmonėms, kurie turi reikiamą kompetenciją, kvalifikaciją ir įgaliojimus (2 dalis);',
        ],
        [
          'jei kontroliuojate įvesties duomenis, užtikrinti, kad jie būtų aktualūs ir pakankamai reprezentatyvūs (4 dalis);',
        ],
        [
          'stebėti sistemos veikimą; jei ji gali kelti riziką, sustabdyti jos naudojimą ir informuoti tiekėją bei rinkos priežiūros instituciją, o apie rimtus incidentus pranešti (5 dalis);',
        ],
        [
          'saugoti automatiškai generuojamus žurnalus ne trumpiau kaip šešis mėnesius, jei jie yra jūsų žinioje (6 dalis);',
        ],
        [
          'prieš pradėdami naudoti sistemą darbo vietoje, informuoti darbuotojų atstovus ir darbuotojus (7 dalis);',
        ],
        [
          'informuoti žmones, kad jų atžvilgiu naudojama didelės rizikos DI sistema, kai ją naudodami priimate su jais susijusius sprendimus ar padedate juos priimti (11 dalis);',
        ],
        [
          'atlikti poveikio pagrindinėms teisėms vertinimą, jei esate viešosios teisės reglamentuojama įstaiga ar viešąsias paslaugas teikiantis privatus subjektas, arba jei sistemą naudojate kreditingumui vertinti ar gyvybės ir sveikatos draudimo kainai nustatyti (27 straipsnis).',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Sistemoms, kurios rinkai pateiktos ar pradėtos naudoti iki 2027 m. gruodžio 2 d., šios taisyklės taikomos tik tada, jei nuo tos dienos reikšmingai pasikeičia jų konstrukcija (111 straipsnio 2 dalis). Paklauskite tiekėjo, kaip jis ketina jų laikytis.',
      ],
    },
    { type: 'h3', id: 'skaidrumo-pareigos-50-straipsnis', text: 'Skaidrumo pareigos (50 straipsnis)' },
    { type: 'p', content: ['Taikomos nuo 2026 m. rugpjūčio 2 d.:'] },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Tiekėjas' },
          ' užtikrina, kad žmogus, tiesiogiai sąveikaujantis su DI sistema, pavyzdžiui, pokalbių robotu, būtų apie tai informuotas, nebent tai akivaizdu pagrįstai informuotam, pastabiam ir nuovokiam žmogui (1 dalis).',
        ],
        [
          { strong: 'Turinį generuojančios DI sistemos tiekėjas' },
          ', įskaitant įmonę, kurios pokalbių robotas veikia kitos bendrovės modeliu, užtikrina, kad sistemos sukurtas garso, vaizdo ar teksto turinys būtų pažymėtas kompiuterio skaitomu formatu ir būtų galima nustatyti, kad jis sukurtas dirbtinai. Komisijos gairėse leidžiama remtis modelio tiekėjo žymėjimo sprendimu, jei jis atitinka 50 straipsnio 2 dalies reikalavimus, tačiau atsakomybė įrodyti atitiktį lieka sistemos tiekėjui. Pareiga netaikoma, kai sistema atlieka pagalbinę standartinio redagavimo funkciją arba iš esmės nekeičia diegėjo pateiktų duomenų ar jų prasmės (2 dalis).',
        ],
        [
          { strong: 'Diegėjas' },
          ', kurio naudojama DI sistema sukuria ar pakeičia vaizdus, garso ar vaizdo įrašus, laikomus sintetine sankaita, atskleidžia, kad turinys sukurtas ar pakeistas dirbtinai (4 dalis).',
        ],
        [
          { strong: 'Diegėjas' },
          ', kuris DI sukurtą tekstą skelbia siekdamas informuoti visuomenę viešojo intereso klausimais, tai atskleidžia, nebent tekstą peržiūrėjo žmogus ar jam taikyta redakcinė kontrolė ir kas nors prisiima redakcinę atsakomybę už jo paskelbimą (4 dalis).',
        ],
        [
          { strong: 'Diegėjas' },
          ', naudojantis emocijų atpažinimo ar biometrinio kategorizavimo sistemą, informuoja žmones, kuriems ji taikoma (3 dalis).',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Informacija pateikiama aiškiai ir matomai ne vėliau kaip pirmosios sąveikos metu (5 dalis). 50 straipsnio 1 dalis taikoma ir DI agentams, kurie rašo ar skambina žmonėms: Komisijos gairėse nurodyta, kad jie turi atskleisti, jog yra DI, ir kieno vardu veikia. DI sukurtam turiniui žymėti ES yra parengusi ',
        {
          link: 'tris neprivalomas piktogramas',
          href: 'https://digital-strategy.ec.europa.eu/en/factpages/quick-facts-transparency-rules-ai-systems',
        },
        '. Komisijos 50 straipsnio gairėse paaiškinta, kad kai klientų aptarnavimo darbuotojai bendraudami naudojasi DI pagalbinėmis priemonėmis, tai nėra tiesioginė žmogaus ir DI sąveika. Tačiau vien galimybė žmogui peržiūrėti DI atsakymus neturėtų būti naudojama siekiant išvengti pareigos informuoti. Kaip apie DI pasakyti klientams, rašome ',
        {
          link: 'DI naudojimo tvarkos straipsnyje',
          href: '/blog/ai-use-policy#kam-reikalinga-kiekviena-taisykle',
        },
        ', o pareigų santrauką rasite ',
        { link: 'DI žodyne', href: '/ai-glossary#transparency-obligations' },
        '.',
      ],
    },
    { type: 'h3', id: 'visi-kiti-di-naudojimo-atvejai', text: 'Visi kiti DI naudojimo atvejai' },
    {
      type: 'p',
      content: [
        'Europos Komisija nurodo, kad DI aktas nenustato taisyklių minimalios rizikos arba jokios rizikos nekeliančiam DI ir kad jam priskiriama didžioji dauguma šiuo metu ES naudojamų DI sistemų, pavyzdžiui, šlamšto filtrai. Net ir tokį DI naudojančiai įmonei lieka DI raštingumo pareiga, nes ji taikoma visiems tiekėjams ir diegėjams.',
      ],
    },
    {
      type: 'h2',
      id: 'di-rastingumas-pareiga-kuri-galioja-jau-dabar',
      text: 'DI raštingumas: pareiga, kuri galioja jau dabar',
    },
    {
      type: 'p',
      content: [
        'Pagal DI akto 4 straipsnį tiekėjai ir diegėjai imasi priemonių, kad padėtų ugdyti savo darbuotojų ir kitų asmenų, kurie jų vardu dirba su DI sistemomis, ',
        { link: 'raštingumą DI srityje', href: '/ai-glossary#ai-literacy' },
        '. Jos parenkamos atsižvelgiant į tų žmonių technines žinias, patirtį, išsilavinimą ir kontekstą, kuriame DI naudojamas. Pagal šią pareigą neprivaloma garantuoti konkretaus raštingumo lygio nė vienam žmogui. Pareiga taikoma nuo 2025 m. vasario 2 d.',
      ],
    },
    {
      type: 'p',
      content: [
        'Ką apie tai sako ',
        {
          link: 'Europos Komisija',
          href: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers',
        },
        ':',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          'Pareiga taikoma ir įmonei, kurios darbuotojai ChatGPT naudoja reklamos tekstams rašyti ar versti: jie turi žinoti konkrečias rizikas, pavyzdžiui, ',
          { link: 'haliucinacijas', href: '/ai-glossary#hallucination' },
          '.',
        ],
        [
          '„Kiti asmenys“ nebūtinai yra darbuotojai: tai gali būti, pavyzdžiui, rangovas ar paslaugų teikėjas.',
        ],
        ['Sertifikato nereikia, o mokymų ir kitų priemonių apskaitą galima vesti vidaus dokumentuose.'],
        [
          'Darbuotojų žinių matuoti nereikia, o atskiro DI pareigūno ar valdymo struktūros 4 straipsnis nereikalauja.',
        ],
        [
          'Daugeliu atvejų vien paprašyti darbuotojų perskaityti naudojimo instrukcijas gali būti neveiksminga.',
        ],
        ['Šios pareigos laikymąsi nuo 2026 m. rugpjūčio 2 d. prižiūri ir užtikrina nacionalinės rinkos priežiūros institucijos.'],
      ],
    },
    {
      type: 'p',
      content: [
        'Komisija siūlo, kad raštingumo priemonės apimtų bent keturis dalykus. Pirma, bendras supratimas apie DI organizacijoje: kas tai, kokį DI naudojate, kokios jo galimybės ir pavojai. Antra, jūsų vaidmuo: kuriate DI ar naudojate kitų sukurtą. Trečia, naudojamų sistemų rizika. Ketvirta, priemonės, pritaikytos prie žmonių žinių ir naudojimo konteksto.',
      ],
    },
    {
      type: 'p',
      content: [
        'Lietuvoje pagal įgyvendinimo įstatymą DI raštingumo didinimo veiklas verslui organizuoja valstybės technologijų ir inovacijų politiką įgyvendinanti institucija (',
        {
          link: 'RRT svetainėje',
          href: 'https://rrt.lt/veiklos-sritys/skaitmenine-erdve/di-informacija/di-reguliavimas',
        },
        ' nurodyta, kad tai Inovacijų agentūra), o valstybės ir savivaldybių institucijoms Valstybės skaitmeninių sprendimų agentūra. Kuri iš Lietuvos rinkos priežiūros institucijų prižiūri, kaip laikomasi pačios DI raštingumo pareigos, įstatyme nenurodyta.',
      ],
    },
    {
      type: 'p',
      content: [
        'Mūsų patarimas mažai ar vidutinei įmonei: vienas trumpas užsiėmimas visiems (ką galima ir ko negalima įkelti į DI įrankius, kaip tikrinti atsakymus, kas atsako už rezultatą) ir išsamesnis tiems, kurių darbe DI turi įtakos klientams ar sprendimams dėl žmonių. Mokymus užfiksuokite vieno puslapio apskaitoje: data, dalyviai, temos. Tokie užsiėmimai yra mūsų ',
        { link: 'DI mokymų įmonėms ir vadovams', href: '/services/ai-training' },
        ' dalis.',
      ],
    },
    {
      type: 'h2',
      id: 'kas-lietuvoje-priziuri-di-akto-laikymasi',
      text: 'Kas Lietuvoje prižiūri DI akto laikymąsi',
    },
    {
      type: 'p',
      content: [
        'Įstatymas dėl Europos Sąjungos Dirbtinio intelekto akto įgyvendinimo (Nr. XV-1250) galioja nuo 2026 m. gruodžio 1 d. Daugumai įmonių svarbiausia:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Ryšių reguliavimo tarnyba (RRT)' },
          ' atlieka bendrojo kontaktinio punkto funkcijas, koordinuoja kitas rinkos priežiūros institucijas ir prižiūri, kaip laikomasi DI akto 50 straipsnio skaidrumo reikalavimų (įstatymo 10 straipsnio 5 dalis).',
        ],
        [
          { strong: 'Didelės rizikos DI sistemų rinkos priežiūra paskirstyta pagal sritis' },
          ' (10 straipsnio 1 dalis). RRT duomenimis, rinkos priežiūrą atlieka 11 institucijų. Kiekviena jų savo srityje prižiūri ir draudžiamos DI praktikos draudimų laikymąsi (10 straipsnio 2 dalies 2 punktas).',
        ],
        [
          { strong: 'DI raštingumo pareiga.' },
          ' ',
          { link: 'Europos Komisija', href: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers' },
          ' nurodo, kad DI akto 4 straipsnio laikymąsi nuo 2026 m. rugpjūčio 2 d. prižiūri ir užtikrina nacionalinės rinkos priežiūros institucijos. Kuri iš jų tai daro Lietuvoje, ',
          { link: 'įstatyme Nr. XV-1250', href: 'https://www.e-tar.lt/portal/lt/legalAct/e2429c72e1c111f1ab45d33e859b1b3f' },
          ' nenurodyta, tačiau pareiga vis tiek galioja.',
        ],
        [
          { strong: 'Konsultacijos.' },
          ' Prieš pateikiant DI sistemą rinkai ar pradedant ją naudoti, verslą konsultuoja valstybės technologijų ir inovacijų politiką įgyvendinanti institucija (5 straipsnis), o didelės rizikos sistemas pateikus rinkai ar pradėjus naudoti, rinkos priežiūros institucijos (10 straipsnio 2 dalies 3 punktas).',
        ],
        [
          { strong: 'Skundai.' },
          ' Bet kuris asmuo, turintis pagrindo manyti, kad DI aktas pažeistas, gali pateikti skundą rinkos priežiūros institucijai (14 straipsnis). Priimtas skundas turi būti išnagrinėtas per 4 mėnesius, o pratęsus terminą, ne vėliau kaip per 6 mėnesius nuo jo gavimo (18 straipsnis). Skundą atsisakoma nagrinėti, jei skundžiami veiksmai nepriklauso nė vienos rinkos priežiūros institucijos kompetencijai (15 straipsnio 6 dalies 1 punktas).',
        ],
      ],
    },
    {
      type: 'table',
      head: ['III priedo sritis', 'Rinkos priežiūros institucija pagal įstatymą'],
      rows: [
        ['1 punktas: biometrija', 'Valstybinė duomenų apsaugos inspekcija'],
        [
          '2 punktas: ypatingos svarbos infrastruktūra',
          'Lietuvos transporto saugos administracija (kelių eismas), Ryšių reguliavimo tarnyba (ypatingos svarbos skaitmeninė infrastruktūra), Valstybinė energetikos reguliavimo taryba (vandens, dujų, šilumos ir elektros energijos tiekimas)',
        ],
        [
          '3 punktas: švietimas ir profesinis mokymas',
          'Nacionalinė švietimo agentūra (švietimo įstaigos, išskyrus aukštąsias mokyklas), Studijų kokybės vertinimo centras (aukštosios mokyklos)',
        ],
        [
          '4 punktas: užimtumas ir darbuotojų valdymas',
          'Valstybinė darbo inspekcija prie Socialinės apsaugos ir darbo ministerijos',
        ],
        [
          '5 punkto a papunktis: viešosios paramos išmokos ir paslaugos',
          'Socialinių paslaugų priežiūros departamentas prie Socialinės apsaugos ir darbo ministerijos (socialinių paslaugų ir socialinių išmokų srityse)',
        ],
        [
          '5 punkto b ir c papunkčiai: kreditingumas, gyvybės ir sveikatos draudimas',
          'Lietuvos bankas, kai šias sistemas finansinėms ir draudimo paslaugoms teikti naudoja jo prižiūrimi finansų rinkos dalyviai',
        ],
        [
          '5 punkto d papunktis, 6, 7 ir 8 punktai: skubios pagalbos skambučiai, teisėsauga, migracija, teisingumo vykdymas ir demokratiniai procesai',
          'Valstybinė duomenų apsaugos inspekcija',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        '5 punkto b ir c papunkčiuose nurodytoms sistemoms, kurias naudoja Lietuvos banko neprižiūrimos įmonės, rinkos priežiūros institucija įstatyme nenurodyta.',
      ],
    },
    {
      type: 'p',
      content: [
        'Su I priedo gaminiais susijusias didelės rizikos sistemas prižiūri Ryšių reguliavimo tarnyba, Lietuvos transporto saugos administracija, Valstybinė akreditavimo sveikatos priežiūros veiklai tarnyba prie Sveikatos apsaugos ministerijos, Valstybinė darbo inspekcija prie Socialinės apsaugos ir darbo ministerijos ir Valstybinė vartotojų teisių apsaugos tarnyba, kiekviena pagal tam tikrus ES derinamuosius teisės aktus (10 straipsnio 1 dalies 1 punktas).',
      ],
    },
    {
      type: 'h2',
      id: 'baudos-ka-nustato-di-aktas-ir-lietuvos-istatymas',
      text: 'Baudos: ką nustato DI aktas ir Lietuvos įstatymas',
    },
    { type: 'p', content: ['DI akto 99 straipsnyje nustatytos didžiausios administracinės baudos:'] },
    {
      type: 'ul',
      items: [
        [
          'už draudžiamą DI praktiką: iki 35 000 000 EUR arba, jei pažeidėjas yra įmonė, iki 7 proc. jos bendros pasaulinės praėjusių finansinių metų metinės apyvartos, taikant didesnę sumą;',
        ],
        [
          'už kitų išvardytų pareigų nevykdymą, įskaitant didelės rizikos sistemų diegėjų pareigas (26 straipsnis) ir skaidrumo pareigas (50 straipsnis): iki 15 000 000 EUR arba iki 3 proc. apyvartos;',
        ],
        [
          'už neteisingą, neišsamią ar klaidinančią informaciją, pateiktą notifikuotosioms įstaigoms ar nacionalinėms kompetentingoms institucijoms atsakant į jų prašymą: iki 7 500 000 EUR arba iki 1 proc. apyvartos.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        '4 straipsnis (DI raštingumo pareiga) šiose 99 straipsnio dalyse nenurodytas. Mažosioms ir vidutinėms įmonėms (MVĮ), įskaitant startuolius, taikoma mažesnė iš šių dviejų sumų (6 dalis). Mažoms vidutinės kapitalizacijos įmonėms (MVKĮ) mažesnė suma taikoma už antrame ir trečiame punkte nurodytus pažeidimus (6a dalis).',
      ],
    },
    {
      type: 'p',
      content: [
        'Lietuvos įstatyme nustatyta, kad rinkos priežiūros institucija už pažeidimą gali skirti baudą arba įspėjimą (24 straipsnis). Sankcijos skiriamos už DI akto 99 straipsnio 3, 4 ir 5 dalyse nurodytus pažeidimus, už informacijos nepateikimą ar trukdymą institucijai ir už jos sprendimų, įskaitant privalomuosius nurodymus, nevykdymą (23 straipsnio 1 dalis). Įspėjimas skiriamas, kai pažeidimas mažareikšmis: veiklos vykdytojas nesukėlė didelės žalos kitų asmenų teisėms ir teisėtiems interesams, nutraukė pažeidimą ir pašalino jo pasekmes, o reikalavimų laikymąsi galima užtikrinti ir be baudos. Baudos dydis nustatomas dviem etapais: pirmiausia pagal pažeidimo sunkumą (lengvas, vidutinis ar sunkus) ir pažeidėjo praėjusių finansinių metų pajamas, paskui jis mažinamas arba didinamas atsižvelgiant į lengvinančias ir sunkinančias aplinkybes (27 straipsnis). Lengvinančia aplinkybe laikoma, pavyzdžiui, tai, kad pažeidėjas savo noru nutraukė pažeidimą ar padėjo institucijai išaiškinti jo aplinkybes (26 straipsnis). Sprendimas skirti sankciją gali būti priimtas ne vėliau kaip per 5 metus nuo pažeidimo, o baudą reikia sumokėti per 3 mėnesius nuo sprendimo gavimo (23 ir 29 straipsniai).',
      ],
    },
    { type: 'h2', id: 'kaip-galime-padeti', text: 'Kaip galime padėti' },
    {
      type: 'p',
      content: [
        'DI naudojimo taisyklės yra mūsų ',
        { link: 'DI diegimo ir strategijos paslaugos', href: '/services/ai-strategy' },
        ' dalis. Kartu su jūsų komanda susitariame, kas tvirtina naujus DI įrankius, kokius duomenis į juos galima įkelti ir kaip tikrinami rezultatai, ir ',
        { link: 'mokome darbuotojus bei vadovus dirbti su DI', href: '/services/ai-training' },
        '. Teisinį vertinimą atlieka jūsų teisininkas ar duomenų apsaugos pareigūnas.',
      ],
    },
    {
      type: 'p',
      content: [
        'Maxwell Software Solutions kuria individualius DI sprendimus įmonėms Lietuvoje ir ES: DI agentus ir automatizavimą, verslo procesų automatizavimą, dokumentų tikrinimą ir duomenų išgavimą, DI diegimą ir strategiją bei DI produktus. Taip pat teikiame programinės įrangos inžinerijos paslaugas. ',
        { link: 'Susisiekite su mumis', href: '/contact' },
        ' ir papasakokite, kokius DI įrankius naudojate ar planuojate naudoti.',
      ],
    },
  ],
  keyPoints: {
    heading: 'Svarbiausia',
    items: [
      'Pirmas žingsnis: surašykite visus DI įrankius, įskaitant nemokamas paskyras, ir prie kiekvieno pažymėkite vaidmenį, rizikos lygį ir skaidrumo pareigas.',
      'Jei DI parengtus atsakymus tinkamai peržiūri ir išsiunčia darbuotojai, pagal Europos Komisijos gaires klientams pranešti, kad juos padėjo parengti DI, nereikia.',
      'Už draudžiamą DI praktiką gresia iki 35 mln. EUR arba 7 proc. pasaulinės metinės apyvartos bauda; MVĮ taikoma mažesnė iš šių sumų.',
      'Užimtumo srityje didelės rizikos DI sistemų rinkos priežiūrą Lietuvoje atlieka Valstybinė darbo inspekcija, o biometrijos srityje Valstybinė duomenų apsaugos inspekcija.',
    ],
  },
  faq: {
    heading: 'DUK',
    items: [
      {
        question: 'Ar DI aktas taikomas mažai įmonei, kuri naudoja tik ChatGPT ar Copilot?',
        answer: 'Taip. Įmonė, kuri DI sistemą naudoja darbe, pagal DI aktą yra diegėja, o išimties pagal įmonės dydį nėra. Jai taikoma DI raštingumo pareiga ir draudžiamos praktikos draudimai, o skaidrumo pareigos tik tam tikrais atvejais, pavyzdžiui, kai ji skelbia DI sukurtus tikroviškus vaizdus, garso ar vaizdo įrašus, kuriuos galima palaikyti tikrais. Europos Komisija nurodo, kad raštingumo pareiga taikoma ir tada, kai darbuotojai ChatGPT naudoja reklamos tekstams rašyti ar versti. Daugiau pareigų atsiranda, kai DI naudojamas didelės rizikos srityje, pavyzdžiui, kandidatams į darbą atrinkti.',
      },
      {
        question: 'Ar DI akto taikymas atidėtas?',
        answer: 'Iš dalies. Reglamentu (ES) 2026/1744 didelės rizikos taisyklių taikymas III priedo sritims atidėtas iki 2027 m. gruodžio 2 d., o I priedo gaminiams iki 2028 m. rugpjūčio 2 d. Draudimai ir DI raštingumo pareiga taikomi nuo 2025 m. vasario 2 d., o skaidrumo pareigos nuo 2026 m. rugpjūčio 2 d.',
      },
      {
        question: 'Ar DI mokymai darbuotojams privalomi?',
        answer: 'Konkrečios mokymų formos DI aktas nenustato, bet imtis priemonių privaloma: jos turi padėti ugdyti darbuotojų raštingumą DI srityje, nors konkretaus lygio pasiekti nereikalaujama. Europos Komisija nurodo, kad sertifikato nereikia, apskaitą galima vesti vidaus dokumentuose, o vien paprašyti darbuotojų perskaityti naudojimo instrukcijas daugeliu atvejų gali būti neveiksminga. Mūsų nuomone, trumpi, pagal darbuotojų pareigybes pritaikyti mokymai ir paprasta jų apskaita yra praktiškas būdas imtis šios pareigos reikalaujamų priemonių.',
      },
      {
        question: 'Ar už DI raštingumo pareigos nevykdymą gresia bauda?',
        answer: 'DI akto 99 straipsnio 3, 4 ir 5 dalyse, kuriose nustatytos didžiausios baudos, 4 straipsnis nenurodytas. Pagal 99 straipsnio 1 dalį taisykles dėl sankcijų už bet kokius reglamento pažeidimus nustato valstybės narės. Europos Komisija nurodo, kad 4 straipsnio laikymąsi nuo 2026 m. rugpjūčio 2 d. prižiūri ir užtikrina nacionalinės rinkos priežiūros institucijos, kurios galėtų taikyti sankcijas pagal nacionalinę teisę. Lietuvos įstatyme Nr. XV-1250 nenurodyta, kuri institucija prižiūri 4 straipsnio laikymąsi. Sankcijos jame numatytos už DI akto 99 straipsnio 3, 4 ir 5 dalyse nurodytus pažeidimus, už informacijos nepateikimą ar trukdymą institucijai ir už rinkos priežiūros institucijos sprendimų, įskaitant privalomuosius nurodymus, nevykdymą (23 straipsnio 1 dalis). Pati pareiga galioja, todėl verta užfiksuoti, ką darote: datą, dalyvius ir temas.',
      },
      {
        question: 'Kas Lietuvoje prižiūri, kaip laikomasi DI akto?',
        answer: 'Pagal 2026 m. gruodžio 1 d. įsigaliojusį įstatymą Nr. XV-1250 Ryšių reguliavimo tarnyba yra bendrasis kontaktinis punktas ir prižiūri 50 straipsnio skaidrumo reikalavimų laikymąsi. Didelės rizikos DI sistemų rinkos priežiūra paskirstyta pagal sritis: pavyzdžiui, užimtumo srityje tai Valstybinė darbo inspekcija, biometrijos srityje Valstybinė duomenų apsaugos inspekcija, o finansų rinkos dalyvių kreditingumo ir draudimo sistemoms Lietuvos bankas. Europos Komisija nurodo, kad DI raštingumo pareigos (4 straipsnis) laikymąsi nuo 2026 m. rugpjūčio 2 d. prižiūri nacionalinės rinkos priežiūros institucijos, tačiau įstatyme nenurodyta, kuri iš jų tai daro Lietuvoje.',
      },
      {
        question: 'Kokios baudos gresia pagal DI aktą?',
        answer: 'Didžiausios baudos siekia 35 mln. EUR arba 7 proc. pasaulinės metinės apyvartos už draudžiamą praktiką, 15 mln. EUR arba 3 proc. už kitų išvardytų pareigų, pavyzdžiui, skaidrumo, nevykdymą ir 7,5 mln. EUR arba 1 proc. už neteisingą ar klaidinančią informaciją institucijoms. Įmonėms riba yra didesnė iš dviejų sumų, o MVĮ mažesnė. Lietuvos įstatyme numatyta, kad už mažareikšmį pažeidimą skiriamas įspėjimas, o baudos dydis priklauso nuo pažeidimo sunkumo ir pažeidėjo pajamų.',
      },
      {
        question: 'Ar klientams reikia pranešti, kad atsakymą padėjo parašyti DI?',
        answer: 'Ne, jei DI parengtą atsakymą tinkamai peržiūri ir išsiunčia darbuotojas: tada klientams pranešti, kad atsakymą padėjo parengti DI, nereikia. Taip, jei atsakymus klientui siunčia pats DI: tada klientas turi būti informuotas, kad sąveikauja su DI sistema. Tai paaiškinta Europos Komisijos 50 straipsnio gairėse: kai klientų aptarnavimo darbuotojai bendraudami naudojasi DI pagalbinėmis priemonėmis, tai nėra tiesioginė žmogaus ir DI sąveika, tačiau vien galimybė peržiūrėti DI atsakymus nuo pareigos informuoti neatleidžia. Gairės nėra privalomos.',
      },
    ],
  },
  sources: {
    heading: 'Šaltiniai',
    note: 'Visi šaltiniai perskaityti 2026 m. gruodžio 22 d.',
    items: [
      {
        title: 'Reglamentas (ES) 2024/1689 (Dirbtinio intelekto aktas), 2, 3, 4, 5, 6, 16, 25, 26, 27, 49, 50, 99, 111 ir 113 straipsniai, I ir III priedai, konsoliduotas tekstas su Reglamento (ES) 2026/1744 pakeitimais, 2026 m. liepos 27 d. redakcija, EUR-Lex',
        url: 'https://eur-lex.europa.eu/legal-content/LT/TXT/HTML/?uri=CELEX:02024R1689-20260727',
      },
      {
        title: 'Reglamentas (ES) 2026/1744 (Bendrasis skaitmeninės srities dokumentų rinkinys dėl dirbtinio intelekto), Europos Sąjungos oficialusis leidinys, 2026 m. liepos 24 d.',
        url: 'https://eur-lex.europa.eu/legal-content/LT/TXT/HTML/?uri=CELEX:32026R1744',
      },
      {
        title: 'Lietuvos Respublikos įstatymas dėl Europos Sąjungos Dirbtinio intelekto akto įgyvendinimo Nr. XV-1250, Teisės aktų registras, 2026 m. lapkričio 16 d., Nr. 2026-18063',
        url: 'https://www.e-tar.lt/portal/lt/legalAct/e2429c72e1c111f1ab45d33e859b1b3f',
      },
      {
        title: 'Lietuvos Respublikos darbo kodekso 27, 32, 148, 165 straipsnių, priedo pakeitimo ir kodekso papildymo VII-1 skyriumi įstatymas Nr. XV-1294, Teisės aktų registras, 2026 m. gruodžio 11 d., Nr. 2026-19684',
        url: 'https://www.e-tar.lt/portal/lt/legalAct/3214cc32f53d11f1931cb92cd695db49',
      },
      {
        title: 'DI reguliavimas, Ryšių reguliavimo tarnyba (RRT)',
        url: 'https://rrt.lt/veiklos-sritys/skaitmenine-erdve/di-informacija/di-reguliavimas',
      },
      {
        title: 'DI veiklos vykdytojams, Ryšių reguliavimo tarnyba (RRT)',
        url: 'https://rrt.lt/veiklos-sritys/skaitmenine-erdve/di-informacija/di-veiklos-vykdytojams',
      },
      {
        title: 'Komisijos komunikatas. Su tam tikromis DI sistemomis susijusių skaidrumo pareigų įgyvendinimo pagal Reglamento (ES) 2024/1689 (DI aktas) 50 straipsnį gairės (C/2026/6005), Europos Sąjungos oficialusis leidinys, 2026 m. lapkričio 12 d.',
        url: 'https://eur-lex.europa.eu/eli/C/2026/6005/oj',
      },
      {
        title: 'Komisijos gairės dėl draudžiamos su dirbtiniu intelektu susijusios praktikos, nustatytos Reglamentu (ES) 2024/1689 (DI aktu), C(2025) 5052, Europos Komisija, 2025 m. liepos 29 d.',
        url: 'https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-prohibited-artificial-intelligence-ai-practices-defined-ai-act',
      },
      {
        title: 'AI Literacy: Questions & Answers, Europos Komisija, atnaujinta 2026 m. lapkričio 26 d.',
        url: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers',
      },
      {
        title: 'AI Act, Europos Komisija, atnaujinta 2026 m. lapkričio 27 d.',
        url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai',
      },
      {
        title: 'Guidelines for providers and deployers of AI high-risk systems, Europos Komisija, atnaujinta 2026 m. gruodžio 1 d.',
        url: 'https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-high-risk-systems',
      },
      {
        title: 'Quick Facts: Transparency rules for AI systems, Europos Komisija, atnaujinta 2026 m. liepos 29 d.',
        url: 'https://digital-strategy.ec.europa.eu/en/factpages/quick-facts-transparency-rules-ai-systems',
      },
      {
        title: 'EU AI Act Compliance Checker (beta), AI Act Service Desk, Europos Komisija',
        url: 'https://ai-act-service-desk.ec.europa.eu/en/eu-ai-act-compliance-checker',
      },
    ],
  },
};

export default content;
