import type { LegalLanguage } from '@/lib/legal/types';

/**
 * Read Aloud for Code: a free Windows app by Maxwell Software Solutions. Its source is private; this page and its
 * privacy policy are the public part.
 *
 * Naming rule: the product name never contains "Claude". The text may say the app works with Claude Code, and says
 * plainly that it is not made by Anthropic.
 */

// TODO: replace with the Store listing (https://apps.microsoft.com/detail/<12-character Store ID>) once it is live.
export const MICROSOFT_STORE_URL = 'https://apps.microsoft.com/search?query=Read%20Aloud%20for%20Code';

// TODO: set to the 30-second demo once it is recorded, e.g. { src: '/video/read-aloud-for-code-demo.mp4', poster: '/video/read-aloud-for-code-poster.webp' }.
export const DEMO_VIDEO: { src: string; poster: string } | null = null;

export const PRIVACY_PATH = '/read-aloud-for-code/privacy';

/** Microsoft's own "Download from the Microsoft Store" badges, unchanged, from get.microsoft.com/images. */
export const STORE_BADGE = {
  en: { src: '/images/microsoft-store/badge-en-dark.svg', alt: 'Download from the Microsoft Store' },
  lt: { src: '/images/microsoft-store/badge-lt-dark.svg', alt: 'Atsisiųsti iš Microsoft Store' },
} as const;

export interface ReadAloudContent {
  eyebrow: string;
  title: string;
  lead: string;
  body: string;
  free: string;
  video: { label: string; placeholder: string; caption: string };
  features: { heading: string; lead: string; items: Array<{ title: string; body: string }> };
  connect: { heading: string; lead: string; steps: Array<{ title: string; body: string }> };
  requirements: { heading: string; rows: Array<{ term: string; def: string }> };
  privacy: { heading: string; body: string; link: string };
  faq: { heading: string; items: Array<{ question: string; answer: string }> };
  band: { heading: string; body: string; contact: string };
  trademark: string;
  breadcrumb: { home: string; page: string };
}

