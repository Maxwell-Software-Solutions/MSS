import type { AiPostContent } from '../../types';

/**
 * Lithuanian text of /blog/ai-business-process-automation?lang=lt, converted word for word on 10 Dec 2026 from the
 * fact-checked, native-reviewed Markdown marketing/seo-2026-12/content/posts/ai-business-process-automation/lt.md.
 * One change: the link to /services points at /services/process-automation, the matching service page.
 * Not in the Markdown: `keyPoints` (added 11 Dec 2026): main answers from this text that "In short" does not give.
 * On 17 Dec 2026 the Eurostat figures moved to survey year 2026 (checked by adoption-data.test.ts against the saved
 * tables); the H2 id of that section stays, so links to it keep working.
 */
const content: AiPostContent = {
  lang: 'lt',
  title: 'Verslo procesų automatizavimas su DI: ką automatizuoti pirmiausia',
  intro: [
    [
      'Verslo procesų automatizavimą dirbtiniu intelektu (DI) geriausia pradėti nuo dažno, pasikartojančio biuro darbo su tekstu: duomenų išgavimo iš dokumentų, el. laiškų ir užklausų rūšiavimo, duomenų perkėlimo tarp sistemų, atsakymų klientams juodraščių ir periodinių ataskaitų rengimo. Geram pirmajam projektui reikia trijų dalykų: vieno proceso, kuriame aišku, koks rezultatas teisingas, išmatuotų pradinių rodiklių ir žmogaus, kuris tvirtina viską, kas rizikinga. Toliau paaiškiname, kaip praktiškai vyksta verslo procesų automatizavimas su DI, kaip įvertinti rezultatą ir kur kontrolę turi išlaikyti žmonės.',
    ],
  ],
  summary: {
    label: 'Trumpai',
    items: [
      [
        'Pradėkite nuo vieno dažno proceso, kuriame klaidas lengva pastebėti, o DI naudokite tik tiems žingsniams, kuriuose reikia skaityti ar rašyti.',
      ],
      [
        'Pirmiausia užfiksuokite pradinius rodiklius, o po bandomojo projekto palyginkite laiką, klaidas ir apdorojimo trukmę.',
      ],
      [
        'Viską, ką sunku atšaukti, tvirtina žmogus: mokėjimus, pinigų grąžinimus, sutartis ir žinutes klientams.',
      ],
      [
        'Gaunamus el. laiškus ir dokumentus laikykite nepatikima įvestimi, o juos skaitančiam DI žingsniui neleiskite siųsti, mokėti ar trinti.',
      ],
      [
        'Eurostato duomenimis, 2026 m. DI naudojo 34,7 proc. Lietuvos įmonių, turinčių 10 ar daugiau darbuotojų, o visos ES rodiklis buvo 32,5 proc.',
      ],
    ],
  },
  body: [
    {
      type: 'h2',
      id: 'kas-yra-verslo-procesu-automatizavimas-su-di',
      text: 'Kas yra verslo procesų automatizavimas su DI?',
    },
    {
      type: 'p',
      content: [
        'Verslo procesų automatizavimas su DI reiškia, kad DI modeliai atlieka tuos žingsnius, kuriuose reikia skaityti ar rašyti: pavyzdžiui, supranta el. laišką, išrenka laukus iš PDF failo ar parengia atsakymo juodraštį. Likusius fiksuotus žingsnius atlieka įprasta programinė įranga: gauna failus, taiko patikros taisykles, įrašo duomenis į jūsų sistemas ir prašo patvirtinimo. Didieji kalbos modeliai (LLM) gali susitvarkyti su daugeliu nukrypimų, dėl kurių taisyklėmis grindžiamas automatizavimas sutrinka, pavyzdžiui, su nauju sąskaitos faktūros išdėstymu ar savais žodžiais parašyta kliento užklausa.',
      ],
    },
    {
      type: 'p',
      content: [
        'Bendrovė Anthropic skiria darbo eigas (angl. workflows), kuriose modeliai ir įrankiai vykdo iš anksto kode numatytus žingsnius, ir agentus, kuriuose modelis pats sprendžia, kokius žingsnius atlikti ir kokius įrankius naudoti. Jos teigimu, agentai tinka atviro pobūdžio užduotims, kai sunku iš anksto numatyti, kiek žingsnių prireiks. Pirmajam projektui dažniausiai labiau tinka darbo eiga, nes kiekvienas jos žingsnis yra žinomas, jį galima išbandyti ir lengva registruoti. Kada geriau rinktis agentą, aiškiname ',
        { link: 'straipsnyje apie DI agentus verslui', href: '/blog/ai-agents-for-business' },
        '.',
      ],
    },
    {
      type: 'h2',
      id: 'di-naudojimas-es-ir-lietuvos-imonese-2026-m-gruodzio-duomenimis',
      text: 'DI naudojimas ES ir Lietuvos įmonėse 2026 m.',
    },
    {
      type: 'p',
      content: [
        'Eurostato duomenimis, 2026 m. bent vieną DI technologiją naudojo 32,5 proc. ES įmonių, turinčių 10 ar daugiau darbuotojų (nefinansiniuose verslo sektoriuose), o 2025 m. tokių buvo 19,9 proc. Lietuvoje šis rodiklis per metus išaugo nuo 21,3 iki 34,7 proc., t. y. 13,4 procentinio punkto. Tarp 27 ES šalių Lietuva yra vienuolikta, o jos pranašumas prieš ES yra ties tyrimo paklaidos riba.',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Pagal įmonės dydį:' },
          ' DI naudojo 28,8 proc. mažų ES įmonių (nuo 10 iki 49 darbuotojų), 46,4 proc. vidutinių (nuo 50 iki 249) ir 70,8 proc. didelių (250 ir daugiau). Lietuvoje šie skaičiai buvo atitinkamai 30,8; 46,7 ir 71,6 proc.',
        ],
        [
          { strong: 'Pagal paskirtį:' },
          ' dažniausiai naudota DI technologija buvo rašytinės kalbos analizė, kurią taikė 20,7 proc. ES įmonių. DI naudojančios ES įmonės jį dažniausiai pasitelkė rinkodarai ar pardavimams (41,2 proc.) ir verslo administravimo procesams ar valdymui organizuoti (40,0 proc.).',
        ],
        [
          { strong: 'Kliūtys:' },
          ' iš ES įmonių, kurios svarstė galimybę naudoti DI, bet jo nenaudojo, 67,4 proc. nurodė reikiamos kompetencijos trūkumą, 55,0 proc. išsakė susirūpinimą dėl duomenų apsaugos ar privatumo, o 54,4 proc. minėjo neaiškias teisines pasekmes.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Taigi DI dažniausiai naudojamas tekstui analizuoti, o jo diegimą labiausiai stabdo kompetencijos trūkumas, teisinis neaiškumas ir duomenų apsaugos klausimai. Nedidelis pirmasis projektas su aiškiomis duomenų ir patvirtinimų taisyklėmis leidžia komandai įgyti įgūdžių ir viename procese išspręsti teisinius bei duomenų klausimus, prieš plečiant sprendimą.',
      ],
    },
    {
      type: 'p',
      content: [
        'Šio skyriaus skaičiai pateikiami pagal 2026 m. gruodžio 15 d. paskelbtas Eurostato lenteles isoc_e_aits, isoc_e_aips ir isoc_e_airnus. Klausimai apie DI paskirtį ir kliūtis buvo neprivalomi, todėl šie ES rodikliai apima tik duomenis pateikusias šalis. Eurostato pranešime du iš šių ES rodiklių yra 0,1 punkto didesni: 2025 m. bendras rodiklis 20,0 proc., o 2026 m. rašytinės kalbos analizės rodiklis 20,8 proc. Daugiau apie Lietuvą rasite straipsnyje apie ',
        { link: 'DI naudojimą Lietuvos įmonėse', href: '/blog/ai-adoption-lithuania' },
        '.',
      ],
    },
    {
      type: 'h2',
      id: 'kuriuos-procesus-pirmiausia-automatizuoti-su-di',
      text: 'Kuriuos procesus pirmiausia automatizuoti su DI',
    },
    {
      type: 'p',
      content: [
        'Šios penkios sritys paprastai gerai tinka pirmiesiems projektams: užduotys jose dažnai kartojasi, yra susijusios su tekstu ir lengvai patikrinamos.',
      ],
    },
    { type: 'h3', id: 'dokumentai-ir-duomenu-isgavimas', text: 'Dokumentai ir duomenų išgavimas' },
    {
      type: 'p',
      content: [
        'DI perskaito sąskaitas faktūras, pirkimo užsakymus, sutartis ir formas, o reikiamus laukus (tiekėją, datas, sumas, prekių ar paslaugų eilutes, sutarties sąlygas) pateikia iš anksto nustatytu formatu. Jis taip pat gali patikrinti dokumentus pagal jūsų taisykles, pavyzdžiui, ar sąskaita faktūra atitinka pirkimo užsakymą. Patikros taisyklės (pavyzdžiui, eilučių sumos turi sutapti su bendra suma, o tiekėjas turi būti jūsų sistemoje) padeda aptikti akivaizdžias duomenų išgavimo klaidas. Visi neaiškūs atvejai perduodami žmogui.',
      ],
    },
    { type: 'h3', id: 'el-laisku-ir-uzklausu-rusiavimas', text: 'El. laiškų ir užklausų rūšiavimas' },
    {
      type: 'p',
      content: [
        'DI perskaito kiekvieną bendros pašto dėžutės laišką, priskiria jam kategoriją (užsakymas, skundas, klausimas dėl sąskaitos, šlamštas), išrenka svarbiausius duomenis (klientą, užsakymo numerį, skubumą) ir nukreipia laišką į reikiamą eilę. Gaunamus laiškus laikykite nepatikima įvestimi. OWASP aprašo netiesioginę įvesties manipuliaciją (angl. indirect prompt injection): išoriniame turinyje, pavyzdžiui, tinklalapiuose ar failuose, paslėpti nurodymai pakreipia modelio veiksmus. 2026 m. OWASP LLM Top 10 sąraše įvesties manipuliacija tebėra pirmoje vietoje.',
      ],
    },
    {
      type: 'p',
      content: [
        'Bendrovės Meta agentų „dviejų taisyklėje“ (angl. Agents Rule of Two) pavyzdžiu pasirinktas būtent el. pašto asistentas. Pagal šią taisyklę, kol įvesties manipuliacijos negalima patikimai aptikti, agentas vienoje sesijoje neturėtų derinti visų trijų savybių: nepatikimos įvesties apdorojimo, prieigos prie jautrių sistemų ar privačių duomenų ir galimybės ką nors keisti ar bendrauti su išore. Jei užduočiai reikia visų trijų, būtina priežiūra, pavyzdžiui, žmogaus patvirtinimas. Todėl rūšiavimo žingsnis tegu tik skaito, žymi ir nukreipia laiškus, o siuntimui, mokėjimams ir įrašų keitimui taikykite atskiras patikras arba žmogaus patvirtinimą.',
      ],
    },
    { type: 'h3', id: 'duomenu-perkelimas-tarp-sistemu', text: 'Duomenų perkėlimas tarp sistemų' },
    {
      type: 'p',
      content: [
        'DI paverčia el. laiškus, PDF failus ir skaičiuokles struktūrizuotais įrašais jūsų ERP, CRM ar buhalterinės apskaitos sistemai. Jei abi sistemos turi API, įprastas integracijos kodas bus paprastesnis ir labiau nuspėjamas, todėl modelį naudokite tik ten, kur duomenys netvarkingi ar nevienodo formato. Kiekvieną įrašą patikrinkite prieš išsaugodami, o kiekvieną pakeitimą registruokite, kad galėtumėte jį atsekti ir atšaukti.',
      ],
    },
    { type: 'h3', id: 'atsakymu-klientams-juodrasciai', text: 'Atsakymų klientams juodraščiai' },
    {
      type: 'p',
      content: [
        'DI parengia atsakymų juodraščius pagal jūsų pagalbos straipsnius, taisykles ir užsakymų duomenis, apibendrina ilgas kreipinių istorijas ir verčia tekstus, pavyzdžiui, iš lietuvių kalbos į anglų. Juodraštį pataiso ir išsiunčia žmogus. Recenzuotame tyrime, kuriame dalyvavo 5172 klientų aptarnavimo darbuotojai, galimybė naudotis DI asistentu vidutiniškai 15 proc. padidino per valandą išsprendžiamų kreipinių skaičių. Daugiausia naudos gavo mažiau patyrę darbuotojai, o patyrusiausių darbo kokybė šiek tiek suprastėjo. Tai dar viena priežastis palikti žmogui sprendimą, kas siunčiama klientui.',
      ],
    },
    { type: 'h3', id: 'ataskaitos', text: 'Ataskaitos' },
    {
      type: 'p',
      content: [
        'DI iš rodiklių ir pastabų parengia savaitės suvestines ir ataskaitas vadovybei, kuriose paaiškinama, kas pasikeitė. Rodiklius iš duomenų bazės gaukite įprastomis užklausomis, o modeliui leiskite parašyti tik juos paaiškinantį tekstą, kad jis pats nieko neskaičiuotų ir neišgalvotų skaičių. Prieš išplatinant ataskaitą, ją peržiūri atsakingas darbuotojas.',
      ],
    },
    {
      type: 'h2',
      id: 'pavyzdys-tiekeju-saskaitu-fakturu-automatizavimas-su-di',
      text: 'Pavyzdys: tiekėjų sąskaitų faktūrų automatizavimas su DI',
    },
    {
      type: 'p',
      content: [
        'Štai kaip visos dalys dera tarpusavyje tiekėjų sąskaitų faktūrų procese, kuris dažnai tinka pirmajam projektui. DI naudojamas tik dviejuose žingsniuose, o visa kita atlieka įprasta programinė įranga ir žmonės.',
      ],
    },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Gavimas:' },
          ' sąskaitos faktūros gaunamos el. paštu arba įkeliamos ir išsaugomos, kiekvienai suteikiant unikalų identifikatorių.',
        ],
        [
          { strong: 'Duomenų išgavimas (DI):' },
          ' modelis iš anksto nustatytu formatu pateikia tiekėją, sąskaitos numerį, datas, sumas, PVM ir eilutes. Jam nurodyta lauką palikti tuščią, o ne spėlioti, todėl trūkstami duomenys užkliūva patikroje.',
        ],
        [
          { strong: 'Susiejimas (DI ir taisyklės):' },
          ' sistema suranda tiekėją ir pirkimo užsakymą, o modelis padeda susieti eilutes, kurios sąskaitoje ir užsakyme pavadintos skirtingai.',
        ],
        [
          { strong: 'Patikra (taisyklės):' },
          ' tikrinama, ar eilučių sumos sutampa su bendra suma, ar ta pati sąskaita faktūra nebuvo užregistruota anksčiau ir ar sumos atitinka užsakymą jūsų nustatytos leistinos paklaidos ribose.',
        ],
        [
          { strong: 'Nukreipimas:' },
          ' visas patikras praėjusios sąskaitos faktūros perduodamos į apskaitos sistemą kaip juodraščiai, o kitos patenka į išimčių eilę su nurodyta priežastimi.',
        ],
        [
          { strong: 'Patvirtinimas (žmogus):' },
          ' mokėjimą, kaip ir anksčiau, tvirtina konkretus atsakingas žmogus.',
        ],
        [
          { strong: 'Registravimas:' },
          ' kiekvienas duomenų išgavimas, pataisymas ir patvirtinimas užregistruojamas, todėl turėsite duomenų bandomajam projektui įvertinti.',
        ],
      ],
    },
    { type: 'h2', id: 'kaip-pasirinkti-pirmaji-procesa', text: 'Kaip pasirinkti pirmąjį procesą' },
    { type: 'p', content: ['Rinkitės procesą, kuris atitinka daugumą šių kriterijų:'] },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Apimtis:' },
          ' procesas vyksta kasdien ar kas savaitę, todėl sutaupytos minutės kaupiasi.',
        ],
        [
          { strong: 'Aiškus teisingas atsakymas:' },
          ' du kvalifikuoti darbuotojai dažniausiai gautų tą patį rezultatą.',
        ],
        [
          { strong: 'Lengva patikrinti ir ištaisyti:' },
          ' žmogus gali greitai įsitikinti, ar rezultatas teisingas, o klaidas nesunku atitaisyti.',
        ],
        [
          { strong: 'Proceso savininkas:' },
          ' yra žmogus, kuris šiandien atsako už procesą ir nori jį patobulinti.',
        ],
        [
          { strong: 'Nusistovėjęs procesas:' },
          ' žmonės jį jau atlieka vienodai. Jei ne, prieš automatizuodami susitarkite, kaip procesas turi vykti.',
        ],
        [
          { strong: 'Mažai asmens duomenų:' },
          ' pirmajame projekte kils mažiau klausimų dėl Bendrojo duomenų apsaugos reglamento (BDAR).',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Nepradėkite nuo sprendimų dėl žmonių. ES Dirbtinio intelekto akto (DI akto) III priede didelės rizikos sistemomis laikomos DI sistemos, naudojamos darbuotojų atrankai ir kitiems su įdarbinimu susijusiems sprendimams priimti, pavyzdžiui, gyvenimo aprašymus rūšiuojanti programinė įranga. Pagal 2026 m. liepą priimtą Reglamentą (ES) 2026/1744, kuriuo iš dalies pakeistas DI aktas, didelės rizikos reikalavimai III priedo sistemoms bus taikomi nuo 2027 m. gruodžio 2 d. (2026 m. gruodžio duomenimis).',
      ],
    },
    {
      type: 'p',
      content: [
        'Tada sukurkite mažiausią veikiančią versiją. Anthropic pataria „ieškoti kuo paprastesnio sprendimo ir sudėtingumą didinti tik tada, kai to reikia“, o OpenAI vadove apie agentų kūrimą rašoma: „Pradėkite nedideliu mastu, išbandykite su realiais naudotojais ir galimybes plėskite palaipsniui“.',
      ],
    },
    { type: 'h2', id: 'kaip-ivertinti-rezultatus', text: 'Kaip įvertinti rezultatus' },
    {
      type: 'p',
      content: [
        'Prieš ką nors keisdami, užfiksuokite pradinius rodiklius, o po bandomojo projekto palyginkite tuos pačius skaičius:',
      ],
    },
    {
      type: 'ul',
      items: [
        [{ strong: 'Žmogaus laikas vienam atvejui,' }, ' įskaitant laiką, skirtą DI rezultatams tikrinti.'],
        [{ strong: 'Apdorojimo trukmė' }, ' nuo gavimo iki atlikimo.'],
        [
          { strong: 'Taisymų dažnis:' },
          ' kaip dažnai žmonės keičia DI rezultatą ir kiek klaidų vis tiek praslysta.',
        ],
        [{ strong: 'Išimčių dalis:' }, ' kokia atvejų dalis perduodama žmogui.'],
      ],
    },
    {
      type: 'p',
      content: [
        'Panašų patarimą programinės įrangos kūrimo komandoms pateikia Google DORA tyrėjai savo 2026 m. ataskaitoje apie DI investicijų grąžą: išmatuokite pradinius rodiklius, tikėkitės „J kreivės“ (laikino produktyvumo nuosmukio ir nestabilumo laikotarpio diegimo pradžioje) ir įskaičiuokite „patikros mokestį“ (angl. verification tax), t. y. laiką, kurį programuotojai skiria DI rezultatams peržiūrėti. Tą pačią logiką taikome ir verslo procesams: patikrai skirtą laiką įskaičiuokite į sąnaudas, o bandomąjį projektą vykdykite pakankamai ilgai, kad praeitų pradinis prisitaikymo laikotarpis.',
      ],
    },
    {
      type: 'p',
      content: [
        'Verslo tikslus nustatykite dar prieš bandomąjį projektą, pavyzdžiui, kiek valandų per mėnesį norite sutaupyti ar kiek sutrumpinti apdorojimo trukmę, nes atskirų žmonių sutaupytas laikas savaime neatsispindi įmonės rezultatuose. McKinsey 2026 m. apklausos „The State of AI“ duomenimis, 80 proc. respondentų teigė, kad DI padidino jų asmeninį produktyvumą, tačiau tik 37 proc. nurodė, kad DI prisidėjo prie jų organizacijos EBIT (pelno prieš palūkanas ir mokesčius). Ši dalis beveik nepakito, palyginti su ankstesniais metais.',
      ],
    },
    { type: 'h2', id: 'kur-kontrole-turi-islaikyti-zmones', text: 'Kur kontrolę turi išlaikyti žmonės' },
    {
      type: 'p',
      content: [
        'Tegu DI skaito, rūšiuoja ir rengia juodraščius, o kiekvieną žingsnį, kurį sunku atšaukti arba kuris susijęs su pinigais, klientais, sutartimis ar asmens duomenimis, tvirtina konkretus atsakingas žmogus. Toks principas vadinamas žmogaus dalyvavimu procese.',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Rizikingus žingsnius tegu tvirtina žmogus.' },
          ' OpenAI vadove apie agentų kūrimą rašoma, kad jautriems, negrįžtamiems ar didelės svarbos veiksmams, pavyzdžiui, užsakymų atšaukimui, didelių sumų grąžinimui ar mokėjimams, turėtų būti taikoma žmogaus atliekama priežiūra, kol išaugs pasitikėjimas agento patikimumu. Vadove taip pat patariama atvejį perduoti žmogui, kai sistema viršija nustatytas ribas, pavyzdžiui, po pakartotinių nesėkmingų bandymų.',
        ],
        [
          { strong: 'Patvirtinimai: nedaug, bet prasmingi.' },
          ' Bendrovės Microsoft DI raudonoji komanda tikrina sistemų saugumą imituodama atakas. Metus testavusi jau veikiančias agentines DI sistemas, ji nustatė, kad nuosekliausiai išnaudojama silpnoji vieta buvo žmogaus patvirtinimo apėjimas, pavyzdžiui, pasitelkiant patvirtinimų nuovargį. Komanda rekomenduoja patvirtinimo reikalavimus nustatyti pagal tai, ar veiksmą galima atšaukti ir kiek žalos jis gali padaryti. Patvirtinimo prašykite tik ten, kur klaida iš tiesų turėtų reikšmės, kitus veiksmus registruokite, o neaiškius atvejus siųskite į išimčių eilę, užuot leidę sistemai spėlioti.',
        ],
        [
          { strong: 'Tinkamai tvarkykite asmens duomenis.' },
          ' Sąskaitose faktūrose ir el. laiškuose dažnai būna asmens duomenų, todėl taikomas BDAR: reikia teisinio pagrindo, tvarkyti galima tik užduočiai būtinus duomenis (duomenų kiekio mažinimo principas), o prieš tvarkymą, kuris greičiausiai keltų didelį pavojų, gali tekti atlikti ',
          { link: 'poveikio duomenų apsaugai vertinimą (angl. DPIA)', href: '/ai-glossary#dpia' },
          '. Daugiau rasite straipsnyje apie ',
          { link: 'duomenų saugumą naudojant DI', href: '/blog/data-security-for-ai' },
          '.',
        ],
        [
          { strong: 'Mokykite DI naudojančius žmones.' },
          ' 2024 m. pabaigoje atliktoje Ekonominio bendradarbiavimo ir plėtros organizacijos (EBPO) apklausoje, kurioje dalyvavo daugiau nei 5000 mažų ir vidutinių įmonių iš septynių EBPO šalių, ne daugiau kaip trečdalis generatyvinį DI naudojančių įmonių mokė darbuotojus ar nustatė vidaus gaires. Lietuvoje Nacionalinis kibernetinio saugumo centras (NKSC) 2025 m. lapkritį paskelbė praktines rekomendacijas, kaip organizacijoje saugiai naudoti DI sprendimus. Daugiau patarimų rasite straipsnyje apie ',
          { link: 'darbą su DI', href: '/blog/working-with-ai' },
          '.',
        ],
        [
          { strong: 'Pasirūpinkite darbuotojų raštingumu DI srityje.' },
          ' DI aktas, iš dalies pakeistas 2026 m. liepą, įpareigoja DI sistemų tiekėjus ir diegėjus imtis priemonių, kurios padėtų jų darbuotojams ugdyti raštingumą DI srityje. Ši pareiga taikoma nuo 2025 m. vasario 2 d. Europos Komisija nurodo, kad ji taikoma ir įmonėms, kurių darbuotojai DI įrankius tik naudoja, pavyzdžiui, ChatGPT reklamos tekstams rašyti ar vertimams. Jokio sertifikato ar konkretaus lygio nereikalaujama, o surengtų mokymų apskaitą galite vesti vidaus dokumentuose.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'kaip-automatizuoti-verslo-procesus-su-di-zingsnis-po-zingsnio',
      text: 'Kaip automatizuoti verslo procesus su DI: žingsnis po žingsnio',
    },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Surašykite pasikartojančias užduotis' },
          ' ir prie kiekvienos nurodykite, kaip dažnai ji atliekama ir kiek laiko užtrunka vienas atvejis.',
        ],
        [
          { strong: 'Įvertinkite jas' },
          ' pagal anksčiau aprašytus kriterijus ir pasirinkite vieną procesą su vienu savininku.',
        ],
        [
          { strong: 'Aprašykite procesą' },
          ' taip, kaip jis vyksta šiandien, įskaitant išimtis ir patvirtinimus.',
        ],
        [{ strong: 'Kelias savaites fiksuokite pradinius rodiklius.' }],
        [
          { strong: 'Nustatykite duomenų taisykles:' },
          ' kuris įrankis patvirtintas, kokius duomenis leidžiama naudoti, kur jie tvarkomi ir ar reikia poveikio duomenų apsaugai vertinimo.',
        ],
        [
          { strong: 'Sukurkite darbo eigą:' },
          ' fiksuoti žingsniai, DI tik ten, kur jo reikia, patikros taisyklės ir išimčių eilė.',
        ],
        [
          { strong: 'Išbandykite lygiagrečiai, vadinamuoju šešėliniu režimu:' },
          ' sistema teikia pasiūlymus, žmonės dirba kaip įprasta, o jūs palyginate rezultatus.',
        ],
        [
          { strong: 'Vykdykite bandomąjį projektą realiomis sąlygomis' },
          ', kai patvirtinimai jau veikia, ir tada nuspręskite: plėsti, koreguoti ar sustabdyti.',
        ],
      ],
    },
    { type: 'h2', id: 'kaip-galime-padeti', text: 'Kaip galime padėti' },
    {
      type: 'p',
      content: [
        'Maxwell Software Solutions kuria individualius DI sprendimus (dar vadinamus AI sprendimais) įmonėms Lietuvoje ir ES: verslo procesų automatizavimą, DI agentus ir automatizavimą, dokumentų tikrinimą ir duomenų išgavimą, DI diegimą ir strategiją bei DI produktus. Taip pat teikiame programinės įrangos inžinerijos paslaugas: kodo auditą, ne visu etatu dirbančio technologijų vadovo (CTO) pagalbą ir programinės įrangos kūrimą. Peržiūrėkite mūsų ',
        { link: 'verslo procesų automatizavimo paslaugą', href: '/services/process-automation' },
        ' arba ',
        { link: 'susisiekite su mumis', href: '/contact' },
        ', kad kartu aptartume jūsų pirmąjį automatizuojamą procesą.',
      ],
    },
  ],
  keyPoints: {
    heading: 'Svarbiausia',
    items: [
      'Pirmajam automatizavimui su DI tinka procesas, kuris vyksta dažnai, turi aiškų teisingą atsakymą ir savininką, yra lengvai patikrinamas ir apima mažai asmens duomenų.',
      'Pirmajam DI automatizavimo projektui dažniausiai labiau tinka darbo eiga nei agentas, nes kiekvienas jos žingsnis yra žinomas, jį galima išbandyti ir lengva registruoti.',
      'Tiekėjų sąskaitų faktūrų procese DI gali prireikti tik dviejuose žingsniuose (duomenų išgavimas ir eilučių susiejimas), o visa kita atlieka įprasta programinė įranga ir žmonės.',
      'Prieš bandomąjį projektą nustatykite verslo tikslus: McKinsey 2026 m. apklausoje DI naudą asmeniniam produktyvumui nurodė 80 proc. respondentų, o indėlį į EBIT tik 37 proc.',
      'DI automatizavimo nepradėkite nuo sprendimų dėl žmonių: DI akto didelės rizikos reikalavimai, pavyzdžiui, gyvenimo aprašymų rūšiavimui, bus taikomi nuo 2027 m. gruodžio 2 d.',
    ],
  },
  faq: {
    heading: 'DUK',
    items: [
      {
        question: 'Kuriuos verslo procesus pirmiausia automatizuoti su DI?',
        answer: 'Pradėkite nuo dažno, daug darbo su tekstu reikalaujančio proceso, kurio rezultatą žmogus gali greitai patikrinti, o klaidą nebrangu ištaisyti. Tinka duomenų išgavimas iš sąskaitų faktūrų, gaunamų el. laiškų ir užklausų rūšiavimas, duomenų perkėlimas tarp sistemų, atsakymų klientams juodraščių rengimas ir periodinių ataskaitų rašymas.',
      },
      {
        question: 'Ką rinktis: DI agentą ar iš anksto nustatytą darbo eigą?',
        answer: 'Pirmajam projektui dažniausiai tinka iš anksto nustatyta darbo eiga: žinomus žingsnius atlieka įprasta programinė įranga, o DI tenka tik skaitymas ir rašymas. Bendrovės Anthropic teigimu, agentai, kurie patys sprendžia, kokius žingsnius atlikti ir kokius įrankius naudoti, tinka atviro pobūdžio užduotims, kai sunku numatyti, kiek žingsnių prireiks.',
      },
      {
        question: 'Kaip įvertinti, ar automatizavimas su DI veikia?',
        answer: 'Pirmiausia užfiksuokite pradinius rodiklius: žmogaus laiką vienam atvejui, apdorojimo trukmę, taisymų dažnį ir išimčių dalį. Bandomajame projekte naudokite realius atvejus, palyginkite tuos pačius rodiklius ir įskaičiuokite laiką, kurį žmonės skiria DI rezultatams tikrinti. Numatykite, kad produktyvumas laikinai sumažės, kol komanda prisitaikys.',
      },
      {
        question: 'Kuriuos žingsnius vis tiek turėtų tvirtinti žmonės?',
        answer: 'Kiekvieną žingsnį, kurį sunku atšaukti arba kuris susijęs su pinigais, klientais, sutartimis ar asmens duomenimis, pavyzdžiui, mokėjimus, pinigų grąžinimus, užsakymų atšaukimus ir žinutes klientams. Leiskite DI skaityti, rūšiuoti ir rengti juodraščius, o neaiškius atvejus perduokite žmogui.',
      },
      {
        question: 'Kiek ES ir Lietuvos įmonių naudoja DI?',
        answer: 'Eurostato duomenimis, 2026 m. bent vieną DI technologiją naudojo 32,5 proc. ES įmonių, turinčių 10 ar daugiau darbuotojų (2025 m. 19,9 proc.). Lietuvoje šis rodiklis siekė 34,7 proc. (2025 m. 21,3 proc.), o pranašumas prieš ES yra ties tyrimo paklaidos riba.',
      },
    ],
  },
  sources: {
    heading: 'Šaltiniai',
    items: [
      {
        title: '1 in 3 EU businesses used AI in 2026, Eurostatas, 2026 m. gruodžio 15 d.',
        url: 'https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20261215-2',
      },
      {
        title: 'Enterprises using AI technologies, by type of AI technology and size class (isoc_e_aits), Eurostatas, atnaujinta 2026 m. gruodžio 15 d.',
        url: 'https://ec.europa.eu/eurostat/databrowser/view/isoc_e_aits/default/table',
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
        title: 'Use of artificial intelligence in enterprises, Eurostat Statistics Explained, duomenys išgauti 2026 m. gruodį',
        url: 'https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Use_of_artificial_intelligence_in_enterprises',
      },
      {
        title: 'Building effective agents, Anthropic, 2024 m. gruodžio 19 d.',
        url: 'https://www.anthropic.com/engineering/building-effective-agents',
      },
      {
        title: 'A practical guide to building agents, OpenAI, 2025 m. balandis',
        url: 'https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf',
      },
      {
        title: 'LLM01:2025 Prompt Injection, OWASP GenAI Security Project, žiūrėta 2026 m. gruodį',
        url: 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/',
      },
      {
        title: 'OWASP GenAI LLM Top 10 2026, OWASP GenAI Security Project, 2026 m. rugpjūtis',
        url: 'https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/',
      },
      {
        title: 'GenAI LLM Top 10 repository (2026 m. reitingas), OWASP GenAI Security Project, GitHub',
        url: 'https://github.com/GenAI-Security-Project/GenAI-LLM-Top10',
      },
      {
        title: 'Agents Rule of Two: A Practical Approach to AI Agent Security, Meta AI, 2025 m. spalio 31 d.',
        url: 'https://ai.meta.com/blog/practical-ai-agent-security/',
      },
      {
        title: 'Generative AI at Work, Brynjolfsson, Li ir Raymond, Quarterly Journal of Economics, 2025 m.',
        url: 'https://doi.org/10.1093/qje/qjae044',
      },
      {
        title: 'ROI of AI-assisted Software Development, DORA (Google Cloud), 2026 m. (2026.1 versija)',
        url: 'https://services.google.com/fh/files/misc/dora-roi-of-ai-assisted-software-development-2026.pdf',
      },
      {
        title: 'The state of AI in 2026: On the road to ROI, McKinsey & Company, 2026 m. rugpjūtis',
        url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai',
      },
      {
        title: 'Updating the taxonomy of failure modes in agentic AI systems: What a year of red teaming taught us, Microsoft Security Blog, 2026 m. birželio 4 d.',
        url: 'https://www.microsoft.com/en-us/security/blog/2026/06/04/updating-taxonomy-failure-modes-agentic-ai-systems-year-red-teaming-taught-us/',
      },
      {
        title: 'Reglamentas (ES) 2016/679 (Bendrasis duomenų apsaugos reglamentas), Europos Sąjungos oficialusis leidinys, 2016 m. gegužės 4 d.',
        url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
      },
      {
        title: 'AI Act, Europos Komisija, atnaujinta 2026 m. lapkričio 27 d.',
        url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai',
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
        title: 'Generative AI and the SME Workforce, OECD Publishing, 2025 m.',
        url: 'https://www.oecd.org/en/publications/generative-ai-and-the-sme-workforce_2d08b99d-en.html',
      },
      {
        title: 'Rekomendacijos saugiam dirbtinio intelekto (DI) sprendimų naudojimui organizacijoje, Nacionalinis kibernetinio saugumo centras (NKSC), 2025 m. lapkritis',
        url: 'https://www.nksc.lt/doc/biuleteniai/R7-leidinys.pdf',
      },
    ],
  },
};

export default content;
