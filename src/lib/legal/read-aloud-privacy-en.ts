import { COMPANY, READ_ALOUD_PRIVACY_UPDATED, mail } from './company';
import type { LegalDoc } from './types';

const contact = mail(COMPANY.emails.general);
const office = COMPANY.street + ', ' + COMPANY.city + ', Lithuania';

/**
 * Privacy policy of the Read Aloud for Code Windows app. It says what the app's own policy text says (the app's
 * private repository, docs/store/privacy-policy.md), where every claim was checked against the app's code for version
 * 2.0 on 24 December 2026: the hook listener binds to 127.0.0.1 only, the outgoing requests are the built-in online
 * voices (Microsoft's online speech service, the one Microsoft Edge's Read Aloud uses, backed by Kokoro and then the
 * Windows voice) and the optional Azure Speech call, ONNX Runtime telemetry is switched off, and the app writes only
 * its settings, its log, the DPAPI-protected Azure key and backups of Claude Code's settings file.
 */
export const readAloudPrivacyEn: LegalDoc = {
  lang: 'en',
  eyebrow: 'Read Aloud for Code',
  title: 'Read Aloud for Code Privacy Policy',
  updatedLabel: 'Last updated',
  updated: READ_ALOUD_PRIVACY_UPDATED.en,
  intro:
    'How the Read Aloud for Code app for Windows handles what it reads. In short: the online voices send the text being read to Microsoft to turn it into speech, everything else happens on your PC, and Maxwell Software Solutions collects nothing.',
  contentsLabel: 'Contents',
  meta: {
    title: 'Read Aloud for Code Privacy Policy',
    description:
      'Read Aloud for Code collects nothing. What it reads, what stays on your PC, the online Microsoft voices, and the optional Azure voice.',
  },
  sections: [
    {
      id: 'short',
      title: 'In short',
      blocks: [
        {
          kind: 'ul',
          items: [
            'The default voice is online. When it reads, the text being read is sent to Microsoft’s online speech service, the one Microsoft Edge uses for Read Aloud, and the audio comes back. It does not pass through us.',
            'To keep everything on your PC, choose a Kokoro or Windows voice in Settings. With those, what you read is sent nowhere.',
            'We collect nothing through the app: no account, no analytics, no telemetry, no tracking, no advertising.',
            'If you add your own Azure Speech key and choose the Azure voice, the text being read is sent to your own Azure Speech resource, with your own key.',
            'The app connects to Claude Code only after you say yes, and only on your own PC (127.0.0.1).',
            'Questions: ' + contact + '.',
          ],
        },
      ],
    },
    {
      id: 'who',
      title: 'Who we are',
      blocks: [
        {
          kind: 'p',
          text: 'Read Aloud for Code is published by Maxwell software solutions, MB (“we”, “us”). This policy covers the app. Our website has its own [privacy policy](/privacy).',
        },
        {
          kind: 'dl',
          rows: [
            { term: 'Publisher', def: COMPANY.registerName },
            { term: 'Company code', def: COMPANY.code },
            { term: 'Registered office', def: office },
            { term: 'Contact', def: contact },
          ],
        },
      ],
    },
    {
      id: 'on-your-pc',
      title: 'What the app reads',
      blocks: [
        {
          kind: 'p',
          text: 'The app reads aloud the text you give it: Claude Code’s replies (once you connect it to Claude Code), text you highlight, text on the clipboard, and the area of the screen you draw a box around. It reads with the voice you choose in the tray menu or in Settings.',
        },
        {
          kind: 'ul',
          items: [
            '**Snips.** When you draw a box, the app takes a picture of that box and of a narrow margin around it (about 6 mm, because a box drawn by hand easily cuts into the text). The text recognition built into Windows reads the picture on your PC. A small model that runs on your PC decides which parts are interface text to leave out. The picture, the text and those decisions are held in memory only while they are read, and are not written to disk. The picture goes nowhere; only the text that is left goes to the voice.',
            '**Selections.** To read highlighted text, the app copies it (as Ctrl+C would) and then puts back what your clipboard held. If you have turned on clipboard history in Windows (Win+V), the copied text also appears there, as any copy does. In a terminal the app sends no keys: it reads what is already on the clipboard. It knows a terminal by the name of the program in front.',
            '**Voices.** The Kokoro voices and the Windows voice make speech on your PC. The online voices do not; see [Online voices](#online-voices).',
            'The app does not save what it reads, as text or as audio, and it sends no logs or crash reports of its own. The one exception, which you can only switch on by hand, is under [What is kept on your PC](#stored).',
          ],
        },
      ],
    },
    {
      id: 'online-voices',
      title: 'Online voices',
      blocks: [
        {
          kind: 'p',
          text: 'The app’s default voice is Sonia (British English), one of six of Microsoft Edge’s online voices built into the app: Sonia, Ryan, Libby, Aria, Jenny and Guy. They need no key and no setup. While one of them is the chosen voice:',
        },
        {
          kind: 'ul',
          items: [
            'The text being read is sent over an encrypted connection to Microsoft’s online speech service (speech.platform.bing.com), the same service the Read Aloud feature of Microsoft Edge uses, with the voice’s name and the speed. The service returns the audio. To get an answer sooner, the same piece of text may be sent on two connections at once.',
            'The app sends no account, name or key of yours. Each connection carries what the service asks of every connection: the time, a token made from the time, and random numbers made for that connection only. Like any internet service, Microsoft’s service sees your IP address.',
            'The app opens connections to that service a little ahead of a read, so that reading starts quickly: when the app starts, when Claude Code is at work, and when you press a reading hotkey. It keeps them open for up to half an hour after the last use. No text is sent until something is read.',
            'When the service is slow or cannot be reached, a Kokoro voice on your PC reads in its place, and if it cannot, the Windows voice.',
          ],
        },
        {
          kind: 'p',
          text: 'The text does not pass through us, and we never see it. What Microsoft does with what it receives is governed by Microsoft’s own terms and the [Microsoft Privacy Statement](https://privacy.microsoft.com/privacystatement), not by this policy. To keep everything on your PC, choose a Kokoro or Windows voice in Settings: then nothing is sent. The window that asks before the app connects to Claude Code says this too.',
        },
      ],
    },
    {
      id: 'local-voices',
      title: 'The Kokoro voices and the Windows voice',
      blocks: [
        {
          kind: 'p',
          text: 'The Kokoro voices run on your PC, from a model that comes with the app. The Windows voice is Windows’ own speech engine on your PC. With either, the app sends nothing you read anywhere.',
        },
      ],
    },
    {
      id: 'azure',
      title: 'The optional Azure voice',
      blocks: [
        {
          kind: 'p',
          text: 'The Azure voice is off unless you add your own Azure Speech key and region in the app and choose it. When it reads, the app sends the text being read over HTTPS to your own Azure Speech resource in the region you gave, with your key, and gets the audio back. Microsoft handles that text under your own agreement with Microsoft for Azure. It does not pass through us, and we never see your key or your text. Without a key, or with another voice chosen, nothing is sent to Azure.',
        },
        {
          kind: 'p',
          text: 'Your key is stored on your PC, encrypted with Windows data protection so that only your Windows user can read it. You can remove it at any time in Settings (**Remove**). If Azure cannot be reached, a voice on your PC reads instead.',
        },
      ],
    },
    {
      id: 'extensions',
      title: 'Extensions you add',
      blocks: [
        {
          kind: 'p',
          text: 'The app can load extensions that you put in its Extensions folder yourself, for example more voices. It never downloads one, and without any it works exactly as described here. An extension runs on your PC with the app’s rights. One that uses an online voice sends the text being read to that voice’s service, under its author’s terms and that service’s, not ours. The app itself sends nothing for an extension, and we receive nothing from one. An extension can write its own lines to the app’s log. Settings lists the extensions installed and lets you switch each one off.',
        },
      ],
    },
    {
      id: 'claude-code',
      title: 'Connecting to Claude Code',
      blocks: [
        {
          kind: 'ul',
          items: [
            'The app asks before it connects. Only with your yes (**Connect**) does it add two entries (hooks) to Claude Code settings in `%USERPROFILE%\\.claude\\settings.json` (or `settings.json` in the folder `CLAUDE_CONFIG_DIR` names, if you set it; the consent window shows the file). It keeps a backup copy of the file as it was. Every other setting in the file is kept, and the file is written again in a standard layout (two-space indentation). If the app’s port is taken when it starts later, the app changes the port in its own two entries and tells you.',
            'With them, Claude Code sends two kinds of calls to the app on 127.0.0.1, an address that only programs on your own PC can reach: one when you send a prompt, and one when a reply is shown. The app turns away calls that come from a web page.',
            'The prompt call carries your prompt’s text, because that is how Claude Code sends it. The app uses only the session’s identifier and the place of its transcript file from it, to know which window you typed in. It does not use, keep or log the prompt.',
            'The reply call carries the reply’s text. The app reads it aloud if that session is the one on screen, with the voice you chose. So with an online voice, the reply’s text is sent to that voice’s service, as described above. The lines of code blocks are left out before the text reaches any voice.',
            'The app keeps a reply’s text in memory for up to ten minutes, only so that the same part is not read twice. It never writes it to disk.',
            '**The session on screen.** To tell which session is in front of you, the app looks at the title of the window in front, at whether that window belongs to the Claude desktop app (and to which copy of it, if you run several), at the start of the session’s transcript file (for the one field that says what started the session) and at the session records the Claude desktop app keeps on your PC (which session it shows). It keeps none of this on disk and sends none of it anywhere. Runs that other programs start in the background are never read.',
            'If another reader is connected to Claude Code, the consent window names its entries. Connecting sets them aside in a file beside Claude Code’s settings file, `settings.readaloud-set-aside.json`, and disconnecting puts them back. If you take the app’s own entries out of the file yourself, the app puts the other reader’s entries back the next time it starts, and tells you.',
            '**Disconnect from Claude Code** in the tray menu removes the entries. Uninstalling does not: Windows runs no clean-up step for Store apps. Disconnect first if you plan to uninstall.',
            'Whether or not it is connected, the app reads Claude Code’s settings file when it starts and when its menu or Settings opens, to see whether it is connected, and the Claude desktop app’s session records when it starts. Reading changes nothing; none of it is kept on disk or sent anywhere.',
            'Claude Code inside WSL is not read by this version. So that it can tell you, the app looks whether a WSL distribution that is already running has a Claude Code folder: before it asks you to connect, and once, ten minutes after it starts, if it is connected and no call has come. It does not start WSL and does not read what is in that folder.',
          ],
        },
      ],
    },
    {
      id: 'stored',
      title: 'What is kept on your PC',
      blocks: [
        {
          kind: 'table',
          caption: 'Files the app keeps in its own folder for your Windows account',
          head: ['What', 'Why'],
          rows: [
            [
              'Settings (`settings.json`)',
              'Your voice and speed, the hotkeys you changed, whether the reader bar is shown and where, whether the first run has been shown, whether Claude Code’s replies are read, and which extensions you switched off.',
            ],
            ['Azure key and region', 'Only if you add them; encrypted for your Windows user.'],
            [
              'Backups of Claude Code settings',
              'Up to ten copies, one kept at each change the app makes to Claude Code settings: the file as it was before the app first changed it, and the newest nine.',
            ],
            [
              'Log (`log.txt`)',
              'The app’s own notices and errors, at most 512 KB: lines such as “a hotkey is taken by another app”, which voice is in use, how long a read took to begin, and the first eight characters of a Claude Code session’s identifier. The app does not write what was read, your prompts or your key to the log. An unexpected error’s own message is logged, and it could quote some of the text it failed on.',
            ],
          ],
        },
        {
          kind: 'p',
          text: 'None of these files is sent anywhere. You can delete them at any time, and Windows removes the folder when you uninstall the app.',
        },
        {
          kind: 'p',
          text: 'The app does not save what it reads, as text or as audio. There is one exception that you can only switch on by hand: if you add a `RecordFolder` line to `settings.json`, the app also saves the audio of each piece an online Microsoft voice makes as a sound file in that folder, for checking the voice. The app has no control for it and it is off unless you add it.',
        },
        {
          kind: 'p',
          text: 'Outside that folder, only with your consent: the two entries in Claude Code settings (until you disconnect) and, if you turn on **Start with Windows**, Windows’ own startup setting for the app. While it is connected, the app may also keep one small file beside Claude Code’s settings file, `settings.readaloud-set-aside.json`: it is there when the app set another reader’s entries aside for you, or when your settings already had hooks. It holds those entries and a note of which hook keys were in your settings before the app connected, so that disconnecting removes only what connecting added. Disconnecting removes the file; entries that could not be put back stay in it. It is kept there and not in the app’s folder so that uninstalling the app does not delete it. While it changes Claude Code’s settings file, the app writes the new file and moves the old one under temporary names beside it (they begin with `.settings.json.readaloud-`), and it writes the set-aside file through a temporary file too. Normally they are gone a moment later. If another program holds the old file just then, it stays there until the app next changes the file, and then goes to the copies in the app’s folder. Files you placed elsewhere yourself, such as the sound files of a `RecordFolder`, stay until you delete them.',
        },
      ],
    },
    {
      id: 'receive',
      title: 'What we receive',
      blocks: [
        {
          kind: 'p',
          text: 'Nothing. The app has no account, no analytics, no telemetry and no crash reporting, and it does not contact our servers. The one address of ours in the app is this page, which opens in your browser when you click **Privacy policy**. If you ask us for help, Settings has **Copy diagnostics**: it copies the app’s version, Windows version, settings in use and the newest 60 log lines to your clipboard, for you to paste into an e-mail if you choose to. It copies no key. The log lines are copied as they are, so what is said above about the log holds for them too.',
        },
        {
          kind: 'p',
          text: 'You install and update the app through the Microsoft Store, which Microsoft runs under the [Microsoft Privacy Statement](https://privacy.microsoft.com/privacystatement). Microsoft gives us totals of downloads and installs in its Partner Center, as it does for every Store app. If your Windows diagnostic data settings let Windows send crash reports to Microsoft, Microsoft may show us summaries of crashes of the app there. None of this tells us who you are.',
        },
      ],
    },
    {
      id: 'rights',
      title: 'Your data and your rights',
      blocks: [
        {
          kind: 'p',
          text: 'The app gives us no personal data, so there is nothing about you for us to show, correct or delete. The app does not knowingly collect information from anyone, including children. If you write to us, we handle your e-mail as our website [privacy policy](/privacy) describes, and you have the rights it lists, including the right to complain to the Lithuanian State Data Protection Inspectorate.',
        },
      ],
    },
    {
      id: 'changes',
      title: 'Changes and contact',
      blocks: [
        {
          kind: 'p',
          text: 'If the app starts to handle data differently, we will update this policy and the date at the top before that version is released. Questions about the app or this policy: ' + contact + '. More about the app: [Read Aloud for Code](/read-aloud-for-code).',
        },
      ],
    },
  ],
};
