import type { AiPostSlug } from '@/lib/seo/blog-ai-posts';
import type { PostLang } from './types';

/**
 * A 40 to 70 word description of each AI post, per language, used only in /llms-full.txt (the pages do not show it).
 * It says what the post covers; the claims AI assistants may quote come from the post itself ("In short" and the key
 * points). Written with the key points on 11 Dec 2026, the two with Eurostat figures updated on 17 Dec 2026; keep it
 * in step when a post's scope changes.
 */
export const AI_POST_SUMMARIES: Readonly<Record<AiPostSlug, Readonly<Record<PostLang, string>>>> = {
  'ai-use-policy': {
    en:
      'Ten rules for using AI in a company, as a template to copy or download and adapt, each with an example and a reason. It explains what employers in Lithuania must do before the policy takes effect (inform and consult the works council, publish it), what changes on 1 January 2027 for automated monitoring of employees, and how to keep a list of approved AI tools. Not legal advice.',
    lt:
      'Paruoštas dešimties DI naudojimo taisyklių tekstas su pavyzdžiais, kurį įmonė gali nusikopijuoti ar atsisiųsti ir pritaikyti; kiekviena taisyklė paaiškinta. Straipsnyje aprašoma, ką Lietuvos darbdavys turi padaryti prieš tvarkai įsigaliojant (informuoti darbo tarybą, su ja konsultuotis, tvarką paskelbti), kas nuo 2027 m. sausio 1 d. keičiasi automatizuotai stebint darbuotojus ir kaip tvarkyti leidžiamų DI įrankių sąrašą. Tai pavyzdinis tekstas, o ne teisinė konsultacija.',
  },
  'ai-adoption-lithuania': {
    en:
      'An overview of official statistics on AI use by Lithuanian companies in 2026, from Eurostat and Statistics Lithuania tables downloaded on 17 December 2026. It finds Lithuania level with Estonia, with a lead over the EU at the edge of the margin of error, shows what sets it apart, covers company size, technology, purpose, sector, ways of getting AI and obstacles, and ends with advice on where to start.',
    lt:
      'Oficialiosios statistikos apžvalga apie DI naudojimą Lietuvos įmonėse 2026 m., parengta pagal Eurostato ir Valstybės duomenų agentūros lenteles, atsisiųstas 2026 m. gruodžio 17 d. Lietuvos rodiklis praktiškai toks pat kaip Estijos, o pranašumas prieš ES yra ties paklaidos riba. Straipsnyje parodoma, kuo Lietuva išsiskiria, aptariamas įmonių dydis, technologijos, paskirtis, sektoriai, DI įsigijimo būdai ir kliūtys, o pabaigoje patariama, nuo ko pradėti.',
  },
  'ai-context-engineering': {
    en:
      'This guide explains context engineering: deciding what an AI model sees when it does a business task, from instructions and examples to company documents, live data, tools and memory. It compares it with prompt engineering, shows why focused context beats more context, covers four techniques for long agent tasks, when retrieval (RAG) is worth it and how to connect company systems safely with MCP, and ends with a checklist.',
    lt:
      'Vadovas apie konteksto inžineriją: kaip nuspręsti, ką DI modelis matys atlikdamas verslo užduotį, nuo instrukcijų ir pavyzdžių iki įmonės dokumentų, naujausių duomenų, įrankių ir atminties. Konteksto inžinerija palyginama su užklausų kūrimu, paaiškinama, kodėl tikslingas kontekstas veikia geriau nei gausus, aptariami keturi būdai ilgoms agentų užduotims, kada verta naudoti paiešką (RAG) ir kaip saugiai prijungti sistemas per MCP, o pabaigoje pateikiamas kontrolinis sąrašas.',
  },
  'working-with-ai': {
    en:
      'A practical guide to working with AI in business and software teams, from chat assistants to agents: give one clear task with good context, review output by risk, keep human approval for steps that are hard to undo, and measure results. It reviews the research on AI productivity, which shows real but uneven gains, lists common pitfalls and gives seven steps to start, including the EU AI literacy duty.',
    lt:
      'Praktinis vadovas, kaip dirbti su DI verslo ir IT komandose, nuo pokalbių asistentų iki DI agentų: duoti aiškią užduotį su tinkamu kontekstu, DI darbą tikrinti pagal riziką, sunkiai atšaukiamus žingsnius palikti žmogaus patvirtinimui ir matuoti rezultatus. Apžvelgiami tyrimai apie DI ir produktyvumą, kurie rodo realią, bet nevienodą naudą, aptariamos dažniausios klaidos ir pateikiami septyni žingsniai pradžiai, įskaitant DI akto pareigą rūpintis raštingumu DI srityje.',
  },
  'ai-security-risks': {
    en:
      'Based on the 2026 OWASP Top 10 for LLM applications, this article explains five main AI security risks for companies: prompt injection, sensitive data leaks, excessive agency, supply chain weaknesses and unchecked output. Good LLM security comes from design: limit what the AI can see and do, check what goes in and out, and keep a person in charge of actions that matter. It ends with an eleven-point checklist.',
    lt:
      'Remiantis 2026 m. OWASP Top 10 sąrašu LLM programoms, straipsnyje paaiškinamos penkios įmonėms svarbiausios DI saugumo rizikos: įvesties manipuliacija, jautrių duomenų nutekėjimas, perteklinės veikimo galios, tiekimo grandinės spragos ir nepatikrinta modelio išvestis. Saugumas užtikrinamas jau projektuojant sistemą: ribokite, ką DI gali matyti ir daryti, tikrinkite, kas į jį patenka ir kas iš jo išeina, o svarbius veiksmus palikite žmogaus sprendimui. Pabaigoje pateikiamas vienuolikos punktų kontrolinis sąrašas.',
  },
  'data-security-for-ai': {
    en:
      'A checklist for keeping company data safe and compliant when using AI in the EU, as of December 2026. It explains what the GDPR requires (lawful basis, data minimisation and, for likely high-risk uses, a DPIA), how major AI vendors handle training, retention and data location, the EU AI Act dates, what Lithuania has added, and twelve practical steps.',
    lt:
      'Kontrolinis sąrašas, kaip naudojant DI apsaugoti įmonės duomenis ir laikytis ES reikalavimų (2026 m. gruodžio padėtis). Straipsnyje paaiškinama, ko reikalauja BDAR (teisinio pagrindo, duomenų kiekio mažinimo ir, kai tvarkymas gali kelti didelį pavojų, poveikio duomenų apsaugai vertinimo), kokius modelių mokymo, saugojimo ir tvarkymo vietos nustatymus siūlo didieji DI tiekėjai, kokie DI akto terminai ir ką papildomai nustatė Lietuva. Pabaigoje pateikiama dvylika praktinių žingsnių.',
  },
  'datadog-ai-security-monitoring': {
    en:
      'A practical guide to monitoring and securing LLM apps and AI agents in production with Datadog: Agent Observability tracing, evaluations and Sensitive Data Scanner, AI Guard runtime checks and Cloud SIEM rules for Amazon Bedrock abuse. It lists the alerts that matter, a seven-step setup with EU data checks, and alternatives built on OpenTelemetry, such as Langfuse and Arize Phoenix.',
    lt:
      'Praktinis vadovas, kaip naudojant Datadog stebėti ir apsaugoti veikiančias LLM programas ir DI agentus: Agent Observability sekimas, vertinimai ir Sensitive Data Scanner, AI Guard patikros vykdymo metu ir Cloud SIEM taisyklės, aptinkančios piktnaudžiavimą Amazon Bedrock paslauga. Jame aptariami svarbiausi įspėjimai, septynių žingsnių diegimas su ES duomenų apsaugos patikra ir OpenTelemetry pagrindu sukurtos alternatyvos, pavyzdžiui, Langfuse ir Arize Phoenix.',
  },
  'ai-business-process-automation': {
    en:
      "This guide explains which business processes to automate with AI first: frequent, text-heavy work such as document data extraction, email triage, data entry, customer service drafts and reports. It shows how to pick and measure a first pilot, where people must stay in control, a worked supplier invoice example, and Eurostat's 2026 figures for the EU and Lithuania.",
    lt:
      'Straipsnyje paaiškinama, kuriuos verslo procesus pirmiausia automatizuoti su DI: dažną darbą su tekstu, pavyzdžiui, duomenų išgavimą iš dokumentų, el. laiškų rūšiavimą, duomenų perkėlimą tarp sistemų, atsakymų klientams juodraščius ir ataskaitas. Aptariama, kaip pasirinkti ir įvertinti pirmąjį bandomąjį projektą ir kur kontrolę turi išlaikyti žmonės. Taip pat rasite tiekėjų sąskaitų faktūrų automatizavimo pavyzdį ir 2026 m. Eurostato duomenis apie ES ir Lietuvą.',
  },
  'ai-agents-for-business': {
    en:
      'This article explains what an AI agent is and how it differs from a chatbot and a fixed automation, what agents can do in CRM, ERP, email and documents, and when an agent is the right choice. It covers human approval tiers, benchmark evidence on where agents still fail, the EU rules that apply as of December 2026, and eight steps to start with one well-scoped agent.',
    lt:
      'Straipsnyje paaiškinama, kas yra DI agentas ir kuo jis skiriasi nuo pokalbių roboto ir įprasto automatizavimo, ką agentai gali atlikti CRM ir ERP sistemose, el. pašte ir dokumentuose bei kada verta rinktis agentą. Aptariami patvirtinimo lygiai, lyginamųjų testų duomenys apie tai, kur agentai vis dar klysta, 2026 m. gruodį taikomos ES taisyklės ir aštuoni žingsniai, kaip pradėti nuo vieno aiškiai apibrėžto agento.',
  },
  'ai-in-software-development': {
    en:
      'This guide explains AI-assisted coding, from coding assistants and agents to vibe coding, and how teams use AI across the software development lifecycle. It reviews 2025 and 2026 research on productivity and on the security of AI-generated code, maps which tasks suit AI, and sets out six practices: good context, small tasks, tests that define done, careful review, security scanning and a named owner.',
    lt:
      'Vadovas apie programavimą su DI, nuo programavimo asistentų ir agentų iki vadinamojo „vibe coding“, ir apie tai, kaip komandos naudoja DI visame programinės įrangos kūrimo cikle. Apžvelgiami 2025 ir 2026 m. tyrimai apie produktyvumą ir DI sugeneruoto kodo saugumą, nurodoma, kokios užduotys tinka DI, ir aprašomos šešios praktikos: kontekstas, mažos užduotys, testai, atidi peržiūra, saugumo skenavimas ir atsakingas asmuo.',
  },
};
