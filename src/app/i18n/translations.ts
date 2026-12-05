export type Lang = "en" | "ar";

export type ProjectText = {
  countryBadge?: string;
  typeBadge: string;
  roleBadge: string;
  /** Two lines; omit to keep the original (brand-name) title */
  title?: [string, string];
  desc: string;
  features: string[];
};

/* ------------------------------------------------------------------ */
/*  English (source of truth – Arabic below must have the same shape)  */
/* ------------------------------------------------------------------ */
const en = {
  nav: {
    services: "Services",
    caseStudy: "Case Study",
    projects: "Projects",
    about: "About",
    contact: "Contact",
    cta: "Start a Project →",
    switchLabel: "العربية",
    switchAria: "التبديل إلى اللغة العربية",
    menu: "Menu",
  },

  hero: {
    tag: "Available for New Projects",
    name1: "Mazen",
    name2: "Mostafa",
    phrases: [
      "Business Websites",
      "Corporate & Industrial Websites",
      "Website Redesign",
      "WordPress Websites",
      "Next.js Websites",
    ],
    descBefore: "I build websites that make businesses ",
    descStrong: "easier to understand, trust, and engage with online",
    descAfter:
      ". Corporate, industrial and contracting websites for companies in Saudi Arabia and Egypt — clear, fast, and aligned with your business.",
    ctaCaseStudy: "See the Al Faraj Case Study",
    ctaReview: "Get a Free Website Review",
    whatsapp: "WhatsApp",
    waReview: "Hello Mazen, I'd like a quick review of my company website: ",
    badges: [
      "🌍 Egypt & Saudi Arabia",
      "🏢 Corporate Websites",
      "🏗️ Industrial & Contracting",
      "⚡ WordPress & Next.js",
    ],
    scroll: "scroll",
  },

  trust: {
    projects: "Projects Delivered",
    years: "Years Experience",
    markets: "Egypt & Saudi Arabia",
    focus: "Corporate Websites",
    focusLabel: "Contracting · Industrial · Exhibitions",
  },

  caseStudy: {
    label: "Case Study",
    title1: "Al Faraj Group",
    title2: "3 Websites for a Saudi Group.",
    sub: "Contracting · MEP · Industrial — Saudi Arabia",
    challengeLabel: "The Challenge",
    challenge:
      "A Saudi group operating across contracting, engineering, manufacturing and MEP needed each of its companies to have a clear, professional digital presence that explains its services and capabilities quickly.",
    didLabel: "What I Did",
    did: "I handled each website end to end: understanding the business, organizing services and content, UI/UX design, development, responsive implementation, performance, SEO basics and deployment.",
    improvementsLabel: "Key Improvements",
    improvements: [
      "Services and sectors organized in a clear structure",
      "Stronger presentation of services and projects",
      "Responsive, mobile-friendly experience",
      "Performance optimization and faster loading",
      "SEO basics",
    ],
    resultLabel: "Result",
    result:
      "Delivered three websites for the group — Al Faraj Group, AAFCE and Eastern Petra. A fourth website (Performance Oasis) is currently in progress.",
    sites: {
      aafce: "Construction & MEP contractor",
      petra: "Company website",
      group: "Group corporate website",
    },
    liveSite: "Live Site →",
    ctaText:
      "Have a company with many services or projects? Send me your website and I'll tell you how I would structure it.",
    ctaButton: "Get a Similar Structure →",
    waStructure:
      "Hello Mazen, I'd like a similar structure for my company. My website: ",
  },

  services: {
    label: "01 — Services",
    title1: "What I Can Build",
    title2: "For Your Business",
    sub: "Websites that present your company clearly — built, tested and delivered from start to launch",
    core: "Core Service",
    also: "Also Available",
    items: [
      {
        icon: "🏢",
        title: "Business Websites",
        desc: "Professional websites that explain your services, products and projects clearly, so customers understand your company and contact you with confidence. Clean, fast, and mobile-friendly.",
        core: true,
      },
      {
        icon: "🔄",
        title: "Website Redesign & Performance",
        desc: "Have a website that feels outdated or unclear? I restructure the content, improve the mobile experience and speed, and make the site match the real size of your company. Includes updates, maintenance and ongoing improvements.",
        core: true,
      },
      {
        icon: "🌐",
        title: "WordPress Websites",
        desc: "Professional, easy-to-manage WordPress websites — so your team can update content without needing a developer every time.",
        core: true,
      },
      {
        icon: "🎯",
        title: "Landing Pages",
        desc: "Landing pages for products, services and campaigns — designed to turn visitors into enquiries.",
        core: false,
      },
      {
        icon: "🛒",
        title: "E-Commerce Platforms",
        desc: "Online stores with product management, cart, checkout and a smooth customer experience.",
        core: false,
      },
      {
        icon: "📊",
        title: "Dashboards & Business Systems",
        desc: "Custom dashboards, admin panels and internal business tools to streamline your operations.",
        core: false,
      },
    ],
  },

  projects: {
    label: "02 — Projects",
    title1: "Selected",
    title2: "Work.",
    sub: "Client websites first — Saudi corporate and industrial work, exhibitions and ongoing client projects — followed by personal projects and demos",
    filters: {
      all: "All",
      saudi: "🇸🇦 Saudi Arabia",
      egypt: "🇪🇬 Egypt",
      ecommerce: "E-Commerce",
      website: "Websites",
      dashboard: "Dashboards",
      landing: "Landing Pages",
    } as Record<string, string>,
    loadMore: "Load More Projects",
    loadMoreCount: (n: number) => `View ${n} more ${n === 1 ? "project" : "projects"}`,
    viewAllNote:
      "Want something similar for your company? Send me your website or your services and I'll tell you what I would structure first.",
    viewAllButton: "Discuss Your Project →",
    liveSite: "Live Site →",
    liveDemo: "Live Demo →",
    github: "GitHub",
    githubArrow: "GitHub →",
    demoSoon: "🚧 Demo link coming soon",
  },
  /** Arabic overrides live below; English uses the text defined in Projects.tsx */
  projectsText: {} as Record<string, ProjectText>,

  testimonials: {
    label: "03 — Client Feedback",
    title1: "What Clients Say",
    title2: "About Working With Me",
    sub: "Feedback from the companies I've built websites for.",
    visit: "Visit site →",
    sample: "SAMPLE — replace with a real review",
  },

  why: {
    label: "Why Work With Me",
    title1: "What You Get",
    title2: "When We Work Together",
    items: [
      {
        icon: "🏢",
        title: "Real Client Experience",
        desc: "Experience delivering real websites and systems for actual businesses — not just personal or academic projects. Real deadlines and real feedback.",
      },
      {
        icon: "🌍",
        title: "Egypt & Saudi Experience",
        desc: "Experience working with a Saudi contracting and industrial group and with businesses across Egypt — understanding the market, expectations, and how to communicate effectively with local businesses.",
      },
      {
        icon: "🎯",
        title: "Business-First Approach",
        desc: "I focus on what the website needs to achieve for your business — not just how it looks technically. Every decision is made with your business goals in mind.",
      },
      {
        icon: "🚀",
        title: "Full-Cycle Delivery",
        desc: "From the first conversation through planning, development, and launch — I handle the full process, so you don't have to coordinate between multiple people.",
      },
      {
        icon: "💬",
        title: "Direct Communication",
        desc: "You communicate directly with the person building your project — no account managers, no middlemen. Faster decisions, clearer feedback, better results.",
      },
      {
        icon: "✅",
        title: "Production-Ready Delivery",
        desc: "Websites and systems built to be used in real business environments — not prototypes or demos. Fast, secure, tested, and ready for your real customers.",
      },
    ],
  },

  process: {
    label: "How I Work",
    title1: "A Clear Process",
    title2: "From Start to Launch",
    sub: "Simple, transparent, and focused on getting your project done right",
    steps: [
      {
        title: "Discovery",
        desc: "We start by understanding your business, your goals, your audience, and exactly what you need from the project. No assumptions — just clear requirements.",
      },
      {
        title: "Proposal & Timeline",
        desc: "I define the scope of work, provide a clear cost estimate, and set a realistic delivery timeline — so you know exactly what to expect and when.",
      },
      {
        title: "Design & Development",
        desc: "I build your website or system and share progress throughout the project — you're always in the loop and can provide feedback as we go.",
      },
      {
        title: "Review & Revisions",
        desc: "You review the work, and requested changes are implemented. Your satisfaction matters — we don't move to launch until you're happy with the result.",
      },
      {
        title: "Launch & Handover",
        desc: "We launch the project and I hand over everything you need — files, access, and guidance on managing your new website or system going forward.",
      },
    ],
  },

  about: {
    label: "About",
    title1: "Building websites",
    title2: "for real businesses.",
    p1Before: "I'm ",
    p1Name: "Mazen Mostafa",
    p1After:
      ", a web developer based in Egypt. I help companies turn their services, products and expertise into clear, professional websites — especially corporate, industrial and contracting companies — using WordPress and modern frameworks like Next.js.",
    p2: "I currently work as a Web Developer at Anzemah, a web development company serving regional clients, alongside my freelance work. I've built corporate websites for a Saudi contracting and industrial group (AAFCE, Eastern Petra and Al Faraj Group), and worked on exhibition, education and business websites for clients in Egypt, Saudi Arabia and abroad.",
    p3: "My approach is simple: understand the business first, organize its services and content clearly, build it properly, and deliver it on time. I focus on outcomes — not just on writing code.",
    badgeTitle: "Anzemah — Web Development",
    badgeSub: "Web Developer · Also Freelance",
  },

  faq: {
    label: "FAQ",
    title1: "Common ",
    title2: "Questions",
    sub: "Everything you need to know before we start working together",
    items: [
      {
        question: "What types of businesses do you work with?",
        answer:
          "I've worked with a Saudi contracting and industrial group, exhibition organizers, an international business school, and companies across Egypt. Any established business that needs a clear, professional website is a good fit.",
      },
      {
        question: "How long does a website take to build?",
        answer:
          "It depends on the complexity. A simple landing page can be ready in 3–7 days. A business website typically takes 2–4 weeks. An e-commerce store or business system can take 4–8 weeks or more. You'll get a clear timeline in my proposal before we start. Timelines also depend on how quickly I receive your content and feedback.",
      },
      {
        question: "How much does a website cost?",
        answer:
          "Pricing depends on the number of pages, the features and the content. Send me a description of what you need and I'll send a clear quote before any work starts, with no hidden costs.",
      },
      {
        question: "Can you review my current website for free?",
        answer:
          "Yes. Send me your website link and I'll tell you the first three things I would review: how clearly your services are presented, the mobile experience, and how easy it is for customers to contact you.",
      },
      {
        question: "Do you handle both design and development?",
        answer:
          "Yes. I handle the full project, from deciding the look and feel of your website to building and launching it. If you already have a design or a specific vision, I can work from that too. You'll see progress along the way and can give feedback and request revisions before launch.",
      },
      {
        question: "Can you improve or update an existing website?",
        answer:
          "Yes. If you have an existing website that needs updates, better performance, or new features, I can take a look and tell you what's possible. I'm comfortable working with sites built on WordPress as well as custom React and Next.js projects, including ones built by someone else.",
      },
      {
        question: "Do you work with Saudi clients remotely?",
        answer:
          "Yes, absolutely. I work with clients in Saudi Arabia fully remotely. Communication is handled via WhatsApp, email, or video calls, whichever is most convenient for you, and I'm comfortable working in both Arabic and English. Project files and updates are shared digitally throughout the process.",
      },
      {
        question:
          "Who owns the website, and do you help with hosting and domains?",
        answer:
          "You do. Once the project is complete and paid for, the website and its content belong to you. I can also help you choose and set up a domain and hosting, so you don't have to figure out the technical side on your own.",
      },
      {
        question: "Do you provide support after launch?",
        answer:
          "Yes. After launch I'm available for follow-up support, content updates, bug fixes, and improvements. We can agree on a support arrangement that makes sense for your business.",
      },
      {
        question: "How do we start a project?",
        answer:
          "Simple: send me a message using the contact form below, or reach out on WhatsApp. Tell me a little about your business and what you need, and I'll reply within 24 hours to discuss the details and next steps. You'll work directly with me, with no middlemen.",
      },
    ],
  },

  finalCta: {
    label: "Have a project in mind?",
    title1: "Let's build it",
    title2: "for your business.",
    desc: "Send me your website or your company's services, and I'll tell you the first three things I would review.",
    start: "Start a Project",
    whatsapp: "Chat on WhatsApp",
  },

  contact: {
    label: "Contact",
    title1: "Send Me Your Website",
    title2: "Or Your Services.",
    sub: "I'll reply with the first three things I would review or structure",
    infoTitle: "Get in Touch",
    infoText:
      "Whether you have a project ready to start or just want to understand what's possible — I'd love to hear about your business and what you need.",
    email: "Email",
    whatsapp: "WhatsApp",
    location: "Location",
    locationValue: "Cairo, Egypt · Remote available worldwide",
    chat: "Chat on WhatsApp →",
    form: {
      name: "Name",
      namePh: "Your full name",
      email: "Email",
      emailPh: "your@email.com",
      whatsapp: "WhatsApp Number",
      whatsappPh: "+966 5X XXX XXXX or +20 1XX XXXX XXX",
      type: "Project Type",
      typePh: "Select your project type",
      options: {
        "Business Website": "Business Website",
        "E-Commerce": "E-Commerce",
        "Landing Page": "Landing Page",
        "Dashboard / Business System": "Dashboard / Business System",
        "WordPress Website": "WordPress Website",
        "Website Redesign": "Website Redesign",
        "Website Improvement": "Website Improvement / Support",
        Other: "Other",
      } as Record<string, string>,
      message: "Project Description",
      messagePh:
        "Your business, what you need, and your current website link (if you have one)...",
      send: "Send Message",
    },
    errors: {
      name: "Please enter your name (at least 2 characters).",
      email: "Please enter a valid email address.",
      projectType: "Please select a project type.",
      message: "Please describe your project (at least 10 characters).",
    },
    toastOk: "Message sent! I'll get back to you soon. 🚀",
    toastFail:
      "Failed to send message. Please try WhatsApp or email me directly.",
  },

  footer: {
    tagline: "Web Development · Egypt & Saudi Arabia",
    email: "Email",
    copy: "© 2026 Mazen Mostafa Sayed",
  },

  common: {
    whatsappAria: "Chat on WhatsApp",
    /** animated arrow used inside buttons */
    arrow: "→",
  },
};