export const READ_ALOUD_CONTENT: Record<LegalLanguage, ReadAloudContent> = {
  en: {
    eyebrow: 'Free Windows app',
    title: 'Read Aloud for Code',
    lead: 'Hear Claude Code replies read aloud as they arrive, so you can look away while it works.',
    body: 'Read Aloud for Code is a small tray app for Windows. It reads the reply of the session on your screen, any area of the screen you draw a box around, and the text you highlight, in a natural Microsoft voice or in a voice that runs on your PC.',
    free: 'Free, with no account and no paid features.',
    video: {
      label: 'Demo video',
      placeholder: 'A 30-second demo is coming soon.',
      caption: 'Read Aloud for Code reading a Claude Code reply, then a snipped part of the screen.',
    },
    features: {
      heading: 'What it does',
      lead: 'Made for long Claude Code sessions, and useful for any text on your screen.',
      items: [
        {
          title: 'Replies as they arrive',
          body: 'Each Claude Code reply is read while it appears, in Windows Terminal or the Claude desktop app. Only the session on screen is read, so a session in the background stays quiet.',
        },
        {
          title: 'Snip and read',
          body: 'Draw a box around any part of the screen. Windows reads the text in it, and a small model on your PC leaves out buttons, menus and other interface text.',
        },
        {
          title: 'Read the selection',
          body: 'Highlight text in any app and press a hotkey to hear it, or to hear it from the highlight to the end. Your clipboard is put back afterwards.',
        },
        {
          title: 'Natural voices, no setup',
          body: 'Microsoft Edge’s online neural voices are built in, with no key and no setup. Sonia reads in British English by default. For offline reading, Kokoro voices run on your PC and take over by themselves if you lose the connection. The Windows voice is there too.',
        },
        {
          title: 'An Azure voice if you want it',
          body: 'Add your own Azure Speech key to use an Azure neural voice through your own Azure account. The key is stored encrypted for your Windows user.',
        },
        {
          title: 'Out of your way',
          body: 'Pause, resume and stop with hotkeys or from the tray icon. Turn automatic reading off with one click when you want quiet.',
        },
      ],
    },
    connect: {
      heading: 'How it connects to Claude Code',
      lead: 'Claude Code tells the app about each reply through its own hooks. Nothing is changed without your yes.',
      steps: [
        { title: 'Install', body: 'Get the app from the Microsoft Store and start it. It sits in the tray.' },
        {
          title: 'Say yes',
          body: 'The app asks before it connects. With your yes it adds its hooks to Claude Code settings and keeps a backup copy of the file as it was.',
        },
        {
          title: 'Listen',
          body: 'Claude Code sends each reply to the app on your own PC, and the app reads it. Disconnect from Claude Code in the tray menu removes the hooks again.',
        },
      ],
    },
    requirements: {
      heading: 'System requirements',
      rows: [
        { term: 'Windows', def: 'Windows 11, or Windows 10 version 22H2, 64-bit (x64)' },
        { term: 'Hardware', def: 'A typical laptop processor. No graphics card needed.' },
        {
          term: 'Claude Code',
          def: 'Running on Windows itself, in Windows Terminal, the console or the Claude desktop app. Claude Code inside WSL is not supported yet.',
        },
        { term: 'Internet', def: 'For the online voices, the optional Azure voice, and to install and update the app. The Kokoro voices and the Windows voice work offline.' },
      ],
    },
    privacy: {
      heading: 'Private by design',
      body: 'We collect nothing: no account, no analytics, no tracking. The picture of a snip and your Claude Code session files stay on your PC. When an online voice reads, the text being read goes to Microsoft’s speech service and the audio comes back, never through us. To keep everything on your PC, choose a Kokoro or Windows voice in Settings.',
      link: 'Read the privacy policy',
    },
    faq: {
      heading: 'Questions',
      items: [
        {
          question: 'Is it made by Anthropic?',
          answer: 'No. Read Aloud for Code is made by Maxwell Software Solutions and works with Claude Code. It is not made, endorsed or supported by Anthropic.',
        },
        {
          question: 'Does it cost anything?',
          answer: 'No. The app is free to download and use, with no paid features and no account.',
        },
        {
          question: 'Does it work on macOS or Linux?',
          answer: 'Not at the moment. Read Aloud for Code is a Windows app.',
        },
        {
          question: 'How do I remove it?',
          answer: 'Choose Disconnect from Claude Code in the tray menu first, then uninstall the app as usual. Windows runs no clean-up step for Store apps, so the hooks would otherwise stay in Claude Code settings. If that happened, Claude Code keeps working: it records a failed hook call at each prompt, and some versions show a short notice. To stop that, install the app again and choose Disconnect, or open %USERPROFILE%\\.claude\\settings.json and delete the two hook entries whose address holds 127.0.0.1 and /readaloud/.',
        },
      ],
    },
    band: {
      heading: 'Get Read Aloud for Code',
      // TODO: back to 'Free on the Microsoft Store for Windows 10 and 11.' once the Store listing is live.
      body: 'Coming soon to the Microsoft Store: free, for Windows 10 and 11.',
      contact: 'Questions or ideas? Write to us:',
    },
    trademark:
      'Claude and Claude Code are trademarks of Anthropic, PBC. Microsoft, Microsoft Edge and Azure are trademarks of the Microsoft group of companies.',
    breadcrumb: { home: 'Home', page: 'Read Aloud for Code' },
  },
  lt: {
    eyebrow: 'Nemokama Windows programa',
    title: 'Read Aloud for Code',
    lead: 'Klausykitės Claude Code atsakymų, kai jie pasirodo, ir nežiūrėkite į ekraną, kol jis dirba.',
    body: 'Read Aloud for Code yra nedidelė Windows programa sistemos dėkle. Ji perskaito ekrane matomos sesijos atsakymą, bet kurią ekrano sritį, kurią apibrėžiate, ir pažymėtą tekstą natūraliu Microsoft balsu arba balsu, veikiančiu jūsų kompiuteryje.',
    free: 'Nemokama, be paskyros ir be mokamų funkcijų.',
    video: {
      label: 'Demonstracinis vaizdo įrašas',
      placeholder: 'Netrukus čia bus 30 sekundžių vaizdo įrašas.',
      caption: 'Read Aloud for Code skaito Claude Code atsakymą, o paskui iškirptą ekrano dalį.',
    },
    features: {
      heading: 'Ką ji daro',
      lead: 'Sukurta ilgoms Claude Code sesijoms ir praverčia bet kokiam tekstui ekrane.',
      items: [
        {
          title: 'Atsakymai, kai jie pasirodo',
          body: 'Kiekvienas Claude Code atsakymas skaitomas, kol jis rodomas Windows Terminal arba Claude darbalaukio programoje. Skaitoma tik ekrane matoma sesija, todėl fone esanti sesija tyli.',
        },
        {
          title: 'Iškirpkite ir klausykitės',
          body: 'Apibrėžkite bet kurią ekrano dalį. Windows atpažįsta joje esantį tekstą, o nedidelis modelis jūsų kompiuteryje praleidžia mygtukus, meniu ir kitą sąsajos tekstą.',
        },
        {
          title: 'Pažymėtas tekstas',
          body: 'Pažymėkite tekstą bet kurioje programoje ir paspauskite klavišų derinį: jis bus perskaitytas, arba nuo pažymėtos vietos iki galo. Jūsų iškarpinė po to atkuriama.',
        },
        {
          title: 'Natūralūs balsai be nustatymų',
          body: 'Programoje jau yra Microsoft Edge internetiniai neuroniniai balsai, be jokio rakto ir nustatymų. Numatytasis balsas Sonia skaito britų anglų kalba. Skaityti be interneto galite Kokoro balsais, kurie veikia jūsų kompiuteryje ir patys perima skaitymą, jei dingsta ryšys. Yra ir Windows balsas.',
        },
        {
          title: 'Azure balsas, jei norite',
          body: 'Įveskite savo Azure Speech raktą ir naudokite Azure neuroninį balsą per savo Azure paskyrą. Raktas saugomas užšifruotas jūsų Windows naudotojui.',
        },
        {
          title: 'Netrukdo',
          body: 'Pristabdykite, tęskite ir sustabdykite klavišais arba per piktogramą dėkle. Norėdami tylos, automatinį skaitymą išjunkite vienu spustelėjimu.',
        },
      ],
    },
    connect: {
      heading: 'Kaip ji jungiasi prie Claude Code',
      lead: 'Claude Code apie kiekvieną atsakymą praneša per savo kabliukus (hooks). Be jūsų sutikimo niekas nekeičiama.',
      steps: [
        { title: 'Įdiekite', body: 'Atsisiųskite programą iš Microsoft Store ir paleiskite. Ji įsikurs sistemos dėkle.' },
        {
          title: 'Sutikite',
          body: 'Prieš prisijungdama programa paklausia. Jums sutikus, ji įrašo savo kabliukus į Claude Code nustatymus ir išsaugo failo, koks jis buvo, atsarginę kopiją.',
        },
        {
          title: 'Klausykitės',
          body: 'Claude Code siunčia kiekvieną atsakymą programai jūsų kompiuteryje, o ji jį perskaito. Meniu punktas „Disconnect from Claude Code“ kabliukus vėl pašalina.',
        },
      ],
    },
    requirements: {
      heading: 'Sistemos reikalavimai',
      rows: [
        { term: 'Windows', def: 'Windows 11 arba Windows 10, 22H2 versija, 64 bitų (x64)' },
        { term: 'Įranga', def: 'Įprastas nešiojamojo kompiuterio procesorius. Vaizdo plokštės nereikia.' },
        {
          term: 'Claude Code',
          def: 'Veikiantis pačioje Windows: Windows Terminal, konsolėje arba Claude darbalaukio programoje. Claude Code WSL aplinkoje kol kas nepalaikomas.',
        },
        { term: 'Internetas', def: 'Internetiniams balsams, pasirenkamam Azure balsui ir programai įdiegti bei atnaujinti. Kokoro balsai ir Windows balsas veikia be interneto.' },
      ],
    },
    privacy: {
      heading: 'Privatumas iš pat pradžių',
      body: 'Mes nieko nerenkame: jokios paskyros, analitikos ar sekimo. Iškarpos vaizdas ir jūsų Claude Code sesijų failai lieka jūsų kompiuteryje. Kai skaito internetinis balsas, skaitomas tekstas keliauja į Microsoft kalbos sintezės paslaugą ir grįžta garso įrašas, niekada per mus. Jei norite, kad viskas liktų jūsų kompiuteryje, nustatymuose pasirinkite Kokoro arba Windows balsą.',
      link: 'Skaityti privatumo politiką',
    },
    faq: {
      heading: 'Klausimai',
      items: [
        {
          question: 'Ar ją sukūrė Anthropic?',
          answer: 'Ne. Read Aloud for Code sukūrė Maxwell Software Solutions, ir ji veikia su Claude Code. Anthropic jos nekūrė, neremia ir nepalaiko.',
        },
        {
          question: 'Ar ji mokama?',
          answer: 'Ne. Programą atsisiųsti ir naudoti nemokama, be mokamų funkcijų ir be paskyros.',
        },
        {
          question: 'Ar ji veikia macOS ar Linux?',
          answer: 'Kol kas ne. Read Aloud for Code yra Windows programa.',
        },
        {
          question: 'Kaip ją pašalinti?',
          answer: 'Pirmiausia dėklo meniu pasirinkite „Disconnect from Claude Code“, tada pašalinkite programą įprastai. Windows nevykdo jokio valymo žingsnio Store programoms, todėl kitaip kabliukai liktų Claude Code nustatymuose. Jei taip nutiko, Claude Code veikia toliau: prie kiekvienos užklausos jis užregistruoja nepavykusį kabliuko kreipinį, o kai kurios versijos parodo trumpą pranešimą. Kad to nebeliktų, įdiekite programą iš naujo ir pasirinkite Disconnect arba atidarykite %USERPROFILE%\\.claude\\settings.json ir ištrinkite du kabliukų įrašus, kurių adrese yra 127.0.0.1 ir /readaloud/.',
        },
      ],
    },
    band: {
      heading: 'Atsisiųskite Read Aloud for Code',
      body: 'Netrukus Microsoft Store: nemokamai, skirta Windows 10 ir 11.',
      contact: 'Klausimų ar idėjų? Rašykite mums:',
    },
    trademark:
      'Claude ir Claude Code yra Anthropic, PBC prekių ženklai. Microsoft, Microsoft Edge ir Azure yra Microsoft įmonių grupės prekių ženklai.',
    breadcrumb: { home: 'Pradžia', page: 'Read Aloud for Code' },
  },
};
