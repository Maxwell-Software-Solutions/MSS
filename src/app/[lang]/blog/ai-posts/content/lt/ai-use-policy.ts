import type { AiPostContent } from '../../types';

/**
 * Lithuanian text of /blog/ai-use-policy?lang=lt, written first on 17 Dec 2026; the English version says the same. The
 * legal statements were read on 17 Dec 2026 in the official texts listed under `sources`. The ten rules in the first
 * section are the text a company copies, so they hold no links and no references; the reasons follow them.
 */
const content: AiPostContent = {
  lang: 'lt',
  title: 'Dirbtinio intelekto naudojimo tvarka įmonėje: tekstas, kurį galite pritaikyti',
  intro: [
    [
      'Dirbtinio intelekto (DI) naudojimo tvarka yra trumpas vidaus dokumentas, kuriame įmonė nurodo, kokius DI įrankius darbe galima naudoti, kokius duomenis į juos galima kelti, kas tikrina rezultatus ir kam pranešti suklydus. Paprastai pakanka vieno ar dviejų puslapių. Toliau rasite visą tekstą, kurį galite nusikopijuoti ir pritaikyti, kiekvienos taisyklės paaiškinimą su pavyzdžiu ir žingsnius, kuriuos Lietuvoje reikia atlikti prieš tvarkai įsigaliojant.',
    ],
    [
      { strong: 'Tai pradinis tekstas, o ne teisinė konsultacija.' },
      ' Pritaikykite jį savo įmonei ir prieš tvirtindami parodykite teisininkui ar duomenų apsaugos pareigūnui.',
    ],
  ],
  summary: {
    label: 'Trumpai',
    items: [
      [
        'Tvarkoje atsakykite į penkis klausimus: kokie įrankiai leidžiami, kokius duomenis į juos galima kelti, kas tikrina rezultatą, ką sprendžia tik žmogus ir kam pranešti apie klaidą.',
      ],
      [
        'Nacionalinis kibernetinio saugumo centras (NKSC) DI naudojimo politikoje siūlo aptarti bent tris dalykus: leidžiamas sistemas ir informaciją, prieigos teises ir kontrolės priemones.',
      ],
      [
        'Jei įmonėje vidutiniškai dirba 20 ar daugiau darbuotojų, darbo tarybą informuokite likus ne mažiau kaip 10 darbo dienų iki planuojamo tvirtinimo (Darbo kodekso 206 straipsnis).',
      ],
      [
        'ES DI aktas nenurodo, kaip mokyti darbuotojus, bet įmonė turi imtis priemonių, padedančių ugdyti jų raštingumą DI srityje.',
      ],
      [
        'Nuo 2027 m. sausio 1 d. naujų pareigų turi darbdaviai, kurie darbuotojų darbui organizuoti naudoja automatizuotas stebėsenos ar sprendimų priėmimo sistemas.',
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
        'Nusikopijuokite tekstą į savo dokumentą, laužtiniuose skliaustuose įrašykite savo duomenis ir išbraukite tai, kas jums netinka. Toks dokumentas gali vadintis tvarkos aprašu, politika ar taisyklėmis. Pavadinimas nesvarbus, svarbu, kad jį perskaitytų kiekvienas, kuris darbe naudoja DI.',
      ],
    },
    {
      type: 'h3',
      id: 'dirbtinio-intelekto-naudojimo-tvarka',
      text: 'Dirbtinio intelekto naudojimo tvarka',
    },
    {
      type: 'p',
      content: ['[Įmonės pavadinimas]. Patvirtinta vadovo [data] įsakymu Nr. [numeris], galioja nuo [data].'],
    },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Kam taikoma.' },
          ' Ši tvarka taikoma visiems darbuotojams, kurie darbe naudoja dirbtinio intelekto (DI) įrankius: pokalbių asistentus, vertimo, susitikimų užrašų ir vaizdų kūrimo programas, taip pat kitose programose esančias DI funkcijas. Už tvarką atsako [pareigos]. Kilus klausimų, kreipiamės į šį žmogų.',
        ],
        [
          { strong: 'Leidžiami įrankiai.' },
          ' Darbui naudojame tik tuos DI įrankius, kurie yra įmonės sąraše, ir tik įmonės paskyras. Naujus įrankius, naršyklės plėtinius ir DI funkcijas pradedame naudoti tik tada, kai juos patvirtina [pareigos]. Prie el. pašto, failų saugyklos ar kitų įmonės sistemų DI įrankį jungiame tik tada, kai sąraše nurodyta, kad tai leidžiama.',
        ],
        [
          { strong: 'Duomenys.' },
          ' Viešą informaciją galima kelti į bet kurį sąraše esantį įrankį. Vidinę informaciją, asmens duomenis ir konfidencialią informaciją keliame tik į sąraše tam numatytus įrankius ir tik tiek, kiek reikia užduočiai. Slaptažodžių ir prieigos raktų į DI įrankius nekeliame niekada.',
        ],
        [
          { strong: 'Rezultatų tikrinimas.' },
          ' Už DI parengtą rezultatą atsako jį naudojantis darbuotojas. Prieš išsiųsdamas, paskelbdamas ar kitaip panaudodamas rezultatą, jis patikrina faktus, skaičius, vardus ir nuorodas pagal pirminį šaltinį.',
        ],
        [
          { strong: 'Kas lieka žmogui.' },
          ' DI savarankiškai neatlieka mokėjimų, nesudaro sutarčių ir nepriima sprendimų dėl žmonių, pavyzdžiui, dėl priėmimo į darbą ar atlygio. Tokius veiksmus tvirtina [pareigos]. Darbuotojams stebėti, vertinti ar jų užduotims skirstyti DI naudojame tik atskiru vadovo sprendimu.',
        ],
        [
          { strong: 'Kada sakome, kad tai DI.' },
          ' Jei su klientu ar kitu žmogumi raštu ar žodžiu bendrauja pats DI, apie tai pasakome pačioje pradžioje. Tikroviškus DI sukurtus ar pakeistus vaizdus, garso ir vaizdo įrašus, kuriuos žmogus galėtų palaikyti tikrais, skelbdami paženkliname.',
        ],
        [
          { strong: 'Mokymai.' },
          ' Prieš pradėdamas naudoti DI įrankius, darbuotojas dalyvauja trumpuose mokymuose apie šią tvarką, būdingas DI klaidas ir duomenų taisykles. Mokymus kartojame bent kartą per metus, o dalyvavimą registruojame.',
        ],
        [
          { strong: 'Klaidos ir incidentai.' },
          ' Jei asmens duomenys ar konfidenciali informacija pateko į netinkamą įrankį arba klaidingas DI rezultatas jau pasiekė klientą, nedelsdami pranešame [pareigos, kontaktas].',
        ],
        [
          { strong: 'Prieiga ir kontrolė.' },
          ' Prieigą prie DI įrankių suteikia ir panaikina [pareigos]. Incidentams tirti įmonė gali registruoti, kas ir kada naudoja DI įrankius. Apie tokį registravimą darbuotojai informuojami iš anksto.',
        ],
        [
          { strong: 'Peržiūra.' },
          ' Šią tvarką ir įrankių sąrašą peržiūrime bent kas [6] mėnesius, taip pat po incidento ir pasikeitus įrankio naudojimo sąlygoms.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'kam-reikalinga-kiekviena-taisykle-paaiskinimai-ir-pavyzdziai',
      text: 'Kam reikalinga kiekviena taisyklė: paaiškinimai ir pavyzdžiai',
    },
    {
      type: 'p',
      content: [
        'Paaiškinimai skirti tam, kas tvarką rengia. Pavyzdžius verta perkelti ir į patį dokumentą, nes konkretų atvejį darbuotojai supranta greičiau nei taisyklę.',
      ],
    },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Kam taikoma.' },
          ' Kai nėra vieno atsakingo žmogaus, klausimai lieka be atsakymo, o tvarka pasensta. NKSC gairėse taip pat rašoma, kad būtina aiškiai nustatyti, kas atsako už DI saugumą. ',
          { em: 'Pavyzdys:' },
          ' apskaitos programoje atsiranda DI funkcija, ir buhalterė žino, į ką kreiptis prieš ją įjungdama.',
        ],
        [
          { strong: 'Leidžiami įrankiai.' },
          ' Darbuotojai gali pradėti naudoti viešas DI paslaugas ar naršyklės plėtinius be įmonės žinios. NKSC tai vadina šešėliniu DI (angl. shadow AI) ir įspėja, kad taip didėja duomenų nutekėjimo grėsmė. ',
          { em: 'Pavyzdys:' },
          ' vadybininkas nori, kad susitikimų užrašus rengtų DI programa. Pirmiausia patikrinama, kur saugomi įrašai, ir tik tada programa įtraukiama į sąrašą.',
        ],
        [
          { strong: 'Duomenys.' },
          ' Pagal Bendrojo duomenų apsaugos reglamento (BDAR) 5 straipsnį asmens duomenų galima tvarkyti tik tiek, kiek reikia tikslui. NKSC taip pat perspėja, kad į DI įvesta nevieša informacija gali būti panaudota kitai modelio versijai mokyti. Kokius duomenis į kokius įrankius kelti, padės nuspręsti mūsų ',
          { link: 'duomenų klasių lentelė', href: '/blog/data-security-for-ai#paprasta-taisykle-kiekvienai-duomenu-klasei' },
          '. ',
          { em: 'Pavyzdys:' },
          ' prieš prašydama DI apibendrinti skundą, darbuotoja ištrina kliento vardą, telefono numerį ir adresą.',
        ],
        [
          { strong: 'Rezultatų tikrinimas.' },
          ' DI gali užtikrintai pateikti išgalvotą faktą (tai vadinama ',
          { link: 'haliucinacija', href: '/ai-glossary#hallucination' },
          '). NKSC atmintinėje darbuotojams nurodyta, kad už galutinį rezultatą atsako tas, kas jį skelbia ar naudoja. Kaip tikrinimą pritaikyti prie rizikos, rašome straipsnyje apie ',
          { link: 'darbą su DI', href: '/blog/working-with-ai' },
          '. ',
          { em: 'Pavyzdys:' },
          ' DI parengtame pasiūlyme įrašyta 24 mėnesių garantija, nors įmonė suteikia 12 mėnesių garantiją. Klaida pastebima, nes pasiūlymas sutikrinamas su sutartimi.',
        ],
        [
          { strong: 'Kas lieka žmogui.' },
          ' BDAR 22 straipsnis su keliomis išimtimis suteikia žmogui teisę, kad jam nebūtų taikomas vien automatizuotai priimtas sprendimas, turintis teisinių ar panašiai didelių pasekmių. DI, skirtas kandidatams atrinkti ar darbuotojams vertinti, pagal DI aktą paprastai laikomas ',
          { link: 'didelės rizikos sistema', href: '/ai-glossary#high-risk-ai-system' },
          ', kuriai nuo 2027 m. gruodžio 2 d. bus taikomos griežtesnės taisyklės. ',
          { em: 'Pavyzdys:' },
          ' DI pagal sąskaitas parengia mokėjimų sąrašą, o mokėjimus banke patvirtina finansininkė.',
        ],
        [
          { strong: 'Kada sakome, kad tai DI.' },
          ' Nuo 2026 m. rugpjūčio 2 d. DI akto 50 straipsnis reikalauja, kad žmogus būtų informuojamas, jog bendrauja su DI, nebent tai akivaizdu, o tikroviški DI sukurti vaizdai ir įrašai, kuriuos galima palaikyti tikrais, būtų paženklinti (žr. ',
          { link: 'skaidrumo pareigas', href: '/ai-glossary#transparency-obligations' },
          '). Jei DI tik parengia atsakymą, o jį tinkamai peržiūri ir išsiunčia žmogus, apie DI pranešti nereikia. Vien galimybės peržiūrėti nepakanka. ',
          { em: 'Pavyzdys:' },
          ' pokalbis svetainėje prasideda sakiniu „Sveiki, esu [įmonės pavadinimas] DI asistentas, ne žmogus“.',
        ],
        [
          { strong: 'Mokymai.' },
          ' DI aktas reikalauja imtis priemonių, kurios padėtų ugdyti darbuotojų ',
          { link: 'raštingumą DI srityje', href: '/ai-glossary#ai-literacy' },
          ', bet nenustato nei mokymų formos, nei žinių lygio. Europos Komisija nurodo, kad sertifikato nereikia, o mokymų apskaitą organizacija gali tvarkyti pati. Mokymai yra geroji praktika: juos rengti pataria Ryšių reguliavimo tarnyba (RRT), o NKSC siūlo kartoti bent kartą per metus. ',
          { em: 'Pavyzdys:' },
          ' 45 minučių užsiėmimas, per kurį komanda išbando savo užduotį, randa vieną DI klaidą ir pakartoja duomenų taisykles.',
        ],
        [
          { strong: 'Klaidos ir incidentai.' },
          ' Apie asmens duomenų saugumo pažeidimą, kuris gali kelti pavojų žmonių teisėms ir laisvėms, Valstybinei duomenų apsaugos inspekcijai, jei įmanoma, pranešama ne vėliau kaip per 72 valandas nuo tada, kai įmonė apie jį sužino (BDAR 33 straipsnis). Todėl žmonės neturėtų bijoti iš karto pasakyti apie klaidą. ',
          { em: 'Pavyzdys:' },
          ' darbuotojas per klaidą įkėlė klientų sąrašą į asmeninę paskyrą ir tą pačią valandą parašė atsakingam žmogui. Failas ištrinamas ir įvertinama, ar reikia pranešti inspekcijai.',
        ],
        [
          { strong: 'Prieiga ir kontrolė.' },
          ' Prieigos teisės ir kontrolės priemonės yra tarp dalykų, kuriuos NKSC siūlo aptarti politikoje. Jei naudojimo neregistruojate, sakinius apie registravimą išbraukite. Jei registruojate, turite darbuotojams nurodyti registravimo tikslą, teisinį pagrindą, duomenų saugojimo laikotarpį ir jų teises (BDAR 13 straipsnis). ',
          { em: 'Pavyzdys:' },
          ' kai žmogus išeina iš darbo, jo DI paskyros uždaromos tą pačią dieną kaip ir el. paštas.',
        ],
        [
          { strong: 'Peržiūra.' },
          ' Įrankiai ir jų sąlygos keičiasi, o pasenęs sąrašas nebesaugo. ',
          { em: 'Pavyzdys:' },
          ' po atnaujinimo vertimo programoje atsiranda asistentas, kuris skaito visus atidarytus failus. Per peržiūrą nusprendžiama, ar šią funkciją palikti.',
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
          { strong: 'Sutartys su klientais.' },
          ' Patikrinkite, ar konfidencialumo sutartys leidžia kliento medžiagą kelti į DI įrankius. Jei ne, tai įrašykite į 3 taisyklę.',
        ],
        [
          { strong: 'Autorių teisės.' },
          ' Jei kuriate reklamą, dizainą ar programinę įrangą, pridėkite taisyklę, kaip tikrinate, ar DI sukurtas turinys nepažeidžia kitų asmenų teisių.',
        ],
        [
          { strong: 'Paslaugų teikėjai.' },
          ' Tvarka skirta darbuotojams. Jei jums dirba ir laisvai samdomi specialistai, tas pačias taisykles įrašykite į jų sutartis.',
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
        'Darbo kodekso 206 straipsnyje išvardyti vidaus dokumentai, dėl kurių darbdavys, prieš juos tvirtindamas, turi informuoti darbo tarybą ir su ja konsultuotis. Tarp jų yra informacinių ir komunikacinių technologijų naudojimo bei darbuotojų stebėsenos ir kontrolės darbo vietoje tvarka, o DI įrankiai yra tokios technologijos. Pareiga galioja, kai įmonėje vidutiniškai dirba 20 ar daugiau darbuotojų. Skaičiuojami tie, kurių darbo santykiai trunka ilgiau kaip tris mėnesius (22 straipsnis).',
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
          ' Pradėkite ne vėliau kaip per 3 darbo dienas. Konsultacijos trunka ne trumpiau kaip 5 darbo dienas, o pasiūlymus raštu taryba gali teikti per 15 darbo dienų nuo pirmosios konsultacijų dienos (204 straipsnis), nebent susitariate kitaip. Todėl nuo informavimo iki tvirtinimo numatykite apie mėnesį.',
        ],
        [
          { strong: 'Patvirtinkite ir paskelbkite' },
          ' tvarką įmonėje įprastais būdais (3 straipsnis). Naują darbuotoją su ja supažindinkite pasirašytinai, dar prieš jam pradedant dirbti (42 straipsnis).',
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
        'Kai vidutiniškai dirba 20 ar daugiau darbuotojų, darbo taryba privalo būti sudaryta darbdavio iniciatyva, nebent jos funkcijas atlieka profesinė sąjunga, vienijanti daugiau kaip trečdalį darbuotojų (169 straipsnis). Jei tarybos dar nėra, informuokite įmonėje veikiančią profesinę sąjungą, o jei nėra ir jos, pirmiausia įsakymu sudarykite darbo tarybos rinkimų komisiją (171 straipsnis). Praleisti šio žingsnio neverta: apie pažeidimą sužinojusi taryba ar profesinė sąjunga per du mėnesius gali inicijuoti darbo ginčą, o jį nagrinėjanti institucija gali panaikinti darbdavio sprendimą (209 straipsnis). Mažesnėms įmonėms 206 straipsnis netaikomas, bet paskelbti tvarką turi ir jos.',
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
        'Nuo 2027 m. sausio 1 d. taikoma nauja Darbo kodekso 27 straipsnio 4 dalis. Ji skirta darbdaviams, kurie darbuotojų darbui organizuoti naudoja automatizuotas stebėsenos ar sprendimų priėmimo sistemas, pavyzdžiui, programą, kuri pati skirsto užduotis ar vertina našumą. Jiems atitinkamai galioja skaitmeninėms darbo platformoms nustatytos pareigos: raštu informuoti darbuotojus ir jų atstovus, netvarkyti duomenų, pavyzdžiui, apie emocinę būklę ar privačius pokalbius, atlikti poveikio duomenų apsaugai vertinimą, užtikrinti žmogaus priežiūrą, paaiškinti sprendimus ir darbuotojo prašymu juos peržiūrėti. Dėl to 5 taisyklėje tokiam DI numatytas atskiras vadovo sprendimas. Rašymo ar vertimo asistentui, kuriuo darbuotojas naudojasi atlikdamas savo užduotis, ši nuostata, mūsų supratimu, netaikoma.',
      ],
    },
    {
      type: 'h2',
      id: 'leidziamu-di-irankiu-sarasas-kaip-ji-sudaryti-ir-priziureti',
      text: 'Leidžiamų DI įrankių sąrašas: kaip jį sudaryti ir prižiūrėti',
    },
    {
      type: 'p',
      content: [
        'Tvarka veikia tik su sąrašu, kurį lengva rasti ir suprasti. NKSC 2024 m. gairėse siūlomame registre yra trys skiltys: įrankis, jo savininkas organizacijoje ir ar jis skirtas darbui su konfidencialia informacija. Siūlome pridėti paskirtį, leidžiamus duomenis ir peržiūros datą, pavyzdžiui:',
      ],
    },
    {
      type: 'table',
      caption: 'Leidžiamų DI įrankių sąrašo pavyzdys',
      head: ['Įrankis', 'Kam naudojame', 'Kas atsako', 'Kokius duomenis galima kelti', 'Peržiūrėta'],
      rows: [
        ['Pokalbių asistentas (įmonės paskyra)', 'Juodraščiai ir santraukos', 'IT vadovas', 'Viešus ir vidinius', '[data]'],
        ['Vertimo programa', 'Laiškai ir sutartys', 'Biuro administratorė', 'Viešus, vidinius ir asmens duomenis', '[data]'],
        ['Susitikimų užrašų programa', 'Tik vidiniai susitikimai', 'Pardavimų vadovas', 'Vidinius, be klientų duomenų', '[data]'],
        ['Asmeninės ir nemokamos paskyros', 'Darbui nenaudojame', 'Kiekvienas darbuotojas', 'Jokių', '[data]'],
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
        [{ strong: 'Kiekvienam įrankiui paskirkite atsakingą žmogų' }, ' ir nurodykite, kas juo gali naudotis ir prie kokių įmonės sistemų jį galima jungti.'],
        [
          { strong: 'Patikrinkite tiekėjo sąlygas:' },
          ' ar duomenys naudojami modeliams mokyti, kiek laiko jie saugomi ir kur tvarkomi. Didžiųjų tiekėjų sąlygas palyginome ',
          { link: 'straipsnyje apie duomenų saugumą', href: '/blog/data-security-for-ai' },
          '.',
        ],
        [
          { strong: 'Sutvarkykite nustatymus.' },
          ' NKSC pataria išjungti modelio tobulinimą jūsų įvedamais duomenimis ir įjungti kelių veiksnių autentifikaciją.',
        ],
        [
          { strong: 'Jei įrankyje bus asmens duomenų,' },
          ' su tiekėju sudarykite ',
          { link: 'duomenų tvarkymo sutartį', href: '/ai-glossary#data-processing-agreement' },
          ' (BDAR 28 straipsnis).',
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
    { type: 'h2', id: 'kaip-galime-padeti', text: 'Kaip galime padėti' },
    {
      type: 'p',
      content: [
        'DI naudojimo taisyklės yra mūsų DI diegimo ir strategijos paslaugos dalis. Kartu su jūsų komanda nustatome, kas ką tvirtina, kokius duomenis galima naudoti ir kaip tikrinami rezultatai, ir mokome žmones dirbti su DI. Teisinį vertinimą atlieka jūsų teisininkas ar duomenų apsaugos pareigūnas. Taip pat kuriame individualius DI sprendimus įmonėms Lietuvoje ir ES: DI agentus ir automatizavimą, verslo procesų automatizavimą, dokumentų tikrinimą ir duomenų išgavimą bei DI produktus. Teikiame ir programinės įrangos inžinerijos paslaugas. Peržiūrėkite mūsų ',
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
      'DI naudojimo tvarkos tekstą sudaro dešimt taisyklių: nuo leidžiamų įrankių ir duomenų iki mokymų, incidentų, prieigos ir peržiūros.',
      'Už DI parengtą rezultatą atsako jį naudojantis darbuotojas, todėl faktus ir skaičius jis patikrina pagal pirminį šaltinį.',
      'Darbo taryba konsultacijų gali pareikalauti per 3 darbo dienas, o konsultacijos trunka ne trumpiau kaip 5 darbo dienas, nebent susitariama kitaip.',
      'Kai su žmogumi raštu ar žodžiu bendrauja pats DI, apie tai pasakykite pačioje pradžioje, nebent tai akivaizdu (DI akto 50 straipsnis).',
      'Leidžiamų DI įrankių sąraše prie kiekvieno įrankio nurodykite paskirtį, atsakingą žmogų, leidžiamus duomenis ir peržiūros datą.',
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
        question: 'Ar darbo taryba turi pritarti DI naudojimo tvarkai?',
        answer: 'Ne. Darbo kodekso 206 straipsnis reikalauja informuoti darbo tarybą ir, jei ji to pareikalauja, su ja konsultuotis, bet gauti jos sutikimo nereikalauja. Konsultacijomis siekiama abiem pusėms tinkamo sprendimo, o tvarką tvirtina darbdavys.',
      },
      {
        question: 'Ar darbuotojai gali darbui naudoti asmeninę ChatGPT ar kito įrankio paskyrą?',
        answer: 'Siūlome to neleisti. Asmeninėms paskyroms gali būti taikomos kitos duomenų naudojimo sąlygos, be to, įmonė nemato, kas į jas keliama, ir negali jų uždaryti, kai žmogus išeina iš darbo. Suteikite įmonės paskyras ir jose išjunkite modelių mokymą jūsų duomenimis.',
      },
      {
        question: 'Ar darbuotojai turi pasirašyti, kad susipažino su tvarka?',
        answer: 'Naują darbuotoją su darbovietės tvarka darbdavys supažindina pasirašytinai, dar prieš jam pradedant dirbti (Darbo kodekso 42 straipsnis). Kitiems tvarką reikia paskelbti įmonėje įprastais būdais (3 straipsnis). Patvirtinimas parašu ar el. paštu vis tiek praverčia, jei vėliau reikia įrodyti, kad žmogus taisykles žinojo.',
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
        title: 'Lietuvos Respublikos darbo kodeksas, 3, 22, 42, 169, 171, 204, 206 ir 209 straipsniai, suvestinė redakcija nuo 2026 m. lapkričio 1 d., Teisės aktų registras (TAR)',
        url: 'https://www.e-tar.lt/portal/lt/legalAct/f6d686707e7011e6b969d7ae07280e89/asr',
      },
      {
        title: 'Lietuvos Respublikos darbo kodekso 27, 32, 148, 165 straipsnių, priedo pakeitimo ir kodekso papildymo VII-1 skyriumi įstatymas Nr. XV-1294, Lietuvos Respublikos Seimas, 2026 m. gruodžio 1 d.',
        url: 'https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f8c2fcc0ef2611f19c7ded9c3cba75ff',
      },
      {
        title: 'Reglamentas (ES) 2024/1689 (Dirbtinio intelekto aktas), 4 ir 50 straipsniai ir III priedas, konsoliduotas tekstas su Reglamento (ES) 2026/1744 pakeitimais, 2026 m. liepos 27 d. redakcija, EUR-Lex',
        url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27',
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
        title: 'Reglamentas (ES) 2016/679 (Bendrasis duomenų apsaugos reglamentas), 5, 13, 22, 28 ir 33 straipsniai, Europos Sąjungos oficialusis leidinys, 2016 m. gegužės 4 d.',
        url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
      },
    ],
  },
};

export default content;
