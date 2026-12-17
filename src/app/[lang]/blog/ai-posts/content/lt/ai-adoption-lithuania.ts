import type { AiPostContent } from '../../types';

/**
 * Lithuanian text of /blog/ai-adoption-lithuania?lang=lt, first published on 11 Dec 2026 and rewritten on 17 Dec 2026
 * around survey year 2026, like the English version and from the same tables (Eurostat isoc_e_aits, isoc_e_aitn,
 * isoc_e_aips, isoc_e_aias, isoc_e_airnus, published on 15 Dec 2026). Figures: ../ai-adoption-lithuania.data.json,
 * compared with the text by adoption-data.test.ts. Sector names are those of EVRK 2.1 red., the national version of NACE
 * Rev. 2.1. Ranges use a plain hyphen. The H2 ids of 11 Dec stay, so links to a section keep working.
 */
const content: AiPostContent = {
  lang: 'lt',
  title: 'Dirbtinis intelektas Lietuvos įmonėse 2026 m.: ką rodo statistika',
  intro: [
    [
      'Eurostato duomenimis, 2026 m. dirbtinį intelektą (DI) naudojo 34,7 proc. Lietuvos įmonių, turinčių 10 ar daugiau darbuotojų, o visoje ES tokių įmonių buvo 32,5 proc. Šiuos visų ES šalių duomenis Eurostatas paskelbė 2026 m. gruodžio 15 d. Lietuvos ir ES rodikliai 2025 m. siekė atitinkamai 21,3 ir 19,9 proc. Tarp 27 ES šalių Lietuva yra vienuolikta: ji šiek tiek lenkia Estiją (34,1 proc.), gerokai lenkia Latviją (18,5 proc.) ir Lenkiją (17,5 proc.), bet smarkiai atsilieka nuo Suomijos (55,1 proc.).',
    ],
    [
      'Atsisiuntėme oficialias Eurostato ir Valstybės duomenų agentūros lenteles ir pažiūrėjome, kaip Lietuvos įmonės atrodo ES kontekste, kurios įmonės naudoja DI, kam jį naudoja ir kas stabdo kitas. Pabaigoje paaiškiname, ką šie skaičiai reiškia įmonei, kuri sprendžia, nuo ko pradėti, ir kaip dirbome su duomenimis.',
    ],
  ],
  summary: {
    label: 'Trumpai',
    items: [
      [
        'DI naudoja daugiau nei trečdalis Lietuvos įmonių, turinčių 10 ar daugiau darbuotojų: 2026 m. jų buvo 34,7 proc., 2025 m. 21,3 proc., o 2024 m. 8,8 proc. (Eurostato duomenys).',
      ],
      [
        '2026 m. Lietuva (34,7 proc.) šiek tiek lenkė ES (32,5 proc.) ir Estiją (34,1 proc.), gerokai lenkė Latviją (18,5 proc.) ir Lenkiją (17,5 proc.), bet smarkiai atsiliko nuo Suomijos (55,1 proc.). Eurostato duomenimis, tarp 27 ES šalių ji buvo vienuolikta.',
      ],
      [
        'Svarbus įmonės dydis: 2026 m. DI naudojo 30,8 proc. mažų Lietuvos įmonių (10-49 darbuotojų), 46,7 proc. vidutinių ir 71,6 proc. didelių įmonių.',
      ],
      [
        'Pirmauja darbas su tekstu: 2026 m. dažniausiai naudota DI technologija buvo rašytinės kalbos analizė (Lietuvoje ją naudojo 27,6 proc., visoje ES 20,7 proc. įmonių).',
      ],
      [
        'Lietuvos įmonės, kurios svarstė galimybę naudoti DI, bet jo nenaudojo, dažniausiai nurodė kompetencijos trūkumą (73,6 proc.; naujausi duomenys yra 2024 m.). Todėl pirmasis projektas turėtų ugdyti ir komandos įgūdžius, ne tik duoti rezultatų.',
      ],
    ],
  },
  body: [
    {
      type: 'h2',
      id: 'lietuva-palyginti-su-es-ir-kaimyninemis-salimis',
      text: 'Lietuva, palyginti su ES ir regiono šalimis',
    },
    {
      type: 'p',
      content: [
        '2026 m. bent vieną DI technologiją naudojo 34,7 proc. Lietuvos įmonių, turinčių 10 ar daugiau darbuotojų, o visos ES rodiklis siekė 32,5 proc. Lietuva lenkia ES nuo 2025 m., o ankstesniais metais (Eurostato laiko eilutė prasideda 2021 m.) jos rodiklis buvo mažesnis. Per metus Lietuvos rodiklis išaugo 13,4 procentinio punkto, o ES rodiklis 12,6 procentinio punkto. Tarp 27 ES šalių Lietuva iš dvidešimtos vietos 2024 m. pakilo į dvyliktą 2025 m. ir į vienuoliktą 2026 m.',
      ],
    },
    {
      type: 'barChart',
      id: 'chart-ai-use-2026',
      title: 'DI naudojusios įmonės 2026 m.: Lietuva, regiono šalys ir ES',
      unit: 'Bent vieną DI technologiją naudojusių įmonių dalis, proc. (įmonės, turinčios 10 ar daugiau darbuotojų)',
      head: ['Šalis', 'Įmonių dalis, proc.'],
      bars: [
        { label: 'Suomija', value: 55.1, display: '55,1' },
        { label: 'Lietuva', value: 34.7, display: '34,7', highlight: true },
        { label: 'Estija', value: 34.1, display: '34,1' },
        { label: 'ES (27 šalys)', value: 32.5, display: '32,5' },
        { label: 'Latvija', value: 18.5, display: '18,5' },
        { label: 'Lenkija', value: 17.5, display: '17,5' },
      ],
      source: 'Šaltinis: Eurostatas, lentelė isoc_e_aits (bet kuri DI technologija, vienetas PC_ENT), 2026 m., atnaujinta 2026 m. gruodžio 15 d.',
    },
    {
      type: 'p',
      content: [
        'Regione Lietuva šiek tiek lenkia Estiją (34,1 proc.), kuri 2024 ir 2025 m. buvo priekyje. Skirtumas siekia 0,6 procentinio punkto, o tyrimas yra atrankinis, todėl šių dviejų šalių rodiklius vertinkite kaip praktiškai vienodus. Latvijos (18,5 proc.) ir Lenkijos (17,5 proc.) rodikliai yra maždaug perpus mažesni už Lietuvos. Suomija (55,1 proc.) yra trečia ES po Danijos ir Nyderlandų (abiejose po 58,8 proc.), o mažiausia dalis užfiksuota Rumunijoje (12,0 proc.). Lentelėje matyti, kaip šie rodikliai keitėsi (proc.).',
      ],
    },
    {
      type: 'table',
      caption: 'Bent vieną DI technologiją naudojusių įmonių, turinčių 10 ar daugiau darbuotojų, dalis 2024-2026 m. (proc.)',
      head: ['Šalis', '2024 m.', '2025 m.', '2026 m.'],
      rows: [
        ['Lietuva', '8,8', '21,3', '34,7'],
        ['ES (27 šalys)', '13,5', '19,9', '32,5'],
        ['Estija', '13,9', '23,4', '34,1'],
        ['Latvija', '8,8', '12,2', '18,5'],
        ['Lenkija', '5,9', '8,4', '17,5'],
        ['Suomija', '24,4', '37,8', '55,1'],
      ],
    },
    {
      type: 'p',
      content: [
        '2026 m. duomenis galima lyginti su 2025 m. duomenimis: įmonės atsakė į tą patį klausimą apie tas pačias DI technologijas, o Eurostatas visų metų duomenis skelbia kaip vieną laiko eilutę. Šuolį nuo 2024 iki 2025 m. vertinkite atsargiau: 2025 m. į tyrimo technologijų sąrašą įtrauktas paveikslėlių, vaizdo ar garso generavimas, todėl dalį to augimo galėjo lemti ilgesnis sąrašas.',
      ],
    },
    {
      type: 'image',
      id: 'eu-chart',
      src: '/images/blog/ai/di-naudojusios-imones-2026-es-salys.webp',
      width: 1600,
      height: 900,
      alt: 'Stulpelinė diagrama: DI naudojusių įmonių dalis 27 ES šalyse 2026 m. Danija ir Nyderlandai 58,8 proc., Suomija 55,1 proc., Lietuva 34,7 proc. (11 vieta), ES 32,5 proc., mažiausia dalis Rumunijoje, 12,0 proc.',
      caption:
        'DI naudojusios įmonės ES šalyse 2026 m. Šaltinis: Eurostatas, lentelė isoc_e_aits, atnaujinta 2026 m. gruodžio 15 d. Diagramą galima naudoti pagal CC BY 4.0 licenciją. Nurodykite: Eurostato duomenys, Maxwell Software Solutions diagrama. Nuoroda pageidautina, bet neprivaloma.',
    },
    { type: 'h2', id: 'stands-out', text: 'Kuo Lietuva išsiskiria' },
    {
      type: 'p',
      content: [
        'Bendras DI naudojimo rodiklis Lietuvoje yra artimas ES rodikliui, tačiau 2026 m. Lietuva išsiskyrė trimis dalykais. Iš DI naudojančių Lietuvos įmonių 47,2 proc. naudoja išorės paslaugų teikėjų joms sukurtą DI: tai trečias pagal dydį rodiklis ES po Danijos (58,2 proc.) ir Nyderlandų (52,3 proc.). Atvirojo kodo DI programinę įrangą naudoja 57,7 proc. DI naudojančių įmonių, daugiau tik Čekijoje (64,2 proc.). Be to, 14,3 proc. visų įmonių, turinčių 10 ar daugiau darbuotojų, naudoja DI darbo procesams automatizuoti ar sprendimų priėmimui palengvinti. Tai penktas pagal dydį rodiklis ES.',
      ],
    },
    {
      type: 'table',
      caption: 'Kuo Lietuva išsiskiria ir kur atsilieka nuo ES: įmonės, turinčios 10 ar daugiau darbuotojų, 2026 m. (proc.)',
      head: ['Ką naudoja įmonės', 'Lietuva', 'ES', 'Vieta ES', 'Skaičiuojama nuo'],
      rows: [
        ['Išorės paslaugų teikėjų sukurtas DI', '47,2', '30,8', '3', 'DI naudojančių įmonių'],
        ['Atvirojo kodo DI programinė įranga', '57,7', '39,6', '2', 'DI naudojančių įmonių'],
        ['Darbo procesų automatizavimas ar pagalba priimant sprendimus', '14,3', '9,1', '5', 'visų įmonių'],
        ['Šnekos atpažinimas', '6,9', '12,1', '19', 'visų įmonių'],
        ['Teksto, šnekos ar programinio kodo generavimas', '12,4', '15,2', '17', 'visų įmonių'],
      ],
    },
    {
      type: 'p',
      content: [
        'Silpnesnės sritys yra šnekos atpažinimas ir teksto, šnekos ar programinio kodo generavimas: čia Lietuva yra antroje 27 šalių sąrašo pusėje. Apgyvendinimo ir maitinimo paslaugų įmonės Lietuvoje DI taip pat naudoja rečiau nei visoje ES (19,2 proc., palyginti su 22,4 proc.).',
      ],
    },
    {
      type: 'p',
      content: [
        'Ką tai reiškia DI sprendimą perkančiai įmonei: darbas su išorės teikėju Lietuvoje yra įprasta praktika, todėl iš anksto susitarkite, kam priklausys sukurtas sprendimas ir kas jį prižiūrės bei atnaujins. Klausimas, kaip įmonės įsigijo DI, 2026 m. suformuluotas naujai, todėl šių rodiklių su ankstesnių metų duomenimis lyginti negalima. Šaltinis: Eurostatas, lentelės isoc_e_aias, isoc_e_aits ir isoc_e_aitn.',
      ],
    },
    {
      type: 'h2',
      id: 'daugiau-nei-trecdalis-lietuvos-imoniu-2026-m-naudojo-di',
      text: 'Daugiau nei trečdalis Lietuvos įmonių, turinčių 10 ar daugiau darbuotojų, 2026 m. naudojo DI',
    },
    {
      type: 'p',
      content: [
        'Už bendro rodiklio slypi dideli skirtumai. Kuo įmonė didesnė, tuo dažniau ji naudoja DI: 2026 m. jį naudojo mažiau nei trečdalis mažų Lietuvos įmonių (30,8 proc.), bet daugiau nei septynios iš dešimties didelių (71,6 proc.). Visose dydžio grupėse Lietuvos rodiklis yra panašus į ES rodiklį arba šiek tiek didesnis.',
      ],
    },
    {
      type: 'table',
      caption: 'Bent vieną DI technologiją naudojusių įmonių dalis pagal įmonės dydį: Lietuva 2024-2026 m. ir ES 2026 m. (proc.)',
      head: ['Įmonės dydis', 'Lietuva 2024 m.', 'Lietuva 2025 m.', 'Lietuva 2026 m.', 'ES 2026 m.'],
      rows: [
        ['10-49 darbuotojai', '6,5', '18,1', '30,8', '28,8'],
        ['50-249 darbuotojai', '15,1', '30,4', '46,7', '46,4'],
        ['250 ir daugiau darbuotojų', '31,2', '51,8', '71,6', '70,8'],
        ['Visos įmonės, turinčios 10 ar daugiau darbuotojų', '8,8', '21,3', '34,7', '32,5'],
      ],
    },
    {
      type: 'p',
      content: [
        'DI naudojančių mažų įmonių dalis išaugo nuo 18,1 proc. 2025 m. iki 30,8 proc. 2026 m. Nemažai įmonių naudoja daugiau nei vienos rūšies DI: bent dvi DI technologijas naudojo 25,2 proc. Lietuvos įmonių, turinčių 10 ar daugiau darbuotojų, o visoje ES 22,6 proc. Valstybės duomenų agentūra, kuri atlieka šį tyrimą Lietuvoje, skelbia tokius pačius Lietuvos skaičius (rodiklis S4R178).',
      ],
    },
    { type: 'h2', id: 'kokias-di-technologijas-naudoja-imones', text: 'Kokias DI technologijas naudoja įmonės' },
    {
      type: 'p',
      content: [
        'Pirmauja darbas su tekstu. 2026 m. rašytinei kalbai analizuoti (angl. text mining) DI naudojo 27,6 proc. Lietuvos įmonių, turinčių 10 ar daugiau darbuotojų, o visoje ES 20,7 proc. Paveikslėliams, vaizdo ar garso įrašams generuoti jį naudojo 21,8 proc. Lietuvos įmonių, visoje ES 18,6 proc.',
      ],
    },
    {
      type: 'barChart',
      id: 'chart-ai-technologies-2026',
      title: 'Lietuvos įmonių 2026 m. naudotos DI technologijos',
      unit: 'Įmonių, turinčių 10 ar daugiau darbuotojų, dalis, proc.',
      head: ['DI technologija', 'Įmonių dalis, proc.'],
      bars: [
        { label: 'Rašytinės kalbos analizė', value: 27.6, display: '27,6', highlight: true },
        { label: 'Paveikslėlių, vaizdo ar garso generavimas', value: 21.8, display: '21,8' },
        { label: 'Darbo procesų automatizavimas', value: 14.3, display: '14,3' },
        { label: 'Teksto, šnekos ar programinio kodo generavimas', value: 12.4, display: '12,4' },
        { label: 'Objektų ar asmenų atpažinimas vaizduose', value: 7.0, display: '7,0' },
        { label: 'Šnekos atpažinimas', value: 6.9, display: '6,9' },
        { label: 'Mašininis mokymasis duomenų analizei', value: 6.4, display: '6,4' },
        { label: 'Savarankiškai judančios mašinos (robotai, dronai)', value: 3.6, display: '3,6' },
      ],
      source: 'Šaltinis: Eurostatas, lentelė isoc_e_aits (vienetas PC_ENT), 2026 m., atnaujinta 2026 m. gruodžio 15 d.',
    },
    {
      type: 'p',
      content: [
        'Objektams ar asmenims vaizduose atpažinti (7,0 proc.; ES 6,4 proc.) ir savarankiškai judančioms mašinoms valdyti (3,6 proc.; ES 1,7 proc.) Lietuvos įmonės DI taip pat naudoja kiek dažniau nei ES įmonės, o mašininį mokymąsi duomenų analizei taiko kiek rečiau (6,4 proc.; ES 7,7 proc.). Darbo procesų automatizavimą, šnekos atpažinimą ir teksto, šnekos ar programinio kodo generavimą lyginame skyriuje „Kuo Lietuva išsiskiria“.',
      ],
    },
    { type: 'h2', id: 'kam-imones-naudoja-di', text: 'Kam įmonės naudoja DI' },
    {
      type: 'p',
      content: [
        '2026 m. tyrime šis klausimas buvo neprivalomas, o Lietuvos 2026 m. duomenys nepaskelbti, todėl lentelėje pateikiami 2025 m. duomenys. Tais metais DI naudojusios Lietuvos įmonės jį dažniausiai taikė rinkodarai ar pardavimams, verslo administravimui ir apskaitai ar finansams. Palyginti su DI naudojančiomis įmonėmis visoje ES, jos dažniau naudojo DI finansams, IT saugai ir logistikai. Lentelėje nurodyta, kokia DI naudojusių įmonių dalis (proc.) jį naudojo kiekvienam tikslui.',
      ],
    },
    {
      type: 'table',
      caption: 'DI naudojusių įmonių dalis pagal DI naudojimo tikslą, 2025 m. (proc.)',
      head: ['Paskirtis', 'Lietuva 2025 m.', 'ES 2025 m.'],
      rows: [
        ['Rinkodara ar pardavimai', '36,8', '34,7'],
        ['Verslo administravimo procesai ar valdymas', '34,3', '31,0'],
        ['Apskaita, kontrolė ar finansų valdymas', '30,8', '23,1'],
        ['Informacinių technologijų (IT) sauga', '26,4', '19,8'],
        ['Moksliniai tyrimai ir eksperimentinė plėtra ar inovacijos', '22,2', '19,1'],
        ['Gamybos procesai', '17,6', '20,8'],
        ['Logistika', '13,3', '6,1'],
      ],
    },
    {
      type: 'p',
      content: [
        'Visos ES 2026 m. duomenyse pirmauja tos pačios dvi paskirtys: rinkodara ar pardavimai (41,2 proc.) ir verslo administravimas (40,0 proc.). Šie duomenys apima mažiau šalių nei 2025 m., nes 2026 m. paskelbti tik 18 iš 27 šalių rezultatai.',
      ],
    },
    { type: 'h2', id: 'di-naudojimas-pagal-sektoriu', text: 'DI naudojimas pagal sektorių' },
    {
      type: 'p',
      content: [
        'Dažniausiai DI naudoja telekomunikacijų ir IT įmonės (Lietuvoje 79,4 proc., visoje ES 78,8 proc.), toliau rikiuojasi leidybos ir transliavimo bei profesinių paslaugų įmonės. Daugumoje sektorių Lietuvos rodiklis yra didesnis nei ES, labiausiai statyboje, administracinėje ir profesinėje veikloje, o leidybos ir transliavimo bei apgyvendinimo ir maitinimo sektoriuose jis mažesnis.',
      ],
    },
    {
      type: 'p',
      content: [
        '2026 m. tyrime taikytas naujas ekonominės veiklos rūšių klasifikatorius (NACE 2.1 red., Lietuvoje EVRK 2.1 red.). Jame buvęs informacijos ir ryšių sektorius padalytas į du, todėl lentelėje pateikiami tik 2026 m. duomenys: DI naudojusių įmonių, turinčių 10 ar daugiau darbuotojų, dalis procentais.',
      ],
    },
    {
      type: 'table',
      caption: 'DI naudojusių įmonių, turinčių 10 ar daugiau darbuotojų, dalis pagal sektorių (EVRK 2.1 red.), 2026 m. (proc.)',
      head: ['Sektorius (EVRK 2.1 red. sekcija)', 'Lietuva', 'ES'],
      rows: [
        [
          'Telekomunikacijų, kompiuterių programavimo, konsultacinė, kompiuterijos infrastruktūros ir kita informacinių paslaugų veikla (K)',
          '79,4',
          '78,8',
        ],
        ['Leidyba, transliavimas ir turinio kūrimo ir platinimo veikla (J)', '64,3', '70,7'],
        ['Profesinė, mokslinė ir techninė veikla (N)', '64,0', '57,3'],
        ['Nekilnojamojo turto operacijos (M)', '39,8', '37,2'],
        ['Administracinė ir aptarnavimo veikla (O)', '38,9', '31,7'],
        ['Apdirbamoji gamyba (C)', '34,7', '29,7'],
        ['Didmeninė ir mažmeninė prekyba (G)', '34,5', '32,1'],
        ['Statyba (F)', '31,1', '22,8'],
        ['Transportas ir saugojimas (H)', '21,9', '21,6'],
        ['Apgyvendinimo ir maitinimo paslaugų veikla (I)', '19,2', '22,4'],
      ],
    },
    {
      type: 'h2',
      id: 'paruosti-irankiai-ar-imonei-sukurtas-di',
      text: 'Paruošti įrankiai ar įmonei sukurtas DI',
    },
    {
      type: 'p',
      content: [
        'Dažniausiai įmonės naudoja paruoštą programinę įrangą. 2026 m. 86,8 proc. DI naudojusių Lietuvos įmonių nemokamai arba už mokestį naudojo uždarojo kodo (pavyzdžiui, ChatGPT) arba atvirojo kodo DI programinę įrangą. Nemažai įmonių naudoja ir specialiai joms sukurtą DI: išorės paslaugų teikėjų sukurtą DI naudojo 47,2 proc. Lentelėje nurodyta, kokia DI naudojusių įmonių dalis (proc.) pasirinko kiekvieną būdą. Viena įmonė gali naudoti kelis būdus.',
      ],
    },
    {
      type: 'table',
      caption: 'Kaip DI naudojusios įmonės jį įsigijo, 2026 m. (DI naudojusių įmonių dalis, proc.)',
      head: ['DI įsigijimo būdas', 'Lietuva', 'ES'],
      rows: [
        ['Uždarojo kodo DI programinė įranga, nemokama arba mokama', '61,8', '64,1'],
        ['Atvirojo kodo DI programinė įranga, nemokama arba mokama', '57,7', '39,6'],
        ['Išorės paslaugų teikėjų sukurtas DI', '47,2', '30,8'],
        ['Savo darbuotojų sukurtas DI', '14,3', '17,8'],
      ],
    },
    {
      type: 'p',
      content: [
        'Su ankstesnių metų duomenimis šių rodiklių lyginti negalima, nes 2026 m. klausimas užduotas kitaip. Iki 2025 m. klausta apie paruoštą komercinę programinę įrangą, o dabar klausiama apie uždarojo ir atvirojo kodo DI programinę įrangą ir atskirai apie tai, ar ji buvo modifikuota.',
      ],
    },
    { type: 'h2', id: 'kas-stabdo-imones', text: 'Kas stabdo įmones' },
    {
      type: 'p',
      content: [
        'Įmonių, kurios svarstė galimybę naudoti DI, bet jo nenaudojo, tyrime taip pat klausiama, kas joms sutrukdė. Šis klausimas neprivalomas, o naujausi Lietuvos duomenys yra 2024 m., todėl sąraše pateikiami ir 2024 m. ES duomenys. Lietuvos įmonės, kaip ir įmonės visoje ES, dažniausiai nurodė kompetencijos trūkumą, tačiau teisinį neaiškumą, nesuderinamumą su turimomis sistemomis ir sąnaudas minėjo dažniau nei ES įmonės:',
      ],
    },
    {
      type: 'ul',
      items: [
        [{ strong: 'Reikiamos kompetencijos trūkumas:' }, ' 73,6 proc. Lietuvoje, 70,9 proc. ES.'],
        [{ strong: 'Neaiškios teisinės pasekmės:' }, ' atitinkamai 60,6 ir 52,5 proc.'],
        [{ strong: 'Nesuderinamumas su turima įranga, programine įranga ar sistemomis:' }, ' 55,3 ir 41,4 proc.'],
        [{ strong: 'Per didelės sąnaudos:' }, ' 54,9 ir 33,3 proc.'],
        [{ strong: 'Susirūpinimas dėl duomenų apsaugos ir privatumo:' }, ' 54,4 ir 48,8 proc.'],
        [{ strong: 'Reikiamų duomenų prieinamumo ar kokybės problemos:' }, ' 47,5 ir 44,4 proc.'],
      ],
    },
    {
      type: 'p',
      content: [
        'Visos ES 2026 m. rodikliuose (jie apima tik duomenis pateikusias šalis) pirmoje vietoje tebėra kompetencijos trūkumas (67,4 proc.), toliau rikiuojasi susirūpinimas dėl duomenų apsaugos ir privatumo (55,0 proc.) ir neaiškios teisinės pasekmės (54,4 proc.). Galimybę naudoti DI yra svarsčiusi maždaug kas penkta jo nenaudojanti Lietuvos įmonė: naujausiais duomenimis (2025 m.), tokių buvo 20,6 proc., o visoje ES 14,2 proc.',
      ],
    },
    {
      type: 'h2',
      id: 'nuo-ko-pradeti-ka-rodo-skaiciai',
      text: 'Nuo ko pradėti: ką rodo skaičiai',
    },
    {
      type: 'p',
      content: [
        'Statistika apibūdina rinką, o ne jūsų įmonę, tačiau iš jos galima padaryti kelias praktines išvadas pirmajam DI projektui.',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Pradėkite ten, kur pradeda kitos įmonės.' },
          ' Darbas su tekstu yra dažniausias DI panaudojimo būdas Lietuvoje. Pirmasis projektas, kuriame DI skaito ir rūšiuoja dokumentus, el. laiškus bei užklausas arba rengia jų juodraščius, eina keliu, kurį jau išbandė daug įmonių. Kaip pasirinkti ir įvertinti pirmąjį procesą, aiškiname ',
          { link: 'straipsnyje apie verslo procesų automatizavimą su DI', href: '/blog/ai-business-process-automation' },
          '.',
        ],
        [
          { strong: 'Įmonės dydis nėra priežastis laukti.' },
          ' DI jau naudoja beveik trečdalis mažų Lietuvos įmonių (10-49 darbuotojų): 2026 m. jų buvo 30,8 proc., o visoje ES 28,8 proc. Pradžiai pakanka vieno proceso ir vieno už jį atsakingo žmogaus.',
        ],
        [
          { strong: 'Nuo pat pradžių pasirūpinkite įgūdžiais.' },
          ' Kompetencijos trūkumas yra dažniausiai įmonių nurodoma kliūtis. Išmokykite žmones, kurie naudos sistemą, o pirmąjį projektą darykite tokį nedidelį, kad komanda galėtų jį suprasti. Daugiau rasite straipsnyje apie ',
          { link: 'darbą su DI', href: '/blog/working-with-ai' },
          '.',
        ],
        [
          { strong: 'Duomenų ir teisės klausimus išspręskite iš anksto.' },
          ' Teisinis neaiškumas ir duomenų apsauga yra vieni dažniausių rūpesčių. Prieš kurdami nuspręskite, kokius duomenis sistema gali naudoti ir kas tvirtina jos rezultatus. Daugiau rasite straipsnyje apie ',
          { link: 'duomenų saugumą naudojant DI', href: '/blog/data-security-for-ai' },
          '.',
        ],
        [
          { strong: 'Pirmiausia pirkite, o kurkite ten, kur tai atsiperka.' },
          ' Dažniausiai įmonės naudoja paruoštą programinę įrangą, o beveik pusei DI naudojančių Lietuvos įmonių DI sukūrė išorės paslaugų teikėjas. Individualus sprendimas prasmingas, kai darbas būdingas tik jūsų įmonei, priklauso nuo jūsų duomenų arba turi būti susietas su jūsų sistemomis, pavyzdžiui, kai ',
          { link: 'DI agentas', href: '/blog/ai-agents-for-business' },
          ' dirba jūsų CRM ar ERP sistemoje.',
        ],
        [
          { strong: 'Sekite sąnaudas.' },
          ' Lietuvos įmonės, kurios svarstė galimybę naudoti DI, bet jo nenaudojo, sąnaudas minėjo dažniau nei įmonės visoje ES. Užfiksuokite pradinius rodiklius, įgyvendinkite ',
          { link: 'nedidelį bandomąjį projektą', href: '/ai-glossary#pilot' },
          ' ir prieš plėsdami palyginkite rezultatus.',
        ],
      ],
    },
    { type: 'h2', id: 'saltinis-ir-metodika', text: 'Šaltinis ir metodika' },
    {
      type: 'p',
      content: [
        'Visi skaičiai yra oficialioji statistika iš ES įmonių informacinių ir ryšių technologijų (IRT) naudojimo ir elektroninės prekybos tyrimo, kurį kasmet pagal bendrą pavyzdinį klausimyną atlieka nacionalinės statistikos institucijos. Tyrimas apima apdirbamosios gamybos, energijos ir vandens tiekimo, statybos, prekybos, transporto, apgyvendinimo ir maitinimo, leidybos ir transliavimo, telekomunikacijų ir IT, nekilnojamojo turto, profesinės ir administracinės veiklos bei kompiuterių taisymo įmones, turinčias 10 ar daugiau darbuotojų ir savarankiškai dirbančių asmenų; kasybos ir finansų sektorių įmonės neįtraukiamos. Įmonės, turinčios mažiau nei 10 darbuotojų, į šiuos rodiklius neįtrauktos. Tyrimas paprastai vyksta pirmąjį metų pusmetį; 2026 m. buvo apklausta 173 000 iš 1,55 mln. tokio dydžio ES įmonių.',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Lentelės:' },
          ' Eurostato isoc_e_aits (DI technologijos pagal įmonės dydį), isoc_e_aitn (pagal sektorių), isoc_e_aips (paskirtis), isoc_e_aias (DI įsigijimo būdai) ir isoc_e_airnus (DI nenaudojimo priežastys), visos paskelbtos 2026 m. gruodžio 15 d., bei Valstybės duomenų agentūros rodiklis S4R178 (atnaujintas 2026 m. spalio 14 d.). Duomenis per viešas duomenų sąsajas atsisiuntėme 2026 m. gruodžio 17 d. Straipsnis pirmą kartą paskelbtas 2026 m. gruodžio 11 d. su 2025 m. ES duomenimis.',
        ],
        [
          { strong: '2026 m. ir ankstesnių metų palyginimas:' },
          ' bendrą rodiklį, įmonių dydžio grupes ir DI technologijas lyginti galima, tai daro ir pats Eurostatas. Sektoriams taikomas naujas klasifikatorius (NACE 2.1 red.): 2021-2025 m. sektorių rodikliai yra Eurostato įverčiai, o kelios veiklos, pavyzdžiui, automobilių remontas, į tyrimą nebepatenka, todėl pateikiame tik 2026 m. sektorių duomenis. Klausimas apie DI įsigijimo būdus 2026 m. yra naujas.',
        ],
        [
          { strong: 'Nepaskelbti Lietuvos 2026 m. duomenys:' },
          ' DI naudojimo paskirtis, DI nenaudojimo priežastys ir galimybę naudoti DI svarsčiusių įmonių dalis. Šie klausimai buvo neprivalomi, todėl 2026 m. rodiklių neturi ir dalis kitų ES šalių.',
        ],
        [
          { strong: 'ES rodiklis:' },
          ' Eurostato skaičiuojamas 27 ES šalių rodiklis, t. y. visų ES įmonių dalis, o ne šalių rodiklių vidurkis. Lentelėje 2025 m. rodiklis yra 19,9 proc., o Eurostato pranešime tas pats skaičius suapvalintas iki 20,0 proc. (neapvalintas rodiklis yra 19,95 proc.).',
        ],
        [
          { strong: 'Vienetai:' },
          ' dauguma skaičių yra visų įmonių, turinčių 10 ar daugiau darbuotojų, dalis (Eurostato vienetas PC_ENT). DI naudojimo paskirtis ir DI įsigijimo būdai pateikiami kaip DI naudojančių įmonių dalis (PC_ENT_AI_TANY), DI nenaudojimo priežastys pateikiamos kaip DI svarsčiusių, bet jo nenaudojusių įmonių dalis (PC_ENT_AI_EC), o DI svarsčiusių įmonių dalis skaičiuojama nuo DI nenaudojančių įmonių (PC_ENT_AI_TX).',
        ],
        [
          { strong: 'Maži skirtumai:' },
          ' tyrimas yra atrankinis. Kai rodiklis siekia maždaug trečdalį, ',
          {
            link: 'Lietuvos kokybės ataskaitoje',
            href: 'https://ec.europa.eu/eurostat/cache/metadata/EN/isoc_e_simsie_lt.htm',
          },
          ' nurodyta standartinė paklaida yra apie 1 procentinį punktą (2025 m. tyrimas), todėl vieno punkto ar mažesnis skirtumas mažai ką reiškia, o šalies vieta gali pasikeisti viena ar dviem pozicijomis.',
        ],
        [
          { strong: 'Apvalinimas ir vietos:' },
          ' skaičiai pateikiami su vienu skaitmeniu po kablelio, kaip Eurostato lentelėse, o pokyčiai apskaičiuoti iš jų. 2024 m. Lietuvos ir Latvijos rodiklis yra vienodas (8,8 proc.), todėl Lietuvos vieta tais metais nustatyta pagal archyvinę lentelę isoc_eb_ai, kurioje pateikiami du skaitmenys po kablelio.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        { strong: 'Duomenų failas:' },
        ' ',
        {
          link: 'DI naudojimas Lietuvos ir ES įmonėse 2021-2026 m. (CSV, 1 224 eilutės, anglų kalba)',
          href: '/data/ai-adoption-lithuania-eu.csv',
        },
        '. Kiekvienoje eilutėje rasite Eurostato reikšmę, žymą, kodus, lentelę ir jos atnaujinimo datą. Skaičiai yra Eurostato: mes tik atrinkome eilutes ir pavadinome stulpelius, o reikšmių nekeitėme. Mūsų atranką ir 27 šalių diagramą galima laisvai naudoti pagal ',
        { link: 'CC BY 4.0', href: 'https://creativecommons.org/licenses/by/4.0/' },
        ' licenciją. Nurodykite: Eurostato duomenys, Maxwell Software Solutions atranka (arba diagrama). Nuoroda pageidautina, bet neprivaloma. Eurostatas ir Valstybės duomenų agentūra neatsako už mūsų atranką, vertimus ir formuluotes.',
      ],
    },
    { type: 'h2', id: 'kaip-galime-padeti', text: 'Kaip galime padėti' },
    {
      type: 'p',
      content: [
        'Maxwell Software Solutions kuria individualius DI sprendimus (dar vadinamus AI sprendimais) įmonėms Lietuvoje ir ES: DI diegimą ir strategiją, DI agentus ir automatizavimą, verslo procesų automatizavimą, dokumentų tikrinimą ir duomenų išgavimą bei DI produktus. Taip pat teikiame programinės įrangos inžinerijos paslaugas: kodo auditą, ne visu etatu dirbančio technologijų vadovo (CTO) pagalbą ir programinės įrangos kūrimą. Jei sprendžiate, kur DI galėtų padėti pirmiausia, peržiūrėkite mūsų ',
        { link: 'DI diegimo ir strategijos paslaugą', href: '/services/ai-strategy' },
        ' arba ',
        { link: 'susisiekite su mumis', href: '/contact' },
        ', kad kartu aptartume vieną procesą.',
      ],
    },
  ],
  keyPoints: {
    heading: 'Svarbiausia',
    items: [
      'Nuo 2025 iki 2026 m. DI naudojusių Lietuvos įmonių, turinčių 10 ar daugiau darbuotojų, dalis išaugo 13,4 procentinio punkto, visoje ES 12,6 punkto (Eurostatas).',
      'DI dažniausiai naudoja telekomunikacijų ir IT įmonės: 2026 m. Lietuvoje 79,4 proc., visoje ES 78,8 proc. tokių įmonių, turinčių 10 ar daugiau darbuotojų (Eurostatas).',
      '2026 m. išorės paslaugų teikėjų sukurtą DI naudojo 47,2 proc. DI naudojančių Lietuvos įmonių, turinčių 10 ar daugiau darbuotojų: tai trečia vieta ES (Eurostatas).',
      'Galimybę naudoti DI kada nors svarstė 20,6 proc. jo nenaudojusių Lietuvos įmonių, turinčių 10 ar daugiau darbuotojų, visoje ES 14,2 proc. (Eurostatas, 2025 m.).',
      'Pirmajam DI projektui tinka dažnai pasikartojantis, daug darbo su tekstu reikalaujantis procesas, kurio rezultatą žmogus gali greitai patikrinti, pavyzdžiui, el. laiškų rūšiavimas.',
    ],
  },
  faq: {
    heading: 'DUK',
    items: [
      {
        question: 'Kiek Lietuvos įmonių naudoja DI?',
        answer: 'Eurostato ir Valstybės duomenų agentūros duomenimis, 2026 m. bent vieną DI technologiją naudojo 34,7 proc. Lietuvos įmonių, turinčių 10 ar daugiau darbuotojų. 2025 ir 2024 m. ši dalis siekė atitinkamai 21,3 ir 8,8 proc. Įmonės, turinčios mažiau nei 10 darbuotojų, į šiuos rodiklius neįtrauktos.',
      },
      {
        question: 'Ar Lietuva pagal DI naudojimą lenkia ES, ar atsilieka?',
        answer: 'Šiek tiek lenkia. Eurostato duomenimis, 2026 m. DI naudojo 34,7 proc. Lietuvos įmonių, turinčių 10 ar daugiau darbuotojų, o visoje ES tokių įmonių buvo 32,5 proc. Tarp 27 ES šalių Lietuva buvo vienuolikta. Danija ir Nyderlandai (po 58,8 proc.) bei Suomija (55,1 proc.) Lietuvą gerokai lenkė, Estija (34,1 proc.) atsiliko nedaug, o Latvija (18,5 proc.) ir Lenkija (17,5 proc.) atsiliko gerokai.',
      },
      {
        question: 'Kurios Lietuvos įmonės DI naudoja dažniausiai?',
        answer: 'Didelės įmonės ir telekomunikacijų bei IT įmonės. 2026 m. DI naudojo 71,6 proc. Lietuvos įmonių, turinčių 250 ir daugiau darbuotojų, ir 30,8 proc. įmonių, turinčių nuo 10 iki 49 darbuotojų. Iš telekomunikacijų, programavimo ir kitų informacinių paslaugų įmonių, turinčių 10 ar daugiau darbuotojų, DI naudojo 79,4 proc.',
      },
      {
        question: 'Kam Lietuvos įmonės naudoja DI?',
        answer: 'Dažniausiai darbui su tekstu. 2026 m. dažniausiai naudota DI technologija buvo rašytinės kalbos analizė (27,6 proc. įmonių, turinčių 10 ar daugiau darbuotojų). Naujausi Lietuvos duomenys apie DI paskirtį yra 2025 m.: tada DI naudojusios įmonės jį dažniausiai taikė rinkodarai ar pardavimams (36,8 proc.), verslo administravimo procesams ar valdymui (34,3 proc.) ir apskaitai, kontrolei ar finansų valdymui (30,8 proc.).',
      },
      {
        question: 'Nuo ko pradėti mažai įmonei?',
        answer: 'Nuo vieno dažnai pasikartojančio, daug darbo su tekstu reikalaujančio proceso, kurio rezultatą žmogus gali greitai patikrinti, pavyzdžiui, el. laiškų rūšiavimo ar duomenų išgavimo iš dokumentų. Užfiksuokite, kiek laiko tai užtrunka šiandien, įgyvendinkite nedidelį bandomąjį projektą ir palyginkite rezultatus. Dažniausiai įmonės DI įsigyja kaip paruoštą programinę įrangą, o individualus sprendimas prasmingas tada, kai procesas būdingas tik jūsų įmonei arba jam reikia jūsų duomenų ir sistemų.',
      },
    ],
  },
  sources: {
    heading: 'Šaltiniai',
    note: 'Visi skaičiai atsisiųsti iš oficialių lentelių 2026 m. gruodžio 17 d.',
    items: [
      {
        title: 'Enterprises using AI technologies, by type of AI technology and size class (isoc_e_aits), Eurostatas, atnaujinta 2026 m. gruodžio 15 d.',
        url: 'https://ec.europa.eu/eurostat/databrowser/view/isoc_e_aits/default/table',
      },
      {
        title: 'Enterprises using AI technologies, by type of AI technology and NACE Rev. 2.1 activity (isoc_e_aitn), Eurostatas, atnaujinta 2026 m. gruodžio 15 d.',
        url: 'https://ec.europa.eu/eurostat/databrowser/view/isoc_e_aitn/default/table',
      },
      {
        title: 'Enterprises using AI technologies, by type of acquisition and size class (isoc_e_aias), Eurostatas, atnaujinta 2026 m. gruodžio 15 d.',
        url: 'https://ec.europa.eu/eurostat/databrowser/view/isoc_e_aias/default/table',
      },
      {
        title: 'Enterprises using AI technologies, by purpose and size class (isoc_e_aips), Eurostatas, atnaujinta 2026 m. gruodžio 15 d.',
        url: 'https://ec.europa.eu/eurostat/databrowser/view/isoc_e_aips/default/table',
      },
      {
        title: 'Enterprises that have ever considered using AI, by reason of not using it and size class (isoc_e_airnus), Eurostatas, atnaujinta 2026 m. gruodžio 15 d.',
        url: 'https://ec.europa.eu/eurostat/databrowser/view/isoc_e_airnus/default/table',
      },
      {
        title: '1 in 3 EU businesses used AI in 2026, Eurostatas, 2026 m. gruodžio 15 d.',
        url: 'https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20261215-2',
      },
      {
        title: 'Information note on the new ICT usage and e-commerce datasets, Eurostatas, 2026 m. gruodžio 10 d. (PDF)',
        url: 'https://ec.europa.eu/eurostat/databrowser-backend/api/public/explanatory-notes/get/Info_note_ISOC_ENT_20261215.pdf',
      },
      {
        title: 'Use of artificial intelligence in enterprises, Eurostat Statistics Explained, duomenys išgauti 2026 m. gruodį',
        url: 'https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Use_of_artificial_intelligence_in_enterprises',
      },
      {
        title: 'ICT usage in enterprises (isoc_e), referencinė metainformacija, Eurostatas, atnaujinta 2026 m. gruodžio 15 d.',
        url: 'https://ec.europa.eu/eurostat/cache/metadata/en/isoc_e_esms.htm',
      },
      {
        title: 'Artificial intelligence by size class of enterprise (isoc_eb_ai), Eurostatas, archyvinė lentelė su duomenimis iki 2025 m., atnaujinta 2026 m. birželio 15 d.',
        url: 'https://ec.europa.eu/eurostat/databrowser/view/isoc_eb_ai/default/table',
      },
      {
        title: 'Įmonės, naudojančios dirbtinio intelekto technologijas ir naudojimo tikslai (S4R178), Oficialiosios statistikos portalas, Valstybės duomenų agentūra, atnaujinta 2026 m. spalio 14 d.',
        url: 'https://osp.stat.gov.lt/statistiniu-rodikliu-analize?indicator=S4R178',
      },
      {
        title: 'Komisijos įgyvendinimo reglamentas (ES) 2025/1310 (tema „IRT naudojimas ir e. prekyba“, 2026 ataskaitiniai metai), EUR-Lex',
        url: 'https://eur-lex.europa.eu/eli/reg_impl/2025/1310/oj/lit',
      },
    ],
  },
};

export default content;
