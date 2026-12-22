import type { AiPostContent } from '../../types';

/**
 * Lithuanian text of /blog/ai-use-policy?lang=lt, written first on 17 Dec 2026 and revised the same day after a legal
 * and an editorial review; the English version says the same. The legal statements were read on 17 Dec 2026 in the
 * official texts listed under `sources`; where the page gives our reading of the law, it says so. The text to copy
 * runs from the H3 to the next H2: numbered paragraphs (the numbers survive a plain-text paste), no links and no
 * references. policy-docx.ts builds the Word file from the same blocks.
 * On 22 Dec 2026: links to the AI Act post ("Mokymai") and the AI tool choice post ("Patikrinkite tiekėjo sąlygas").
 */
const content: AiPostContent = {
  lang: 'lt',
  title: 'Dirbtinio intelekto naudojimo tvarka įmonėje: tekstas, kurį galite pritaikyti',
  intro: [
    [
      'Dirbtinio intelekto (DI) naudojimo tvarka yra trumpas vidaus dokumentas, kuriame įmonė nurodo, kokius DI įrankius darbe galima naudoti, kokius duomenis į juos galima kelti, kas tikrina rezultatus, ką sprendžia tik žmogus ir kam pranešti suklydus. Paprastai pakanka vieno ar dviejų puslapių. Toliau rasite ',
      { link: 'visą tekstą su pavyzdžiais', href: '/blog/ai-use-policy#dirbtinio-intelekto-naudojimo-tvarkos-aprasas' },
      ', kurį galite nusikopijuoti arba atsisiųsti ir pritaikyti, kiekvienos taisyklės paaiškinimą ir žingsnius, kuriuos Lietuvoje reikia atlikti prieš tvarkai įsigaliojant.',
    ],
    [
      { strong: 'Tai pavyzdinis tekstas, o ne teisinė konsultacija.' },
      ' Pritaikykite jį savo įmonei ir prieš tvirtindami parodykite teisininkui ar duomenų apsaugos pareigūnui.',
    ],
  ],
  summary: {
    label: 'Trumpai',
    items: [
      [
        'Nacionalinis kibernetinio saugumo centras (NKSC) DI naudojimo politikoje siūlo aptarti bent tris dalykus: leidžiamas sistemas ir informaciją, prieigos teises ir kontrolės priemones.',
      ],
      [
        'Jei įmonėje vidutiniškai dirba 20 ar daugiau darbuotojų, apie DI naudojimo tvarką darbo tarybą informuokite likus ne mažiau kaip 10 darbo dienų iki planuojamo jos tvirtinimo (Darbo kodekso 206 straipsnis).',
      ],
      [
        'ES DI aktas nenurodo, kaip mokyti darbuotojus, bet įmonė turi imtis priemonių, padedančių ugdyti jų raštingumą DI srityje.',
      ],
      [
        'Nuo 2027 m. sausio 1 d. naujos pareigos taikomos darbdaviams, kurie darbuotojų darbui organizuoti naudoja automatizuotas stebėsenos ar sprendimų priėmimo sistemas.',
      ],
    ],
  },
  body: [
    {
      type: 'h2',
      id: 'di-naudojimo-tvarka-tekstas-kuri-galite-nusikopijuoti',
      text: 'DI naudojimo tvarka: tekstas, kurį galite nusikopijuoti',
    },
    {
      type: 'p',
      content: [
        'Nusikopijuokite tekstą į savo dokumentą arba ',
        { link: 'atsisiųskite jį kaip Word failą', href: '/data/di-naudojimo-tvarka.docx' },
        ' kartu su įrankių sąrašo pavyzdžiu ir susipažinimo lapu. Laužtiniuose skliaustuose įrašykite savo duomenis ir išbraukite tai, kas jums netinka. Toks dokumentas gali vadintis ir politika ar taisyklėmis. Pavadinimas nesvarbus. Svarbu, kad dokumentą perskaitytų kiekvienas, kuris darbe naudoja DI.',
      ],
    },
    {
      type: 'h3',
      id: 'dirbtinio-intelekto-naudojimo-tvarkos-aprasas',
      text: 'Dirbtinio intelekto naudojimo tvarkos aprašas',
    },
    {
      type: 'p',
      content: ['[Įmonės pavadinimas]. Patvirtinta vadovo [data] įsakymu Nr. [numeris], galioja nuo [data].'],
    },
    {
      type: 'p',
      content: [
        { strong: '1. Kam taikoma.' },
        ' Ši tvarka taikoma visiems darbuotojams, kurie darbe naudoja dirbtinio intelekto (DI) įrankius: pokalbių asistentus, vertimo, susitikimų užrašų ir vaizdų kūrimo programas, taip pat kitose programose esančias DI funkcijas. Už tvarką atsako [pareigos]. Kilus klausimų, kreipiamės į šį darbuotoją. ',
        { em: 'Pavyzdys:' },
        ' apskaitos programoje atsiranda DI funkcija, ir buhalterė žino, į ką kreiptis prieš ją įjungdama.',
      ],
    },
    {
      type: 'p',
      content: [
        { strong: '2. Leidžiami įrankiai.' },
        ' Darbui naudojame tik tuos DI įrankius, kurie yra leidžiamų DI įrankių sąraše [nuoroda į sąrašą], ir tik įmonės paskyras. Naujus įrankius, naršyklės plėtinius ir DI funkcijas pradedame naudoti tik tada, kai juos patvirtina [pareigos]. Prie el. pašto, failų saugyklos ar kitų įmonės sistemų DI įrankį jungiame tik tada, kai sąraše nurodyta, kad tai leidžiama. ',
        { em: 'Pavyzdys:' },
        ' vadybininkas nori, kad susitikimų užrašus rengtų DI programa. Ji įtraukiama į sąrašą tik tada, kai patikrinama, kur saugomi įrašai, ir nusprendžiama, kaip apie įrašymą bus informuojami darbuotojai ir svečiai.',
      ],
    },
    {
      type: 'p',
      content: [
        { strong: '3. Duomenys.' },
        ' Viešą informaciją (paskelbtus tekstus, produktų aprašymus) galima kelti į bet kurį sąraše esantį įrankį. Vidinę informaciją (procesų aprašus, instrukcijas), asmens duomenis (klientų laiškus, gyvenimo aprašymus) ir konfidencialią informaciją (sutartis, darbo užmokesčio ir sveikatos duomenis, komercines paslaptis) keliame tik į sąraše tam numatytus įrankius ir tik tiek, kiek reikia užduočiai. Slaptažodžių ir prieigos raktų į DI įrankius nekeliame niekada. ',
        { em: 'Pavyzdys:' },
        ' prieš prašydama DI apibendrinti skundą, darbuotoja ištrina kliento vardą, telefono numerį ir adresą.',
      ],
    },
    {
      type: 'p',
      content: [
        { strong: '4. Rezultatų tikrinimas.' },
        ' Už DI parengtą rezultatą atsako jį naudojantis darbuotojas. Prieš išsiųsdamas, paskelbdamas ar kitaip panaudodamas rezultatą, jis patikrina faktus, skaičius, vardus ir nuorodas pagal pirminį šaltinį. ',
        { em: 'Pavyzdys:' },
        ' DI parengtame pasiūlyme įrašyta 24 mėnesių garantija, nors įmonė suteikia 12 mėnesių garantiją. Klaida pastebima, nes pasiūlymas sutikrinamas su įmonės garantijos sąlygomis.',
      ],
    },
    {
      type: 'p',
      content: [
        { strong: '5. Ką sprendžia tik žmogus.' },
        ' DI savarankiškai neatlieka mokėjimų, nesudaro sutarčių ir nepriima sprendimų dėl žmonių, pavyzdžiui, dėl priėmimo į darbą ar atlygio. Tokius veiksmus tvirtina [pareigos]. Darbuotojams stebėti, vertinti ar jų užduotims skirstyti DI naudojame tik atskiru vadovo sprendimu ir tik atlikę teisės aktuose nustatytus veiksmus. Darbuotojų ir kandidatų emocijoms nustatyti DI nenaudojame. ',
        { em: 'Pavyzdys:' },
        ' DI pagal sąskaitas parengia mokėjimų sąrašą, o mokėjimus banke patvirtina finansininkė.',
      ],
    },
    {
      type: 'p',
      content: [
        { strong: '6. Kada sakome, kad tai DI.' },
        ' Jei su klientu ar kitu žmogumi raštu ar žodžiu bendrauja pats DI, apie tai pasakome pačioje pradžioje. Jei DI parengė tik juodraštį, o jį tinkamai peržiūrėjo ir išsiuntė darbuotojas, pranešti nereikia. Prieš DI įrankiu įrašydami susitikimą ar pokalbį telefonu arba paversdami jį tekstu, apie tai pasakome visiems dalyviams. Tikroviškus DI sukurtus ar pakeistus vaizdus, garso ir vaizdo įrašus, kuriuos žmogus galėtų palaikyti tikrais, paženkliname visada, kai juos skelbiame, siunčiame ar rodome kitiems, taip pat ir kolegoms. ',
        { em: 'Pavyzdys:' },
        ' pokalbis svetainėje prasideda sakiniu „Sveiki, esu [įmonės pavadinimas] DI asistentas, ne žmogus“.',
      ],
    },
    {
      type: 'p',
      content: [
        { strong: '7. Mokymai.' },
        ' Prieš pradėdamas naudoti DI įrankius, darbuotojas dalyvauja trumpuose mokymuose apie šią tvarką, būdingas DI klaidas ir duomenų taisykles. Mokymus bent kartą per metus organizuoja ir dalyvavimą registruoja [pareigos]. ',
        { em: 'Pavyzdys:' },
        ' 45 minučių užsiėmimas, per kurį komanda su DI atlieka vieną savo darbo užduotį, randa DI klaidą ir pakartoja duomenų taisykles.',
      ],
    },
    {
      type: 'p',
      content: [
        { strong: '8. Klaidos ir incidentai.' },
        ' Jei asmens duomenys ar konfidenciali informacija pateko į netinkamą įrankį arba klaidingas DI rezultatas jau pasiekė klientą, nedelsdami pranešame [pareigos, kontaktas]. ',
        { em: 'Pavyzdys:' },
        ' darbuotojas per klaidą įkėlė klientų sąrašą į asmeninę paskyrą ir tą pačią valandą parašė atsakingam asmeniui. Failas ištrinamas, incidentas aprašomas įmonės dokumentuose ir įvertinama, ar reikia pranešti Valstybinei duomenų apsaugos inspekcijai.',
      ],
    },
    {
      type: 'p',
      content: [
        { strong: '9. Prieiga ir kontrolė.' },
        ' Prieigą prie DI įrankių suteikia ir panaikina [pareigos]. Incidentams tirti įmonė gali registruoti, kas ir kada naudoja DI įrankius. Prieš pradedant registruoti, kiekvienas darbuotojas apie tai informuojamas pasirašytinai ar kitu informavimo faktą įrodančiu būdu. ',
        { em: 'Pavyzdys:' },
        ' kai žmogus išeina iš darbo, jo DI paskyros uždaromos tą pačią dieną kaip ir el. paštas.',
      ],
    },
    {
      type: 'p',
      content: [
        { strong: '10. Peržiūra.' },
        ' Šią tvarką ir įrankių sąrašą peržiūri [pareigos]: bent kas [6] mėnesius, taip pat po incidento ir pasikeitus įrankio naudojimo sąlygoms. ',
        { em: 'Pavyzdys:' },
        ' po atnaujinimo vertimo programoje atsiranda asistentas, kuris skaito visus atidarytus failus. Per peržiūrą nusprendžiama, ar šią funkciją palikti.',
      ],
    },
    {
      type: 'p',
      content: [
        'Darbuotojai [parašu arba el. paštu] patvirtina, kad su šia tvarka susipažino, ir privalo jos laikytis. Už pažeidimus atsakoma teisės aktų nustatyta tvarka.',
      ],
    },
    { type: 'h2', id: 'kam-reikalinga-kiekviena-taisykle', text: 'Kam reikalinga kiekviena taisyklė' },
    {
      type: 'p',
      content: ['Paaiškinimai skirti tam, kas tvarką rengia, todėl į dokumentą jų kelti nereikia.'],
    },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Kam taikoma.' },
          ' Kai nėra vieno atsakingo žmogaus, klausimai lieka be atsakymo, o tvarka pasensta. NKSC gairėse taip pat rašoma, kad būtina aiškiai nustatyti, kas atsako už DI saugumą.',
        ],
        [
          { strong: 'Leidžiami įrankiai.' },
          ' Darbuotojai gali pradėti naudoti viešas DI paslaugas ar naršyklės plėtinius be įmonės žinios. NKSC tai vadina šešėliniu DI (angl. shadow AI) ir įspėja, kad taip didėja duomenų nutekėjimo grėsmė.',
        ],
        [
          { strong: 'Duomenys.' },
          ' Pagal Bendrojo duomenų apsaugos reglamento (BDAR) 5 straipsnį asmens duomenų galima tvarkyti tik tiek, kiek reikia tikslui pasiekti. NKSC taip pat perspėja, kad į DI įvesta nevieša informacija gali būti panaudota kitai modelio versijai mokyti. Taisyklėje nurodyti pavyzdžiai atitinka mūsų ',
          { link: 'duomenų klasių lentelę', href: '/blog/data-security-for-ai#paprasta-taisykle-kiekvienai-duomenu-klasei' },
          '.',
        ],
        [
          { strong: 'Rezultatų tikrinimas.' },
          ' DI gali užtikrintai pateikti išgalvotą faktą (tai vadinama ',
          { link: 'haliucinacija', href: '/ai-glossary#hallucination' },
          '). NKSC atmintinėje darbuotojams nurodyta, kad už galutinį rezultatą atsako tas, kas jį skelbia ar naudoja. Kaip tikrinimą pritaikyti prie rizikos, rašome straipsnyje apie ',
          { link: 'darbą su DI', href: '/blog/working-with-ai' },
          '.',
        ],
        [
          { strong: 'Ką sprendžia tik žmogus.' },
          ' BDAR 22 straipsnis su keliomis išimtimis suteikia žmogui teisę, kad jam nebūtų taikomas vien automatizuotai priimtas sprendimas, turintis teisinį ar panašiai didelį poveikį. DI, skirtas kandidatams atrinkti ar darbuotojams vertinti, pagal DI aktą paprastai laikomas ',
          { link: 'didelės rizikos sistema', href: '/ai-glossary#high-risk-ai-system' },
          ', kuriai nuo 2027 m. gruodžio 2 d. bus taikomos griežtesnės taisyklės. Darbe naudoti DI žmonių emocijoms nustatyti draudžiama jau nuo 2025 m. vasario 2 d., nebent to reikia dėl medicininių ar saugos priežasčių (DI akto 5 straipsnis). Europos Komisijos gairėse, kurios nėra privalomos, paaiškinta, kad draudimas apima ir kandidatus. Jis taikomas, kai emocijos nustatomos pagal balsą, veidą ar kitus biometrinius duomenis.',
        ],
        [
          { strong: 'Kada sakome, kad tai DI.' },
          ' Nuo 2026 m. rugpjūčio 2 d. DI akto 50 straipsnis reikalauja, kad žmogus būtų informuojamas, jog bendrauja su DI, nebent tai akivaizdu. Ši pareiga tenka DI sistemos tiekėjui. Juo gali būti ir įmonė, kuri užsako pokalbių robotą ir naudoja jį savo vardu, todėl siūlome, kad apie DI pasakytų kiekviena įmonė. DI naudojančios įmonės turi paženklinti tikroviškus DI sukurtus ar pakeistus vaizdus ir įrašus, kuriuos galima palaikyti tikrais, taip pat DI parengtą tekstą, kuriuo visuomenė informuojama viešojo intereso klausimais, nebent tą tekstą peržiūrėjo žmogus ir kas nors prisiima redakcinę atsakomybę už jo paskelbimą (žr. ',
          { link: 'skaidrumo pareigas', href: '/ai-glossary#transparency-obligations' },
          '). Europos Komisija neprivalomose gairėse aiškina, kad pranešti nereikia, kai DI tik parengia atsakymą, o jį tinkamai peržiūri ir išsiunčia žmogus. Vien galimybės peržiūrėti nepakanka.',
        ],
        [
          { strong: 'Mokymai.' },
          ' DI aktas reikalauja imtis priemonių, kurios padėtų ugdyti darbuotojų ',
          { link: 'raštingumą DI srityje', href: '/ai-glossary#ai-literacy' },
          ', bet nenustato nei mokymų formos, nei žinių lygio. Europos Komisija nurodo, kad sertifikato nereikia, o mokymų apskaitą organizacija gali tvarkyti pati. Mokymai yra geroji praktika: juos rengti pataria Ryšių reguliavimo tarnyba (RRT), o NKSC siūlo kartoti bent kartą per metus. Kokias dar pareigas DI aktas nustato įmonei, rašome straipsnyje „',
          { link: 'DI aktas įmonėms: ką tikrai reikia padaryti', href: '/blog/ai-act-for-companies' },
          '“.',
        ],
        [
          { strong: 'Klaidos ir incidentai.' },
          ' Apie asmens duomenų saugumo pažeidimą, kuris gali kelti pavojų žmonių teisėms ir laisvėms, Valstybinei duomenų apsaugos inspekcijai pranešama nepagrįstai nedelsiant ir, jei įmanoma, ne vėliau kaip per 72 valandas nuo tada, kai įmonė apie jį sužino (BDAR 33 straipsnis). Aprašyti reikia kiekvieną pažeidimą, net jei pranešti apie jį nereikia. Todėl žmonės neturėtų bijoti iš karto pasakyti apie klaidą.',
        ],
        [
          { strong: 'Prieiga ir kontrolė.' },
          ' Prieigos teisės ir kontrolės priemonės yra tarp dalykų, kuriuos NKSC siūlo aptarti politikoje. Darbuotojus informuoti taip, kad tai būtų galima įrodyti, reikalauja Asmens duomenų teisinės apsaugos įstatymo 5 straipsnis: naudojimo registravimas, mūsų supratimu, yra darbuotojų stebėsena.',
        ],
        [
          { strong: 'Peržiūra.' },
          ' Įrankiai ir jų sąlygos keičiasi, o pasenęs sąrašas nieko nebeapsaugo.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'leidziamu-di-irankiu-sarasas-kaip-ji-sudaryti-ir-atnaujinti',
      text: 'Leidžiamų DI įrankių sąrašas: kaip jį sudaryti ir atnaujinti',
    },
    {
      type: 'p',
      content: [
        'Tvarka veikia tik su sąrašu, kurį lengva rasti ir suprasti. Sąrašą laikykite atskirame dokumente, o ne tvarkos priede: tada, mūsų supratimu, įtraukus naują įrankį, pačios tvarkos keisti ir darbo tarybos iš naujo informuoti nereikės, nebent įrankis skirtas darbuotojams stebėti ar vertinti arba juos įrašo. NKSC 2024 m. gairėse siūlomame registre yra trys skiltys: įrankis, jo savininkas organizacijoje ir ar jis skirtas darbui su konfidencialia informacija. Siūlome pridėti leidžiamus duomenis, paskirtį, sistemas, prie kurių įrankį galima jungti, ir peržiūros datą, pavyzdžiui:',
      ],
    },
    {
      type: 'table',
      caption: 'Leidžiamų DI įrankių sąrašo pavyzdys',
      head: ['Įrankis', 'Kokius duomenis galima kelti', 'Kam naudojame', 'Prie ko galima jungti', 'Kas atsako', 'Peržiūrėta'],
      rows: [
        ['Pokalbių asistentas (įmonės paskyra)', 'Viešus ir vidinius', 'Juodraščiai ir santraukos', 'Nejungiame', 'IT vadovas', '[data]'],
        [
          'Vertimo programa',
          'Viešus, vidinius, konfidencialius ir asmens duomenis',
          'Laiškai ir sutartys, jei tai leidžia konfidencialumo susitarimai',
          'Nejungiame',
          'Biuro administratorė',
          '[data]',
        ],
        [
          'Susitikimų užrašų programa',
          'Vidinius ir darbuotojų asmens duomenis, be klientų duomenų',
          'Tik vidiniai susitikimai',
          'Prie kalendoriaus',
          'Pardavimų vadovas',
          '[data]',
        ],
      ],
    },
    { type: 'p', content: ['Trumpas kontrolinis sąrašas:'] },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Surašykite, kas jau naudojama,' },
          ' įskaitant nemokamas paskyras, naršyklės plėtinius ir DI funkcijas įprastose programose.',
        ],
        [
          { strong: 'Kiekvienam įrankiui paskirkite atsakingą darbuotoją' },
          ' ir nurodykite, kas įrankiu gali naudotis ir prie kokių įmonės sistemų jį galima jungti.',
        ],
        [
          { strong: 'Patikrinkite tiekėjo sąlygas:' },
          ' ar duomenys naudojami modeliams mokyti, kiek laiko jie saugomi ir kur tvarkomi. Didžiųjų tiekėjų sąlygas palyginome ',
          { link: 'straipsnyje apie duomenų saugumą', href: '/blog/data-security-for-ai' },
          '. Kaip pasirinkti patį įrankį, rašome straipsnyje „',
          { link: 'Kurį DI įrankį rinktis įmonei', href: '/blog/choosing-ai-tools-for-business' },
          '“.',
        ],
        [
          { strong: 'Sutvarkykite nustatymus.' },
          ' NKSC pataria išjungti modelio tobulinimą jūsų įvedamais duomenimis ir įjungti kelių veiksnių autentifikaciją.',
        ],
        [
          { strong: 'Jei įrankyje bus asmens duomenų,' },
          ' su tiekėju sudarykite ',
          { link: 'duomenų tvarkymo sutartį', href: '/ai-glossary#data-processing-agreement' },
          ' (BDAR 28 straipsnis) ir prieš pradėdami patikrinkite, ar reikia atlikti ',
          {
            link: 'poveikio duomenų apsaugai vertinimą',
            href: '/blog/data-security-for-ai#kada-di-irankiui-reikia-poveikio-duomenu-apsaugai-vertinimo',
          },
          ' (35 straipsnis).',
        ],
        [
          { strong: 'Nustatykite, per kiek dienų atsakote' },
          ' į prašymą įtraukti naują įrankį. Jei atsakymo reikia laukti mėnesį, žmonės naudos savo paskyras.',
        ],
        [
          { strong: 'Išbraukite, ko nebenaudojate,' },
          ' ir panaikinkite prieigą, kai žmogus išeina iš darbo ar pasikeičia jo pareigos.',
        ],
      ],
    },
    { type: 'h2', id: 'ka-dar-pritaikyti-savo-imonei', text: 'Ką dar pritaikyti savo įmonei' },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Pareigos, ne pavardės.' },
          ' Rašykite pareigas, kad teksto nereikėtų keisti kaskart pasikeitus žmonėms. Mažoje įmonėje už viską gali atsakyti vienas žmogus.',
        ],
        [
          { strong: 'Naudojimo registravimas.' },
          ' Jei DI įrankių naudojimo neregistruojate, 9 taisyklėje „Prieiga ir kontrolė“ išbraukite sakinius apie registravimą. Jei registruojate, tai, mūsų supratimu, yra darbuotojų stebėsena. Tada kiekvieną darbuotoją turite informuoti pasirašytinai ar kitu informavimo faktą įrodančiu būdu ir pateikti visą BDAR 13 straipsnyje nurodytą informaciją, pavyzdžiui, registravimo tikslą, teisinį pagrindą, duomenų gavėjus, saugojimo laikotarpį ir tai, kokias teises darbuotojas turi (Asmens duomenų teisinės apsaugos įstatymo 5 straipsnis). Prieš pradėdami registruoti, atlikite poveikio duomenų apsaugai vertinimą: pagal Valstybinės duomenų apsaugos inspekcijos sąrašą jis privalomas, kai stebimas darbuotojų elgesys.',
        ],
        [
          { strong: 'Kalba.' },
          ' Jei jūsų įmonėje dirba užsieniečių, tvarką jiems pateikite ir kita jiems suprantama kalba (žr. 4 žingsnį toliau). Anglišką šio teksto versiją rasite perjungę puslapio kalbą į EN.',
        ],
        [
          { strong: 'Sutartys su klientais.' },
          ' Patikrinkite, ar konfidencialumo sutartys leidžia kliento medžiagą kelti į DI įrankius. Jei ne, tai įrašykite į 3 taisyklę „Duomenys“.',
        ],
        [
          { strong: 'Autorių teisės.' },
          ' Jei kuriate reklamą, dizainą ar programinę įrangą, pridėkite taisyklę, kaip tikrinate, ar DI sukurtas turinys nepažeidžia kitų asmenų teisių.',
        ],
        [
          { strong: 'Paslaugų teikėjai.' },
          ' Tvarka skirta darbuotojams. Jei jums dirba ir laisvai samdomi specialistai, tas pačias taisykles įrašykite į jų sutartis ir įtraukite juos į mokymus: DI akto pareiga ugdyti raštingumą DI srityje apima ir kitus asmenis, kurie DI naudoja jūsų vardu.',
        ],
        [
          { strong: 'Jūsų sritis.' },
          ' Finansų, sveikatos priežiūros ir teisės srityse galioja papildomi reikalavimai. Juos aptarkite su savo teisininku.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'pries-tvarkai-isigaliojant-lietuvoje-darbo-taryba-ir-paskelbimas',
      text: 'Prieš tvarkai įsigaliojant Lietuvoje: darbo taryba ir paskelbimas',
    },
    {
      type: 'p',
      content: [
        'Darbo kodekso 206 straipsnyje išvardyti vidaus dokumentai (kodekse jie vadinami vietiniais norminiais teisės aktais), dėl kurių darbdavys, prieš juos tvirtindamas, turi informuoti darbo tarybą ir su ja konsultuotis. Tarp jų yra informacinių ir komunikacinių technologijų naudojimo bei darbuotojų stebėsenos ir kontrolės darbo vietoje tvarka. Apie DI kodekse nerašoma, bet, mūsų supratimu, DI įrankiai yra tokios technologijos, todėl DI naudojimo tvarkai šis straipsnis taikomas.',
      ],
    },
    {
      type: 'p',
      content: [
        'Pareiga galioja, kai įmonėje vidutiniškai dirba 20 ar daugiau darbuotojų. Skaičiuojami visų jūsų darboviečių Lietuvoje darbuotojai, kurių darbo santykiai trunka ilgiau kaip tris mėnesius, ir ilgiau kaip tris mėnesius pas jus dirbantys laikinojo įdarbinimo įmonių darbuotojai (22 straipsnis).',
      ],
    },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Raštu informuokite darbo tarybą' },
          ' likus ne mažiau kaip 10 darbo dienų iki planuojamo tvirtinimo. Pridėkite tvarkos projektą ir įrankių sąrašą.',
        ],
        [
          { strong: 'Palaukite atsakymo.' },
          ' Taryba gali pareikalauti konsultacijų ne vėliau kaip per 3 darbo dienas nuo informacijos gavimo.',
        ],
        [
          { strong: 'Jei taryba pareikalauja, konsultuokitės.' },
          ' Pradėkite ne vėliau kaip per 3 darbo dienas. Konsultacijos trunka ne trumpiau kaip 5 darbo dienas, o pasiūlymus raštu taryba gali teikti per 15 darbo dienų nuo pirmosios konsultacijų dienos (204 straipsnis), nebent susitariate kitaip. Jei taryba raštu pateikia motyvuotą prašymą, per šį laikotarpį tvarkos tvirtinti negalite. Todėl nuo informavimo iki tvirtinimo numatykite apie mėnesį.',
        ],
        [
          { strong: 'Patvirtinkite ir paskelbkite' },
          ' tvarką įmonėje įprastais būdais (3 straipsnis). Naują darbuotoją su ja supažindinkite pasirašytinai, dar prieš jam pradedant dirbti (42 straipsnis): tekstas turi būti lietuvių kalba, o užsieniečiui dar ir kita jam suprantama kalba (25 straipsnis). Jei registruojate DI įrankių naudojimą ar jais įrašote susitikimus, apie tai kiekvieną darbuotoją informuokite pasirašytinai ar kitu informavimo faktą įrodančiu būdu.',
        ],
        [
          { strong: 'Keisdami tvarką, viską pakartokite.' },
          ' 206 straipsnis taikomas ir pakeitimams.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Kol laukiate, jau galite surašyti naudojamus DI įrankius, paskirti atsakingą darbuotoją ir priminti darbuotojams jau galiojančias konfidencialumo ir asmens duomenų apsaugos pareigas.',
      ],
    },
    {
      type: 'p',
      content: [
        'Kai vidutiniškai dirba 20 ar daugiau darbuotojų, darbo taryba privalo būti sudaryta darbdavio iniciatyva, nebent jos funkcijas atlieka profesinė sąjunga, vienijanti daugiau kaip trečdalį darbuotojų (169 straipsnis). Jei tarybos dar nėra, informuokite įmonėje veikiančią profesinę sąjungą. Jei nėra ir jos, pirmiausia įsakymu sudarykite darbo tarybos rinkimų komisiją: tam kodeksas skiria dvi savaites nuo pareigos atsiradimo, o rinkimai turi įvykti ne vėliau kaip per du mėnesius nuo komisijos sudarymo (171 straipsnis). Darbo tarybos informavimo nepraleiskite: apie pažeidimą sužinojusi taryba ar profesinė sąjunga per du mėnesius gali inicijuoti darbo ginčą, o jį nagrinėjanti institucija gali panaikinti darbdavio sprendimą (209 straipsnis). Mažesnėms įmonėms 206 straipsnis netaikomas, bet paskelbti tvarką turi ir jos.',
      ],
    },
    {
      type: 'h3',
      id: 'jei-di-stebi-vertina-ar-skirsto-darbuotoju-darba',
      text: 'Jei DI stebi, vertina ar skirsto darbuotojų darbą',
    },
    {
      type: 'p',
      content: [
        'Nuo 2027 m. sausio 1 d. taikoma nauja Darbo kodekso 27 straipsnio 4 dalis. Ji skirta darbdaviams, kurie darbuotojų darbui organizuoti naudoja automatizuotas stebėsenos ar sprendimų priėmimo sistemas. Apibrėžtys plačios: jos apima ir sistemas, kurios tik padeda stebėti, vertinti ar priimti sprendimus, net jei galutinį sprendimą priima vadovas. Vyriausybė pateikia tokių pavyzdžių: darbuotojų produktyvumo vertinimas, jų veiksmų fiksavimas informacinėse sistemose, darbo laiko stebėjimas, užduočių skirstymas ir darbo grafikų sudarymas.',
      ],
    },
    {
      type: 'p',
      content: [
        'Šiems darbdaviams atitinkamai galioja dalis skaitmeninėms darbo platformoms nustatytų pareigų: raštu informuoti darbuotojus ir jų atstovus, netvarkyti tam tikrų duomenų, pavyzdžiui, apie emocinę būklę ar privačius pokalbius, atlikti poveikio duomenų apsaugai vertinimą, užtikrinti žmogaus atliekamą priežiūrą, paaiškinti sprendimus ir darbuotojo prašymu juos peržiūrėti. Kiek tiksliai kiekviena pareiga taikoma įprastam darbdaviui, įstatyme nepaaiškinta. Už pažeidimus, susijusius su asmens duomenų apsauga, Valstybinė duomenų apsaugos inspekcija gali skirti tokio paties dydžio baudas, kokias numato BDAR.',
      ],
    },
    {
      type: 'p',
      content: [
        'Dėl to 5 taisyklėje tokiam DI numatytas atskiras vadovo sprendimas: priimkite jį tik tada, kai esate pasirengę šias pareigas vykdyti. Rašymo ar vertimo asistentui, kuriuo darbuotojas naudojasi atlikdamas savo užduotis, ši nuostata, mūsų supratimu, netaikoma, jei pagal jo naudojimo duomenis darbuotojas nevertinamas.',
      ],
    },
    { type: 'h2', id: 'kaip-galime-padeti', text: 'Kaip galime padėti' },
    {
      type: 'p',
      content: [
        'DI naudojimo taisyklės yra mūsų DI diegimo ir strategijos paslaugos dalis. Kartu su jūsų komanda nustatome, kas ką tvirtina, kokius duomenis galima naudoti ir kaip tikrinami rezultatai, ir ',
        { link: 'mokome žmones dirbti su DI', href: '/services/ai-training' },
        '. Teisinį vertinimą atlieka jūsų teisininkas ar duomenų apsaugos pareigūnas. Taip pat kuriame individualius DI sprendimus įmonėms Lietuvoje ir ES: DI agentus ir automatizavimą, verslo procesų automatizavimą, dokumentų tikrinimą ir duomenų išgavimą bei DI produktus. Teikiame ir programinės įrangos inžinerijos paslaugas. Peržiūrėkite mūsų ',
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
      'Jei darbo taryba pareikalauja konsultacijų, nuo jos informavimo iki tvarkos tvirtinimo numatykite apie mėnesį. Tarybos sutikimo nereikia.',
      'Už DI parengtą rezultatą atsako jį naudojantis darbuotojas, todėl faktus ir skaičius jis patikrina pagal pirminį šaltinį.',
      'Jei registruojate DI įrankių naudojimą ar jais įrašote susitikimus, kiekvieną darbuotoją apie tai informuokite taip, kad galėtumėte tai įrodyti.',
      'Kai su žmogumi raštu ar žodžiu bendrauja pats DI, apie tai pasakykite pačioje pradžioje, nebent tai akivaizdu (DI akto 50 straipsnis).',
      'Leidžiamų DI įrankių sąraše prie kiekvieno įrankio nurodykite leidžiamus duomenis, paskirtį, atsakingą darbuotoją ir peržiūros datą.',
    ],
  },
  faq: {
    heading: 'DUK',
    items: [
      {
        question: 'Ar įmonė privalo turėti DI naudojimo tvarką?',
        answer: 'Iš įmonės, kuri DI tik naudoja, ES DI aktas tiesiogiai nereikalauja turėti tokio dokumento. Tačiau jis reikalauja imtis priemonių, padedančių ugdyti darbuotojų raštingumą DI srityje, o kai į DI keliami asmens duomenys, taikomas ir BDAR. Rašytinė tvarka padeda parodyti, ką dėl to darote, o DI naudojimo politiką organizacijoms rekomenduoja parengti ir NKSC.',
      },
      {
        question: 'Per kiek laiko galima patvirtinti DI naudojimo tvarką?',
        answer: 'Jei įmonėje vidutiniškai dirba mažiau kaip 20 darbuotojų, Darbo kodekso 206 straipsnis netaikomas, todėl tvarką galite patvirtinti ir paskelbti iš karto. Kai darbuotojų 20 ar daugiau, darbo tarybą informuokite likus ne mažiau kaip 10 darbo dienų iki tvirtinimo, o jei ji pareikalauja konsultacijų, numatykite apie mėnesį. Jei nėra nei darbo tarybos, nei profesinės sąjungos, siūlome pirmiausia surengti darbo tarybos rinkimus: pagal kodeksą jie turi įvykti ne vėliau kaip per du mėnesius nuo rinkimų komisijos sudarymo (171 straipsnis).',
      },
      {
        question: 'Ar darbo taryba turi pritarti DI naudojimo tvarkai?',
        answer: 'Ne. Darbo kodekso 206 straipsnis reikalauja informuoti darbo tarybą ir, jei ji to pareikalauja, su ja konsultuotis, bet gauti jos sutikimo nereikalauja. Konsultacijomis siekiama abiem pusėms tinkamo sprendimo, o tvarką tvirtina darbdavys.',
      },
      {
        question: 'Ar darbuotojai gali darbui naudoti asmeninę ChatGPT ar kito įrankio paskyrą?',
        answer: 'Siūlome to neleisti. Asmeninėms paskyroms gali būti taikomos kitos duomenų naudojimo sąlygos, be to, įmonė nemato, kas į jas keliama, ir negali jų uždaryti, kai žmogus išeina iš darbo. Suteikite įmonės paskyras ir jose išjunkite modelių mokymą jūsų duomenimis.',
      },
      {
        question: 'Ar darbuotojai turi pasirašyti, kad susipažino su tvarka?',
        answer: 'Naują darbuotoją su darbovietės tvarka darbdavys supažindina pasirašytinai, dar prieš jam pradedant dirbti (Darbo kodekso 42 straipsnis). Kitiems paprastai pakanka tvarką paskelbti įmonėje įprastais būdais (3 straipsnis). Išimtis yra stebėsena ir garso įrašai. Mūsų supratimu, ji taikoma ir tada, kai registruojate, kas naudoja DI įrankius, arba jais įrašote susitikimus: apie tai kiekvieną darbuotoją turite informuoti pasirašytinai ar kitu informavimo faktą įrodančiu būdu, pavyzdžiui, el. laišku, kurio gavimą jis patvirtina (Asmens duomenų teisinės apsaugos įstatymo 5 straipsnis). Todėl mūsų tekste susipažinimą patvirtina visi darbuotojai. Jei registruojate ar įrašote, kartu su tekstu pateikite ir BDAR 13 straipsnyje nurodytą informaciją apie šį duomenų tvarkymą.',
      },
    ],
  },
  sources: {
    heading: 'Šaltiniai',
    note: 'Visi šaltiniai patikrinti 2026 m. gruodžio 17 d.',
    items: [
      {
        title: 'Rekomendacijos saugiam dirbtinio intelekto (DI) sprendimų naudojimui organizacijoje, Nacionalinis kibernetinio saugumo centras (NKSC), 2025 m. lapkritis',
        url: 'https://www.nksc.lt/doc/biuleteniai/R7-leidinys.pdf',
      },
      {
        title: 'Generatyvinio dirbtinio intelekto (GenDI) saugaus naudojimo organizacijoje gairės, Nacionalinis kibernetinio saugumo centras (NKSC), 2024 m.',
        url: 'https://www.nksc.lt/doc/biuleteniai/2024_Generatyvinio_dirbtinio_intelekto_organizacijoje_naudojimo_gaires.pdf',
      },
      {
        title: 'Lietuvos Respublikos darbo kodeksas, 3, 22, 25, 42, 169, 171, 204, 206 ir 209 straipsniai, suvestinė redakcija nuo 2026 m. lapkričio 1 d., Teisės aktų registras (TAR)',
        url: 'https://www.e-tar.lt/portal/lt/legalAct/f6d686707e7011e6b969d7ae07280e89/asr',
      },
      {
        title: 'Lietuvos Respublikos darbo kodekso 27, 32, 148, 165 straipsnių, priedo pakeitimo ir kodekso papildymo VII-1 skyriumi įstatymas Nr. XV-1294, Lietuvos Respublikos Seimas, 2026 m. gruodžio 1 d.',
        url: 'https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f8c2fcc0ef2611f19c7ded9c3cba75ff',
      },
      {
        title: 'Gerės dirbančiųjų per skaitmenines darbo platformas darbo sąlygos, Lietuvos Respublikos Vyriausybė, 2026 m. rugsėjo 30 d.',
        url: 'https://lrv.lt/lt/naujienos/geres-dirbanciuju-per-skaitmenines-darbo-platformas-darbo-salygos-CVDB/',
      },
      {
        title: 'Lietuvos Respublikos asmens duomenų teisinės apsaugos įstatymas, 5 straipsnis, suvestinė redakcija nuo 2026 m. birželio 30 d., Teisės aktų registras (TAR)',
        url: 'https://www.e-tar.lt/portal/lt/legalAct/TAR.5368B592234C/asr',
      },
      {
        title: 'Lietuvos Respublikos asmens duomenų teisinės apsaugos įstatymas, 32¹ straipsnis, suvestinė redakcija nuo 2027 m. sausio 1 d., Teisės aktų registras (TAR)',
        url: 'https://www.e-tar.lt/portal/lt/legalAct/TAR.5368B592234C/GipfRKLUSS',
      },
      {
        title: 'DUK. Kada reikia atlikti poveikio duomenų apsaugai vertinimą?, Valstybinė duomenų apsaugos inspekcija, 2025 m. gruodžio 15 d.',
        url: 'https://vdai.lrv.lt/public/canonical/1767617060/1214/2025-12-15_DUK%20del%20Pveikio%20duomenu%20apsaugai%20vetinimo_geras.pdf',
      },
      {
        title: 'Reglamentas (ES) 2024/1689 (Dirbtinio intelekto aktas), 4, 5 ir 50 straipsniai ir III priedas, konsoliduotas tekstas su Reglamento (ES) 2026/1744 pakeitimais, 2026 m. liepos 27 d. redakcija, EUR-Lex',
        url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27',
      },
      {
        title: 'Commission Guidelines on prohibited artificial intelligence practices established by Regulation (EU) 2024/1689 (AI Act), C(2025) 5052, Europos Komisija, 2025 m. liepos 29 d., anglų kalba',
        url: 'https://ec.europa.eu/newsroom/dae/redirection/document/112367',
      },
      {
        title: 'Su tam tikromis DI sistemomis susijusių skaidrumo pareigų įgyvendinimo pagal Reglamento (ES) 2024/1689 (DI aktas) 50 straipsnį gairės (C/2026/6005), Europos Komisija, 2026 m. lapkričio 12 d.',
        url: 'https://eur-lex.europa.eu/eli/C/2026/6005/oj',
      },
      {
        title: 'AI Literacy: Questions & Answers, Europos Komisija, atnaujinta 2026 m. lapkričio 26 d.',
        url: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers',
      },
      {
        title: 'DI veiklos vykdytojams, Ryšių reguliavimo tarnyba (RRT), žiūrėta 2026 m. gruodžio 17 d.',
        url: 'https://rrt.lt/veiklos-sritys/skaitmenine-erdve/di-informacija/di-veiklos-vykdytojams',
      },
      {
        title: 'Reglamentas (ES) 2016/679 (Bendrasis duomenų apsaugos reglamentas), 5, 13, 22, 28, 33 ir 35 straipsniai, Europos Sąjungos oficialusis leidinys, 2016 m. gegužės 4 d.',
        url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
      },
    ],
  },
};

export default content;
