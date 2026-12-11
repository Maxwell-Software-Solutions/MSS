import type { AiPostContent } from '../../types';

/**
 * Lithuanian text of /blog/ai-adoption-lithuania?lang=lt, written on 11 Dec 2026 from the same official tables as the
 * English version: Eurostat isoc_eb_ai (updated 15 June 2026) and isoc_eb_ain2 (updated 10 December 2026), Statistics
 * Lithuania (Valstybės duomenų agentūra) S4R178 and S4R179 (updated 14 October 2026). Figures and their sources are
 * listed in marketing/seo-2026-12/innov/data-study/SOURCES.md. Ranges use a plain hyphen. `keyPoints` (11 Dec 2026):
 * main answers from this text that "Trumpai" does not give.
 */
const content: AiPostContent = {
  lang: 'lt',
  title: 'Dirbtinis intelektas Lietuvos įmonėse: ką rodo statistika',
  intro: [
    [
      'Daugiau nei trečdalis Lietuvos įmonių, turinčių 10 ar daugiau darbuotojų, jau naudoja dirbtinį intelektą (DI). Valstybės duomenų agentūros duomenimis, 2026 m. bent vieną DI technologiją naudojo 34,7 proc. tokių įmonių, o 2025 ir 2024 m. ši dalis siekė atitinkamai 21,3 ir 8,8 proc. Naujausiais metais, už kuriuos skelbiami visų ES šalių duomenys (2025 m.), Lietuvos rodiklis šiek tiek viršijo visos ES rodiklį (21,3 proc., palyginti su 20,0 proc.): Lietuva lenkė Latviją ir Lenkiją, nedaug atsiliko nuo Estijos ir gerokai atsiliko nuo Suomijos.',
    ],
    [
      'Atsisiuntėme oficialias Eurostato ir Valstybės duomenų agentūros lenteles ir pažiūrėjome, kaip Lietuvos įmonės atrodo ES kontekste, kurios įmonės naudoja DI, kam jį naudoja ir kas stabdo kitas. Pabaigoje paaiškiname, ką šie skaičiai reiškia įmonei, kuri sprendžia, nuo ko pradėti, ir kaip dirbome su duomenimis.',
    ],
  ],
  summary: {
    label: 'Trumpai',
    items: [
      [
        'Valstybės duomenų agentūros duomenimis, 2026 m. DI naudojo 34,7 proc. Lietuvos įmonių, turinčių 10 ar daugiau darbuotojų, o 2024 m. tokių įmonių buvo 8,8 proc.',
      ],
      [
        '2025 m. Lietuva (21,3 proc.) šiek tiek lenkė ES (20,0 proc.), buvo arti Estijos (23,4 proc.), gerokai lenkė Latviją (12,2 proc.) ir Lenkiją (8,4 proc.), bet atsiliko nuo Suomijos (37,8 proc.), rodo Eurostato duomenys.',
      ],
      [
        'Svarbus įmonės dydis: 2026 m. DI naudojo 30,8 proc. mažų Lietuvos įmonių (10-49 darbuotojų), 46,7 proc. vidutinių ir 71,6 proc. didelių įmonių.',
      ],
      [
        'Pirmauja darbas su tekstu: 2026 m. dažniausiai naudota DI technologija buvo rašytinės kalbos analizė (27,6 proc. įmonių). 2025 m. DI naudojusios Lietuvos įmonės jį dažniausiai taikė rinkodarai ar pardavimams, verslo administravimui ir finansams.',
      ],
      [
        'Lietuvos įmonės, kurios svarstė galimybę naudoti DI, bet jo nenaudojo, dažniausiai nurodė kompetencijos trūkumą (73,6 proc., 2024 m.). Todėl pirmasis projektas turėtų ugdyti ir komandos įgūdžius, ne tik duoti rezultatų.',
      ],
    ],
  },
  body: [
    {
      type: 'h2',
      id: 'lietuva-palyginti-su-es-ir-kaimyninemis-salimis',
      text: 'Lietuva, palyginti su ES ir kaimyninėmis šalimis',
    },
    {
      type: 'p',
      content: [
        '2025 m. bent vieną DI technologiją naudojo 21,3 proc. Lietuvos įmonių, turinčių 10 ar daugiau darbuotojų, o visos ES rodiklis siekė 20,0 proc. Pirmą kartą nuo 2021 m., kai prasideda Eurostato laiko eilutė, Lietuvos rodiklis viršijo ES rodiklį. Per metus Lietuvos rodiklis išaugo 12,5 procentinio punkto. Tai trečias pagal dydį augimas ES po Danijos ir Suomijos, o tarp 27 ES šalių Lietuva pakilo iš dvidešimtos į dvyliktą vietą.',
      ],
    },
    {
      type: 'barChart',
      id: 'chart-ai-use-2025',
      title: 'DI naudojusios įmonės 2025 m.: Lietuva, regiono šalys ir ES',
      unit: 'Bent vieną DI technologiją naudojusių įmonių dalis, proc. (įmonės, turinčios 10 ar daugiau darbuotojų)',
      head: ['Šalis', 'Įmonių dalis, proc.'],
      bars: [
        { label: 'Suomija', value: 37.8, display: '37,8' },
        { label: 'Estija', value: 23.4, display: '23,4' },
        { label: 'Lietuva', value: 21.3, display: '21,3', highlight: true },
        { label: 'ES (27 šalys)', value: 20.0, display: '20,0' },
        { label: 'Latvija', value: 12.2, display: '12,2' },
        { label: 'Lenkija', value: 8.4, display: '8,4' },
      ],
      source: 'Šaltinis: Eurostatas, lentelė isoc_eb_ai (rodiklis E_AI_TANY, vienetas PC_ENT), 2025 m., atnaujinta 2026 m. birželio 15 d.',
    },
    {
      type: 'p',
      content: [
        'Iš kaimyninių šalių Estija (23,4 proc.) šiek tiek lenkė Lietuvą, o Latvija (12,2 proc.) ir Lenkija (8,4 proc.) gerokai atsiliko. Suomija (37,8 proc.) buvo antra ES po Danijos (42,0 proc.), o mažiausia dalis užfiksuota Rumunijoje (5,2 proc.). Lentelėje matyti, kaip greitai Lietuva panaikino atotrūkį: pateikiama bent vieną DI technologiją naudojusių įmonių, turinčių 10 ar daugiau darbuotojų, dalis procentais.',
      ],
    },
    {
      type: 'table',
      caption: 'Bent vieną DI technologiją naudojusių įmonių, turinčių 10 ar daugiau darbuotojų, dalis 2023-2025 m. (proc.)',
      head: ['Šalis', '2023 m.', '2024 m.', '2025 m.'],
      rows: [
        ['Lietuva', '4,9', '8,8', '21,3'],
        ['ES (27 šalys)', '8,1', '13,5', '20,0'],
        ['Estija', '5,2', '13,9', '23,4'],
        ['Latvija', '4,5', '8,8', '12,2'],
        ['Lenkija', '3,7', '5,9', '8,4'],
        ['Suomija', '15,1', '24,4', '37,8'],
      ],
    },
    {
      type: 'h2',
      id: 'daugiau-nei-trecdalis-lietuvos-imoniu-2026-m-naudojo-di',
      text: 'Daugiau nei trečdalis Lietuvos įmonių 2026 m. naudojo DI',
    },
    {
      type: 'p',
      content: [
        'Valstybės duomenų agentūra jau paskelbė 2026 m. Lietuvos duomenis: bent vieną DI technologiją naudojo 34,7 proc. įmonių, turinčių 10 ar daugiau darbuotojų, o bent dvi technologijas naudojo 25,2 proc. įmonių. 2026 m. gruodžio 11 d. Eurostatas dar nebuvo paskelbęs 2026 m. ES duomenų, todėl ankstesniame skyriuje Lietuvą su ES lyginame pagal 2025 m. duomenis.',
      ],
    },
    {
      type: 'p',
      content: [
        'Kuo įmonė didesnė, tuo dažniau ji naudoja DI. Lentelėje pateikiama kiekvienos dydžio grupės įmonių, naudojusių bent vieną DI technologiją, dalis procentais ir palyginimui ES rodikliai.',
      ],
    },
    {
      type: 'table',
      caption: 'Bent vieną DI technologiją naudojusių įmonių dalis pagal įmonės dydį: Lietuva 2024-2026 m. ir ES 2025 m. (proc.)',
      head: ['Įmonės dydis', '2024 m.', '2025 m.', '2026 m.', 'ES 2025 m.'],
      rows: [
        ['10-49 darbuotojai', '6,5', '18,1', '30,8', '17,0'],
        ['50-249 darbuotojai', '15,1', '30,4', '46,7', '30,4'],
        ['250 ir daugiau darbuotojų', '31,2', '51,8', '71,6', '55,0'],
        ['Visos įmonės, turinčios 10 ar daugiau darbuotojų', '8,8', '21,3', '34,7', '20,0'],
      ],
    },
    {
      type: 'p',
      content: [
        'Lietuvos duomenys: Valstybės duomenų agentūra, rodiklis S4R178. ES duomenys: Eurostatas, lentelė isoc_eb_ai. 2025 m. mažos Lietuvos įmonės šiek tiek lenkė mažas ES įmones (18,1 proc., palyginti su 17,0 proc.), vidutinių įmonių rodikliai buvo vienodi (30,4 proc.), o didelės įmonės atsiliko (51,8 proc., palyginti su 55,0 proc.). 2026 m. DI naudojo mažiau nei trečdalis mažų Lietuvos įmonių (30,8 proc.), bet daugiau nei septynios iš dešimties didelių įmonių (71,6 proc.).',
      ],
    },
    { type: 'h2', id: 'kokias-di-technologijas-naudoja-imones', text: 'Kokias DI technologijas naudoja įmonės' },
    {
      type: 'p',
      content: [
        'Pirmauja darbas su tekstu. 2026 m. rašytinei kalbai analizuoti (angl. text mining) DI naudojo 27,6 proc. Lietuvos įmonių, o paveikslėliams, vaizdo ar garso įrašams generuoti jį naudojo 21,8 proc. įmonių. Paveikslėlių, vaizdo ar garso generavimas į tyrimą įtrauktas 2025 m.',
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
        { label: 'Rašytinės ar sakytinės kalbos generavimas', value: 12.4, display: '12,4' },
        { label: 'Objektų ar asmenų atpažinimas vaizduose', value: 7.0, display: '7,0' },
        { label: 'Šnekos atpažinimas', value: 6.9, display: '6,9' },
        { label: 'Mašininis mokymasis duomenų analizei', value: 6.4, display: '6,4' },
        { label: 'Savarankiškai judančios mašinos (robotai, dronai)', value: 3.6, display: '3,6' },
      ],
      source: 'Šaltinis: Valstybės duomenų agentūra, rodiklis S4R178, 2026 m., atnaujinta 2026 m. spalio 14 d.',
    },
    {
      type: 'p',
      content: [
        'Palyginti su ES 2025 m., Lietuvos įmonės dažniau naudojo DI rašytinei kalbai analizuoti (16,0 proc.; ES 11,8 proc.), darbo procesams automatizuoti ar sprendimų priėmimui palengvinti (8,7 proc.; ES 5,4 proc.) ir vaizdams atpažinti (5,6 proc.; ES 3,8 proc.). Rečiau jos naudojo DI rašytinei ar sakytinei kalbai generuoti (6,7 proc.; ES 8,8 proc.) ir šnekai atpažinti (4,3 proc.; ES 7,2 proc.).',
      ],
    },
    { type: 'h2', id: 'kam-imones-naudoja-di', text: 'Kam įmonės naudoja DI' },
    {
      type: 'p',
      content: [
        '2025 m. DI naudojusios Lietuvos įmonės jį dažniausiai taikė rinkodarai ar pardavimams, verslo administravimui ir apskaitai ar finansams. Palyginti su DI naudojančiomis įmonėmis visoje ES, jos dažniau naudojo DI finansams, IT saugai ir logistikai. Lentelėje pateikiama, kokia DI naudojusių įmonių dalis (proc.) 2025 m. jį naudojo kiekvienam tikslui.',
      ],
    },
    {
      type: 'table',
      caption: 'DI naudojusių įmonių dalis pagal DI naudojimo tikslą, 2025 m. (proc.)',
      head: ['Paskirtis', 'Lietuva', 'ES'],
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
    { type: 'h2', id: 'di-naudojimas-pagal-sektoriu', text: 'DI naudojimas pagal sektorių' },
    {
      type: 'p',
      content: [
        'Daugiausia DI naudoja informacijos ir ryšių įmonės tiek Lietuvoje, tiek visoje ES. Administracinės ir aptarnavimo veiklos, transporto ir saugojimo bei statybos sektoriuose Lietuvos rodikliai gerokai viršijo ES rodiklius, o nekilnojamojo turto operacijų ir apgyvendinimo bei maitinimo paslaugų sektoriuose buvo žemesni. Lentelėje pateikiama 2025 m. DI naudojusių įmonių, turinčių 10 ar daugiau darbuotojų, dalis procentais.',
      ],
    },
    {
      type: 'table',
      caption: 'DI naudojusių įmonių, turinčių 10 ar daugiau darbuotojų, dalis pagal sektorių, 2025 m. (proc.)',
      head: ['Sektorius', 'Lietuva', 'ES'],
      rows: [
        ['Informacija ir ryšiai', '60,2', '62,5'],
        ['Profesinė, mokslinė ir techninė veikla', '37,7', '40,4'],
        ['Administracinė ir aptarnavimo veikla', '29,8', '19,9'],
        ['Transportas ir saugojimas', '20,0', '11,2'],
        ['Apdirbamoji gamyba', '19,2', '17,3'],
        ['Didmeninė ir mažmeninė prekyba', '19,2', '18,6'],
        ['Nekilnojamojo turto operacijos', '19,0', '24,8'],
        ['Statyba', '16,8', '10,8'],
        ['Apgyvendinimo ir maitinimo paslaugos', '8,0', '12,0'],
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
        'Dažniausiai įmonės renkasi paruoštus įrankius. 2025 m. iš DI naudojusių Lietuvos įmonių 45,7 proc. naudojo komercinę, iš karto naudoti parengtą programinę įrangą ar sistemas, o 30,0 proc. naudojo DI, kurį sukūrė ar pritaikė išorės paslaugų teikėjai. Rečiau įmonės programinę įrangą pritaikė pačios: 27,5 proc. savo darbuotojų jėgomis modifikavo atvirojo kodo programinę įrangą, 24,5 proc. modifikavo komercinę programinę įrangą, o 20,4 proc. naudojo savo darbuotojų sukurtą DI. Viena įmonė gali naudoti kelis būdus.',
      ],
    },
    {
      type: 'p',
      content: [
        'Valstybės duomenų agentūra šiuos būdus pateikia ir kaip visų įmonių, turinčių 10 ar daugiau darbuotojų, dalį. 2026 m. DI, kurį pagal sutartį sukūrė ar pritaikė išorės paslaugų teikėjai, naudojo 16,4 proc. įmonių, o savo darbuotojų sukurtą DI naudojo 4,9 proc. įmonių. 2026 m. tyrime šis klausimas užduotas kitaip: nebeliko atskiro atsakymo varianto apie paruoštą komercinę programinę įrangą. Už 2026 m. Valstybės duomenų agentūra paskelbė tik šių dviejų būdų rodiklius. Jų negalima tiesiogiai lyginti su 2025 m. duomenimis (atitinkamai 6,4 ir 4,4 proc.).',
      ],
    },
    { type: 'h2', id: 'kas-stabdo-imones', text: 'Kas stabdo įmones' },
    {
      type: 'p',
      content: [
        'Įmonių, kurios svarstė galimybę naudoti DI, bet jo nenaudojo, tyrime taip pat klausiama, kas joms sutrukdė. Naujausi Lietuvos duomenys yra už 2024 m., todėl toliau pateikiami ir 2024 m. ES duomenys. Lietuvos įmonės, kaip ir įmonės visoje ES, dažniausiai nurodė kompetencijos trūkumą, tačiau teisinį neaiškumą, nesuderinamumą su turimomis sistemomis ir sąnaudas minėjo dažniau nei ES įmonės:',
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
        [{ strong: 'Reikiamų duomenų prieinamumo ar kokybės problemos:' }, ' 47,6 ir 44,4 proc.'],
      ],
    },
    {
      type: 'p',
      content: [
        'Nemažai DI nenaudojančių įmonių jau yra svarsčiusios galimybę jį naudoti: 2025 m. tokių buvo 20,6 proc. DI nenaudojusių Lietuvos įmonių, o visoje ES jų buvo 14,2 proc.',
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
          ' DI naudojančių mažų Lietuvos įmonių (10-49 darbuotojų) dalis išaugo nuo 6,5 proc. 2024 m. iki 30,8 proc. 2026 m., o 2025 m. ji šiek tiek viršijo mažų ES įmonių rodiklį. Pradžiai pakanka vieno proceso ir vieno už jį atsakingo žmogaus.',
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
          ' Dažniausiai įmonės DI įsigyja kaip paruoštą programinę įrangą. Individualus sprendimas prasmingas, kai darbas būdingas tik jūsų įmonei, priklauso nuo jūsų duomenų arba turi būti susietas su jūsų sistemomis, pavyzdžiui, kai ',
          { link: 'DI agentas', href: '/blog/ai-agents-for-business' },
          ' dirba jūsų CRM ar ERP sistemoje.',
        ],
        [
          { strong: 'Sekite sąnaudas.' },
          ' Lietuvos įmonės, kurios svarstė galimybę naudoti DI, bet jo nenaudojo, sąnaudas minėjo dažniau nei įmonės visoje ES. Užfiksuokite pradinius rodiklius, įgyvendinkite nedidelį bandomąjį projektą ir prieš plėsdami palyginkite rezultatus.',
        ],
      ],
    },
    { type: 'h2', id: 'saltinis-ir-metodika', text: 'Šaltinis ir metodika' },
    {
      type: 'p',
      content: [
        'Visi skaičiai yra oficialioji statistika iš ES įmonių informacinių ir ryšių technologijų (IRT) naudojimo ir elektroninės prekybos tyrimo, kurį kasmet pagal bendrą pavyzdinį klausimyną atlieka nacionalinės statistikos institucijos. Tyrimas apima apdirbamosios gamybos, energijos ir vandens tiekimo, statybos, prekybos, transporto, apgyvendinimo ir maitinimo, informacijos ir ryšių, nekilnojamojo turto, profesinės ir administracinės veiklos bei kompiuterių taisymo įmones, turinčias 10 ar daugiau darbuotojų ir savarankiškai dirbančių asmenų; kasybos ir finansų sektorių įmonės neįtraukiamos. Jis paprastai vyksta pirmąjį metų pusmetį; 2025 m. buvo apklausta 157 000 iš 1,53 mln. ES įmonių.',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Lentelės:' },
          ' Eurostato isoc_eb_ai (DI naudojimas pagal įmonės dydį, atnaujinta 2026 m. birželio 15 d.) ir isoc_eb_ain2 (DI naudojimas pagal ekonominės veiklos rūšį, atnaujinta 2026 m. gruodžio 10 d.) bei Valstybės duomenų agentūros rodikliai S4R178 ir S4R179 (atnaujinti 2026 m. spalio 14 d.). Duomenis per viešas duomenų sąsajas atsisiuntėme 2026 m. gruodžio 11 d.',
        ],
        [
          { strong: 'Straipsnis ir lentelė:' },
          ' kai Statistics Explained straipsnio ir lentelės isoc_eb_ai skaičiai skiriasi, remiamės lentele (atnaujinta 2026 m. birželio 15 d.). Pavyzdžiui, straipsnyje ES įmonių DI nenaudojimo priežastys pateikiamos kaip 2025 m. duomenys, o lentelėje tos pačios reikšmės nurodytos kaip 2024 m. duomenys.',
        ],
        [
          { strong: 'Vienetai:' },
          ' dauguma skaičių yra visų įmonių, turinčių 10 ar daugiau darbuotojų, dalis (Eurostato vienetas PC_ENT). DI naudojimo paskirtis ir DI įsigijimo būdai pateikiami kaip DI naudojančių įmonių dalis (PC_ENT_AI_TANY), DI nenaudojimo priežastys pateikiamos kaip DI svarsčiusių, bet jo nenaudojusių įmonių dalis (PC_ENT_AI_EC), o DI svarsčiusių įmonių dalis skaičiuojama nuo DI nenaudojančių įmonių (PC_ENT_AI_TX). Valstybės duomenų agentūros skaičiai yra visų įmonių, turinčių 10 ar daugiau darbuotojų, dalis.',
        ],
        [
          { strong: 'ES rodiklis:' },
          ' Eurostato skaičiuojamas 27 ES šalių rodiklis (EU27_2020), t. y. visų ES įmonių dalis, o ne šalių rodiklių vidurkis.',
        ],
        [
          { strong: 'Metai ir laiko eilutė:' },
          ' metai reiškia tyrimo metus. 2023 m. duomenis Valstybės duomenų agentūra žymi kaip nepalyginamus su ankstesniais (nutrūkusi laiko eilutė), todėl tendenciją pradedame nuo 2023 m. Nuo 2025 m. į DI technologijų sąrašą įtrauktas ir paveikslėlių, vaizdo ar garso generavimas, todėl 2025 ir 2026 m. duomenys apima viena technologija daugiau nei ankstesnių metų. Klausimas apie DI įsigijimo būdus 2026 m. suformuluotas kitaip: jo 2026 m. duomenų negalima tiesiogiai lyginti su ankstesnių metų duomenimis.',
        ],
        [
          { strong: 'Apvalinimas:' },
          ' skaičiai suapvalinti iki vieno skaitmens po kablelio. Šalių vietos ir pokytis nuo 2024 iki 2025 m. apskaičiuoti pagal neapvalintus Eurostato duomenis.',
        ],
        [
          { strong: 'Naujesni duomenys:' },
          ' 2026 m. gruodžio 11 d. Eurostatas dar nebuvo paskelbęs 2026 m. ES duomenų. Jo straipsnį apie DI naudojimą įmonėse planuojama atnaujinti 2026 m. gruodžio 15 d., todėl po šios datos pasitikrinkite, ar lentelėse nėra naujesnių duomenų.',
        ],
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
      'Eurostato duomenimis, 2025 m. DI naudojusių Lietuvos įmonių dalis per metus išaugo 12,5 procentinio punkto: tai trečias pagal dydį augimas ES.',
      'Eurostato duomenimis, daugiausia DI naudoja informacijos ir ryšių įmonės: 2025 m. jį naudojo 60,2 proc. tokių Lietuvos įmonių ir 62,5 proc. tokių įmonių visoje ES.',
      'Dažniausiai įmonės renkasi paruoštus DI įrankius: 2025 m. 45,7 proc. DI naudojusių Lietuvos įmonių naudojo komercinę, iš karto naudoti parengtą programinę įrangą (Eurostato duomenys).',
      'Eurostato 2025 m. duomenimis, galimybę naudoti DI kada nors svarstė 20,6 proc. jo nenaudojusių Lietuvos įmonių, o visoje ES tokių įmonių buvo 14,2 proc.',
      'Pirmajam DI projektui tinka dažnai pasikartojantis, daug darbo su tekstu reikalaujantis procesas, kurio rezultatą žmogus gali greitai patikrinti, pavyzdžiui, el. laiškų rūšiavimas.',
    ],
  },
  faq: {
    heading: 'DUK',
    items: [
      {
        question: 'Kiek Lietuvos įmonių naudoja DI?',
        answer: 'Valstybės duomenų agentūros duomenimis, 2026 m. bent vieną DI technologiją naudojo 34,7 proc. Lietuvos įmonių, turinčių 10 ar daugiau darbuotojų. 2025 ir 2024 m. ši dalis siekė atitinkamai 21,3 ir 8,8 proc.',
      },
      {
        question: 'Ar Lietuva pagal DI naudojimą lenkia ES, ar atsilieka?',
        answer: 'Šiek tiek lenkia. 2025 m., naujausiais metais, už kuriuos yra visų ES šalių duomenys, DI naudojo 21,3 proc. Lietuvos įmonių, turinčių 10 ar daugiau darbuotojų, o visoje ES tokių įmonių buvo 20,0 proc. Tarp 27 ES šalių Lietuva buvo dvylikta. Danija (42,0 proc.) ir Suomija (37,8 proc.) Lietuvą gerokai lenkė, Estija (23,4 proc.) buvo netoli, o Latvija (12,2 proc.) ir Lenkija (8,4 proc.) atsiliko.',
      },
      {
        question: 'Kurios Lietuvos įmonės DI naudoja dažniausiai?',
        answer: 'Didelės įmonės ir informacijos bei ryšių sektoriaus įmonės. 2026 m. DI naudojo 71,6 proc. Lietuvos įmonių, turinčių 250 ir daugiau darbuotojų, ir 30,8 proc. įmonių, turinčių nuo 10 iki 49 darbuotojų. 2025 m. DI naudojo 60,2 proc. Lietuvos informacijos ir ryšių sektoriaus įmonių, turinčių 10 ar daugiau darbuotojų.',
      },
      {
        question: 'Kam Lietuvos įmonės naudoja DI?',
        answer: 'Dažniausiai darbui su tekstu. 2026 m. dažniausiai naudota DI technologija buvo rašytinės kalbos analizė (27,6 proc. įmonių, turinčių 10 ar daugiau darbuotojų). 2025 m. DI naudojusios įmonės jį dažniausiai taikė rinkodarai ar pardavimams (36,8 proc.), verslo administravimo procesams ar valdymui (34,3 proc.) ir apskaitai, kontrolei ar finansų valdymui (30,8 proc.).',
      },
      {
        question: 'Nuo ko pradėti mažai įmonei?',
        answer: 'Nuo vieno dažnai pasikartojančio, daug darbo su tekstu reikalaujančio proceso, kurio rezultatą žmogus gali greitai patikrinti, pavyzdžiui, el. laiškų rūšiavimo ar duomenų išgavimo iš dokumentų. Užfiksuokite, kiek laiko tai užtrunka šiandien, įgyvendinkite nedidelį bandomąjį projektą ir palyginkite rezultatus. Dažniausiai įmonės DI įsigyja kaip paruoštą programinę įrangą, o individualus sprendimas prasmingas tada, kai procesas būdingas tik jūsų įmonei arba jam reikia jūsų duomenų ir sistemų.',
      },
    ],
  },
  sources: {
    heading: 'Šaltiniai',
    note: 'Visi skaičiai atsisiųsti iš oficialių lentelių 2026 m. gruodžio 11 d.',
    items: [
      {
        title: 'Artificial intelligence by size class of enterprise (isoc_eb_ai), Eurostatas, atnaujinta 2026 m. birželio 15 d.',
        url: 'https://ec.europa.eu/eurostat/databrowser/view/isoc_eb_ai/default/table',
      },
      {
        title: 'Artificial intelligence by NACE Rev. 2 activity (isoc_eb_ain2), Eurostatas, atnaujinta 2026 m. gruodžio 10 d.',
        url: 'https://ec.europa.eu/eurostat/databrowser/view/isoc_eb_ain2/default/table',
      },
      {
        title: 'Use of artificial intelligence in enterprises, Eurostat Statistics Explained, duomenys išgauti 2025 m. gruodį',
        url: 'https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Use_of_artificial_intelligence_in_enterprises',
      },
      {
        title: 'ICT usage in enterprises (isoc_e), referencinė metainformacija, Eurostatas, atnaujinta 2025 m. gruodžio 11 d.',
        url: 'https://ec.europa.eu/eurostat/cache/metadata/en/isoc_e_esms.htm',
      },
      {
        title: 'Įmonės, naudojančios dirbtinio intelekto technologijas ir naudojimo tikslai (S4R178), Oficialiosios statistikos portalas, Valstybės duomenų agentūra, atnaujinta 2026 m. spalio 14 d.',
        url: 'https://osp.stat.gov.lt/statistiniu-rodikliu-analize?indicator=S4R178',
      },
      {
        title: 'Dirbtinio intelekto programinės įrangos ar sistemos įsigijimo būdas (S4R179), Oficialiosios statistikos portalas, Valstybės duomenų agentūra, atnaujinta 2026 m. spalio 14 d.',
        url: 'https://osp.stat.gov.lt/statistiniu-rodikliu-analize?indicator=S4R179',
      },
      {
        title: 'Komisijos įgyvendinimo reglamentas (ES) 2025/1310 (tema „IRT naudojimas ir e. prekyba“, 2026 ataskaitiniai metai), EUR-Lex',
        url: 'https://eur-lex.europa.eu/eli/reg_impl/2025/1310/oj/lit',
      },
    ],
  },
};

export default content;
