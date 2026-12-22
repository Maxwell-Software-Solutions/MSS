import type { AiPostContent } from '../../types';

/**
 * Lithuanian text of /blog/ai-agents-for-business?lang=lt, converted word for word on 10 Dec 2026 from the
 * fact-checked, native-reviewed Markdown marketing/seo-2026-12/content/posts/ai-agents-for-business/lt.md.
 * One change: the link to /services points at /services/ai-agents, the matching service page.
 * Not in the Markdown: `keyPoints` (added 11 Dec 2026): main answers from this text that "In short" does not give.
 * On 18 Dec 2026 (Markdown updated first, then this file): the approval steps of 13 agent platforms became their own
 * H2 (the id of the former H3 stays), each checked in its vendor's documentation that day, with setup advice.
 */
const content: AiPostContent = {
  lang: 'lt',
  title: 'Individualūs DI agentai verslui: ką jie gali ir kaip pradėti',
  intro: [
    [
      'Dirbtinio intelekto (DI) agentas yra programinė įranga, kuri, pasitelkdama kalbos modelį, siekia tikslo: pati nusprendžia, ką daryti toliau, naudojasi įrankiais, jungiančiais ją su jūsų CRM, ERP, el. pašto ar dokumentų sistemomis, ir tikrina rezultatą, kol užduotis bus atlikta arba prireiks žmogaus. Tuo DI agentai verslui skiriasi nuo pokalbių robotų, kurie atsako į klausimus, ir nuo įprasto automatizavimo, kuris kaskart kartoja tuos pačius žingsnius. Saugiausia pradėti nuo vieno individualaus DI agento, kuris atlieka siaurą užduotį ir turi minimalias teises, o viską, ką sunku atšaukti, tvirtina žmogus. Toliau parodome ir 13 DI agentų platformų, kuriose galima nustatyti, kad agentas sustotų ir lauktų žmogaus patvirtinimo, prieš keisdamas duomenis jūsų verslo sistemose.',
    ],
  ],
  summary: {
    label: 'Trumpai',
    items: [
      [
        'Pokalbių robotas atsako į klausimus, įprastas automatizavimas vykdo iš anksto nustatytą scenarijų, o agentas pats renkasi žingsnius ir veikia naudodamasis įrankiais.',
      ],
      [
        'Agentą rinkitės, kai žingsniai kiekvienu atveju skiriasi, o įvestis nestruktūrizuota. Kitais atvejais įprastas automatizavimas paprastai yra pigesnis ir lengviau audituojamas.',
      ],
      [
        'Agentui suteikite tik tuos įrankius ir teises, kurių jam reikia, o veiksmus, kuriuos sunku atšaukti, tegul tvirtina žmogus.',
      ],
      [
        'Microsoft Copilot Studio, Salesforce Agentforce, n8n, Zapier, OpenAI Agents SDK ir kitos platformos gali sustabdyti agentą, kol žmogus patvirtins veiksmą.',
      ],
      [
        'Lyginamieji testai vis dar rodo, kad atlikdami kelių žingsnių darbus agentai dažnai klysta, todėl išbandykite juos su tikrais atvejais ir kiekvieną jų veiksmą įrašykite į žurnalą.',
      ],
      [
        'ES neturi atskiro teisės akto agentams: jiems, kaip ir kitoms DI sistemoms, taikomas ES Dirbtinio intelekto aktas (DI aktas), o jei jie tvarko asmens duomenis, ir Bendrasis duomenų apsaugos reglamentas (BDAR).',
      ],
    ],
  },
  body: [
    { type: 'h2', id: 'kas-yra-di-agentas', text: 'Kas yra DI agentas?' },
    {
      type: 'p',
      content: [
        'OpenAI praktiniame agentų kūrimo vadove agentai apibrėžiami vienu sakiniu: tai sistemos, kurios savarankiškai atlieka užduotis jūsų vardu. Vadove išskiriamos trys agento dalys: modelis samprotauja ir priima sprendimus, įrankiai leidžia jam veikti kitose sistemose, o instrukcijos su apsaugos priemonėmis nustato, kaip agentas elgiasi. OpenAI nelaiko paprastų pokalbių robotų agentais, nes juose modelis nevaldo, kaip atliekamas darbas.',
      ],
    },
    {
      type: 'p',
      content: [
        'Anthropic išskiria dviejų tipų sistemas. Darbo eigoje (angl. workflow) modeliai ir įrankiai veikia pagal seką, kurią programuotojas iš anksto numatė kode, o agente modelis pats valdo savo žingsnius ir įrankių naudojimą. Bendrovė siūlo agentus rinktis atviro pobūdžio problemoms, kurių žingsnių skaičių sunku arba neįmanoma numatyti, o darbo eigas aiškiai apibrėžtoms užduotims, kurioms reikia nuspėjamumo.',
      ],
    },
    {
      type: 'p',
      content: [
        'ES terminų bazėje IATE DI agentas apibrėžiamas panašiai: tai programinė įranga su iš anksto nustatytomis taisyklėmis ir užduotimis, kuri suvokia savo virtualią aplinką, su ja sąveikauja ir veikia savarankiškai, kai tiesioginė žmogaus kontrolė minimali. Toje pačioje bazėje terminu „agentinis DI“ vadinama platesnė sritis ir ištisos agentinio DI sistemos, kuriose agentas yra tik viena iš sudedamųjų dalių. IATE pateikia ir lietuviškus terminus „DI agentas“ ir „agentinis DI“, todėl juos vartojame ir šiame straipsnyje.',
      ],
    },
    {
      type: 'table',
      head: ['Kriterijus', 'Pokalbių robotas', 'Įprastas automatizavimas', 'DI agentas'],
      rows: [
        ['Pagrindinė užduotis', 'Atsako į klausimus', 'Vykdo iš anksto nustatytus žingsnius', 'Siekia tikslo'],
        [
          'Kas parenka žingsnius',
          'Naudotojas, žinutė po žinutės',
          'Programuotojas, iš anksto',
          'Modelis, kiekvienu atveju atskirai',
        ],
        ['Ar veikia jūsų sistemose', 'Retai', 'Taip, kaskart vienodai', 'Taip, per jūsų leidžiamus įrankius'],
        [
          'Tipinė klaida',
          'Klaidingas atsakymas',
          'Sustoja, kai pasikeičia įvestis',
          'Klaidingas veiksmas, kuris paveikia tolesnius žingsnius',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Ribos nėra griežtos: pokalbių robotas, galintis grąžinti klientui pinigus, jau veikia kaip agentas, o geros sistemos dažnai derina iš anksto nustatytus žingsnius su modelio sprendimais, kurie naudojami tik ten, kur jų iš tiesų reikia.',
      ],
    },
    {
      type: 'h2',
      id: 'ka-di-agentai-verslui-gali-atlikti-jusu-sistemose',
      text: 'Ką DI agentai verslui gali atlikti jūsų sistemose',
    },
    {
      type: 'p',
      content: [
        'Agentas veikia naudodamasis įrankiais. Įrankis yra apibrėžtas veiksmas, pavyzdžiui, užsakymų paieška, PDF failo skaitymas ar el. laiško juodraščio kūrimas. OpenAI vadove skiriami du įrankių tipai. Duomenų įrankiai gauna kontekstą (užklausa CRM sistemai, PDF dokumentų skaitymas, paieška internete), o veiksmų įrankiai ką nors pakeičia (el. laiškų siuntimas, CRM įrašo atnaujinimas, kreipinio perdavimas žmogui). Kiekvienas įrankis jungiasi prie vienos iš jūsų sistemų per programavimo sąsają (API) arba per ',
        { link: 'Model Context Protocol (MCP)', href: '/ai-glossary#mcp' },
        '. MCP yra atviras standartas, skirtas DI programoms sujungti su sistemomis, kuriose laikomi jūsų duomenys. Tipinės užduotys:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'El. paštas:' },
          ' surūšiuoti klientų ar tiekėjų laiškus, rasti susijusį užsakymą ir parengti atsakymo juodraštį, kurį išsiųs žmogus.',
        ],
        [
          { strong: 'CRM:' },
          ' po skambučio atnaujinti kontakto įrašą, užregistruoti veiklą ir pasiūlyti kitą žingsnį.',
        ],
        [
          { strong: 'ERP ir užsakymai:' },
          ' patikrinti likučius, pristatymo datas ar užsakymo būseną arba parengti užsakymo juodraštį, kurį patvirtins žmogus.',
        ],
        [
          { strong: 'Dokumentai:' },
          ' išgauti duomenis iš sąskaitų faktūrų, sutarčių ar važtaraščių, palyginti juos su pirkimo užsakymu ir pažymėti neatitikimus.',
        ],
        [
          { strong: 'Vidinės užklausos:' },
          ' atsakyti į darbuotojų klausimus pagal įmonės vidaus taisykles arba užregistruoti kreipinį su reikiama informacija.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Kiekvienai užduočiai reikia tinkamo konteksto: aiškių instrukcijų, gero rezultato pavyzdžių ir naujausių duomenų. Kaip jį parengti ir kaip MCP sujungia DI su įmonės sistemomis, aiškiname straipsnyje apie ',
        { link: 'tinkamą kontekstą dirbtiniam intelektui', href: '/blog/ai-context-engineering' },
        '.',
      ],
    },
    { type: 'h2', id: 'kada-verta-rinktis-agenta', text: 'Kada verta rinktis agentą' },
    {
      type: 'p',
      content: [
        'OpenAI vadove siūloma pirmiausia imtis tų procesų, kurių nepavyko automatizuoti įprastais būdais, ypač šių trijų rūšių:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Sudėtingi sprendimai:' },
          ' reikia įvertinti situaciją, taikyti išimtis ar rinktis atsižvelgiant į kontekstą, pavyzdžiui, sprendžiant, ar grąžinti klientui pinigus.',
        ],
        [
          { strong: 'Sunkiai prižiūrimos taisyklės:' },
          ' taisyklių rinkiniai tokie dideli ir painūs, kad juos atnaujinti brangu arba lengva suklysti, pavyzdžiui, vertinant tiekėjų saugumą.',
        ],
        [
          { strong: 'Nestruktūrizuoti duomenys:' },
          ' reikia suprasti natūralią kalbą, išgauti prasmę iš dokumentų ar bendrauti su naudotojais, pavyzdžiui, nagrinėjant draudimo išmokos prašymą.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Jei užduotis aiškiai nepatenka į nė vieną iš šių grupių, vadove rašoma, kad gali pakakti deterministinio sprendimo. Anthropic primena ir kainą: agentinės sistemos dažnai mainais į geresnius rezultatus veikia lėčiau ir kainuoja daugiau, o dėl jų savarankiškumo klaidos gali kauptis. Geriausias sprendimas yra paprasčiausias veikiantis, o sudėtingumą verta didinti tik tada, kai to iš tiesų reikia.',
      ],
    },
    { type: 'p', content: ['Praktiškai geras pirmasis agentas atitinka tris sąlygas:'] },
    {
      type: 'ul',
      items: [
        [
          'Įvestis nestruktūrizuota (el. laiškai, PDF failai, laisvas tekstas), o žingsniai priklauso nuo jos, tačiau galimų veiksmų nedaug.',
        ],
        ['Galite patikrinti, ar rezultatas teisingas, geriausia pagal ankstesnius atvejus.'],
        ['Klaidas galima pastebėti, kol jos dar nepadarė žalos, arba jas pigu ištaisyti.'],
      ],
    },
    {
      type: 'p',
      content: [
        'Jei žingsniai niekada nesikeičia, įprastas automatizavimas yra pigesnis, greitesnis ir lengviau audituojamas (žr. mūsų straipsnį apie ',
        { link: 'verslo procesų automatizavimą su DI', href: '/blog/ai-business-process-automation' },
        ' ir mūsų ',
        { link: 'verslo procesų automatizavimo paslaugą', href: '/services/process-automation' },
        ').',
      ],
    },
    {
      type: 'p',
      content: [
        'Tiekėjus rinkitės atidžiai. 2025 m. birželį tyrimų ir konsultacijų bendrovė Gartner prognozavo, kad dėl augančių išlaidų, neaiškios naudos verslui arba nepakankamos rizikos kontrolės iki 2027 m. pabaigos bus nutraukta daugiau nei 40 proc. agentinio DI projektų. Gartner taip pat įspėjo apie reiškinį, kurį pavadino „agent washing“: esami produktai, pavyzdžiui, DI asistentai, robotizuoto procesų automatizavimo (RPA) įrankiai ir pokalbių robotai, pervadinami agentais, nors esminių agento galimybių neturi. Bendrovės vertinimu, iš tūkstančių agentinio DI tiekėjų tikri yra tik maždaug 130. Paprašykite bet kurio tiekėjo, taip pat ir mūsų, parodyti, kaip agentas tvarko jūsų pačių atvejus.',
      ],
    },
    {
      type: 'h2',
      id: 'zmogaus-dalyvavimas-procese-ka-agentas-gali-daryti-savarankiskai',
      text: 'Žmogaus dalyvavimas procese: kuriems agento veiksmams reikia patvirtinimo',
    },
    {
      type: 'p',
      content: [
        'Žmogaus dalyvavimas procese (angl. human in the loop) reiškia, kad žmogus patvirtina tam tikrus agento veiksmus dar prieš juos įvykdant. OpenAI vadove nurodytos dvi situacijos, kai agentas turi perduoti valdymą žmogui: kai viršijamos nesėkmių ribos, pavyzdžiui, per daug kartų bandoma iš naujo, ir kai agentas ruošiasi atlikti didelės rizikos veiksmą. Vadove taip pat rašoma, kad jautriems, negrįžtamiems ar daug lemiantiems veiksmams, pavyzdžiui, užsakymų atšaukimui, didelių sumų grąžinimo tvirtinimui ar mokėjimams, turėtų būti taikoma žmogaus atliekama priežiūra, kol pasitikėjimas agentu išaugs. Panašiai ir dabartinėje MCP specifikacijoje (2026 m. gruodžio duomenimis, tai versija 2026-07-28) nurodyta, kad žmogus visada turėtų galėti atmesti agento įrankių iškvietimus.',
      ],
    },
    {
      type: 'p',
      content: [
        'Kad būtų aišku, kuriems veiksmams reikia patvirtinimo, OpenAI siūlo kiekvieną įrankį priskirti mažos, vidutinės arba didelės rizikos grupei. Vertinama, ar įrankis tik skaito duomenis, ar gali juos ir keisti, ar jo veiksmus galima atšaukti, kokių teisių jam reikia ir kokį finansinį poveikį jis gali turėti. Microsoft DI raudonoji komanda, kuri tikrina sistemų saugumą imituodama atakas, rekomenduoja taikyti tuo griežtesnius patvirtinimo reikalavimus, kuo sunkiau veiksmą atšaukti ir kuo plačiau gali išplisti žala. Praktiškai tai atrodo taip:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Skaitymas ir juodraščiai' },
          ' (paieška, apibendrinimas, klasifikavimas, juodraščių rengimas): agentas dirba savarankiškai.',
        ],
        [
          { strong: 'Atšaukiami vidiniai pakeitimai' },
          ' (CRM lauko atnaujinimas, užsakymo juodraščio sukūrimas): leidžiami, bet registruojami ir atrankiniu būdu tikrinami.',
        ],
        [
          { strong: 'Negrįžtami arba išoriniai veiksmai' },
          ' (žinutė klientui, pinigų grąžinimas, mokėjimas, trynimas, teisių keitimas): kiekvieną jų tvirtina žmogus.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Dar vieną paprastą patikrinimą siūlo bendrovės Meta agentų „dviejų taisyklė“ (angl. Agents Rule of Two). Kol ',
        { link: 'įvesties manipuliacijos (angl. prompt injection)', href: '/ai-glossary#prompt-injection' },
        ' nepavyksta patikimai aptikti, vienoje sesijoje agentas turėtų derinti ne daugiau kaip du iš šių trijų dalykų: apdoroti nepatikimą įvestį, pasiekti jautrias sistemas ar privačius duomenis ir atlikti pakeitimus ar bendrauti su išore. Jei agentui reikia visų trijų, jis neturėtų veikti savarankiškai: jam būtina priežiūra, pavyzdžiui, žmogaus patvirtinimas. El. pašto agentas, kuris skaito gaunamus laiškus, ieško informacijos jūsų CRM sistemoje ir atsako siuntėjams, daro visus tris dalykus, todėl jo atsakymus pirmiausia turėtų peržiūrėti žmogus.',
      ],
    },
    {
      type: 'p',
      content: [
        'Patį patvirtinimo žingsnį taip pat reikia gerai apgalvoti. 2026 m. birželį ta pati Microsoft komanda, dvylika mėnesių testavusi jau veikiančias agentines sistemas, paskelbė, kad nuosekliausiai išnaudojama silpnoji vieta buvo žmogaus patvirtinimo apėjimas, pavyzdžiui, pasitelkiant patvirtinimų nuovargį (kai prašymų tiek daug, kad žmonės juos tvirtina neskaitę) ar palaipsnį eskalavimą. Komanda rekomenduoja sudėtinius veiksmus išskaidyti į atskirus žingsnius dar prieš pateikiant juos tvirtinti. Patvirtinimo prašymą ji siūlo formuoti pagal tikrus agento įrankių iškvietimus, o ne pagal tai, kaip juos aprašo pats agentas. Prašymų patvirtinti turėtų būti nedaug, o kiekvienas jų turi būti konkretus, kad žmonės juos iš tiesų skaitytų.',
      ],
    },
    {
      type: 'h2',
      id: 'platformos-su-patvirtinimo-zingsniu',
      text: 'Kuriose DI agentų platformose yra patvirtinimo žingsnis prieš keičiant duomenis verslo sistemose?',
    },
    {
      type: 'p',
      content: [
        'Daugelyje, pavyzdžiui, Microsoft Copilot Studio, Salesforce Agentforce, ServiceNow, UiPath, Zapier ir OpenAI Agents SDK. 2026 m. gruodžio 18 d. patikrinome toliau išvardytų 13 platformų dokumentaciją. Kiekvienos jų dokumentacijoje aprašytas integruotas būdas sustabdyti agentą ar jo darbo eigą prieš veiksmą ir palaukti žmogaus sprendimo, todėl tokį sustabdymą galima numatyti prieš kiekvieną veiksmą, kuris keičia duomenis CRM, ERP, apskaitos ar užklausų valdymo sistemoje. Verslo platformose jis paprastai įjungiamas kiekvienam veiksmui ar įrankiui atskirai. Programavimo karkasuose įrankis pažymimas kode, o patvirtinimo sąsają tenka susikurti patiems. Abu sąrašai pateikti abėcėlės tvarka. Tai nėra išsami rinkos apžvalga ir ne rekomendacija.',
      ],
    },
    { type: 'h3', id: 'patvirtinimas-verslo-platformose', text: 'Verslo automatizavimo ir įmonių platformos' },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Microsoft Copilot Studio:' },
          ' darbo eiga gali sustoti ties ',
          {
            link: 'žmogaus peržiūros žingsniu',
            href: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/workflows-human-in-the-loop',
          },
          ': prašymas išsiunčiamas per Microsoft Teams ar Outlook, o darbo eiga tęsiama, kai žmogus atsako. Darbo eigoje veikiantis agentas taip pat gali pats paprašyti pagalbos, kai negali užtikrintai tęsti.',
        ],
        [
          { strong: 'n8n:' },
          ' prie DI agento mazgo (angl. AI Agent node) prijungtam įrankiui galima nustatyti ',
          {
            link: 'žmogaus peržiūrą',
            href: 'https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools',
          },
          ' per Slack, Microsoft Teams, Gmail, n8n pokalbių langą ar kitą kanalą. Patvirtintas iškvietimas vykdomas su DI pasiūlytais duomenimis, o atmestas atšaukiamas.',
        ],
        [
          { strong: 'Salesforce Agentforce:' },
          ' agento veiksmui galima įjungti ',
          {
            link: 'naudotojo patvirtinimą',
            href: 'https://developer.salesforce.com/workshops/agentforce-workshop/employee-agents/3-flow-actions',
          },
          ' (nustatymas „Require user confirmation“): agentas pakartoja, kurį įrašą ir kaip ketina pakeisti, ir veiksmą atlieka tik gavęs patvirtinimą. Salesforce tai vadina svarbia apsaugos priemone kiekvienam duomenis keičiančiam veiksmui.',
        ],
        [
          { strong: 'ServiceNow:' },
          ' Workflow Studio DI agento veiksmas gali būti vykdomas ',
          {
            link: 'prižiūrimu režimu',
            href: 'https://www.servicenow.com/docs/r/build-workflows/workflow-studio/use-an-ai-agent-action.html',
          },
          ' (angl. supervised mode): Now Assist paprašo nurodyto atsakingo naudotojo peržiūrėti ir patvirtinti agento darbą, ir tik tada darbo eiga tęsiama.',
        ],
        [
          { strong: 'UiPath:' },
          ' ',
          {
            link: 'agento įrankio apsaugos taisyklė',
            href: 'https://docs.uipath.com/agents/automation-cloud/latest/user-guide/tool-guardrails',
          },
          ' (angl. guardrail) gali perduoti iškvietimą žmogui prieš įrankio vykdymą arba po jo. Toks ',
          {
            link: 'perdavimas žmogui',
            href: 'https://docs.uipath.com/agents/automation-cloud/latest/user-guide/agent-escalations',
          },
          ' vyksta per Action Center veiksmų programėlę, o agentas tęsia darbą su žmogaus pateiktais duomenimis arba jį baigia.',
        ],
        [
          { strong: 'Workato:' },
          ' DI agento veiksmui (Workato agentus vadina „genies“, o jų veiksmus „skills“) galima įjungti ',
          { link: 'naudotojo patvirtinimą', href: 'https://docs.workato.com/en/agentic/skills/user-confirmation.html' },
          ': agentas parodo, kokį veiksmą ketina atlikti ir kokias parametrų reikšmes parengė, ir laukia aiškiai išreikšto patvirtinimo.',
        ],
        [
          { strong: 'Zapier:' },
          ' AI by Zapier žingsnyje (šis sprendimas pakeičia Zapier Agents) kiekvienam įrankiui yra nustatymas ',
          {
            link: '„Require approval before running“',
            href: 'https://help.zapier.com/hc/en-us/articles/45863491098893-Add-tools-to-your-AI-by-Zapier-step',
          },
          '. Įjungus jį vykdymas sustoja, el. paštu gaunate nuorodą žingsniui peržiūrėti, o atmetus vykdymas nutraukiamas.',
        ],
      ],
    },
    { type: 'h3', id: 'patvirtinimas-programavimo-karkasuose', text: 'Programavimo karkasai ir debesijos paslaugos' },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Amazon Bedrock AgentCore:' },
          ' įrankį apibrėžus kaip ',
          {
            link: 'įterptinę funkciją',
            href: 'https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-tools.html',
          },
          ' (angl. inline function), valdoma agento aplinka (angl. managed harness) sustabdo vykdymą ir perduoda iškvietimą jūsų kodui. AWS tai nurodo kaip žmogaus patvirtinimo šabloną. Senesnė paslauga Bedrock Agents, dabar vadinama Agents Classic, taip pat gali ',
          {
            link: 'paprašyti naudotojo patvirtinti veiksmą',
            href: 'https://docs.aws.amazon.com/bedrock/latest/userguide/agents-userconfirmation.html',
          },
          ', tačiau nuo 2026 m. liepos 30 d. ji ',
          {
            link: 'naujiems klientams nebeprieinama',
            href: 'https://docs.aws.amazon.com/bedrock/latest/userguide/agents-classic-maintenance-mode.html',
          },
          '.',
        ],
        [
          { strong: 'Claude Agent SDK:' },
          ' ',
          {
            link: 'atgalinio iškvietimo funkcija canUseTool',
            href: 'https://code.claude.com/docs/en/agent-sdk/user-input',
          },
          ' gauna įrankio pavadinimą ir duomenis, kai iškvietimas pagal leidimų nustatymus dar nėra nei leistas, nei uždraustas, o agentas laukia, kol jūsų kodas iškvietimą leis (prireikus pakeitęs duomenis) arba atmes.',
        ],
        [
          { strong: 'Google Agent Development Kit (ADK):' },
          ' įrankiui galima nustatyti ',
          { link: 'privalomą patvirtinimą', href: 'https://adk.dev/tools-custom/confirmation/' },
          ' visada arba priklausomai nuo jo duomenų, ir įrankio vykdymas sustoja, kol žmogus jį patvirtins arba atmes. Funkcija veikia nuo ADK Python 1.14.0 versijos; TypeScript, Go ir Kotlin versijose ji dar eksperimentinė, o sesijų paslaugos DatabaseSessionService ir VertexAiSessionService jos nepalaiko.',
        ],
        [
          { strong: 'LangChain:' },
          ' ',
          {
            link: 'žmogaus dalyvavimo komponentas',
            href: 'https://docs.langchain.com/oss/python/langchain/human-in-the-loop',
          },
          ' (angl. human-in-the-loop middleware) sustabdo nurodytų įrankių iškvietimus, kad žmogus galėtų juos patvirtinti, pataisyti arba atmesti. Kad agentas galėtų tęsti, reikia būsenos išsaugojimo mechanizmo (angl. checkpointer).',
        ],
        [
          { strong: 'Microsoft Agent Framework:' },
          ' ',
          {
            link: 'patvirtinimo reikalaujanti funkcija',
            href: 'https://learn.microsoft.com/en-us/agent-framework/agents/tools/tool-approval',
          },
          ' iš karto nevykdoma: agentas grąžina patvirtinimo prašymą su funkcijos pavadinimu ir argumentais, o funkcija vykdoma tik tada, kai iškvietimą patvirtinate.',
        ],
        [
          { strong: 'OpenAI Agents SDK:' },
          ' įrankį galima ',
          {
            link: 'pažymėti kaip reikalaujantį patvirtinimo',
            href: 'https://openai.github.io/openai-agents-python/human_in_the_loop/',
          },
          ' visada arba kiekvienu atveju atskirai. Vykdymas sustoja, kol žmogus iškvietimą patvirtins arba atmes, o sustabdytą vykdymą galima išsaugoti ir vėliau tęsti.',
        ],
      ],
    },
    {
      type: 'h3',
      id: 'kaip-nustatyti-patvirtinima-pries-agentui-keiciant-duomenis',
      text: 'Kaip nustatyti patvirtinimą prieš agentui keičiant verslo sistemų duomenis',
    },
    {
      type: 'p',
      content: [
        'Vien įjungti patvirtinimą nepakanka. Kad ir kokią platformą naudotumėte, nuo šių sprendimų priklauso, ar patvirtinimas jus iš tiesų apsaugos:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Patvirtinimą nustatykite duomenis keičiantiems įrankiams.' },
          ' Sustabdymą numatykite tiems įrankiams, kurie ką nors keičia, pavyzdžiui, atnaujina CRM įrašą, sukuria užsakymą ERP sistemoje ar siunčia mokėjimą, o ne visam agento darbui, kad paieška ir juodraščių rengimas vyktų greitai.',
        ],
        [
          { strong: 'Tegul sustabdymą užtikrina platforma.' },
          ' Platformoje ar kode nustatytas sustabdymas veikia net tada, kai kas nors bando agentu manipuliuoti, o instrukcijoje parašytas sakinys „prieš atnaujindamas paklausk“ tokios apsaugos nesuteikia.',
        ],
        [
          { strong: 'Rodykite tikrą pakeitimą.' },
          ' Tvirtinantis žmogus turi matyti, kuris įrašas ir kurie laukai keičiami, kokios senos ir naujos reikšmės, o šie duomenys turi būti paimti iš paties įrankio iškvietimo. Kaip pažymima ir Salesforce mokymo medžiagoje, patvirtinimas neleidžia agentui veikti be leidimo, bet neapsaugo nuo klaidingų jo veiksmų.',
        ],
        [
          { strong: 'Paskirkite tvirtinantįjį ir numatykite, kas vyksta be atsakymo.' },
          ' Nuspręskite, kas tvirtina kiekvienos rūšies veiksmus ir kas nutinka, jei niekas neatsako. Saugiausia, kad tokiu atveju veiksmas nebūtų atliktas.',
        ],
        [
          { strong: 'Suteikite tik būtinas teises.' },
          ' Agento paskyrai suteikite tik tas teises, kurių reikia jo įrankiams, kad jis negalėtų pasiekti jūsų įrašų kitu keliu.',
        ],
        [
          { strong: 'Registruokite kiekvieną sprendimą.' },
          ' Užfiksuokite kiekvieną prašymą ir tai, kas į jį atsakė ir kaip. Atmesti prašymai parodo, kur agentas klaidingai supranta užduotį.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Būtent taip patvirtinimą nustatome ir savo kuriamiems agentams: plačiau puslapyje apie ',
        { link: 'DI agentų kūrimą verslui', href: '/services/ai-agents' },
        '.',
      ],
    },
    {
      type: 'h2',
      id: 'kur-agentai-klysta-ir-kokios-ju-dabartines-ribos',
      text: 'Kur agentai klysta ir kokios jų dabartinės ribos',
    },
    {
      type: 'p',
      content: ['2026 m. gruodžio duomenimis, tyrimų rezultatai vis dar rodo, kad agentus reikia prižiūrėti:'],
    },
    {
      type: 'ul',
      items: [
        [
          'Salesforce sukurtame lyginamajame teste CRMArena-Pro, kurį sudaro pardavimų, klientų aptarnavimo ir komercinių pasiūlymų rengimo užduotys, pažangiausi agentai užduotis, pateiktas viena žinute, sėkmingai atliko maždaug 58 proc. atvejų, o kelių žinučių pokalbiuose maždaug 35 proc. Be to, jie patys savaime beveik neatsižvelgė į konfidencialumą (išankstinė publikacija, 2025 m. gegužė, to meto modeliai).',
        ],
        [
          'Lyginamajame teste TheAgentCompany, kuris imituoja nedidelę programinės įrangos įmonę, geriausias išbandytas agentas visiškai savarankiškai atliko 30 proc. užduočių (2025 m. modeliai, naujesni gali pasiekti daugiau).',
        ],
        [
          '2026 m. lapkritį tyrimų organizacija METR paskelbė, kad jos programinės įrangos kūrimo ir DI tyrimų testuose maždaug kas 3,6 mėnesio padvigubėja trukmė užduočių, kurias pažangiausi DI agentai atlieka 50 proc. patikimumu (trukmė matuojama kvalifikuoto žmogaus darbo laiku). Vis dėlto ten, kur nėra aiškaus grįžtamojo ryšio, agentai, regis, priima prastesnius sprendimus nei žmonės ekspertai.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Agentai sparčiai tobulėja, tačiau atlikdami kelių žingsnių verslo užduotis vis dar klysta pakankamai dažnai, kad jų darbą turėtų tikrinti žmogus.',
      ],
    },
    {
      type: 'p',
      content: [
        '2025 m. gruodį OWASP paskelbė sąrašą „Top 10 for Agentic Applications“, kuriame aprašytos pagrindinės agentų rizikos: nuo agento tikslo užgrobimo ir piktnaudžiavimo įrankiais iki atminties užnuodijimo ir grandininių gedimų. Verslo agentą projektuokite taip, kad jis būtų apsaugotas nuo šių rizikų:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Užgrobtas tikslas:' },
          ' agentas vykdo nurodymus, paslėptus el. laiške ar faile (įvesties manipuliacija). Apsaugos priemones aptariame straipsnyje apie ',
          { link: 'DI saugumo rizikas', href: '/blog/ai-security-risks' },
          '.',
        ],
        [
          { strong: 'Per daug galios:' },
          ' OWASP gairėse dėl perteklinių veikimo galių (angl. excessive agency) patariama agentui suteikti tik tuos įrankius ir teises, kurių jam reikia. Agentas turėtų veikti to naudotojo, kuriam padeda, vardu ir tik su būtiniausiomis teisėmis, o ne naudotis viena galinga bendra paskyra.',
        ],
        [
          { strong: 'Įtikinamai atrodančios klaidos:' },
          ' prieš išsaugodami rezultatus, patikrinkite juos pagal taisykles ir šaltinio duomenis.',
        ],
        [
          { strong: 'Besikaupiančios klaidos:' },
          ' vienas klaidingas žingsnis tampa kito pagrindu. Anthropic pažymi, kad kontrolei išlaikyti agentuose paprastai numatomos sustojimo sąlygos, pavyzdžiui, didžiausias iteracijų skaičius. Nustatykite ir išlaidų ribą kiekvienai užduočiai.',
        ],
        [
          { strong: 'Duomenys patenka ne tiems žmonėms:' },
          ' leiskite agentui gauti tik tai, ką gali matyti žmogus, kuriam jis padeda. Šią taisyklę įgyvendinkite savo sistemose, o ne palikite modelio nuožiūrai. Taip pataria ir OWASP.',
        ],
      ],
    },
    { type: 'h2', id: 'es-taisykles-taikomos-di-agentams', text: 'ES taisyklės, taikomos DI agentams' },
    {
      type: 'p',
      content: [
        '2026 m. gruodžio duomenimis, ES neturi atskiro teisės akto, skirto DI agentams. Taikomos bendrosios taisyklės:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'DI aktas.' },
          ' Jame DI agentai neapibrėžti. Agentas atitinka DI akto „DI sistemos“ apibrėžtį: tai mašina grindžiama sistema, suprojektuota veikti įvairiais autonomijos lygiais ir generuojanti išvedinius (pavyzdžiui, turinį, rekomendacijas ar sprendimus), kurie gali turėti įtakos fizinei ar virtualiai aplinkai. Įmonė, kuri naudoja DI sistemą pagal savo įgaliojimus, laikoma jos „diegėju“.',
        ],
        [
          { strong: 'Pareiga informuoti, kad tai DI.' },
          ' Nuo 2026 m. rugpjūčio 2 d. žmonės turi būti informuojami, kad tiesiogiai bendrauja su DI sistema, nebent tai akivaizdu (50 straipsnis). Europos Komisijos 2026 m. lapkričio gairėse, kurios nėra privalomos, nurodyta, kad tai taikoma ir agentams, kurie bendrauja su žmonėmis, pavyzdžiui, atlikdami rezervacijas ar tvarkydami korespondenciją: agentas turi atskleisti ir tai, kad yra DI, ir tai, kieno vardu veikia. Jei atsakymą tinkamai peržiūri ir išsiunčia žmogus, to daryti nereikia. Pareiga tenka „tiekėjui“: įmonei, kuri agentą kuria arba užsako jo kūrimą ir pateikia jį rinkai ar pradeda naudoti savo vardu. Tai gali būti ir jūsų įmonė.',
        ],
        [
          { strong: 'Raštingumas DI srityje.' },
          ' Nuo 2025 m. vasario 2 d. DI sistemų tiekėjai ir diegėjai turi pareigą rūpintis savo darbuotojų raštingumu DI srityje. Reglamentu (ES) 2026/1744, kuriuo 2026 m. liepą iš dalies pakeistas DI aktas, ši pareiga performuluota: reikia imtis priemonių, padedančių ugdyti darbuotojų ir kitų asmenų, kurie jūsų vardu naudoja DI sistemas, raštingumą DI srityje, tačiau konkretaus lygio užtikrinti neprivaloma. ',
          { link: 'Europos Komisija', href: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers' },
          ' nurodo, kad sertifikato nereikia ir kad šios pareigos laikymąsi nuo 2026 m. rugpjūčio 2 d. prižiūri ir užtikrina nacionalinės rinkos priežiūros institucijos. Lietuvos ',
          { link: 'įstatyme Nr. XV-1250', href: 'https://www.e-tar.lt/portal/lt/legalAct/e2429c72e1c111f1ab45d33e859b1b3f' },
          ', galiojančiame nuo 2026 m. gruodžio 1 d., rinkos priežiūros institucijos išvardytos, bet nenurodyta, kuri iš jų prižiūri šios pareigos laikymąsi. Pareiga vis tiek galioja, o kiekvienas, turintis pagrindo manyti, kad DI aktas pažeistas, gali pateikti skundą rinkos priežiūros institucijai (įstatymo 14 straipsnis). Ar už pareigos nesilaikymą gresia bauda, paaiškiname straipsnyje „',
          { link: 'DI aktas įmonėms: ką tikrai reikia padaryti', href: '/blog/ai-act-for-companies' },
          '“. Pasirūpinkite, kad agentą prižiūrintys žmonės žinotų, ką jis daro ir kur gali suklysti.',
        ],
        [
          { strong: 'Didelės rizikos sritys.' },
          ' Jei agentas veikia DI akte nurodytoje didelės rizikos srityje, pavyzdžiui, darbuotojų atrankoje (tarkime, filtruoja darbo paraiškas) ar švietime, taikomos papildomos pareigos. Reglamentu (ES) 2026/1744 šių pareigų taikymo pradžia tokiose srityse perkelta iš 2026 m. rugpjūčio 2 d. į 2027 m. gruodžio 2 d.',
        ],
        [
          { strong: 'BDAR.' },
          ' Jei agentas tvarko asmens duomenis, reikia teisinio pagrindo, o duomenų turi būti tik tiek, kiek būtina užduočiai atlikti (duomenų kiekio mažinimo principas). Jei tikėtina, kad tvarkymas kels didelį pavojų, ypač kai naudojamos naujos technologijos, prieš jį pradedant reikia atlikti poveikio duomenų apsaugai vertinimą.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'di-agentu-kurimas-verslui-pradekite-nuo-vieno-aiskiai-apibrezto-agento',
      text: 'Kaip pradėti nuo vieno aiškiai apibrėžto DI agento',
    },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Pasirinkite vieną siaurą užduotį.' },
          ' Pirmajam agentui tinka užduotis „rengti atsakymų juodraščius, kai teiraujamasi apie pristatymo datas“, o „aptarnauti klientus“ netinka.',
        ],
        [
          { strong: 'Išmatuokite dabartinį procesą:' },
          ' darbų apimtį, vieno atvejo trukmę ir klaidų dažnį, kad vėliau turėtumėte su kuo palyginti.',
        ],
        [
          { strong: 'Surinkite kelias dešimtis tikrų ankstesnių atvejų' },
          ' su žinomais teisingais rezultatais, įskaitant keblius, ir naudokite juos kaip testų rinkinį.',
        ],
        [
          { strong: 'Pradėkite nuo tik skaitymo prieigos.' },
          ' Teises keisti duomenis suteikite įrankiams po vieną ir kiekvienam tik būtiniausias.',
        ],
        [
          { strong: 'Nustatykite patvirtinimo lygius ir ribas' },
          ' žingsnių skaičiui, pakartotiniams bandymams ir vienos užduoties išlaidoms.',
        ],
        [
          { strong: 'Patikrinkite, kokios taisyklės taikomos.' },
          ' Jei tvarkomi asmens duomenys, įsitikinkite, kad turite teisinį pagrindą, ir išsiaiškinkite, ar reikia poveikio duomenų apsaugai vertinimo. Supažindinkite su agentu žmones, kurie jį prižiūrės. Jei užduotis susijusi su didelės rizikos sritimi, pavyzdžiui, darbuotojų atranka, kuo anksčiau pasikonsultuokite su teisininku.',
        ],
        [
          { strong: 'Išbandykite izoliuotoje aplinkoje, tada paleiskite juodraščių režimu.' },
          ' Anthropic rekomenduoja agentus išsamiai testuoti izoliuotose bandomosiose aplinkose. Vėliau leiskite agentui siūlyti, o sprendimus tegul priima žmonės. Rezultatus palyginkite su pradiniais rodikliais.',
        ],
        [
          { strong: 'Agento veiklą plėskite pamažu' },
          ' ir kas savaitę peržiūrėkite veiksmų žurnalus. Tą patį pataria ir OpenAI vadovas: pradėkite nuo nedidelės apimties, išbandykite su tikrais naudotojais ir naujų galimybių pridėkite palaipsniui.',
        ],
      ],
    },
    { type: 'h2', id: 'kaip-galime-padeti', text: 'Kaip galime padėti' },
    {
      type: 'p',
      content: [
        'Maxwell Software Solutions kuria individualius DI (AI) sprendimus įmonėms Lietuvoje ir ES: DI agentus ir automatizavimą, verslo procesų automatizavimą, dokumentų tikrinimą ir duomenų išgavimą, DI diegimą ir strategiją bei DI produktus. Taip pat teikiame programinės įrangos inžinerijos paslaugas, pavyzdžiui, kodo auditą, ne visu etatu dirbančio technologijų vadovo (angl. fractional CTO) pagalbą ir kūrimo darbus. Jei kuriate pirmąjį agentą, galime padėti pasirinkti užduotį, prijungti agentą prie jūsų sistemų tik su būtiniausiomis teisėmis ir nuo pat pradžių įdiegti patvirtinimus bei veiksmų registravimą. Peržiūrėkite mūsų ',
        { link: 'DI agentų kūrimo paslaugą', href: '/services/ai-agents' },
        ' arba ',
        { link: 'susisiekite su mumis', href: '/contact' },
        '. Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas.',
      ],
    },
  ],
  keyPoints: {
    heading: 'Svarbiausia',
    items: [
      'OpenAI agentų kūrimo vadove DI agentai apibrėžiami taip: tai sistemos, kurios savarankiškai atlieka užduotis jūsų vardu; jas sudaro modelis, įrankiai ir instrukcijos su apsaugos priemonėmis.',
      'Geras pirmasis DI agentas turi nedaug galimų veiksmų, jo rezultatus galima patikrinti pagal ankstesnius atvejus, o klaidos pastebimos laiku arba pigiai ištaisomos.',
      'DI agentas gali savarankiškai skaityti ir rengti juodraščius, jo atšaukiami vidiniai pakeitimai registruojami ir atrankiniu būdu tikrinami, o kiekvieną negrįžtamą ar išorinį veiksmą tvirtina žmogus.',
      'Salesforce lyginamajame teste CRMArena-Pro (išankstinė publikacija, 2025 m. gegužė) pažangiausi DI agentai atliko maždaug 58 proc. vienos žinutės užduočių, o kelių žinučių pokalbiuose 35 proc.',
      'Nuo 2026 m. rugpjūčio 2 d. DI agentas, kuris pats rašo žmonėms, turi nurodyti, kad yra DI, nebent tai akivaizdu (DI akto 50 straipsnis).',
    ],
  },
  faq: {
    heading: 'DUK',
    items: [
      {
        question: 'Kuo DI agentas skiriasi nuo pokalbių roboto?',
        answer: 'Pokalbių robotas atsako į naudotojo klausimus. DI agentas siekia tikslo: pats pasirenka žingsnius ir naudojasi įrankiais, pavyzdžiui, ieško informacijos jūsų CRM sistemoje ar rengia el. laiško juodraštį. OpenAI agentų kūrimo vadove paprasti pokalbių robotai agentais nelaikomi, nes juose modelis nevaldo, kaip atliekamas darbas. Daugelyje verslo sistemų abu sprendimai derinami: naudotojas bendrauja pokalbio lange, o darbą fone atlieka agentas.',
      },
      {
        question: 'Kokioms užduotims tinka DI agentai verslui?',
        answer: 'Užduotims, kurių žingsniai kiekvienu atveju skiriasi, o įvestis nestruktūrizuota: pavyzdžiui, atsakyti į el. laiškus, atnaujinti CRM įrašus arba tikrinti, ar dokumentai atitinka užsakymus. Jei žingsniai niekada nesikeičia, įprastas automatizavimas paprastai yra pigesnis ir lengviau audituojamas.',
      },
      {
        question: 'Ar DI agentų veiksmus turi tvirtinti žmogus?',
        answer: 'Taip, jei veiksmai jautrūs arba juos sunku atšaukti. OpenAI agentų kūrimo vadove rekomenduojama, kad jautrius veiksmus, pavyzdžiui, užsakymų atšaukimą, didelių sumų grąžinimo tvirtinimą ar mokėjimus, prižiūrėtų žmogus, kol pasitikėjimas agentu išaugs. Mažos rizikos žingsnius, pavyzdžiui, paiešką ir juodraščių rengimą, agentas gali atlikti savarankiškai, jei jo veiksmai registruojami ir atrankiniu būdu tikrinami.',
      },
      {
        question: 'Kuriose DI agentų platformose yra patvirtinimo žingsnis prieš keičiant duomenis verslo sistemose?',
        answer: 'Daugelyje. Mūsų 2026 m. gruodžio 18 d. patikros duomenimis, būdas sustabdyti agentą ar jo darbo eigą prieš veiksmą, kol jį patvirtins žmogus, aprašytas Microsoft Copilot Studio, n8n, Salesforce Agentforce, ServiceNow, UiPath, Workato ir Zapier, taip pat programavimo karkasų ir debesijos paslaugų Amazon Bedrock AgentCore, Claude Agent SDK, Google ADK, LangChain, Microsoft Agent Framework ir OpenAI Agents SDK dokumentacijoje. Sustabdymą numatykite įrankiams, kurie keičia duomenis jūsų verslo sistemose, ir nuspręskite, kas tvirtina ir kas vyksta, jei niekas neatsako.',
      },
      {
        question: 'Ar DI agentai ES reguliuojami?',
        answer: '2026 m. gruodžio duomenimis, atskiro ES teisės akto DI agentams nėra. Agentas atitinka DI sistemos apibrėžtį, pateiktą ES DI akte, todėl jį naudojanti įmonė turi imtis priemonių, padedančių ugdyti darbuotojų raštingumą DI srityje. Be to, nuo 2026 m. rugpjūčio 2 d. žmonės turi būti informuojami, kad tiesiogiai bendrauja su DI agentu, nebent tai akivaizdu. Nuo 2027 m. gruodžio 2 d. didelės rizikos srityse, pavyzdžiui, darbuotojų atrankoje, bus taikomos griežtesnės taisyklės. Jei agentas tvarko asmens duomenis, taikomas ir Bendrasis duomenų apsaugos reglamentas (BDAR).',
      },
      {
        question: 'Nuo ko mažai įmonei pradėti diegti DI agentus?',
        answer: 'Pasirinkite vieną siaurą užduotį su aiškia apimtimi ir aiškiu kriterijumi, kada ji laikoma atlikta, ir išmatuokite, kaip ji atliekama dabar. Tada suteikite agentui tik skaitymo prieigą, išbandykite jį su tikrais ankstesniais atvejais ir, prieš išplėsdami jo teises, leiskite žmonėms tvirtinti jo darbo rezultatus.',
      },
    ],
  },
  sources: {
    heading: 'Šaltiniai',
    items: [
      {
        title: 'A practical guide to building agents, OpenAI, 2025 m. balandis',
        url: 'https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf',
      },
      {
        title: 'Building effective agents, Anthropic, 2024-12-19',
        url: 'https://www.anthropic.com/engineering/building-effective-agents',
      },
      {
        title: 'AI agent (įrašas 3650758), IATE, ES terminų bazė, žiūrėta 2026-12-09',
        url: 'https://iate.europa.eu/entry/result/3650758/en-lt',
      },
      {
        title: 'Agentic AI (įrašas 3651376), IATE, ES terminų bazė, žiūrėta 2026-12-09',
        url: 'https://iate.europa.eu/entry/result/3651376/en-lt',
      },
      {
        title: 'Introducing the Model Context Protocol, Anthropic, 2024-11-25',
        url: 'https://www.anthropic.com/news/model-context-protocol',
      },
      {
        title: 'Gartner Predicts Over 40% of Agentic AI Projects Will Be Canceled by End of 2027, Gartner, 2025-06-25',
        url: 'https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027',
      },
      {
        title: 'Tools, Model Context Protocol specifikacija (versija 2026-07-28), žiūrėta 2026-12-09',
        url: 'https://modelcontextprotocol.io/specification/2026-07-28/server/tools',
      },
      {
        title: 'Updating the taxonomy of failure modes in agentic AI systems: What a year of red teaming taught us, Microsoft AI Red Team, Microsoft Security Blog, 2026-06-04',
        url: 'https://www.microsoft.com/en-us/security/blog/2026/06/04/updating-taxonomy-failure-modes-agentic-ai-systems-year-red-teaming-taught-us/',
      },
      {
        title: 'Agents Rule of Two: A Practical Approach to AI Agent Security, Meta AI, 2025-10-31',
        url: 'https://ai.meta.com/blog/practical-ai-agent-security/',
      },
      {
        title: 'Add human-in-the-loop gates to workflows, Microsoft Copilot Studio, Microsoft Learn, 2026-11-24',
        url: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/workflows-human-in-the-loop',
      },
      {
        title: 'Human-in-the-loop for tools, n8n Docs, žiūrėta 2026-12-18',
        url: 'https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools',
      },
      {
        title: 'Exercise 3: Manage Cases with Flow Actions, Agentforce workshop, Salesforce Developers, žiūrėta 2026-12-18',
        url: 'https://developer.salesforce.com/workshops/agentforce-workshop/employee-agents/3-flow-actions',
      },
      {
        title: 'Secure Your Agentforce Custom Actions, ISVforce Guide, Salesforce Developers, žiūrėta 2026-12-18',
        url: 'https://developer.salesforce.com/docs/platform/isvforce/guide/secure-agentforce-actions.html',
      },
      {
        title: 'Use an AI agent action, ServiceNow dokumentacija (Brazil versija), 2026-09-10',
        url: 'https://www.servicenow.com/docs/r/build-workflows/workflow-studio/use-an-ai-agent-action.html',
      },
      {
        title: 'Custom guardrails, UiPath Agents dokumentacija, žiūrėta 2026-12-18',
        url: 'https://docs.uipath.com/agents/automation-cloud/latest/user-guide/tool-guardrails',
      },
      {
        title: 'Escalations, UiPath Agents dokumentacija, žiūrėta 2026-12-18',
        url: 'https://docs.uipath.com/agents/automation-cloud/latest/user-guide/agent-escalations',
      },
      {
        title: 'Skills: User confirmation, Workato docs, žiūrėta 2026-12-18',
        url: 'https://docs.workato.com/en/agentic/skills/user-confirmation.html',
      },
      {
        title: 'Add tools to your AI by Zapier step, Zapier pagalbos centras, 2026-10-28',
        url: 'https://help.zapier.com/hc/en-us/articles/45863491098893-Add-tools-to-your-AI-by-Zapier-step',
      },
      {
        title: 'Migrating from Agents to AI by Zapier, Zapier pagalbos centras, 2026-10-01',
        url: 'https://help.zapier.com/hc/en-us/articles/47402591569805-Migrating-from-Agents-to-AI-by-Zapier',
      },
      {
        title: 'Tools, Amazon Bedrock AgentCore Developer Guide, AWS, žiūrėta 2026-12-18',
        url: 'https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-tools.html',
      },
      {
        title: 'Get user confirmation before invoking action group function, Amazon Bedrock User Guide, AWS, žiūrėta 2026-12-18',
        url: 'https://docs.aws.amazon.com/bedrock/latest/userguide/agents-userconfirmation.html',
      },
      {
        title: 'Amazon Bedrock Agents Classic maintenance mode, Amazon Bedrock User Guide, AWS, žiūrėta 2026-12-18',
        url: 'https://docs.aws.amazon.com/bedrock/latest/userguide/agents-classic-maintenance-mode.html',
      },
      {
        title: 'Handle approvals and user input, Claude Agent SDK, Anthropic, žiūrėta 2026-12-18',
        url: 'https://code.claude.com/docs/en/agent-sdk/user-input',
      },
      {
        title: 'Action confirmations, Agent Development Kit (ADK), Google, žiūrėta 2026-12-18',
        url: 'https://adk.dev/tools-custom/confirmation/',
      },
      {
        title: 'Human-in-the-loop, LangChain dokumentacija, žiūrėta 2026-12-18',
        url: 'https://docs.langchain.com/oss/python/langchain/human-in-the-loop',
      },
      {
        title: 'Using function tools with human in the loop approvals, Microsoft Agent Framework, Microsoft Learn, 2026-12-04',
        url: 'https://learn.microsoft.com/en-us/agent-framework/agents/tools/tool-approval',
      },
      {
        title: 'Human-in-the-loop, OpenAI Agents SDK dokumentacija, žiūrėta 2026-12-18',
        url: 'https://openai.github.io/openai-agents-python/human_in_the_loop/',
      },
      {
        title: 'CRMArena-Pro: Holistic Assessment of LLM Agents Across Diverse Business Scenarios and Interactions, arXiv išankstinė publikacija, 2025-05-24',
        url: 'https://arxiv.org/abs/2505.18878',
      },
      {
        title: 'TheAgentCompany: Benchmarking LLM Agents on Consequential Real World Tasks, arXiv išankstinė publikacija (v3), 2025-09-10',
        url: 'https://arxiv.org/abs/2412.14161',
      },
      {
        title: 'AI R&D-relevant model capabilities are improving rapidly and are getting harder to measure, METR, 2026-11-20',
        url: 'https://metr.org/blog/2026-11-20-q4-2026-capability-update/',
      },
      {
        title: 'OWASP Top 10 for Agentic Applications, OWASP GenAI Security Project, 2025-12-09',
        url: 'https://genai.owasp.org/2025/12/09/owasp-top-10-for-agentic-applications-the-benchmark-for-agentic-security-in-the-age-of-autonomous-ai/',
      },
      {
        title: 'LLM06:2025 Excessive Agency, OWASP GenAI Security Project, žiūrėta 2026-12-09',
        url: 'https://genai.owasp.org/llmrisk/llm062025-excessive-agency/',
      },
      {
        title: 'Reglamentas (ES) 2024/1689 (Dirbtinio intelekto aktas), 3 ir 50 straipsniai, Europos Sąjungos oficialusis leidinys, 2024-07-12',
        url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj',
      },
      {
        title: 'Reglamentas (ES) 2026/1744 (skaitmeninis omnibusas dėl DI), Europos Sąjungos oficialusis leidinys, 2026-07-24',
        url: 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj',
      },
      {
        title: 'Su tam tikromis DI sistemomis susijusių skaidrumo pareigų įgyvendinimo pagal Reglamento (ES) 2024/1689 50 straipsnį gairės (C/2026/6005), Europos Komisija, 2026-11-12',
        url: 'https://eur-lex.europa.eu/eli/C/2026/6005/oj',
      },
      {
        title: 'AI Literacy: Questions & Answers, Europos Komisija, atnaujinta 2026-11-26',
        url: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers',
      },
      {
        title: 'Lietuvos Respublikos įstatymas dėl Europos Sąjungos Dirbtinio intelekto akto įgyvendinimo Nr. XV-1250, Teisės aktų registras, 2026-11-16, Nr. 2026-18063',
        url: 'https://www.e-tar.lt/portal/lt/legalAct/e2429c72e1c111f1ab45d33e859b1b3f',
      },
      {
        title: 'AI Act, Europos Komisija, atnaujinta 2026-11-27',
        url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai',
      },
      {
        title: 'Reglamentas (ES) 2016/679 (BDAR), 5, 6 ir 35 straipsniai, Europos Sąjungos oficialusis leidinys, 2016-05-04',
        url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
      },
    ],
  },
};

export default content;
