import type { AiPostContent } from '../../types';

/**
 * Lithuanian text of /blog/ai-in-software-development?lang=lt, converted word for word on 10 Dec 2026 from the
 * fact-checked, native-reviewed Markdown marketing/seo-2026-12/content/posts/ai-in-software-development/lt.md.
 * The Markdown holds the same text as this file, `keyPoints` included (added 11 Dec 2026: main answers from this text
 * that "In short" does not give); it was brought up to date with the later site changes on 18 Dec 2026.
 * 18 Dec 2026: what AI-assisted coding and vibe coding are (ENISA's definition and autonomy levels), AI across the
 * lifecycle (DORA 2025 task figures), two FAQ items, and links to the AI strategy and code audit services.
 */
const content: AiPostContent = {
  lang: 'lt',
  title: 'DI kuriant programinę įrangą: kaip komandai atsakingai programuoti su DI',
  intro: [
    [
      'Dirbtinis intelektas (DI) jau padeda programuotojams rašyti kodą, testus ir dokumentaciją. Kuriant programinę įrangą, DI atsiperka tada, kai programavimo asistentai ir agentai gauna mažas, aiškiai apibrėžtas užduotis ir tinkamą kontekstą, o kiekvienam pakeitimui taikomi tie patys testai, peržiūra ir saugumo skenavimas kaip ir žmonių parašytam kodui. 2026 m. gruodžio duomenimis, tyrimų išvados apie darbo spartą nevienareikšmės, o didelė dalis DI sugeneruoto kodo vis dar neišlaiko saugumo testų. Todėl matuokite savo rezultatus ir tikrinkite kiekvieną pakeitimą. Už kiekvieną išleidžiamą kodo eilutę atsako konkretus programuotojas.',
    ],
  ],
  summary: {
    label: 'Trumpai',
    items: [
      [
        'Pateikite asistentui tokį kontekstą, kokio reikėtų naujam programuotojui, įskaitant ir savo saugumo taisykles.',
      ],
      ['Užduotis skaidykite į mažas dalis, o tai, ar pakeitimas baigtas, tegu lemia testai.'],
      [
        'DI sugeneruotą kodą peržiūrėkite ir skenuokite kaip bet kurį kitą kodą, o kiekvieną naują priklausomybę patikrinkite. 2026 m. spalį Veracode atliktuose 18 modelių testuose maždaug 38 proc. programavimo užduočių vis dar baigėsi pažeidžiamu kodu.',
      ],
      [
        'Matuokite rodiklius prieš diegimą ir po jo. 2025 m. METR tyrime patyrę programuotojai, kai galėjo naudoti 2025 m. pradžios DI įrankius, užduotims atlikti sugaišo 19 proc. daugiau laiko, nors manė, kad DI jų darbą pagreitino.',
      ],
      [
        'Už kiekvieną pakeitimą tegu atsako vienas žmogus: niekas neįtraukia į pagrindinę šaką kodo, kurio pats negali paaiškinti.',
      ],
    ],
  },
  body: [
    {
      type: 'h2',
      id: 'kas-yra-programavimas-su-di-asistentai-agentai-ir-vibe-coding',
      text: 'Kas yra programavimas su DI? Asistentai, agentai ir „vibe coding“',
    },
    {
      type: 'p',
      content: [
        'Programavimas su DI reiškia, kad DI padeda rašyti, keisti, paaiškinti, testuoti ir peržiūrėti kodą, o darbui vadovauja ir už rezultatą atsako programuotojas. ENISA rekomendacijų projekte apie programinės įrangos kūrimą pasitelkiant DI ši platesnė praktika apibūdinama kaip „DI sistemų naudojimas programinės įrangos kūrimo veiklai palaikyti“: kodo generavimas, keitimas ir paaiškinimas, testų generavimas, priklausomybių siūlymas ar pridėjimas, konfigūracijos rašymas ir sujungimo užklausų rengimas.',
      ],
    },
    {
      type: 'p',
      content: [
        'DI programavimo asistentai (dar vadinami kodo asistentais) siūlo kodą, jį paaiškina ir atsako į klausimus kodo rengyklėje arba pokalbio lange. Programavimo agentai žengia toliau: jie suplanuoja pakeitimą, redaguoja kelis failus, vykdo komandas, paleidžia testus ir parengia sujungimo užklausą (angl. pull request). Rizikos požiūriu šis skirtumas svarbus, nes agentas pats veikia jūsų kodo saugykloje ir naudojasi jūsų įrankiais.',
      ],
    },
    {
      type: 'p',
      content: [
        'ENISA išskiria tris DI savarankiškumo lygius. Kai vadovauja programuotojas, DI siūlo ar paaiškina kodą, o programuotojas pats aktyviai jį rašo, atsirenka ir įtraukia. Kai darbą atlieka agentas, programuotojas jam patiki aiškių ribų užduotį, o paskui peržiūri ir patikrina pakeitimus. Kai kūrimas savarankiškas ir valdomas tikslais, žmonės nustato tikslus, apribojimus ir priėmimo kriterijus, o didelę dalį planavimo, įgyvendinimo ir testavimo DI atlieka pats. ENISA pažymi, kad savarankiškesniems būdams gali prireikti papildomų kontrolės priemonių, kurių jos rekomendacijos neapima.',
      ],
    },
    {
      type: 'p',
      content: [
        '„Vibe coding“ yra kas kita. Šį terminą 2025 m. vasarį sugalvojo Andrejus Karpathy. Taip jis pavadino programavimą, kai žmogus visiškai pasikliauja DI, „pamiršta, kad kodas apskritai egzistuoja“, ir DI pakeitimus priima jų neskaitęs. „Collins“ anglų kalbos žodynas šį terminą paskelbė 2025 metų žodžiu. Programuotojas Simonas Willisonas brėžia verslui svarbią ribą: jei DI parašytą kodą peržiūrėjote, ištestavote ir galite paaiškinti, kaip jis veikia, „tai ne vibe coding, o programinės įrangos kūrimas“. Vienkartiniam prototipui „vibe coding“ gali tikti, tačiau kodui, susijusiam su klientais, pinigais ar asmens duomenimis, taikykite toliau aprašytas praktikas.',
      ],
    },
    {
      type: 'h2',
      id: 'kaip-komandos-naudoja-di-visame-programines-irangos-kurimo-cikle',
      text: 'Kaip komandos naudoja DI visame programinės įrangos kūrimo cikle',
    },
    {
      type: 'p',
      content: [
        'DI naudojimas jau beveik visuotinis. 2025 m. Google DORA apklausoje dalyvavo beveik 5000 technologijų specialistų. Iš jų 90 proc. darbe naudoja DI, o DI naudotojai paskutinę darbo dieną su juo dirbo vidutiniškai dvi valandas (mediana). Vis dėlto 30 proc. apklaustųjų mažai arba visai nepasitiki DI sugeneruotu kodu.',
      ],
    },
    {
      type: 'p',
      content: [
        'DI jau naudojamas toli gražu ne tik kodui rašyti. Toje pačioje apklausoje nurodyta, kokia dalis respondentų DI naudoja konkrečiai užduočiai (skaičiuojami tik tie, kurių darbas tą užduotį apima):',
      ],
    },
    {
      type: 'table',
      head: ['Etapas', 'Naudoja DI (DORA 2025)', 'Kur DI padeda', 'Kas lieka žmonėms'],
      rows: [
        [
          'Reikalavimai ir planavimas',
          'Reikalavimų analizė 49 proc., specifikacijų rengimas 56 proc.',
          'Specifikacijų ir naudotojų istorijų juodraščiai pagal pastabas, neatsakytų klausimų sąrašas',
          'Sprendimas, ką kurti, ir specifikacijos patvirtinimas',
        ],
        [
          'Kodo rašymas ir keitimas',
          'Naujo kodo rašymas 71 proc., esamo kodo keitimas 66 proc.',
          'Pirmieji juodraščiai, šabloninis kodas, tas pats pakeitimas daugelyje failų',
          'Kiekvieno pakeitimo peržiūra ir atsakomybė už tai, kas įtraukiama į pagrindinę šaką',
        ],
        [
          'Testavimas ir derinimas',
          'Testų kūrimas 62 proc., derinimas 59 proc.',
          'Testai esamam kodui, klaidų atkartojimas ir paaiškinimas',
          'Sprendimas, ką būtina testuoti, ir patikra, ar kiekvienas testas gali nepraeiti',
        ],
        [
          'Kodo peržiūra ir saugumas',
          'Kodo peržiūra 56 proc., saugumo analizė 51 proc.',
          'Pirmoji peržiūra, saugumo skenavimo radinių paaiškinimas',
          'Sujungimo patvirtinimas ir sprendimas, kokią riziką prisiimti',
        ],
        [
          'Diegimas ir eksploatavimas',
          'DORA užduočių sąraše nėra',
          'Diegimo procesų ir infrastruktūros konfigūracijos juodraščiai, žurnalų ir įspėjimų santraukos',
          'Diegimų ir prieigos prie gamybinės aplinkos patvirtinimas',
        ],
        [
          'Dokumentacija',
          'Dokumentacijos rašymas 64 proc.',
          'Dokumentacijos ir išleidimo pastabų juodraščiai',
          'Patikra, ar tekstas atitinka kodą',
        ],
        [
          'Priežiūra',
          'Seno kodo priežiūra 55 proc.',
          'Nepažįstamo kodo paaiškinimas, pertvarkymo pasiūlymai',
          'Patikra, ar prieš keičiant netestuotą kodą jam parašyti testai',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        '2026 m. Stack Overflow programuotojų apklausoje dažniausios užduotys, kurioms respondentai naudojo DI ar DI agentus, buvo kodo generavimas gerai pažįstamoje srityje (69 proc.), kodo derinimas, trikčių šalinimas ar pertvarkymas (64 proc.), atsakymai į paprastus techninius klausimus (59 proc.) ir testų rašymas ar tobulinimas (58 proc.).',
      ],
    },
    {
      type: 'p',
      content: [
        'Agentai sparčiai imasi vis ilgesnių darbų. 2026 m. lapkričio METR apžvalgoje vertinama, kad užduočių, kurias pažangiausi DI agentai sėkmingai atlieka pusėje bandymų, trukmė maždaug kas 3,6 mėnesio padvigubėja. Užduoties trukmė čia matuojama pagal tai, kiek laiko tokiai užduočiai atlikti prireiktų kvalifikuotam žmogui. Toje pačioje apžvalgoje nustatyta, kad užduotyse, kuriose reikia rinktis neturint aiškaus grįžtamojo ryšio, agentai, atrodo, priima prastesnius sprendimus nei žmonės ekspertai. Praktinė išvada programuotojų komandai: agentams patikėkite darbą, kurio rezultatą gali patikrinti testas arba peržiūrėtojas.',
      ],
    },
    {
      type: 'h2',
      id: 'dirbtinis-intelektas-programavime-ka-rodo-duomenys-apie-produktyvuma-kokybe-ir-sauguma',
      text: 'Dirbtinis intelektas programavime: ką rodo duomenys apie produktyvumą, kokybę ir saugumą',
    },
    {
      type: 'p',
      content: ['Darbo spartos prieaugis priklauso nuo užduoties ir aplinkos, o kokybė savaime nepagerėja.'],
    },
    {
      type: 'h3',
      id: 'produktyvumas-matuokite-o-ne-speliokite',
      text: 'Produktyvumas: matuokite, o ne spėliokite',
    },
    {
      type: 'p',
      content: [
        'Pirmieji rezultatai atrodė labai daug žadantys. 2022 m. GitHub, Microsoft Research ir MIT tyrėjų eksperimente programuotojai, naudodami GitHub Copilot, vieną užduotį (parašyti HTTP serverį JavaScript kalba) atliko 55,8 proc. greičiau nei kontrolinė grupė. Tačiau tai buvo tik viena užduotis, tyrimą atliko su įrankio gamintoju susiję tyrėjai, o Copilot tuo metu dar nebuvo išleistas visiems naudotojams.',
      ],
    },
    {
      type: 'p',
      content: [
        'Brandžiuose projektuose vaizdas kitoks. 2025 m. METR atsitiktinių imčių tyrime 16 patyrusių atvirojo kodo programuotojų sprendė 246 realias užduotis dideliuose projektuose, kuriuos patys ne vienus metus padėjo kurti. Kiekvienai užduočiai atsitiktine tvarka buvo nustatyta, ar DI naudoti leidžiama, ar draudžiama. Kai DI naudoti buvo leidžiama, programuotojai, dirbdami su 2025 m. pradžios įrankiais (daugiausia Cursor Pro su Claude 3.5 ir 3.7 Sonnet modeliais), užduotims atlikti sugaišo 19 proc. daugiau laiko. Jie tikėjosi dirbti 24 proc. greičiau, o po tyrimo vis dar manė, kad DI jų darbą pagreitino 20 proc. Dabar METR pažymi, kad šie rezultatai pasenę.',
      ],
    },
    {
      type: 'p',
      content: [
        'Tolesniame METR tyrime, pradėtame 2025 m. rugpjūtį, 57 programuotojai atliko daugiau nei 800 užduočių. Jo rezultatai rodė, kad naudojant naujesnius įrankius užduotys atliekamos greičiau, tačiau neapibrėžties intervalai vis dar apima ir sulėtėjimą. Naujus duomenis METR vadina „nepatikimu signalu“, daugiausia todėl, kad daug programuotojų atsisakė dalyvauti, jei tektų dirbti be DI. Abiejų tyrimų pamoka paprasta: tai, kaip greitai programuotojas jaučiasi dirbantis, nėra matavimas, todėl rezultatus skaičiuokite savo komandoje.',
      ],
    },
    {
      type: 'p',
      content: [
        'Komandų lygmeniu DORA tyrėjai DI vadina „stiprintuvu“: jis didina tiek sėkmingai dirbančių organizacijų pranašumus, tiek sunkumų turinčių organizacijų problemas. 2024 m. DORA tyrime kiekvienas DI naudojimo padidėjimas 25 proc. buvo susijęs su apytiksliai 1,5 proc. mažesne pakeitimų pristatymo sparta ir 7,2 proc. mažesniu pristatymo stabilumu. 2025 m. ryšys su pristatymo sparta tapo teigiamas, tačiau didesnis DI naudojimas vis dar buvo susijęs su didesniu pristatymo nestabilumu.',
      ],
    },
    {
      type: 'p',
      content: [
        '2026 m. DORA investicijų grąžos (ROI) ataskaitoje patariama prieš diegimą išmatuoti pradinius rodiklius ir tikėtis „J kreivės“, kurią ataskaita apibūdina kaip „laikiną produktyvumo nuosmukį ir nestabilumo laikotarpį“ pirmuoju DI naudojimo etapu. Viena iš nurodytų priežasčių yra „patikros mokestis“ (angl. verification tax): laikas, kurį programuotojai skiria sugeneruotam kodui peržiūrėti. Šį laiką dar padidina išaugusi kodo apimtis. DORA ragina organizacijas šį nuosmukį iš anksto numatyti biudžete. Kaip įvertinti, ar DI iš tiesų padeda, aiškiname ',
        { link: 'straipsnyje apie darbą su DI', href: '/blog/working-with-ai' },
        '.',
      ],
    },
    { type: 'h3', id: 'kokybe-ir-saugumas-tikrinkite-viska', text: 'Kokybė ir saugumas: tikrinkite viską' },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Pažeidžiamas kodas.' },
          ' 2026 m. spalį Veracode išbandė, kaip 18 modelių rašo kodą Python, C#, JavaScript ir Java kalbomis. Vidutinis saugumo testų išlaikymo rodiklis pakilo iki 62 proc. (anksčiau buvo 56 proc.), taigi maždaug 38 proc. užduočių vis dar baigėsi pažeidžiamu kodu. Java kalbos rezultatai buvo prasčiausi (31 proc.). Iš keturių tirtų pažeidžiamumų tipų prasčiausiai sekėsi apsisaugoti nuo suklastotų įrašų įterpimo į žurnalus (13 proc.) ir nuo XSS atakų, kai tinklalapyje paleidžiamas kenkėjiškas scenarijus (18 proc.). Užduotyse nebuvo jokių specialių saugumo nurodymų. Tai gamintojo tyrimas: Veracode parduoda kodo skenavimo įrankius.',
        ],
        [
          { strong: 'Veikia, bet nesaugu.' },
          ' SusVibes yra ICML 2026 konferencijoje paskelbtas testų rinkinys, sudarytas iš 186 užduočių sukurti naują funkciją realiuose atvirojo kodo projektuose. Jame programavimo agentas (SWE-Agent su Claude 4 Sonnet) funkciškai teisingus sprendimus pateikė 57 proc. atvejų, o saugius tik 11,8 proc. Padėties nepataisė ir užuominos apie pažeidžiamumus, įrašytos į užduoties aprašymą. Europos Sąjungos kibernetinio saugumo agentūros (ENISA) rekomendacijų projekte tai pasakyta tiesiai: „funkcinio teisingumo nereikėtų painioti su saugumu“.',
        ],
        [
          { strong: 'Išgalvoti paketai.' },
          ' USENIX Security 2025 konferencijoje paskelbtame tyrime išnagrinėta 576 000 kodo pavyzdžių, kuriuos sugeneravo 16 modelių, testuotų 2024 m. Neegzistavo bent 5,2 proc. paketų, kuriuos pasiūlė komerciniai modeliai, ir 21,7 proc. paketų, kuriuos pasiūlė atvirojo kodo modeliai. Piktavaliai tokiais pavadinimais gali užregistruoti paketus su kenkėjišku kodu. Tokia ataka vadinama „slopsquatting“. Pakartotiniame 2026 m. tyrime (dar nerecenzuotame), kuriame tirti penki pažangiausi tų metų modeliai, išgalvoti buvo 3,6-5,0 proc. paketų paminėjimų, o vienu išgalvotu pavadinimu jau po tyrimo bandymų buvo užregistruotas kenkėjiškas paketas.',
        ],
        [
          { strong: 'Nepagrįstas pasitikėjimas.' },
          ' ACM CCS 2023 konferencijoje paskelbtame naudotojų tyrime dalyviai, naudoję DI kodo asistentą, rašė reikšmingai mažiau saugų kodą nei tie, kurie jo nenaudojo, ir dažniau tikėjo, kad jų kodas saugus. Tyrime naudotas 2022 m. modelis, todėl iš jo verta daryti išvadas apie perdėtą pasitikėjimą, o ne apie šiandieninį klaidų dažnį.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'kokioms-uzduotims-tinka-di-programavimo-asistentai',
      text: 'Kokioms užduotims tinka DI programavimo asistentai',
    },
    {
      type: 'p',
      content: [
        'DI programavimo asistentams tinka užduotys, kurių rezultatą programuotojas gali patikrinti greičiau, nei pats jį parašytų. Pradžiai galite remtis šia lentele:',
      ],
    },
    {
      type: 'table',
      head: ['Užduotis', 'Ar tinka DI', 'Kaip patikrinti'],
      rows: [
        [
          'Vienetų testai esamam kodui',
          'Tinka pradžiai',
          'Peržiūrėkite, kokių atvejų testai nepatikrina, ir įsitikinkite, kad kiekvienas testas gali nepraeiti',
        ],
        [
          'Šabloninis kodas: duomenų klasės, API klientai pagal specifikaciją, formų duomenų tikrinimas, konfigūracija',
          'Tinka pradžiai',
          'Surinkite projektą, paleiskite kodo stiliaus patikrą (angl. linting) ir palyginkite su specifikacija',
        ],
        [
          'Gerai testais padengto kodo pertvarkymas, pavyzdžiui, pasenusios API keitimas keliuose failuose',
          'Tinka pradžiai',
          'Paleiskite visus testus prieš pertvarkymą ir po jo, tada peržiūrėkite pakeitimus',
        ],
        [
          'Nepažįstamo kodo paaiškinimas, dokumentacija, vienkartiniai scenarijai',
          'Tinka pradžiai',
          'Perskaitykite rezultatą; scenarijus pirmiausia paleiskite su duomenų kopija',
        ],
        [
          'Klaidų taisymas, kai turite nepraeinantį testą, kuris atkartoja klaidą',
          'Tinka, bet reikia peržiūros',
          'Testas praeina, o už taisymo ribų niekas nepasikeičia',
        ],
        [
          'Autentifikavimas, kriptografija, mokėjimai, asmens duomenys (pavyzdžiui, asmens kodai)',
          'Vadovauja žmogus',
          'DI aiškina ir padeda nagrinėti galimybes; kodą rašo arba atidžiai prižiūri patyręs programuotojas',
        ],
        [
          'Architektūros sprendimai, neaiškūs reikalavimai, testais nepadengtas senas kodas',
          'Vadovauja žmogus',
          'DI parengia galimų variantų juodraščius; sprendžia žmonės, o testai rašomi pirmiausia',
        ],
      ],
    },
    { type: 'p', content: ['Prieš patikėdami užduotį DI, atsakykite į tris klausimus:'] },
    {
      type: 'ol',
      items: [
        ['Ar sritį išmanantis žmogus gali greitai patikrinti rezultatą testais ar peržiūrėdamas kodą?'],
        ['Ar klaidingas rezultatas kainuotų nedaug ir ar jį lengva atšaukti?'],
        ['Ar aiškiai apibrėžta, kada užduotis laikoma atlikta?'],
      ],
    },
    {
      type: 'p',
      content: [
        'Jei į visus tris klausimus atsakėte „taip“, pirmąją versiją gali parašyti DI. Jei bent į vieną atsakėte „ne“, darbui vadovauja žmogus, o DI tik padeda.',
      ],
    },
    {
      type: 'h2',
      id: 'kaip-atsakingai-naudoti-di-kuriant-programine-iranga-sesios-gerosios-praktikos',
      text: 'Kaip atsakingai naudoti DI kuriant programinę įrangą: šešios gerosios praktikos',
    },
    {
      type: 'p',
      content: [
        '2026 m. rugsėjį ENISA paskelbė techninių rekomendacijų projektą (0.4 versija), kuriame aptariamas programinės įrangos kūrimas pasitelkiant DI. Jame siūlomi keturi veiksmai: nustatyti procesą ir jam taikomus saugumo lūkesčius, aiškiai juos nurodyti asistentui ar agentui, rezultatą peržiūrėti, patvirtinti ir patikrinti jo saugumą, o įrodymus užfiksuoti. Toliau aprašytos šešios praktikos šiuos veiksmus perkelia į kasdienį darbą.',
      ],
    },
    {
      type: 'h3',
      id: '1-pateikite-asistentui-tinkama-konteksta',
      text: '1. Pateikite asistentui tinkamą kontekstą',
    },
    {
      type: 'p',
      content: [
        'Asistentas, kuris mato tik atidarytą failą, priverstas spėlioti. Saugykloje laikykite projekto instrukcijų failą su surinkimo ir testų paleidimo komandomis, trumpu architektūros aprašu ir kodo rašymo taisyklėmis. Įrašykite ten ir glaustas saugumo taisykles, kaip rekomenduojama Open Source Security Foundation (OpenSSF) vadove apie DI kodo asistentų instrukcijas. Pavyzdžiui: naudokite parametrizuotas duomenų bazės užklausas, niekada nerašykite paslapčių (slaptažodžių, prieigos raktų) į kodą ir bibliotekas diekite tik per oficialią paketų tvarkyklę. Jei sistema tvarko asmens duomenis, pridėkite ir savo taisyklių, pavyzdžiui, kad asmens kodai nepatektų į žurnalus. OpenSSF vadovas nerekomenduoja vaidmens nurodymų, tokių kaip „Elkis kaip programinės įrangos saugumo ekspertas“, nes kai kuriuose eksperimentuose jie dažnai pablogindavo rezultatus. ENISA rekomendacijų projekte tokie instrukcijų failai laikomi saugumui svarbia įvestimi, todėl jų pakeitimus peržiūrėkite ir tvirtinkite kaip kodą. Plačiau apie tai rašome ',
        { link: 'vadove, kaip pateikti DI tinkamą kontekstą', href: '/blog/ai-context-engineering' },
        '.',
      ],
    },
    { type: 'h3', id: '2-uzduotis-skaidykite-i-mazas-dalis', text: '2. Užduotis skaidykite į mažas dalis' },
    {
      type: 'p',
      content: [
        'Kaskart prašykite tik vieno pakeitimo, kurį peržiūrėtojas galėtų perskaityti vienu prisėdimu. 2025 m. DORA tyrime nurodoma, kad darbas mažais pakeitimų paketais ir brandi versijų valdymo praktika yra du iš septynių gebėjimų, kurie didina DI naudą. Agentui skirkite atskirą šaką, nustatykite aiškų tikslą ir sustojimo sąlygą, pavyzdžiui, didžiausią leistiną bandymų skaičių. Veikiančius tarpinius rezultatus dažnai įrašykite į versijų valdymo sistemą, kad nepavykusį žingsnį būtų lengva atšaukti.',
      ],
    },
    {
      type: 'h3',
      id: '3-tegu-testai-lemia-kada-darbas-baigtas',
      text: '3. Tegu testai lemia, kada darbas baigtas',
    },
    {
      type: 'p',
      content: [
        'Dėl testų susitarkite dar prieš rašant kodą arba pirmiausia peržiūrėkite DI parašytus testus. Kiekvienam pakeitimui paleiskite visus testus, stiliaus ir tipų patikras. Atkreipkite dėmesį, ar asistentas „nepataiso“ nepraeinančio testo jį susilpnindamas arba ištrindamas. GitHub Copilot dokumentacijoje asistento darbui patikrinti taip pat rekomenduojami automatiniai testai ir tokie įrankiai kaip kodo stiliaus patikra ir kodo skenavimas. Testai parodo, kaip kodas veikia, bet ne tai, ar jis saugus, todėl penktoji praktika vis tiek būtina.',
      ],
    },
    {
      type: 'h3',
      id: '4-di-koda-perziurekite-kaip-kolegos-parasyta-tik-dar-atidziau',
      text: '4. DI kodą peržiūrėkite kaip kolegos parašytą, tik dar atidžiau',
    },
    {
      type: 'p',
      content: [
        'GitHub Copilot dokumentacijoje programuotojams nurodoma prieš naudojant pasiūlytą kodą jį suprasti ir patikrinti, ar jis veikia, ar saugus, ar lengvai skaitomas ir prižiūrimas. OpenSSF vadovas ragina DI kodą peržiūrėti taip pat kritiškai kaip kolegos parašytą kodą. DI parengtoje sujungimo užklausoje atkreipkite dėmesį į:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          'pakeitimus už užduoties ribų, įskaitant testų, konfigūracijos ar nuolatinės integracijos (CI) failų redagavimą;',
        ],
        ['klaidų apdorojimo spragas ir nepatikrintus įvesties duomenis;'],
        ['naujas priklausomybes ir tai, ar kiekvienos jų tikrai reikia;'],
        ['logiką, kuri kartoja kitur jau esantį kodą;'],
        ['į kodą įrašytas paslaptis, paliktus derinimo pranešimus ir užkomentuotą kodą.'],
      ],
    },
    {
      type: 'p',
      content: [
        'Pirmajai patikrai naudinga paprašyti asistento surasti savo atsakymo trūkumus ir jį patobulinti. OpenSSF vadove rašoma, kad toks metodas „gali būti nepaprastai veiksmingas“. Tačiau jis niekada neatstoja žmogaus atliekamos peržiūros.',
      ],
    },
    {
      type: 'h3',
      id: '5-skenuokite-sugeneruota-koda-ir-priklausomybes',
      text: '5. Skenuokite sugeneruotą kodą ir priklausomybes',
    },
    {
      type: 'p',
      content: [
        'ENISA rekomendacijų projekte rašoma, kad „DI sugeneruotam kodui turėtų būti taikomi tie patys saugumo reikalavimai“ ir tos pačios patikros kaip ir programuotojų parašytam kodui. Prireikus tai apima kodo peržiūrą, testavimą, statinę analizę (SAST), dinaminį testavimą (DAST) ir priklausomybių skenavimą. Prieš priimdami naują paketą, įsitikinkite, kad jis egzistuoja, kad tai tikrai tas paketas, kurį ketinote įdiegti, ir kad jis gaunamas per oficialią paketų tvarkyklę. Tada užfiksuokite jo versiją. Paslapčių į kodą nerašykite, o kiekvienai sujungimo užklausai paleiskite paslapčių skenavimą. Jei jūsų agentai skaito išorinį turinį ar veikia realiose sistemose, žr. straipsnį apie ',
        { link: 'DI saugumo rizikas', href: '/blog/ai-security-risks' },
        '.',
      ],
    },
    {
      type: 'h3',
      id: '6-kiekvienam-pakeitimui-paskirkite-atsakinga-asmeni',
      text: '6. Kiekvienam pakeitimui paskirkite atsakingą asmenį',
    },
    {
      type: 'p',
      content: [
        'Už pakeitimą atsako jį pateikęs programuotojas, nesvarbu, ar kodą parašė žmogus, ar DI. GitHub gairės aiškios: „Atminkite, kad sprendžiate jūs“. OpenSSF vadove priduriama, kad programuotojas atsako už bet kokią kodo sukeltą žalą. Susitarkite dėl paprastos taisyklės: niekas neįtraukia į pagrindinę šaką kodo, kurio pats negali paaiškinti. Agentams suteikite tik tokią prieigą, kokios reikia jų užduočiai, ir neduokite jokių gamybinės aplinkos prisijungimo duomenų. Pakeitimų sujungimą ir diegimą tvirtina žmogus.',
      ],
    },
    {
      type: 'h2',
      id: 'kaip-idiegti-di-programavimo-asistentus-savo-komandoje',
      text: 'Kaip įdiegti DI programavimo asistentus savo komandoje',
    },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Parašykite vieno puslapio taisykles:' },
          ' kokie įrankiai ir paskyros patvirtinti, kokį kodą ir duomenis galima jiems pateikti ir kurioms sritims reikia papildomos peržiūros. Asmens duomenis aptarkite atskirai, nes jiems taikomas Bendrasis duomenų apsaugos reglamentas (BDAR).',
        ],
        [
          { strong: 'Sukurkite projekto instrukcijų failą' },
          ' su komandomis, kodo rašymo ir saugumo taisyklėmis, o jo pakeitimus peržiūrėkite kaip kodą.',
        ],
        [
          { strong: 'Automatizuokite patikras' },
          ' kiekvienai sujungimo užklausai: testus, kodo stiliaus patikrą, statinę analizę, priklausomybių ir paslapčių skenavimą.',
        ],
        [
          { strong: 'Užfiksuokite pradinius rodiklius' },
          ' prieš ',
          { link: 'bandomąjį projektą', href: '/ai-glossary#pilot' },
          ': pakeitimų pristatymo laiką ir nesėkmingų pakeitimų dalį (du iš DORA pristatymo rodiklių), taip pat peržiūros trukmę ir po išleidimo rastus defektus.',
        ],
        [
          { strong: 'Kelias savaites vykdykite bandomąjį projektą' },
          ' su nedidele grupe, išbandydami du ar tris užduočių tipus iš anksčiau pateiktos lentelės.',
        ],
        [
          { strong: 'Dėl kiekvieno užduočių tipo spręskite atskirai:' },
          ' tęsti, koreguoti ar sustabdyti. Atsižvelkite ir į galimą nuosmukį pradžioje (DORA J kreivę).',
        ],
      ],
    },
    { type: 'h2', id: 'kaip-galime-padeti', text: 'Kaip galime padėti' },
    {
      type: 'p',
      content: [
        'Maxwell Software Solutions kuria individualius DI sprendimus (dar vadinamus AI sprendimais) įmonėms Lietuvoje ir ES. Mūsų sritys: DI agentai ir automatizavimas, verslo procesų automatizavimas, dokumentų tikrinimas ir duomenų išgavimas, DI diegimas ir strategija, DI produktai. Taip pat teikiame programinės įrangos inžinerijos paslaugas: kodo auditą, ne visu etatu dirbančio technologijų vadovo (CTO) pagalbą ir programinės įrangos kūrimą. Galime padėti jūsų komandai įdiegti šiame straipsnyje aprašytas praktikas: nuo ',
        { link: 'DI programavimo įrankių naudojimo taisyklių ir mokymų', href: '/services/ai-strategy' },
        ' iki ',
        { link: 'kodo audito', href: '/services/code-audit' },
        ', kuris parodo, kur trūksta testų, CI/CD procesų ar priklausomybių patikrų. Peržiūrėkite visas mūsų ',
        { link: 'paslaugas', href: '/services' },
        ' arba ',
        { link: 'susisiekite su mumis', href: '/contact' },
        '.',
      ],
    },
  ],
  keyPoints: {
    heading: 'Svarbiausia',
    items: [
      'DI programavimo asistentai siūlo ir paaiškina kodą, o programavimo agentai patys redaguoja failus, vykdo komandas ir parengia sujungimo užklausas, todėl jų rizika didesnė.',
      'ICML 2026 konferencijoje paskelbtame SusVibes testų rinkinyje DI programavimo agento sprendimai buvo funkciškai teisingi 57 proc. atvejų, o saugūs tik 11,8 proc.',
      'Google DORA tyrėjai DI vadina „stiprintuvu“: 2025 m. didesnis DI naudojimas buvo susijęs su spartesniu pakeitimų pristatymu, bet ir su didesniu pristatymo nestabilumu.',
      'DI programavimo agentams suteikite tik tokią prieigą, kokios reikia jų užduočiai, neduokite gamybinės aplinkos prisijungimo duomenų, o pakeitimų sujungimą ir diegimą tegu tvirtina žmogus.',
      'Pirmosioms DI programavimo užduotims tinka testai esamam kodui, šabloninis kodas, gerai testais padengto kodo pertvarkymas ir dokumentacija; autentifikavimo ir mokėjimų kodą griežtai kontroliuoja žmonės.',
    ],
  },
  faq: {
    heading: 'DUK',
    items: [
      {
        question: 'Kas yra programavimas su DI?',
        answer: 'Programavimas su DI reiškia, kad DI įrankiai padeda rašyti, keisti, paaiškinti, testuoti ir peržiūrėti kodą, o darbui vadovauja ir už rezultatą atsako programuotojas. Tai gali būti ir pasiūlymai bei pokalbis kodo rengyklėje, ir programavimo agentai, kurie redaguoja kelis failus, paleidžia testus ir parengia sujungimo užklausas, kurias peržiūri žmogus.',
      },
      {
        question: 'Ar DI pagreitina programuotojų darbą?',
        answer: 'Priklauso nuo užduoties ir aplinkos. 2022 m. eksperimente programuotojai, naudodami GitHub Copilot, vieną užduotį atliko 55,8 proc. greičiau. Tačiau 2025 m. METR tyrime patyrę programuotojai, kai galėjo naudoti 2025 m. pradžios DI įrankius, realioms savo projektų užduotims atlikti sugaišo 19 proc. daugiau laiko, nors manė, kad DI jų darbą pagreitino. Tolesniame 2026 m. METR tyrime dabartinio poveikio patikimai išmatuoti nepavyko. Prieš plačiau diegdami DI, išmatuokite pakeitimų pristatymo rodiklius savo komandoje.',
      },
      {
        question: 'Ar DI sugeneruotas kodas yra saugus?',
        answer: 'Savaime ne. 2026 m. spalį Veracode atliktuose 18 modelių testuose maždaug 38 proc. programavimo užduočių vis dar baigėsi pažeidžiamu kodu. Be to, veikiantis kodas dažnai nėra saugus. DI sugeneruotą kodą peržiūrėkite, testuokite ir skenuokite kaip bet kurį kitą kodą: taikykite statinę analizę, dinaminį testavimą ir priklausomybių skenavimą, kaip siūloma ENISA rekomendacijų projekte.',
      },
      {
        question: 'Ar DI gali pats peržiūrėti savo kodą vietoj žmogaus?',
        answer: 'Ne. Pirmajai patikrai naudinga paprašyti asistento surasti savo atsakymo trūkumus ir jį patobulinti. Tai rekomenduoja ir OpenSSF vadovas. Tačiau GitHub ir OpenSSF gairės bei ENISA rekomendacijų projektas vis tiek numato žmogaus atliekamą peržiūrą ir saugumo patikras.',
      },
      {
        question: 'Kas atsako už kodą, parašytą naudojant DI programavimo asistentą?',
        answer: 'Jį pateikęs programuotojas ir komanda, kuri kodą peržiūri ir įtraukia į pagrindinę šaką. GitHub Copilot dokumentacijoje programuotojams primenama, kad sprendžia jie, o OpenSSF vadove rašoma, kad programuotojas atsako už bet kokią kodo sukeltą žalą. Padeda paprasta komandos taisyklė: niekas neįtraukia į pagrindinę šaką kodo, kurio pats negali paaiškinti.',
      },
      {
        question: 'Kokias užduotis pirmiausia verta patikėti DI programavimo asistentams?',
        answer: 'Pradėkite nuo mažų, aiškiai apibrėžtų ir greitai patikrinamų užduočių: testų esamam kodui, šabloninio kodo, gerai testais padengto kodo pertvarkymo, dokumentacijos ir vienkartinių scenarijų. Saugumui svarbų kodą, pavyzdžiui, autentifikavimą, mokėjimus ir asmens duomenų tvarkymą, turi griežtai kontroliuoti žmonės.',
      },
      {
        question: 'Ar saugu verslo programinę įrangą kurti „vibe coding“ būdu?',
        answer: 'Savaime ne. „Vibe coding“ reiškia, kad DI parašytas kodas priimamas jo neskaitant. ICML 2026 konferencijoje paskelbtame SusVibes testų rinkinyje DI programavimo agento sprendimai buvo funkciškai teisingi 57 proc. atvejų, o saugūs tik 11,8 proc. Šį būdą palikite vienkartiniams prototipams, o gamybiniam kodui taikykite tokią pat peržiūrą, testus ir skenavimą kaip bet kuriam kitam kodui.',
      },
    ],
  },
  sources: {
    heading: 'Šaltiniai',
    note: 'Šaltiniai patikrinti 2026 m. gruodžio 9 ir 18 d.',
    items: [
      {
        title: 'Best practices for using GitHub Copilot, GitHub Docs, žiūrėta 2026 m. gruodžio 9 d.',
        url: 'https://docs.github.com/en/copilot/get-started/best-practices',
      },
      {
        title: 'Security-Focused Guide for AI Code Assistant Instructions, OpenSSF Best Practices and AI/ML Working Groups, 2025 m. rugpjūčio 1 d.',
        url: 'https://best.openssf.org/Security-Focused-Guide-for-AI-Code-Assistant-Instructions',
      },
      {
        title: 'ENISA Technical Advisory on AI-assisted software development (projektas, 0.4 versija), ENISA, 2026 m. rugsėjis',
        url: 'https://www.enisa.europa.eu/sites/default/files/2026-09/ENISA%20Technical%20Advisory-AI-assisted-software-development-draft.pdf',
      },
      {
        title: 'Veracode Finds First Meaningful Gain in AI Code Security Since 2025 as Average Pass Rate Hits 62%, Veracode pranešimas spaudai, 2026 m. spalio 29 d.',
        url: 'https://www.veracode.com/press-release/veracode-finds-first-meaningful-gain-in-ai-code-security-since-2025-as-average-pass-rate-hits-62',
      },
      {
        title: 'Is Vibe Coding Safe? Benchmarking Vulnerability of Agent-Generated Code in Real-World Tasks (SusVibes), Zhao ir kt., ICML 2026 konferencijos darbai, PMLR 306, p. 162269-162292',
        url: 'https://proceedings.mlr.press/v306/zhao26ax.html',
      },
      {
        title: 'We Have a Package for You! A Comprehensive Analysis of Package Hallucinations by Code Generating LLMs, Spracklen ir kt., USENIX Security Symposium 2025',
        url: 'https://www.usenix.org/conference/usenixsecurity25/presentation/spracklen',
      },
      {
        title: 'The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort, arXiv 2605.17062, nerecenzuota publikacija, 4 versija, 2026 m. lapkričio 9 d.',
        url: 'https://arxiv.org/abs/2605.17062',
      },
      {
        title: 'Do Users Write More Insecure Code with AI Assistants?, Perry, Srivastava, Kumar ir Boneh, ACM CCS 2023, p. 2785-2799',
        url: 'https://doi.org/10.1145/3576915.3623157',
      },
      {
        title: 'The Impact of AI on Developer Productivity: Evidence from GitHub Copilot, Peng ir kt., arXiv 2302.06590, 2023 m. vasario 13 d.',
        url: 'https://arxiv.org/abs/2302.06590',
      },
      {
        title: 'Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity, METR, 2025 m. liepos 10 d.',
        url: 'https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/',
      },
      {
        title: 'We are Changing our Developer Productivity Experiment Design, METR, 2026 m. vasario 24 d.',
        url: 'https://metr.org/blog/2026-02-24-uplift-update/',
      },
      {
        title: 'AI R&D-relevant model capabilities are improving rapidly and are getting harder to measure, METR, 2026 m. lapkričio 20 d.',
        url: 'https://metr.org/blog/2026-11-20-q4-2026-capability-update/',
      },
      {
        title: 'Accelerate State of DevOps Report 2024, DORA (Google Cloud), 2024 m.',
        url: 'https://services.google.com/fh/files/misc/2024_final_dora_report.pdf',
      },
      {
        title: '2025 State of AI-assisted Software Development, DORA (Google Cloud), 2025 m. rugsėjis',
        url: 'https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf',
      },
      {
        title: 'ROI of AI-assisted Software Development, DORA (Google Cloud), 2026.1 versija, 2026 m.',
        url: 'https://services.google.com/fh/files/misc/dora-roi-of-ai-assisted-software-development-2026.pdf',
      },
      {
        title: 'Stack Overflow Developer Survey 2026: AI, Stack Overflow, 2026 m. spalio 6 d.',
        url: 'https://survey.stackoverflow.co/2026/ai',
      },
      {
        title: 'Not all AI-assisted programming is vibe coding (but vibe coding rocks), Simon Willison, 2025 m. kovo 19 d.',
        url: 'https://simonwillison.net/2025/Mar/19/vibe-coding/',
      },
      {
        title: "Collins' Word of the Year 2025: AI meets authenticity as society shifts, Collins Dictionary tinklaraštis, 2025 m. lapkričio 6 d.",
        url: 'https://blog.collinsdictionary.com/language-lovers/collins-word-of-the-year-2025-ai-meets-authenticity-as-society-shifts/',
      },
    ],
  },
};

export default content;
