import type { AiPostContent } from '../../types';

/**
 * Lithuanian text of /blog/datadog-ai-security-monitoring?lang=lt. Source: the fact-checked, native-reviewed Markdown
 * marketing/seo-2026-12/content/posts/datadog-ai-security-monitoring/lt.md, which since 18 Dec 2026 holds the whole
 * page text, key points and links included; keep the two identical.
 * `keyPoints` (added 11 Dec 2026): main answers from this text that "In short" does not give.
 */
const content: AiPostContent = {
  lang: 'lt',
  title: 'Datadog ir DI saugumas: AI Guard, Agent Observability ir naudotojų įvertinimai',
  intro: [
    [
      'Dirbtinio intelekto (DI) saugumui Datadog siūlo keturias funkcijų grupes. Agent Observability seka kiekvieną užklausą, atsakymą ir įrankio iškvietimą jūsų didžiųjų kalbos modelių (LLM) programose ir DI agentuose. Vertinimai ir Sensitive Data Scanner pažymi rizikingus atsakymus ir užmaskuoja jautrius duomenis. AI Guard, visuotinai prieinamas nuo 2026 m. lapkričio 2 d., vykdymo metu tikrina užklausas, atsakymus bei įrankių iškvietimus ir gali juos blokuoti. Cloud SIEM taisyklės aptinka požymius, rodančius, kad kažkas piktnaudžiauja jūsų Amazon Bedrock paskyra. Datadog skelbia, kad Gartner ir Forrester šią platformą priskiria lyderiams, o PeerSpot naudotojams patinka, kad metrikos, žurnalai ir sekimo įrašai matomi vienoje vietoje, tačiau jie norėtų labiau nuspėjamų kainų. Prieš leisdami AI Guard tikrinti asmens duomenis, atkreipkite dėmesį, kad visus vertinimus jis atlieka JAV, nesvarbu, kurį Datadog regioną naudojate. Datadog tinka komandoms, kurios jau jį naudoja, o didelę dalį tų pačių darbų atlieka ir OpenTelemetry pagrindu sukurti įrankiai, kuriuos galima įdiegti savo serveriuose.',
    ],
  ],
  summary: {
    label: 'Trumpai',
    items: [
      [
        'Sekite kiekvieną kreipinį nuo pradžios iki galo: užklausas, atsakymus, įrankių iškvietimus, klaidas, delsą ir išlaidas.',
      ],
      [
        'Atsakymus vertinkite automatiškai, dalį jų reguliariai peržiūrėkite patys, o asmens duomenis užmaskuokite, kol jie dar nepaliko jūsų tinklo.',
      ],
      [
        'Patikras vykdymo metu pirmiausia paleiskite tik stebėjimo režimu, išbandykite jas su tikromis užklausomis jūsų naudotojų kalbomis, o tada blokuokite akivaizdžiausias grėsmes.',
      ],
      [
        'Įspėjimai turi apimti ne tik tai, ar sistema veikia, bet ir jos elgseną: užblokuotus kreipinius, duomenų nutekėjimą, nepatvirtintus įrankių iškvietimus, išlaidų šuolius.',
      ],
      [
        'Patikrinkite, kur kiekviena funkcija tvarko duomenis. 2026 m. gruodžio duomenimis, AI Guard savo vertinimus atlieka JAV, net jei naudojate Datadog ES regioną.',
      ],
      ['Naudokite OpenTelemetry GenAI semantines konvencijas, kad vėliau galėtumėte pakeisti įrankį.'],
    ],
  },
  body: [
    {
      type: 'h2',
      id: 'kodel-di-sistemu-stebesena-yra-saugumo-klausimas',
      text: 'Kodėl DI sistemų stebėsena yra saugumo klausimas',
    },
    {
      type: 'p',
      content: [
        'Kad ir kokį įrankį pasirinktumėte, DI sistemų stebėsena apima tuos pačius darbus: užfiksuoti, ką DI matė ir darė; įvertinti, ar tai buvo saugu ir teisinga; blokuoti akivaizdžiausias grėsmes; įspėti žmogų, kai kas nors nutinka ne taip.',
      ],
    },
    {
      type: 'p',
      content: [
        'Įprasta stebėsena parodo, ar paslauga veikia ir ar veikia greitai. DI stebėsena gamybinėje aplinkoje turi parodyti daugiau: ką LLM programa ar DI agentas pasakė ir padarė, nes pagrindinės jų rizikos atsiskleidžia turinyje ir veiksmuose. 2026 m. OWASP Top 10 sąraše LLM programoms, paskelbtame rugpjūtį, pirmoje vietoje yra įvesties manipuliacija (angl. prompt injection), antroje jautrios informacijos atskleidimas, o trečioje perteklinės veikimo galios (angl. excessive agency). Visos trys rizikos pasireiškia užklausose, atsakymuose ir įrankių iškvietimuose, o įprastos veikimo patikros šių duomenų visai netikrina. Visą sąrašą aptariame straipsnyje apie ',
        { link: 'DI saugumo rizikas', href: '/blog/ai-security-risks' },
        '.',
      ],
    },
    {
      type: 'p',
      content: [
        'Vien prevencijos neužtenka. OpenAI 2025 m. gruodį rašė, kad įvesties manipuliacijos problemos greičiausiai niekada nepavyks visiškai išspręsti. Būkite pasirengę tam, kad dalis atakų vis tiek prasiskverbs, ir pasirūpinkite, kad jas pastebėtumėte.',
      ],
    },
    {
      type: 'h2',
      id: 'datadog-dirbtinio-intelekto-saugumui-ka-apima-platforma',
      text: 'Datadog dirbtinio intelekto saugumui: ką apima platforma',
    },
    {
      type: 'p',
      content: [
        'Datadog DI saugumo priemones galima suskirstyti į keturis sluoksnius: sekimą, vertinimus, apsaugą vykdymo metu ir debesijos saugumo signalus. Toliau nurodyti produktų pavadinimai ir prieinamumas atitinka 2026 m. gruodžio padėtį.',
      ],
    },
    {
      type: 'h3',
      id: 'agent-observability-sekimo-irasas-kiekvienam-kreipiniui',
      text: 'Agent Observability: sekimo įrašas kiekvienam kreipiniui',
    },
    {
      type: 'p',
      content: [
        'Agent Observability (2024 m. birželį, kai tapo visuotinai prieinamas, šis produktas vadinosi LLM Observability) kiekvienam kreipiniui į jūsų DI programą sukuria sekimo įrašą (angl. trace). Kiekvienas žingsnis tampa atskira atkarpa (angl. span): tai gali būti kreipinys į modelį, įrankio iškvietimas, informacijos paieška ar agento sprendimų grandinė. Sekimo įraše gali būti įvesties ir išvesties duomenys, delsa, klaidos ir privatumo problemos, o iš anksto paruošti skydeliai rodo išlaidas, delsą ir naudojimą. Saugumo požiūriu svarbiausia matyti kiekvieną žingsnį, nes agentai žalą padaro per iškviečiamus įrankius.',
      ],
    },
    {
      type: 'h3',
      id: 'vertinimai-ir-jautriu-duomenu-aptikimas',
      text: 'Vertinimai ir jautrių duomenų aptikimas',
    },
    {
      type: 'p',
      content: ['Sekimo įrašai rodo, kas įvyko, o vertinimai padeda nuspręsti, ar tai buvo gerai. Datadog palaiko:'],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: '„LLM kaip teisėjas“ vertinimus' },
          ' (angl. LLM-as-a-judge): kriterijus aprašote paprasta kalba, o atsakymus įvertina modelis.',
        ],
        [{ strong: 'Kodo vertinimus' }, ': patikras, kurias aprašote kodu.'],
        [
          { strong: 'Paruoštus vertinimus' },
          ' (angl. managed evaluators), tokius kaip Sensitive Data Scanning ir Language Mismatch. Pastarasis pažymi atsakymus, pateiktus kita kalba nei naudotojo klausimas: pavyzdžiui, klientas rašo lietuviškai, o atsakymą gauna angliškai.',
        ],
        [{ strong: 'Galutinių naudotojų atsiliepimus' }, ' ir jūsų pačių vertinimo sistemos rezultatus.'],
        [
          { strong: 'Anotavimo eiles' },
          ' (angl. annotation queues), kuriose žmonės struktūruotai peržiūri sekimo įrašus.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Integracija su Sensitive Data Scanner bet kuriame programos žingsnyje aptinka ir užmaskuoja jautrią informaciją, pavyzdžiui, asmens ar finansinius duomenis.',
      ],
    },
    { type: 'h3', id: 'ai-guard-agentu-apsauga-vykdymo-metu', text: 'AI Guard: agentų apsauga vykdymo metu' },
    {
      type: 'p',
      content: [
        'AI Guard yra vykdymo metu veikiantis saugumo sluoksnis. Jis realiuoju laiku vertina užklausas, modelio atsakymus ir įrankių iškvietimus, atsižvelgdamas į visą pokalbį, įskaitant sisteminę užklausą (angl. system prompt), ir grąžina sprendimą ALLOW (leisti) arba DENY (atmesti), nurodydamas jo priežastį. Tarp AI Guard tikrinamų atakų kategorijų yra bandymai apeiti nustatytas taisykles (pavyzdžiui, modelio apribojimų apėjimas, angl. jailbreaking), netiesioginė įvesties manipuliacija (nurodymai, paslėpti dokumentuose, el. laiškuose, tinklalapiuose ar įrankių rezultatuose, kuriuos skaito DI), prisijungimo duomenų išgavimas, duomenų nutekinimas, teisių išplėtimas, žalingi veiksmai (pavyzdžiui, svarbių duomenų ištrynimas) ir atminties ar RAG dokumentų užnuodijimas. Naudojant SDK arba HTTP API, AI Guard taip pat gali užmaskuoti užklausose ir atsakymuose aptiktus jautrius duomenis.',
      ],
    },
    {
      type: 'p',
      content: [
        'Pagal numatytuosius nustatymus AI Guard veikia tik stebėjimo režimu: praneša savo sprendimą, bet nieko neblokuoja, todėl patikras galite suderinti prieš įjungdami blokavimą. Programinės įrangos kūrimo rinkiniai (SDK) skirti Python, Node.js, Java ir Ruby kalboms, o kitomis kalbomis parašytos programos gali naudoti HTTP API. Tarp automatinių integracijų yra LangChain, OpenAI ir Anthropic SDK bei AI SDK. AI Guard apdoroja tik tekstą ir vaizdus, todėl, pavyzdžiui, PDF dokumentus pirmiausia reikia paversti tekstu arba vaizdais. Datadog teigimu, vienas vertinimas paprastai užtrunka mažiau nei 100 ms.',
      ],
    },
    {
      type: 'p',
      content: [
        'Saugumui svarbios dar dvi detalės. Vienai Datadog organizacijai AI Guard per minutę įvertina ne daugiau kaip 14 mln. žetonų ir 700 kreipinių; viršijus šias ribas, automatinės ir rankinės integracijos modelio ar įrankio iškvietimą praleidžia be vertinimo, o tiesiogiai naudojant SDK grąžinama klaida, pagal kurią jūsų kodas gali iškvietimą sustabdyti, todėl palyginkite ribas su savo didžiausiu srautu ir prireikus paprašykite Datadog jas padidinti. Be to, Datadog teigia, kad AI Guard palaiko daugumą kalbų, tačiau nurodo tik tas, kuriomis patikrino atakų aptikimą: tarp jų yra anglų, vokiečių, prancūzų ir lenkų, o lietuvių kalbos sąraše nėra (tikrinta 2026 m. gruodžio 18 d.), todėl AI Guard išbandykite su užklausomis jūsų naudotojų kalbomis.',
      ],
    },
    {
      type: 'p',
      content: [
        'Visuotinį AI Guard prieinamumą Datadog paskelbė 2026 m. lapkričio 2 d. 2026 m. gruodžio duomenimis, jis visuotinai prieinamas jūsų pačių sukurtiems agentams apsaugoti, o programavimo agentų, tokių kaip Claude Code, Cursor ir Codex, apsauga dar yra išankstinės peržiūros (angl. preview) etape. Datadog dokumentacijoje taip pat rašoma, kad AI Guard visus vertinimus atlieka JAV, nesvarbu, kurį Datadog regioną naudojate. ES įmonės šį klausimą turėtų suderinti su už duomenų apsaugą atsakingu asmeniu, kol AI Guard dar nepradėjo tikrinti asmens duomenų (žr. 3 žingsnį toliau).',
      ],
    },
    {
      type: 'h3',
      id: 'debesijos-saugumo-signalai-apie-di-naudojima',
      text: 'Debesijos saugumo signalai apie DI naudojimą',
    },
    {
      type: 'p',
      content: [
        'Kai kurios atakos su užklausomis visai nesusijusios. Pavogęs debesijos prieigos raktus, užpuolikas gali naudotis modeliais jūsų sąskaita. Datadog Cloud SIEM turi iš anksto paruoštų taisyklių, aptinkančių piktnaudžiavimą Amazon Bedrock paslauga. Jos, pavyzdžiui, fiksuoja atmestus bandymus ilgalaikiais prieigos raktais išsiaiškinti, kokie Bedrock modeliai ar mokymo užduotys yra paskyroje, ir InvokeModel kreipinius keliuose regionuose. InvokeModel taisyklės apraše pažymima, kad užpuolikai taikosi į Bedrock, norėdami aukos ištekliais teikti savo LLM paslaugą.',
      ],
    },
    {
      type: 'h2',
      id: 'ka-apie-datadog-di-funkcijas-sako-naudotojai-ir-analitikai',
      text: 'Ką apie Datadog DI funkcijas sako naudotojai ir analitikai',
    },
    {
      type: 'p',
      content: [
        'Nepriklausomų vertinimų, skirtų vien Datadog DI funkcijoms, nedaug, o nepriklausomo AI Guard vertinimo kol kas neradome: visuotinai prieinamas jis tapo tik 2026 m. lapkričio 2 d. Dauguma paskelbtų įvertinimų apima visą platformą. 2026 m. gruodžio 22 d. duomenimis:',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Nepriklausomas vertinimas:' },
          ' ',
          { link: 'Thoughtworks Technology Radar', href: 'https://www.thoughtworks.com/radar/platforms/datadog-llm-observability' },
          ' 2025 m. lapkritį priskyrė Datadog LLM Observability (dabar Agent Observability) kategorijai „Trial“ (verta išbandyti projekte). Pasak Thoughtworks, įmonėms, kurios jau naudoja Datadog, ši funkcija gali būti paprastas būdas matyti, kaip veikia DI sistemos, jei jas galima prijungti prie stebėsenos, tačiau LLM stebėsenos priemones konfigūruoti ir naudoti reikia atidžiai.',
        ],
        [
          { strong: 'Analitikai:' },
          ' Datadog skelbia, kad Gartner šeštus metus iš eilės pripažino bendrovę lydere ',
          { link: 'stebėsenos platformų Magic Quadrant ataskaitoje', href: 'https://www.datadoghq.com/newsroom/press-releases/datadog-named-a-leader-in-the-2026-gartner-magic-quadrant-for-observability-platforms/' },
          ' (2026 m. liepa), o ',
          { link: 'AI Vendor Race tyrime', href: 'https://www.datadoghq.com/blog/datadog-observability-platforms-gartner-ai-vendor-race-2026/' },
          ' (2026 m. rugpjūtis) ją pavadino stebėsenos platformų rinkos lydere, kurią kiti turi aplenkti (angl. Company to Beat). Datadog taip pat skelbia, kad Forrester pripažino ją lydere ',
          { link: 'AIOps platformų Wave ataskaitoje', href: 'https://www.datadoghq.com/newsroom/press-releases/datadog-named-a-leader-in-the-forrester-wave-aiops-platforms-q4-2026/' },
          ' (2026 m. IV ketvirtis), o jos plėtros planą įvertino kaip orientuotą į nuolatinį pažangių DI funkcijų kūrimą. Tai Datadog pateikiamos ataskaitų santraukos, o ne mūsų vertinimas.',
        ],
        [
          { strong: 'Naudotojai:' },
          ' verslo programinės įrangos atsiliepimų svetainėje ',
          { link: 'PeerSpot', href: 'https://www.peerspot.com/products/datadog-reviews' },
          ' Datadog vidutinis įvertinimas yra 4,3 iš 5 pagal 213 atsiliepimų, o 97 proc. atsiliepimų autorių šią platformą rekomenduotų (puslapis atnaujintas 2026 m. gruodžio 20 d.). PeerSpot DI stebėsenos (AI Observability) ir AIOps sprendimų reitinguose Datadog taip pat yra pirmoje vietoje, tačiau šie reitingai remiasi tais pačiais atsiliepimais apie visą platformą. PeerSpot apibendrinime rašoma, kad komandos vertina vieną bendrą metrikų, žurnalų ir sekimo įrašų vaizdą, tačiau norėtų labiau nuspėjamų kainų, aiškesnių sąskaitų ir griežtesnės išlaidų kontrolės.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Ką tai reiškia jums: įvertinimai rodo, kad Datadog yra stipri stebėsenos platforma, tačiau beveik nieko nesako apie tai, kaip gerai AI Guard aptinka atakas jūsų sraute. Prieš juo pasikliaudami, paleiskite jį tik stebėjimo režimu su tikromis užklausomis, palyginkite jo sprendimus su savo pačių peržiūros rezultatais ir įvertinkite kainą pagal numatomą srautą.',
      ],
    },
    { type: 'h2', id: 'ka-stebeti-ir-kada-siusti-ispejimus', text: 'Ką stebėti ir kada siųsti įspėjimus' },
    {
      type: 'p',
      content: [
        'Siūlome pradėti nuo atakų ir duomenų nutekėjimo signalų, o vėliau pridėti išlaidų ir kokybės signalus. Lentelėje pagrindiniai signalai susieti su 2026 m. OWASP sąrašo rizikomis.',
      ],
    },
    {
      type: 'table',
      head: ['Rizika (OWASP 2026)', 'Įspėjimo signalas', 'Datadog funkcija'],
      rows: [
        [
          'Įvesties manipuliacija (LLM01)',
          'Užblokuoti ar pažymėti kreipiniai, suskirstyti pagal naudotoją, API raktą ir funkciją',
          'AI Guard',
        ],
        [
          'Jautrios informacijos atskleidimas (LLM02)',
          'Slaptažodžiai, prieigos raktai, asmens kodai ar kito kliento duomenys atsakymuose',
          'Sensitive Data Scanner ir vertinimai',
        ],
        [
          'Perteklinės veikimo galios (LLM03)',
          'Didelio poveikio įrankių iškvietimai (mokėjimai, trynimas, pranešimai į išorę, teisių keitimas) be patvirtinimo įrašo',
          'Įrankių atkarpos Agent Observability sistemoje; AI Guard',
        ],
        [
          'Neribotas išteklių naudojimas (LLM06)',
          'Žetonų (angl. tokens), išlaidų ar žingsnių šuoliai per vieną agento vykdymą',
          'Agent Observability išlaidų ir naudojimo skydeliai',
        ],
      ],
    },
    { type: 'p', content: ['Tada pridėkite šiuos signalus ir įpročius:'] },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Žymes vertinkite kontekste.' },
          ' Staigus užblokuotų kreipinių padaugėjimas iš vieno naudotojo ar rakto gali reikšti, kad kažkas ieško spragų, o žymės įprastame sraute rodo klaidingus suveikimus, dėl kurių patikras reikia suderinti.',
        ],
        [
          { strong: 'Nustatykite ne tik įspėjimus, bet ir griežtas ribas' },
          ' žetonams, išlaidoms ir žingsniams per vieną vykdymą. Cikle įstrigęs agentas švaisto pinigus ir kartoja savo klaidas.',
        ],
        [
          { strong: 'Stebėkite ir pačius patvirtinimus.' },
          ' Microsoft DI raudonoji komanda (angl. red team), dvylika mėnesių testavusi jau veikiančius agentus, 2026 m. birželį paskelbė, kad nuosekliausiai išnaudojama silpnoji vieta buvo žmogaus patvirtinimo žingsnio apėjimas, pavyzdžiui, pasitelkiant patvirtinimų nuovargį (angl. consent fatigue) ar palaipsnį eskalavimą. Komanda rekomenduoja patvirtinimo reikalavimų griežtumą sieti su tuo, ar veiksmą galima atšaukti ir kiek žalos jis gali padaryti, o sudėtinius veiksmus prieš patvirtinimą išskaidyti į atskirus žingsnius. Siųskite įspėjimą, kai tvirtintojas patvirtina beveik viską arba kai susidaro ilgos mažų patvirtintų žingsnių grandinės. Patvirtinimų lygius aptariame straipsnyje apie ',
          { link: 'DI agentus verslui', href: '/blog/ai-agents-for-business' },
          '.',
        ],
        [
          { strong: 'Stebėkite DI veiklą debesijoje' },
          ': kreipinius, atliktus netikėtais raktais, iš netikėtų paskyrų ar regionų.',
        ],
        [
          { strong: 'Sekite kokybę ir patikimumą:' },
          ' ',
          { link: 'vertinimų balus', href: '/ai-glossary#evaluation' },
          ' ir naudotojų atsiliepimus prieš kiekvieną modelio, užklausų ar duomenų pakeitimą ir po jo, taip pat klaidas ir delsą.',
        ],
      ],
    },
    {
      type: 'p',
      content: [
        'Pavyzdžiui, įsivaizduokite el. parduotuvės klientų aptarnavimo agentą, kuris skaito klientų el. laiškus, ieško užsakymų ir siūlo grąžinti pinigus, o grąžinimą tvirtina žmogus. Naudingi įspėjimai būtų tokie: el. laiškas pažymėtas kaip įvesties manipuliacija; atsakyme yra kito kliento duomenų; pinigai grąžinti be patvirtinimo įrašo; tvirtintojas kiekvieną grąžinimą patvirtina per kelias sekundes; vienas siuntėjas paleidžia neįprastai daug agento vykdymų.',
      ],
    },
    {
      type: 'h2',
      id: 'kaip-idiegti-di-stebesena-kontrolinis-sarasas',
      text: 'Kaip įdiegti DI stebėseną: kontrolinis sąrašas',
    },
    {
      type: 'ol',
      items: [
        [
          { strong: 'Surašykite visas DI funkcijas ir agentus:' },
          ' kiekvienam nurodykite modelį, įrankius, duomenis, naudotojus ir atsakingą asmenį.',
        ],
        [
          { strong: 'Įdiekite sekimą' },
          ', geriausia pagal OpenTelemetry GenAI semantines konvencijas. Tokius sekimo įrašus (pagal v1.37 ir vėlesnes konvencijų versijas) Datadog priima tiesiogiai, per Datadog Agent arba per OpenTelemetry Collector. Konvencijos tebėra pažymėtos statusu „Development“ (kuriamos), todėl jos dar gali keistis.',
        ],
        [
          { strong: 'Nuspręskite, ką galima saugoti ir kur.' },
          ' Bendrojo duomenų apsaugos reglamento (BDAR) duomenų kiekio mažinimo principas reikalauja, kad asmens duomenys būtų „adekvatūs, tinkami ir tik tokie, kurių reikia siekiant tikslų, dėl kurių jie tvarkomi“. Tai galioja ir asmens duomenims užklausose bei sekimo įrašuose. Asmens duomenis, slaptažodžius ir raktus užmaskuokite naudodami OpenTelemetry Collector, kol sekimo įrašai dar nepaliko jūsų tinklo. Sensitive Data Scanner naudokite kaip antrą apsaugos sluoksnį ir nustatykite saugojimo terminus. Datadog EU1 regionas (Datadog jį vadina svetaine, angl. site) talpinamas Vokietijoje, tačiau Datadog pažymi, kad skirtinguose regionuose gali būti prieinamos skirtingos funkcijos. Patikrinkite kiekvieną DI funkciją, kurią planuojate naudoti, ir tai, kur ji tvarko duomenis (AI Guard juos tvarko JAV). BDAR klausimus plačiau aptariame straipsnyje apie ',
          { link: 'duomenų saugumą naudojant DI', href: '/blog/data-security-for-ai' },
          '.',
        ],
        [
          { strong: 'Įjunkite kelis vertinimus:' },
          ' jautrių duomenų patikrą, „teisėjo“ vertinimą, skirtą jums brangiausiai kainuojančiai klaidai aptikti (pavyzdžiui, kai atsakymai nepaiso šaltinių dokumentų), ir reguliarią atsitiktinės imties peržiūrą, kurią atlieka žmogus.',
        ],
        [
          { strong: 'Bandomuoju laikotarpiu patikras vykdymo metu paleiskite tik stebėjimo režimu' },
          ', peržiūrėkite, ką jos būtų užblokavusios, o tada blokuokite aiškius atvejus, pavyzdžiui, žalingus įrankių iškvietimus ir duomenų nutekinimą.',
        ],
        [
          { strong: 'Kiekvienam įspėjimui paskirkite atsakingą asmenį' },
          ' ir parašykite trumpą veiksmų instrukciją: kas reaguoja, ką tikrina ir kaip išjungti įrankį ar agentą.',
        ],
        [
          {
            strong: 'Po kiekvieno modelio, užklausų, įrankio ar duomenų šaltinio pakeitimo testuokite iš naujo',
          },
          ', naudodami žinomas atakų užklausas, ir įsitikinkite, kad įspėjimai suveikia.',
        ],
      ],
    },
    { type: 'h2', id: 'datadog-alternatyvos-di-stebesenai', text: 'Datadog alternatyvos DI stebėsenai' },
    {
      type: 'p',
      content: [
        'Bendras pagrindas yra OpenTelemetry: sekimo įrašus, atitinkančius jo GenAI konvencijas, galima siųsti į kelis įrankius, todėl dabar pasirinktą sprendimą vėliau bus lengviau pakeisti.',
      ],
    },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Langfuse' },
          ': atvirojo kodo LLM stebėsenos ir vertinimo platforma, sukurta OpenTelemetry pagrindu (MIT licencija, išskyrus verslo versijos aplankus, kuriems taikoma atskira licencija). Ją galima įdiegti savo serveriuose arba naudoti Langfuse Cloud paslaugą, kurios ES regionas yra Airijoje. 2026 m. sausio 16 d. bendrovė ClickHouse įsigijo Langfuse, o Langfuse pranešė, kad licencijavimo pakeitimų neplanuojama.',
        ],
        [
          { strong: 'Arize Phoenix' },
          ': OpenTelemetry pagrindu sukurtas DI stebėsenos ir vertinimo įrankis, kurį savo serveriuose galima naudoti nemokamai pagal Elastic License 2.0. Pagal šią licenciją kodas yra viešai prieinamas, tačiau tai nėra OSI patvirtinta atvirojo kodo licencija.',
        ],
        [
          { strong: 'OpenLLMetry' },
          ' (Traceloop): OpenTelemetry pagrindu sukurti Apache 2.0 licencijos plėtiniai, kurie LLM sekimo įrašus siunčia į jau naudojamus įrankius, įskaitant Datadog.',
        ],
        [
          { strong: 'NVIDIA NeMo Guardrails' },
          ': Apache 2.0 licencijos biblioteka, skirta programuojamoms saugos ir saugumo kontrolės priemonėms diegti LLM ir agentų programose. Ji prideda patikras, todėl ją derinkite su vienu iš anksčiau minėtų stebėsenos įrankių.',
        ],
      ],
    },
    { type: 'h3', id: 'kaip-pasirinkti', text: 'Kaip pasirinkti' },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Jau naudojate Datadog?' },
          ' Jo DI funkcijos veikia toje pačioje platformoje, kurioje jau yra jūsų žurnalai, sekimo įrašai ir saugumo signalai.',
        ],
        [
          { strong: 'Sekimo įrašai turi likti įmonėje?' },
          ' Įdiegę Langfuse ar Phoenix savo serveriuose, sekimo įrašus laikysite pas save, tačiau įrankį prižiūrėti, atnaujinti ir daryti jo atsargines kopijas turėsite patys.',
        ],
        [
          { strong: 'Reikia ne tik stebėti, bet ir blokuoti?' },
          ' Palyginkite AI Guard su ',
          { link: 'apsaugos priemonių', href: '/ai-glossary#guardrails' },
          ' (angl. guardrails) biblioteka, pavyzdžiui, NeMo Guardrails: kokias programavimo kalbas ir karkasus jie palaiko, kur vykdomos patikros ir kiek delsos jos prideda.',
        ],
        [
          { strong: 'Maža komanda?' },
          ' Paprasta sistema, kurią kas nors iš tikrųjų stebi, naudingesnė už išsamią, kurios niekas netikrina.',
        ],
        [
          { strong: 'Išlaidos:' },
          ' lyginkite pagal numatomą sekimo įrašų kiekį ir įskaičiuokite darbuotojų laiką.',
        ],
      ],
    },
    { type: 'h2', id: 'dazniausios-klaidos', text: 'Dažniausios klaidos' },
    {
      type: 'ul',
      items: [
        [
          { strong: 'Registruoti viską.' },
          ' Visas užklausų tekstas, saugomas trečiosios šalies įrankyje, tampa nauja asmens duomenų saugykla.',
        ],
        [
          { strong: 'Laikyti skydelius apsauga.' },
          ' Stebėsena parodo, kas įvyko, o tai, kas gali įvykti, riboja teisės, patvirtinimai ir patikros vykdymo metu.',
        ],
        [
          { strong: 'Blokuoti nuo pirmosios dienos.' },
          ' Neišbandyta patikra, kuri blokuoja tikrus naudotojus, greitai išjungiama.',
        ],
        [
          { strong: 'Pamiršti darbuotojų DI įrankius.' },
          ' Programavimo agentai taip pat pasiekia kodą, duomenis, prieigos raktus ir slaptažodžius. 2026 m. birželį Datadog paskelbė apie Agent Console, skirtą stebėti DI agentus ir agentinius programuotojų įrankius, tokius kaip Claude Code, Cursor ir GitHub Copilot.',
        ],
      ],
    },
    { type: 'h2', id: 'kaip-galime-padeti', text: 'Kaip galime padėti' },
    {
      type: 'p',
      content: [
        'Kuriame individualius DI sprendimus (dar vadinamus AI sprendimais) įmonėms Lietuvoje ir ES: DI agentus ir automatizavimą, verslo procesų automatizavimą, dokumentų tikrinimą ir duomenų išgavimą, DI diegimą ir strategiją bei DI produktus. Įvykių registravimą, stebėseną ir saugumą numatome nuo pat projekto pradžios. Taip pat teikiame programinės įrangos inžinerijos paslaugas: kodo auditą, ne visu etatu dirbančio technologijų vadovo (CTO) pagalbą ir programinės įrangos kūrimą. Kodo auditas gali apimti ir esamos DI funkcijos žurnalų, įspėjimų ir kontrolės priemonių patikrą. Peržiūrėkite mūsų ',
        { link: 'DI produktų kūrimo paslaugą', href: '/services/ai-product-development' },
        ', kuri apima kokybės, delsos ir sąnaudų stebėseną, arba ',
        { link: 'susisiekite su mumis', href: '/contact' },
        '.',
      ],
    },
  ],
  keyPoints: {
    heading: 'Svarbiausia',
    items: [
      'DI sistemų stebėsena apima keturis darbus: užfiksuoti, ką DI matė ir darė; įvertinti, ar tai buvo saugu ir teisinga; blokuoti akivaizdžiausias grėsmes; įspėti žmogų.',
      'Datadog DI saugumui siūlo keturis sluoksnius: Agent Observability sekimą, vertinimus su Sensitive Data Scanner, AI Guard patikras vykdymo metu ir Cloud SIEM taisykles.',
      'Microsoft DI raudonoji komanda nustatė, kad nuosekliausiai išnaudojama veikiančių agentų silpnoji vieta buvo žmogaus patvirtinimo apėjimas, todėl siųskite įspėjimą, kai tvirtintojas patvirtina beveik viską.',
      'Datadog skelbia, kad Gartner ir Forrester šią platformą priskiria lyderiams; PeerSpot naudotojai ją vertina 4,3 iš 5 ir norėtų labiau nuspėjamų kainų.',
      'Langfuse ir Arize Phoenix, Datadog alternatyvos, gali veikti jūsų serveriuose, tad DI sekimo įrašai lieka įmonėje, bet jų priežiūra, atnaujinimai ir atsarginės kopijos tenka jums.',
    ],
  },
  faq: {
    heading: 'DUK',
    items: [
      {
        question: 'Ką Datadog siūlo DI saugumui?',
        answer: 'Datadog Agent Observability (anksčiau LLM Observability) seka kiekvieną LLM programos ar DI agento žingsnį. Vertinimai ir Sensitive Data Scanner pažymi rizikingus atsakymus ir užmaskuoja jautrius duomenis, AI Guard vykdymo metu tikrina užklausas, atsakymus bei įrankių iškvietimus ir grąžina sprendimą ALLOW arba DENY, o Cloud SIEM taisyklės aptinka piktnaudžiavimą Amazon Bedrock paslauga.',
      },
      {
        question: 'Kaip Datadog DI funkcijas vertina naudotojai ir analitikai?',
        answer: 'Nepriklausomų vertinimų, skirtų vien šioms funkcijoms, nedaug. Thoughtworks Technology Radar 2025 m. lapkritį priskyrė Datadog LLM Observability (dabar Agent Observability) kategorijai „Trial“, o nepriklausomo AI Guard įvertinimo 2026 m. gruodžio duomenimis neradome. Visą platformą PeerSpot atsiliepimų autoriai vertina 4,3 iš 5 (213 atsiliepimų) ir norėtų labiau nuspėjamų kainų; tais pačiais atsiliepimais remiasi ir PeerSpot DI stebėsenos (AI Observability) sprendimų reitingas, kuriame Datadog yra pirmoje vietoje. Datadog skelbia, kad 2026 m. Gartner ir Forrester pripažino bendrovę lydere. Prieš pasikliaudami AI Guard, išbandykite jį su savo srautu.',
      },
      {
        question: 'Apie ką turėtų įspėti DI sistemų stebėsena?',
        answer: 'Pradėkite nuo atakų ir duomenų nutekėjimo požymių: užblokuotų ar pažymėtų kreipinių, jautrių duomenų atsakymuose ir didelio poveikio įrankių iškvietimų be patvirtinimo įrašo. Tada pridėkite išlaidų ir kokybės signalus, pavyzdžiui, žetonų skaičiaus šuolius, agento vykdymus, pasiekusius žingsnių ribą, ir krentančius vertinimų balus. Kiekvienam įspėjimui paskirkite atsakingą asmenį.',
      },
      {
        question: 'Ar Datadog AI Guard jau visuotinai prieinamas?',
        answer: 'Taip, jūsų pačių sukurtiems agentams: visuotinį prieinamumą Datadog paskelbė 2026 m. lapkričio 2 d. Programavimo agentų, tokių kaip Claude Code, Cursor ir Codex, apsauga 2026 m. gruodžio duomenimis dar yra išankstinės peržiūros etape. Pagal numatytuosius nustatymus AI Guard veikia tik stebėjimo režimu, todėl jo sprendimus galite peržiūrėti, kol jis dar nieko neblokuoja.',
      },
      {
        question: 'Ar DI agentų stebėsenai būtinas Datadog?',
        answer: 'Ne. Datadog tinka komandoms, kurios jau jį naudoja, nes tada DI sekimo įrašai būna šalia kitų stebėsenos duomenų. Langfuse ir Arize Phoenix apima sekimą ir vertinimą, OpenLLMetry siunčia sekimo įrašus į jau naudojamus įrankius, o NVIDIA NeMo Guardrails prideda patikras vykdymo metu.',
      },
      {
        question: 'Kaip užtikrinti, kad DI stebėsenos duomenys atitiktų BDAR?',
        answer: 'Užklausas, atsakymus ir sekimo įrašus, kuriuose yra asmens duomenų, tvarkykite kaip asmens duomenis. Saugokite tik tai, ko reikia, užmaskuokite duomenis, kol jie dar nepaliko jūsų tinklo, ir nustatykite saugojimo terminus. Datadog EU1 regionas talpinamas Vokietijoje, tačiau patikrinkite kiekvieną funkciją: 2026 m. gruodžio duomenimis, AI Guard savo vertinimus atlieka JAV, nesvarbu, kurį Datadog regioną naudojate.',
      },
    ],
  },
  sources: {
    heading: 'Šaltiniai',
    items: [
      {
        title: 'Agent Observability, Datadog dokumentacija, žiūrėta 2026 m. gruodžio 18 d.',
        url: 'https://docs.datadoghq.com/llm_observability/',
      },
      {
        title: 'Terms and concepts, Agent Observability, Datadog dokumentacija, žiūrėta 2026 m. gruodžio 9 d.',
        url: 'https://docs.datadoghq.com/llm_observability/terms/',
      },
      {
        title: 'Datadog LLM Observability Is Now Generally Available to Help Businesses Monitor, Improve and Secure Generative AI Applications, Datadog pranešimas spaudai, 2024 m. birželio 26 d.',
        url: 'https://www.datadoghq.com/newsroom/press-releases/datadog-llm-observability-is-now-generally-available-to-help-businesses-monitor-improve-and-secure-generative-ai-applications/',
      },
      {
        title: 'Evaluations, Datadog dokumentacija, žiūrėta 2026 m. gruodžio 18 d.',
        url: 'https://docs.datadoghq.com/llm_observability/investigate/evaluations/',
      },
      {
        title: 'Managed evaluations, Datadog dokumentacija, žiūrėta 2026 m. gruodžio 18 d.',
        url: 'https://docs.datadoghq.com/llm_observability/investigate/evaluations/managed_evaluations/',
      },
      {
        title: 'Data security and RBAC, Agent Observability, Datadog dokumentacija, žiūrėta 2026 m. gruodžio 9 d.',
        url: 'https://docs.datadoghq.com/llm_observability/data_security_and_rbac/',
      },
      {
        title: 'AI Guard, Datadog dokumentacija, žiūrėta 2026 m. gruodžio 18 d.',
        url: 'https://docs.datadoghq.com/security/ai_guard/',
      },
      {
        title: 'AI Guard, Datadog tinklaraštis, 2026 m. vasario 3 d. (atnaujinta 2026 m. lapkričio 2 d.)',
        url: 'https://www.datadoghq.com/blog/ai-guard/',
      },
      {
        title: 'Agents make decisions at runtime: your security controls should too, Datadog tinklaraštis, 2026 m. lapkričio 2 d.',
        url: 'https://www.datadoghq.com/blog/runtime-security-for-ai-agents/',
      },
      {
        title: 'AI Guard for Security, Datadog produkto puslapis, žiūrėta 2026 m. gruodžio 18 d.',
        url: 'https://www.datadoghq.com/products/security/ai-guard/',
      },
      {
        title: 'Datadog Launches 100+ Capabilities to Help Customers Drive Autonomy and Manage Growing AI and Security Complexity, Datadog pranešimas spaudai, 2026 m. birželio 9 d.',
        url: 'https://www.datadoghq.com/newsroom/press-releases/datadog-launches-100-plus-capabilities-to-help-customers-drive-autonomy-and-manage-growing-ai-and-security-complexity/',
      },
      {
        title: 'Amazon Bedrock discovery attempt by long term access key, Datadog aptikimo taisyklė, žiūrėta 2026 m. gruodžio 9 d.',
        url: 'https://docs.datadoghq.com/security/default_rules/def-000-an8/',
      },
      {
        title: 'Amazon Bedrock activity InvokeModel multiple regions, Datadog aptikimo taisyklė, žiūrėta 2026 m. gruodžio 9 d.',
        url: 'https://docs.datadoghq.com/security/default_rules/def-000-ynk/',
      },
      {
        title: 'Datadog Named a Leader in the 2026 Gartner Magic Quadrant For Observability Platforms For Sixth Consecutive Year, Datadog pranešimas spaudai, 2026 m. liepos 15 d.',
        url: 'https://www.datadoghq.com/newsroom/press-releases/datadog-named-a-leader-in-the-2026-gartner-magic-quadrant-for-observability-platforms/',
      },
      {
        title: 'Datadog named the Company to Beat for observability platforms in 2026 Gartner AI Vendor Race report, Datadog tinklaraštis, 2026 m. rugsėjo 14 d.',
        url: 'https://www.datadoghq.com/blog/datadog-observability-platforms-gartner-ai-vendor-race-2026/',
      },
      {
        title: 'Datadog Named a Leader in AIOps Platforms Research, Datadog pranešimas spaudai, 2026 m. spalio 29 d.',
        url: 'https://www.datadoghq.com/newsroom/press-releases/datadog-named-a-leader-in-the-forrester-wave-aiops-platforms-q4-2026/',
      },
      {
        title: 'Datadog Reviews, PeerSpot, atnaujinta 2026 m. gruodžio 20 d., žiūrėta 2026 m. gruodžio 22 d.',
        url: 'https://www.peerspot.com/products/datadog-reviews',
      },
      {
        title: 'Datadog LLM Observability, Technology Radar (Trial), Thoughtworks, 2025 m. lapkričio 5 d.',
        url: 'https://www.thoughtworks.com/radar/platforms/datadog-llm-observability',
      },
      {
        title: 'Datadog sites, Datadog dokumentacija, žiūrėta 2026 m. gruodžio 18 d.',
        url: 'https://docs.datadoghq.com/getting_started/site/',
      },
      {
        title: 'Datadog Agent Observability natively supports OpenTelemetry GenAI Semantic Conventions, Datadog tinklaraštis, 2025 m. gruodžio 1 d.',
        url: 'https://www.datadoghq.com/blog/llm-otel-semantic-convention/',
      },
      {
        title: 'GenAI semantic conventions (statusas: Development), OpenTelemetry (GitHub), žiūrėta 2026 m. gruodžio 9 d.',
        url: 'https://github.com/open-telemetry/semantic-conventions-genai/tree/main/docs/gen-ai',
      },
      {
        title: 'Langfuse kodo saugykla, Langfuse (GitHub), žiūrėta 2026 m. gruodžio 9 d.',
        url: 'https://github.com/langfuse/langfuse',
      },
      {
        title: 'Langfuse licencijos failas, Langfuse (GitHub), žiūrėta 2026 m. gruodžio 9 d.',
        url: 'https://github.com/langfuse/langfuse/blob/main/LICENSE',
      },
      {
        title: 'Data Regions & Availability, Langfuse dokumentacija, žiūrėta 2026 m. gruodžio 9 d.',
        url: 'https://langfuse.com/security/data-regions',
      },
      {
        title: 'Langfuse joins ClickHouse, Langfuse tinklaraštis, 2026 m. sausio 16 d.',
        url: 'https://langfuse.com/blog/joining-clickhouse',
      },
      {
        title: 'Arize Phoenix kodo saugykla, Arize AI (GitHub), žiūrėta 2026 m. gruodžio 9 d.',
        url: 'https://github.com/Arize-ai/phoenix',
      },
      {
        title: 'Licensing FAQ, Elastic, žiūrėta 2026 m. gruodžio 9 d.',
        url: 'https://www.elastic.co/pricing/faq/licensing',
      },
      {
        title: 'OpenLLMetry kodo saugykla, Traceloop (GitHub), žiūrėta 2026 m. gruodžio 9 d.',
        url: 'https://github.com/traceloop/openllmetry',
      },
      {
        title: 'NeMo Guardrails kodo saugykla, NVIDIA (GitHub), žiūrėta 2026 m. gruodžio 9 d.',
        url: 'https://github.com/NVIDIA-NeMo/Guardrails',
      },
      {
        title: 'OWASP GenAI LLM Top 10 2026, OWASP GenAI Security Project (GitHub), žiūrėta 2026 m. gruodžio 9 d.',
        url: 'https://github.com/GenAI-Security-Project/GenAI-LLM-Top10',
      },
      {
        title: 'Continuously hardening ChatGPT Atlas against prompt injection attacks, OpenAI, 2025 m. gruodžio 22 d.',
        url: 'https://openai.com/index/hardening-atlas-against-prompt-injection',
      },
      {
        title: 'Updating the taxonomy of failure modes in agentic AI systems: What a year of red teaming taught us, Microsoft Security Blog, 2026 m. birželio 4 d.',
        url: 'https://www.microsoft.com/en-us/security/blog/2026/06/04/updating-taxonomy-failure-modes-agentic-ai-systems-year-red-teaming-taught-us/',
      },
      {
        title: 'Reglamentas (ES) 2016/679 (Bendrasis duomenų apsaugos reglamentas), 5 straipsnio 1 dalies c punktas, EUR-Lex',
        url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
      },
    ],
  },
};

export default content;
