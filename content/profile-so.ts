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
    `Waxaan aasaasay ${kalsooni.name} si aan u dhiso Kalsooni, ERP ganacsiyada Soomaaliya loo iibiyo qaab subscription ah. Sidoo kale waxaan injineer full-stack, AI iyo DevOps ka ahay ${bulaal.name}. Intaas ka hor, sannad iyo bar ayaan ${taskplete.name} uga shaqeeyay InfinitiERP. Waxaan ahaa horumariyaha ugu weyn ee nidaamyadiisa diyaaradaha iyo wakaaladaha safarka.`,
  ],
  now: [`Aasaasaha ${kalsooni.name}`, `Injineer Full-Stack, AI iyo DevOps, ${bulaal.name}`],
  openTo: "Waxaan diyaar u ahay shaqo ERP, SaaS iyo app-yada full-stack ama AI, fog ama xafiis.",
  kalsooni: {
    company: kalsooni.name,
    logo: { ...LOGO_FILES.kalsooni, alt: kalsooni.name },
    role: "Aasaasaha",
    place: "Taleex, Hodan, Muqdisho",
    period: "Nof 2026 – hadda",
    about:
      "Kalsooni waa ERP ganacsiyada Soomaaliya loo iibiyo qaab subscription ah. Marka hore wuxuu leeyahay xisaabaadka, kaydka alaabta, iibka iyo iibsiga. Kadib waxaa lagu darayaa POS, shaqaalaha iyo mushaharka, iyo hantida go'an.",
    facts: [
      {
        label: "Lacag bixinta",
        value:
          "Lacag caddaan, bangi iyo lacagta mobile-ka, mid walba lambarka macaamilkeeda ayaa lagu qoraa",
      },
      { label: "Lacagaha", value: "USD, SOS iyo SLSH" },
      { label: "Luqadaha", value: "Soomaali iyo Ingiriisi" },
    ],
    status: "Waa la dhisayaa",
    progress:
      "Naqshaddiisa iyo dukumentiyadiisu waa diyaar, in ka badan 270 go'aan oo naqshadeed ayaana la diiwaangeliyay. Hadda waxaan dhisayaa nuqulka koowaad: ERP-ga, Console-ka aan shirkadda ka maamulno, iyo website-yada. Goor dambe waxaa iman doona app mobile oo Expo ku dhisan.",
    stack: KALSOONI_STACK,
    stackNote:
      "Macmiil kastaa wuxuu helaa database PostgreSQL u gaar ah, oo Contabo ku yaal. Markii hore diyaarinta server-ka waxaan u qoray code, anigoo adeegsanaya OpenTofu, cloud-init iyo Ansible. Kadib waxaan u beddelay hal Docker Compose oo Nginx ka dambeeya, oo koox yari si fudud u maamuli karto.",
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
        "Waxaan u aasaasay inaan dhiso Kalsooni, ERP-ga kore. Waxaan naqshadeeyay dhismihiisa iyo brand kit dhammaystiran. Waxaan qoray shuruudaha adeegga, asturnaanta iyo SLA-da. Sidoo kale heshiiska xogta iyo qandaraasyada ayaan qoray.",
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
        "Bulaal waa shirkad la-talin software oo Muqdisho ku taal. ERP-yadeeda ayaan dhisaa, dayactiraa oo deploy gareeyaa. MCP server-ka aan dhisay Claude iyo ChatGPT ERP-ga u fura. Wuxuu leeyahay OAuth login iyo awood door ku salaysan.",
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
        "InfinitiERP waa ERP lagu dhisay Flask iyo PostgreSQL. Waxaa isticmaala diyaarado, safar, dugsiyo iyo kuwo kale. Maajo 2025 tababarte ayaan ahaa, Nofembar kadib waqti buuxa. Waxaan sameeyay 1,800+ commit oo ku jira 14 repository.",
      highlights: [
        {
          name: "AMS (diyaaradaha)",
          icon: IconKey.plane,
          commits: 277,
          text: "Horumariyaha ugu weyn. Jadwalka duullimaadyada, qiimaha tigidhada, ballansashada, daabacaadda tigidhada, lacag celinta iyo liiska rakaabka duullimaadka. REST API nuqullo (versions) iyo Swagger docs leh, oo loo sameeyay app-ka ballansashada ee mobile-ka. Waxaa ku jira raadinta duullimaadyada iyo lacag celinta.",
        },
        {
          name: "TAMS (wakaaladaha safarka)",
          icon: IconKey.ticketsPlane,
          commits: 207,
          text: "Horumariyaha ugu weyn. Goynta tigidhada, ka shaqaynta fiisaha, liiska rakaabka duullimaadka, xamuulka oo wararkiisa af Soomaali lagu diro WhatsApp, iyo qaansheegadaha iibka iyo iibsiga.",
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
      period: "Feb 2026 – Ogs 2026",
      terms: "Tababar · Xafiis iyo guri",
      isCurrent: false,
      logo: { ...LOGO_FILES.snu, alt: snu.somaliName },
      summary:
        "Nidaamka waxbarashada SNU ayaan ka shaqeeyay, la i hago. Waxaan sameeyay 100+ commit oo Flask iyo PostgreSQL ah. Kulliyad kastaa natiijadeeda ayay oggolaataa oo daabacdaa. Waan tijaabiyay, dukumenti qoray, Contabo-na hubiyay.",
    },
  ],
  projects: [
    {
      name: "Online Voting System",
      icon: IconKey.vote,
      summary:
        "Nidaam doorasho oo SNU loogu talagalay. Wuxuu leeyahay dashboard maamul, app mobile oo ardaydu ku codeeyaan iyo API ay labadaas wadaagaan.",
      points: [
        "Arday kastaa doorasho kasta hal mar oo keliya ayuu ku codeyn karaa. Xadkaas waxaa ilaaliya database-ka laftiisa.",
        "Natiijooyinku waxay si toos ah ugu cusboonaadaan Socket.IO.",
        "Kaaliyaha AI ee app-ka ardayda wuxuu marka hore ka jawaabaa jawaabo diyaarsan iyo kuwo doorashada gaar u ah. Kadib wuxuu weydiiyaa Gemini, isagoo leh cache iyo xad maalinle ah.",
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
        "Somali Intercity Transport System. Kursi iyo xamuul ayuu ballansadaa. Wuxuu ku shaqeeyaa Vercel.",
      points: [
        "Magaalooyinka, saldhigyada, waddooyinka iyo gaadiidka hal meel.",
        "Ballansashada rakaabka, xamuulka iyo lacag bixintu waa hal nidaam.",
        "Supabase Row Level Security ayaa ilaalisa dashboard door kasta.",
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
      summary: `Chatbot RAG, caafimaadka xoolaha. Soomaali ama Ingiriisi ayuu ku taliyaa. ${DUGSIIYE_EXERCISE}`,
      points: [
        "Wuxuu ka jawaabaa 22 cudur oo geela, riyaha, idaha iyo lo'da.",
        "Gemini embeddings iyo cosine similarity ayaa cudurka hela.",
        "Sawir ayuu aqbalaa, degdegna dhakhtarka u dhow u diraa.",
      ],
      isSmall: true,
      stack: ProjectStack.livestockDoctor,
      links: [{ kind: LinkKind.code, label: "Code-ka", href: ProjectUrl.livestockDoctorCode }],
    },
    {
      name: "Price Agent",
      icon: IconKey.tag,
      summary: `Agent isbarbardhiga qiimaha alaabta. Iibiyeyaal dhab ah ayuu qiimo ka helaa. ${DUGSIIYE_EXERCISE}`,
      points: [
        "Pipeline multi-agent ah ayaa shaqada ku qabta lix marxaladood.",
        "Fahan, raadin, hubin, isku-aadin, habayn iyo kala-horreysiin.",
        "Natiijo kasta bog dhab ah ayuu ku hubiyaa intuusan muujin.",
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
      title: "Full-Stack iyo AI Engineering",
      icon: IconKey.bookOpen,
      school: dugsiiye.name,
      logo: { ...LOGO_FILES.dugsiiye, alt: dugsiiye.name },
      details: "Online",
      period: "Mar 2025 – Feb 2027",
      isFinished: false,
      notes: "Koorsada oo dhan waan dhammeeyay. Shahaadada waa la sugayaa.",
    },
    {
      title: "BSc Computer Science",
      icon: IconKey.school,
      school: snu.somaliName,
      logo: { ...LOGO_FILES.snu, alt: snu.somaliName },
      details: "Muqdisho",
      period: "Seb 2021 – Feb 2026",
      isFinished: true,
      notes: "Waxaan qalin-jebiyay Febraayo 2026. Kadib tababar ayaan ka qaatay ICT-da.",
    },
    {
      title: "Dugsiga hoose dhexe iyo sare",
      icon: IconKey.school,
      school: alImra.name,
      logo: { ...LOGO_FILES.alImra, alt: alImra.name },
      details: "Taleex, Hodan, Muqdisho",
      period: "Ogs 2013 – Jun 2021",
      isFinished: true,
      notes: "Siddeed sano ayaan halkan ku bartay. Waxaan ahaa kaabihii ugu fiicnaa.",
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
