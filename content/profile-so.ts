// What the Somali page says about me: the English page's facts, written in Somali by meaning.
import { ContactKind, IconKey, JobKind, LinkKind } from "./constants";
import {
  EMAIL,
  GITHUB_URL,
  HANDLE,
  KALSOONI_EMAIL,
  KALSOONI_STACK,
  LINKEDIN_URL,
  LOGO_FILES,
  Organisation,
  ProjectStack,
  ProjectUrl,
  SkillItems,
  X_URL,
} from "./facts";
import { profileSchema } from "./schema";

const { kalsooni, bulaal, taskplete, snu, dugsiiye, alImra } = Organisation;

const DUGSIIYE_EXERCISE = "Waxaan u dhisay layli ahaan, qaybta AI engineering ee Dugsiiye.";

export const profileSo = profileSchema.parse({
  person: {
    name: "Injineer Maxamed Axmed Yuusuf",
    alias: "Injineer Daacad",
    otherLanguageName: {
      label: "Af Ingiriisi:",
      name: "Eng. Mohamed Ahmed Yusuf (Engineer Honest)",
      code: "en",
    },
    role: "Injineer Full-Stack, AI iyo DevOps",
    city: "Muqdisho",
    country: "Soomaaliya",
    languages: [
      { label: "Soomaali (afka hooyo)", code: "so" },
      { label: "Ingiriisi", code: "en" },
    ],
    email: EMAIL,
    handle: HANDLE,
  },
  pageTitle:
    "Injineer Maxamed Axmed Yuusuf (Injineer Daacad) · Full-Stack, AI iyo DevOps · Muqdisho",
  summary:
    "Magacaygu waa Injineer Maxamed Axmed Yuusuf (Injineer Daacad). Waxaan ahay injineer Full-Stack, AI iyo DevOps ah oo ku nool Muqdisho, Soomaaliya. Waxaan aasaasay Kalsooni ICT Solutions, waxaanan dhisaa nidaamyada ERP iyo app-yada web iyo mobile ee isticmaala. Af Ingiriisi: Eng. Mohamed Ahmed Yusuf (Engineer Honest).",
  intro: [
    "Waxaan dhisaa software ganacsi: nidaamyada ERP, API-yada ka dambeeya, iyo app-yada web iyo mobile ee isticmaala. Luqadaha aan ku shaqeeyo waa Python (Flask) iyo TypeScript (MERN stack, Next.js iyo React Native). Shaqadayda badankeedu waa back end-ka: xisaabaadka, maamulka shaqaalaha, warbixinnada, REST API-yada, lacag bixinta iyo amniga.",
    `Waxaan injineer full-stack iyo DevOps ka ahay ${bulaal.name}. Waxaan aasaasay ${kalsooni.name} si aan u dhiso Kalsooni, ERP ganacsiyada Soomaaliya loo iibiyo qaab subscription ah. Intaas ka hor, sannad iyo bar ayaan ${taskplete.name} uga shaqeeyay InfinitiERP. Waxaan ahaa horumariyaha ugu weyn ee nidaamyadiisa diyaaradaha iyo wakaaladaha safarka.`,
  ],
  now: [`Aasaasaha, ${kalsooni.name}`, `Injineer Full-Stack iyo DevOps, ${bulaal.name}`],
  openTo:
    "Waxaan diyaar u ahay shaqo ku saabsan nidaamyada ERP, SaaS, iyo app-yada full-stack ama AI.",
  kalsooni: {
    company: kalsooni.name,
    role: "Aasaasaha",
    period: "Nofembar 2026 – hadda",
    about:
      "Kalsooni waa ERP ganacsiyada Soomaaliya loo iibiyo qaab subscription ah. Marka hore wuxuu leeyahay xisaabaadka, kaydka alaabta, iibka iyo iibsiga. Kadib waxaa lagu darayaa POS, shaqaalaha iyo mushaharka, iyo hantida go'an.",
    facts: [
      {
        label: "Lacag bixinta",
        value:
          "Caddaan, bangi iyo lacagta mobile-ka. Mid kasta lambarka macaamilka (transaction ID) ayaa lala qoraa.",
      },
      { label: "Lacagaha", value: "USD, SOS iyo SLSH" },
      { label: "Luqadaha", value: "Ingiriisi iyo Soomaali" },
    ],
    status: "Waa la dhisayaa",
    progress:
      "Naqshaddiisa iyo dukumentiyadiisu waa diyaar, in ka badan 270 go'aan oo naqshadeed ayaana la diiwaangeliyay. Hadda waxaan dhisayaa nuqulka koowaad: ERP-ga, Console-ka aan shirkadda ka maamulno, iyo website-yada. Goor dambe waxaa iman doona app mobile oo Expo ku dhisan.",
    stack: KALSOONI_STACK,
    stackNote:
      "Macmiil kastaa wuxuu helaa database PostgreSQL u gaar ah. Server-yadu waxay ku yaallaan Contabo. Markii hore diyaarinta server-ka waxaan u qoray code ahaan, anigoo adeegsanaya OpenTofu, cloud-init iyo Ansible. Kadib waxaan ku beddelay hal Docker Compose oo Nginx ka dambeeya, kaas oo koox yar si fudud u maamuli karto.",
    website: { label: kalsooni.domain, href: kalsooni.url, isLive: kalsooni.isLive },
  },
  experience: [
    {
      kind: JobKind.founder,
      company: kalsooni.name,
      role: "Aasaasaha",
      period: "Nofembar 2026 – hadda",
      terms: "Shaqo gaar ah · Xafiis iyo guri",
      isCurrent: true,
      logo: { ...LOGO_FILES.kalsooni, alt: kalsooni.name },
      summary:
        "Shirkadda waxaan u aasaasay inaan dhiso Kalsooni, ERP-ga kor ku xusan. Waxaan naqshadeeyay dhismihiisa, waxaan sameeyay brand kit dhammaystiran, waxaanan diyaariyay dukumentiyada sharciga: shuruudaha adeegga, siyaasadda asturnaanta, SLA, heshiiska ka shaqaynta xogta iyo qandaraasyada.",
    },
    {
      kind: JobKind.employee,
      company: bulaal.name,
      role: "Injineer Full-Stack iyo DevOps",
      period: "Nofembar 2026 – hadda",
      terms: "Waqti buuxa · Xafiis iyo guri",
      isCurrent: true,
      logo: { ...LOGO_FILES.bulaal, alt: bulaal.name },
      summary:
        "Shirkad la-talin software ah oo Muqdisho ku taal. Waxaan dhisaa oo dayactiraa nidaamyadeeda ERP, waxaanan masuul ka ahay deployment-ka iyo server-yada. Waxaan dhisay MCP server u oggolaanaya kaaliyeyaasha AI sida Claude iyo ChatGPT inay si ammaan ah ula shaqeeyaan ERP-ga. Wuxuu leeyahay OAuth login, qof kastana wuxuu helaa awoodda doorkiisa.",
    },
    {
      kind: JobKind.employee,
      company: taskplete.name,
      role: "Horumariye Full-Stack, InfinitiERP",
      period: "Maajo 2025 – Oktoobar 2026",
      terms: "Tababarte Maajo – Oktoobar 2025, kadib waqti buuxa · Xafiis iyo guri",
      isCurrent: false,
      logo: { ...LOGO_FILES.taskplete, alt: taskplete.name },
      summary:
        "InfinitiERP waa ERP lagu dhisay Flask iyo PostgreSQL. Waxaa isticmaala shirkadaha diyaaradaha, wakaaladaha safarka, machadyada waxbarashada iyo ganacsiyo kale. Waxaan ku biiray tababarte ahaan Maajo 2025, kadibna waqti buuxa ayaan ka shaqeeyay Nofembar 2025 ilaa Oktoobar 2026. Waxaan sameeyay in ka badan 1,800 commit oo ku kala baahsan 14 ka mid ah repository-yadiisa. Waxaa ka mid ah 647 ee EDU, 534 ee core-ka la wadaago, 277 ee AMS iyo 207 ee TAMS.",
      highlights: [
        {
          name: "AMS (diyaaradaha)",
          icon: IconKey.plane,
          text: "Horumariyaha ugu weyn. Jadwalka duullimaadyada, qiimaha tigidhada, ballansashada, daabacaadda tigidhada, lacag celinta iyo liiska rakaabka duullimaadka. REST API nuqullo (versions) iyo Swagger docs leh, oo loo sameeyay app-ka ballansashada ee mobile-ka. Waxaa ku jira raadinta duullimaadyada iyo lacag celinta.",
        },
        {
          name: "TAMS (wakaaladaha safarka)",
          icon: IconKey.ticketsPlane,
          text: "Horumariyaha ugu weyn. Goynta tigidhada, ka shaqaynta fiisaha, liiska rakaabka duullimaadka, xamuulka oo wararkiisa af Soomaali lagu diro WhatsApp, iyo qaansheegadaha iibka iyo iibsiga.",
        },
        {
          name: "EDU (waxbarashada)",
          icon: IconKey.graduationCap,
          text: "Inta badan anigaa dhisay. Bogga dadweynaha ee codsiga waxbarashada, fiiska iyo rasiidhada, soo gelinta natiijooyinka, transcript-yada, shahaadooyin lambar leh iyo kaararka clearance-ka.",
        },
        {
          name: "Core-ka la wadaago",
          icon: IconKey.layers,
          text: "Waxaa isticmaala nidaamyada oo dhan. Xarumaha kharashka (cost centres), VAT, oggolaanshaha lacag bixinta, soo gelinta macaamilka bangiga oo la hubiyo kuwa soo noqnoqda, warbixinnada write-off, diiwaanka shaqaalaha, warbixinnada imaanshaha, iyo foomamka shaqo bilowga iyo shaqo ka joojinta. Sidoo kale waxaan ku xiray adeegga lacag bixinta ee WaafiPay, waxaanan ku daray tarjumaadda Ingiriisiga iyo Soomaaliga.",
        },
        {
          name: "Amniga",
          icon: IconKey.shield,
          text: "2FA/OTP, ku qasbidda beddelka furaha sirta, rate limiting, reCAPTCHA, diiwaanka soo gelidda iyo xannibaadda IP. Sidoo kale waxaan xiray dalool amni oo open-redirect ah.",
        },
        {
          name: "Kaydka iyo deployment-ka",
          icon: IconKey.server,
          text: "Kayd server ilaa server ah iyo kayd cloud drive ah, iyo script-yada deployment-ka ee website-yada macaamiisha.",
        },
      ],
    },
    {
      kind: JobKind.intern,
      company: snu.somaliName,
      role: "Tababarte Horumarinta Software, Qaybta Software-ka ee ICT",
      period: "Febraayo 2026 – Ogosto 2026",
      terms: "Tababar · Xafiis iyo guri",
      isCurrent: false,
      logo: { ...LOGO_FILES.snu, alt: snu.somaliName },
      summary:
        "Anigoo la kormeerayo, waxaan ka shaqeeyay nidaamka waxbarashada ee jaamacadda, oo lagu dhisay Flask iyo PostgreSQL. Waxaan sameeyay in ka badan 100 commit. Shaqadayda ugu weyn waxay ahayd habka oggolaanshaha natiijooyinka, si kulliyad kastaa u oggolaato oo u daabacdo natiijooyinka ardaydeeda oo keliya. Sidoo kale waxaan tijaabiyay isbeddellada, waxaan qoray dukumentiyada qaybihii aan ka shaqeeyay, waxaanan ka caawiyay hubinta joogtada ah ee Linux iyo deployment-ka Contabo.",
    },
  ],
  projects: [
    {
      name: "Online Voting System",
      icon: IconKey.vote,
      summary:
        "Nidaam doorasho oo jaamacadaha loogu talagalay. Wuxuu leeyahay dashboard maamul, app mobile oo ardaydu ku codeeyaan iyo API ay labadaas wadaagaan.",
      points: [
        "Arday kastaa doorasho kasta hal mar oo keliya ayuu ku codeyn karaa. Xadkaas waxaa ilaaliya database-ka laftiisa.",
        "Natiijooyinku waxay si toos ah ugu cusboonaadaan Socket.IO.",
        "Kaaliye AI ah oo ku jira app-ka ardayda ayaa marka hore ka jawaaba jawaabo hore loo diyaariyay iyo kuwo doorashadaas gaar u ah. Haddii uusan halkaas jawaab ka helin, wuxuu u gudbaa Gemini, isagoo leh cache iyo xad maalinle ah.",
        "Saddex nooc oo isticmaale ayaa jira, mid kastaa awood u gaar ah ayuu leeyahay.",
        "Wuxuu ku shaqeeyaa Vercel, isagoo Cloudflare ka dambeeya.",
      ],
      isSmall: false,
      stack: ProjectStack.ovs,
      links: [
        { kind: LinkKind.code, label: "Code-ka", href: ProjectUrl.ovsCode },
        { kind: LinkKind.live, label: "Dashboard-ka maamulka", href: ProjectUrl.ovsAdmin },
        { kind: LinkKind.live, label: "App-ka ardayda (web)", href: ProjectUrl.ovsStudents },
      ],
    },
    {
      name: "SITS",
      icon: IconKey.bus,
      summary:
        "Somali Intercity Transport System, oo lagu ballansado kuraasta basaska iyo xamuulka u dhexeeya magaalooyinka. Wuxuu ku shaqeeyaa Vercel.",
      points: [
        "Magaalooyinka, saldhigyada, waddooyinka iyo gaadiidka hal meel ayaa laga maamulaa.",
        "Ballansashada rakaabka iyo xamuulka, iyo lacag bixinta, hal nidaam ayay ku socdaan.",
        "Super Admin, Admin iyo User mid kastaa dashboard ayuu leeyahay. Doorarka waxaa database-ka ku ilaaliya Supabase Row Level Security.",
      ],
      isSmall: true,
      stack: ProjectStack.sits,
      links: [
        { kind: LinkKind.code, label: "Code-ka", href: ProjectUrl.sitsCode },
        { kind: LinkKind.live, label: "Website-ka", href: ProjectUrl.sitsLive },
      ],
    },
    {
      name: "Livestock Doctor",
      icon: IconKey.heartPulse,
      summary: `Chatbot RAG ah oo xoolo-dhaqatada siiya talo ku saabsan caafimaadka xoolaha. ${DUGSIIYE_EXERCISE}`,
      points: [
        "Wuxuu ka jawaabaa xog la soo xulay oo ku saabsan 22 cudur oo ku dhaca geela, riyaha, idaha iyo lo'da, halkii uu moodelka oo keliya ku tiirsanaan lahaa.",
        "Cudurka ugu dhow wuxuu ku helaa Gemini embeddings iyo cosine similarity.",
        "Sawir ayuu aqbalaa, wuxuu ku jawaabaa af Soomaali ama Ingiriisi, xaaladaha degdegga ahna wuxuu u diraa dhakhtarka xoolaha ee ugu dhow.",
      ],
      isSmall: true,
      stack: ProjectStack.livestockDoctor,
      links: [{ kind: LinkKind.code, label: "Code-ka", href: ProjectUrl.livestockDoctorCode }],
    },
    {
      name: "Price Agent",
      icon: IconKey.tag,
      summary: `Agent isbarbardhiga qiimaha alaabta, oo hela iibiyeyaal dhab ah iyo qiimahooda. ${DUGSIIYE_EXERCISE}`,
      points: [
        "Wuxuu adeegsadaa pipeline multi-agent ah oo lix marxaladood leh.",
        "Marxaladuhu waa fahamka alaabta, raadinta, hubinta, isku-aadinta, isku-habaynta iyo kala-horreysiinta.",
        "Natiijo kasta waxaa lagu hubiyaa bog web oo dhab ah ka hor inta aan la muujin, si loo yareeyo iibiyeyaal iyo qiimayaal aan jirin.",
      ],
      isSmall: true,
      stack: ProjectStack.priceAgent,
      links: [{ kind: LinkKind.code, label: "Code-ka", href: ProjectUrl.priceAgentCode }],
    },
  ],
  skills: [
    {
      name: "Luqadaha barnaamijka",
      icon: IconKey.code,
      items: SkillItems.programmingLanguages,
    },
    { name: "Back end", icon: IconKey.server, items: SkillItems.backEnd },
    { name: "Front end", icon: IconKey.layout, items: SkillItems.frontEnd },
    { name: "Mobile", icon: IconKey.smartphone, items: SkillItems.mobile },
    { name: "Database-yada", icon: IconKey.database, items: SkillItems.databases },
    { name: "AI", icon: IconKey.sparkles, items: SkillItems.ai },
    { name: "DevOps", icon: IconKey.cloud, items: SkillItems.devOps },
    { name: "Amniga", icon: IconKey.shield, items: SkillItems.security },
    { name: "Isku-xirka adeegyada", icon: IconKey.plug, items: SkillItems.integrations },
  ],
  education: [
    {
      title: "BSc Computer Science",
      icon: IconKey.school,
      school: snu.somaliName,
      logo: { ...LOGO_FILES.snu, alt: snu.somaliName },
      details: "Muqdisho",
      period: "Sebtembar 2021 – Febraayo 2026",
      isFinished: true,
      notes:
        "Waxaan Computer Science ku bartay Jaamacadda Ummadda Soomaaliyeed, waxaanan ka qalin-jebiyay shahaadada BSc. Sannadkii 2026 waxaan sidoo kale tababar ka qaatay Qaybta Software-ka ee ICT.",
    },
    {
      title: "Barnaamijka Full-Stack iyo AI Engineering",
      icon: IconKey.bookOpen,
      school: dugsiiye.name,
      logo: { ...LOGO_FILES.dugsiiye, alt: dugsiiye.name },
      details: "Online, barnaamij laba sano ah",
      period: "Maarso 2025 – Febraayo 2027",
      isFinished: false,
      notes:
        "Waxaan dhammeeyay koorsooyinka oo dhan iyo layliyada ay macallimiintu dib u eegeen, qaybta full-stack iyo qaybta AI engineering labadaba. Shahaadada waa la sugayaa.",
      topics: [
        "HTML",
        "CSS",
        "Tailwind",
        "JavaScript",
        "TypeScript",
        "React",
        "SQL",
        "MongoDB",
        "Node.js",
        "Express",
        "MERN",
        "Next.js",
        "React Native",
        "Docker",
        "VPS deployment",
        "SaaS engineering",
        "LLM apps",
        "RAG",
        "Multi-agent systems",
        "Claude Code",
      ],
    },
    {
      title: "Dugsiga sare",
      icon: IconKey.school,
      school: alImra.name,
      logo: { ...LOGO_FILES.alImra, alt: alImra.name },
      details: "Hodan, Muqdisho",
      period: "2021",
      isFinished: true,
      notes:
        "Waxaan dugsiga sare ka dhammeeyay Al-Imra sannadkii 2021. Dugsigu wuxuu i siiyay shahaado sharaf, maadaama aan ahaa kan ugu fiican fasalka.",
    },
  ],
  awards: [
    {
      title: "Deeqda waxbarasho ee Dugsiiye",
      icon: IconKey.medal,
      issuer: dugsiiye.name,
      logo: { ...LOGO_FILES.dugsiiye, alt: dugsiiye.name },
      issueDate: "Maarso 2025",
      notes:
        "Waxaan ka mid ahaa lixda ku guulaystay deeqda waxbarasho ee Dugsiiye 2025. Sannadkaas waxaan bilaabay barnaamijkooda laba sano ah ee Full-Stack iyo AI Engineering.",
    },
    {
      title: "Shahaadada dhammaystirka tababarka",
      icon: IconKey.badgeCheck,
      issuer: taskplete.name,
      logo: { ...LOGO_FILES.taskplete, alt: taskplete.name },
      issueDate: "Oktoobar 2025",
      notes:
        "Waxaa la i siiyay lixdii bilood ee aan Taskplete tababarte ka ahaa, Maajo ilaa Oktoobar 2025. Waxaan ahaa horumariye Full-Stack, front end iyo back end.",
    },
    {
      title: "Shahaado sharaf",
      icon: IconKey.award,
      issuer: alImra.name,
      logo: { ...LOGO_FILES.alImra, alt: alImra.name },
      issueDate: "2021",
      notes:
        "Dugsiga Al-Imra ayaa shahaadadan i siiyay sannadkii 2021, sannadkii aan dugsiga sare dhammeeyay, maadaama aan ahaa kan ugu fiican fasalka.",
    },
  ],
  contacts: [
    { kind: ContactKind.email, label: "Iimayl", value: EMAIL, href: `mailto:${EMAIL}` },
    {
      kind: ContactKind.linkedIn,
      label: "LinkedIn",
      value: "linkedin.com/in/injineerdaacad",
      href: LINKEDIN_URL,
    },
    {
      kind: ContactKind.gitHub,
      label: "GitHub",
      value: "github.com/injineerdaacad",
      href: GITHUB_URL,
    },
    { kind: ContactKind.x, label: "X", value: `@${HANDLE}`, href: X_URL },
    {
      kind: ContactKind.kalsooniEmail,
      label: "Iimaylka Kalsooni",
      value: KALSOONI_EMAIL,
      href: `mailto:${KALSOONI_EMAIL}`,
    },
  ],
  siteSource: `${GITHUB_URL}/injineerdaacad.github.io`,
});
