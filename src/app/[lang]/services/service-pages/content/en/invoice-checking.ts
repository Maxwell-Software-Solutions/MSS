import type { ServicePageContent } from '../../types';

/**
 * English text of /services/invoice-checking, converted word for word on 18 Dec 2026 from the reviewed
 * Markdown marketing/seo-2026-12/content/wave2/invoice-checking/en.md (front matter and body).
 */
const content: ServicePageContent = {
  slug: 'invoice-checking',
  lang: 'en',
  h1: 'AI invoice processing and checking',
  metaTitle: 'AI Invoice Processing and Checking in Lithuania',
  metaDescription: 'AI reads and checks supplier invoices before they reach your books: supplier and VAT number, duplicates, totals and the order. PDFs, scans and e-invoices.',
  primaryKeyword: 'AI invoice processing',
  intro: [
    [
      'AI invoice processing and checking means that AI reads every incoming supplier invoice, extracts its data and checks it before anything reaches your books. It checks whether the supplier details and VAT number match the register data, whether the same invoice has been booked before, whether the lines add up and whether the invoice matches the purchase order. It works with PDF files, scanned invoices and structured e-invoices. A named person resolves anything unclear and approves every payment, and your accountant keeps the books, as before. Maxwell Software Solutions, based in Vilnius, builds these solutions for companies in Lithuania and other EU countries and fits them to the systems they already use.',
    ],
  ],
  summary: {
    label: 'In short',
    items: [
      [
        'AI reads the invoice and fills in the fields; validation rules and a person decide what moves on.',
      ],
      [
        'The checks cover the supplier and VAT number, required invoice details, duplicates, totals, the purchase order and bank details.',
      ],
      [
        'A person approves payments, flagged invoices and new suppliers. AI does not replace your accountant.',
      ],
      [
        'Checked data goes into your accounting software as drafts, and your company keeps filing i.SAF data as it does today.',
      ],
      [
        'As of 18 December 2026, an electronic VAT invoice in Lithuania needs the buyer\'s prior consent, and e-invoices become mandatory for cross-border business transactions within the EU from 1 July 2030.',
      ],
    ],
  },
  afterSummary: [
    [
      'This page covers incoming supplier invoices only. Checks on other documents are described on our ',
      { link: 'document checking and data extraction service page', href: '/services/document-checking' },
      '.',
    ],
  ],
  sections: [
    {
      id: 'what-ai-checks-on-every-supplier-invoice',
      heading: 'What AI checks on every supplier invoice',
      blocks: [
        {
          type: 'p',
          content: [
            'Every invoice goes through the same checks, and next to each one you can see what was checked, what did not match and why.',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'Supplier and VAT number.' },
              ' The supplier\'s name, company code and VAT number are checked against your supplier list and public data. VAT numbers from other EU countries can be validated in the European Commission\'s ',
              { link: 'VIES', href: 'https://europa.eu/youreurope/business/finance-and-tax/vat/check-vat-number-vies/index_en.htm' },
              ', which gets its answers from national VAT databases. For Lithuanian companies, the State Tax Inspectorate (VMI) offers a ',
              { link: 'web service', href: 'https://www.vmi.lt/evmi/documents/20142/847717/Ukio+subjektu_mokesciu+moketoju+duomenu+teikimas+i.MAS-MMIS+v.5.0.pdf/e10be588-080c-a5c4-37bc-e4ce36336446?t=1691046462178' },
              ' (in Lithuanian) meant to reduce data entry errors in invoice files, used through your company\'s i.MAS access. A number that does not validate, or a new supplier, sends the invoice to a person.',
            ],
            [
              { strong: 'Required invoice details.' },
              ' On VAT invoices from Lithuanian VAT payers, the check covers the details that Article 80 of the ',
              { link: 'Lithuanian VAT Act', href: 'https://www.e-tar.lt/portal/lt/legalAct/TAR.ED68997709F5/asr' },
              ' (in Lithuanian) requires, for example: series and number, date of issue, the date of supply where it differs from the date of issue, the names, addresses and VAT numbers of supplier and buyer, the description and quantity of the goods or services, the unit price before VAT and any discounts not included in it, the taxable amount, the VAT rate and the VAT amount in euros. Simplified VAT invoices, which may be issued for example when the invoice total is low, need fewer details. Notes that change the bookkeeping, such as "Atvirkštinis apmokestinimas" (reverse charge), are flagged.',
            ],
            [
              { strong: 'Duplicates.' },
              ' An invoice that has already been booked is flagged as a possible duplicate, even if it arrives by email and again as a scan or a payment reminder. The check compares supplier, invoice series and number, date and amount, not file names.',
            ],
            [
              { strong: 'Totals.' },
              ' Line amounts must add up to the taxable amount, the VAT must match the stated rate and the total must equal the taxable amount plus VAT. Rounding differences stay within a limit you set.',
            ],
            [
              { strong: 'Purchase order.' },
              ' The invoice is matched to its purchase order or contract, and prices, quantities and payment terms are compared within your tolerance. If you record goods receipts, quantities are compared with those too. Checking an invoice against delivery notes, CMR and packing lists is part of our ',
              { link: 'document checking service', href: '/services/document-checking' },
              '.',
            ],
            [
              { strong: 'Credit and debit notes.' },
              ' Each note is linked to the invoice it corrects, so the right invoice is adjusted in the books. If a note does not reference one, a person decides.',
            ],
            [
              { strong: 'Bank details.' },
              ' If the bank account on the invoice differs from the one on the supplier record, the invoice is flagged for a person to verify the change before anyone pays it. ',
              { link: 'Europol warns', href: 'https://www.europol.europa.eu/sites/default/files/documents/6_invoice_fraud.pdf' },
              ' that fraudsters posing as suppliers ask companies to change the bank details for future invoices, and advises checking such requests through contact details from earlier correspondence, not those given in the request.',
            ],
            [
              { strong: 'Your rules.' },
              ' Your internal rules apply too, such as who approves larger invoices and which department or project an expense belongs to. The AI can suggest the expense account and the VAT classifier code used in i.SAF; your accountant approves or changes the suggestion.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Invoices that pass every check go to your accounting software as drafts. The rest go to an exception queue with the reason shown.',
          ],
        },
      ],
    },
    {
      id: 'ai-in-accounting-what-a-person-still-decides',
      heading: 'AI in accounting: what a person still decides',
      blocks: [
        {
          type: 'p',
          content: [
            'Here AI helps the finance team read and check invoices, but it approves nothing and makes no payments. This is called ',
            { link: 'human in the loop', href: '/ai-glossary#human-in-the-loop' },
            ', and a person decides in these cases:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'Payment.' },
              ' A named person approves every payment, as today.',
            ],
            [
              { strong: 'Flagged invoices.' },
              ' A mismatch with the order, a VAT number that does not validate, a possible duplicate or changed bank details.',
            ],
            [
              { strong: 'New suppliers and unusual invoices.' },
              ' A supplier invoicing you for the first time, a new invoice layout or figures corrected by hand.',
            ],
            [
              { strong: 'Accounting decisions.' },
              ' VAT deduction, the expense account and reverse charge cases stay with your accountant. The AI only suggests.',
            ],
            [
              { strong: 'Fields it cannot read.' },
              ' The solution is built so that the AI leaves a field it cannot read reliably empty rather than guessing, and the invoice goes to a person. ',
              { link: 'AI can also be wrong', href: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf' },
              ' when its answer looks reliable, so the extracted data is still checked by rules: totals, codes and the order match.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Every AI action and every correction or approval by a person is logged, so you can see who changed what and when.',
          ],
        },
      ],
    },
    {
      id: 'when-invoice-scanning-software-is-enough',
      heading: 'When invoice scanning software is enough',
      blocks: [
        {
          type: 'p',
          content: [
            'If you receive few invoices, they look alike and the scanning module of your accounting software does the job, you do not need a custom solution. One makes sense when:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              'invoices must be checked against your orders, contracts, goods receipts or supplier list, not only copied field by field;',
            ],
            [
              'invoices arrive in mixed forms: PDFs, scans, e-invoices, other languages or several in one file;',
            ],
            [
              'the data must reach more than one system, for example your ERP and your accounting software;',
            ],
            [
              'you need your internal rules, such as who approves larger invoices and which department or project an expense belongs to.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'It suits small, mid-sized and larger companies in any sector. We work remotely, in Lithuanian and English, so no visits are needed.',
          ],
        },
      ],
    },
    {
      id: 'pdfs-scans-and-structured-e-invoices',
      heading: 'PDFs, scans and structured e-invoices',
      blocks: [
        {
          type: 'p',
          content: [
            'How an invoice is handled depends on the form it arrives in.',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'PDFs with text.' },
              ' In PDFs generated by accounting software the text is already there, so the AI finds the fields and the table of lines.',
            ],
            [
              { strong: 'Scans and photos.' },
              ' The text is recognised first (',
              { link: 'OCR', href: '/ai-glossary#ocr' },
              '), then the fields are extracted. Poor scans and invoices corrected by hand go to the exception queue.',
            ],
            [
              { strong: 'Structured e-invoices (XML).' },
              ' For example, invoices that follow the European standard on electronic invoicing, ',
              { link: 'EN 16931', href: 'https://eur-lex.europa.eu/eli/dec_impl/2017/1870/oj' },
              '. The data already sits in fields, so nothing needs recognising, but the checks stay the same: supplier, duplicates, totals, order and bank details.',
            ],
            [
              { strong: 'Several documents in one file.' },
              ' The file is split into separate invoices, and attachments such as certificates of completed work are linked to their invoice.',
            ],
            [
              { strong: 'Other languages.' },
              ' Invoices from foreign suppliers are read in their own language and returned in one consistent format (the languages are agreed in the pilot).',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Under Article 79 of the Lithuanian VAT Act, a VAT invoice issued and received in electronic format counts as an electronic VAT invoice, so a PDF received by email is one. A structured e-invoice differs in that software can read its data without recognition. From 1 July 2030 the EU meaning narrows: under ',
            { link: 'Directive (EU) 2025/516', href: 'https://eur-lex.europa.eu/eli/dir/2025/516/oj' },
            ', an electronic invoice will be one issued, transmitted and received in a structured electronic format that allows automated processing. A plain PDF with no structured data will not meet that definition. A hybrid invoice, a PDF with structured data attached, will meet it if all the data to be reported is structured.',
          ],
        },
      ],
    },
    {
      id: 'how-checked-data-reaches-your-books-and-i-saf',
      heading: 'How checked data reaches your books and i.SAF',
      blocks: [
        {
          type: 'p',
          content: [
            'An invoice that passes the checks goes into your accounting software or ERP as a draft, with its fields, its lines and a link to the original file. Your accountant reviews and books it, as today. We connect through your accounting software\'s API or its data import. If the software has no drafts, your accountant reviews the entries before import.',
          ],
        },
        {
          type: 'p',
          content: [
            'In Lithuania, VAT payers file the data of their received and issued VAT invoice registers with VMI through i.SAF, part of the i.MAS tax administration system. In the register of received VAT invoices, each invoice carries its series and number, date of issue, the supplier\'s VAT number and name, the invoice type (a credit note, for example), the taxable amount, the VAT classifier code, the VAT rate and the VAT amount. That field list comes from VMI\'s published ',
            { link: 'i.SAF file structure', href: 'https://www.vmi.lt/evmi/documents/20142/847717/i.SAF+duomen%C5%B3+rinkmenos+XML+strukturos+apraso+aprasymas+%281.2.1%29.pdf/51c26115-4709-a1f8-f4c8-61539b900242?t=1623064544672' },
            ' (in Lithuanian). These are the same fields the AI extracts and checks, so a mistake can be caught when the invoice arrives. That matters because ',
            { link: 'VMI', href: 'https://www.vmi.lt/evmi/pvm-s%C4%85skait%C5%B3-fakt%C5%ABr%C5%B3-registr%C5%B3-duomen%C5%B3-teikimas-ir-tikslinimas' },
            ' (in Lithuanian) does not correct filed register data on its own initiative; it informs the taxpayer of errors or mismatches electronically.',
          ],
        },
        {
          type: 'p',
          content: [
            'VMI lists several ways to file i.SAF data, such as an XML file, a web service or entering the data by hand directly in i.SAF. Whichever way you use stays the same, and we do not file i.SAF data with VMI.',
          ],
        },
        {
          type: 'p',
          content: [
            'The original file stays unchanged. Under Article 78 of the Lithuanian VAT Act, received VAT invoices must be stored for 10 years from their date of issue, with their authenticity of origin, integrity of content and legibility preserved throughout, so the extracted data is stored next to the original, not instead of it.',
          ],
        },
      ],
    },
    {
      id: 'what-applies-now-e-invoicing-and-i-saf',
      heading: 'What applies now: e-invoicing and i.SAF',
      blocks: [
        {
          type: 'p',
          content: [
            'As of 18 December 2026:',
          ],
        },
        {
          type: 'ul',
          items: [
            [
              { strong: 'i.SAF.' },
              ' VAT payers registered in Lithuania, ',
              { link: 'except those using the small business scheme', href: 'https://www.vmi.lt/evmi/apskaita-pvm-s%C4%85skait%C5%B3-fakt%C5%ABr%C5%B3-registras-78-str.-' },
              ', must file the data of their received and issued VAT invoice registers with VMI through ',
              { link: 'i.SAF', href: 'https://www.vmi.lt/evmi/i.saf2' },
              ' (pages in Lithuanian). The duty has applied since 1 October 2016. Filing deadlines: data for a month or a quarter is due by the 20th of the following month, and data for a half year by the 20th of the first month of the next half year.',
            ],
            [
              { strong: 'E-invoices between businesses.' },
              ' Under the Lithuanian VAT Act, an electronic VAT invoice may be used only with the buyer\'s prior consent. The ',
              { link: 'consolidated version in force from 1 January 2027', href: 'https://www.e-tar.lt/portal/lt/legalAct/TAR.ED68997709F5/aehNuryNOF' },
              ' keeps the same rule. The VAT Act sets no domestic e-invoicing mandate between businesses, so suppliers may send paper invoices or, with your consent, PDFs and other electronic invoices.',
            ],
            [
              { strong: 'Public sector.' },
              ' Contracting authorities receive invoices that follow the European standard on electronic invoicing through ',
              { link: 'SABIS', href: 'https://finmin.lrv.lt/lt/paslaugos/SABIS/pareiga-tiekejams-naudoti-sabis-teikiant-saskaitas-perkanciosioms-organizacijoms/' },
              ' (in Lithuanian), so their suppliers must send all invoices through that system, whatever the amount.',
            ],
            [
              { strong: 'EU rules.' },
              ' Since 14 April 2025, Directive (EU) 2025/516 has allowed member states to require e-invoices for supplies within their territory and to provide that the recipient\'s acceptance is not needed. From 1 July 2030, invoices for cross-border supplies of goods and services between businesses in the EU must be electronic and follow the European standard on electronic invoicing, and digital reporting requirements will apply to these transactions. From the same date, an e-invoice that follows the European standard will not need the recipient\'s acceptance for these transactions.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'The Lithuanian VAT Act gives no date today for making e-invoices mandatory within the country. Until it does, suppliers can keep sending invoices in mixed formats, so a solution that checks PDFs, scans and structured e-invoices with the same rules fits now and as structured e-invoices spread.',
          ],
        },
      ],
    },
    {
      id: 'how-we-start',
      heading: 'How we start',
      blocks: [
        {
          type: 'ol',
          items: [
            [
              { strong: 'Non-disclosure agreement.' },
              ' We sign it before we receive any of your invoices. If the samples keep personal data, we also sign a data processing agreement.',
            ],
            [
              { strong: 'One sample set.' },
              ' You send invoices from a few suppliers in the forms you receive them (PDFs, scans, e-invoices) and, if you can, the matching purchase orders. Black out any personal data the check does not need.',
            ],
            [
              { strong: 'A written note.' },
              ' We describe what the AI would check, what would stay with a person and how the data would reach your accounting software.',
            ],
            [
              { strong: 'Pilot.' },
              ' If you go ahead, the system will first run alongside your usual work in shadow mode: the finance team will work as usual and we will compare the results. Before any paid work starts, you get a written proposal with the scope and the price.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'The full build, from prototype to support, is described on our ',
            { link: 'document checking service page', href: '/services/document-checking' },
            ', and how to measure a pilot is covered in our article on ',
            { link: 'AI business process automation', href: '/blog/ai-business-process-automation' },
            '.',
          ],
        },
      ],
    },
    {
      id: 'data-and-security',
      heading: 'Data and security',
      blocks: [
        {
          type: 'ul',
          items: [
            [
              'We sign a non-disclosure agreement before we receive your invoices or any other data.',
            ],
            [
              'Invoices often contain personal data, such as the names of suppliers who are individuals. Where we handle it for you, we act as your processor under a ',
              { link: 'data processing agreement', href: '/ai-glossary#data-processing-agreement' },
              ', as required by ',
              { link: 'GDPR Article 28', href: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' },
              '.',
            ],
            [
              'Incoming invoices are treated as untrusted input, because a file can carry ',
              { link: 'hidden instructions', href: 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/' },
              ' that change how the AI behaves (',
              { link: 'prompt injection', href: '/ai-glossary#prompt-injection' },
              '). So the AI step that reads them cannot make payments, send email or change supplier records.',
            ],
            [
              'We ask only for the access the task needs and, where the work allows, for read-only access or a sanitised export.',
            ],
            [
              'When your data must stay in-house, we can build on open models that run on your own infrastructure.',
            ],
            [
              'When the project ends, we delete or return your material, as you choose, except what the law requires us to keep.',
            ],
            [
              'More on where data is processed is in our article on ',
              { link: 'data security for AI', href: '/blog/data-security-for-ai' },
              '.',
            ],
          ],
        },
      ],
    },
    {
      id: 'related-pages',
      heading: 'Related pages',
      blocks: [
        {
          type: 'ul',
          items: [
            [
              { link: 'AI document checking and data extraction', href: '/services/document-checking' },
              ': the full service, how we work, data and security.',
            ],
            [
              { link: 'AI business process automation', href: '/services/process-automation' },
              ': when you want to automate the whole purchasing or accounting process, not only incoming invoices.',
            ],
            [
              { link: 'Which processes to automate first with AI', href: '/blog/ai-business-process-automation#example-automating-supplier-invoices-with-ai' },
              ': a step-by-step supplier invoice example and the figures for measuring a pilot.',
            ],
            [
              { link: 'Data security for AI', href: '/blog/data-security-for-ai' },
              ': the GDPR, access rights and where data is processed.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Invoice checking is one of our services. We also build AI agents and AI products, help companies with AI adoption and strategy, and offer software engineering. You can find them all on our ',
            { link: 'services page', href: '/services' },
            '.',
          ],
        },
      ],
    },
  ],
  faq: {
    heading: 'FAQ',
    items: [
      {
        question: 'Will AI replace our accountant?',
        answer: 'No. The AI reads invoices, fills in fields and flags mismatches. Your accountant still decides on bookings, VAT deduction and flagged invoices, and a named person approves payments. The solution is meant to cut retyping; responsibility for the books stays with your company.',
      },
      {
        question: 'Can the AI make mistakes?',
        answer: 'It can, so it approves nothing on its own. A named person approves flagged invoices and payments, and every action is logged, so you can see what the AI did and when. Before release we test the checks with evaluation sets, and in the pilot we compare the results with your finance team\'s usual work.',
      },
      {
        question: 'How is this different from invoice scanning software?',
        answer: 'Invoice scanning and recognition tools extract fields from invoices. If one already works in your accounting software and it is enough, use it. A custom solution makes sense when you want invoices checked against your own orders, contracts, supplier list and rules, PDFs, scans and e-invoices handled in one place, or several systems connected.',
      },
      {
        question: 'Does it work with e-invoices and scanned invoices?',
        answer: 'Yes. Structured e-invoices need no recognition, so they go straight to the checks. Scans are recognised first, and poor scans go to a person. The same checks apply to every format.',
      },
      {
        question: 'Do we need to change our accounting software?',
        answer: 'Not if your accounting software or ERP has an API or a data import: that is how we connect. Tell us on the first call which one you use, and we will check which of the two it offers. If it has neither, we will tell you.',
      },
      {
        question: 'Do you file i.SAF data with VMI?',
        answer: 'No. Your company keeps filing i.SAF data with VMI the same way it does today. Our part is to check the invoice data before it reaches your books.',
      },
      {
        question: 'How long does it take to build an invoice checking solution?',
        answer: 'A first working prototype on your own invoices usually takes a few weeks. How long the full build takes depends on how many systems it connects to, and we agree the stages and dates in the written proposal.',
      },
      {
        question: 'How much does an invoice checking solution cost?',
        answer: 'It depends on the scope: how many suppliers\' invoices and which formats it handles, how many systems it connects to and how many checks it needs. The first call and a written note on one sample set are free; the pilot is paid. Before any paid work starts, you get a written proposal with the scope and the price.',
      },
    ],
  },
  sources: {
    heading: 'Sources',
    items: [
      {
        title: 'Law on Value Added Tax of the Republic of Lithuania, consolidated version from 1 July 2026 to 31 December 2026 (Articles 78, 79 and 80), Register of Legal Acts, accessed 18 December 2026 (in Lithuanian)',
        url: 'https://www.e-tar.lt/portal/lt/legalAct/TAR.ED68997709F5/SyuwJSCZTS',
      },
      {
        title: 'Law on Value Added Tax of the Republic of Lithuania, consolidated version from 1 January 2027, Register of Legal Acts, accessed 18 December 2026 (in Lithuanian)',
        url: 'https://www.e-tar.lt/portal/lt/legalAct/TAR.ED68997709F5/aehNuryNOF',
      },
      {
        title: 'Filing and correcting VAT invoice register data, VMI, accessed 18 December 2026 (in Lithuanian)',
        url: 'https://www.vmi.lt/evmi/pvm-s%C4%85skait%C5%B3-fakt%C5%ABr%C5%B3-registr%C5%B3-duomen%C5%B3-teikimas-ir-tikslinimas',
      },
      {
        title: 'Accounting, VAT invoice register (Article 78), VMI, answers KM1236 (10 July 2025) and KM1240 (15 December 2025) (in Lithuanian)',
        url: 'https://www.vmi.lt/evmi/apskaita-pvm-s%C4%85skait%C5%B3-fakt%C5%ABr%C5%B3-registras-78-str.-',
      },
      {
        title: 'i.SAF, VMI, accessed 18 December 2026 (in Lithuanian)',
        url: 'https://www.vmi.lt/evmi/i.saf2',
      },
      {
        title: 'Description of the i.SAF data file XML structure, version 1.2.1, VMI, 12 October 2016 (in Lithuanian)',
        url: 'https://www.vmi.lt/evmi/documents/20142/847717/i.SAF+duomen%C5%B3+rinkmenos+XML+strukturos+apraso+aprasymas+%281.2.1%29.pdf/51c26115-4709-a1f8-f4c8-61539b900242?t=1623064544672',
      },
      {
        title: 'Web service specification for providing business entity and taxpayer data to external systems, v5.0, VMI, 18 July 2023 (in Lithuanian)',
        url: 'https://www.vmi.lt/evmi/documents/20142/847717/Ukio+subjektu_mokesciu+moketoju+duomenu+teikimas+i.MAS-MMIS+v.5.0.pdf/e10be588-080c-a5c4-37bc-e4ce36336446?t=1691046462178',
      },
      {
        title: 'Suppliers\' duty to send invoices to contracting authorities through SABIS, Ministry of Finance of the Republic of Lithuania, updated 14 April 2026 (in Lithuanian)',
        url: 'https://finmin.lrv.lt/lt/paslaugos/SABIS/pareiga-tiekejams-naudoti-sabis-teikiant-saskaitas-perkanciosioms-organizacijoms/',
      },
      {
        title: 'Council Directive (EU) 2025/516 amending Directive 2006/112/EC as regards VAT rules for the digital age, Official Journal of the European Union, 25 March 2025',
        url: 'https://eur-lex.europa.eu/eli/dir/2025/516/oj',
      },
      {
        title: 'Commission Implementing Decision (EU) 2017/1870 on the publication of the reference of the European standard on electronic invoicing, Official Journal of the European Union, 17 October 2017',
        url: 'https://eur-lex.europa.eu/eli/dec_impl/2017/1870/oj',
      },
      {
        title: 'Check a VAT number (VIES), Your Europe, European Union, accessed 18 December 2026',
        url: 'https://europa.eu/youreurope/business/finance-and-tax/vat/check-vat-number-vies/index_en.htm',
      },
      {
        title: 'Invoice fraud (#CyberScams), Europol',
        url: 'https://www.europol.europa.eu/sites/default/files/documents/6_invoice_fraud.pdf',
      },
      {
        title: 'Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (NIST AI 600-1), National Institute of Standards and Technology, July 2024',
        url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf',
      },
      {
        title: 'LLM01:2025 Prompt Injection, OWASP GenAI Security Project, accessed 18 December 2026',
        url: 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/',
      },
      {
        title: 'Regulation (EU) 2016/679 (GDPR), Official Journal of the European Union, 4 May 2016',
        url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
      },
    ],
  },
  cta: {
    id: 'start-with-one-set-of-invoices',
    heading: 'Start with one set of invoices',
    blocks: [
      {
        type: 'p',
        content: [
          'Tell us through the ',
          { link: 'contact page', href: '/contact' },
          ' which invoices you receive and where they are retyped or checked by hand today. We sign a non-disclosure agreement, then you send one sample set and we describe in writing what AI would check and what a person would approve. The first call and a written note on one sample set are free; the pilot is paid.',
        ],
      },
    ],
  },
};

export default content;
