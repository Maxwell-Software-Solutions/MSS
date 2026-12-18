import type { AiPostContent } from '../../types';

/**
 * Lithuanian text of /blog/ai-context-engineering?lang=lt, converted word for word on 10 Dec 2026 from the
 * fact-checked, native-reviewed Markdown marketing/seo-2026-12/content/posts/ai-context-engineering/lt.md.
 * 11 Dec 2026: the link to /services points at /services/custom-ai-solutions, the matching service page.
 * The Markdown holds the same text as this file, `keyPoints` included (added 11 Dec 2026: main answers from this text
 * that "In short" does not give); it was brought up to date with the later site changes on 18 Dec 2026.
 * 18 Dec 2026: where the term comes from, the comparison with prompt engineering, tools and memory, four techniques
 * for long agent tasks, one FAQ item and a link to the AI security risks post.
 */
const content: AiPostContent = {
  lang: 'lt',
  title: 'Kontekstas dirbtiniam intelektui: praktinis konteksto inžinerijos vadovas',
  intro: [
    [
      'Kontekstas dirbtiniam intelektui (DI) yra viskas, ką modelis mato atlikdamas užduotį. Konteksto inžinerija yra darbas, kurio metu nusprendžiama, kas į šį kontekstą pateks: aiškios instrukcijos, keli geri pavyzdžiai, reikiami įmonės dokumentai ir naujausi duomenys iš jūsų sistemų, bet nieko nereikalingo. Tai svarbu, nes modelis remiasi tik tuo, ką išmoko mokymo metu, ir tuo, kas jam pateikta tą akimirką. Jis nežino jūsų produktų, vidaus taisyklių ar vakarykščių užsakymų, jei jų nepateikiate, o kai konteksto trūksta, spragą užpildo spėjimu.',
    ],
  ],
  summary: {
    label: 'Trumpai',
    items: [
      [
        'Tikslingas kontekstas veikia geriau nei gausus: ilgėjant įvesčiai tikslumas paprastai mažėja, net ir tada, kai modelis gali priimti labai daug teksto.',
      ],
      [
        'Paieška (RAG) į kontekstą įtraukia tik svarbias jūsų dokumentų dalis, o MCP sujungia DI su jūsų sistemomis. Abiem atvejais reikia prieigos kontrolės.',
      ],
      [
        'Laikykite, kad konteksto turinys gali būti atskleistas, o prieigos teises tikrinkite ne užklausoje, bet savo sistemose.',
      ],
      ['Kontekstą tvarkykite kaip kodą: užrašykite jį, sekite jo versijas ir testuokite.'],
    ],
  },
  body: [
    { type: 'h2', id: 'kas-yra-konteksto-inzinerija', text: 'Kas yra konteksto inžinerija?' },
    {
      type: 'p',
      content: [
        'Konteksto inžinerija (angl. context engineering) yra darbas, kurio metu sprendžiama, ką DI modelis mato atlikdamas užduotį ir kokia forma tai pateikiama. Anthropic inžinieriai ją apibūdina kaip geriausio žetonų rinkinio atranką ir priežiūrą modeliui veikiant (žetonai, angl. tokens, yra nedideli teksto vienetai, kuriuos skaito modelis). Jie siūlo siekti mažiausio įmanomo informatyvių žetonų rinkinio, su kuriuo norimas rezultatas labiausiai tikėtinas. Kontekstą jie laiko baigtiniu ištekliumi, kurio grąža mažėja, nes modelis, skaitydamas kontekstą, turi tik ribotą „dėmesio biudžetą“.',
      ],
    },
    {
      type: 'p',
      content: [
        'Viskas, ką modelis gauna su užklausa, užima vietą ',
        { link: 'konteksto lange (angl. context window)', href: '/ai-glossary#context-window' },
        '. Tai modelio darbinė atmintis, skirta konkrečiai užklausai. Anthropic dokumentacijoje nurodoma, kad konteksto langą užpildo sisteminės instrukcijos, žinutės (su dokumentais ir įrankių rezultatais) ir įrankių aprašai.',
      ],
    },
    {
      type: 'p',
      content: [
        'Terminas įsitvirtino 2025 m., kai išpopuliarėjo DI agentai: tų metų liepą ir rugsėjį konteksto inžinerijos vadovus paskelbė LangChain ir Anthropic. 2026 m. balandį Thoughtworks savo technologijų apžvalgoje „Technology Radar“ konteksto inžineriją perkėlė į kategoriją „Adopt“, t. y. stipriausią savo rekomendaciją, ir pavadino ją „esminiu šiuolaikinių DI sistemų architektūros klausimu“.',
      ],
    },
    {
      type: 'h3',
      id: 'konteksto-inzinerija-ir-uzklausu-kurimas',
      text: 'Konteksto inžinerija ir užklausų kūrimas',
    },
    {
      type: 'p',
      content: [
        'Užklausų kūrimas (angl. prompt engineering), t. y. mokėjimas gerai suformuluoti prašymą, yra viena konteksto inžinerijos dalių. Vienkartiniam klausimui jo dažnai pakanka. Tačiau kai asistentas atsako klientams pagal jūsų įmonės taisykles arba ',
        { link: 'DI agentas', href: '/blog/ai-agents-for-business' },
        ' atlieka kelis žingsnius naudodamasis įrankiais, užklausa sudaro tik mažą dalį to, ką mato modelis. Tada didžiąją darbo dalį sudaro likusio konteksto planavimas.',
      ],
    },
    {
      type: 'p',
      content: ['Anthropic konteksto inžineriją vadina „natūralia užklausų kūrimo raida“. Skirtumai praktikoje:'],
    },
    {
      type: 'table',
      head: ['Kuo skiriasi', 'Užklausų kūrimas', 'Konteksto inžinerija'],
      rows: [
        [
          'Klausimas',
          'Kaip suformuluoti šį prašymą?',
          'Ką modelis turi matyti atlikdamas šią užduotį ir kada?',
        ],
        [
          'Apimtis',
          'Instrukcijos tekstas ir keli pavyzdžiai',
          'Instrukcijos, pavyzdžiai, dokumentai, naujausi duomenys, įrankių aprašai, pokalbio istorija ir atmintis',
        ],
        [
          'Įprastas darbas',
          'Formuluočių taisymas, pavyzdžių pridėjimas, rezultato formato nustatymas',
          'Šaltinių parinkimas, paieška, įrankių kūrimas, konteksto trumpinimas ir apibendrinimas, prieigos taisyklės ir testai',
        ],
        [
          'Kada pakanka',
          'Vienkartiniams klausimams ir paprastoms, savarankiškoms užduotims',
          'Asistentams ir agentams, kurie atlieka daug žingsnių ir naudoja įmonės duomenis',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'ka-apima-geras-kontekstas-dirbtiniam-intelektui',
      text: 'Ką apima geras kontekstas dirbtiniam intelektui',
    },
    { type: 'p', content: ['Geras DI kontekstas verslui susideda iš penkių dalių.'] },
    { type: 'h3', id: 'instrukcijos', text: 'Instrukcijos' },
    {
      type: 'p',
      content: [
        'Nurodykite, kam skirtas rezultatas, kaip atrodo geras atsakymas, ką daryti, kai trūksta informacijos, ir ko daryti negalima. Nurodymas ',
        { em: 'atsakyk tik pagal pridėtas taisykles, o jei jose atsakymo nėra, taip ir pasakyk' },
        ' yra daug aiškesnis nei ',
        { em: 'būk tikslus' },
        '. Jei asistentas bendrauja su klientais Lietuvoje, nurodykite ir kalbą, ir toną, pavyzdžiui: ',
        { em: 'atsakyk ta kalba, kuria parašė klientas, ir kreipkis į jį „Jūs“' },
        '. Siekite aukso vidurio, kurį Anthropic vadina „tinkamu aukščiu“: instrukcijos turi būti pakankamai konkrečios, kad nukreiptų modelį, bet neturi virsti nei griežtų, nelanksčių taisyklių sąrašu, nei miglotais, pernelyg bendrais patarimais. OpenAI užklausų kūrimo vadove siūloma Markdown antraštėmis arba XML žymėmis nurodyti, kur prasideda ir baigiasi kiekviena užklausos dalis, pavyzdžiui, pridėtas dokumentas.',
      ],
    },
    { type: 'h3', id: 'pavyzdziai', text: 'Pavyzdžiai' },
    {
      type: 'p',
      content: [
        'Keli tikri pavyzdžiai (ką modelis gauna ir ką turėtų grąžinti) parodo toną, formatą ir išsamumą geriau nei puslapis taisyklių. OpenAI vadove rekomenduojami pavyzdžiai, apimantys įvairias įvestis, o Anthropic siūlo įvairius, tipiškus pavyzdžius vietoj ilgo kraštutinių atvejų sąrašo. Pridėkite vieną ar du keblius atvejus, kurie jums svarbūs, pavyzdžiui, skundą, kuriame klientas kartu atšaukia užsakymą.',
      ],
    },
    { type: 'h3', id: 'imones-dokumentai', text: 'Įmonės dokumentai' },
    {
      type: 'p',
      content: [
        'Įmonės politikos ir tvarkos (pavyzdžiui, prekių grąžinimo sąlygos), sutartys, produktų informacija ir procesų aprašai modeliui perteikia jūsų veiklos taisykles. Kiekvieno dokumento turėkite vieną prižiūrimą versiją ir už ją atsakingą asmenį, užuot kaskart rankomis įklijavę kopijas: pasenusi kopija modeliui pasiūlo antrą, klaidingą atsakymą, kurį jis gali ir pasirinkti.',
      ],
    },
    { type: 'h3', id: 'duomenys-is-jusu-sistemu', text: 'Duomenys iš jūsų sistemų' },
    {
      type: 'p',
      content: [
        'Užsakymo būsena, likučiai sandėlyje ir kliento istorija leidžia atsakymą pritaikyti būtent šiam klientui ir šiai dienai. Šiuos duomenis gaukite per įrankį ar integraciją tada, kai jų reikia, užuot viską įkėlę iš anksto. Tai principas „tik tada, kai reikia“, kurį Anthropic aprašo straipsnyje apie DI agentus.',
      ],
    },
    { type: 'h3', id: 'irankiai-ir-atmintis', text: 'Įrankiai ir atmintis' },
    {
      type: 'p',
      content: [
        'Įrankių aprašai modeliui nurodo, ką jis gali surasti ar atlikti, ir jie taip pat užima vietą kontekste. Anthropic per daug funkcijų apimančius įrankių rinkinius vadina viena dažniausių klaidų: „Jei inžinierius negali tiksliai pasakyti, kurį įrankį konkrečioje situacijoje reikėtų naudoti, negalima tikėtis, kad DI agentas pasirinks geriau“. Kiekvienam įrankiui skirkite vieną aiškią paskirtį. Atmintį, pavyzdžiui, anksčiau užduotyje priimtus sprendimus ar kliento išsakytus pageidavimus, prižiūrėkite taip pat kruopščiai kaip dokumentus: palikite tai, ko reikia kitam žingsniui, o pasenusią informaciją pataisykite.',
      ],
    },
    { type: 'h3', id: 'kaip-viska-sujungti', text: 'Kaip viską sujungti' },
    { type: 'p', content: ['Paprasta ir logiška verslo asistento konteksto tvarka:'] },
    {
      type: 'ol',
      items: [
        ['Vaidmuo ir tikslas: kam asistentas padeda ir kaip atrodo geras rezultatas.'],
        ['Taisyklės: ką jis gali daryti, ko negali ir ką daryti, kai trūksta informacijos.'],
        ['Dokumentai, kuriais asistentas turi remtis, kiekvienas atskirame, aiškiai pažymėtame skyriuje.'],
        ['Du ar trys gerų atsakymų pavyzdžiai.'],
        ['Naujausi šio atvejo duomenys, gauti per įrankį.'],
        ['Galiausiai pati užduotis ar klausimas.'],
      ],
    },
    { type: 'p', content: ['Kaip tai atrodo atliekant įprastas užduotis:'] },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Atsakymas į kliento el. laišką:' },
          ' visas susirašinėjimas, užsakymų istorija, susijusios sąlygos, keli patvirtinti atsakymų pavyzdžiai ir tono reikalavimai.',
        ],
        [
          { strong: 'Sąskaitos faktūros sutikrinimas su užsakymu:' },
          ' sąskaita faktūra, pirkimo užsakymas, sutartos sąlygos ir nurodymas, kurie neatitikimai svarbūs.',
        ],
        [
          { strong: 'Sutarties santrauka vadovui:' },
          ' sutartis, jūsų įmonei svarbios sąlygos ir rezultato formatas. Jei sutartis parašyta anglų kalba, o santraukos reikia lietuvių kalba, nurodykite ir tai.',
        ],
      ],
    },
    { type: 'h2', id: 'konteksto-lango-ribos-ir-paieska-rag', text: 'Konteksto lango ribos ir paieška (RAG)' },
    {
      type: 'h3',
      id: 'kodel-daugiau-konteksto-ne-visada-geriau',
      text: 'Kodėl daugiau konteksto ne visada geriau',
    },
    {
      type: 'p',
      content: [
        'Ilgėjant įvesčiai modelių tikslumas paprastai mažėja, net ir šiandieniniuose dideliuose konteksto languose. 2026 m. gruodžio duomenimis, Claude modelių konteksto langas siekia iki 1 mln. žetonų (dydis priklauso nuo modelio), o daugelis Gemini modelių priima 1 mln. žetonų ar daugiau.',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          'Anthropic dokumentacijoje rašoma, kad didėjant žetonų skaičiui tikslumas ir gebėjimas rasti reikiamą informaciją prastėja. Bendrovė šį reiškinį vadina konteksto irimu (angl. context rot).',
        ],
        [
          '2025 m. Chroma techninėje ataskaitoje (tai technologijų tiekėjo tyrimas, ne recenzuotas mokslinis darbas) išbandyta 18 modelių. Nustatyta, kad ilgėjant įvesčiai jų veikimas tampa mažiau patikimas, net atliekant paprastas užduotis. Užteko vienos su tema susijusios, bet nereikalingos ištraukos, kad tikslumas sumažėtų.',
        ],
        [
          'Google Gemini dokumentacijoje nurodoma, kad tikslumas krenta, kai vienoje ilgoje įvestyje reikia rasti daug atskirų faktų, ir kad rezultatai gerėja, kai klausimas pateikiamas pabaigoje.',
        ],
        [
          'Recenzuotame tyrime su 2023 m. kartos modeliais nustatyta, kad jie dažnai veikė geriausiai, kai svarbi informacija buvo ilgos įvesties pradžioje arba pabaigoje, ir gerokai prasčiau, kai ji buvo viduryje.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Todėl kontekstas turi būti tikslingas: pašalinkite pasenusius ir pasikartojančius dokumentus, svarbiausią medžiagą dėkite arčiau pradžios arba pabaigos, o klausimą palikite pačiam galui.',
      ],
    },
    { type: 'h3', id: 'keturi-budai-ilgoms-agentu-uzduotims', text: 'Keturi būdai ilgoms agentų užduotims' },
    {
      type: 'p',
      content: [
        'Agentai, atliekantys daug žingsnių, darbo eigoje vis labiau užpildo savo konteksto langą. LangChain šios problemos sprendimus skirsto į keturias strategijas, o Anthropic tuos pačius būdus aprašo savo vadove:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Užrašyti:' },
          ' užrašus, planus ir sprendimus laikykite už konteksto lango ribų ir prireikus vėl juos nuskaitykite. Anthropic tai vadina struktūrizuotu užrašų vedimu.',
        ],
        [
          { strong: 'Atrinkti:' },
          ' įtraukite tik tai, ko reikia dabartiniam žingsniui, ir tik tada, kai to reikia. 2026 m. lapkritį Thoughtworks laipsnišką konteksto atskleidimą (angl. progressive context disclosure), t. y. konteksto įkėlimą pagal poreikį, perkėlė į kategoriją „Adopt“, nes ši praktika „beveik visuotinė rimtose programose“.',
        ],
        [
          { strong: 'Suglaudinti:' },
          ' kai kontekstas artėja prie ribos, jį apibendrinkite ir tęskite darbą nuo santraukos (suglaudinimas), o senus įrankių rezultatus, kurių agentui nebereikia, pašalinkite.',
        ],
        [
          { strong: 'Atskirti:' },
          ' konkrečias dalines užduotis patikėkite pagalbiniams agentams su švariais konteksto langais, kurie grąžina tik trumpą rezultatą.',
        ],
      ],
    },
    { type: 'h3', id: 'paieska-rag-tik-tai-kas-aktualu', text: 'Paieška (RAG): tik tai, kas aktualu' },
    {
      type: 'p',
      content: [
        { link: 'Paieška papildytas generavimas (angl. retrieval-augmented generation, RAG)', href: '/ai-glossary#rag' },
        ' leidžia DI naudotis jūsų dokumentais jo neperkraunant: pirmiausia paieška suranda tinkamiausias ištraukas, o į kontekstą įtraukiamos tik jos. Šis metodas pristatytas 2020 m. moksliniame straipsnyje.',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Maža ir stabili žinių bazė:' },
          ' RAG gali ir neprireikti. 2024 m. Anthropic siūlė mažesnę nei maždaug 200 000 žetonų (apie 500 puslapių) žinių bazę visą įdėti į užklausą. Aukščiau aprašyti tikslumo apribojimai galioja ir čia, todėl išbandykite abu būdus.',
        ],
        [
          { strong: 'Dideli arba dažnai atnaujinami dokumentai:' },
          ' naudokite paiešką, kad kiekviena užklausa gautų naujausias ištraukas.',
        ],
        [
          { strong: 'Dokumentai su ribota prieiga,' },
          ' pavyzdžiui, personalo bylos: paieška turi patikrinti, kas klausia, dar prieš tai, kai kokia nors informacija pasiekia modelį.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Svarbu, kaip dokumentai suskaidomi ir pažymimi. 2024 m. Anthropic bandymuose (tai tiekėjo lyginamasis testas), prie kiekvieno fragmento prieš indeksavimą pridėjus trumpą paaiškinamąjį kontekstą, nesėkmingų paieškų sumažėjo 49 proc., o pritaikius ir pakartotinį rezultatų rikiavimą (angl. reranking), 67 proc. Paiešką išbandykite atskirai su tikrais klausimais: jei tinkama ištrauka nerandama, modelis negali jos panaudoti.',
      ],
    },
    {
      type: 'h2',
      id: 'kaip-mcp-sujungia-di-su-imones-sistemomis',
      text: 'Kaip MCP sujungia DI su įmonės sistemomis',
    },
    {
      type: 'p',
      content: [
        { link: 'Model Context Protocol (MCP)', href: '/ai-glossary#mcp' },
        ' yra atviras standartas, skirtas DI programoms sujungti su sistemomis, kuriose laikomi jūsų duomenys, pavyzdžiui, su CRM ar ERP sistema, užduočių sekimo įrankiu ar kodo saugykla. Anthropic išleido MCP kaip atvirojo kodo projektą 2024 m. lapkritį, o 2025 m. gruodį jį perdavė naujam Linux Foundation globojamam fondui Agentic AI Foundation. Tuo metu Linux Foundation nurodė, kad paskelbta daugiau nei 10 000 MCP serverių, o ChatGPT, Gemini, Microsoft Copilot, VS Code, Claude ir Cursor jau palaikė MCP. Paprastai vienas MCP serveris aptarnauja vieną sistemą ir siūlo įrankius, pavyzdžiui, ',
        { em: 'rasti užsakymą' },
        ', kuriais gali naudotis su MCP suderinamos DI programos.',
      ],
    },
    {
      type: 'p',
      content: [
        'Kadangi šie įrankiai skaito duomenis ir gali atlikti veiksmus, dabartinėje MCP specifikacijoje (2026 m. gruodžio duomenimis, tai versija 2026-07-28) nurodyta, kad žmogus turėtų galėti atmesti įrankių iškvietimus, serveriai privalo tikrinti įvestis ir taikyti prieigos kontrolę, o DI programa turėtų prašyti patvirtinti jautrias operacijas ir registruoti įrankių naudojimą.',
      ],
    },
    {
      type: 'p',
      content: [
        'Kiekvieną prijungimą naudinga patikrinti pagal Meta 2025 m. paskelbtą agentų „dviejų taisyklę“ (angl. Agents Rule of Two). Kol įvesties manipuliacijos (angl. prompt injection) nepavyksta patikimai aptikti, agentas vienoje sesijoje turėtų derinti ne daugiau kaip du iš šių trijų dalykų: apdoroti nepatikimą įvestį (pavyzdžiui, el. laiškus, tinklalapius ar įkeltus failus), pasiekti privačius duomenis ar jautrias sistemas ir atlikti pakeitimus ar bendrauti su išore. Jei užduočiai reikia visų trijų, Meta pataria taikyti priežiūrą, pavyzdžiui, žmogaus patvirtinimą.',
      ],
    },
    { type: 'p', content: ['Mūsų praktinės taisyklės:'] },
    {
      type: 'ul',
      items: [
        [
          'Pradėkite nuo tik skaitymo prieigos ir kuo mažesnių teisių (idealiu atveju tų pačių, kurias turi pats naudotojas).',
        ],
        ['Reikalaukite žmogaus patvirtinimo prieš bet kokį siuntimą, mokėjimą, trynimą ar įrašų keitimą.'],
        [
          'Prisijungimo duomenis ir teisių patikras laikykite ne užklausoje, o kode ir prijungtose sistemose. OWASP 2026 m. gairėse nurodyta, kad svarbiausių kontrolės priemonių, pavyzdžiui, teisių patikrų (autorizacijos), negalima patikėti modeliui.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'konteksto-inzinerija-programuotoju-komandoms',
      text: 'Konteksto inžinerija programuotojų komandoms',
    },
    {
      type: 'p',
      content: [
        'Programavimo asistentas, kuris mato tik atidarytą failą, turi spėti, kokia jūsų architektūra ir kokios kodo rašymo taisyklės. Duokite jam tai, ko reikėtų naujam programuotojui:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Projekto instrukcijų failą' },
          ' su surinkimo ir testų paleidimo komandomis, trumpu architektūros aprašu ir kodo rašymo taisyklėmis. Open Source Security Foundation (OpenSSF) rekomenduoja ten įrašyti ir glaustas saugumo taisykles. Šio failo pakeitimus peržiūrėkite kaip kodą, nes jis lemia, ką asistentas rašo.',
        ],
        [
          { strong: 'Tik reikalingą kodą, o ne visą saugyklą:' },
          ' užduočiai svarbias sąsajas, panašios funkcijos pavyzdį ir testus.',
        ],
        [
          { strong: 'Aiškų kriterijų, kada darbas baigtas,' },
          ' idealiu atveju testų komandą, kuri tai patvirtina.',
        ],
        [
          { strong: 'Pažangos užrašus' },
          ' ilgesnėse agentų užduotyse, kad nauja sesija galėtų tęsti darbą ten, kur sustojo ankstesnė.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Plačiau rašome straipsnyje apie ',
        { link: 'DI naudojimą kuriant programinę įrangą', href: '/blog/ai-in-software-development' },
        '.',
      ],
    },
    { type: 'h2', id: 'dazniausios-klaidos', text: 'Dažniausios klaidos' },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Viską sukrauti į kontekstą.' },
          ' Netikslingas kontekstas mažina tikslumą, o užklausos tampa lėtesnės ir brangesnės.',
        ],
        [
          { strong: 'Aklai pasitikėti rastu turiniu.' },
          ' Tinklalapiuose, dokumentuose, el. laiškuose ir įrankių atsakymuose gali būti paslėptų nurodymų modeliui (netiesioginė įvesties manipuliacija). OWASP 2025 m. gairėse pažymima, kad RAG šios rizikos visiškai nepašalina. OWASP 2026 m. sąraše „Top 10 for LLM Applications“, kuriame surašytos pagrindinės didžiųjų kalbos modelių (LLM) programų rizikos, įvesties manipuliacija yra pirmoje vietoje. Ten pat rašoma, kad patikimo būdo jos išvengti kol kas nėra. OWASP pataria išorinį turinį perduoti atskiru kanalu su nurodytu šaltiniu, kiekvienai operacijai suteikti tik būtiniausias teises ir prieš privilegijuotus, negrįžtamus ar išorėje matomus veiksmus reikalauti, kad juos aiškiai patvirtintų žmogus. Plačiau apie tai rašome straipsnyje apie ',
          { link: 'DI saugumo rizikas', href: '/blog/ai-security-risks' },
          '.',
        ],
        [
          { strong: 'Laikyti kontekstą paslaptimi.' },
          ' OWASP 2026 m. įraše apie paslėpto konteksto atskleidimą (angl. Hidden Context Exposure) rašoma, kad konteksto turinys neturėtų būti laikomas slaptu, o prisijungimo duomenų, ryšio eilučių ir prieigos raktų į jį neturėtų būti įterpiama. Taip pat nepateikite asmens duomenų, kurių užduočiai nereikia: Bendrasis duomenų apsaugos reglamentas (BDAR) reikalauja, kad asmens duomenys būtų „adekvatūs, tinkami ir tik tokie, kurių reikia siekiant tikslų, dėl kurių jie tvarkomi“ (duomenų kiekio mažinimo principas).',
        ],
        [
          { strong: 'Nieko nematuoti.' },
          ' Be nedidelio testų rinkinio, sudaryto iš tikrų įvesčių ir laukiamų rezultatų, neįmanoma pasakyti, ar pakeitimas padėjo.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'nuo-ko-pradeti-praktinis-kontrolinis-sarasas',
      text: 'Nuo ko pradėti: praktinis kontrolinis sąrašas',
    },
    {
      type: 'ol',
      items: [
        [
          'Pasirinkite vieną užduotį, už kurią atsako konkretus žmogus ir kurios gerą rezultatą galite aiškiai apibūdinti.',
        ],
        ['Užrašykite, ką turėtų žinoti gabus naujas kolega, kad galėtų ją atlikti.'],
        [
          'Surinkite dokumentus, pašalinkite pasenusias versijas ir kiekvienam dokumentui paskirkite atsakingą asmenį.',
        ],
        [
          'Parašykite instrukcijas ir pridėkite kelis tikrus pavyzdžius, įskaitant vieną ar du sudėtingus atvejus.',
        ],
        [
          'Nuspręskite, kaip kiekviena dalis pateks į kontekstą: bus įrašyta į užklausą, surasta paieška kiekvienai užklausai ar gauta per įrankį.',
        ],
        [
          'Iš tikrų atvejų sudarykite nedidelį testų rinkinį ir paleiskite jį po kiekvieno konteksto pakeitimo.',
        ],
        [
          'Sistemas pirmiausia prijunkite tik skaitymui, viską registruokite žurnale, o veiksmams reikalaukite žmogaus patvirtinimo.',
        ],
      ],
    },
    { type: 'h2', id: 'kaip-galime-padeti', text: 'Kaip galime padėti' },
    {
      type: 'p',
      content: [
        'Kuriame individualius DI (AI) sprendimus įmonėms Lietuvoje ir ES: DI agentus ir automatizavimą, verslo procesų automatizavimą, dokumentų tikrinimą ir duomenų išgavimą, DI diegimą ir strategiją bei DI produktus. Taip pat teikiame programinės įrangos inžinerijos paslaugas, pavyzdžiui, kodo auditą, ne visu etatu dirbančio technologijų vadovo (angl. fractional CTO) pagalbą ir programinės įrangos kūrimą. Tinkamai parengtas kontekstas, įskaitant paiešką ir saugų sistemų prijungimą, yra esminė šio darbo dalis. Peržiūrėkite mūsų ',
        { link: 'individualius DI sprendimus', href: '/services/custom-ai-solutions' },
        ' arba ',
        { link: 'papasakokite apie savo užduotį', href: '/contact' },
        '.',
      ],
    },
  ],
  keyPoints: {
    heading: 'Svarbiausia',
    items: [
      'Konteksto inžinerija yra darbas, kurio metu parenkama, ką DI modelis mato atlikdamas užduotį: instrukcijas, pavyzdžius, dokumentus, duomenis iš jūsų sistemų ir įrankių rezultatus.',
      'Užklausų kūrimas (angl. prompt engineering) yra viena konteksto inžinerijos dalių: kuriant DI asistentus ir agentus, didžiąją darbo dalį sudaro likusio konteksto planavimas.',
      'Paieška (RAG) tinka dideliems, kintantiems ar ribotos prieigos dokumentams; Anthropic 2024 m. siūlė mažesnę nei maždaug 200 000 žetonų žinių bazę visą įdėti į užklausą.',
      'Jungdami DI per MCP, pradėkite nuo tik skaitymo prieigos ir kuo mažesnių teisių, o prieš kiekvieną siuntimą, mokėjimą, trynimą ar įrašų keitimą reikalaukite žmogaus patvirtinimo.',
      'Kiekvieno DI naudojamo dokumento turėkite vieną prižiūrimą versiją ir atsakingą asmenį: pasenusi kopija modeliui pasiūlo antrą, klaidingą atsakymą, kurį jis gali ir pasirinkti.',
    ],
  },
  faq: {
    heading: 'DUK',
    items: [
      {
        question: 'Kas yra konteksto inžinerija?',
        answer: 'Konteksto inžinerija yra darbas, kurio metu parenkama, ką DI modelis mato atlikdamas užduotį: instrukcijas, pavyzdžius, dokumentus, duomenis iš jūsų sistemų ir įrankių rezultatus. Tikslas yra rasti mažiausią tinkamos informacijos rinkinį, su kuriuo geras rezultatas labiausiai tikėtinas.',
      },
      {
        question: 'Ar konteksto inžinerija ir užklausų kūrimas yra tas pats?',
        answer: 'Ne. Užklausų kūrimas (angl. prompt engineering) yra prašymo formulavimas, o konteksto inžinerija apima viską, ką modelis tuo metu mato, įskaitant rastus dokumentus, pokalbio istoriją, įrankių aprašus ir naujausius duomenis iš sistemų. Gera užklausa yra tik viena gero konteksto dalis.',
      },
      {
        question: 'Ar didesnis konteksto langas panaikina konteksto inžinerijos poreikį?',
        answer: 'Ne. 2026 m. gruodžio duomenimis, kai kurie modeliai priima 1 mln. žetonų ar daugiau, tačiau Anthropic dokumentacijoje rašoma, kad didėjant žetonų skaičiui tikslumas ir gebėjimas rasti reikiamą informaciją prastėja, o Google nurodo, kad tikslumas krenta, kai vienoje ilgoje įvestyje reikia rasti daug atskirų faktų. Didelis langas suteikia vietos, bet nenusprendžia, kas svarbu.',
      },
      {
        question: 'Kokie yra pagrindiniai konteksto inžinerijos būdai?',
        answer: 'Ilgoms agentų užduotims svarbiausi būdai yra užrašų laikymas už konteksto lango ribų, tik kiekvienam žingsniui reikalingos informacijos atranka, konteksto suglaudinimas jį apibendrinant ir dalinių užduočių atskyrimas pagalbiniams agentams su atskirais konteksto langais. Kasdienėse verslo užduotyse pirmiausia svarbūs pagrindai: aiškios instrukcijos, keli geri pavyzdžiai ir viena prižiūrima kiekvieno dokumento versija.',
      },
      {
        question: 'Kada verslui reikia RAG?',
        answer: 'RAG (paieška papildytas generavimas) reikalingas, kai žinių bazė per didelė, kad visa tilptų į kontekstą, kai ji dažnai keičiasi arba kai jai taikomos prieigos taisyklės. Mažiems ir stabiliems dokumentų rinkiniams Anthropic 2024 m. siūlė kitą kelią: mažesnę nei maždaug 200 000 žetonų (apie 500 puslapių) žinių bazę visą įdėti į užklausą.',
      },
      {
        question: 'Ar saugu DI prijungti prie įmonės sistemų per MCP?',
        answer: 'Gali būti saugu, jei sąranka kruopščiai apgalvota. MCP specifikacijoje nurodyta, kad žmogus turėtų galėti atmesti įrankių iškvietimus, serveriai privalo tikrinti įvestis ir taikyti prieigos kontrolę, o DI programa turėtų prašyti patvirtinti jautrias operacijas ir registruoti įrankių naudojimą. Pradėkite nuo tik skaitymo prieigos ir kuo mažesnių teisių, o veiksmams reikalaukite žmogaus patvirtinimo.',
      },
    ],
  },
  sources: {
    heading: 'Šaltiniai',
    items: [
      {
        title: 'Effective context engineering for AI agents, Anthropic, 2025-09-29',
        url: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents',
      },
      {
        title: 'Context windows, Claude Platform dokumentacija, Anthropic, žiūrėta 2026-12-09',
        url: 'https://platform.claude.com/docs/en/build-with-claude/context-windows',
      },
      {
        title: 'Prompt engineering, OpenAI API dokumentacija, žiūrėta 2026-12-09',
        url: 'https://developers.openai.com/api/docs/guides/prompt-engineering',
      },
      {
        title: 'Long context, Gemini API dokumentacija, Google, žiūrėta 2026-12-09',
        url: 'https://aistudio.google.com/docs/long-context',
      },
      {
        title: 'Context Rot: How Increasing Input Tokens Impacts LLM Performance, Chroma (Hong, Troynikov, Huber), 2025-07-14',
        url: 'https://www.trychroma.com/research/context-rot',
      },
      {
        title: 'Lost in the Middle: How Language Models Use Long Contexts, Liu ir kt., Transactions of the ACL, 12 t., 2024',
        url: 'https://aclanthology.org/2024.tacl-1.9/',
      },
      {
        title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks, Lewis ir kt., NeurIPS 2020',
        url: 'https://arxiv.org/abs/2005.11401',
      },
      {
        title: 'Introducing Contextual Retrieval, Anthropic, 2024-09-19',
        url: 'https://www.anthropic.com/news/contextual-retrieval',
      },
      {
        title: 'Introducing the Model Context Protocol, Anthropic, 2024-11-25',
        url: 'https://www.anthropic.com/news/model-context-protocol',
      },
      {
        title: 'Linux Foundation Announces the Formation of the Agentic AI Foundation (AAIF), Linux Foundation, 2025-12-09',
        url: 'https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation',
      },
      {
        title: 'The 2026-07-28 Specification, Model Context Protocol tinklaraštis, 2026-07-28',
        url: 'https://blog.modelcontextprotocol.io/posts/2026-07-28/',
      },
      {
        title: 'Tools, Model Context Protocol specifikacija (versija 2026-07-28), žiūrėta 2026-12-09',
        url: 'https://modelcontextprotocol.io/specification/2026-07-28/server/tools',
      },
      {
        title: 'Agents Rule of Two: A Practical Approach to AI Agent Security, Meta AI, 2025-10-31',
        url: 'https://ai.meta.com/blog/practical-ai-agent-security/',
      },
      {
        title: 'Security-Focused Guide for AI Code Assistant Instructions, OpenSSF, 2025-08-01',
        url: 'https://best.openssf.org/Security-Focused-Guide-for-AI-Code-Assistant-Instructions',
      },
      {
        title: 'OWASP Top 10 for LLM Applications 2026 (projekto saugykla ir sąrašas), OWASP GenAI Security Project, 2026 m. rugpjūtis',
        url: 'https://github.com/GenAI-Security-Project/GenAI-LLM-Top10',
      },
      {
        title: 'LLM01:2026 Prompt Injection, OWASP GenAI Security Project, 2026 m. rugpjūtis',
        url: 'https://github.com/GenAI-Security-Project/GenAI-LLM-Top10/blob/main/2026/final/LLM01_PromptInjection.md',
      },
      {
        title: 'LLM08:2026 Hidden Context Exposure, OWASP GenAI Security Project, 2026 m. rugpjūtis',
        url: 'https://github.com/GenAI-Security-Project/GenAI-LLM-Top10/blob/main/2026/final/LLM08_HiddenContextExposure.md',
      },
      {
        title: 'LLM01:2025 Prompt Injection, OWASP GenAI Security Project, žiūrėta 2026-12-09',
        url: 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/',
      },
      {
        title: 'Reglamentas (ES) 2016/679 (BDAR), 5 straipsnio 1 dalies c punktas, Europos Sąjungos oficialusis leidinys, 2016-05-04',
        url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
      },
      {
        title: 'Context Engineering, LangChain, 2025-07-02',
        url: 'https://www.langchain.com/blog/context-engineering-for-agents',
      },
      {
        title: 'Context engineering, Technology Radar, Thoughtworks, 2026 m. balandis',
        url: 'https://www.thoughtworks.com/radar/techniques/context-engineering',
      },
      {
        title: 'Progressive context disclosure, Technology Radar, Thoughtworks, 2026 m. lapkritis',
        url: 'https://www.thoughtworks.com/radar/techniques/progressive-context-disclosure',
      },
    ],
  },
};

export default content;