export type Dict = typeof en;

/* ------------------------------------------------------------------ */
/*  Arabic                                                             */
/* ------------------------------------------------------------------ */
const ar: Dict = {
  nav: {
    services: "الخدمات",
    caseStudy: "دراسة حالة",
    projects: "الأعمال",
    about: "من أنا",
    contact: "تواصل معي",
    cta: "ابدأ مشروعك ←",
    switchLabel: "English",
    switchAria: "Switch to English",
    menu: "القائمة",
  },

  hero: {
    tag: "متاح لمشاريع جديدة",
    name1: "مازن",
    name2: "مصطفى",
    phrases: [
      "مواقع الشركات والأعمال",
      "مواقع الشركات الصناعية والمقاولات",
      "إعادة تصميم المواقع",
      "مواقع ووردبريس",
      "مواقع Next.js",
    ],
    descBefore: "أبني مواقع تجعل الشركات ",
    descStrong: "أوضح في عرض خدماتها، وأدعى للثقة، وأسهل في التواصل معها",
    descAfter:
      " عبر الإنترنت. مواقع للشركات والمقاولات والقطاع الصناعي في السعودية ومصر — واضحة وسريعة ومتوافقة مع طبيعة نشاطك.",
    ctaCaseStudy: "شاهد دراسة حالة مجموعة الفرج",
    ctaReview: "احصل على مراجعة مجانية لموقعك",
    whatsapp: "واتساب",
    waReview: "مرحباً مازن، أود الحصول على مراجعة سريعة لموقع شركتي: ",
    badges: [
      "🌍 مصر والسعودية",
      "🏢 مواقع الشركات",
      "🏗️ الصناعة والمقاولات",
      "⚡ ووردبريس و Next.js",
    ],
    scroll: "مرّر للأسفل",
  },

  trust: {
    projects: "مشروع تم تسليمه",
    years: "سنوات خبرة",
    markets: "مصر والسعودية",
    focus: "مواقع الشركات",
    focusLabel: "مقاولات · صناعة · معارض",
  },

  caseStudy: {
    label: "دراسة حالة",
    title1: "مجموعة الفرج",
    title2: "3 مواقع لمجموعة سعودية.",
    sub: "مقاولات · أعمال كهروميكانيكية (MEP) · صناعة — المملكة العربية السعودية",
    challengeLabel: "التحدي",
    challenge:
      "مجموعة سعودية تعمل في المقاولات والهندسة والتصنيع والأعمال الكهروميكانيكية، وكانت تحتاج إلى حضور رقمي واضح ومهني لكل شركة من شركاتها، يشرح خدماتها وقدراتها بسرعة.",
    didLabel: "ما قمت به",
    did: "تولّيت كل موقع من البداية إلى النهاية: فهم النشاط، وتنظيم الخدمات والمحتوى، وتصميم الواجهة وتجربة المستخدم، والتطوير، والتجاوب مع جميع الشاشات، وتحسين الأداء، وأساسيات السيو، والنشر.",
    improvementsLabel: "أبرز التحسينات",
    improvements: [
      "تنظيم الخدمات والقطاعات في هيكل واضح",
      "عرض أقوى للخدمات والمشاريع",
      "تجربة متجاوبة ومناسبة للجوال",
      "تحسين الأداء وسرعة التحميل",
      "أساسيات تحسين محركات البحث (SEO)",
    ],
    resultLabel: "النتيجة",
    result:
      "تم تسليم ثلاثة مواقع للمجموعة — Al Faraj Group وAAFCE وEastern Petra. ويجري حالياً العمل على موقع رابع (Performance Oasis).",
    sites: {
      aafce: "مقاولات وأعمال كهروميكانيكية",
      petra: "موقع الشركة",
      group: "الموقع الرسمي للمجموعة",
    },
    liveSite: "زيارة الموقع ←",
    ctaText:
      "هل لديك شركة بخدمات أو مشاريع كثيرة؟ أرسل لي موقعك وسأخبرك كيف سأنظّمه.",
    ctaButton: "احصل على هيكل مشابه ←",
    waStructure: "مرحباً مازن، أريد هيكلاً مشابهاً لموقع شركتي. رابط موقعي: ",
  },

  services: {
    label: "01 — الخدمات",
    title1: "ما يمكنني بناؤه",
    title2: "لشركتك",
    sub: "مواقع تعرض شركتك بوضوح — تُبنى وتُختبر وتُسلَّم من أول خطوة حتى الإطلاق",
    core: "خدمة أساسية",
    also: "متاح أيضاً",
    items: [
      {
        icon: "🏢",
        title: "مواقع الشركات",
        desc: "مواقع احترافية تشرح خدماتك ومنتجاتك ومشاريعك بوضوح، ليفهم العملاء شركتك ويتواصلوا معك بثقة. نظيفة وسريعة ومناسبة للجوال.",
        core: true,
      },
      {
        icon: "🔄",
        title: "إعادة تصميم المواقع وتحسين الأداء",
        desc: "موقعك يبدو قديماً أو غير واضح؟ أُعيد هيكلة المحتوى، وأحسّن تجربة الجوال والسرعة، وأجعل الموقع يعكس الحجم الحقيقي لشركتك. يشمل التحديثات والصيانة والتحسين المستمر.",
        core: true,
      },
      {
        icon: "🌐",
        title: "مواقع ووردبريس",
        desc: "مواقع ووردبريس احترافية وسهلة الإدارة — ليتمكن فريقك من تحديث المحتوى دون الحاجة إلى مطوّر في كل مرة.",
        core: true,
      },
      {
        icon: "🎯",
        title: "صفحات الهبوط",
        desc: "صفحات هبوط للمنتجات والخدمات والحملات الإعلانية — مصممة لتحويل الزوار إلى استفسارات.",
        core: false,
      },
      {
        icon: "🛒",
        title: "المتاجر الإلكترونية",
        desc: "متاجر إلكترونية بإدارة للمنتجات وسلة مشتريات ودفع وتجربة شراء سلسة للعملاء.",
        core: false,
      },
      {
        icon: "📊",
        title: "لوحات التحكم وأنظمة الأعمال",
        desc: "لوحات تحكم ولوحات إدارة وأدوات داخلية مخصصة لتبسيط عمليات شركتك.",
        core: false,
      },
    ],
  },

  projects: {
    label: "02 — الأعمال",
    title1: "أعمال",
    title2: "مختارة.",
    sub: "أعمال العملاء أولاً — مواقع شركات سعودية وصناعية ومعارض ومشاريع عملاء مستمرة — يليها مشاريع شخصية ونماذج تجريبية",
    filters: {
      all: "الكل",
      saudi: "🇸🇦 السعودية",
      egypt: "🇪🇬 مصر",
      ecommerce: "المتاجر الإلكترونية",
      website: "المواقع",
      dashboard: "لوحات التحكم",
      landing: "صفحات الهبوط",
    },
    loadMore: "عرض المزيد من الأعمال",
    loadMoreCount: (n: number) =>
      n === 1
        ? "عرض عمل آخر"
        : n === 2
        ? "عرض عملين آخرين"
        : n <= 10
        ? `عرض ${n} أعمال أخرى`
        : `عرض ${n} عملاً آخر`,
    viewAllNote:
      "تريد شيئاً مشابهاً لشركتك؟ أرسل لي موقعك أو خدماتك وسأخبرك بما سأبدأ بتنظيمه أولاً.",
    viewAllButton: "ناقش مشروعك ←",
    liveSite: "زيارة الموقع ←",
    liveDemo: "تجربة مباشرة ←",
    github: "GitHub",
    githubArrow: "GitHub ←",
    demoSoon: "🚧 رابط التجربة قريباً",
  },
  projectsText: {
    "01": {
      countryBadge: "🇸🇦 السعودية",
      typeBadge: "موقع شركة",
      roleBadge: "دوري: من الهيكلة حتى الإطلاق",
      title: ["AAFCE", "للمقاولات"],
      desc: "الموقع الرسمي لمؤسسة عبدالله عبدالمجيد الفرج للمقاولات، شركة مقاولات سعودية متخصصة في الأعمال الإنشائية والكهروميكانيكية (MEP)، وتخدم قطاعات الصناعة والطاقة والبنية التحتية والرعاية الصحية والتجارة.",
      features: [
        "🏗️ موقع رسمي لشركة مقاولات",
        "⚙️ عرض الخدمات الهندسية والكهروميكانيكية",
        "🏢 عرض القطاعات التي تخدمها الشركة",
        "🇸🇦 مصمم للسوق السعودي",
      ],
    },
    "02": {
      typeBadge: "موقع عقاري",
      roleBadge: "دوري: التصميم والتطوير بالكامل · مشروع شخصي",
      title: ["MERIDIAN", "منصة عقارية"],
      desc: "موقع عقاري فاخر بتجربة بصرية سينمائية — عرض غامر للعقارات، وتفاعلات مرتبطة بالتمرير، وتصميم راقٍ يضع العلامة التجارية في صدارة سوقها.",
      features: [
        "🏛️ نظام تصميم راقٍ بأسلوب تحريري",
        "🖱️ عرض تفاعلي للعقارات ومعرض صور",
        "✨ حركات سلسة وانتقالات سينمائية",
        "📱 متجاوب بالكامل مع جميع الأجهزة",
      ],
    },
    "03": {
      countryBadge: "🇪🇬 مصر",
      typeBadge: "نظام أعمال",
      roleBadge: "دوري: تطوير متكامل (Full Stack) · مشروع شخصي",
      title: ["نظام إدارة", "العيادات"],
      desc: "نظام متكامل لإدارة العيادات بلوحات تحكم منفصلة للأطباء والموظفين، وإدارة لحظية لطابور المرضى، وحجز المواعيد، والتحليلات — صُمّم ليحلّ محل العمل اليدوي بنظام رقمي موثوق.",
      features: [
        "👨‍⚕️ لوحات تحكم منفصلة للأطباء والموظفين",
        "📋 إدارة لحظية للطابور والمواعيد",
        "🔐 تسجيل دخول آمن بصلاحيات حسب الدور",
        "📊 لوحة تحليلات مع بحث وفلاتر",
      ],
    },
    "04": {
      countryBadge: "🇸🇦 السعودية",
      typeBadge: "موقع معرض",
      roleBadge: "دوري: بناء من الصفر · عبر Anzemah",
      title: ["Paper Middle East", "معرض"],
      desc: "الموقع الرسمي لمعرض Paper Middle East، يعرض الفعالية والعارضين ومعلومات القطاع وتجربة الزوار لقطاع الورق والصناعات المرتبطة به.",
      features: [
        "🏢 موقع رسمي للمعرض",
        "🌍 عرض القطاع والعارضين",
        "📋 معلومات الفعالية والزوار",
        "📱 متجاوب مع جميع الأجهزة",
      ],
    },
    "05": {
      countryBadge: "🇪🇬 مصر",
      typeBadge: "متجر إلكتروني",
      roleBadge: "دوري: تطوير كامل · مشروع شخصي",
      title: ["NexCart", "متجر إلكتروني"],
      desc: "منصة تجارة إلكترونية متكاملة بكتالوج منتجات وسلة مشتريات وقائمة أمنيات ودفع عبر Stripe ونظام مستخدمين — لمنح الشركات متجراً إلكترونياً جاهزاً للتشغيل بتجربة شراء سلسة.",
      features: [
        "🛒 سلة مشتريات وقائمة أمنيات متكاملة",
        "💳 تكامل مع بوابة دفع Stripe",
        "🔐 تسجيل المستخدمين وإدارة الحسابات",
        "📱 تصميم يبدأ من الجوال (Mobile-first)",
      ],
    },
    "06": {
      countryBadge: "🇪🇬 مصر",
      typeBadge: "موقع معرض",
      roleBadge: "دوري: تحديثات وتحسينات",
      title: ["Print2Pack", "معرض"],
      desc: "الموقع الرسمي لمعرض Print2Pack، يعرض الفعالية والعارضين ومعلومات القطاع وتجربة الزوار لصناعة الطباعة والتغليف.",
      features: [
        "🏢 موقع رسمي للمعرض",
        "🌍 عرض القطاع والعارضين",
        "📋 معلومات الفعالية والزوار",
        "📱 متجاوب مع جميع الأجهزة",
      ],
    },
    "07": {
      countryBadge: "🇪🇬 مصر",
      typeBadge: "موقع شركة",
      roleBadge: "دوري: تحديثات مستمرة · عبر Anzemah",
      desc: "الموقع الرسمي لمعرض دولي للنسيج والملابس الجاهزة — عملت عليه عبر Anzemah. يمثّل الواجهة الرقمية الأساسية للمعرض، ويضم عرضاً للعارضين ومعلومات الفعالية ونظام تسجيل.",
      features: [
        "🏢 حضور رقمي رسمي للمعرض",
        "📋 عرض العارضين والتسجيل",
        "📱 متجاوب بالكامل مع جميع الأجهزة",
        "🌍 عميل دولي — سوق المغرب وأفريقيا",
      ],
    },
    "08": {
      countryBadge: "🇸🇦 السعودية",
      typeBadge: "موقع شركة",
      roleBadge: "دوري: من الهيكلة حتى الإطلاق",
      desc: "الموقع الرسمي لمجموعة الفرج، مجموعة أعمال سعودية تعمل في المقاولات والهندسة والتصنيع وحلول الأعمال الكهروميكانيكية المتكاملة.",
      features: [
        "🏢 حضور مؤسسي لعدة شركات",
        "⚙️ الخدمات الهندسية والمقاولات",
        "🏗️ عرض محفظة الشركات",
        "🇸🇦 موقع موجّه لقطاع الأعمال السعودي",
      ],
    },
    "09": {
      typeBadge: "متجر إلكتروني",
      roleBadge: "دوري: تطوير كامل · مشروع شخصي",
      title: ["Lampa", "متجر إلكتروني"],
      desc: "منصة تجارة إلكترونية مستوحاة من أمازون بكتالوج منتجات كامل وسلة مشتريات وخطوات دفع وروبوت دردشة بالذكاء الاصطناعي لدعم العملاء وواجهة تبدأ من الجوال — لتقديم تجربة تسوّق متكاملة.",
      features: [
        "🛍️ كتالوج منتجات وسلة متكاملة",
        "🤖 روبوت دردشة ذكي للرد على العملاء",
        "📱 يبدأ من الجوال ومتجاوب بالكامل",
        "⚡ تحميل سريع ودفع سلس",
      ],
    },
    "10": {
      countryBadge: "🇪🇬 مصر",
      typeBadge: "موقع معرض",
      roleBadge: "دوري: تحديثات مستمرة · عبر Anzemah",
      title: ["AFROPLAST", "معرض"],
      desc: "المنصة الرقمية الرسمية لمعرض AFROPLAST، أحد أبرز المعارض المتخصصة في تقنيات البلاستيك والمطاط والمنسوجات غير المنسوجة في مصر ومنطقة الشرق الأوسط وشمال أفريقيا. يعرض الموقع الفعالية والعارضين ومعلومات الزوار وتجربة التسجيل.",
      features: [
        "🏢 موقع رسمي للمعرض",
        "🌍 عرض العارضين والقطاع",
        "📋 تجربة تسجيل الزوار",
        "📱 متجاوب مع جميع الأجهزة",
      ],
    },
    "11": {
      countryBadge: "🇪🇬 مصر",
      typeBadge: "منصة تعليمية",
      roleBadge: "دوري: تطوير كامل",
      title: ["NeuroTech", "منصة الذكاء الاصطناعي والبيانات"],
      desc: "منصة تعليمية عربية متخصصة في الذكاء الاصطناعي وعلوم البيانات وتحليل البيانات. تجمع بين مسارات تعلّم منظمة ومشاريع عملية وإرشاد مهني وميزات موجّهة للتوظيف عبر نظام EliteBridge.",
      features: [
        "🤖 منصة تعلّم للذكاء الاصطناعي والبيانات",
        "📚 مسارات تعليمية منظمة",
        "💻 مشاريع ودورات عملية",
        "🚀 نظام EliteBridge للتوظيف والتطوير المهني",
      ],
    },
    "12": {
      countryBadge: "🇨🇭 سويسرا",
      typeBadge: "موقع تعليمي",
      roleBadge: "دوري: تحديثات مستمرة · عبر Anzemah",
      desc: "موقع احترافي للمدرسة السويسرية للإدارة (Swiss School of Management)، مدرسة أعمال دولية تقدّم برامج BBA وMBA وEMBA وDBA في عدة مواقع حول العالم.",
      features: [
        "🎓 عرض البرامج الأكاديمية",
        "🌍 شبكة حرم جامعي دولية",
        "📚 معلومات البرامج والقبول",
        "📱 موقع تعليمي متجاوب",
      ],
    },
    "13": {
      countryBadge: "🇪🇬 مصر",
      typeBadge: "صفحة هبوط",
      roleBadge: "دوري: تطوير كامل · نموذج تجريبي",
      title: ["صفحة هبوط", "لمقهى"],
      desc: "صفحة هبوط عصرية لمقهى، تعرض هوية العلامة التجارية والقائمة والخدمات وتجربة العملاء بواجهة متجاوبة وجذابة.",
      features: [
        "☕ عرض عصري لهوية المقهى",
        "📋 عرض القائمة والخدمات",
        "📱 تصميم متجاوب بالكامل",
        "✨ تجربة مستخدم تفاعلية وجذابة",
      ],
    },
    "14": {
      countryBadge: "🇪🇬 مصر",
      typeBadge: "صفحة هبوط",
      roleBadge: "دوري: تطوير كامل · نموذج تجريبي",
      title: ["صفحة هبوط", "لعيادة أسنان"],
      desc: "صفحة هبوط احترافية لعيادة أسنان — تشمل حجز المواعيد وملفات الأطباء وقائمة الخدمات وآراء المرضى وتصميماً متجاوباً محسّناً لتحويل زوار الموقع إلى مرضى.",
      features: [
        "📅 نموذج حجز مواعيد أونلاين",
        "👨‍⚕️ ملفات الأطباء وتخصصاتهم",
        "⭐ قسم آراء المرضى",
        "📱 تصميم يبدأ من الجوال",
      ],
    },
    "15": {
      countryBadge: "🇸🇦 السعودية",
      typeBadge: "موقع شركة",
      roleBadge: "دوري: من الهيكلة حتى الإطلاق",
      desc: "الحضور الرقمي لشركة Eastern Petra، إحدى شركات محفظة مجموعة الفرج السعودية.",
      features: [
        "🏢 موقع رسمي للشركة",
        "🇸🇦 حضور تجاري سعودي",
        "📱 تجربة متجاوبة",
        "🔗 مرتبط بمنظومة مجموعة الفرج",
      ],
    },
  },

  testimonials: {
    label: "03 — آراء العملاء",
    title1: "ماذا يقول",
    title2: "عملائي عن التعامل معي",
    sub: "آراء من الشركات التي بنيت لها مواقعها.",
    visit: "زيارة الموقع ←",
    sample: "نموذج — استبدله برأي حقيقي",
  },

  why: {
    label: "لماذا تعمل معي",
    title1: "ما الذي ستحصل عليه",
    title2: "عند العمل معي",
    items: [
      {
        icon: "🏢",
        title: "خبرة مع عملاء حقيقيين",
        desc: "خبرة في تسليم مواقع وأنظمة حقيقية لشركات فعلية — وليس مشاريع شخصية أو أكاديمية فقط. مواعيد تسليم حقيقية وملاحظات عملاء حقيقية.",
      },
      {
        icon: "🌍",
        title: "خبرة في السوقين المصري والسعودي",
        desc: "عملت مع مجموعة سعودية في المقاولات والصناعة ومع شركات في مصر — أفهم السوق والتوقعات وكيف أتواصل بفعالية مع الشركات المحلية.",
      },
      {
        icon: "🎯",
        title: "نهج يبدأ من هدف عملك",
        desc: "أركّز على ما يجب أن يحققه الموقع لشركتك — وليس على شكله التقني فقط. كل قرار أتخذه يخدم أهداف عملك.",
      },
      {
        icon: "🚀",
        title: "تسليم متكامل",
        desc: "من أول محادثة مروراً بالتخطيط والتطوير وحتى الإطلاق — أتولّى العملية كاملة، فلا تحتاج إلى التنسيق بين عدة أشخاص.",
      },
      {
        icon: "💬",
        title: "تواصل مباشر",
        desc: "تتواصل مباشرة مع الشخص الذي ينفّذ مشروعك — بلا مديري حسابات ولا وسطاء. قرارات أسرع وملاحظات أوضح ونتائج أفضل.",
      },
      {
        icon: "✅",
        title: "تسليم جاهز للتشغيل",
        desc: "مواقع وأنظمة مبنية لتُستخدم في بيئات عمل حقيقية — وليست نماذج أولية أو تجارب. سريعة وآمنة ومختبرة وجاهزة لعملائك الفعليين.",
      },
    ],
  },

  process: {
    label: "طريقة العمل",
    title1: "عملية واضحة",
    title2: "من البداية حتى الإطلاق",
    sub: "بسيطة وشفافة وتركّز على إنجاز مشروعك بالشكل الصحيح",
    steps: [
      {
        title: "الاستكشاف",
        desc: "نبدأ بفهم نشاطك وأهدافك وجمهورك وما تحتاجه بالضبط من المشروع. بلا افتراضات — متطلبات واضحة فقط.",
      },
      {
        title: "العرض والجدول الزمني",
        desc: "أحدد نطاق العمل وأقدّم تقديراً واضحاً للتكلفة وجدولاً زمنياً واقعياً للتسليم — لتعرف بالضبط ما المتوقع ومتى.",
      },
      {
        title: "التصميم والتطوير",
        desc: "أبني موقعك أو نظامك وأشاركك التقدم طوال فترة المشروع — فتبقى على اطلاع دائم ويمكنك إبداء ملاحظاتك أولاً بأول.",
      },
      {
        title: "المراجعة والتعديلات",
        desc: "تراجع العمل وأنفّذ التعديلات المطلوبة. رضاك يهمني — ولا ننتقل إلى الإطلاق حتى تكون راضياً عن النتيجة.",
      },
      {
        title: "الإطلاق والتسليم",
        desc: "نطلق المشروع وأسلّمك كل ما تحتاجه — الملفات وبيانات الدخول وإرشادات إدارة موقعك أو نظامك مستقبلاً.",
      },
    ],
  },

  about: {
    label: "من أنا",
    title1: "أبني مواقع",
    title2: "لشركات حقيقية.",
    p1Before: "أنا ",
    p1Name: "مازن مصطفى",
    p1After:
      "، مطوّر ويب مقيم في مصر. أساعد الشركات على تحويل خدماتها ومنتجاتها وخبراتها إلى مواقع واضحة واحترافية — خصوصاً شركات الصناعة والمقاولات — باستخدام ووردبريس وأطر حديثة مثل Next.js.",
    p2: "أعمل حالياً مطوّر ويب في Anzemah، شركة تطوير مواقع تخدم عملاء في المنطقة، إلى جانب عملي الحر. بنيت مواقع شركات لمجموعة سعودية في المقاولات والصناعة (AAFCE وEastern Petra وAl Faraj Group)، وعملت على مواقع معارض وتعليم وأعمال لعملاء في مصر والسعودية وخارجهما.",
    p3: "منهجي بسيط: أفهم النشاط أولاً، وأنظّم الخدمات والمحتوى بوضوح، وأبني بشكل صحيح، وأسلّم في الموعد. أركّز على النتائج — وليس على كتابة الكود فقط.",
    badgeTitle: "Anzemah — تطوير مواقع",
    badgeSub: "مطوّر ويب · وعمل حر أيضاً",
  },

  faq: {
    label: "الأسئلة الشائعة",
    title1: "الأسئلة ",
    title2: "الشائعة",
    sub: "كل ما تحتاج معرفته قبل أن نبدأ العمل معاً",
    items: [
      {
        question: "ما أنواع الشركات التي تعمل معها؟",
        answer:
          "عملت مع مجموعة سعودية في المقاولات والصناعة، ومنظمي معارض، ومدرسة أعمال دولية، وشركات في مصر. أي شركة قائمة تحتاج إلى موقع واضح واحترافي فهي مناسبة للعمل معي.",
      },
      {
        question: "كم يستغرق بناء الموقع؟",
        answer:
          "يعتمد على التعقيد. صفحة الهبوط البسيطة قد تجهز خلال 3–7 أيام. موقع الشركة يستغرق عادةً من 2 إلى 4 أسابيع. أما المتجر الإلكتروني أو نظام الأعمال فقد يستغرق من 4 إلى 8 أسابيع أو أكثر. ستحصل على جدول زمني واضح في العرض قبل أن نبدأ. كما يعتمد الوقت على سرعة وصول المحتوى والملاحظات مني إليك ومنك إليّ.",
      },
      {
        question: "كم تكلفة الموقع؟",
        answer:
          "تعتمد التكلفة على عدد الصفحات والمزايا والمحتوى. أرسل لي وصفاً لما تحتاجه وسأرسل لك عرض سعر واضحاً قبل بدء أي عمل، دون أي تكاليف مخفية.",
      },
      {
        question: "هل يمكنك مراجعة موقعي الحالي مجاناً؟",
        answer:
          "نعم. أرسل لي رابط موقعك وسأخبرك بأول ثلاثة أشياء سأراجعها: مدى وضوح عرض خدماتك، وتجربة الجوال، وسهولة تواصل العملاء معك.",
      },
      {
        question: "هل تتولى التصميم والتطوير معاً؟",
        answer:
          "نعم. أتولى المشروع كاملاً، من تحديد الشكل والانطباع العام لموقعك إلى بنائه وإطلاقه. وإذا كان لديك تصميم جاهز أو رؤية محددة فيمكنني العمل عليها أيضاً. ستشاهد التقدم أثناء العمل ويمكنك إبداء ملاحظاتك وطلب تعديلات قبل الإطلاق.",
      },
      {
        question: "هل يمكنك تحسين أو تحديث موقع قائم؟",
        answer:
          "نعم. إذا كان لديك موقع يحتاج إلى تحديثات أو أداء أفضل أو مزايا جديدة، فيمكنني فحصه وإخبارك بما هو ممكن. أتعامل بارتياح مع المواقع المبنية على ووردبريس ومع مشاريع React وNext.js المخصصة، بما فيها تلك التي بناها شخص آخر.",
      },
      {
        question: "هل تعمل مع عملاء في السعودية عن بُعد؟",
        answer:
          "نعم بالتأكيد. أعمل مع عملاء في السعودية عن بُعد بالكامل. يتم التواصل عبر واتساب أو البريد الإلكتروني أو مكالمات الفيديو، حسب ما يناسبك، وأعمل بارتياح بالعربية والإنجليزية. وتُشارك ملفات المشروع والتحديثات رقمياً طوال فترة العمل.",
      },
      {
        question: "من يملك الموقع، وهل تساعد في الاستضافة والدومين؟",
        answer:
          "أنت تملكه. بمجرد اكتمال المشروع وسداد مستحقاته، يصبح الموقع ومحتواه ملكاً لك. وأساعدك أيضاً في اختيار الدومين والاستضافة وإعدادهما، فلا تحتاج إلى التعامل مع الجانب التقني بنفسك.",
      },
      {
        question: "هل تقدّم دعماً بعد الإطلاق؟",
        answer:
          "نعم. بعد الإطلاق أكون متاحاً للمتابعة وتحديث المحتوى وإصلاح الأخطاء والتحسينات. ويمكننا الاتفاق على ترتيب للدعم يناسب شركتك.",
      },
      {
        question: "كيف نبدأ مشروعاً؟",
        answer:
          "ببساطة: أرسل لي رسالة عبر نموذج التواصل أدناه أو على واتساب. أخبرني قليلاً عن شركتك وما تحتاجه، وسأرد عليك خلال 24 ساعة لنناقش التفاصيل والخطوات التالية. ستتعامل معي مباشرة دون وسطاء.",
      },
    ],
  },

  finalCta: {
    label: "هل لديك مشروع في بالك؟",
    title1: "لنبنِه معاً",
    title2: "من أجل شركتك.",
    desc: "أرسل لي موقعك أو خدمات شركتك، وسأخبرك بأول ثلاثة أشياء سأراجعها.",
    start: "ابدأ مشروعك",
    whatsapp: "تحدث معي على واتساب",
  },

  contact: {
    label: "تواصل معي",
    title1: "أرسل لي موقعك",
    title2: "أو خدماتك.",
    sub: "سأرد عليك بأول ثلاثة أشياء سأراجعها أو أنظّمها",
    infoTitle: "تواصل معي",
    infoText:
      "سواء كان لديك مشروع جاهز للبدء أو تريد فقط معرفة الممكن — يسعدني أن أسمع عن شركتك وما تحتاجه.",
    email: "البريد الإلكتروني",
    whatsapp: "واتساب",
    location: "الموقع",
    locationValue: "القاهرة، مصر · متاح للعمل عن بُعد حول العالم",
    chat: "تحدث معي على واتساب ←",
    form: {
      name: "الاسم",
      namePh: "اسمك الكامل",
      email: "البريد الإلكتروني",
      emailPh: "your@email.com",
      whatsapp: "رقم واتساب",
      whatsappPh: "+966 5X XXX XXXX أو +20 1XX XXXX XXX",
      type: "نوع المشروع",
      typePh: "اختر نوع مشروعك",
      options: {
        "Business Website": "موقع شركة",
        "E-Commerce": "متجر إلكتروني",
        "Landing Page": "صفحة هبوط",
        "Dashboard / Business System": "لوحة تحكم / نظام أعمال",
        "WordPress Website": "موقع ووردبريس",
        "Website Redesign": "إعادة تصميم موقع",
        "Website Improvement": "تحسين موقع / دعم فني",
        Other: "أخرى",
      },
      message: "وصف المشروع",
      messagePh:
        "نشاط شركتك، وما تحتاجه، ورابط موقعك الحالي (إن وجد)...",
      send: "إرسال الرسالة",
    },
    errors: {
      name: "من فضلك أدخل اسمك (حرفان على الأقل).",
      email: "من فضلك أدخل بريداً إلكترونياً صحيحاً.",
      projectType: "من فضلك اختر نوع المشروع.",
      message: "من فضلك صف مشروعك (10 أحرف على الأقل).",
    },
    toastOk: "تم إرسال رسالتك! سأرد عليك قريباً. 🚀",
    toastFail:
      "تعذّر إرسال الرسالة. من فضلك تواصل معي عبر واتساب أو البريد الإلكتروني مباشرة.",
  },

  footer: {
    tagline: "تطوير مواقع · مصر والسعودية",
    email: "البريد",
    copy: "© 2026 مازن مصطفى سيد",
  },

  common: {
    whatsappAria: "تحدث معي على واتساب",
    arrow: "←",
  },
};

export const translations: Record<Lang, Dict> = { en, ar };
