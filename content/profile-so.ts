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

const DUGSIIYE_EXERCISE =
  "Waxaan u dhisay layli ahaan qaybta AI engineering ee barnaamijkayga Dugsiiye.";

export const profileSo = profileSchema.parse({
  person: {
    name: "Injineer Maxamed Axmed Yuusuf",
    alias: "Injineer Daacad",
    otherLanguageName: {
      label: "Af Ingiriisi:",
      name: "Eng. Mohamed Ahmed Yusuf (Engineer Honest)",
      code: "en",
    },
    role: "Injineer Full-Stack, AI & DevOps",
    city: "Muqdisho",
    country: "Soomaaliya",
    languages: [
      { label: "Soomaali (afka hooyo)", code: "so" },
      { label: "Ingiriisi", code: "en" },
    ],
    email: EMAIL,
    handle: HANDLE,
  },
  pageTitle: "Injineer Maxamed Axmed Yuusuf (Injineer Daacad) · Full-Stack, AI & DevOps · Muqdisho",
  summary:
    "Waxaan ahay Injineer Maxamed Axmed Yuusuf (Injineer Daacad, af Ingiriisi Engineer Honest), injineer Full-Stack, AI & DevOps ah oo jooga Muqdisho, Soomaaliya, waxaanan aasaasay Kalsooni ICT Solutions. Waxaan dhisaa nidaamyada ERP iyo app-yada ku shaqeeya.",
  intro: [
    "Waxaan dhisaa software-ka ganacsiga: nidaamyada ERP, API-yada ka dambeeya, iyo app-yada web iyo mobile ee isticmaala. Waxaan ku shaqeeyaa Python (Flask) iyo TypeScript (MERN stack, Next.js iyo React Native). Inta badan shaqadaydu waa back end: xisaabaadka, HR, warbixinnada, REST API-yada, lacag-bixinta iyo amniga.",
    `Waxaan injineer full-stack iyo DevOps ka ahay ${bulaal.name}, waxaanan aasaasay ${kalsooni.name} si aan u dhiso Kalsooni, ERP ganacsiyada Soomaaliya loo iibiyo qaab subscription ah. Intaas ka hor waxaan sannad iyo bar ka shaqeeyay ${taskplete.name} oo aan ka dhisayay InfinitiERP, halkaas oo aan ahaa horumariyaha ugu weyn ee nidaamyada shirkadaha diyaaradaha iyo wakaaladaha safarka.`,
  ],
  now: [`Aasaasaha, ${kalsooni.name}`, `Injineer Full-Stack & DevOps, ${bulaal.name}`],
  openTo:
    "Waxaan diyaar u ahay shaqo ku saabsan nidaamyada ERP, SaaS, iyo app-yada full-stack ama AI.",
  kalsooni: {
    company: kalsooni.name,
    role: "Aasaasaha",
    period: "Nofembar 2026 – hadda",
    about:
      "Kalsooni waa ERP ganacsiyada Soomaaliya loo iibiyo qaab subscription ah. Wuxuu ku bilaabanayaa xisaabaadka, kaydka alaabta, iibka iyo iibsiga, kadibna wuxuu ku darayaa POS, HR iyo mushaharka, iyo hantida go'an.",
    facts: [
      { label: "Lacagta mobile-ka", value: "EVC Plus, ZAAD, SAHAL iyo eDahab" },
      { label: "Lacagaha", value: "USD, SOS iyo SLSH" },
      { label: "Luqadaha", value: "Ingiriisi iyo Soomaali" },
    ],
    status: "Waa la dhisayaa",
    progress:
      "Waa la naqshadeeyay oo la qoray, iyadoo la diiwaangeliyay in ka badan 270 go'aan oo naqshadeed. Hadda waxaan dhisayaa nuqulka koowaad: ERP-ga, Console-ka aan shirkadda ka maamulno, iyo website-yada. App mobile oo Expo lagu dhisay ayaa goor dambe imaan doona.",
    stack: KALSOONI_STACK,
    stackNote:
      "Macmiil kastaa wuxuu helaa database PostgreSQL u gaar ah, waxaana lagu martigeliyay Contabo. Markii hore waxaan server-ka ku diyaariyay code ahaan OpenTofu, cloud-init iyo Ansible, kadibna waxaan ku beddelay hal Docker Compose oo ka dambeeya Nginx, kaas oo u fudud koox yar inay maamusho.",
    website: { label: kalsooni.domain, href: kalsooni.url, isLive: kalsooni.isLive },
  },
  experience: [
    {
      kind: JobKind.founder,
      company: kalsooni.name,
      role: "Aasaasaha",
      period: "Nofembar 2026 – hadda",
      terms: "Shaqadayda gaarka ah · Hybrid",
      isCurrent: true,
      logo: { ...LOGO_FILES.kalsooni, alt: kalsooni.name },
      summary:
        "Waxaan aasaasay shirkadda si aan u dhiso Kalsooni, ERP-ga kor ku xusan. Waxaan naqshadeeyay dhismihiisa, waxaan sameeyay brand kit dhammaystiran, waxaanan diyaariyay dukumentiyada sharciga: shuruudaha adeegga, siyaasadda xogta gaarka ah, SLA, heshiiska habaynta xogta iyo qandaraasyada.",
    },
    {
      kind: JobKind.employee,
      company: bulaal.name,
      role: "Injineer Full-Stack & DevOps",
      period: "Nofembar 2026 – hadda",
      terms: "Waqti buuxa · Hybrid",
      isCurrent: true,
      logo: { ...LOGO_FILES.bulaal, alt: bulaal.name },
      summary:
        "Shirkad la-talin software oo ku taal Muqdisho. Waxaan horumariyaa oo dayactiraa nidaamyadeeda ERP, waxaanan masuul ka ahay deployment-ka iyo server-yada. Waxaan dhisay MCP server u oggolaanaya kaaliyeyaasha AI sida Claude iyo ChatGPT inay si ammaan ah ula shaqeeyaan ERP-ga, iyadoo la adeegsanayo OAuth login iyo awoodo ku salaysan doorka qofka.",
    },
    {
      kind: JobKind.employee,
      company: taskplete.name,
      role: "Horumariye Full-Stack, InfinitiERP",
      period: "Maajo 2025 – Oktoobar 2026",
      terms: "Tababarte Maajo – Oktoobar 2025, kadib waqti buuxa · Hybrid",
      isCurrent: false,
      logo: { ...LOGO_FILES.taskplete, alt: taskplete.name },
      summary:
        "InfinitiERP waa ERP lagu dhisay Flask iyo PostgreSQL, oo ay isticmaalaan shirkadaha diyaaradaha, wakaaladaha safarka, machadyada waxbarashada iyo ganacsiyo kale. Waxaan ku biiray tababarte ahaan bishii Maajo 2025, kadibna waqti buuxa ayaan ka shaqeeyay Nofembar 2025 ilaa Oktoobar 2026. Waxaan sameeyay in ka badan 1,800 commit oo ku kala baahsan 14 ka mid ah repository-yadiisa, oo ay ku jiraan 647 EDU, 534 core-ka la wadaago, 277 AMS iyo 207 TAMS.",
      highlights: [
        {
          name: "AMS (diyaaradaha)",
          icon: IconKey.plane,
          text: "Horumariyaha ugu weyn. Jadwalka duullimaadyada, qiimaha tigidhada, ballansashada, daabacaadda tigidhada, lacag-celinta iyo liiska rakaabka duullimaadka. REST API nooc leh oo Swagger docs leh, oo loogu talagalay app-ka ballansashada mobile-ka, kana mid yihiin raadinta duullimaadyada iyo lacag-celinta.",
        },
        {
          name: "TAMS (wakaaladaha safarka)",
          icon: IconKey.ticketsPlane,
          text: "Horumariyaha ugu weyn. Tigidhada, habaynta fiisaha, liiska rakaabka duullimaadka, xamuulka oo fariimo WhatsApp af-Soomaali ah leh, iyo qaansheegadaha iibka iyo iibsiga.",
        },
        {
          name: "EDU (waxbarashada)",
          icon: IconKey.graduationCap,
          text: "Inta badan anigaa dhisay. Bogga codsiga gelitaanka ee dadweynaha, fiiska iyo rasiidhada, soo gelinta natiijooyinka, transcript-yada, shahaadooyin lambar leh iyo kaararka clearance-ka.",
        },
        {
          name: "Core-ka la wadaago",
          icon: IconKey.layers,
          text: "Waxaa isticmaala dhammaan nidaamyada. Xarumaha kharashka (cost centres), VAT, oggolaanshaha lacag-bixinta, soo gelinta dhaqdhaqaaqa bangiga oo hubisa kuwa soo noqnoqda, warbixinnada write-off, diiwaanka shaqaalaha, warbixinnada imaanshaha, iyo foomamka shaqo-bilowga iyo shaqo-joojinta. Sidoo kale waxaan ku xiray WaafiPay, waxaanan ku daray tarjumaadda Ingiriisiga iyo Soomaaliga.",
        },
        {
          name: "Amniga",
          icon: IconKey.shield,
          text: "2FA/OTP, ku qasbidda beddelka furaha sirta ah, rate limiting, reCAPTCHA, diiwaanka galitaanka iyo xannibaadda IP. Sidoo kale waxaan xalliyay nuqsaan open-redirect ah.",
        },
        {
          name: "Kaydinta iyo deployment-ka",
          icon: IconKey.server,
          text: "Kayd (backup) server-ilaa-server ah iyo mid cloud drive ah, iyo script-yada deployment-ka ee website-yada macaamiisha.",
        },
      ],
    },
    {
      kind: JobKind.intern,
      company: snu.somaliName,
      role: "Tababarte Horumarinta Software-ka, Qaybta Software-ka ICT",
      period: "Febraayo 2026 – Ogost 2026",
      terms: "Tababar · Hybrid",
      isCurrent: false,
      logo: { ...LOGO_FILES.snu, alt: snu.somaliName },
      summary:
        "Anigoo kormeer la socdo, waxaan ka shaqeeyay nidaamka waxbarashada ee jaamacadda, oo lagu dhisay Flask iyo PostgreSQL, waxaanan sameeyay in ka badan 100 commit. Shaqadayda ugu weyn waxay ahayd habka oggolaanshaha natiijooyinka, si kulliyad kastaa u oggolaato oo u daabacdo natiijooyinka ardaydeeda oo keliya. Sidoo kale waxaan tijaabiyay isbeddellada, waxaan qoray dukumentiyada qaybihii aan ka shaqeeyay, waxaanan ka caawiyay hubinta joogtada ah ee Linux iyo deployment-ka Contabo.",
    },
  ],
  projects: [
    {
      name: "Online Voting System",
      icon: IconKey.vote,
      summary:
        "Nidaam doorasho oo loogu talagalay jaamacadaha, oo leh dashboard maamul, app mobile oo ardayda ah iyo API ay wadaagaan.",
      points: [
        "Arday kastaa hal mar ayuu doorasho ku codeyn karaa, database-ka laftiisaana wuu xaqiijiyaa.",
        "Natiijooyinku si toos ah ayay isu cusboonaysiiyaan iyadoo la adeegsanayo Socket.IO.",
        "Kaaliye AI ah oo ku jira app-ka ardayda ayaa marka hore ka jawaaba jawaabo horay loo diyaariyay iyo kuwo doorashada khuseeya, kadibna wuxuu u gudbaa Gemini, isagoo leh cache iyo xad maalinle ah.",
        "Saddex door oo isticmaale, mid kastaa awoodiisa gaarka ah.",
        "Wuxuu ku shaqeeyaa Vercel oo ka dambeeya Cloudflare.",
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
        "Somali Intercity Transport System, oo lagu ballansado basaska iyo xamuulka u dhexeeya magaalooyinka.",
      points: [
        "Magaalooyinka, saldhigyada, waddooyinka iyo gaadiidka hal meel ayaa laga maamulaa.",
        "Ballansashada rakaabka, ballansashada xamuulka iyo lacag-bixinta isku nidaam ayay ku socdaan.",
        "Super Admin, Admin iyo User mid kastaa wuxuu leeyahay dashboard u gaar ah, Supabase Row Level Security ayaana doorarka ku xaqiijisa database-ka.",
        "Wuxuu ku shaqeeyaa Vercel.",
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
      summary: `Chatbot RAG ah oo xoolo-dhaqatada siiya talooyin ku saabsan caafimaadka xoolaha. ${DUGSIIYE_EXERCISE}`,
      points: [
        "Wuxuu ka jawaabaa xog la soo xulay oo ku saabsan 22 cudur oo ku dhaca geela, riyaha, idaha iyo lo'da, ma aha moodelka oo keliya.",
        "Cudurka ugu dhow wuxuu ku helaa Gemini embeddings iyo cosine similarity.",
        "Xoolo-dhaqatadu sawir ayay soo diri karaan, wuxuuna ku jawaabaa af-Soomaali ama Ingiriisi.",
        "Xaaladaha degdegga ah waxaa loo tilmaamaa dhakhtarka xoolaha ee ugu dhow.",
      ],
      isSmall: true,
      stack: ProjectStack.livestockDoctor,
      links: [{ kind: LinkKind.code, label: "Code-ka", href: ProjectUrl.livestockDoctorCode }],
    },
    {
      name: "Price Agent",
      icon: IconKey.tag,
      summary: `Agent isbarbardhiga qiimaha alaabta, oo hela iibiyeyaal iyo qiimayaal dhab ah. ${DUGSIIYE_EXERCISE}`,
      points: [
        "Pipeline multi-agent ah oo lix marxaladood leh: fahamka alaabta, raadinta, xaqiijinta, isbarbardhigga, isku-habaynta iyo kala-horreysiinta.",
        "Natiijo kasta waxaa lagu hubiyaa bog web oo dhab ah ka hor inta aan la muujin, si loo yareeyo iibiyeyaal iyo qiimayaal been ah.",
      ],
      isSmall: true,
      stack: ProjectStack.priceAgent,
      links: [{ kind: LinkKind.code, label: "Code-ka", href: ProjectUrl.priceAgentCode }],
    },
  ],
  skills: [
    {
      name: "Luqadaha barnaamijyada",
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
        "Waxaan Computer Science ka qalin-jabiyay Jaamacadda Ummadda Soomaaliyeed ee Muqdisho.",
    },
    {
      title: "Barnaamijka Full-Stack and AI Engineering",
      icon: IconKey.bookOpen,
      school: dugsiiye.name,
      logo: { ...LOGO_FILES.dugsiiye, alt: dugsiiye.name },
      details: "Online, barnaamij laba sano ah",
      period: "Maarso 2025 – Febraayo 2027",
      isFinished: false,
      notes:
        "Waxaan dhammeeyay dhammaan koorsooyinka iyo layliyada ay dib u eegeen macallimiintu, shahaadaduna waa soo socotaa. Waxaa ku jiray HTML, CSS, Tailwind, JavaScript, TypeScript, React, SQL iyo MongoDB, Node.js iyo Express, MERN, Next.js, React Native, Docker iyo deployment-ka VPS, iyo SaaS engineering. Sidoo kale waxaa ku jiray AI engineering: app-yada LLM, RAG, nidaamyada multi-agent iyo agentic coding oo lagu sameeyo Claude Code.",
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
        "Dugsiga sare waxaan ka dhammeeyay Al-Imra oo ku taal degmada Hodan, Muqdisho, sannadkii 2021.",
    },
  ],
  awards: [
    {
      title: "Deeqda waxbarasho ee Dugsiiye",
      icon: IconKey.medal,
      issuer: dugsiiye.name,
      logo: { ...LOGO_FILES.dugsiiye, alt: dugsiiye.name },
      issueDate: "Maarso 2025",
      notes: "Waxaan ka mid ahaa lixda arday ee ku guulaystay deeqda waxbarasho ee Dugsiiye 2025.",
    },
    {
      title: "Shahaadada dhammaystirka tababarka",
      icon: IconKey.badgeCheck,
      issuer: taskplete.name,
      logo: { ...LOGO_FILES.taskplete, alt: taskplete.name },
      issueDate: "Oktoobar 2025",
      notes:
        "Lix bilood oo aan ahaa Full-Stack Developer, Maajo ilaa Oktoobar 2025, anigoo ka shaqeynayay front end-ka iyo back end-ka labadaba.",
    },
    {
      title: "Shahaado sharaf",
      icon: IconKey.award,
      issuer: alImra.name,
      logo: { ...LOGO_FILES.alImra, alt: alImra.name },
      issueDate: "2021",
      notes: "Ardayga ugu wanaagsan fasalka.",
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
