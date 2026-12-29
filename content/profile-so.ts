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
  SITE_EMAIL,
  SkillItems,
  X_URL,
} from "./facts";
import { profileSchema } from "./schema";

const { kalsooni, bulaal, taskplete, snu, dugsiiye, alImra } = Organisation;

const DUGSIIYE_EXERCISE = "Waa layli AI engineering ee Dugsiiye.";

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
      { label: "Soomaali (af hooyo)", code: "so" },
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
    `Waxaan injineer full-stack, AI iyo DevOps ka ahay ${bulaal.name}. Waxaan aasaasay ${kalsooni.name} si aan u dhiso Kalsooni, ERP ganacsiyada Soomaaliya loo iibiyo qaab subscription ah. Intaas ka hor, sannad iyo bar ayaan ${taskplete.name} uga shaqeeyay InfinitiERP. Waxaan ahaa horumariyaha ugu weyn ee nidaamyadiisa diyaaradaha iyo wakaaladaha safarka.`,
  ],
  now: [`Aasaasaha ${kalsooni.name}`, `Injineer Full-Stack, AI iyo DevOps, ${bulaal.name}`],
  openTo:
    "Waxaan diyaar u ahay shaqo fog ama xafiis ah, oo ku saabsan nidaamyada ERP, barnaamijyada SaaS, iyo app-yada full-stack ama AI.",
  kalsooni: {
    company: kalsooni.name,
    logo: { ...LOGO_FILES.kalsooni, alt: kalsooni.name },
    role: "Aasaasaha",
    place: "Taleex, Hodan, Muqdisho",
    period: "Nof 2026 – hadda",
    about: `Waxaan aasaasay ${kalsooni.name} si aan u dhiso Kalsooni, ERP ganacsiyada Soomaaliya loo iibiyo qaab subscription ah. Marka hore wuxuu leeyahay xisaabaadka, kaydka alaabta, iibka iyo iibsiga. Kadib waxaa lagu darayaa POS, shaqaalaha iyo mushaharka, iyo hantida go'an.`,
    facts: [
      {
        label: "Lacag bixinta",
        value:
          "Lacag caddaan, bangi iyo lacagta moobaylka, mid walba lambarka macaamilkeeda ayaa lagu qoraa",
      },
      { label: "Lacagaha", value: "USD, SOS iyo SLSH" },
      { label: "Luqadaha", value: "Ingiriisi iyo Soomaali" },
    ],
    status: "Waa la dhisayaa",
    progress:
      "Hadda waxaan dhisayaa nuqulka koowaad: ERP-ga, Console-ka aan shirkadda ka maamulno, iyo website-yada. Goor dambe waxaa iman doona app mobile oo Expo ku dhisan.",
    stack: KALSOONI_STACK,
    stackNote:
      "Next.js, TypeScript, PostgreSQL, Prisma, Better Auth, Redis, BullMQ, Bun, iyo Docker Compose oo Nginx ka dambeeya, kuna yaal Contabo. Macmiil kastaa wuxuu leeyahay database PostgreSQL u gaar ah. Markii hore diyaarinta server-ka waxaan u qoray code, anigoo adeegsanaya OpenTofu, cloud-init iyo Ansible. Kadib waxaan u beddelay hal Docker Compose, oo koox yari si fudud u maamuli karto.",
    website: { label: kalsooni.domain, href: kalsooni.url, isLive: kalsooni.isLive },
  },
  experience: [
    {
      kind: JobKind.founder,
      company: kalsooni.name,
      role: "Aasaasaha",
      period: "Nof 2026 – hadda",
      terms: "Shaqo gaar ah · Xafiis iyo guri",
      isCurrent: true,
      logo: { ...LOGO_FILES.kalsooni, alt: kalsooni.name },
      summary:
        "Waxaan naqshadeeyay dhismaha nidaamka. In ka badan 280 go'aan oo naqshadeed ayaan diiwaangeliyay. Waxaan sameeyay brand kit dhammaystiran. Sidoo kale waxaan qoray qabyada dukumentiyada sharciga: shuruudaha adeegga, siyaasadda asturnaanta, SLA-da, heshiiska habaynta xogta iyo qandaraasyada.",
    },
    {
      kind: JobKind.employee,
      company: bulaal.name,
      role: "Injineer Full-Stack, AI iyo DevOps",
      period: "Nof 2026 – hadda",
      terms: "Waqti buuxa · Xafiis iyo guri",
      isCurrent: true,
      logo: { ...LOGO_FILES.bulaal, alt: bulaal.name },
      summary:
        "Bulaal Consultancy waa shirkad la-talin software oo Muqdisho ku taal. Nidaamyadeeda ERP ayaan dhisaa oo dayactiraa, waxaanan maamulaa deployment-ka iyo server-yada. Waxaan dhisay MCP server u oggolaanaya kaaliyeyaasha AI sida Claude iyo ChatGPT inay si ammaan ah ula shaqeeyaan ERP-ga. Gelitaanku waa OAuth, qof walbana wuxuu helaa oo keliya waxa doorkiisu u oggol yahay.",
    },
    {
      kind: JobKind.employee,
      company: taskplete.name,
      role: "Horumariye Full-Stack iyo DevOps, InfinitiERP",
      period: "May 2025 – Okt 2026",
      terms: "Tababarte, kadib waqti buuxa · Xafiis iyo guri",
      isCurrent: false,
      logo: { ...LOGO_FILES.taskplete, alt: taskplete.name },
      summary:
        "Waxaan ka shaqeeyay InfinitiERP, ERP lagu dhisay Flask iyo PostgreSQL. Waxaa isticmaala shirkadaha diyaaradaha, wakaaladaha safarka, machadyada waxbarashada iyo ganacsiyo kale. Waxaan ku biiray tababarte ahaan Maajo 2025. Waqti buuxa ayaan ka shaqeeyay Nofembar 2025 ilaa Oktoobar 2026. Waxaan sameeyay in ka badan 1,800 commit oo ku kala jira 14 ka mid ah repository-yadiisa.",
      highlights: [
        {
          name: "AMS (diyaaradaha)",
          icon: IconKey.plane,
          commits: 277,
          text: "Horumariyaha ugu weyn ayaan ahaa. Jadwalka duullimaadyada, qiimaha tigidhada, ballansashada, daabacaadda tigidhada, lacag celinta iyo liiska rakaabka duullimaadka. Sidoo kale REST API nuqullo (versions) iyo Swagger docs leh, oo loo sameeyay app-ka ballansashada ee moobaylka.",
        },
        {
          name: "TAMS (wakaaladaha safarka)",
          icon: IconKey.ticketsPlane,
          commits: 207,
          text: "Horumariyaha ugu weyn ayaan ahaa. Goynta tigidhada, ka shaqaynta fiisaha, liiska rakaabka duullimaadka, xamuulka oo wararkiisa af Soomaali lagu diro WhatsApp, iyo qaansheegadaha iibka iyo iibsiga.",
        },
        {
          name: "EDU (waxbarashada)",
          icon: IconKey.graduationCap,
          commits: 647,
          text: "Inta badan anigaa dhisay. Bogga dadweynaha ee codsiga waxbarashada, fiiska iyo rasiidhada, soo gelinta natiijooyinka, transcript-yada, shahaadooyin lambar leh iyo kaararka clearance-ka.",
        },
        {
          name: "Core-ka la wadaago",
          icon: IconKey.layers,
          commits: 534,
          text: "Xarumaha kharashka (cost centres), VAT, oggolaanshaha lacag bixinta, soo gelinta macaamilka bangiga oo la hubiyo kuwa soo noqnoqda, warbixinnada write-off, diiwaanka shaqaalaha, warbixinnada imaanshaha, foomamka shaqo bilowga iyo shaqo ka joojinta, adeegga lacag bixinta ee WaafiPay, iyo tarjumaadda Ingiriisiga iyo Soomaaliga.",
        },
        {
          name: "Amniga",
          icon: IconKey.shield,
          text: "MFA/OTP, ku qasbidda beddelka furaha sirta, rate limiting, reCAPTCHA, diiwaanka soo gelidda iyo xannibaadda IP. Sidoo kale waxaan xiray dalool amni oo open-redirect ah.",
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
      period: "Feb 2026 – Ogs 2026",
      terms: "Tababar · Xafiis iyo guri",
      isCurrent: false,
      logo: { ...LOGO_FILES.snu, alt: snu.somaliName },
      summary:
        "Waxaan ka shaqeeyay nidaamka waxbarashada jaamacadda (Flask iyo PostgreSQL), anigoo la i hagayo. Waxaan sameeyay in ka badan 100 commit. Shaqadayda ugu weyn waxay ahayd habka oggolaanshaha natiijooyinka. Kulliyad kastaa waxay oggolaataa oo daabacdaa natiijooyinka ardaydeeda oo keliya. Sidoo kale waxaan tijaabiyay isbeddellada, waxaan qoray dukumentiyada qaybaha aan ka shaqeeyay, waxaanan ka caawiyay hubinta joogtada ah ee Linux iyo deployment-ka Contabo.",
    },
  ],
  projects: [
    {
      name: "Online Voting System",
      icon: IconKey.vote,
      summary: `Nidaam doorasho oo loogu talagalay ${snu.somaliName}. Wuxuu leeyahay dashboard maamul, app mobile oo ardayda u gaar ah, iyo hal API oo labadaba ka dambeeya.`,
      points: [
        "Database-ka laftiisa ayaa hubiya in arday kastaa doorasho kasta hal mar oo keliya ku codeeyo.",
        "Natiijooyinku waxay si toos ah ugu cusboonaadaan Socket.IO.",
        "App-ka ardayda waxaa ku jira kaaliye doorasho oo AI ah. Marka hore wuxuu ka jawaabaa jawaabo diyaarsan iyo kuwo doorashadaas u gaar ah. Kadib wuxuu weydiiyaa Gemini, isagoo leh cache iyo xad maalinle ah.",
        "Saddex door oo isticmaale ayaa jira, mid kastaa awood u gaar ah ayuu leeyahay. Wuxuu ku shaqeeyaa Vercel, isagoo Cloudflare ka dambeeya.",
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
        "Nidaam ballansasho bas oo loogu talagalay waddooyinka, rakaabka iyo xamuulka, oo leh saddex dashboard oo door kasta u gaar ah. Wuxuu ku shaqeeyaa Vercel.",
      points: [
        "Magaalooyinka, saldhigyada, waddooyinka iyo gaadiidka hal meel ayuu ku maamulaa.",
        "Ballansashada rakaabka, ballansashada xamuulka iyo lacag bixintu hal nidaam ayay wadaagaan.",
        "Awoodda door kasta waxaa database-ka dhexdiisa ku ilaaliya Supabase Row Level Security.",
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
      summary: `Chatbot RAG ah oo xoolo-dhaqatada kula taliya caafimaadka xoolaha, af Soomaali ama Ingiriisi. ${DUGSIIYE_EXERCISE}`,
      points: [
        "Wuxuu ka jawaabaa kayd aqooneed oo leh 22 cudur oo ku dhaca geela, riyaha, idaha iyo lo'da. Kuma tiirsana model-ka oo keliya.",
        "Gemini embeddings iyo cosine similarity ayaa hela cudurka ugu shabbaha.",
        "Sawirro ayuu aqbalaa, xaaladaha degdegga ahna wuxuu u tilmaamaa dhakhtarka xoolaha ee ugu dhow.",
      ],
      isSmall: true,
      stack: ProjectStack.livestockDoctor,
      links: [{ kind: LinkKind.code, label: "Code-ka", href: ProjectUrl.livestockDoctorCode }],
    },
    {
      name: "Price Agent",
      icon: IconKey.tag,
      summary: `Agent isbarbardhiga qiimaha, oo hela iibiyeyaal dhab ah iyo qiimahooda. ${DUGSIIYE_EXERCISE}`,
      points: [
        "Pipeline multi-agent ah ayaa ku shaqeeya lix marxaladood: fahan, raadin, hubin, isku-aadin, habayn iyo kala-horreysiin.",
        "Natiijo kasta bog web oo dhab ah ayuu ku hubiyaa intuusan muujin. Sidaas darteed ma sameeyo iibiyeyaal ama qiimo aan jirin.",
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
    { name: "Moobayl", icon: IconKey.smartphone, items: SkillItems.mobile },
    { name: "Database-yada", icon: IconKey.database, items: SkillItems.databases },
    { name: "AI", icon: IconKey.sparkles, items: SkillItems.ai },
    { name: "DevOps", icon: IconKey.cloud, items: SkillItems.devOps },
    { name: "Amniga", icon: IconKey.shield, items: SkillItems.security },
    { name: "Isku-xirka adeegyada", icon: IconKey.plug, items: SkillItems.integrations },
  ],
  education: [
    {
      title: "Full-Stack iyo AI Engineering",
      icon: IconKey.bookOpen,
      school: dugsiiye.name,
      logo: { ...LOGO_FILES.dugsiiye, alt: dugsiiye.name },
      details: "Online",
      period: "Mar 2025 – Feb 2027",
      isFinished: false,
      notes:
        "Koorsooyinka oo dhan iyo layliyada mentor-ku hubiyay waan dhammeeyay. Shahaadada waa la sugayaa. Waxaa ku jiray HTML, CSS, Tailwind, JavaScript, TypeScript, React, SQL iyo MongoDB, Node.js iyo Express, MERN, Next.js, React Native, Docker iyo deployment-ka VPS, SaaS engineering, iyo AI engineering (app-yada LLM, RAG, nidaamyada multi-agent iyo agentic coding oo Claude Code lagu sameeyo).",
    },
    {
      title: "BSc Computer Science",
      icon: IconKey.school,
      school: snu.somaliName,
      logo: { ...LOGO_FILES.snu, alt: snu.somaliName },
      details: "Muqdisho",
      period: "Seb 2021 – Feb 2026",
      isFinished: true,
      notes:
        "Waxaan qalin-jebiyay Febraayo 2026. Kadib tababar ayaan ka qaatay Qaybta Software-ka ee ICT ee jaamacadda.",
    },
    {
      title: "Dugsiga hoose dhexe iyo sare",
      icon: IconKey.school,
      school: alImra.name,
      logo: { ...LOGO_FILES.alImra, alt: alImra.name },
      details: "Taleex, Hodan, Muqdisho",
      period: "Ogs 2013 – Jun 2021",
      isFinished: true,
      notes:
        "Siddeed sano ayaan halkan wax ku bartay. Sannadkii ugu dambeeyay, 2020–2021, waxaa la ii magacaabay kaabaha fasalka ugu fiican.",
    },
  ],
  awards: [
    {
      title: "Warqadda khibradda tababarka",
      icon: IconKey.graduationCap,
      issuer: snu.name,
      logo: { ...LOGO_FILES.snu, alt: snu.name },
      issueDate: "Nof 2026",
      notes:
        "Agaasimaha HR-ka ee SNU ayaa u saxiixay tababarkayga. Waa Febraayo ilaa Ogosto 2026, Qaybta Software-ka ee ICT.",
    },
    {
      title: "Shahaadada tababarka",
      icon: IconKey.badgeCheck,
      issuer: taskplete.name,
      logo: { ...LOGO_FILES.taskplete, alt: taskplete.name },
      issueDate: "Okt 2025",
      notes:
        "Waxaa la i siiyay lixdii bilood ee aan tababarte Full-Stack ahaa. Tababarku wuxuu socday Maajo ilaa Oktoobar 2025.",
    },
    {
      title: "Deeqda waxbarasho ee Dugsiiye",
      icon: IconKey.medal,
      issuer: dugsiiye.name,
      logo: { ...LOGO_FILES.dugsiiye, alt: dugsiiye.name },
      issueDate: "Mar 2025",
      notes:
        "Waxaan ka mid ahaa lixdii ku guulaystay deeqda 2025. Waxay i gelisay barnaamijka laba sano ee Full-Stack iyo AI.",
    },
    {
      title: "Shahaado sharaf",
      icon: IconKey.award,
      issuer: alImra.name,
      logo: { ...LOGO_FILES.alImra, alt: alImra.name },
      issueDate: "May 2021",
      notes:
        "Al-Imra ayaa i siisay, anigoo ahaa kaabaha fasalka ugu fiican. Waxay ahayd 2020–2021, sannadkii ugu dambeeyay ee dugsiga.",
    },
  ],
  contacts: [
    {
      kind: ContactKind.siteEmail,
      label: "Iimaylka website-ka",
      value: SITE_EMAIL,
      href: `mailto:${SITE_EMAIL}`,
    },
    { kind: ContactKind.email, label: "Iimayl", value: EMAIL, href: `mailto:${EMAIL}` },
    {
      kind: ContactKind.kalsooniEmail,
      label: "Iimaylka Kalsooni",
      value: KALSOONI_EMAIL,
      href: `mailto:${KALSOONI_EMAIL}`,
    },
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
  ],
  siteSource: `${GITHUB_URL}/injineerdaacad.github.io`,
});
