import { COMPANY, READ_ALOUD_PRIVACY_UPDATED, mail } from './company';
import type { LegalDoc } from './types';

const contact = mail(COMPANY.emails.general);
const office = COMPANY.street + ', ' + COMPANY.city + ', Lietuva';

/** The Lithuanian text of `read-aloud-privacy-en.ts`: the same sections, in the same order, with the same links. */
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
      'Read Aloud for Code nieko nerenka. Ką ji skaito, kas lieka jūsų kompiuteryje, kaip veikia internetiniai Microsoft balsai ir pasirenkami Azure balsai.',
  },
  sections: [
    {
      id: 'short',
      title: 'Trumpai',
      blocks: [
        {
          kind: 'ul',
          items: [
            'Numatytieji balsai veikia internetu. Kai skaito toks balsas, skaitomas tekstas siunčiamas į Microsoft internetinę kalbos sintezės paslaugą, tą pačią, kurią naudoja Microsoft Edge funkcija „Skaityti garsiai“, ir grįžta garso įrašas. Per mus jis nekeliauja.',
            'Jei norite, kad viskas liktų jūsų kompiuteryje, nustatymuose pasirinkite Kokoro arba Windows balsą. Visa kita programa daro jūsų kompiuteryje.',
            'Per programą mes nieko nerenkame: jokios paskyros, analitikos, telemetrijos, sekimo ar reklamos.',
            'Jei įvedate savo Azure Speech raktą, skaitomas tekstas siunčiamas į jūsų pačių Azure Speech išteklių su jūsų raktu.',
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
      title: 'Ką programa daro jūsų kompiuteryje',
      blocks: [
        {
          kind: 'ul',
          items: [
            '**Claude Code atsakymai.** Prijungus, Claude Code siunčia programai kiekvieną atsakymą, kai jis rodomas, ir pranešimą, kai išsiunčiate užklausą. Claude Code į tą pranešimą įdeda jūsų užklausą; programa jos neskaito garsiai ir nesaugo, o pranešimą naudoja tik tam, kad žinotų, kurioje sesijoje rašėte paskutinį kartą. Šie kreipiniai siunčiami adresu 127.0.0.1, kurį pasiekti gali tik programos jūsų pačių kompiuteryje. Kreipinius iš interneto puslapių programa atmeta.',
            '**Ekrane matoma sesija.** Kad skaitytų tik priešais jus esančią sesiją, programa žiūri, kuris langas yra priekyje, o Claude darbalaukio programos atveju ir į sesijų įrašus, kuriuos ta programa laiko jūsų kompiuteryje. Ji sužino tik tai, kuri sesija rodoma, o ne jūsų pokalbius.',
            '**Iškarpos.** Kai apibrėžiate sritį, programa nufotografuoja tik ją ir atpažįsta tekstą Windows įdiegtu teksto atpažinimu. Nedidelis modelis jūsų kompiuteryje nusprendžia, kurios eilutės yra sąsajos tekstas ir praleidžiamos. Vaizdas nesaugomas.',
            '**Pažymėtas tekstas.** Kad perskaitytų pažymėtą tekstą, programa jį nukopijuoja per iškarpinę ir po to grąžina tai, kas iškarpinėje buvo. Jei Windows esate įjungę iškarpinės istoriją (Win+V), Windows nukopijuotą tekstą gali joje laikyti.',
            '**Balsai.** Įdiegti Kokoro balsai ir Windows balsai kalbą kuria jūsų kompiuteryje. Internetiniai balsai to nedaro, žr. [Internetiniai balsai](#online-voices).',
            'Tekstas laikomas atmintyje tik tol, kol skaitomas. Programa nesaugo to, ką skaito, ir pati nesiunčia jokių žurnalų ar strigčių ataskaitų.',
          ],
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
            'Prieš prisijungdama programa paklausia. Tik jums sutikus ji įrašo savo įrašus (kabliukus, angl. hooks) į Claude Code nustatymus faile `%USERPROFILE%\\.claude\\settings.json`. Prieš tai ji išsaugo to failo atsarginę kopiją, o likusios failo dalies nekeičia.',
            'Šie įrašai nurodo Claude Code siųsti kreipinius programai adresu 127.0.0.1 ir niekur kitur.',
            'Jei prie Claude Code prijungta kita skaitymo programa, mūsų programa jos įrašus atideda ir grąžina, kai atsijungiate.',
            'Dėklo meniu punktas **Disconnect from Claude Code** įrašus pašalina. Programos pašalinimas jų nepašalina: Windows Store programoms nevykdo jokio valymo žingsnio. Jei ketinate programą pašalinti, pirmiausia atsijunkite.',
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
          text: 'Programoje jau yra Microsoft Edge internetiniai neuroniniai balsai, be jokio rakto ir nustatymų. Numatytasis balsas yra Sonia (britų anglų kalba). Taip pat galite rinktis Ryan, Libby ir kelis kitus anglų kalbos balsus.',
        },
        {
          kind: 'p',
          text: 'Kai skaito internetinis balsas, programa skaitomą tekstą šifruotu ryšiu siunčia į Microsoft internetinę kalbos sintezės paslaugą, tą pačią, kurią naudoja Microsoft Edge funkcija „Skaityti garsiai“, ir gauna garso įrašą. Tekstas nekeliauja per mus, ir mes jo niekada nematome. Microsoft jį tvarko pagal [Microsoft privatumo patvirtinimą](https://privacy.microsoft.com/privacystatement).',
        },
        {
          kind: 'p',
          text: 'Jei nėra interneto ryšio arba paslauga atsako lėtai, skaito Kokoro balsas jūsų kompiuteryje, o jei ir jis negali, Windows balsas. Jei norite, kad viskas liktų jūsų kompiuteryje, nustatymuose pasirinkite Kokoro arba Windows balsą. Tai pasakoma ir lange, kurį matote pirmą kartą paleidę programą.',
        },
      ],
    },
    {
      id: 'azure',
      title: 'Pasirenkami Azure balsai',
      blocks: [
        {
          kind: 'p',
          text: 'Azure balsai išjungti, kol programoje neįvedate savo Azure Speech rakto ir regiono. Kai skaito Azure balsas, programa skaitomą tekstą HTTPS ryšiu siunčia į jūsų pačių Azure Speech išteklių jūsų pasirinktame regione ir gauna garso įrašą. Microsoft tą tekstą tvarko pagal jūsų pačių sutartį su Microsoft dėl Azure. Jis nekeliauja per mus, ir mes niekada nematome nei jūsų rakto, nei teksto.',
        },
        {
          kind: 'p',
          text: 'Jūsų raktas saugomas jūsų kompiuteryje, užšifruotas Windows duomenų apsauga taip, kad jį perskaityti galėtų tik jūsų Windows naudotojas. Jei Azure nepasiekiamas, skaito balsas jūsų kompiuteryje.',
        },
      ],
    },
    {
      id: 'stored',
      title: 'Kas laikoma jūsų kompiuteryje',
      blocks: [
        {
          kind: 'table',
          caption: 'Failai, kuriuos programa laiko savo aplanke jūsų Windows naudotojo profilyje',
          head: ['Kas', 'Kodėl'],
          rows: [
            ['Nustatymai', 'Jūsų pasirinktas balsas ir greitis.'],
            ['Azure raktas ir regionas', 'Tik jei juos įvedate; užšifruoti jūsų Windows naudotojui.'],
            ['Claude Code nustatymų atsarginės kopijos', 'Daromos prieš kiekvieną Claude Code nustatymų pakeitimą, kad jį būtų galima atšaukti.'],
            ['Kitų skaitymo programų įrašai', 'Tik jei buvo prijungta kita skaitymo programa; grąžinami, kai atsijungiate.'],
          ],
        },
        {
          kind: 'p',
          text: 'Nė vienas šių failų niekur nesiunčiamas. Galite juos ištrinti bet kada.',
        },
      ],
    },
    {
      id: 'microsoft-store',
      title: 'Microsoft Store ir Windows',
      blocks: [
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
          text: 'Programa mums neperduoda jokių asmens duomenų, todėl neturime ką apie jus parodyti, ištaisyti ar ištrinti. Jei mums parašote, jūsų laišką tvarkome taip, kaip aprašyta mūsų svetainės [privatumo politikoje](/privacy), ir jūs turite joje išvardytas teises, įskaitant teisę pateikti skundą Valstybinei duomenų apsaugos inspekcijai.',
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
