import type { ServicePageContent } from '../../types';

/**
 * Lithuanian text of /services/invoice-checking?lang=lt, converted word for word on 18 Dec 2026 from the reviewed
 * Markdown marketing/seo-2026-12/content/wave2/invoice-checking/lt.md (front matter and body).
 */
const content: ServicePageContent = {
  slug: 'invoice-checking',
  lang: 'lt',
  h1: 'Sąskaitų faktūrų skaitmenizavimas ir tikrinimas su DI',
  metaTitle: 'Sąskaitų skaitmenizavimas ir tikrinimas su DI',
  metaDescription: 'Sąskaitų faktūrų atpažinimas ir tikrinimas su DI: tiekėjas, PVM kodas, dublikatai, sumos ir užsakymas. PDF, skenuotos ir e. sąskaitos. Sprendžia žmogus.',
  primaryKeyword: 'sąskaitų faktūrų skaitmenizavimas',
  intro: [
    [
      'Sąskaitų faktūrų skaitmenizavimas ir tikrinimas su dirbtiniu intelektu (DI) reiškia, kad DI perskaito kiekvieną gautą tiekėjo sąskaitą faktūrą, išgauna jos duomenis ir, dar prieš jiems patenkant į apskaitą, juos patikrina. Tikrinama, ar tiekėjo duomenys ir PVM mokėtojo kodas sutampa su registrų duomenimis, ar ta pati sąskaita nebuvo užregistruota anksčiau, ar sumos sutampa su eilutėmis ir ar sąskaita atitinka užsakymą. Tinka PDF failai, skenuotos sąskaitos ir struktūrizuotos e. sąskaitos. Neaiškius atvejus sprendžia ir kiekvieną mokėjimą tvirtina vardu nurodytas žmogus, o apskaitą, kaip ir iki šiol, tvarko jūsų buhalteris. Vilniuje įsikūrusi Maxwell Software Solutions tokius sprendimus kuria Lietuvos ir kitų ES šalių įmonėms ir pritaiko juos prie sistemų, kurias šios įmonės jau naudoja.',
    ],
  ],
  summary: {
    label: 'Trumpai',
    items: [
      [
        'DI perskaito sąskaitą ir užpildo laukus, o patikros taisyklės ir žmogus sprendžia, kas keliauja toliau.',
      ],
      [
        'Tikrinama: tiekėjas ir PVM mokėtojo kodas, privalomi rekvizitai, dublikatai, sumos, atitiktis užsakymui ir banko sąskaita.',
      ],
      [
        'Mokėjimus, pažymėtas sąskaitas ir naujus tiekėjus tvirtina žmogus. DI nepakeičia buhalterio.',
      ],
      [
        'Patikrinti duomenys į apskaitos programą patenka kaip juodraščiai, o i.SAF duomenis, kaip ir dabar, teikia jūsų įmonė.',
      ],
      [
        '2026 m. gruodžio 18 d. duomenimis, elektroninei PVM sąskaitai faktūrai Lietuvoje reikia išankstinio pirkėjo sutikimo, o tarpvalstybiniams sandoriams tarp ES įmonių e. sąskaitos bus privalomos nuo 2030 m. liepos 1 d.',
      ],
    ],
  },
  afterSummary: [
    [
      'Šiame puslapyje kalbame tik apie gaunamas tiekėjų sąskaitas faktūras. Kitų dokumentų patikras aprašome ',
      { link: 'dokumentų tikrinimo ir duomenų išgavimo paslaugos puslapyje', href: '/services/document-checking' },
      '.',
    ],
  ],
  sections: [
    {
      id: 'ka-di-patikrina-kiekvienoje-tiekejo-saskaitoje-fakturoje',
      heading: 'Ką DI patikrina kiekvienoje tiekėjo sąskaitoje faktūroje',
      blocks: [
        {
          type: 'p',
          content: [
            'Kiekvienai sąskaitai taikomos tos pačios patikros, o šalia jos matote, kas patikrinta, kas nesutapo ir kodėl.',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'Tiekėjas ir PVM mokėtojo kodas.' },
              ' Tiekėjo pavadinimas, įmonės kodas ir PVM mokėtojo kodas sutikrinami su jūsų tiekėjų sąrašu ir viešais duomenimis. Kitų ES šalių PVM mokėtojų kodus galima patikrinti Europos Komisijos ',
              { link: 'VIES sistemoje', href: 'https://europa.eu/youreurope/business/finance-and-tax/vat/check-vat-number-vies/index_lt.htm' },
              ', kuri duomenis gauna iš nacionalinių PVM duomenų bazių. Lietuvos ūkio subjektų duomenis Valstybinė mokesčių inspekcija (VMI) teikia per ',
              { link: 'žiniatinklio paslaugą', href: 'https://www.vmi.lt/evmi/documents/20142/847717/Ukio+subjektu_mokesciu+moketoju+duomenu+teikimas+i.MAS-MMIS+v.5.0.pdf/e10be588-080c-a5c4-37bc-e4ce36336446?t=1691046462178' },
              ', skirtą sumažinti duomenų įvedimo klaidų skaičių sąskaitų faktūrų rinkmenose; ji pasiekiama per jūsų įmonės i.MAS prieigą. Jei kodas nepatvirtinamas arba tiekėjas naujas, sąskaita perduodama žmogui.',
            ],
            [
              { strong: 'Privalomi rekvizitai.' },
              ' Lietuvos PVM mokėtojų išrašytose PVM sąskaitose faktūrose tikrinama, ar yra ',
              { link: 'PVM įstatymo', href: 'https://www.e-tar.lt/portal/lt/legalAct/TAR.ED68997709F5/asr' },
              ' 80 straipsnyje išvardyti privalomi rekvizitai, pavyzdžiui: serija ir numeris, išrašymo data, prekių tiekimo ar paslaugų teikimo data (jei ji nesutampa su išrašymo data), tiekėjo ir pirkėjo pavadinimai, adresai ir PVM mokėtojų kodai, prekių ar paslaugų pavadinimai ir kiekiai, vieneto kaina be PVM ir į ją neįtrauktos nuolaidos, apmokestinamoji vertė, PVM tarifas ir PVM suma eurais. Supaprastintoms PVM sąskaitoms faktūroms, kurias galima išrašyti, pavyzdžiui, kai bendra sąskaitos vertė nedidelė, reikalavimų mažiau. Pažymimos ir nuorodos, nuo kurių priklauso apskaita, kaip „Atvirkštinis apmokestinimas“.',
            ],
            [
              { strong: 'Dublikatai.' },
              ' Sąskaita, kuri jau užregistruota, pažymima kaip galimas dublikatas, net jei ji atkeliauja ir el. paštu, ir kaip skenuota kopija ar kaip mokėjimo priminimas. Lyginamas tiekėjas, sąskaitos serija ir numeris, data ir suma, o ne failo pavadinimas.',
            ],
            [
              { strong: 'Sumos.' },
              ' Tikrinama, ar eilučių sumos kartu sudaro apmokestinamąją vertę, ar PVM apskaičiuotas pagal nurodytą tarifą ir ar bendra suma lygi apmokestinamajai vertei kartu su PVM. Apvalinimo skirtumams taikoma jūsų nustatyta riba.',
            ],
            [
              { strong: 'Atitiktis užsakymui.' },
              ' Sąskaita susiejama su pirkimo užsakymu ar sutartimi: kainos, kiekiai ir mokėjimo terminas lyginami jūsų nustatyto leistino nuokrypio ribose. Jei fiksuojate prekių priėmimą, kiekiai lyginami ir su šiais duomenimis. Kaip sąskaita sutikrinama su važtaraščiu, CMR ir pakavimo lapu, rodome puslapyje apie ',
              { link: 'dokumentų sutikrinimą su DI', href: '/lt/dokumentu-sutikrinimas' },
              '.',
            ],
            [
              { strong: 'Kreditinės ir debetinės sąskaitos.' },
              ' Jos susiejamos su tikslinama sąskaita, kad apskaitoje būtų koreguojama būtent ji. Jei nuorodos į tikslinamą sąskaitą nėra, sprendžia žmogus.',
            ],
            [
              { strong: 'Banko sąskaita.' },
              ' Jei sąskaitoje nurodyta kita banko sąskaita nei tiekėjo kortelėje, sąskaita pažymima ir perduodama žmogui, kad šis pakeitimą patikrintų dar prieš mokėjimą. ',
              { link: 'Europolas perspėja', href: 'https://www.europol.europa.eu/sites/default/files/documents/6_invoice_fraud.pdf' },
              ', kad sukčiai, apsimetę tiekėjais, prašo pakeisti būsimų sąskaitų banko rekvizitus, ir pataria tokį prašymą pasitikrinti, naudojant ankstesnio susirašinėjimo kontaktinius duomenis, o ne nurodytus pačiame prašyme.',
            ],
            [
              { strong: 'Jūsų taisyklės.' },
              ' Taikomos ir jūsų vidaus taisyklės, pavyzdžiui, kas tvirtina didesnės sumos sąskaitas ir kuriam padaliniui ar projektui priskiriama išlaida. DI gali pasiūlyti sąnaudų sąskaitą ir i.SAF naudojamą PVM klasifikatoriaus kodą, o pasiūlymą patvirtina arba pakeičia buhalteris.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Be pastabų patikrinta sąskaita keliauja į apskaitos programą kaip juodraštis, o kitos patenka į peržiūros eilę su nurodyta priežastimi.',
          ],
        },
      ],
    },
    {
      id: 'dirbtinis-intelektas-apskaitoje-ka-vis-tiek-sprendzia-zmogus',
      heading: 'Dirbtinis intelektas apskaitoje: ką vis tiek sprendžia žmogus',
      blocks: [
        {
          type: 'p',
          content: [
            'Šiame sprendime DI padeda buhalterijai skaityti ir tikrinti sąskaitas, bet nieko netvirtina ir mokėjimų neatlieka. Toks principas vadinamas ',
            { link: 'žmogaus dalyvavimu procese', href: '/ai-glossary#human-in-the-loop' },
            '. Žmogus sprendžia šiais atvejais:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'Mokėjimas.' },
              ' Kiekvieną mokėjimą, kaip ir iki šiol, tvirtina vardu nurodytas žmogus.',
            ],
            [
              { strong: 'Pažymėtos sąskaitos.' },
              ' Nesutapimas su užsakymu, nepatvirtintas PVM mokėtojo kodas, galimas dublikatas ar pasikeitusi banko sąskaita.',
            ],
            [
              { strong: 'Nauji tiekėjai ir neįprastos sąskaitos.' },
              ' Tiekėjas, iš kurio sąskaita gauta pirmą kartą, nauja sąskaitos forma ar ranka taisyti skaičiai.',
            ],
            [
              { strong: 'Apskaitos sprendimai.' },
              ' PVM atskaita, sąnaudų sąskaita ir atvirkštinio apmokestinimo atvejai lieka buhalteriui. DI tik siūlo.',
            ],
            [
              { strong: 'Neperskaityti laukai.' },
              ' Sprendimas kuriamas taip, kad DI patikimai neperskaitytą lauką paliktų tuščią, o ne spėtų, ir tokia sąskaita keliautų žmogui. ',
              { link: 'DI gali klysti', href: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf' },
              ' ir tada, kai jo atsakymas atrodo patikimas, todėl išgauti duomenys dar tikrinami pagal taisykles: sumos, kodai ir atitiktis užsakymui.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Kiekvienas DI veiksmas ir kiekvienas žmogaus pataisymas ar patvirtinimas įrašomas į žurnalą, todėl matote, kas ir kada pakeitė duomenis.',
          ],
        },
      ],
    },
    {
      id: 'kada-pakanka-saskaitu-skaitmenizavimo-programos',
      heading: 'Kada pakanka sąskaitų skaitmenizavimo programos',
      blocks: [
        {
          type: 'p',
          content: [
            'Jei sąskaitų gaunate nedaug, jos panašios, o jūsų apskaitos programos skaitmenizavimo modulio pakanka, individualaus sprendimo nereikia. Jis naudingas, kai:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              'sąskaitas reikia tikrinti pagal jūsų užsakymus, sutartis, prekių priėmimo duomenis ar tiekėjų sąrašą, o ne tik perkelti jų duomenis;',
            ],
            [
              'sąskaitos atkeliauja įvairiomis formomis (PDF, skenuotos kopijos, e. sąskaitos), užsienio kalbomis ar po kelias viename faile;',
            ],
            [
              'duomenys turi pasiekti kelias sistemas, pavyzdžiui, ERP ir apskaitos programą;',
            ],
            [
              'reikia jūsų vidaus taisyklių: kas tvirtina didesnės sumos sąskaitas ir kuriam padaliniui ar projektui priskiriama išlaida.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Tinka bet kurios srities mažoms, vidutinėms ir didesnėms įmonėms. Dirbame nuotoliu lietuvių ir anglų kalbomis, todėl vizitų nereikia.',
          ],
        },
      ],
    },
    {
      id: 'pdf-skenuotos-ir-e-saskaitos',
      heading: 'PDF, skenuotos ir e. sąskaitos',
      blocks: [
        {
          type: 'p',
          content: [
            'Apdorojimas priklauso nuo to, kokia forma sąskaita atkeliauja.',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'PDF su tekstu.' },
              ' Apskaitos programų sugeneruotuose PDF failuose tekstas jau yra, todėl DI suranda reikiamus laukus ir eilučių lentelę.',
            ],
            [
              { strong: 'Skenuotos ir nufotografuotos sąskaitos.' },
              ' Pirmiausia atpažįstamas tekstas (',
              { link: 'optinis simbolių atpažinimas, OCR', href: '/ai-glossary#ocr' },
              '), tada nuskaitomi reikiami duomenys. Prastai nuskaitytos ar ranka taisytos sąskaitos patenka į peržiūros eilę.',
            ],
            [
              { strong: 'Struktūrizuotos e. sąskaitos (XML).' },
              ' Pavyzdžiui, sąskaitos pagal Europos elektroninių sąskaitų faktūrų standartą ',
              { link: 'EN 16931', href: 'https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:32017D1870' },
              '. Jų duomenys jau suskirstyti į laukus, todėl atpažinti nieko nereikia, bet patikros lieka tos pačios: tiekėjas, dublikatai, sumos, užsakymas ir banko sąskaita.',
            ],
            [
              { strong: 'Keli dokumentai viename faile.' },
              ' Failas padalijamas į atskiras sąskaitas, o priedai, pavyzdžiui, atliktų darbų aktai, susiejami su sąskaita.',
            ],
            [
              { strong: 'Kitos kalbos.' },
              ' Užsienio tiekėjų sąskaitos skaitomos jų kalba, o duomenys pateikiami vienodu formatu (kalbas sutariame bandomajame projekte).',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Pagal PVM įstatymo 79 straipsnį elektronine laikoma PVM sąskaita faktūra, kuri išrašyta ir gauta elektroniniu formatu, todėl el. paštu gautas PDF taip pat yra elektroninė sąskaita faktūra. Struktūrizuota e. sąskaita skiriasi tuo, kad jos duomenis programa nuskaito be atpažinimo. Nuo 2030 m. liepos 1 d. ES teisėje sąvoka susiaurės: pagal ',
            { link: 'Direktyvą (ES) 2025/516', href: 'https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:32025L0516' },
            ' elektronine sąskaita faktūra bus laikoma tik tokia, kuri išrašyta, perduota ir gauta struktūrizuotu elektroniniu formatu, leidžiančiu ją apdoroti automatiškai. Paprastas PDF be struktūrizuotų duomenų šios sąvokos neatitiks. Mišri sąskaita, kurioje prie PDF pridėti struktūrizuoti duomenys, šią sąvoką atitiks, jei visi teiktini duomenys pateikti struktūrizuotu formatu.',
          ],
        },
      ],
    },
    {
      id: 'kaip-duomenys-po-patikros-patenka-i-apskaita-ir-i-saf',
      heading: 'Kaip duomenys po patikros patenka į apskaitą ir i.SAF',
      blocks: [
        {
          type: 'p',
          content: [
            'Be pastabų patikrinta sąskaita į jūsų apskaitos programą ar ERP patenka kaip juodraštis: su laukais, eilutėmis ir nuoroda į originalų failą. Buhalteris ją peržiūri ir užregistruoja, kaip ir dabar. Duomenis perduodame per apskaitos programos API arba duomenų importą. Jei programa juodraščių nepalaiko, įrašus buhalteris peržiūri prieš importą.',
          ],
        },
        {
          type: 'p',
          content: [
            'Lietuvoje registruoti PVM mokėtojai gaunamų ir išrašomų PVM sąskaitų faktūrų registrų duomenis VMI teikia per i.SAF. Gaunamų PVM sąskaitų faktūrų registre nurodoma sąskaitos serija ir numeris, išrašymo data, tiekėjo PVM mokėtojo kodas ir pavadinimas, sąskaitos tipas (pavyzdžiui, kreditinė), apmokestinamoji vertė, PVM klasifikatoriaus kodas, PVM tarifas ir PVM suma, kaip nurodyta VMI paskelbtame ',
            { link: 'i.SAF duomenų rinkmenos XML struktūros apraše', href: 'https://www.vmi.lt/evmi/documents/20142/847717/i.SAF+duomen%C5%B3+rinkmenos+XML+strukturos+apraso+aprasymas+%281.2.1%29.pdf/51c26115-4709-a1f8-f4c8-61539b900242?t=1623064544672' },
            '. Tai tie patys duomenys, kuriuos DI nuskaito ir patikrina, todėl klaidą galima pastebėti dar gaunant sąskaitą. Tai svarbu, nes ',
            { link: 'VMI', href: 'https://www.vmi.lt/evmi/pvm-s%C4%85skait%C5%B3-fakt%C5%ABr%C5%B3-registr%C5%B3-duomen%C5%B3-teikimas-ir-tikslinimas' },
            ' savo iniciatyva netaiso jau pateiktų registrų duomenų, o apie klaidas ar neatitikimus mokesčių mokėtoją informuoja elektroniniu būdu.',
          ],
        },
        {
          type: 'p',
          content: [
            'VMI nurodo kelis i.SAF duomenų teikimo būdus, pavyzdžiui, XML rinkmeną, žiniatinklio paslaugą arba duomenų įvedimą rankiniu būdu tiesiogiai į i.SAF. Jūsų pasirinktas būdas nesikeičia, o i.SAF duomenų VMI mes neteikiame.',
          ],
        },
        {
          type: 'p',
          content: [
            'Originalus failas lieka nepakeistas. Pagal PVM įstatymo 78 straipsnį gautų PVM sąskaitų faktūrų saugojimo terminas yra 10 metų nuo jų išrašymo dienos, o per visą šį laiką turi būti užtikrintas jų kilmės autentiškumas, turinio vientisumas ir įskaitomumas, todėl išgauti duomenys saugomi šalia originalo, o ne vietoj jo.',
          ],
        },
      ],
    },
    {
      id: 'kas-galioja-dabar-e-saskaitos-fakturos-ir-i-saf',
      heading: 'Kas galioja dabar: e. sąskaitos faktūros ir i.SAF',
      blocks: [
        {
          type: 'p',
          content: [
            '2026 m. gruodžio 18 d. duomenimis:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'i.SAF.' },
              ' Lietuvoje registruoti PVM mokėtojai, ',
              { link: 'išskyrus taikančius smulkiojo verslo schemą', href: 'https://www.vmi.lt/evmi/apskaita-pvm-s%C4%85skait%C5%B3-fakt%C5%ABr%C5%B3-registras-78-str.-' },
              ', gaunamų ir išrašomų PVM sąskaitų faktūrų registrų duomenis VMI privalo teikti per ',
              { link: 'i.SAF', href: 'https://www.vmi.lt/evmi/i.saf2' },
              '. Ši prievolė taikoma nuo 2016 m. spalio 1 d. Pateikimo terminai: už mėnesį ar ketvirtį iki kito mėnesio 20 dienos, už pusmetį iki kito pusmečio pirmo mėnesio 20 dienos.',
            ],
            [
              { strong: 'E. sąskaitos tarp įmonių.' },
              ' Pagal PVM įstatymą elektroninė PVM sąskaita faktūra gali būti naudojama tik tuo atveju, kai yra išankstinis pirkėjo sutikimas. ',
              { link: 'Įstatymo suvestinėje redakcijoje nuo 2027 m. sausio 1 d.', href: 'https://www.e-tar.lt/portal/lt/legalAct/TAR.ED68997709F5/aehNuryNOF' },
              ' ši nuostata nepakeista. Privalomų e. sąskaitų tarp įmonių šalies viduje PVM įstatymas nenustato, todėl tiekėjai gali siųsti popierines sąskaitas arba, jums sutikus, PDF ir kitas elektronines sąskaitas.',
            ],
            [
              { strong: 'Viešasis sektorius.' },
              ' Perkančiosios organizacijos Europos elektroninių sąskaitų faktūrų standartą atitinkančias sąskaitas gauna per ',
              { link: 'SABIS', href: 'https://finmin.lrv.lt/lt/paslaugos/SABIS/pareiga-tiekejams-naudoti-sabis-teikiant-saskaitas-perkanciosioms-organizacijoms/' },
              ', todėl tiekėjai joms visas sąskaitas, nepriklausomai nuo vertės, privalo teikti per šią sistemą.',
            ],
            [
              { strong: 'ES taisyklės.' },
              ' Direktyva (ES) 2025/516 nuo 2025 m. balandžio 14 d. leidžia valstybėms narėms nustatyti prievolę išrašyti e. sąskaitas faktūras šalies viduje ir numatyti, kad tam nereikia gavėjo sutikimo. Nuo 2030 m. liepos 1 d. sąskaitos už tarpvalstybinį prekių tiekimą ir paslaugų teikimą tarp ES įmonių turės būti elektroninės ir atitikti Europos elektroninių sąskaitų faktūrų standartą, o tokiems sandoriams bus taikomi skaitmeninių ataskaitų teikimo reikalavimai. Nuo tos pačios dienos tokiems sandoriams Europos standartą atitinkančiai e. sąskaitai faktūrai gavėjo sutikimo nereikės.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Datos, nuo kurios e. sąskaitos būtų privalomos ir šalies viduje, PVM įstatyme šiandien nėra. Kol jos nėra, tiekėjai gali siųsti įvairių formatų sąskaitas, todėl sprendimas, kuris PDF, skenuotas ir struktūrizuotas sąskaitas tikrina pagal tas pačias taisykles, tinka ir dabar, ir tada, kai struktūrizuotų e. sąskaitų daugės.',
          ],
        },
      ],
    },
    {
      id: 'kaip-pradedame',
      heading: 'Kaip pradedame',
      blocks: [
        {
          type: 'ol',
          items: [
            [
              { strong: 'Konfidencialumo sutartis.' },
              ' Ją pasirašome prieš gaudami bet kokias jūsų sąskaitas. Jei pavyzdžiuose liks asmens duomenų, kartu pasirašome ir duomenų tvarkymo sutartį.',
            ],
            [
              { strong: 'Vienas pavyzdinis rinkinys.' },
              ' Atsiunčiate kelių tiekėjų sąskaitas tokiomis formomis, kokiomis jas gaunate (PDF, skenuotas, e. sąskaitas), ir, jei galite, atitinkamus užsakymus. Asmens duomenis, kurių patikrai nereikia, užtamsinkite.',
            ],
            [
              { strong: 'Rašytinė pastaba.' },
              ' Aprašome, ką DI patikrintų, kas liktų žmogui ir kaip duomenys patektų į jūsų apskaitos programą.',
            ],
            [
              { strong: 'Bandomasis projektas.' },
              ' Jei nuspręsite tęsti, sistema pirmiausia veiks lygiagrečiai su įprastu darbu, vadinamuoju šešėliniu režimu: buhalterija dirbs kaip įprasta, o rezultatus palyginsime. Prieš pradėdami mokamus darbus, raštu pateikiame pasiūlymą su darbų apimtimi ir kaina.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Visą kūrimo eigą nuo prototipo iki priežiūros aprašome ',
            { link: 'dokumentų tikrinimo paslaugos puslapyje', href: '/services/document-checking' },
            ', o kaip įvertinti bandomąjį projektą, rašome straipsnyje apie ',
            { link: 'verslo procesų automatizavimą su DI', href: '/blog/ai-business-process-automation' },
            '.',
          ],
        },
      ],
    },
    {
      id: 'duomenys-ir-saugumas',
      heading: 'Duomenys ir saugumas',
      blocks: [
        {
          type: 'ul',
          items: [
            [
              'Konfidencialumo sutartį pasirašome prieš gaudami jūsų sąskaitas ar kitus duomenis.',
            ],
            [
              'Sąskaitose būna asmens duomenų, pavyzdžiui, tiekėjų, kurie yra fiziniai asmenys, vardų ir pavardžių. Kai juos tvarkome jūsų vardu, esame jūsų duomenų tvarkytojas pagal ',
              { link: 'duomenų tvarkymo sutartį', href: '/ai-glossary#data-processing-agreement' },
              ', kurią numato ',
              { link: 'Bendrojo duomenų apsaugos reglamento (BDAR) 28 straipsnis', href: 'https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:32016R0679' },
              '.',
            ],
            [
              'Gaunamas sąskaitas laikome nepatikima įvestimi, nes faile gali būti ',
              { link: 'paslėptų nurodymų', href: 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/' },
              ', pakeičiančių DI elgesį (',
              { link: 'įvesties manipuliacija', href: '/ai-glossary#prompt-injection' },
              '). Todėl DI žingsnis, kuris sąskaitas skaito, negali atlikti mokėjimų, siųsti laiškų ar keisti tiekėjų duomenų.',
            ],
            [
              'Prašome tik tos prieigos, kurios reikia užduočiai, o kai darbas leidžia, tik skaitymo prieigos arba išvalytų duomenų eksporto.',
            ],
            [
              'Kai duomenys turi likti jūsų įmonėje, sprendimą galime sukurti naudodami atviruosius modelius, veikiančius jūsų pačių infrastruktūroje.',
            ],
            [
              'Projektui pasibaigus jūsų medžiagą ištriname arba grąžiname, kaip pasirinksite, išskyrus tai, ką privalome saugoti pagal teisės aktus.',
            ],
            [
              'Daugiau apie tai, kur tvarkomi duomenys, rašome straipsnyje apie ',
              { link: 'duomenų saugumą naudojant DI', href: '/blog/data-security-for-ai' },
              '.',
            ],
          ],
        },
      ],
    },
    {
      id: 'susije-puslapiai',
      heading: 'Susiję puslapiai',
      blocks: [
        {
          type: 'ul',
          items: [
            [
              { link: 'Dokumentų tikrinimas ir duomenų išgavimas su DI', href: '/services/document-checking' },
              ': visa paslauga, darbo eiga, duomenys ir saugumas.',
            ],
            [
              { link: 'Dokumentų sutikrinimas su DI', href: '/lt/dokumentu-sutikrinimas' },
              ': sąskaita, važtaraštis, CMR ir pakavimo lapas lyginami tarpusavyje.',
            ],
            [
              { link: 'Sąskaitų importas į „Rivilę“', href: '/lt/rivile-saskaitu-importas' },
              ': kuo skiriasi „Rivile GAMA“ ir „Rivile ERP“, kokių duomenų reikia ir ką verta išbandyti pirmiausia.',
            ],
            [
              { link: 'Sąrašų palyginimo įrankis', href: '/lt/sarasu-palyginimas' },
              ': įklijuokite sąskaitos ir važtaraščio eilutes ir pamatysite, kurie kodai ar kiekiai skiriasi; duomenys apdorojami tik jūsų naršyklėje.',
            ],
            [
              { link: 'Verslo procesų automatizavimas su DI', href: '/services/process-automation' },
              ': kai norite automatizuoti visą pirkimų ar apskaitos procesą, ne tik sąskaitų priėmimą.',
            ],
            [
              { link: 'Ką automatizuoti pirmiausia su DI', href: '/blog/ai-business-process-automation#pavyzdys-tiekeju-saskaitu-fakturu-automatizavimas-su-di' },
              ': tiekėjų sąskaitų pavyzdys žingsnis po žingsnio ir rodikliai bandomajam projektui įvertinti.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Sąskaitų tikrinimas yra viena iš mūsų paslaugų. Taip pat kuriame DI agentus ir DI produktus, padedame diegti DI ir rengti DI strategiją, teikiame programinės įrangos inžinerijos paslaugas. Visas paslaugas rasite ',
            { link: 'paslaugų puslapyje', href: '/services' },
            '.',
          ],
        },
      ],
    },
  ],
  faq: {
    heading: 'DUK',
    items: [
      {
        question: 'Ar DI pakeis buhalterį?',
        answer: 'Ne. DI perskaito sąskaitas, užpildo laukus ir pažymi neatitikimus. Buhalteris, kaip ir dabar, sprendžia dėl apskaitos įrašų, PVM atskaitos ir pažymėtų sąskaitų, o mokėjimus tvirtina atsakingas žmogus. Mūsų sprendimas skirtas tam, kad mažiau tektų perrašyti ranka. Atsakomybė už apskaitą lieka jūsų įmonėje.',
      },
      {
        question: 'Ar DI gali suklysti?',
        answer: 'Gali, todėl pats nieko netvirtina. Pažymėtas sąskaitas ir mokėjimus tvirtina vardu nurodytas žmogus, o visi veiksmai įrašomi į žurnalą, tad matote, ką ir kada DI padarė. Prieš paleidimą patikras išbandome vertinimo rinkiniais, o bandomajame projekte rezultatus palyginame su įprastu buhalterijos darbu.',
      },
      {
        question: 'Kuo tai skiriasi nuo sąskaitų skaitmenizavimo programos?',
        answer: 'Sąskaitų faktūrų skaitmenizavimo ir atpažinimo įrankiai nuskaito sąskaitų duomenis. Jei toks įrankis jau veikia jūsų apskaitos programoje ir jo pakanka, naudokite jį. Individualus sprendimas reikalingas, kai sąskaitas norite tikrinti pagal savo užsakymus, sutartis, tiekėjų sąrašą ir taisykles, vienoje vietoje apdoroti PDF failus, skenuotas sąskaitas ir e. sąskaitas arba sujungti kelias sistemas.',
      },
      {
        question: 'Ar tinka e. sąskaitos ir skenuotos sąskaitos?',
        answer: 'Taip. Struktūrizuotų e. sąskaitų atpažinti nereikia, todėl jos iš karto tikrinamos pagal taisykles. Skenuotose sąskaitose pirmiausia atpažįstamas tekstas, o prastai nuskaitytos sąskaitos keliauja žmogui. Visiems formatams taikomos tos pačios patikros.',
      },
      {
        question: 'Ar reikės keisti apskaitos programą?',
        answer: 'Ne, jei jūsų apskaitos programa ar ERP turi API arba duomenų importą: per juos ir perduodame duomenis. Per pirmąjį pokalbį pasakykite, kokią programą naudojate, ir patikrinsime, kurį iš šių būdų ji turi. Jei neturi nė vieno, tai irgi pasakysime.',
      },
      {
        question: 'Ar jūs teikiate i.SAF duomenis VMI?',
        answer: 'Ne. Jūsų įmonė ir toliau teikia i.SAF duomenis VMI tuo pačiu būdu kaip iki šiol. Mūsų sprendimas sąskaitų duomenis patikrina dar prieš jiems patenkant į apskaitą.',
      },
      {
        question: 'Per kiek laiko sukuriamas sąskaitų tikrinimo sprendimas?',
        answer: 'Pirmąjį prototipą, kuris veikia su jūsų pačių sąskaitomis, paprastai parengiame per kelias savaites. Kiek truks visas kūrimas, priklauso nuo to, su kiek sistemų sprendimas bus susietas, o etapus ir terminus suderiname rašytiniame pasiūlyme.',
      },
      {
        question: 'Kiek kainuoja sąskaitų tikrinimo sprendimas?',
        answer: 'Kaina priklauso nuo apimties: iš kiek tiekėjų ir kokių formatų sąskaitas apdorojame, su kiek sistemų sprendimas susietas ir kiek patikrų reikia. Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas. Prieš pradėdami mokamus darbus, raštu pateikiame pasiūlymą su darbų apimtimi ir kaina.',
      },
    ],
  },
  sources: {
    heading: 'Šaltiniai',
    items: [
      {
        title: 'Lietuvos Respublikos pridėtinės vertės mokesčio įstatymas, suvestinė redakcija nuo 2026 m. liepos 1 d. iki 2026 m. gruodžio 31 d. (78, 79 ir 80 straipsniai), Teisės aktų registras, žiūrėta 2026 m. gruodžio 18 d.',
        url: 'https://www.e-tar.lt/portal/lt/legalAct/TAR.ED68997709F5/SyuwJSCZTS',
      },
      {
        title: 'Lietuvos Respublikos pridėtinės vertės mokesčio įstatymas, suvestinė redakcija nuo 2027 m. sausio 1 d., Teisės aktų registras, žiūrėta 2026 m. gruodžio 18 d.',
        url: 'https://www.e-tar.lt/portal/lt/legalAct/TAR.ED68997709F5/aehNuryNOF',
      },
      {
        title: 'PVM sąskaitų faktūrų registrų duomenų teikimas ir tikslinimas, VMI, žiūrėta 2026 m. gruodžio 18 d.',
        url: 'https://www.vmi.lt/evmi/pvm-s%C4%85skait%C5%B3-fakt%C5%ABr%C5%B3-registr%C5%B3-duomen%C5%B3-teikimas-ir-tikslinimas',
      },
      {
        title: 'Apskaita, PVM sąskaitų faktūrų registras (78 str.), VMI, KM1236 (2025 m. liepos 10 d.) ir KM1240 (2025 m. gruodžio 15 d.)',
        url: 'https://www.vmi.lt/evmi/apskaita-pvm-s%C4%85skait%C5%B3-fakt%C5%ABr%C5%B3-registras-78-str.-',
      },
      {
        title: 'i.SAF, VMI, žiūrėta 2026 m. gruodžio 18 d.',
        url: 'https://www.vmi.lt/evmi/i.saf2',
      },
      {
        title: 'i.SAF duomenų rinkmenos XML struktūros aprašo aprašymas, versija 1.2.1, VMI, 2016 m. spalio 12 d.',
        url: 'https://www.vmi.lt/evmi/documents/20142/847717/i.SAF+duomen%C5%B3+rinkmenos+XML+strukturos+apraso+aprasymas+%281.2.1%29.pdf/51c26115-4709-a1f8-f4c8-61539b900242?t=1623064544672',
      },
      {
        title: 'Ūkio subjektų / mokesčių mokėtojų duomenų teikimo išorinėms sistemoms žiniatinklio paslaugos specifikacija, v5.0, VMI, 2023 m. liepos 18 d.',
        url: 'https://www.vmi.lt/evmi/documents/20142/847717/Ukio+subjektu_mokesciu+moketoju+duomenu+teikimas+i.MAS-MMIS+v.5.0.pdf/e10be588-080c-a5c4-37bc-e4ce36336446?t=1691046462178',
      },
      {
        title: 'Pareiga tiekėjams teikti sąskaitas perkančiosioms organizacijoms per SABIS, Lietuvos Respublikos finansų ministerija, atnaujinta 2026 m. balandžio 14 d.',
        url: 'https://finmin.lrv.lt/lt/paslaugos/SABIS/pareiga-tiekejams-naudoti-sabis-teikiant-saskaitas-perkanciosioms-organizacijoms/',
      },
      {
        title: 'Tarybos direktyva (ES) 2025/516, kuria dėl skaitmeniniam amžiui pritaikytų PVM taisyklių iš dalies keičiama Direktyva 2006/112/EB, Europos Sąjungos oficialusis leidinys, 2025 m. kovo 25 d.',
        url: 'https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:32025L0516',
      },
      {
        title: 'Komisijos įgyvendinimo sprendimas (ES) 2017/1870 dėl nuorodos į Europos elektroninių sąskaitų faktūrų standartą paskelbimo, Europos Sąjungos oficialusis leidinys, 2017 m. spalio 17 d.',
        url: 'https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:32017D1870',
      },
      {
        title: 'PVM mokėtojo kodo tikrinimas (sistema VIES), Your Europe, Europos Sąjunga, žiūrėta 2026 m. gruodžio 18 d.',
        url: 'https://europa.eu/youreurope/business/finance-and-tax/vat/check-vat-number-vies/index_lt.htm',
      },
      {
        title: 'Invoice fraud (#CyberScams), Europolas, anglų kalba',
        url: 'https://www.europol.europa.eu/sites/default/files/documents/6_invoice_fraud.pdf',
        en: 'Invoice fraud (#CyberScams)',
      },
      {
        title: 'Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (NIST AI 600-1), JAV nacionalinis standartų ir technologijų institutas (NIST), 2024 m. liepa, anglų kalba',
        url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf',
        en: 'Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (NIST AI 600-1)',
      },
      {
        title: 'LLM01:2025 Prompt Injection, OWASP GenAI Security Project, žiūrėta 2026 m. gruodžio 18 d., anglų kalba',
        url: 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/',
        en: 'LLM01:2025 Prompt Injection, OWASP GenAI Security Project',
      },
      {
        title: 'Reglamentas (ES) 2016/679 (Bendrasis duomenų apsaugos reglamentas), Europos Sąjungos oficialusis leidinys, 2016 m. gegužės 4 d.',
        url: 'https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:32016R0679',
      },
    ],
  },
  cta: {
    id: 'pradekite-nuo-vieno-saskaitu-rinkinio',
    heading: 'Pradėkite nuo vieno sąskaitų rinkinio',
    blocks: [
      {
        type: 'p',
        content: [
          'Parašykite mums ',
          { link: 'kontaktų puslapyje', href: '/contact' },
          ', kokias sąskaitas gaunate ir kur jos šiandien perrašomos ar tikrinamos ranka. Pirmiausia pasirašome konfidencialumo sutartį, tada atsiunčiate vieną pavyzdinį rinkinį, o mes raštu aprašome, ką DI patikrintų ir ką tvirtintų žmogus. Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas.',
        ],
      },
    ],
  },
};

export default content;
