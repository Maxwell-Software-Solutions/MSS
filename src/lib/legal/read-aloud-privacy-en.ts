import { COMPANY, READ_ALOUD_PRIVACY_UPDATED, mail } from './company';
import type { LegalDoc } from './types';

const contact = mail(COMPANY.emails.general);
const office = COMPANY.street + ', ' + COMPANY.city + ', Lithuania';

/**
 * Privacy policy of the Read Aloud for Code Windows app. Every claim here was checked against the app's code
 * (private repository) for version 2.0 on 3 December 2026: the hook listener binds to 127.0.0.1 only, the outgoing
 * requests are the built-in online voices (Microsoft's online speech service, the one Microsoft Edge's Read Aloud uses,
 * over an encrypted connection, falling back to Kokoro and then the Windows voice) and the optional Azure Speech call,
 * ONNX Runtime telemetry is switched off, and the app writes only its settings, the DPAPI-protected Azure key, and
 * backups of Claude Code's settings file.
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
      'Read Aloud for Code collects nothing. What it reads, what stays on your PC, the online Microsoft voices, and the optional Azure voices.',
  },
  sections: [
    {
      id: 'short',
      title: 'In short',
      blocks: [
        {
          kind: 'ul',
          items: [
            'The default voices are online. When one reads, the text being read is sent to Microsoft’s online speech service, the one Microsoft Edge uses for Read Aloud, and the audio comes back. It does not pass through us.',
            'To keep everything on your PC, choose a Kokoro or Windows voice in Settings. Everything else the app does happens on your PC.',
            'We collect nothing through the app: no account, no analytics, no telemetry, no tracking, no advertising.',
            'If you add your own Azure Speech key, the text being read is sent to your own Azure Speech resource, with your own key.',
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
      title: 'What the app does on your PC',
      blocks: [
        {
          kind: 'ul',
          items: [
            '**Claude Code replies.** Once connected, Claude Code sends the app each reply as it is shown, and a call when you send a prompt. Claude Code puts your prompt in that call; the app does not read it out or keep it, and uses the call only to know which session you typed in last. These calls go to 127.0.0.1, an address that only programs on your own PC can reach. The app turns away calls that come from a web page.',
            '**The session on screen.** To read only the session in front of you, the app looks at which window is in front and, for the Claude desktop app, at the session records that app keeps on your PC. It reads only which session is shown, not your conversations.',
            '**Snips.** When you draw a box, the app captures that area only and reads it with the text recognition built into Windows. A small model that runs on your PC decides which lines are interface text to leave out. The picture is not saved.',
            '**Selections.** To read highlighted text, the app copies it through the clipboard and then puts back what your clipboard held. If you have turned on clipboard history in Windows (Win+V), Windows may keep the copied text there.',
            '**Voices.** The built-in Kokoro voices and the Windows voices make speech on your PC. The online voices do not; see [Online voices](#online-voices).',
            'Text is held in memory only while it is read. The app does not save what it reads, and it sends no logs or crash reports of its own.',
          ],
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
            'The app asks before it connects. Only with your yes does it add its entries (hooks) to Claude Code settings in `%USERPROFILE%\\.claude\\settings.json`. It saves a backup copy of that file first and leaves the rest of the file as it was.',
            'The entries tell Claude Code to send its calls to the app on 127.0.0.1 and nowhere else.',
            'If another reader is connected to Claude Code, the app keeps its entries aside and puts them back when you disconnect.',
            '**Disconnect from Claude Code** in the tray menu removes the entries. Uninstalling does not: Windows runs no clean-up step for Store apps. Disconnect first if you plan to uninstall.',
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
          text: 'The app comes with Microsoft Edge’s online neural voices, with no key and no setup. The default voice is Sonia (British English). Ryan, Libby and a few other English voices are there too.',
        },
        {
          kind: 'p',
          text: 'When an online voice reads, the app sends the text being read over an encrypted connection to Microsoft’s online speech service, the same service the Read Aloud feature of Microsoft Edge uses, and gets the audio back. The text does not pass through us, and we never see it. Microsoft handles it under the [Microsoft Privacy Statement](https://privacy.microsoft.com/privacystatement).',
        },
        {
          kind: 'p',
          text: 'If you are offline or the service is slow, the Kokoro voice on your PC reads instead, and if it cannot, the Windows voice. To keep everything on your PC, choose a Kokoro or Windows voice in Settings. The window you see when you first start the app says this too.',
        },
      ],
    },
    {
      id: 'azure',
      title: 'Optional Azure voices',
      blocks: [
        {
          kind: 'p',
          text: 'Azure voices are off unless you add your own Azure Speech key and region in the app. When an Azure voice reads, the app sends the text being read over HTTPS to your own Azure Speech resource in the region you chose, and gets the audio back. Microsoft handles that text under your own agreement with Microsoft for Azure. It does not pass through us, and we never see your key or your text.',
        },
        {
          kind: 'p',
          text: 'Your key is stored on your PC, encrypted with Windows data protection so that only your Windows user can read it. If Azure cannot be reached, a voice on your PC reads instead.',
        },
      ],
    },
    {
      id: 'stored',
      title: 'What is kept on your PC',
      blocks: [
        {
          kind: 'table',
          caption: 'Files the app keeps in its own folder in your Windows user profile',
          head: ['What', 'Why'],
          rows: [
            ['Settings', 'Your chosen voice and speed.'],
            ['Azure key and region', 'Only if you add them; encrypted for your Windows user.'],
            ['Backups of Claude Code settings', 'Made before each change to Claude Code settings, so it can be undone.'],
            ['Other readers’ entries', 'Only if another reader was connected; put back when you disconnect.'],
          ],
        },
        {
          kind: 'p',
          text: 'None of these files is sent anywhere. You can delete them at any time.',
        },
      ],
    },
    {
      id: 'microsoft-store',
      title: 'Microsoft Store and Windows',
      blocks: [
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
          text: 'The app gives us no personal data, so there is nothing about you for us to show, correct or delete. If you write to us, we handle your e-mail as our website [privacy policy](/privacy) describes, and you have the rights it lists, including the right to complain to the Lithuanian State Data Protection Inspectorate.',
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
