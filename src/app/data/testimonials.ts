export type Testimonial = {
  /** Client's name, e.g. "Ahmed Al-Faraj" */
  name: string;
  /** Job title, in whichever languages you have */
  role: { en?: string; ar?: string };
  /** Company name */
  company: string;
  /**
   * The client's own words. Fill in the language(s) you actually have —
   * if only one is filled, it is shown in both versions of the site
   * (with the right text direction). Do NOT translate or polish it
   * without the client's approval.
   */
  quote: { en?: string; ar?: string };
  /** Optional: link to the website you built for them */
  href?: string;
};

/**
 * ✅ ADD REAL CLIENT REVIEWS HERE (with the client's permission).
 *
 * While this list is empty:
 *   - in production (Vercel) the "Client Feedback" section is hidden,
 *   - in `npm run dev` it shows clearly-marked SAMPLE cards so you can see the design.
 *
 * Example:
 *   {
 *     name: "Client Name",
 *     role: { en: "Marketing Manager", ar: "مدير التسويق" },
 *     company: "Company Name",
 *     quote: { ar: "…كلام العميل الحقيقي هنا…" },
 *     href: "https://client-website.com",
 *   },
 */
export const testimonials: Testimonial[] = [
  {
    name: "Al Faraj Team",
    role: {
      ar: "ممثل الشركة",
      en: "Company Representative",
    },
    company: "Al Faraj Group",
    quote: {
      ar: "بشمهندس مازن كان متعاون جدًا في الشغل، وفاهم المطلوب من البداية. الشغل اتنفذ بشكل ممتاز والتسليم كان في الموعد المتفق عليه، وشكرًا على المجهود.",
    },
    href: "https://alfarajgroupsa.com",
  },
  {
    name: "AAFCE Team",
    role: {
      ar: "ممثل الشركة",
      en: "Company Representative",
    },
    company: "AAFCE",
    quote: {
      ar: "التعامل مع بشمهندس مازن كان ممتاز، وكان حريص على تنفيذ التفاصيل المطلوبة والاهتمام بكل الملاحظات. النتيجة كانت مرضية جدًا.",
    },
    href: "https://aafce.alfarajgroupsa.com",
  },
  {
    name: "Eastern Petra Team",
    role: {
      ar: "ممثل الشركة",
      en: "Company Representative",
    },
    company: "Eastern Petra",
    quote: {
      ar: "تم تقديم خدمات الشركة وأنشطتها من خلال موقع إلكتروني منظم ومتجاوب، يعكس هويتنا التجارية ويوفر للزوار تجربة واضحة في الوصول إلى المعلومات.",
    },
    href: "https://easternpetra.host",
  },
  {
    name: "Paper Middle East Team",
    role: {
      ar: "فريق المعرض",
      en: "Exhibition Team",
    },
    company: "Paper Middle East",
    quote: {
      ar: "شغل احترافي والتزام في المواعيد، والتواصل كان مستمر خلال مراحل التنفيذ. قدر ينفذ المطلوب بالشكل اللي كنا محتاجينه.",
    },
    href: "https://paperme-saudi.com",
  },

  {
    name: "AFROPLAST Team",
    role: {
      ar: "فريق المعرض",
      en: "Exhibition Team",
    },
    company: "AFROPLAST",
    quote: {
      ar: "بشمهندس مازن قدم شغل كويس جدًا وكان مهتم بالتفاصيل، والتعديلات اتنفذت بشكل سريع. تجربة تعامل موفقة وإن شاء الله يكون في تعاون تاني.",
    },
    href: "https://afroplast.com",
  },
];

/** Dev-only placeholders – never rendered in production. */
export const sampleTestimonials: Testimonial[] = [
  {
    name: "Client Name",
    role: { en: "Job Title", ar: "المسمى الوظيفي" },
    company: "Company",
    quote: {
      en: "Write the client's real words here — what they needed, how the work went, and what changed for their business.",
      ar: "اكتب هنا كلام العميل الحقيقي — ماذا كان يحتاج، وكيف سار العمل، وما الذي تغيّر في عمله.",
    },
  },
  {
    name: "Client Name",
    role: { en: "Job Title", ar: "المسمى الوظيفي" },
    company: "Company",
    quote: {
      en: "Write the client's real words here — what they needed, how the work went, and what changed for their business.",
      ar: "اكتب هنا كلام العميل الحقيقي — ماذا كان يحتاج، وكيف سار العمل، وما الذي تغيّر في عمله.",
    },
  },
  {
    name: "Client Name",
    role: { en: "Job Title", ar: "المسمى الوظيفي" },
    company: "Company",
    quote: {
      en: "Write the client's real words here — what they needed, how the work went, and what changed for their business.",
      ar: "اكتب هنا كلام العميل الحقيقي — ماذا كان يحتاج، وكيف سار العمل، وما الذي تغيّر في عمله.",
    },
  },
];

/** True only in `npm run dev` while the list above is empty. */
export const showingSamples =
  testimonials.length === 0 && process.env.NODE_ENV !== "production";

/** What the section actually renders (empty → section hidden). */
export const visibleTestimonials: Testimonial[] = testimonials.length
  ? testimonials
  : showingSamples
  ? sampleTestimonials
  : [];

/** Section label number; skips 03 automatically while the section is hidden. */
export const sectionNo = (n: number) =>
  String(visibleTestimonials.length ? n : n - 1).padStart(2, "0");
