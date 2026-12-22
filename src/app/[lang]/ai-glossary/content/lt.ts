import type { GlossaryContent } from '../types';

/**
 * Lithuanian text of /ai-glossary?lang=lt, written on 11 Dec 2026 (marketing/seo-2026-12/innov/glossary). Terms follow
 * the site's own Lithuanian usage, the Lithuanian texts of the AI Act and the GDPR, and IATE (the EU terminology
 * database); where the Lithuanian term is not settled, `english` shows the English one in brackets. Definitions are 30
 * to 70 words, the intro 60 to 100 (glossary.test.tsx).
 */
const content: GlossaryContent = {
  lang: 'lt',
  eyebrow: 'Žodynas',
  h1: 'Dirbtinio intelekto (DI) terminų žodynas verslui',
  intro: [
    'Šiame žodyne paprastais žodžiais paaiškiname dirbtinio intelekto (DI) terminus, su kuriais susiduria įmonių vadovai, kai perka ar naudoja DI sprendimus. Prie kiekvieno termino rasite trumpą apibrėžtį, klausimą, kurį verta užduoti tiekėjui ar savo komandai, ir nuorodas į paslaugą ar straipsnį, kuriame temą aptariame išsamiau.',
    'Teisės aktų terminai atitinka oficialius tekstus 2026 m. gruodžio padėtimi. Kur naudinga, skliausteliuose nurodome ir angliškąjį terminą. Terminai suskirstyti pagal temas, o abėcėlinis sąrašas padės greitai rasti reikiamą terminą.',
  ],
  labels: {
    by: 'Autorius:',
    updated: 'Atnaujinta',
    contents: 'Skyriai',
    allTerms: 'Visi terminai nuo A iki Ž',
    ask: 'Ko paklausti:',
    more: 'Plačiau:',
    service: 'paslauga',
    article: 'straipsnis',
    newTab: '(atsidaro naujame skirtuke)',
  },
  sections: {
    'ai-basics': {
      heading: 'Pagrindinės sąvokos',
      intro: 'Žodžiai, kuriuos rasite beveik kiekviename DI pasiūlyme.',
    },
    'prompts-context-and-knowledge': {
      heading: 'Užklausos, kontekstas ir įmonės žinios',
      intro: 'Kaip modelis gauna nurodymus ir įmonės informaciją, kurių reikia užduočiai atlikti.',
    },
    'agents-and-safeguards': {
      heading: 'DI agentai ir apsaugos priemonės',
      intro: 'Kaip DI atlieka veiksmus jūsų sistemose ir kokios priemonės padeda juos kontroliuoti.',
    },
    'automation-and-documents': {
      heading: 'Automatizavimas ir dokumentai',
      intro: 'Terminai apie biuro darbo automatizavimą ir dokumentų skaitymą naudojant DI.',
    },
    'from-idea-to-production': {
      heading: 'Nuo idėjos iki kasdienio naudojimo',
      intro: 'DI projekto etapai ir kaip patikrinti, ar sprendimas veikia, prieš paleidimą ir po jo.',
    },
    'data-protection-and-eu-rules': {
      heading: 'Duomenų apsauga ir ES taisyklės',
      intro:
        'Paprastos dažniausiai sutinkamų ES taisyklių santraukos, patikrintos pagal oficialius tekstus 2026 m. gruodžio padėtimi. Teisinį vertinimą atlieka jūsų teisininkas ar duomenų apsaugos pareigūnas.',
    },
  },
  terms: {
    'artificial-intelligence': {
      term: 'Dirbtinis intelektas (DI)',
      alternateNames: ['DI', 'DI sistema'],
      definition:
        'Programinė įranga, atliekanti užduotis, kurias paprastai siejame su žmogaus intelektu, pavyzdžiui, kalbos supratimą, vaizdų atpažinimą ar prognozavimą. Dauguma šiandieninių DI sprendimų dėsningumus išmoksta iš duomenų, o ne vien vykdo žmonių parašytas taisykles. ES dirbtinio intelekto akte tokia programinė įranga vadinama DI sistema: tai mašina grindžiama sistema, kuri iš gautų duomenų daro išvadą, kaip generuoti rezultatus, pavyzdžiui, prognozes, turinį, rekomendacijas ar sprendimus.',
      ask: 'Kuri šio sprendimo dalis yra DI, o kurios veikia pagal įprastas programines taisykles?',
    },
    'generative-ai': {
      term: 'Generatyvinis DI',
      definition:
        'DI, kuris pagal užklausą kuria naują turinį, pavyzdžiui, tekstą, vaizdus, garsą, vaizdo įrašus ar programinį kodą, remdamasis dėsningumais, išmoktais iš didelio kiekio mokymo duomenų. Tipiški pavyzdžiai yra pokalbių asistentai, tekstų rašymo įrankiai ir vaizdų generatoriai. Rezultatas gali skambėti įtikinamai, bet būti klaidingas, todėl verslo užduotims reikia patikros, atitinkančios kiekvienos užduoties riziką.',
      ask: 'Kas patikrina DI sugeneruotą turinį, kol jis dar nepasiekė klientų, ir kaip ši patikra užfiksuojama?',
    },
    'large-language-model': {
      term: 'Didysis kalbos modelis (LLM)',
      alternateNames: ['LLM'],
      definition:
        'DI modelis, išmokytas naudojant labai didelį teksto kiekį: pirmiausia jis mokomas nuspėti kitą teksto dalį, o paskui vykdyti nurodymus. Jis gali atsakyti į klausimus, apibendrinti, versti, klasifikuoti ir rengti juodraščius. Didieji kalbos modeliai veikia daugumoje pokalbių asistentų ir DI agentų. Pats modelis atsako remdamasis tuo, ką išmoko mokymo metu, todėl naujiems ar įmonės faktams jį reikia prijungti prie jūsų dokumentų ar sistemų.',
      ask: 'Kokį modelį ir kurią jo versiją naudoja sprendimas, kur jis veikia ir kaip bus tvarkomi modelio atnaujinimai?',
    },
    token: {
      term: 'Žetonas',
      english: 'token',
      alternateNames: ['tokenas'],
      definition:
        'Teksto vienetas, kurį kalbos modelis skaito ir rašo: dažnai žodis arba jo dalis. Dar vartojamas terminas „tokenas“. Tiekėjai naudojimą skaičiuoja ir konteksto ribas nustato žetonais, todėl nuo jų skaičiaus priklauso ir kaina, ir tai, kiek informacijos telpa į vieną užklausą. OpenAI nurodo, kad anglų kalboje žetonas atitinka maždaug keturis simbolius; kitose kalbose ir su kitais modeliais šis santykis skiriasi.',
      ask: 'Kiek žetonų sunaudos įprasta užduotis ir kaip bus stebimas naudojimas?',
    },
    hallucination: {
      term: 'Haliucinacija',
      alternateNames: ['konfabuliacija'],
      definition:
        'Užtikrintai pateiktas, bet klaidingas ar išgalvotas DI modelio atsakymas, pavyzdžiui, prasimanytas skaičius, šaltinis ar sutarties punktas. JAV standartų institutas NIST šį reiškinį vadina konfabuliacija. OpenAI tyrėjų teigimu, jis iš dalies kyla dėl to, kad mokymas ir vertinimas skatina spėti, o ne pripažinti neapibrėžtumą. Riziką mažina geras kontekstas, atsakymai su nuorodomis į šaltinius, testai su tikrais atvejais ir žmogaus patikra, tačiau nė viena priemonė jos visiškai nepašalina.',
      ask: 'Kaip sistema parodo, iš kur paimtas kiekvienas atsakymas, ir kas nutinka, kai ji atsakymo nežino?',
    },
    'open-weight-model': {
      term: 'Atvirųjų svorių modelis',
      english: 'open-weight model',
      definition:
        'Modelis, kurio išmokyti parametrai, vadinamieji svoriai, paskelbti viešai, todėl jį galima paleisti savo serveriuose arba pasirinkto debesijos paslaugų teikėjo infrastruktūroje. Tai gali padėti, kai duomenys turi likti įmonės viduje. Kaip modelį galima naudoti, lemia jo licencija, o atviri svoriai nebūtinai reiškia, kad atviri ir mokymo duomenys ar kodas. Jei modelį paleidžiate patys, už atnaujinimus, saugumą ir pajėgumus atsakote jūs.',
      ask: 'Kokia licencija taikoma modeliui ir kas jį paleis, atnaujins ir apsaugos?',
    },
    prompt: {
      term: 'Užklausa',
      english: 'prompt',
      definition:
        'Nurodymai ir duomenys, kuriuos pateikiate DI modeliui vienai užduočiai atlikti: pats prašymas ir kartu siunčiamas vaidmuo, taisyklės, pavyzdžiai ar dokumentai. Pastovūs sprendimo kūrėjo nustatyti nurodymai dažnai vadinami sistemine užklausa arba sisteminėmis instrukcijomis (angl. system prompt). Aiškioje užklausoje nurodoma, koks tikslas, kaip atrodo geras rezultatas ir ką daryti, kai trūksta informacijos.',
      ask: 'Ar galime matyti sistemos naudojamas instrukcijas, sekti jų versijas ir valdyti, kas gali jas keisti?',
    },
    context: {
      term: 'Kontekstas',
      definition:
        'Viskas, ką modelis mato atlikdamas užduotį: instrukcijos, pavyzdžiai, rasti dokumentai, pokalbio istorija, įrankių rezultatai ir duomenys iš jūsų sistemų. Modelis remiasi tik tuo, ką išmoko mokymo metu, ir šiuo kontekstu, todėl kai konteksto trūksta, jis spėja. Konteksto inžinerija (angl. context engineering) yra darbas, kurio metu parenkama ši informacija: tiek, kiek reikia užduočiai gerai atlikti, ir nieko nereikalingo.',
      ask: 'Kokią informaciją modelis matys kiekvienoje užduotyje ir kas ją nuolat atnaujins?',
    },
    'context-window': {
      term: 'Konteksto langas',
      english: 'context window',
      definition:
        'Didžiausias teksto kiekis, matuojamas žetonais, kurį modelis gali apdoroti per vieną užklausą, įskaitant instrukcijas, dokumentus, pokalbį ir paties modelio atsakymą. Kai kurie dabartiniai modeliai priima milijoną žetonų ar daugiau, tačiau tyrimai ir tiekėjų dokumentacija rodo, kad ilgėjant įvesčiai tikslumas paprastai mažėja. Todėl didesnis langas nepakeičia kruopščios turinio atrankos.',
      ask: 'Kokios apimties dokumentai būna įprastoje užduotyje ir kaip parenkate, kas pateks į kiekvieną užklausą?',
    },
    rag: {
      term: 'Paieška papildytas generavimas',
      english: 'retrieval-augmented generation, RAG',
      definition:
        'Metodas, kai sistema pirmiausia jūsų dokumentuose ar duomenyse suranda su klausimu susijusias ištraukas ir tik jas pateikia modeliui, kad šis atsakytų remdamasis jomis. Taip atsakymai remiasi naujausiais įmonės šaltiniais, o modelio iš naujo mokyti nereikia. Kokybė priklauso nuo paieškos, todėl paiešką testuokite atskirai, o prieigos teises tikrinkite paieškos lygmeniu.',
      ask: 'Kaip tikrinate, ar randamos tinkamos ištraukos ir ar naudotojai mato tik tuos dokumentus, kuriuos jiems leidžiama matyti?',
    },
    'embeddings-and-vector-search': {
      term: 'Įterpiniai ir vektorinė paieška',
      english: 'embeddings, vector search',
      alternateNames: ['įterpinys'],
      definition:
        'Įterpinys, dar vadinamas vektoriniu atvaizdavimu, teksto ar vaizdo dalį paverčia skaičių seka (vektoriumi), atspindinčia jos prasmę, todėl panašaus turinio vektoriai būna panašūs. Vektorinė paieška lygina šiuos vektorius ir randa tos pačios prasmės ištraukas, net kai jose vartojami kiti žodžiai. Tai dažnas RAG paieškos sluoksnis, o saugomiems vektoriams reikia tokios pat prieigos kontrolės kaip ir šaltinio dokumentams.',
      ask: 'Kur saugomi vektoriai ir ar jie ištrinami, kai ištrinamas šaltinio dokumentas?',
    },
    'fine-tuning': {
      term: 'Papildomas modelio mokymas',
      english: 'fine-tuning',
      alternateNames: ['modelio adaptavimas'],
      definition:
        'Jau išmokyto modelio papildomas mokymas jūsų pačių pavyzdžiais, kad jis patikimiau laikytųsi norimo formato ar stiliaus arba geriau atliktų siaurą užduotį, pavyzdžiui, klasifikavimą. Dar vartojamas terminas „modelio adaptavimas“. Pirmiausia parenkite vertinimus, kad matytumėte, ar mokymas padeda. Kintantiems faktams paprastai geriau tinka paieška (RAG), nes toks modelis naujų žinių neįgyja, kol nėra mokomas iš naujo. Pavyzdžiuose esantiems asmens duomenims taikomas BDAR.',
      ask: 'Ką papildomas mokymas čia pagerintų, ko negali pagerinti geresnės užklausos ar paieška, ir kaip tai išmatuosite?',
    },
    'ai-agent': {
      term: 'DI agentas',
      definition:
        'Programinė įranga, kuri, pasitelkdama kalbos modelį, siekia tikslo: pati nusprendžia, ką daryti toliau, naudojasi įrankiais, pavyzdžiui, jūsų CRM, ERP, el. pašto ar dokumentų sistemomis, ir tikrina rezultatą, kol užduotis bus atlikta arba prireiks žmogaus. Pokalbių robotas atsako, įprastas automatizavimas kartoja nustatytus žingsnius, o agentas žingsnius renkasi pats. Agentiniu DI vadinama platesnė tokių sistemų sritis.',
      ask: 'Kokius veiksmus agentas gali atlikti be patvirtinimo ir kaip registruojamas kiekvienas jo veiksmas?',
    },
    'tool-use': {
      term: 'Įrankių naudojimas',
      english: 'tool use, function calling',
      definition:
        'Būdas, kuriuo modelis veikia už pokalbio ribų (dar vadinamas funkcijų iškvietimu). Programa aprašo galimus įrankius, pavyzdžiui, užsakymo paiešką ar kreipinio registravimą, modelis paprašo panaudoti vieną iš jų su konkrečiais duomenimis, o programa įrankį paleidžia ir grąžina rezultatą. Pats modelis nieko nevykdo, todėl teises, įvesties patikras ir patvirtinimus reikia įgyvendinti programoje, o ne užklausoje.',
      ask: 'Kokius įrankius modelis gali iškviesti, kieno teisėmis ir kuriems iškvietimams reikia žmogaus patvirtinimo?',
    },
    mcp: {
      term: 'Model Context Protocol (MCP)',
      alternateNames: ['MCP'],
      definition:
        'Atviras standartas, skirtas DI programoms sujungti su sistemomis, kuriose laikomi jūsų duomenys ir įrankiai, pavyzdžiui, su CRM sistema, kreipinių valdymo įrankiu ar kodo saugykla. Anthropic jį paskelbė 2024 m. lapkritį, o 2025 m. gruodį perdavė Linux Foundation naujai įsteigtam fondui Agentic AI Foundation. MCP serveris siūlo įrankius, tačiau saugumą vis tiek lemia jūsų nustatytos teisės ir patvirtinimai.',
      ask: 'Kokius MCP serverius naudos sistema, kas juos prižiūri ir ar pradžioje jie veiks tik skaitymo režimu?',
    },
    'human-in-the-loop': {
      term: 'Žmogaus dalyvavimas procese',
      english: 'human in the loop',
      definition:
        'Sprendimo sandara, kai žmogus peržiūri arba patvirtina tam tikrus DI rezultatus ar veiksmus, pavyzdžiui, mokėjimus, pinigų grąžinimą, žinutes klientams ar sprendimus dėl žmonių, dar prieš juos įvykdant. Gerai sukurtoje sistemoje vardu nurodytam žmogui perduodami tik neaiškūs ar didelio poveikio atvejai, rodomi įrodymai ir užfiksuojamas kiekvienas sprendimas, kad tvirtinimas netaptų formalumu. Be to, pagal DI aktą didelės rizikos sistemoms bus privaloma žmogaus atliekama priežiūra.',
      ask: 'Kuriems žingsniams reikia patvirtinimo, kas jį duoda ir ką tas žmogus mato prieš priimdamas sprendimą?',
    },
    guardrails: {
      term: 'Apsaugos priemonės',
      english: 'guardrails',
      definition:
        'Kontrolės priemonės, neleidžiančios DI sistemai peržengti nustatytų ribų: tikrinama, kas į ją patenka (pavyzdžiui, blokuojami asmens duomenys ar įtartini nurodymai), kas iš jos išeina (formatas, tonas ar draudžiamos temos), ir ribojami veiksmai (pavyzdžiui, sumų limitai ar tik skaitymo prieiga). Šios priemonės riziką mažina, bet jos nepašalina, todėl geriausiai veikia keliais sluoksniais kartu su stebėsena ir žmogaus patvirtinimu.',
      ask: 'Kokias įvestis, rezultatus ir veiksmus blokuoja jūsų apsaugos priemonės ir kaip tikrinate, ar jos veikia?',
    },
    'prompt-injection': {
      term: 'Įvesties manipuliacija',
      english: 'prompt injection',
      definition:
        'Ataka, kai specialiai parašyti nurodymai, kuriuos įveda naudotojas arba kurie paslėpti DI skaitomame turinyje, pavyzdžiui, el. laiške, tinklalapyje ar faile, priverčia DI nepaisyti taisyklių, atskleisti duomenis ar netinkamai naudoti įrankius. OWASP 2026 m. sąraše tai pirmoji LLM programų rizika, o OpenAI teigia, kad šios problemos greičiausiai niekada nepavyks visiškai išspręsti. Ribokite, ką DI gali pasiekti ir daryti, o rizikingiems veiksmams reikalaukite patvirtinimo.',
      ask: 'Ką galėtų pasiekti užpuolikas, jei sistemos skaitomame dokumente ar el. laiške būtų paslėptų nurodymų?',
    },
    'business-process-automation': {
      term: 'Verslo procesų automatizavimas',
      definition:
        'Programinės įrangos naudojimas pasikartojančiam verslo darbui, pavyzdžiui, užsakymų, sąskaitų, kreipinių ar ataskaitų tvarkymui, atlikti su mažiau rankinių veiksmų. Taikant DI, modeliai atlieka žingsnius, kuriuose reikia skaityti ar rašyti, pavyzdžiui, suprasti el. laišką ar parengti atsakymo juodraštį, o įprasta programinė įranga taiko fiksuotas taisykles, atnaujina sistemas ir prašo patvirtinimo. Pradėkite nuo dažno, gerai suprantamo ir lengvai išmatuojamo proceso.',
      ask: 'Kiek laiko šis procesas užima šiandien ir kaip išmatuosime pokytį po automatizavimo?',
    },
    rpa: {
      term: 'Robotizuotas procesų automatizavimas',
      english: 'robotic process automation, RPA',
      definition:
        'Programiniai robotai, kurie kartoja taisyklėmis pagrįstus veiksmus, kuriuos žmogus atliktų ekrane, pavyzdžiui, perkelia duomenis tarp sistemų, pildo formas ar atsisiunčia ataskaitas. RPA gerai veikia, kai įvestys ir ekranai nesikeičia, tačiau dažnai sutrinka pasikeitus išdėstymui ar dokumento formatui. DI gali padėti apdoroti įvairias įvestis, pavyzdžiui, laisvos formos el. laiškus, su kuriais taisyklėmis pagrįsti robotai sunkiai susitvarko.',
      ask: 'Kurie šio proceso žingsniai iš tiesų yra fiksuotos taisyklės, o kurie keičiasi kiekvienu atveju?',
    },
    'workflow-orchestration': {
      term: 'Darbo eigų orkestravimas',
      english: 'workflow orchestration',
      definition:
        'Automatizuoto proceso žingsnių koordinavimas tarp modelių, įrankių ir sistemų: kas vykdoma kokia tvarka, kas vyksta lygiagrečiai, kaip kartojami nepavykę žingsniai ir kur sprendimą patvirtina žmogus. Darbo eigoje žingsniai iš anksto nustatyti kode, o agente juos renkasi modelis. Daugumoje pirmųjų projektų darbo eigą lengviau testuoti ir registruoti, o modelio sprendimai joje naudojami tik ten, kur jie būtini.',
      ask: 'Kas nutinka, jei vienas žingsnis nepavyksta pusiaukelėje, ir ar procesą galima tęsti nekartojant jau atlikto darbo?',
    },
    ocr: {
      term: 'Optinis simbolių atpažinimas',
      english: 'optical character recognition, OCR',
      definition:
        'Technologija, kuri teksto vaizdus, pavyzdžiui, nuskaitytus puslapius, nuotraukas ar PDF failus be teksto sluoksnio, paverčia kompiuteriu apdorojamu tekstu. Klasikinis OCR atpažįsta simbolius, bet nesupranta prasmės; šiuolaikiniai DI modeliai geba perskaityti ir išdėstymą, lenteles bei ranka rašytą tekstą, tačiau skirtingu tikslumu. Nuskaitymo kokybė vis tiek svarbi, todėl rezultatus tikrinkite su savo dokumentais, įskaitant prastai nuskaitytus puslapius ir lietuviškas raides ą, č ar ž.',
      ask: 'Kokiu tikslumu atpažįstami prasčiausiai nuskaityti mūsų dokumentai ir kas nutinka puslapiams, kurių sistema neperskaito?',
    },
    'document-data-extraction': {
      term: 'Duomenų išgavimas iš dokumentų',
      definition:
        'Konkrečių laukų, pavyzdžiui, tiekėjo, sąskaitos numerio, datų, kiekių ir sumų, išgavimas iš dokumentų ir perkėlimas į skaičiuoklę ar verslo sistemą. DI modeliai perskaito įvairius išdėstymus, su kuriais fiksuoti šablonai nesusitvarko, o struktūruotas rezultato formatas padeda išlaikyti vienodą duomenų formą. Patikros taisyklės, pavyzdžiui, ar sutampa sumos, lemia, kurie dokumentai keliauja toliau automatiškai, o kuriuos peržiūri žmogus.',
      ask: 'Kurie laukai mums svarbūs ir kokį kiekvieno lauko tikslumą išmatuojate su mūsų pačių dokumentais?',
    },
    'document-cross-checking': {
      term: 'Dokumentų sutikrinimas',
      definition:
        'Susijusių dokumentų palyginimas eilutė po eilutės ieškant nesutapimų, pavyzdžiui, užsakymo, važtaraščio ir sąskaitos faktūros (angl. three-way matching) arba sertifikato ir specifikacijos. DI perskaito dokumentus ir pažymi kodų, kiekių, kainų ar datų nesutapimus, o vardu nurodytas žmogus kiekvieną jų patvirtina arba atmeta. Taip sprendimas ir atsakomybė lieka jūsų komandai.',
      ask: 'Kas tvirtina kiekvieną pažymėtą nesutapimą ir kaip patvirtinimai užfiksuojami auditui?',
    },
    'use-case': {
      term: 'DI taikymo atvejis',
      english: 'use case',
      alternateNames: ['naudojimo atvejis'],
      definition:
        'Viena konkreti užduotis, kurioje DI padėtų, aprašyta verslo kalba: kas šį darbą atlieka šiandien, kokie duomenys gaunami, koks turi būti geras rezultatas, kaip dažnai užduotis pasitaiko ir kiek kainuoja klaida. Dar vartojamas terminas „naudojimo atvejis“. Aiškiai aprašytas taikymo atvejis leidžia įvertinti naudą, duomenų poreikį ir riziką dar prieš pradedant kurti. Pradėkite nuo vieno atvejo, ne nuo dešimties.',
      ask: 'Nuo kurios vienos užduoties pradėtumėte ir kaip po bandomojo projekto sužinosime, ar pavyko?',
    },
    'proof-of-concept': {
      term: 'Koncepcijos įrodymas',
      english: 'proof of concept, PoC',
      alternateNames: ['koncepcijos tikrinimas'],
      definition:
        'Nedidelis, greitai sukuriamas sprendimas, skirtas patikrinti, ar idėja apskritai gali veikti, dažniausiai su jūsų tikrų duomenų pavyzdžiu ir keliais naudotojais, dar prieš įsipareigojant kurti visą sistemą. Jis parodo, ar pasirinktas būdas veikia ir ar rezultatas pakankamai geras, bet ne tai, kaip sistema veiks kasdien. Sėkmės kriterijus sutarkite prieš pradėdami. Dar vartojamas terminas „koncepcijos tikrinimas“.',
      ask: 'Ką tiksliai parodys koncepcijos įrodymas, su kokiais duomenimis ir koks rezultatas reikštų, kad reikia sustoti?',
    },
    pilot: {
      term: 'Bandomasis projektas',
      definition:
        'Ribotas veikiančio sprendimo naudojimas kasdieniame darbe su nedidele grupe, tikrais atvejais ir sutartais rodikliais, dar prieš diegiant jį plačiau. Pirmiausia išmatuokite pradinius rodiklius, bandymą vykdykite pakankamai ilgai, kad praeitų pradinis prisitaikymo laikotarpis, ir įskaičiuokite laiką, kurį žmonės skiria DI rezultatams tikrinti. Bandomasis projektas turi baigtis aiškiu sprendimu: plėsti, keisti arba sustabdyti.',
      ask: 'Kuriuos rodiklius palyginsime prieš bandomąjį projektą ir po jo ir kas priims galutinį sprendimą?',
    },
    evaluation: {
      term: 'Vertinimas',
      english: 'evaluation, evals',
      definition:
        'DI sistemos testavimas su fiksuotu tikrų pavyzdžių rinkiniu, kurio geri atsakymai žinomi. Rezultatus vertina taisyklės, žmonės arba kitas modelis, atliekantis teisėjo vaidmenį; tokį vertinantį modelį reikia patikrinti pagal žmonių įvertinimus. Tą patį rinkinį paleiskite po kiekvieno užklausų, modelio ar duomenų pakeitimo, kad matytumėte, ar kokybė pagerėjo, ar suprastėjo. Be vertinimų neįmanoma pasakyti, ar pakeitimas padėjo.',
      ask: 'Kiek tikrų atvejų yra jūsų testų rinkinyje ir ar galime matyti rezultatus prieš kiekvieną pakeitimą ir po jo?',
    },
    'model-monitoring': {
      term: 'DI sistemų stebėsena',
      english: 'model monitoring',
      definition:
        'Veikiančios DI sistemos stebėjimas: kiekvienos užklausos ir įrankio iškvietimo sekimas, kokybės įverčių, klaidų, delsos ir sąnaudų fiksavimas bei įspėjimai apie neįprastą elgesį, pavyzdžiui, nutekėjusius asmens duomenis ar staiga išaugusį užblokuotų užklausų skaičių. Pasikeitę modeliai ar duomenys gali pabloginti kokybę be jokio klaidos pranešimo, todėl stebėsena turi apimti ir reguliarų vertinimą su naujais atvejais. Žurnaluose taip pat gali būti asmens duomenų.',
      ask: 'Ką stebėsite po paleidimo, kas gaus įspėjimus ir kiek laiko bus saugomi žurnalai?',
    },
    gdpr: {
      term: 'Bendrasis duomenų apsaugos reglamentas (BDAR)',
      alternateNames: ['BDAR', 'GDPR'],
      definition:
        'ES duomenų apsaugos teisės aktas (angl. GDPR), Reglamentas (ES) 2016/679, taikomas nuo 2018 m. gegužės 25 d. Jo bendrosios taisyklės taikomos, kai DI įrankis tvarko asmens duomenis, pavyzdžiui, vardus, el. pašto adresus ar gyvenimo aprašymus: reikia teisinio pagrindo, galima tvarkyti tik tikslui būtinus duomenis (duomenų kiekio mažinimo principas), žmones būtina informuoti, kaip naudojami jų duomenys, ir reikia užtikrinti duomenų saugumą.',
      ask: 'Kokius asmens duomenis tvarkys sistema, kokiu teisiniu pagrindu ir kur tai užfiksuota?',
    },
    'data-processing-agreement': {
      term: 'Duomenų tvarkymo sutartis',
      english: 'data processing agreement, DPA',
      definition:
        'Sutartis, kurios BDAR reikalauja, kai tiekėjas, pavyzdžiui, DI paslaugų teikėjas ar programinės įrangos kūrėjas, tvarko asmens duomenis jūsų vardu (28 straipsnis). Joje nustatoma, kad tiekėjas duomenis tvarko tik pagal jūsų dokumentais įformintus nurodymus, ir aptariami konfidencialumas, saugumas, kitų duomenų tvarkytojų pasitelkimas, pagalba vykdant duomenų subjektų prašymus, duomenų ištrynimas ar grąžinimas pasibaigus paslaugai ir auditai.',
      ask: 'Ar pasirašysite duomenų tvarkymo sutartį ir kurie kiti duomenų tvarkytojai, įskaitant modelių tiekėjus, gaus mūsų duomenis?',
    },
    dpia: {
      term: 'Poveikio duomenų apsaugai vertinimas',
      english: 'data protection impact assessment, DPIA',
      definition:
        'Vertinimas, kurį BDAR reikalauja atlikti prieš tokį duomenų tvarkymą, kuris gali kelti didelį pavojų žmonių teisėms ir laisvėms, visų pirma kai naudojamos naujos technologijos (35 straipsnis). Jame aprašomas duomenų tvarkymas, patikrinama, ar jis būtinas ir proporcingas, įvertinami pavojai žmonėms ir numatomos priemonės jiems mažinti. Tipiškas atvejis yra sistemingas automatizuotas žmonių vertinimas, turintis reikšmingų pasekmių.',
      ask: 'Ar šiam naudojimo atvejui reikia poveikio duomenų apsaugai vertinimo, o jei ne, kur užfiksuosime, kodėl?',
    },
    'data-residency': {
      term: 'Duomenų tvarkymo vieta',
      english: 'data residency',
      definition:
        'Vieta, kurioje jūsų duomenys saugomi ir tvarkomi. Kai kurie DI paslaugų teikėjai reikalavimus atitinkantiems klientams siūlo ES arba EEE regioną, kuris kartais pasirenkamas kuriant projektą ir vėliau nebekeičiamas; kiti duomenis tvarko visame pasaulyje. BDAR nereikalauja duomenis tvarkyti tik ES, tačiau asmens duomenys už EEE ribų gali būti perduodami tik laikantis jo V skyriaus sąlygų, pavyzdžiui, remiantis sprendimu dėl tinkamumo arba standartinėmis sutarčių sąlygomis.',
      ask: 'Kur tiksliai saugomos ir tvarkomos mūsų užklausos, failai, žurnalai ir atsarginės kopijos, taip pat ir pas kitus duomenų tvarkytojus?',
    },
    'eu-ai-act': {
      term: 'Dirbtinio intelekto aktas (DI aktas)',
      alternateNames: ['DI aktas', 'AI Act'],
      definition:
        'Reglamentas (ES) 2024/1689 (angl. AI Act), dirbtinio intelekto teisės aktas, įsigaliojęs 2024 m. rugpjūčio 1 d. ir taikomas etapais. Jis draudžia kai kurias praktikas, nustato griežtas taisykles didelės rizikos sistemoms ir skaidrumo pareigas, pavyzdžiui, pokalbių robotams, o minimalios rizikos sistemoms, pavyzdžiui, šlamšto filtrams, nenustato specialių taisyklių, išskyrus raštingumo DI srityje pareigą. Po 2026 m. liepos pakeitimo didelės rizikos taisyklės III priedo sritims taikomos nuo 2027 m. gruodžio 2 d.',
      ask: 'Kuriai DI akto rizikos kategorijai priklauso šis naudojimo atvejis ir ar mes būsime šios DI sistemos tiekėjas, ar diegėjas?',
    },
    'provider-and-deployer': {
      term: 'Tiekėjas ir diegėjas',
      english: 'provider and deployer',
      definition:
        'Du pagrindiniai DI akto vaidmenys. Tiekėjas kuria DI sistemą ar bendrosios paskirties DI modelį arba užsako jų kūrimą ir pateikia juos rinkai ar pradeda naudoti savo vardu. Diegėjas naudoja DI sistemą pagal savo įgaliojimus profesinėje veikloje. DI naudojanti įmonė paprastai laikoma diegėju, tačiau jei ji užsako individualią sistemą ir pradeda ją naudoti savo vardu, gali būti laikoma tiekėju. Daugumą pareigų turi tiekėjai.',
      ask: 'Jei kuriate mums individualią DI sistemą, kas pagal DI aktą bus jos tiekėjas?',
    },
    'high-risk-ai-system': {
      term: 'Didelės rizikos DI sistema',
      definition:
        'Pagal DI aktą daugiausia DI, naudojamas III priede išvardytiems tikslams, pavyzdžiui, kandidatams atrinkti, egzaminams vertinti ar kreditingumui įvertinti, ir DI, naudojamas kaip saugos komponentas I priedo gaminiuose, kurių atitiktį vertina trečioji šalis. Tiekėjai privalo valdyti riziką, užtikrinti duomenų kokybę, dokumentaciją, įrašų saugojimą, žmogaus atliekamą priežiūrą, tikslumą ir saugumą; pareigų turi ir diegėjai. Taisyklės taikomos nuo 2027 m. gruodžio 2 d. (III priedas) ir 2028 m. rugpjūčio 2 d. (I priedas).',
      ask: 'Ar šis naudojimas gali patekti į III priedą, pavyzdžiui, jei vertinami kandidatai į darbą ar kreditingumas?',
    },
    'ai-literacy': {
      term: 'Raštingumas DI srityje',
      english: 'AI literacy',
      definition:
        'Gebėjimai, kurių reikia norint apgalvotai naudoti DI ir suprasti jo rizikas. Nuo 2025 m. vasario 2 d. DI aktas reikalauja, kad tiekėjai ir diegėjai imtųsi priemonių, susijusių su jų darbuotojų raštingumu DI srityje. Po 2026 m. liepos pakeitimo jie turi padėti jį ugdyti, tačiau konkretus lygis nereikalaujamas, o sertifikatas nebūtinas. Gera pradžia yra trumpas mokymas apie tai, kokius duomenis į kurį įrankį galima įkelti.',
      ask: 'Ką mūsų darbuotojai sužinos apie šio įrankio ribas ir duomenų taisykles ir kaip tai užfiksuosime?',
    },
    'transparency-obligations': {
      term: 'Skaidrumo pareigos',
      english: 'transparency obligations',
      definition:
        'DI akto 50 straipsnyje nustatytos pareigos, taikomos nuo 2026 m. rugpjūčio 2 d. Žmonės turi būti informuojami, kad bendrauja su DI sistema, pavyzdžiui, pokalbių robotu, nebent tai akivaizdu. Generatyvinio DI tiekėjai privalo kompiuterio skaitomu formatu pažymėti, kad turinys sugeneruotas dirbtinai, o diegėjai turi atskleisti, kad sintetinė sankaita (angl. deepfake) ir tam tikrais atvejais visuomenei informuoti skelbiamas tekstas yra sugeneruoti dirbtinai arba manipuliuojant.',
      ask: 'Kur naudotojai matys, kad bendrauja su DI, ir ar sugeneruotas turinys pažymėtas?',
    },
  },
  links: {
    '/services/custom-ai-solutions': 'Individualūs DI sprendimai',
    '/services/ai-agents': 'DI agentai ir automatizavimas',
    '/services/process-automation': 'Verslo procesų automatizavimas su DI',
    '/services/document-checking': 'Dokumentų tikrinimas ir duomenų išgavimas su DI',
    '/services/invoice-checking': 'Sąskaitų faktūrų skaitmenizavimas ir tikrinimas su DI',
    '/services/ai-strategy': 'DI diegimas ir strategija',
    '/services/ai-product-development': 'DI produktų kūrimas',
    '/services/ai-training': 'Dirbtinio intelekto mokymai įmonėms',
    '/blog/ai-act-for-companies': 'DI aktas įmonėms',
    '/blog/choosing-ai-tools-for-business': 'Kurį DI įrankį rinktis įmonei',
    '/blog/ai-context-engineering': 'Konteksto inžinerijos vadovas',
    '/blog/working-with-ai': 'Darbas su dirbtiniu intelektu',
    '/blog/ai-security-risks': 'DI saugumas: OWASP LLM Top 10',
    '/blog/data-security-for-ai': 'Duomenų saugumas naudojant DI: BDAR ir DI aktas',
    '/blog/datadog-ai-security-monitoring': 'DI sistemų stebėsena',
    '/blog/ai-business-process-automation': 'Ką automatizuoti pirmiausia',
    '/blog/ai-agents-for-business': 'DI agentai verslui',
    '/blog/ai-in-software-development': 'DI kuriant programinę įrangą',
  },
  sources: {
    heading: 'Šaltiniai',
    note: 'Patikrinta 2026 m. gruodžio 11 d. Teisės aktų ir reguliavimo teiginiai pateikti pagal oficialius tekstus.',
    items: [
      {
        title:
          'Reglamentas (ES) 2024/1689 (Dirbtinio intelekto aktas), 3, 4, 6, 14, 26 ir 50 straipsniai, I ir III priedai, Europos Sąjungos oficialusis leidinys, 2024 m. liepos 12 d.',
        url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj',
      },
      {
        title:
          'Reglamentas (ES) 2024/1689 (Dirbtinio intelekto aktas), konsoliduotas tekstas su Reglamento (ES) 2026/1744 pakeitimais, 2026 m. liepos 27 d. redakcija, EUR-Lex',
        url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27',
      },
      {
        title:
          'Reglamentas (ES) 2026/1744 (Bendrasis skaitmeninės srities dokumentų rinkinys dėl dirbtinio intelekto), kuriuo iš dalies keičiamas DI aktas (čia remiamasi 4, 111 ir 113 straipsniais), Europos Sąjungos oficialusis leidinys, 2026 m. liepos 24 d.',
        url: 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj',
      },
      {
        title: 'AI Act, Europos Komisija, atnaujinta 2026 m. lapkričio 27 d.',
        url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai',
      },
      {
        title: 'AI Literacy: Questions & Answers, Europos Komisija, atnaujinta 2026 m. lapkričio 26 d.',
        url: 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers',
      },
      {
        title:
          'Reglamentas (ES) 2016/679 (Bendrasis duomenų apsaugos reglamentas), 5, 6, 28, 35 ir 99 straipsniai ir V skyrius, Europos Sąjungos oficialusis leidinys, 2016 m. gegužės 4 d.',
        url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
      },
      {
        title:
          'Guidelines 07/2020 on the concepts of controller and processor in the GDPR, Europos duomenų apsaugos valdyba, 2.0 versija, 2021 m. liepos 7 d.',
        url: 'https://www.edpb.europa.eu/documents/guideline/guidelines-072020-on-the-concepts-of-controller-and-processor-in-the-gdpr_en',
      },
      {
        title: 'International dimension of data protection, Europos Komisija, žiūrėta 2026 m. gruodžio 11 d.',
        url: 'https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection_en',
      },
      {
        title: 'Data residency, OpenAI API dokumentacija, žiūrėta 2026 m. gruodžio 11 d.',
        url: 'https://developers.openai.com/api/docs/guides/data-residency',
      },
      {
        title:
          'Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (NIST AI 600-1), NIST, 2024 m. liepa',
        url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf',
      },
      {
        title: 'Why language models hallucinate, OpenAI, 2025 m. rugsėjo 5 d.',
        url: 'https://openai.com/index/why-language-models-hallucinate/',
      },
      {
        title: 'Understanding and counting tokens, OpenAI pagalbos centras, žiūrėta 2026 m. gruodžio 11 d.',
        url: 'https://help.openai.com/en/articles/4936856-understanding-and-counting-tokens',
      },
      {
        title: 'Context windows, Claude Platform dokumentacija (Anthropic), žiūrėta 2026 m. gruodžio 11 d.',
        url: 'https://platform.claude.com/docs/en/build-with-claude/context-windows',
      },
      {
        title:
          'Context Rot: How Increasing Input Tokens Impacts LLM Performance, Chroma (Hong, Troynikov, Huber), 2025 m. liepos 14 d.',
        url: 'https://www.trychroma.com/research/context-rot',
      },
      {
        title: 'Effective context engineering for AI agents, Anthropic, 2025 m. rugsėjo 29 d.',
        url: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents',
      },
      {
        title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks, Lewis ir kt., NeurIPS 2020',
        url: 'https://arxiv.org/abs/2005.11401',
      },
      {
        title: 'Embeddings, OpenAI API dokumentacija, žiūrėta 2026 m. gruodžio 11 d.',
        url: 'https://developers.openai.com/api/docs/guides/embeddings',
      },
      {
        title: 'Supervised fine-tuning, OpenAI API dokumentacija, žiūrėta 2026 m. gruodžio 11 d.',
        url: 'https://developers.openai.com/api/docs/guides/supervised-fine-tuning',
      },
      {
        title: 'Function calling, OpenAI API dokumentacija, žiūrėta 2026 m. gruodžio 11 d.',
        url: 'https://developers.openai.com/api/docs/guides/function-calling',
      },
      {
        title: 'Structured outputs, OpenAI API dokumentacija, žiūrėta 2026 m. gruodžio 11 d.',
        url: 'https://developers.openai.com/api/docs/guides/structured-outputs',
      },
      {
        title: 'Building effective agents, Anthropic, 2024 m. gruodžio 19 d.',
        url: 'https://www.anthropic.com/engineering/building-effective-agents',
      },
      {
        title: 'A practical guide to building agents, OpenAI, 2025 m. balandis',
        url: 'https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf',
      },
      {
        title: 'Introducing the Model Context Protocol, Anthropic, 2024 m. lapkričio 25 d.',
        url: 'https://www.anthropic.com/news/model-context-protocol',
      },
      {
        title:
          'Linux Foundation Announces the Formation of the Agentic AI Foundation (AAIF), Linux Foundation, 2025 m. gruodžio 9 d.',
        url: 'https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation',
      },
      {
        title: 'OWASP GenAI LLM Top 10 2026, OWASP GenAI Security Project, 2026 m. rugpjūtis',
        url: 'https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/',
      },
      {
        title: 'Continuously hardening ChatGPT Atlas against prompt injection attacks, OpenAI, 2025 m. gruodžio 22 d.',
        url: 'https://openai.com/index/hardening-atlas-against-prompt-injection',
      },
      {
        title: 'Evaluation best practices, OpenAI API dokumentacija, žiūrėta 2026 m. gruodžio 11 d.',
        url: 'https://developers.openai.com/api/docs/guides/evaluation-best-practices',
      },
      {
        title: 'GenAI semantic conventions, OpenTelemetry, žiūrėta 2026 m. gruodžio 11 d.',
        url: 'https://github.com/open-telemetry/semantic-conventions-genai/tree/main/docs/gen-ai',
      },
      {
        title: 'The ROI of AI-assisted Software Development, DORA (Google Cloud), 2026.1 versija',
        url: 'https://services.google.com/fh/files/misc/dora-roi-of-ai-assisted-software-development-2026.pdf',
      },
      {
        title: 'The Open Source AI Definition 1.0, Open Source Initiative, žiūrėta 2026 m. gruodžio 11 d.',
        url: 'https://opensource.org/ai/open-source-ai-definition',
      },
      {
        title:
          'IATE, ES terminų bazė: lietuviški terminai „didysis kalbos modelis“, „tokenas“, „modelio adaptavimas“, „žodžių vektorinis atvaizdavimas“, „haliucinacija“, „koncepcijos tikrinimas“ ir „žmogaus dalyvavimas procese“, žiūrėta 2026 m. gruodžio 11 d.',
        url: 'https://iate.europa.eu/home',
      },
      {
        title:
          'Rekomendacijos saugiam dirbtinio intelekto (DI) sprendimų naudojimui organizacijoje, Nacionalinis kibernetinio saugumo centras (NKSC), 2025 m. lapkritis',
        url: 'https://www.nksc.lt/doc/biuleteniai/R7-leidinys.pdf',
      },
    ],
  },
  cta: {
    heading: 'Nežinote, nuo ko pradėti?',
    text: 'Papasakokite, kokį procesą ar produktą turite omenyje, ir mes atvirai pasakysime, kur DI tinka, o kur ne. Pirmas pokalbis ir rašytinė pastaba dėl vieno pavyzdinio rinkinio nemokami; bandomasis projektas mokamas.',
    button: 'Aptarti DI projektą',
  },
};

export default content;
