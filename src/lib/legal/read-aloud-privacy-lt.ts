import { COMPANY, READ_ALOUD_PRIVACY_UPDATED, mail } from './company';
import type { LegalDoc } from './types';

const contact = mail(COMPANY.emails.general);
const office = COMPANY.street + ', ' + COMPANY.city + ', Lietuva';

/**
 * The Lithuanian text of `read-aloud-privacy-en.ts`: the same sections, in the same order, with the same links. The
 * app's own words (menu items, buttons, file names) stay in English, as the app shows them.
 */
export const readAloudPrivacyLt: LegalDoc = {
  lang: 'lt',
  eyebrow: 'Read Aloud for Code',
  title: 'Read Aloud for Code privatumo politika',
  updatedLabel: 'Atnaujinta',
  updated: READ_ALOUD_PRIVACY_UPDATED.lt,
  intro:
    'Kaip Windows programa Read Aloud for Code tvarko tai, ką skaito. Trumpai: internetiniai balsai skaitomą tekstą siunčia Microsoft, kad jis būtų paverstas kalba, visa kita vyksta jūsų kompiuteryje, o Maxwell Software Solutions nieko nerenka.',
  contentsLabel: 'Turinys',
  meta: {
    title: 'Read Aloud for Code privatumo politika',
    description:
      'Read Aloud for Code nieko nerenka. Ką ji skaito, kas lieka jūsų kompiuteryje, kaip veikia internetiniai Microsoft balsai ir pasirenkamas Azure balsas.',
  },
  sections: [
    {
      id: 'short',
      title: 'Trumpai',
      blocks: [
        {
          kind: 'ul',
          items: [
            'Numatytasis balsas veikia internetu. Kai jis skaito, skaitomas tekstas siunčiamas į Microsoft internetinę kalbos sintezės paslaugą, tą pačią, kurią naudoja Microsoft Edge funkcija „Skaityti garsiai“, ir grįžta garso įrašas. Per mus jis nekeliauja.',
            'Jei norite, kad viskas liktų jūsų kompiuteryje, nustatymuose pasirinkite Kokoro arba Windows balsą. Tada tai, ką skaitote, niekur nesiunčiama.',
            'Per programą mes nieko nerenkame: jokios paskyros, analitikos, telemetrijos, sekimo ar reklamos.',
            'Jei įvedate savo Azure Speech raktą ir pasirenkate Azure balsą, skaitomas tekstas siunčiamas į jūsų pačių Azure Speech išteklių su jūsų raktu.',
            'Prie Claude Code programa jungiasi tik jums sutikus ir tik jūsų kompiuteryje (127.0.0.1).',
            'Klausimai: ' + contact + '.',
          ],
        },
      ],
    },
    {
      id: 'who',
      title: 'Kas mes esame',
      blocks: [
        {
          kind: 'p',
          text: 'Read Aloud for Code leidžia Maxwell software solutions, MB („mes“). Ši politika taikoma programai. Mūsų svetainė turi savo [privatumo politiką](/privacy).',
        },
        {
          kind: 'dl',
          rows: [
            { term: 'Leidėjas', def: COMPANY.registerName },
            { term: 'Įmonės kodas', def: COMPANY.code },
            { term: 'Buveinė', def: office },
            { term: 'Kontaktai', def: contact },
          ],
        },
      ],
    },
    {
      id: 'on-your-pc',
      title: 'Ką programa skaito',
      blocks: [
        {
          kind: 'p',
          text: 'Programa garsiai skaito tekstą, kurį jai pateikiate: Claude Code atsakymus (kai ją prijungiate prie Claude Code), pažymėtą tekstą, iškarpinėje esantį tekstą ir ekrano sritį, kurią apibrėžiate. Skaito balsu, kurį pasirenkate dėklo meniu arba nustatymuose.',
        },
        {
          kind: 'ul',
          items: [
            '**Iškarpos.** Kai apibrėžiate sritį, programa nufotografuoja ją ir siaurą paraštę aplink (apie 6 mm, nes ranka brėžiamas stačiakampis lengvai užkliudo tekstą). Vaizde esantį tekstą jūsų kompiuteryje atpažįsta Windows įdiegtas teksto atpažinimas. Nedidelis modelis jūsų kompiuteryje nusprendžia, kurios dalys yra sąsajos tekstas ir praleidžiamos. Vaizdas, tekstas ir šie sprendimai laikomi atmintyje tik tol, kol skaitoma, ir į diską neįrašomi. Vaizdas niekur nesiunčiamas; balsui perduodamas tik likęs tekstas.',
            '**Pažymėtas tekstas.** Kad perskaitytų pažymėtą tekstą, programa jį nukopijuoja (kaip Ctrl+C) ir po to grąžina tai, kas iškarpinėje buvo. Jei Windows esate įjungę iškarpinės istoriją (Win+V), nukopijuotas tekstas atsiranda ir joje, kaip ir bet kuri kopija. Terminale programa jokių klavišų nesiunčia: ji skaito tai, kas jau yra iškarpinėje. Terminalą ji atpažįsta pagal priekyje esančios programos pavadinimą.',
            '**Balsai.** Kokoro balsai ir Windows balsas kalbą kuria jūsų kompiuteryje. Internetiniai balsai to nedaro, žr. [Internetiniai balsai](#online-voices).',
            'Programa nesaugo to, ką skaito, nei kaip teksto, nei kaip garso, ir pati nesiunčia jokių žurnalų ar strigčių ataskaitų. Vienintelė išimtis, kurią galite įjungti tik ranka, aprašyta skyriuje [Kas laikoma jūsų kompiuteryje](#stored).',
          ],
        },
      ],
    },
    {
      id: 'online-voices',
      title: 'Internetiniai balsai',
      blocks: [
        {
          kind: 'p',
          text: 'Numatytasis programos balsas yra Sonia (britų anglų kalba), vienas iš šešių į programą įdėtų Microsoft Edge internetinių balsų: Sonia, Ryan, Libby, Aria, Jenny ir Guy. Jiems nereikia nei rakto, nei nustatymų. Kol pasirinktas vienas iš jų:',
        },
        {
          kind: 'ul',
          items: [
            'Skaitomas tekstas šifruotu ryšiu siunčiamas į Microsoft internetinę kalbos sintezės paslaugą (speech.platform.bing.com), tą pačią, kurią naudoja Microsoft Edge funkcija „Skaityti garsiai“, kartu su balso pavadinimu ir greičiu. Paslauga grąžina garso įrašą. Kad atsakymas ateitų greičiau, ta pati teksto dalis gali būti išsiųsta dviem ryšiais iš karto.',
            'Programa nesiunčia jokios jūsų paskyros, vardo ar rakto. Kiekvienu ryšiu perduodama tai, ko paslauga reikalauja iš kiekvieno ryšio: laikas, iš laiko sudarytas žetonas ir tik tam ryšiui sugeneruoti atsitiktiniai skaičiai. Kaip ir bet kuri interneto paslauga, Microsoft paslauga mato jūsų IP adresą.',
            'Kad skaitymas prasidėtų greitai, programa ryšius su šia paslauga užmezga šiek tiek iš anksto: kai pasileidžia, kai dirba Claude Code ir kai paspaudžiate skaitymo spartųjį klavišą. Ji laiko juos atvirus iki pusvalandžio po paskutinio naudojimo. Joks tekstas nesiunčiamas, kol niekas neskaitoma.',
            'Kai paslauga atsako lėtai arba yra nepasiekiama, vietoj jos skaito Kokoro balsas jūsų kompiuteryje, o jei ir jis negali, Windows balsas.',
          ],
        },
        {
          kind: 'p',
          text: 'Tekstas nekeliauja per mus, ir mes jo niekada nematome. Ką Microsoft daro su tuo, ką gauna, nustato pačios Microsoft sąlygos ir [Microsoft privatumo patvirtinimas](https://privacy.microsoft.com/privacystatement), o ne ši politika. Jei norite, kad viskas liktų jūsų kompiuteryje, nustatymuose pasirinkite Kokoro arba Windows balsą: tada niekas nesiunčiama. Tai pasakoma ir lange, kuriame programa klausia prieš prisijungdama prie Claude Code.',
        },
      ],
    },
    {
      id: 'local-voices',
      title: 'Kokoro balsai ir Windows balsas',
      blocks: [
        {
          kind: 'p',
          text: 'Kokoro balsai veikia jūsų kompiuteryje, naudodami su programa pateikiamą modelį. Windows balsas yra pačios Windows kalbos sintezės variklis jūsų kompiuteryje. Su bet kuriuo iš jų programa niekur nesiunčia to, ką skaitote.',
        },
      ],
    },
    {
      id: 'azure',
      title: 'Pasirenkamas Azure balsas',
      blocks: [
        {
          kind: 'p',
          text: 'Azure balsas išjungtas, kol programoje neįvedate savo Azure Speech rakto ir regiono ir jo nepasirenkate. Kai jis skaito, programa skaitomą tekstą HTTPS ryšiu siunčia į jūsų pačių Azure Speech išteklių jūsų nurodytame regione su jūsų raktu ir gauna garso įrašą. Microsoft tą tekstą tvarko pagal jūsų pačių sutartį su Microsoft dėl Azure. Jis nekeliauja per mus, ir mes niekada nematome nei jūsų rakto, nei teksto. Be rakto arba pasirinkus kitą balsą į Azure niekas nesiunčiama.',
        },
        {
          kind: 'p',
          text: 'Jūsų raktas saugomas jūsų kompiuteryje, užšifruotas Windows duomenų apsauga taip, kad jį perskaityti galėtų tik jūsų Windows naudotojas. Bet kada galite jį pašalinti nustatymuose (**Remove**). Jei Azure nepasiekiamas, skaito balsas jūsų kompiuteryje.',
        },
      ],
    },
    {
      id: 'extensions',
      title: 'Plėtiniai, kuriuos pridedate patys',
      blocks: [
        {
          kind: 'p',
          text: 'Programa gali įkelti plėtinius, kuriuos patys įdedate į jos aplanką „Extensions“, pavyzdžiui, papildomus balsus. Pati ji jokio plėtinio neatsisiunčia, o be plėtinių veikia tiksliai taip, kaip čia aprašyta. Plėtinys veikia jūsų kompiuteryje su programos teisėmis. Plėtinys, naudojantis internetinį balsą, skaitomą tekstą siunčia to balso paslaugai pagal savo autoriaus ir tos paslaugos sąlygas, o ne mūsų. Pati programa dėl plėtinio nieko nesiunčia, ir mes iš jo nieko negauname. Plėtinys gali rašyti savo eilutes į programos žurnalą. Nustatymuose rodomi įdiegti plėtiniai, ir kiekvieną galite išjungti.',
        },
      ],
    },
    {
      id: 'claude-code',
      title: 'Prisijungimas prie Claude Code',
      blocks: [
        {
          kind: 'ul',
          items: [
            'Prieš prisijungdama programa paklausia. Tik jums sutikus (**Connect**) ji įrašo du įrašus (kabliukus, angl. hooks) į Claude Code nustatymus faile `%USERPROFILE%\\.claude\\settings.json` (arba faile `settings.json` aplanke, kurį nurodo `CLAUDE_CONFIG_DIR`, jei jį nustatėte; sutikimo lange failas parodomas). Ji išsaugo failo, koks jis buvo, atsarginę kopiją. Visi kiti failo nustatymai išlieka, o pats failas perrašomas įprastu išdėstymu (dviejų tarpų įtrauka). Jei vėliau paleidžiant programą jos prievadas užimtas, programa pakeičia prievadą savo dviejuose įrašuose ir jums apie tai praneša.',
            'Su šiais įrašais Claude Code siunčia programai dviejų rūšių kreipinius adresu 127.0.0.1, kurį pasiekti gali tik programos jūsų pačių kompiuteryje: vieną, kai išsiunčiate užklausą, ir kitą, kai parodomas atsakymas. Kreipinius iš interneto puslapių programa atmeta.',
            'Užklausos kreipinyje yra jūsų užklausos tekstas, nes taip jį siunčia Claude Code. Programa iš jo naudoja tik sesijos identifikatorių ir jos stenogramos failo vietą, kad žinotų, kuriame lange rašėte. Pačios užklausos ji nenaudoja, nesaugo ir į žurnalą nerašo.',
            'Atsakymo kreipinyje yra atsakymo tekstas. Programa jį garsiai perskaito jūsų pasirinktu balsu, jei ta sesija yra ekrane. Taigi su internetiniu balsu atsakymo tekstas siunčiamas to balso paslaugai, kaip aprašyta aukščiau. Kodo blokų eilutės praleidžiamos dar prieš tekstui pasiekiant bet kurį balsą.',
            'Atsakymo tekstą programa laiko atmintyje iki dešimties minučių, tik tam, kad ta pati dalis nebūtų perskaityta du kartus. Į diską ji jo niekada neįrašo.',
            '**Ekrane matoma sesija.** Kad žinotų, kuri sesija yra priešais jus, programa žiūri į priekyje esančio lango pavadinimą, į tai, ar tas langas priklauso Claude darbalaukio programai (ir kuriai jos kopijai, jei naudojate kelias), į sesijos stenogramos failo pradžią (dėl vieno lauko, nurodančio, kas pradėjo sesiją) ir į sesijų įrašus, kuriuos Claude darbalaukio programa laiko jūsų kompiuteryje (kuri sesija rodoma). Nieko iš to ji nesaugo diske ir niekur nesiunčia. Tai, ką fone paleidžia kitos programos, niekada neskaitoma.',
            'Jei prie Claude Code prijungta kita skaitymo programa, sutikimo lange jos įrašai išvardijami. Prisijungiant jie atidedami į failą šalia Claude Code nustatymų failo, `settings.readaloud-set-aside.json`, o atsijungiant grąžinami. Jei mūsų programos įrašus iš failo pašalinate patys, kitą kartą pasileidusi programa grąžina kitos skaitymo programos įrašus ir jums apie tai praneša.',
            'Dėklo meniu punktas **Disconnect from Claude Code** įrašus pašalina. Programos pašalinimas jų nepašalina: Windows Store programoms nevykdo jokio valymo žingsnio. Jei ketinate programą pašalinti, pirmiausia atsijunkite.',
            'Nesvarbu, ar ji prijungta, programa perskaito Claude Code nustatymų failą, kai pasileidžia ir kai atidaromas jos meniu ar nustatymai, kad žinotų, ar yra prijungta, o pasileisdama perskaito ir Claude darbalaukio programos sesijų įrašus. Skaitymas nieko nekeičia; nieko iš to ji nesaugo diske ir niekur nesiunčia.',
            'Claude Code, veikiantis WSL viduje, šioje versijoje neskaitomas. Kad galėtų jums apie tai pranešti, programa patikrina, ar jau veikiančioje WSL distribucijoje yra Claude Code aplankas: prieš siūlydama prisijungti ir vieną kartą, praėjus dešimčiai minučių nuo paleidimo, jei ji prijungta, bet negavo nė vieno kreipinio. Ji WSL nepaleidžia ir neskaito to, kas yra tame aplanke.',
          ],
        },
      ],
    },
    {
      id: 'stored',
      title: 'Kas laikoma jūsų kompiuteryje',
      blocks: [
        {
          kind: 'table',
          caption: 'Failai, kuriuos programa laiko savo aplanke, skirtame jūsų Windows paskyrai',
          head: ['Kas', 'Kodėl'],
          rows: [
            [
              'Nustatymai (`settings.json`)',
              'Jūsų balsas ir greitis, pakeisti spartieji klavišai, ar rodoma skaitymo juosta ir kur, ar jau rodytas pirmojo paleidimo langas, ar skaitomi Claude Code atsakymai ir kuriuos plėtinius išjungėte.',
            ],
            ['Azure raktas ir regionas', 'Tik jei juos įvedate; užšifruoti jūsų Windows naudotojui.'],
            [
              'Claude Code nustatymų atsarginės kopijos',
              'Iki dešimties kopijų, po vieną kiekvienam programos atliekamam Claude Code nustatymų pakeitimui: failas, koks jis buvo prieš pirmąjį programos pakeitimą, ir devynios naujausios.',
            ],
            [
              'Žurnalas (`log.txt`)',
              'Pačios programos pranešimai ir klaidos, ne daugiau kaip 512 KB: tokios eilutės kaip „spartųjį klavišą užėmusi kita programa“, kuris balsas naudojamas, per kiek laiko prasidėjo skaitymas, ir pirmieji aštuoni Claude Code sesijos identifikatoriaus simboliai. Programa į žurnalą nerašo to, kas buvo skaityta, jūsų užklausų ar rakto. Netikėtos klaidos pranešimas įrašomas toks, koks yra, ir jame gali būti pacituota dalis teksto, ties kuriuo klaida įvyko.',
            ],
          ],
        },
        {
          kind: 'p',
          text: 'Nė vienas šių failų niekur nesiunčiamas. Galite juos ištrinti bet kada, o pašalinus programą Windows pašalina visą aplanką.',
        },
        {
          kind: 'p',
          text: 'Programa nesaugo to, ką skaito, nei kaip teksto, nei kaip garso. Yra viena išimtis, kurią galite įjungti tik ranka: jei į `settings.json` įrašote eilutę `RecordFolder`, programa kiekvienos internetinio Microsoft balso sukurtos dalies garsą taip pat išsaugo kaip garso failą tame aplanke, balsui patikrinti. Programoje tam nėra jokio valdiklio, ir tai išjungta, kol to patys neįrašote.',
        },
        {
          kind: 'p',
          text: 'Už šio aplanko ribų, tik jums sutikus: du įrašai Claude Code nustatymuose (kol atsijungiate) ir, jei įjungiate **Start with Windows**, pačios Windows paleisties nustatymas šiai programai. Kol programa prijungta, ji taip pat gali laikyti vieną nedidelį failą šalia Claude Code nustatymų failo, `settings.readaloud-set-aside.json`: jis atsiranda, kai programa jūsų vardu atideda kitos skaitymo programos įrašus arba kai jūsų nustatymuose jau buvo kabliukų. Jame laikomi tie įrašai ir pažyma, kurie kabliukų raktai buvo jūsų nustatymuose prieš programai prisijungiant, kad atsijungiant būtų pašalinta tik tai, ką pridėjo prisijungimas. Atsijungus failas pašalinamas; įrašai, kurių grąžinti nepavyko, jame lieka. Jis laikomas ten, o ne programos aplanke, kad pašalinus programą nebūtų ištrintas. Keisdama Claude Code nustatymų failą, programa naują failą įrašo, o senąjį perkelia laikinais vardais šalia jo (jie prasideda `.settings.json.readaloud-`), o atidėtų įrašų failą taip pat įrašo per laikiną failą. Paprastai po akimirkos jų nebelieka. Jei tuo metu senąjį failą laiko kita programa, jis lieka ten, kol programa kitą kartą keis failą, ir tada perkeliamas prie kopijų programos aplanke. Failai, kuriuos patys padėjote kitur, pavyzdžiui, `RecordFolder` garso failai, lieka, kol juos ištrinate.',
        },
      ],
    },
    {
      id: 'receive',
      title: 'Ką gauname mes',
      blocks: [
        {
          kind: 'p',
          text: 'Nieko. Programoje nėra paskyros, analitikos, telemetrijos ar strigčių ataskaitų, ir ji nesikreipia į mūsų serverius. Vienintelis mūsų adresas programoje yra šis puslapis, kuris atsidaro jūsų naršyklėje, kai spustelite **Privacy policy**. Jei prašote mūsų pagalbos, nustatymuose yra **Copy diagnostics**: jis į jūsų iškarpinę nukopijuoja programos versiją, Windows versiją, naudojamus nustatymus ir 60 naujausių žurnalo eilučių, kad galėtumėte įklijuoti į el. laišką, jei norite. Rakto jis nekopijuoja. Žurnalo eilutės kopijuojamos tokios, kokios yra, todėl joms galioja tai, kas aukščiau pasakyta apie žurnalą.',
        },
        {
          kind: 'p',
          text: 'Programą įdiegiate ir atnaujinate per Microsoft Store, kurią Microsoft valdo pagal [Microsoft privatumo patvirtinimą](https://privacy.microsoft.com/privacystatement). Microsoft savo Partner Center mums rodo atsisiuntimų ir įdiegimų sumas, kaip ir kiekvienai Store programai. Jei jūsų Windows diagnostikos duomenų nustatymai leidžia Windows siųsti strigčių ataskaitas Microsoft, Microsoft ten gali mums rodyti programos strigčių santraukas. Iš to mes nesužinome, kas jūs esate.',
        },
      ],
    },
    {
      id: 'rights',
      title: 'Jūsų duomenys ir teisės',
      blocks: [
        {
          kind: 'p',
          text: 'Programa mums neperduoda jokių asmens duomenų, todėl neturime ką apie jus parodyti, ištaisyti ar ištrinti. Programa sąmoningai nerenka informacijos apie nieką, įskaitant vaikus. Jei mums parašote, jūsų laišką tvarkome taip, kaip aprašyta mūsų svetainės [privatumo politikoje](/privacy), ir jūs turite joje išvardytas teises, įskaitant teisę pateikti skundą Valstybinei duomenų apsaugos inspekcijai.',
        },
      ],
    },
    {
      id: 'changes',
      title: 'Pakeitimai ir kontaktai',
      blocks: [
        {
          kind: 'p',
          text: 'Jei programa pradės tvarkyti duomenis kitaip, prieš išleisdami tą versiją atnaujinsime šią politiką ir datą viršuje. Klausimai apie programą ar šią politiką: ' + contact + '. Daugiau apie programą: [Read Aloud for Code](/read-aloud-for-code).',
        },
      ],
    },
  ],
};
