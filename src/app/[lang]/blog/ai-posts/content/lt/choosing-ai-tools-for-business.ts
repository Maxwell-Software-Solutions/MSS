import type { AiPostContent } from '../../types';

/**
 * Lithuanian text of /blog/choosing-ai-tools-for-business?lang=lt, converted word for word on 22 Dec 2026 from
 * the approved Markdown marketing/seo-2026-12/content/posts/choosing-ai-tools-for-business/lt.md (checked against its sources
 * and reviewed for law, Lithuanian and editing). Change the Markdown first, then this file.
 * Internal links are written without ?lang=lt: the page adds it.
 */
const content: AiPostContent = {
  lang: 'lt',
  title: 'Kurį DI įrankį rinktis įmonei: ChatGPT, Copilot, Gemini ar Claude',
  intro: [
    [
      'Rinkdamiesi dirbtinio intelekto (DI) įrankį įmonei, pradėkite nuo dviejų klausimų: kur bus jūsų duomenys ir kas valdys įrankį. Jei įmonė dirba su Microsoft 365, pirmiausia verta svarstyti Copilot, o jei su Google Workspace, Gemini. ChatGPT ir Claude su abiem aplinkomis susiejami per jungtis.',
    ],
  ],
  summary: {
    label: 'Trumpai',
    items: [
      [
        'Darbui naudokite tik verslui skirtą planą ir įmonės paskyras. Asmeninėms paskyroms taikomos vartotojų sąlygos, o įmonė jų nevaldo ir negali uždaryti, kai žmogus išeina iš darbo.',
      ],
      [
        'Visi keturi tiekėjai nurodo, kad verslui skirtų planų duomenų pagal numatytuosius nustatymus modeliams mokyti nenaudoja. Skiriasi saugojimo terminai, atsiliepimų mygtukų taisyklės ir duomenų tvarkymo vieta.',
      ],
      [
        'ChatGPT Enterprise, Microsoft Copilot ir dauguma Google Workspace versijų turi ES parinkčių su išlygomis, o Anthropic nurodo, kad jos komercinių produktų duomenys saugomi JAV, ir ES parinktis Claude modeliams siūlo per debesijos platformas.',
      ],
      [
        'Tiekėjų dokumentuose lietuvių kalba nurodyta ChatGPT meniu, Copilot ir Gemini programai, bet ne Gemini funkcijoms Workspace programose ir ne Claude sąsajai. Įrankį išbandykite su savo tekstais.',
      ],
      [
        'Kai DI turi atlikti procesą jūsų sistemose arba duomenys negali palikti įmonės, vien standartinio pokalbių įrankio dažniausiai nepakanka.',
      ],
    ],
  },
  body: [
    {
      type: 'h2',
      id: 'pirmiausia-verslo-paskyra-o-ne-asmenine',
      text: 'Pirmiausia: verslo paskyra, o ne asmeninė',
    },
    {
      type: 'p',
      content: [
        'Paskyros tipas lemia daugiau nei tiekėjo pasirinkimas. Štai ką patys tiekėjai rašo apie asmenines paskyras:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'ChatGPT.' },
          ' ',
          {
            link: 'OpenAI nurodo',
            href: 'https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance',
          },
          ', kad naudojantis asmeniniais planais, pavyzdžiui, Free, Plus ar Pro, jūsų turinys gali būti naudojamas modeliams mokyti, nebent tai išjungiate nustatymuose. Net ir tada pokalbis, dėl kurio pateikiate atsiliepimą, gali būti naudojamas mokymui.',
        ],
        [
          { strong: 'Claude.' },
          ' ',
          {
            link: 'Anthropic',
            href: 'https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training',
          },
          ' asmeninių planų, pavyzdžiui, Free, Pro ar Max, pokalbius naudoja modeliams tobulinti, jei naudotojas tam pritaria, o pokalbius, dėl kurių pateiktas atsiliepimas, saugo iki 5 metų ir gali naudoti modeliams mokyti.',
        ],
        [
          { strong: 'Copilot.' },
          ' Prisijungus asmenine Microsoft paskyra, Copilot naudojimą ',
          {
            link: 'reglamentuoja',
            href: 'https://support.microsoft.com/en-us/privacy/microsoft-copilot/overview',
          },
          ' Microsoft paslaugų sutartis ir Copilot naudojimo sąlygos, o ne organizacijoms skirtos duomenų apsaugos sąlygos. Pokalbiai gali būti naudojami Bing, Edge ir MSN patirčiai suasmeninti, o suasmeninta reklama gali remtis pokalbių istorija; abu dalykus naudotojas gali ',
          {
            link: 'išjungti nustatymuose',
            href: 'https://support.microsoft.com/en-us/privacy/microsoft-copilot/privacy-controls',
          },
          '.',
        ],
        [
          { strong: 'Gemini.' },
          ' Naudotojų, neturinčių tinkamos Google Workspace versijos, pokalbius su Gemini, ',
          {
            link: 'kaip nurodo Google',
            href: 'https://knowledge.workspace.google.com/admin/generative-ai/gemini-app/turn-the-gemini-app-on-or-off',
          },
          ', gali peržiūrėti žmonės, o duomenys gali būti naudojami Google produktams, paslaugoms ir mašininio mokymosi technologijoms tobulinti. Google pataria administratoriams įspėti tokius naudotojus, kad nekeltų konfidencialios ar jautrios informacijos. Tas pats taikoma kai kuriems Google verslo produktams, pavyzdžiui, Business Base, Essentials Starter ir Workspace Individual, kuriuose Gemini programa teikiama tik kaip papildoma paslauga.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Verslui skirtas planas, pavyzdžiui, ChatGPT Business ar ChatGPT Enterprise, įmonei duoda du dalykus. Pirma, sutartį dėl duomenų. OpenAI su ChatGPT Business ir ChatGPT Enterprise klientais sudaro ',
        { link: 'duomenų tvarkymo sutartį', href: '/ai-glossary#data-processing-agreement' },
        ' (DPA), Anthropic ',
        {
          link: 'DPA yra jos komercinių sąlygų dalis',
          href: 'https://privacy.claude.com/en/articles/7996862-how-do-i-view-and-sign-your-data-processing-addendum-dpa',
        },
        ', organizacijų naudojamam Copilot ',
        {
          link: 'taikomas Microsoft duomenų apsaugos priedas',
          href: 'https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection',
        },
        ', pagal kurį Microsoft veikia kaip duomenų tvarkytojas, o Gemini programai ir Gemini funkcijoms Workspace programose, kaip pagrindinėms Workspace paslaugoms, ',
        {
          link: 'taikomas Cloud Data Processing Addendum',
          href: 'https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub',
        },
        ' (Gemini for business komandos planui taikomos atskiros sąlygos, žr. toliau). Antra, valdymą: administratorius sprendžia, kas naudojasi įrankiu ir kokie nustatymai taikomi, ir gali uždaryti paskyrą, kai žmogus išeina iš darbo. Kodėl darbe geriau nesinaudoti asmeninėmis paskyromis, plačiau rašome ',
        { link: 'straipsnyje apie DI naudojimo tvarką įmonėje', href: '/blog/ai-use-policy' },
        '.',
      ],
    },
    {
      type: 'h2',
      id: 'chatgpt-claude-copilot-ir-gemini-planai-verslui-palyginimo-lentele',
      text: 'ChatGPT, Claude, Copilot ir Gemini planai verslui: palyginimo lentelė',
    },
    {
      type: 'p',
      content: [
        'Įrankius aptariame abėcėlės tvarka, jų nereitinguojame ir kainų nelyginame: kainos priklauso nuo plano bei sutarties ir dažnai keičiasi. Patys dirbame su keliais modeliais. Duomenys pagal tiekėjų dokumentus 2026 m. gruodžio 22 d. Planų pavadinimai pateikti taip, kaip juos rašo tiekėjai, o šaltinius rasite tolesniuose skyriuose.',
      ],
    },
    {
      type: 'table',
      head: ['', 'ChatGPT (OpenAI)', 'Claude (Anthropic)', 'Microsoft Copilot', 'Gemini (Google)'],
      rows: [
        [
          'Planai verslui',
          'ChatGPT Business, ChatGPT Enterprise',
          'Team, Enterprise',
          'Microsoft Copilot Chat (įtrauktas į tinkamas Microsoft 365 licencijas), Microsoft 365 Copilot (papildoma licencija)',
          'Gemini programa ir Gemini funkcijos Workspace programose, daugumoje Google Workspace Business ir Enterprise versijų',
        ],
        [
          'Modelių mokymas jūsų duomenimis',
          'Pagal numatytuosius nustatymus ne',
          'Pagal numatytuosius nustatymus ne',
          'Baziniams modeliams ne',
          'Už jūsų domeno ribų be leidimo ne',
        ],
        [
          'Atsiliepimų mygtukai',
          'Teisės mokyti modelių nesuteikia',
          'Pokalbis gali būti naudojamas mokymui, savininkas gali juos išjungti',
          'Copilot baziniams modeliams mokyti nenaudojami',
          'Workspace DI modeliams mokyti nenaudojami',
        ],
        [
          'Pokalbių saugojimas',
          'Enterprise: terminą nustato darbo erdvės savininkai (ne trumpesnį kaip 90 d.). Business: saugomi, kol ištrinami. Ištrinti pokalbiai pašalinami per 30 d.',
          'Ištrinti pokalbiai pašalinami per 30 d., Enterprise plane galima nustatyti savo terminą',
          'Pagal jūsų Microsoft Purview saugojimo politikas',
          'Nustato administratoriai: Workspace programose nuo 90 d. iki neriboto laiko, Gemini programoje iki 36 mėn. Komandos plane saugoma neribotą laiką',
        ],
        [
          'Duomenys ES',
          'Enterprise: naujiems klientams saugojimas Europoje, reikalavimus atitinkantiems ir apdorojimas. Business: saugojimo regionas renkamas kuriant darbo erdvę, kur galima (regionų OpenAI nenurodo), kopijos JAV',
          'Duomenys saugomi JAV, aprašyta tik parinktis „apdorojimas tik JAV“',
          'ES duomenų ribos paslauga, patikrinkite „flex routing“, Claude modelių nustatymą ir paiešką internete',
          'Saugojimas ES nuo Business Standard, tvarkymas ES su Enterprise Data Regions',
        ],
        [
          'Prisijungimas ir administravimas',
          'SAML SSO (Business), SCIM (Enterprise)',
          'SSO (Team, Enterprise), SCIM (Enterprise)',
          'Microsoft Entra ID paskyros',
          'Google Workspace paskyros',
        ],
        [
          'Microsoft 365 ir Google Workspace',
          'Programos: SharePoint, Teams, Outlook, Google Drive, Gmail',
          'Jungtys: Microsoft 365, Gmail, Google Calendar, Google Drive',
          'Integruotas į Microsoft 365',
          'Integruotas į Google Workspace',
        ],
        [
          'Lietuvių kalba (pagal tiekėją)',
          'Meniu lietuviškai',
          'Sąsaja neišversta, kalbėtis galima bet kuria kalba',
          'Palaikoma',
          'Gemini programa: taip. Workspace funkcijų lentelėje: nėra',
        ],
      ],
    },
    { type: 'h2', id: 'kaip-pasirinkti-penki-klausimai', text: 'Kaip pasirinkti: penki klausimai' },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Kur dirba jūsų komanda?' },
          ' Jei Microsoft 365, pirmiausia įvertinkite Copilot, jei Google Workspace, Gemini. Jei dirbate abiejose aplinkose arba norite vieno įrankio visiems, palyginkite ChatGPT ir Claude.',
        ],
        [
          { strong: 'Kokius duomenis darbuotojai kels?' },
          ' Suskirstykite juos pagal ',
          {
            link: 'duomenų klases',
            href: '/blog/data-security-for-ai#paprasta-taisykle-kiekvienai-duomenu-klasei',
          },
          '. Jei bus asmens ar konfidencialių duomenų, patikrinkite duomenų tvarkymo sutartį, saugojimo terminą ir atsiliepimų nustatymus.',
        ],
        [
          { strong: 'Ar duomenys turi būti saugomi arba tvarkomi ES?' },
          ' Jei taip, rinkitės iš planų su ES parinktimis ir nustatykite jas iš karto: ChatGPT regionas pasirenkamas kuriant darbo erdvę, o Microsoft „flex routing“ (jį įjungus, piko metu skaičiavimai gali vykti už ES ribų) ir Google duomenų regionai nustatomi administravimo konsolėje.',
        ],
        [
          { strong: 'Kiek administravimo reikia?' },
          ' Jei įmonė jau valdo paskyras centralizuotai, ieškokite SSO (prisijungimo esama įmonės paskyra) ir SCIM (automatinio paskyrų kūrimo ir šalinimo): ChatGPT ir Claude SSO turi visuose verslui skirtuose planuose, o SCIM Enterprise planuose. Copilot ir Gemini naudoja jau esamas Microsoft ar Google paskyras.',
        ],
        [
          { strong: 'Ar įrankis susitvarko su jūsų darbu lietuviškai?' },
          ' Atsakymą duos tik bandymas su jūsų tekstais.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Patikrinkite ir tai, kas jau įeina į turimas licencijas: Microsoft Copilot Chat yra tinkamose Microsoft 365 licencijose, o Gemini programa daugumoje Google Workspace versijų.',
      ],
    },
    {
      type: 'h2',
      id: 'ar-tiekejas-moko-modelius-jusu-duomenimis',
      text: 'Ar tiekėjas moko modelius jūsų duomenimis?',
    },
    {
      type: 'p',
      content: ['Verslo klientams visi keturi tiekėjai duoda panašų pažadą, tik skirtingais žodžiais:'],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'ChatGPT.' },
          ' ',
          { link: 'OpenAI', href: 'https://openai.com/enterprise-privacy/' },
          ' pagal numatytuosius nustatymus verslo duomenų (ChatGPT Business, ChatGPT Enterprise ir kitų verslui skirtų planų įvesties ir išvesties duomenų) modeliams mokyti nenaudoja, nebent organizacija aiškiai sutinka jais pasidalyti. Tai galioja ir duomenims, kuriuos ChatGPT gauna iš prijungtų programų.',
        ],
        [
          { strong: 'Claude.' },
          ' Anthropic ',
          { link: 'komercinėse sąlygose', href: 'https://www.anthropic.com/legal/commercial-terms' },
          ' įsipareigoja nemokyti modelių kliento turiniu, o ',
          {
            link: 'privatumo centre',
            href: 'https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training',
          },
          ' nurodo, kad pagal numatytuosius nustatymus komercinių produktų, tarp jų Claude for Work, įvesties ir išvesties duomenų modeliams mokyti nenaudoja.',
        ],
        [
          { strong: 'Copilot.' },
          ' ',
          {
            link: 'Microsoft',
            href: 'https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy',
          },
          ' nurodo, kad užklausos, atsakymai ir per Microsoft Graph pasiekiami duomenys nenaudojami baziniams kalbos modeliams mokyti, taip pat ir tiems, kuriais veikia Copilot.',
        ],
        [
          { strong: 'Gemini.' },
          ' ',
          {
            link: 'Google',
            href: 'https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub',
          },
          ' nurodo, kad jūsų turinio be leidimo neperžiūri žmonės ir jis nenaudojamas generatyvinio DI modeliams mokyti už jūsų domeno ribų.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Tiekėjai skiriasi atsiliepimų mygtukų (nykštys aukštyn arba žemyn) taisyklėmis, todėl DI naudojimo tvarkoje juos verta aptarti atskirai:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'ChatGPT.' },
          ' Verslui skirtuose planuose atsiliepimas nesuteikia OpenAI teisės mokyti modelių tuo pokalbiu, o administratoriai atsiliepimus gali išjungti (',
          {
            link: 'OpenAI',
            href: 'https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance',
          },
          ').',
        ],
        [
          { strong: 'Claude.' },
          ' Pateikus atsiliepimą, Anthropic visą susijusį pokalbį saugo iki 5 metų ir gali jį naudoti modeliams mokyti. Team ir Enterprise planų savininkai atsiliepimus gali išjungti nustatymu „Rate chats“ (',
          {
            link: 'Anthropic',
            href: 'https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training',
          },
          ').',
        ],
        [
          { strong: 'Copilot.' },
          ' Microsoft atsiliepimus naudoja Copilot tobulinti, bet ne jo baziniams modeliams mokyti, o juos valdyti galima administratoriaus nustatymais (',
          {
            link: 'Microsoft',
            href: 'https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy',
          },
          ').',
        ],
        [
          { strong: 'Gemini.' },
          ' Google atsiliepimų nenaudoja Workspace DI paslaugų modeliams mokyti ir saugo juos iki 18 mėnesių. Workspace programose kartu su atsiliepimu gali būti perduota užklausa, susiję dokumentai ar laiškai ir atsakymas, jei naudotojas palieka pažymėtus atitinkamus langelius (',
          {
            link: 'Google',
            href: 'https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub',
          },
          ').',
        ],
      ],
    },
    { type: 'h2', id: 'kiek-laiko-saugomi-pokalbiai', text: 'Kiek laiko saugomi pokalbiai' },
    {
      type: 'ul',
      items: [
        [
          { strong: 'ChatGPT.' },
          ' Enterprise plane darbo erdvės savininkai gali nustatyti ne trumpesnį kaip 90 dienų saugojimo terminą (',
          {
            link: 'OpenAI',
            href: 'https://academy.openai.com/public/clubs/admins-6o6xf/resources/data-governance-and-compliance',
          },
          '), o OpenAI įspėja, kad trumpesnis terminas gali apriboti funkcijas, pavyzdžiui, pokalbių istoriją. OpenAI privatumo įsipareigojimuose ši galimybė nurodyta tik ChatGPT Enterprise, ChatGPT Edu ir ChatGPT for Healthcare planams (',
          { link: 'OpenAI', href: 'https://openai.com/enterprise-privacy/' },
          '), o Business plane pokalbiai saugomi, kol jie ištrinami (',
          {
            link: 'OpenAI',
            href: 'https://help.openai.com/en/articles/8266418-data-retention-when-a-member-is-removed-from-a-workspace',
          },
          '). Abiejuose planuose ištrinti pokalbiai iš OpenAI sistemų pašalinami per 30 dienų, nebent ilgiau saugoti reikalauja teisės aktai (Business plane ir tada, kai tai pagrįstai būtina OpenAI paslaugoms ar tretiesiems asmenims apsaugoti nuo žalos).',
        ],
        [
          { strong: 'Claude.' },
          ' Pokalbiai lieka pokalbių istorijoje, kad galėtumėte prie jų grįžti. Ištrintas pokalbis iš istorijos dingsta iš karto, o iš Anthropic sistemų pašalinamas per 30 dienų. Jei automatinės sistemos pokalbį pažymi kaip pažeidžiantį naudojimo politiką, jis gali būti saugomas iki 2 metų (',
          {
            link: 'Anthropic',
            href: 'https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data',
          },
          '). Enterprise plane savininkai gali nustatyti savo saugojimo terminą, ne trumpesnį kaip 30 dienų; kol jis nenustatytas, duomenys saugomi neribotą laiką (',
          {
            link: 'Anthropic',
            href: 'https://privacy.claude.com/en/articles/10440198-configure-custom-data-retention-controls-for-enterprise-plans',
          },
          ').',
        ],
        [
          { strong: 'Copilot.' },
          ' Užklausos ir atsakymai saugomi pagal tuos pačius sutartinius įsipareigojimus kaip kitas jūsų Microsoft 365 turinys, o administratoriai jiems gali taikyti Microsoft Purview saugojimo politikas (',
          {
            link: 'Microsoft',
            href: 'https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy',
          },
          ').',
        ],
        [
          { strong: 'Gemini.' },
          ' Gemini užklausas ir atsakymus Workspace programose administratoriai gali saugoti nuo 90 dienų iki neriboto laiko. Gemini programoje pokalbius galima automatiškai ištrinti po 3, 18 arba 36 mėnesių (numatytasis terminas yra 18 mėnesių), o išjungus pokalbių istoriją nauji pokalbiai saugomi iki 72 valandų (',
          {
            link: 'Google',
            href: 'https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub',
          },
          '). Gemini for business komandos plane užklausos, atsakymai ir agentų duomenys saugomi neribotai: naudotojai pokalbius gali ištrinti, bet saugojimo termino administratoriai nustatyti negali (',
          {
            link: 'Google',
            href: 'https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub',
          },
          ').',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Trumpesnis terminas reiškia mažiau saugomų duomenų, bet ir mažiau istorijos darbuotojams. Pasirinktą terminą įrašykite į DI naudojimo tvarką.',
      ],
    },
    {
      type: 'h2',
      id: 'kur-saugomi-ir-tvarkomi-duomenys-ka-galima-pasirinkti-es',
      text: 'Kur saugomi ir tvarkomi duomenys: ką galima pasirinkti ES',
    },
    {
      type: 'p',
      content: [
        'Kada asmens duomenis galima perduoti už Europos ekonominės erdvės ribų, trumpai aiškiname ',
        { link: 'DI žodyne', href: '/ai-glossary#data-residency' },
        '. Čia aprašome, ką siūlo patys tiekėjai.',
      ],
    },
    { type: 'h3', id: 'chatgpt', text: 'ChatGPT' },
    {
      type: 'p',
      content: [
        'Nauji ',
        {
          link: 'ChatGPT Enterprise ir Edu',
          href: 'https://help.openai.com/en/articles/9903489-data-residency-and-inference-residency-for-chatgpt',
        },
        ' klientai gali pasirinkti, kad pokalbiai, failai, projektai ir kitas turinys būtų saugomi Europoje (EEE ir Šveicarijoje). Reikalavimus atitinkantys klientai papildomai gali pasirinkti, kad modelis užklausas apdorotų Europoje. OpenAI nurodo, kad už pasirinkto regiono ribų vis tiek gali būti saugomi darbo erdvės metaduomenys, atsiskaitymo informacija ir prisijungimo duomenys, o informacija, siunčiama į išorines programas ar paiešką internete, tvarkoma pagal tų paslaugų taisykles.',
      ],
    },
    {
      type: 'p',
      content: [
        {
          link: 'ChatGPT Business',
          href: 'https://help.openai.com/en/articles/20001418-where-your-chatgpt-business-content-is-stored',
        },
        ' plane turinio saugojimo regioną, jei ši galimybė siūloma, galima pasirinkti tik kuriant naują darbo erdvę; esamoje darbo erdvėje šios parinkties įjungti ar regiono pakeisti negalima. Šis pasirinkimas nelemia, kur apdorojamos užklausos. Pasirinkus ne JAV regioną, kiekvienos užklausos ir atsakymo kopija ribotą laiką saugoma JAV saugumo ir piktnaudžiavimo stebėsenos tikslais.',
      ],
    },
    { type: 'h3', id: 'claude', text: 'Claude' },
    {
      type: 'p',
      content: [
        'Anthropic ',
        {
          link: 'privatumo centre',
          href: 'https://privacy.claude.com/en/articles/7996890-where-are-your-servers-located-do-you-host-your-models-on-eu-servers',
        },
        ' nurodo, kad komercinių produktų, tarp jų Claude Enterprise, užklausas pagal numatytuosius nustatymus gali nukreipti į tam tikras šalis JAV, Europoje, Azijoje ir Australijoje, jei nesusitarta kitaip, ir kad duomenys saugomi JAV. Vienintelis Claude Enterprise vietos nustatymas, kurį radome Anthropic dokumentuose, yra ',
        {
          link: 'užklausų apdorojimas tik JAV',
          href: 'https://support.claude.com/en/articles/15422948-enable-us-only-inference-for-your-organization',
        },
        ' (angl. US-only inference). Ši parinktis siūloma Enterprise planuose, kuriuose atsiskaitoma pagal naudojimą, ir nelemia nei duomenų saugojimo vietos, nei to, kur veikia prijungtos paslaugos.',
      ],
    },
    {
      type: 'p',
      content: [
        'Kuriant individualų sprendimą, Claude modelius Europoje, ',
        { link: 'pasak Anthropic', href: 'https://claude.com/regional-compliance' },
        ', galima naudoti per AWS Bedrock ir GCP Vertex, pasirenkant, kur duomenys saugomi ir apdorojami. Claude modeliais taip pat galima naudotis per Microsoft Copilot, kur Microsoft ES klientams siūlo ES duomenų ribose veikiančius Claude modelius (žr. toliau).',
      ],
    },
    { type: 'h3', id: 'copilot', text: 'Copilot' },
    {
      type: 'p',
      content: [
        'ES klientams ',
        {
          link: 'Microsoft Copilot yra ES duomenų ribos',
          href: 'https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy',
        },
        ' (angl. EU Data Boundary) paslauga, o užklausos ir atsakymai saugomi ir tvarkomi pagal tuos pačius sutartinius įsipareigojimus kaip kitas jūsų Microsoft 365 turinys. Patikrinkite tris nustatymus:',
      ],
    },
    {
      type: 'ol',
      items: [
        [
          { strong: '„Flex routing“.' },
          ' ',
          {
            link: 'Įjungus šį nustatymą',
            href: 'https://learn.microsoft.com/en-us/copilot/manage/copilot-flex-routing',
          },
          ', piko metu kalbos modelio skaičiavimai gali vykti JAV, Kanadoje arba Australijoje. Microsoft 365 aplinkose (angl. tenant), sukurtose po 2026 m. kovo 25 d., jis įjungtas pagal numatytuosius nustatymus, o senesnių aplinkų administratoriams Microsoft pataria nustatymą pasitikrinti. Jį galima išjungti Microsoft 365 administravimo centre (anglų kalbos sąsajoje: Copilot, Settings, View all, Flex routing during peak load periods). Saugomi duomenys lieka ES duomenų ribose, išskyrus ribotus pseudonimizuotus duomenis.',
        ],
        [
          { strong: 'Claude modeliai Copilot paslaugoje.' },
          ' Daugumai komercinių klientų jie ',
          {
            link: 'įjungti pagal numatytuosius nustatymus',
            href: 'https://learn.microsoft.com/en-us/copilot/implement/connect-to-ai-subprocessor',
          },
          '. Nuo 2026 m. gruodžio 9 d. ES klientai gali pasirinkti „Models hosted within the EU“: tada naudotojams prieinami tik ES duomenų ribose veikiantys Claude Opus 5.5 ir Claude Sonnet 5.5. Jei Claude modelius įjungėte anksčiau, pažymėta parinktis „Models hosted within and outside the EU“, leidžianti tvarkymą ir už ES ribų. Kai įjungtas „flex routing“, piko metu tvarkymas gali vykti už ES ribų net ir pasirinkus ES modelius.',
        ],
        [
          { strong: 'Paieška internete.' },
          ' Paieškos užklausas Copilot siunčia Bing paslaugai. Joms ',
          {
            link: 'ES duomenų riba netaikoma',
            href: 'https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection',
          },
          ', o Microsoft čia veikia kaip savarankiškas duomenų valdytojas. Copilot iš naudotojo užklausos sudaro kelių žodžių paieškos frazę ir siunčia ją be naudotojo ir organizacijos identifikatorių.',
        ],
      ],
    },
    { type: 'h3', id: 'gemini', text: 'Gemini' },
    {
      type: 'p',
      content: [
        'Google Workspace ',
        {
          link: 'duomenų regionai',
          href: 'https://knowledge.workspace.google.com/admin/compliance/data-covered-by-data-regions',
        },
        ' leidžia Europoje saugoti Gemini užklausas ir atsakymus, pateiktus tiek Gemini programoje, tiek Workspace programose (',
        {
          link: 'administratoriaus konsolėje',
          href: 'https://knowledge.workspace.google.com/admin/compliance/choose-a-geographic-location-for-your-data',
        },
        ' regionas vadinamas „Europe“ ir reiškia ES). Saugojimas regione galimas Business Standard, Business Plus, Enterprise Standard ir kitose versijose su vadinamaisiais Fundamental Data Regions, o Business Starter tarp jų nenurodyta. Kad regione vyktų ir duomenų tvarkymas, reikia Enterprise Data Regions: jie yra, pavyzdžiui, Enterprise Plus versijoje arba įsigyjami kaip priedas.',
      ],
    },
    {
      type: 'p',
      content: [
        'Dvi išimtys: duomenų regionai netaikomi Gemini Notebook (anksčiau NotebookLM), o Gemini for business komandos planas (enterprise.gemini.google.com), kurį ',
        {
          link: 'Google įtraukia į Business versijas',
          href: 'https://knowledge.workspace.google.com/admin/generative-ai/gemini-for-business/about-gemini-for-business',
        },
        ', pagal Google ',
        {
          link: 'privatumo centrą',
          href: 'https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub',
        },
        ' yra papildoma Google paslauga su atskiromis sąlygomis ir veikia tik globaliame regione. Naujiems Business klientams jis prieinamas be atskiro įjungimo, o esami klientai jį įjungia administratoriaus konsolėje.',
      ],
    },
    {
      type: 'h2',
      id: 'prisijungimas-administravimas-ir-prieigos-teises',
      text: 'Prisijungimas, administravimas ir prieigos teisės',
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'ChatGPT.' },
          ' ',
          { link: 'Business plane', href: 'https://openai.com/business-data/' },
          ' yra SAML SSO, kelių veiksnių autentifikavimas ir trys vaidmenys (narys, administratorius, savininkas). Enterprise plane papildomai yra SCIM, t. y. automatinis paskyrų kūrimas ir šalinimas, ir vaidmenimis grindžiama prieigos kontrolė. Administratoriai sprendžia, kurios programos įjungtos darbo erdvėje; ',
          {
            link: 'Business plane daug jų įjungta pagal numatytuosius nustatymus',
            href: 'https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt',
          },
          '.',
        ],
        [
          { strong: 'Claude.' },
          ' ',
          {
            link: 'SSO yra Team ir Enterprise planuose',
            href: 'https://support.claude.com/en/articles/13132885-set-up-single-sign-on-sso',
          },
          '. Enterprise planas, ',
          {
            link: 'pasak Anthropic',
            href: 'https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan',
          },
          ', papildomai turi SCIM, audito žurnalus ir galimybę nustatyti savo saugojimo terminą. Kurias jungtis organizacijoje galima naudoti, sprendžia savininkas.',
        ],
        [
          { strong: 'Copilot.' },
          ' Copilot veikia su jūsų Microsoft Entra ID darbo paskyromis. ',
          {
            link: 'Microsoft nurodo',
            href: 'https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection',
          },
          ', kad Copilot paiso jūsų tapatybės modelio ir prieigos teisių, perima jautrumo etiketes, taiko saugojimo politikas, palaiko veiksmų auditą ir laikosi administratoriaus nustatymų; konkretūs valdikliai priklauso nuo prenumeratos.',
        ],
        [
          { strong: 'Gemini.' },
          ' Gemini veikia su jūsų Google Workspace paskyromis, o ',
          {
            link: 'Google nurodo',
            href: 'https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub',
          },
          ', kad jam automatiškai taikomos esamos Workspace apsaugos priemonės. Administratorius sprendžia, kas gali naudotis Gemini programa. ',
          {
            link: 'Enterprise Standard ir Enterprise Plus versijose',
            href: 'https://knowledge.workspace.google.com/admin/generative-ai/workspace-with-gemini/manage-access-to-gemini-features-in-workspace-services',
          },
          ' jis gali atskirai įjungti ar išjungti Gemini funkcijas Gmail, Calendar, Drive, Docs, Meet ir kitose programose; pagal numatytuosius nustatymus jos įjungtos.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Prieš prijungdami DI prie el. pašto ir dokumentų, sutvarkykite prieigos teises. Prie įmonės duomenų prijungtas įrankis mato tai, ką gali matyti pats darbuotojas: ',
        {
          link: 'Microsoft nurodo',
          href: 'https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy',
        },
        ', kad Copilot rodo tik tuos duomenis, kuriuos naudotojas turi teisę bent peržiūrėti, ir pabrėžia, kaip svarbu tinkamai naudoti SharePoint ir kitų paslaugų prieigos teises. ',
        {
          link: 'Google Gemini',
          href: 'https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub',
        },
        ' pasiekia tik tą Workspace turinį, prie kurio naudotojas turi prieigą, ',
        { link: 'ChatGPT programos', href: 'https://openai.com/enterprise-privacy/' },
        ' paiso esamų organizacijos teisių, o ',
        {
          link: 'Claude Microsoft 365 jungtis',
          href: 'https://support.claude.com/en/articles/15183774-connect-to-microsoft-365',
        },
        ' gali ieškoti visose SharePoint svetainėse, prie kurių naudotojas turi prieigą. Jei atlyginimų lentelė bendrame diske atvira visiems, ją gali rasti ir kiekvieno darbuotojo DI asistentas.',
      ],
    },
    {
      type: 'p',
      content: [
        'Verslui skirtuose planuose administratoriai turi peržiūros ir audito priemonių: ChatGPT Business darbo erdvės savininkai ',
        {
          link: 'gali eksportuoti nario duomenis',
          href: 'https://help.openai.com/en/articles/8798634-managing-data-sharing-and-privacy-in-chatgpt-business',
        },
        ', jei ši parinktis siūloma, o ChatGPT Enterprise administratoriai per Compliance API gauna pokalbių audito žurnalą (',
        { link: 'OpenAI', href: 'https://openai.com/enterprise-privacy/' },
        '); Copilot Chat užklausos ir atsakymai ',
        {
          link: 'registruojami, o IT administratorius gali juos peržiūrėti',
          href: 'https://support.microsoft.com/en-us/privacy/data-protection-when-using-microsoft-365-copilot-chat-for-work-or-school',
        },
        '; Google Workspace administratoriams teikia ',
        {
          link: 'Gemini veiksmų audito žurnalus',
          href: 'https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub',
        },
        '; ',
        {
          link: 'Claude Enterprise plane',
          href: 'https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan',
        },
        ' yra audito žurnalai. Apie tai darbuotojus informuokite iš anksto. Kaip tai padaryti Lietuvoje, rašome ',
        { link: 'straipsnyje apie DI naudojimo tvarką', href: '/blog/ai-use-policy' },
        '.',
      ],
    },
    {
      type: 'h2',
      id: 'microsoft-365-ar-google-workspace-kur-jau-dirba-jusu-komanda',
      text: 'Microsoft 365 ar Google Workspace: kur jau dirba jūsų komanda',
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Copilot' },
          ' integruotas į Microsoft 365. ',
          {
            link: 'Microsoft Copilot Chat',
            href: 'https://learn.microsoft.com/en-us/copilot/plan/copilot-overview',
          },
          ' įtrauktas į tinkamas Microsoft 365 licencijas. Jis daugiausia remiasi interneto duomenimis, o įmonės turinį naudoja tada, kai jį pateikiate patys: įkeliate failą ar dirbate su atvertu turiniu Teams ir Outlook programose. Su papildoma Microsoft 365 Copilot licencija Copilot per Microsoft Graph remiasi ir jūsų el. laiškais, failais, susitikimais bei kalendoriais ir visa apimtimi veikia Word, Excel, PowerPoint ir OneNote programose. Microsoft Copilot taip pat ',
          {
            link: 'siūlo Anthropic ir OpenAI modelius',
            href: 'https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy',
          },
          '; ar juos naudoti, sprendžia administratorius. Microsoft Copilot nepainiokite su ',
          {
            link: 'GitHub Copilot',
            href: 'https://docs.github.com/en/copilot/get-started/about-github-copilot',
          },
          ', DI asistentu programinei įrangai kurti: apie programavimo asistentus rašome ',
          {
            link: 'straipsnyje apie DI naudojimą kuriant programinę įrangą',
            href: '/blog/ai-in-software-development',
          },
          '.',
        ],
        [
          { strong: 'Gemini' },
          ' integruotas į Google Workspace. Gemini programa kaip pagrindinė Workspace paslauga yra ',
          {
            link: 'daugumoje Google Workspace versijų',
            href: 'https://knowledge.workspace.google.com/admin/generative-ai/gemini-app/turn-the-gemini-app-on-or-off',
          },
          ', o Gemini funkcijos veikia Gmail, Docs, Sheets, Slides ir Drive šoniniame skydelyje. Galimos funkcijos priklauso nuo versijos. ',
          {
            link: 'Gemini for business komandos plane',
            href: 'https://knowledge.workspace.google.com/admin/generative-ai/gemini-for-business/about-gemini-for-business',
          },
          ' Business Standard ir Business Plus naudotojams prieinami ir trečiųjų šalių modeliai, jei įjungtas atsiskaitymas pagal naudojimą.',
        ],
        [
          { strong: 'ChatGPT' },
          ' su abiem aplinkomis susiejamas per ',
          {
            link: 'programas',
            href: 'https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt',
          },
          ' (angl. apps): Google Drive, Gmail, SharePoint, Microsoft Teams, Outlook el. paštą ir kalendorių. ChatGPT paiso esamų organizacijos prieigos teisių, o administratoriai sprendžia, kurios programos įjungtos.',
        ],
        [
          { strong: 'Claude' },
          ' su Microsoft 365 susiejamas per ',
          {
            link: 'Microsoft 365 jungtį',
            href: 'https://support.claude.com/en/articles/12542951-set-up-the-microsoft-365-connector',
          },
          ' (SharePoint, OneDrive, Outlook, Teams), kuriai reikia vienkartinio Microsoft Entra visuotinio administratoriaus sutikimo, o su Google Workspace per ',
          {
            link: 'Google Workspace jungtis',
            href: 'https://support.claude.com/en/articles/10166901-use-google-workspace-connectors',
          },
          ' (Gmail, Google Calendar, Google Drive). Team ir Enterprise planuose Microsoft 365 jungtį organizacijai įjungia savininkas, o Google Workspace jungtys daugelyje naujų organizacijų jau būna įjungtos (jei ne, jas įjungia savininkas). Ar Claude per Microsoft 365 jungtį gali ne tik ieškoti, bet ir siųsti laiškus ar kurti failus, sprendžia administratorius: kiekvienam tokiam veiksmui jis parenka „Always allow“ (visada leisti), „Always ask“ (kaskart klausti leidimo) arba „Blocked“ (užblokuota), o anksčiau pagal numatytuosius nustatymus užblokuoti veiksmai 2026 m. gruodžio 9 d. ar vėliau pereina į „Always ask“, nebent užblokuota visa jungtis.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Jei visa įmonės informacija yra vienoje aplinkoje, į ją integruotas įrankis veikia su tomis pačiomis paskyromis, prieigos teisėmis ir saugojimo politikomis, todėl nereikia papildomų jungčių ir sutikimų. ChatGPT ar Claude verta svarstyti, kai komanda dirba abiejose aplinkose arba kai norite vieno įrankio visiems, nepriklausomai nuo pašto sistemos.',
      ],
    },
    {
      type: 'h2',
      id: 'ar-chatgpt-copilot-gemini-ir-claude-veikia-lietuviskai',
      text: 'Ar ChatGPT, Copilot, Gemini ir Claude veikia lietuviškai?',
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'ChatGPT.' },
          ' Lietuvių kalba yra tarp ',
          {
            link: 'ChatGPT meniu ir valdiklių kalbų',
            href: 'https://help.openai.com/en/articles/8357869-changing-the-language-of-chatgpts-menus-and-controls',
          },
          '. Atsakymų kalbą galima nurodyti pačiame pokalbyje, nekeičiant nustatymų.',
        ],
        [
          { strong: 'Claude.' },
          ' ',
          {
            link: 'Claude sąsaja',
            href: 'https://support.claude.com/en/articles/10769299-how-to-use-claude-in-your-preferred-language',
          },
          ' išversta į 11 kalbų, lietuvių kalbos tarp jų nėra, tačiau kalbėtis galima bet kuria kalba, ir Claude atsako ta kalba, kuria rašote. Anthropic ',
          {
            link: 'kalbų palyginimo lentelėje',
            href: 'https://platform.claude.com/docs/en/build-with-claude/multilingual-support',
          },
          ' lietuvių kalbos nėra; tiekėjas nurodo, kad Claude geba dirbti ir daugeliu kitų kalbų, ir pataria išbandyti tas, kurios jums svarbios.',
        ],
        [
          { strong: 'Copilot.' },
          ' Microsoft lietuvių kalbą įtraukia į ',
          {
            link: 'Copilot palaikomų kalbų sąrašą',
            href: 'https://support.microsoft.com/en-us/microsoft-365-copilot/supported-languages-for-microsoft-365-copilot',
          },
          ' darbo ir mokymo įstaigų paskyroms. Palaikoma kalba Microsoft vadina tokią, kurios rezultatų kokybė plačiai išbandyta visose Copilot funkcijose.',
        ],
        [
          { strong: 'Gemini.' },
          ' Google lietuvių kalbą nurodo tarp ',
          {
            link: 'Gemini žiniatinklio programos kalbų',
            href: 'https://support.google.com/gemini/answer/13575153',
          },
          ', tačiau ',
          {
            link: 'Google Workspace su Gemini kalbų lentelėje',
            href: 'https://knowledge.workspace.google.com/admin/generative-ai/google-workspace-with-gemini-language-support',
          },
          ', kurioje aprašytos ir Gemini funkcijos Gmail, Docs bei kitose programose, lietuvių kalbos nėra.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Tiekėjų sąrašai rodo tik jų pažadus. Prieš pirkdami licencijas visiems, išbandykite du įrankius atlikdami keliolika tipinių savo užduočių lietuviškai, pavyzdžiui, atsakymų klientams, sutarčių santraukų ir vertimų, ir palyginkite rezultatus. Kaip DI užduotis aprašyti ir rezultatus patikrinti, rašome ',
        { link: 'straipsnyje apie darbą su DI', href: '/blog/working-with-ai' },
        '.',
      ],
    },
    { type: 'h2', id: 'ka-irasyti-i-di-naudojimo-tvarka', text: 'Ką įrašyti į DI naudojimo tvarką' },
    {
      type: 'p',
      content: [
        'Pasirinktą įrankį įrašykite į leidžiamų DI įrankių sąrašą (',
        {
          link: 'kaip jį sudaryti ir atnaujinti',
          href: '/blog/ai-use-policy#leidziamu-di-irankiu-sarasas-kaip-ji-sudaryti-ir-atnaujinti',
        },
        ') ir prie kiekvieno įrankio užfiksuokite:',
      ],
    },
    {
      type: 'ul',
      items: [
        [{ strong: 'Planą ir paskyrų tipą' }, ', pavyzdžiui, „ChatGPT Business, tik įmonės paskyros“.'],
        [{ strong: 'Kas administruoja' }, ' ir kaip suteikiama ir panaikinama prieiga.'],
        [{ strong: 'Kokius duomenis galima kelti' }, ' ir kokių ne.'],
        [
          { strong: 'Patikrintus nustatymus:' },
          ' modelių mokymas, atsiliepimų mygtukai, saugojimo terminas, duomenų regionas, jungtys, paieška internete ir trečiųjų šalių modeliai.',
        ],
        [{ strong: 'Kas mato pokalbius ir žurnalus' }, ' ir kaip apie tai informuojami darbuotojai.'],
        [
          { strong: 'Mokymus.' },
          ' DI akto 4 straipsnis, iš dalies pakeistas 2026 m. liepą ',
          { link: 'Reglamentu (ES) 2026/1744', href: 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj' },
          ', įpareigoja DI sistemas naudojančias įmones imtis priemonių, padedančių ugdyti darbuotojų ',
          { link: 'raštingumą DI srityje', href: '/ai-glossary#ai-literacy' },
          ', tačiau konkretaus lygio nereikalauja. ',
          {
            link: 'Europos Komisija nurodo',
            href: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers',
          },
          ', kad tai taikoma net įmonei, kurios darbuotojai naudoja ChatGPT reklamos tekstams rašyti ar vertimams: darbuotojai turėtų būti informuoti apie konkrečias rizikas, pavyzdžiui, ',
          { link: 'haliucinacijas', href: '/ai-glossary#hallucination' },
          '. Sertifikato nereikia, o mokymų apskaitą galima vesti vidaus dokumentuose. Tam skirti mūsų ',
          { link: 'DI mokymai įmonėms', href: '/services/ai-training' },
          '.',
        ],
        [
          { strong: 'Peržiūros datą.' },
          ' Tiekėjų sąlygos keičiasi dažnai: pavyzdžiui, ES parinktį Claude modeliams Microsoft pristatė 2026 m. gruodžio 9 d.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'kada-uztenka-standartinio-irankio-o-kada-reikia-individualaus-sprendimo',
      text: 'Kada užtenka standartinio įrankio, o kada reikia individualaus sprendimo',
    },
    {
      type: 'p',
      content: [
        'Standartinio įrankio užtenka, kai DI padeda žmogui jo paties darbe: rašyti juodraščius, apibendrinti ilgus dokumentus, versti, ieškoti informacijos failuose, prie kurių jis turi prieigą. Tada pakanka tinkamo plano, nustatymų, tvarkos ir mokymų.',
      ],
    },
    { type: 'p', content: ['Individualaus sprendimo dažniausiai reikia, kai:'] },
    {
      type: 'ul',
      items: [
        [
          { strong: 'DI turi atlikti procesą jūsų sistemose' },
          ', pavyzdžiui, kasdien perskaityti tiekėjų sąskaitas, patikrinti jas pagal jūsų taisykles ir įrašyti į apskaitos programą, o rizikingus žingsnius pateikti žmogui patvirtinti. Tai ',
          { link: 'DI agentų kūrimo', href: '/services/ai-agents' },
          ', ',
          { link: 'verslo procesų automatizavimo', href: '/services/process-automation' },
          ' ir ',
          { link: 'dokumentų tikrinimo', href: '/services/document-checking' },
          ' užduotis.',
        ],
        [
          { strong: 'Duomenys negali palikti įmonės' },
          ' arba nė vienas tiekėjo planas neatitinka jūsų reikalavimų dėl tvarkymo vietos. Tada galima naudoti ',
          { link: 'atvirųjų svorių modelius', href: '/ai-glossary#open-weight-model' },
          ', veikiančius jūsų infrastruktūroje, arba debesijos platformas su regioninėmis parinktimis. API galimybes ES palyginome ',
          {
            link: 'straipsnyje apie duomenų saugumą naudojant DI',
            href: '/blog/data-security-for-ai#tiekeju-nustatymai-modeliu-mokymas-saugojimo-terminai-ir-tvarkymo-vieta',
          },
          '.',
        ],
        [
          { strong: 'Skirtingiems žingsniams tinka skirtingi modeliai.' },
          ' ',
          { link: 'Individualiame DI sprendime', href: '/services/custom-ai-solutions' },
          ' kiekvienam žingsniui modelį galima parinkti pagal tai, kaip jis iš tiesų atlieka užduotį, ir prireikus pakeisti.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Dažnai abu keliai derinami: darbuotojai naudoja patvirtintą pokalbių įrankį, o pasikartojantys procesai automatizuojami atskirai.',
      ],
    },
    { type: 'h2', id: 'kaip-galime-padeti', text: 'Kaip galime padėti' },
    {
      type: 'p',
      content: [
        'Maxwell Software Solutions kuria individualius DI sprendimus įmonėms Lietuvoje ir ES: DI agentus ir automatizavimą, verslo procesų automatizavimą, dokumentų tikrinimą ir duomenų išgavimą, DI diegimą ir strategiją bei DI produktus. Taip pat teikiame programinės įrangos inžinerijos paslaugas: kodo auditą, ne visu etatu dirbančio technologijų vadovo (CTO) pagalbą ir programinės įrangos kūrimą. Kadangi patys dirbame su keliais modeliais, nė vieno tiekėjo neperšame visiems atvejams. Galime padėti pasirinkti įrankį ir parengti jo naudojimo taisykles (',
        { link: 'DI diegimo strategija', href: '/services/ai-strategy' },
        '), surengti mokymus darbuotojams (',
        { link: 'DI mokymai įmonėms', href: '/services/ai-training' },
        '), o kai standartinio įrankio nebeužtenka, sukurti ',
        { link: 'DI agentą', href: '/services/ai-agents' },
        ' ar ',
        { link: 'individualų DI sprendimą', href: '/services/custom-ai-solutions' },
        '. Prieš gaudami jūsų dokumentus ar prieigą prie sistemų, pasirašome konfidencialumo sutartį. ',
        { link: 'Susisiekite su mumis', href: '/contact' },
        '. Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas.',
      ],
    },
  ],
  keyPoints: {
    heading: 'Svarbiausia',
    items: [
      'Microsoft Copilot Chat įtrauktas į tinkamas Microsoft 365 licencijas, o su papildoma Microsoft 365 Copilot licencija Copilot remiasi ir jūsų el. laiškais, failais bei susitikimais.',
      'Prieš prijungdami DI prie el. pašto ir failų, sutvarkykite prieigos teises: prijungtas įrankis mato tai, ką gali matyti darbuotojas.',
      'Claude naudotojų atsiliepimai gali būti naudojami modeliams mokyti, nebent savininkas juos išjungė; OpenAI, Microsoft ir Google nurodo, kad verslo klientų atsiliepimais savo įrankių modelių nemoko.',
      'Verslui skirtuose planuose administratoriai turi peržiūros ir audito priemonių, todėl darbuotojus apie tai informuokite iš anksto, o DI naudojimo tvarkoje nurodykite, kas mato pokalbius.',
      'ES parinktis nustatykite iš karto: ChatGPT Business turinio saugojimo regioną, jei ši galimybė siūloma, galima pasirinkti tik kuriant naują darbo erdvę.',
    ],
  },
  faq: {
    heading: 'DUK',
    items: [
      {
        question: 'Kuris DI įrankis geriausias įmonei?',
        answer: 'Vieno geriausio nėra. Rinkitės pagal tai, kur bus jūsų duomenys ir kas valdys įrankį. Jei įmonė dirba su Microsoft 365, pirmiausia verta svarstyti Copilot, jei su Google Workspace, Gemini, o ChatGPT ir Claude su abiem aplinkomis susiejami per jungtis. Bet kuriuo atveju naudokite verslui skirtą planą su įmonės paskyromis ir įrankį išbandykite su savo užduotimis lietuviškai.',
      },
      {
        question: 'Ar ChatGPT, Copilot, Gemini ir Claude moko modelius mūsų įmonės duomenimis?',
        answer: '2026 m. gruodžio 22 d. duomenimis, visi keturi tiekėjai nurodo, kad verslui skirtuose planuose įvestų duomenų pagal numatytuosius nustatymus savo modeliams mokyti nenaudoja (Microsoft kalba apie bazinius modelius, Google apie mokymą už jūsų domeno ribų). Asmeninėms paskyroms taikomos kitos sąlygos. Atsiliepimų mygtukų taisyklės skiriasi, todėl jas patikrinkite ir prireikus mygtukus išjunkite.',
      },
      {
        question: 'Ar naudojant ChatGPT, Copilot, Gemini ar Claude duomenys gali likti ES?',
        answer: 'Priklauso nuo plano ir nustatymų. Nauji ChatGPT Enterprise klientai gali rinktis saugojimą Europoje, o reikalavimus atitinkantys klientai ir užklausų apdorojimą Europoje. Microsoft Copilot ES klientams yra ES duomenų ribos paslauga, bet verta patikrinti nustatymą „flex routing“, Claude modelių nustatymą ir paiešką internete. Google Workspace leidžia Gemini užklausas ir atsakymus saugoti ES nuo Business Standard versijos, o tvarkyti ES su Enterprise Data Regions. Anthropic nurodo, kad jos komercinių produktų duomenys saugomi JAV, o Europoje regioninį duomenų laikymą Claude modeliams siūlo per AWS Bedrock ir GCP Vertex.',
      },
      {
        question: 'Ar ChatGPT, Copilot, Gemini ir Claude galima naudoti lietuviškai?',
        answer: 'Tiekėjų pažadai skiriasi. ChatGPT meniu galima rinktis lietuvių kalbą, Microsoft lietuvių kalbą įtraukia į Copilot palaikomų kalbų sąrašą, Google ją nurodo tarp Gemini programos kalbų, bet ne Gemini funkcijų Workspace programose lentelėje, o Claude sąsaja į lietuvių kalbą neišversta, nors kalbėtis galima bet kuria kalba. Kokybę patikrinkite su savo tekstais.',
      },
      {
        question: 'Kas yra Microsoft Copilot ir kuo Copilot Chat skiriasi nuo Microsoft 365 Copilot?',
        answer: 'Microsoft Copilot yra Microsoft DI asistentas, veikiantis Microsoft 365 programose. Microsoft Copilot Chat įtrauktas į tinkamas Microsoft 365 licencijas ir daugiausia remiasi interneto duomenimis bei tuo, ką patys pateikiate pokalbyje. Su papildoma Microsoft 365 Copilot licencija Copilot per Microsoft Graph remiasi ir jūsų el. laiškais, failais, susitikimais bei kalendoriais ir visa apimtimi veikia Word, Excel, PowerPoint ir OneNote programose. Prisijungus darbo paskyra, abiem atvejais taikoma Microsoft įmonės duomenų apsauga.',
      },
    ],
  },
  sources: {
    heading: 'Šaltiniai',
    note: 'Visi šaltiniai patikrinti 2026 m. gruodžio 22 d.',
    items: [
      {
        group: 'OpenAI',
        title: 'Enterprise privacy at OpenAI, OpenAI, atnaujinta 2026 m. sausio 8 d.',
        url: 'https://openai.com/enterprise-privacy/',
      },
      {
        title: 'Business data privacy, security, and compliance, OpenAI',
        url: 'https://openai.com/business-data/',
      },
      {
        title: 'Data governance and compliance, OpenAI Academy, atnaujinta 2026 m. gruodžio 18 d.',
        url: 'https://academy.openai.com/public/clubs/admins-6o6xf/resources/data-governance-and-compliance',
      },
      {
        title: 'Data retention when a member is removed from a workspace, OpenAI Help Center',
        url: 'https://help.openai.com/en/articles/8266418-data-retention-when-a-member-is-removed-from-a-workspace',
      },
      {
        title: 'Managing data, sharing, and privacy in ChatGPT Business, OpenAI Help Center',
        url: 'https://help.openai.com/en/articles/8798634-managing-data-sharing-and-privacy-in-chatgpt-business',
      },
      {
        title: 'How your data is used to improve model performance, OpenAI Help Center',
        url: 'https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance',
      },
      {
        title: 'Data residency and inference residency for ChatGPT, OpenAI Help Center',
        url: 'https://help.openai.com/en/articles/9903489-data-residency-and-inference-residency-for-chatgpt',
      },
      {
        title: 'Where your ChatGPT Business content is stored, OpenAI Help Center',
        url: 'https://help.openai.com/en/articles/20001418-where-your-chatgpt-business-content-is-stored',
      },
      {
        title: 'Connected apps in ChatGPT, OpenAI Help Center',
        url: 'https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt',
      },
      {
        title: "Changing the language of ChatGPT's menus and controls, OpenAI Help Center",
        url: 'https://help.openai.com/en/articles/8357869-changing-the-language-of-chatgpts-menus-and-controls',
      },
      {
        group: 'Anthropic',
        title: 'Commercial Terms of Service, Anthropic, įsigaliojo 2025 m. birželio 17 d.',
        url: 'https://www.anthropic.com/legal/commercial-terms',
      },
      {
        title: 'Is my data used for model training? (komerciniai produktai), Anthropic Privacy Center, 2026 m. rugpjūčio 18 d.',
        url: 'https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training',
      },
      {
        title: 'Is my data used for model training? (asmeniniai planai), Anthropic Privacy Center, 2026 m. kovo 16 d.',
        url: 'https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training',
      },
      {
        title: "How long do you store my organization's data?, Anthropic Privacy Center, 2026 m. liepos 1 d.",
        url: 'https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data',
      },
      {
        title: 'Configure custom data retention controls for Enterprise plans, Anthropic Privacy Center',
        url: 'https://privacy.claude.com/en/articles/10440198-configure-custom-data-retention-controls-for-enterprise-plans',
      },
      {
        title: 'How do I view and sign your Data Processing Addendum (DPA)?, Anthropic Privacy Center, 2026 m. kovo 16 d.',
        url: 'https://privacy.claude.com/en/articles/7996862-how-do-i-view-and-sign-your-data-processing-addendum-dpa',
      },
      {
        title: 'Where are your servers located? Do you host your models on EU servers?, Anthropic Privacy Center, 2026 m. birželio 15 d.',
        url: 'https://privacy.claude.com/en/articles/7996890-where-are-your-servers-located-do-you-host-your-models-on-eu-servers',
      },
      {
        title: 'Enable US-only inference for your organization, Claude Help Center, 2026 m. birželio 15 d.',
        url: 'https://support.claude.com/en/articles/15422948-enable-us-only-inference-for-your-organization',
      },
      {
        title: 'Deploy Claude confidently, wherever you are, Anthropic',
        url: 'https://claude.com/regional-compliance',
      },
      {
        title: 'Set up single sign-on (SSO), Claude Help Center',
        url: 'https://support.claude.com/en/articles/13132885-set-up-single-sign-on-sso',
      },
      {
        title: 'What is the Enterprise plan?, Claude Help Center',
        url: 'https://support.claude.com/en/articles/9797531-what-is-the-enterprise-plan',
      },
      {
        title: 'Set up the Microsoft 365 connector, Claude Help Center',
        url: 'https://support.claude.com/en/articles/12542951-set-up-the-microsoft-365-connector',
      },
      {
        title: 'Connect to Microsoft 365, Claude Help Center',
        url: 'https://support.claude.com/en/articles/15183774-connect-to-microsoft-365',
      },
      {
        title: 'Use Google Workspace connectors, Claude Help Center',
        url: 'https://support.claude.com/en/articles/10166901-use-google-workspace-connectors',
      },
      {
        title: 'How to use Claude in your preferred language, Claude Help Center, 2026 m. spalio 23 d.',
        url: 'https://support.claude.com/en/articles/10769299-how-to-use-claude-in-your-preferred-language',
      },
      {
        title: 'Multilingual support, Claude Platform documentation',
        url: 'https://platform.claude.com/docs/en/build-with-claude/multilingual-support',
      },
      {
        group: 'Microsoft',
        title: 'Data, Privacy, and Security for Microsoft Copilot, Microsoft Learn, 2026 m. gruodžio 9 d.',
        url: 'https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy',
      },
      {
        title: 'Enterprise data protection in Microsoft Copilot and Microsoft Copilot Chat, Microsoft Learn, 2026 m. gruodžio 9 d.',
        url: 'https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection',
      },
      {
        title: 'What is Microsoft Copilot?, Microsoft Learn, 2026 m. gruodžio 21 d.',
        url: 'https://learn.microsoft.com/en-us/copilot/plan/copilot-overview',
      },
      {
        title: 'Flex routing (EU and EFTA), Microsoft Learn, 2026 m. gruodžio 9 d.',
        url: 'https://learn.microsoft.com/en-us/copilot/manage/copilot-flex-routing',
      },
      {
        title: 'Claude models from Anthropic in Microsoft Online Services, Microsoft Learn, 2026 m. gruodžio 12 d.',
        url: 'https://learn.microsoft.com/en-us/copilot/implement/connect-to-ai-subprocessor',
      },
      {
        title: 'Data protection when using Microsoft Copilot Chat for work or school, Microsoft Support',
        url: 'https://support.microsoft.com/en-us/privacy/data-protection-when-using-microsoft-365-copilot-chat-for-work-or-school',
      },
      {
        title: 'Microsoft Copilot for individuals: your data, privacy, and responsible AI, Microsoft Support',
        url: 'https://support.microsoft.com/en-us/privacy/microsoft-copilot/overview',
      },
      {
        title: 'Microsoft Copilot for individuals: your privacy controls and choices, Microsoft Support',
        url: 'https://support.microsoft.com/en-us/privacy/microsoft-copilot/privacy-controls',
      },
      {
        title: 'Supported languages for Microsoft Copilot, Microsoft Support, 2026 m. rugsėjis',
        url: 'https://support.microsoft.com/en-us/microsoft-365-copilot/supported-languages-for-microsoft-365-copilot',
      },
      {
        group: 'Google',
        title: 'Generative AI in Google Workspace Privacy Hub, Google Workspace Help, 2026 m. gruodžio 10 d.',
        url: 'https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub',
      },
      {
        title: 'Turn the Gemini App on or off, Google Workspace Help',
        url: 'https://knowledge.workspace.google.com/admin/generative-ai/gemini-app/turn-the-gemini-app-on-or-off',
      },
      {
        title: 'Manage access to Gemini features in Workspace services, Google Workspace Help',
        url: 'https://knowledge.workspace.google.com/admin/generative-ai/workspace-with-gemini/manage-access-to-gemini-features-in-workspace-services',
      },
      {
        title: 'Google Workspace Data Regions, Google Workspace Help',
        url: 'https://knowledge.workspace.google.com/admin/compliance/data-covered-by-data-regions',
      },
      {
        title: 'Choose a geographic location for your data, Google Workspace Help',
        url: 'https://knowledge.workspace.google.com/admin/compliance/choose-a-geographic-location-for-your-data',
      },
      {
        title: 'About Gemini for business, Google Workspace Help',
        url: 'https://knowledge.workspace.google.com/admin/generative-ai/gemini-for-business/about-gemini-for-business',
      },
      {
        title: 'Google Workspace with Gemini language support, Google Workspace Help',
        url: 'https://knowledge.workspace.google.com/admin/generative-ai/google-workspace-with-gemini-language-support',
      },
      {
        title: 'Where you can use the Gemini web app, Gemini Apps Help',
        url: 'https://support.google.com/gemini/answer/13575153',
      },
      {
        group: 'GitHub',
        title: 'About GitHub Copilot, GitHub Docs',
        url: 'https://docs.github.com/en/copilot/get-started/about-github-copilot',
      },
      {
        group: 'Europos Sąjunga',
        title: 'Regulation (EU) 2026/1744 (Digital Omnibus on AI), Europos Sąjungos oficialusis leidinys, 2026 m. liepos 24 d.',
        url: 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj',
      },
      {
        title: 'AI Literacy: Questions & Answers, Europos Komisija, atnaujinta 2026 m. lapkričio 26 d.',
        url: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers',
      },
    ],
  },
};

export default content;
