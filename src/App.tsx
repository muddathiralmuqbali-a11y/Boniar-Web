import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Building2,
  Check,
  ChevronRight,
  Clock,
  Home,
  Languages,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
  Trees,
  Users,
  X,
} from "lucide-react";

type Lang = "en" | "ar";
type Route = "home" | "city" | "wadi-zaha" | "hay-alahlam";
type DistrictKey = "wadi-zaha" | "hay-alahlam";

const assets = {
  hero: "/assets/cities/sultan-haitham-hero.png",
  family: "/assets/family-life.png",
  city: "/assets/cities/sultan-haitham-landscape.png",
  community: "/assets/community-walkway.png",
  wadi: "/assets/districts/wadi-zaha.png",
  alahlam: "/assets/districts/hay-alahlam.png",
  logoEn: "/assets/logos/boniar-logo-en.svg",
  logoAr: "/assets/logos/boniar-logo-ar.svg",
  peopleFamily: "/assets/people/omani-family-life.png",
  peopleCouple: "/assets/people/omani-neighborhood-walk.png",
  omanElder: "/assets/oman/heritage-elder.png",
  omanYoung: "/assets/oman/heritage-young.png",
  omanRoad: "/assets/oman/hajar-road.png",
  omanArches: "/assets/oman/oman-arches.png",
  omanFuture: "/assets/oman/future-city-aerial.png",
  founderEsam: "/assets/founders/esam-al-harthi-original.png",
  founderMohammed: "/assets/founders/mohammed-al-harthi-original.png",
};

const districtKeys: DistrictKey[] = ["wadi-zaha", "hay-alahlam"];

const routeMap: Record<string, Route> = {
  "/": "home",
  "/city/sultan-haitham": "city",
  "/district/wadi-zaha": "wadi-zaha",
  "/district/hay-alahlam": "hay-alahlam",
};

const copy = {
  en: {
    skip: "Skip to content",
    brandSub: "Future Cities Oman",
    nav: [
      { label: "Future Cities", href: "#future-cities" },
      { label: "Sultan Haitham", route: "/city/sultan-haitham" },
      { label: "Districts", href: "#districts" },
      { label: "Contact", href: "#lead-form" },
    ],
    language: "العربية",
    menu: "Open menu",
    close: "Close menu",
    requestOptions: "Request Available Options",
    exploreCity: "Explore Sultan Haitham City",
    exploreDistrict: "Explore District",
    whatsapp: "WhatsApp",
    bookViewing: "Book a Viewing",
    shortlist: "Request Shortlist",
    heroTitle: "Future Living Starts Here.",
    heroBody:
      "Future-city opportunities in Oman, starting with Sultan Haitham City. Boniar helps you find suitable options with private guidance, current availability, and a shortlist prepared around your purpose.",
    heroTrust: ["Private guidance", "Current availability", "Shortlist prepared for you"],
    omanStoryKicker: "Why Oman, why now",
    omanStoryTitle: "Oman gives the opportunity its soul.",
    omanStoryBody:
      "The decision is not only about a unit. It is about a country with mountain roads, generous family culture, warm architecture, and a future-city vision that is already becoming visible in Sultan Haitham City.",
    omanStoryStats: ["Vision 2040 direction", "Family-first lifestyle", "Heritage shaped for the future"],
    omanStoryCta: "Ask for options in Sultan Haitham City",
    cityIntroTitle: "Sultan Haitham City is the starting point.",
    cityIntroBody:
      "Linked to Oman Vision 2040, Sultan Haitham City is designed around walkable neighbourhoods, green open spaces, family services, and long-term urban growth. Our focus is simple: help visitors act with confidence while current opportunities can still be compared.",
    homeDetailsTitle: "A Clearer Way to Compare Sultan Haitham City",
    homeDetailsBody:
      "The homepage now keeps the decision path visible: understand the city, compare the two districts, then request options matched to budget, timing, and lifestyle.",
    homeDetails: [
      {
        title: "Vision 2040 Context",
        body: "Sultan Haitham City is part of Oman’s future-city direction, with planning that supports walkability, public realm, family services, and long-term urban growth.",
      },
      {
        title: "District-First Search",
        body: "Start with Wadi Zaha or Hay Al Ahlam, then narrow the shortlist by unit type, budget range, lifestyle, and viewing timing.",
      },
      {
        title: "Current Availability",
        body: "Visitors can request available options before spending time on viewings, so the next action is based on relevant choices.",
      },
      {
        title: "No-Pressure Coordination",
        body: "Boniar prepares a focused shortlist, explains the difference between options, and coordinates next steps privately.",
      },
    ],
    futureCitiesTitle: "Future Cities",
    futureCitiesBody:
      "We track Oman’s future-city direction, but today’s conversion focus stays on the city that has started: Sultan Haitham City.",
    active: "Explore now",
    comingSoon: "Coming soon",
    futureCities: [
      {
        title: "Sultan Haitham City",
        body: "Oman’s future-city opportunity to explore now, planned around neighbourhood life, landscape, public services, and Vision 2040 growth.",
        cta: "View city details",
        route: "/city/sultan-haitham",
      },
      {
        title: "Al Khuwair Downtown",
        body: "A future mixed-use downtown and waterfront transformation for Muscat. Boniar will follow new opportunities as they open.",
      },
      {
        title: "A’Thuraya City",
        body: "A future city planned for sustainable urban living near key Muscat destinations. Details will be added when active opportunities open.",
      },
    ],
    districtsTitle: "Explore Districts",
    districtsBody:
      "Explore the two Sultan Haitham City districts available for comparison now. Choose Wadi Zaha or Hay Al Ahlam, then request current options.",
    districts: {
      "wadi-zaha": {
        title: "Wadi Zaha District",
        arabic: "وادي زها",
        short:
          "A landscaped district with a broad residential mix and family-led amenities, developed by Al Ahly Sabbour.",
        pageTitle: "Wadi Zaha District",
        pageBody:
          "Wadi Zaha brings together residences, gardens, retail moments, pools, and everyday amenities inside Sultan Haitham City. It is suited for visitors comparing apartment, townhouse, villa, or larger-family options.",
        developer: "Developer context: Al Ahly Sabbour",
        unitFit: "Apartments, duplexes, townhouses, villas, and penthouse-style options where available.",
        highlights: ["Landscape-led living", "Residential variety", "Retail and amenity access", "Good fit for early shortlist requests"],
        faq: [
          ["Can Boniar confirm current availability?", "Yes. Submit your preferred budget and unit type so we can prepare suitable current options."],
          ["Is it only for families?", "The district works for family living, long-term planning, and visitors comparing different unit sizes."],
          ["Can I request a viewing?", "Yes. Use the viewing request and we will coordinate around your preferred timing."],
        ],
      },
      "hay-alahlam": {
        title: "Hay Al Ahlam District",
        arabic: "حي الأحلام",
        short:
          "A villa-focused district connected to Dream Villa, built around privacy, green walkways, and family living.",
        pageTitle: "Hay Al Ahlam District",
        pageBody:
          "Hay Al Ahlam is presented for visitors looking for villa living inside Sultan Haitham City. The story is quieter: privacy, green movement, community spaces, and a stronger fit for families who want room to grow.",
        developer: "Developer context: Dream Villa",
        unitFit: "Standalone villa opportunities and family-focused layouts where available.",
        highlights: ["Villa-led living", "Family privacy", "Green walkways", "Private viewing fit"],
        faq: [
          ["Is Hay Al Ahlam focused on villas?", "Yes. The district is best presented to visitors seeking villa privacy and family scale."],
          ["Can I compare it with Wadi Zaha?", "Yes. Boniar can prepare a short comparison based on budget, lifestyle, and timing."],
          ["What action should I take first?", "Request available options so we can confirm the best-fit choices before a viewing."],
        ],
      },
    },
    cityPage: {
      title: "Sultan Haitham City",
      body:
        "A future-city environment for Oman’s next chapter: planned neighbourhoods, green corridors, public amenities, and residential choices that support modern family life.",
      points: ["Aligned with Oman Vision 2040", "Neighbourhood-led master planning", "Green movement and public-realm focus", "Two districts to explore now"],
      ctaTitle: "Start by exploring the districts.",
      ctaBody:
        "We keep the decision simple: compare Wadi Zaha and Hay Al Ahlam, then request a current shortlist matched to your purpose and budget.",
    },
    formTitle: "Request Available Options",
    formIntro:
      "Share your preferred district and budget. We will prepare a focused shortlist and guide the next action without pressure.",
    formLabels: {
      name: "Full name",
      phone: "Phone or WhatsApp",
      district: "Preferred district",
      budget: "Budget range",
      purpose: "Purpose",
      message: "Message",
      submit: "Send Request",
      success: "Thank you. Your request is ready, and the selected district has been captured for follow-up.",
    },
    formOptions: {
      open: "Not sure yet",
      wadi: "Wadi Zaha District",
      alahlam: "Hay Al Ahlam District",
      living: "Family living",
      planning: "Future planning",
      compare: "Compare options",
    },
    placeholders: {
      name: "Your name",
      phone: "+968 0000 0000",
      budget: "Example: OMR 80k - 140k",
      message: "Tell us your timing, preferred unit type, and what matters most.",
    },
    contact: {
      title: "Contact Boniar",
      phone: "+968 0000 0000",
      email: "hello@boniar.om",
      location: "Sultan Haitham City focus, Oman",
    },
    footer:
      "Future-city opportunities in Oman, starting with Sultan Haitham City.",
    foundersKicker: "Get in touch",
    foundersTitle: "Contact the Founders",
    foundersBody: "Speak directly with the founders for personalized guidance.",
    founderEmail: "Email the Founder",
    founderContact: "Contact",
    founderNote:
      "Boniar is dedicated to offering refined living experiences in Oman. We blend elegance, community, and trust in every option we present.",
    founderPrompt: "Let's find your next home.",
    founders: [
      {
        name: "Esam Al Harthi",
        role: "Founder",
        body: "Guiding visitors with calm comparison, current availability, and a clear next step.",
        email: "hello@boniar.om",
      },
      {
        name: "Mohammed Al Harthi",
        role: "Founder",
        body: "Focused on thoughtful options, private coordination, and no-pressure viewing support.",
        email: "hello@boniar.om",
      },
    ],
    peopleTitle: "A calmer next move for your family.",
    peopleBody:
      "When the city feels right, the next step should feel simple. Share your preferred district and we will prepare a focused shortlist before any viewing.",
    peopleAlt: "Happy Omani family smiling together",
  },
  ar: {
    skip: "تجاوز إلى المحتوى",
    brandSub: "المدن المستقبلية في عُمان",
    nav: [
      { label: "المدن المستقبلية", href: "#future-cities" },
      { label: "مدينة السلطان هيثم", route: "/city/sultan-haitham" },
      { label: "الأحياء", href: "#districts" },
      { label: "تواصل", href: "#lead-form" },
    ],
    language: "English",
    menu: "فتح القائمة",
    close: "إغلاق القائمة",
    requestOptions: "اطلب الخيارات المتاحة",
    exploreCity: "اكتشف مدينة السلطان هيثم",
    exploreDistrict: "استكشف الحي",
    whatsapp: "واتساب",
    bookViewing: "احجز معاينة",
    shortlist: "اطلب قائمة مختصرة",
    heroTitle: "حياة المستقبل تبدأ هنا.",
    heroBody:
      "فرص المدن المستقبلية في عُمان، والبداية من مدينة السلطان هيثم. تساعدك بونيار في الوصول إلى الخيارات المناسبة مع إرشاد خاص وتوفر حالي وقائمة مختصرة تناسب هدفك.",
    heroTrust: ["إرشاد خاص", "توفر حالي", "قائمة مختصرة لك"],
    omanStoryKicker: "لماذا عُمان الآن",
    omanStoryTitle: "عُمان تمنح الفرصة روحها.",
    omanStoryBody:
      "القرار ليس عن وحدة فقط. هو عن بلد يجمع الجبال والضيافة العائلية والعمارة الدافئة ورؤية المدن المستقبلية التي بدأت تظهر في مدينة السلطان هيثم.",
    omanStoryStats: ["اتجاه رؤية 2040", "نمط حياة عائلي", "أصالة تتجه للمستقبل"],
    omanStoryCta: "اطلب خيارات مدينة السلطان هيثم",
    cityIntroTitle: "مدينة السلطان هيثم هي نقطة البداية.",
    cityIntroBody:
      "ترتبط مدينة السلطان هيثم برؤية عُمان 2040، وتقوم على أحياء قابلة للمشي ومساحات خضراء وخدمات عائلية ونمو حضري طويل المدى. هدفنا واضح: مساعدة الزوار على اتخاذ خطوة بثقة بينما يمكن مقارنة الخيارات الحالية.",
    homeDetailsTitle: "طريقة أوضح لمقارنة مدينة السلطان هيثم",
    homeDetailsBody:
      "يحافظ الموقع على مسار القرار واضحاً: فهم المدينة، مقارنة الحيين، ثم طلب خيارات مناسبة للميزانية والتوقيت ونمط الحياة.",
    homeDetails: [
      {
        title: "سياق رؤية 2040",
        body: "مدينة السلطان هيثم جزء من اتجاه المدن المستقبلية في عُمان، بتخطيط يدعم المشي والمساحات العامة والخدمات العائلية والنمو الحضري طويل المدى.",
      },
      {
        title: "بحث يبدأ من الحي",
        body: "ابدأ بوادي زها أو حي الأحلام، ثم ضيق القائمة حسب نوع الوحدة والميزانية ونمط الحياة وتوقيت المعاينة.",
      },
      {
        title: "توفر حالي",
        body: "يمكن للزوار طلب الخيارات المتاحة قبل قضاء الوقت في المعاينات، حتى تكون الخطوة التالية مبنية على اختيارات مناسبة.",
      },
      {
        title: "تنسيق بدون ضغط",
        body: "تجهز بونيار قائمة مختصرة، وتوضح الفرق بين الخيارات، وتنسق الخطوات التالية بخصوصية.",
      },
    ],
    futureCitiesTitle: "المدن المستقبلية",
    futureCitiesBody:
      "نتابع اتجاه المدن المستقبلية في عُمان، لكن تركيز التحويل اليوم يبقى على المدينة التي بدأت: مدينة السلطان هيثم.",
    active: "استكشف الآن",
    comingSoon: "قريباً",
    futureCities: [
      {
        title: "مدينة السلطان هيثم",
        body: "فرصة المدن المستقبلية في عُمان للاستكشاف الآن، بتخطيط يركز على حياة الأحياء والطبيعة والخدمات ورؤية 2040.",
        cta: "استعرض تفاصيل المدينة",
        route: "/city/sultan-haitham",
      },
      {
        title: "الخوير داون تاون",
        body: "تحول مستقبلي متعدد الاستخدامات لوسط وواجهة مسقط. ستتابع بونيار الفرص الجديدة عند فتحها.",
      },
      {
        title: "مدينة الثريا",
        body: "مدينة مستقبلية مخططة لحياة حضرية مستدامة بالقرب من وجهات رئيسية في مسقط. ستضاف التفاصيل عند توفر فرص نشطة.",
      },
    ],
    districtsTitle: "استكشف الأحياء",
    districtsBody:
      "استكشف الحيين المتاحين للمقارنة الآن داخل مدينة السلطان هيثم. اختر وادي زها أو حي الأحلام ثم اطلب الخيارات الحالية.",
    districts: {
      "wadi-zaha": {
        title: "حي وادي زها",
        arabic: "وادي زها",
        short:
          "حي بتصميم طبيعي وخيارات سكنية متنوعة ومرافق تناسب العائلة، بتطوير من الأهلي صبور.",
        pageTitle: "حي وادي زها",
        pageBody:
          "يجمع وادي زها بين المساكن والحدائق واللحظات التجارية والمسابح والمرافق اليومية داخل مدينة السلطان هيثم. يناسب الزوار الذين يقارنون بين الشقق والتاون هاوس والفلل وخيارات العائلة الأكبر.",
        developer: "سياق المطور: الأهلي صبور",
        unitFit: "شقق، دوبلكس، تاون هاوس، فلل، وخيارات أكبر حسب التوفر.",
        highlights: ["حياة مرتبطة بالطبيعة", "تنوع سكني", "وصول للمرافق والخدمات", "مناسب لطلب قائمة مختصرة مبكرة"],
        faq: [
          ["هل يمكن لبونيار تأكيد التوفر الحالي؟", "نعم. أرسل الميزانية ونوع الوحدة المفضل لنجهز الخيارات الحالية المناسبة."],
          ["هل الحي للعائلات فقط؟", "يناسب الحي حياة العائلة والتخطيط طويل المدى ومقارنة أحجام مختلفة من الوحدات."],
          ["هل يمكنني طلب معاينة؟", "نعم. استخدم طلب المعاينة وسننسق حسب الوقت المناسب لك."],
        ],
      },
      "hay-alahlam": {
        title: "حي الأحلام",
        arabic: "Hay Al Ahlam",
        short:
          "حي يركز على الفلل ويرتبط بدريم فيلا، مع خصوصية وممرات خضراء وحياة عائلية.",
        pageTitle: "حي الأحلام / Hay Al Ahlam",
        pageBody:
          "يُعرض حي الأحلام للزوار الباحثين عن حياة الفلل داخل مدينة السلطان هيثم. الفكرة أكثر هدوءاً: خصوصية، حركة خضراء، مساحات مجتمعية، وملاءمة أقوى للعائلات التي تريد مساحة للنمو.",
        developer: "سياق المطور: Dream Villa",
        unitFit: "فرص فلل مستقلة وتصاميم عائلية حسب التوفر.",
        highlights: ["حياة فلل", "خصوصية للعائلة", "ممرات خضراء", "مناسب للمعاينة الخاصة"],
        faq: [
          ["هل يركز حي الأحلام على الفلل؟", "نعم. الحي مناسب للزوار الباحثين عن خصوصية الفلل ومساحة العائلة."],
          ["هل يمكن مقارنته بوادي زها؟", "نعم. يمكن لبونيار تجهيز مقارنة قصيرة حسب الميزانية ونمط الحياة والتوقيت."],
          ["ما أول خطوة؟", "اطلب الخيارات المتاحة حتى نؤكد أنسب الاختيارات قبل المعاينة."],
        ],
      },
    },
    cityPage: {
      title: "مدينة السلطان هيثم",
      body:
        "بيئة مدينة مستقبلية لفصل عُمان القادم: أحياء مخططة، ممرات خضراء، مرافق عامة، وخيارات سكنية تدعم الحياة العائلية الحديثة.",
      points: ["مرتبطة برؤية عُمان 2040", "تخطيط قائم على الأحياء", "تركيز على الحركة الخضراء والمساحات العامة", "حيان للاستكشاف الآن"],
      ctaTitle: "ابدأ باستكشاف الأحياء.",
      ctaBody:
        "نبسط القرار: قارن بين وادي زها وحي الأحلام، ثم اطلب قائمة حالية مختصرة مناسبة لهدفك وميزانيتك.",
    },
    formTitle: "اطلب الخيارات المتاحة",
    formIntro:
      "شارك الحي والميزانية المفضلة. سنجهز قائمة مركزة ونرشدك للخطوة التالية بدون ضغط.",
    formLabels: {
      name: "الاسم الكامل",
      phone: "الهاتف أو واتساب",
      district: "الحي المفضل",
      budget: "نطاق الميزانية",
      purpose: "الغرض",
      message: "الرسالة",
      submit: "إرسال الطلب",
      success: "شكراً لك. تم تجهيز طلبك وتم حفظ الحي المختار للمتابعة.",
    },
    formOptions: {
      open: "غير متأكد بعد",
      wadi: "حي وادي زها",
      alahlam: "حي الأحلام",
      living: "سكن عائلي",
      planning: "تخطيط مستقبلي",
      compare: "مقارنة الخيارات",
    },
    placeholders: {
      name: "اسمك",
      phone: "+968 0000 0000",
      budget: "مثال: 80 ألف - 140 ألف ريال",
      message: "اكتب التوقيت ونوع الوحدة وما يهمك أكثر.",
    },
    contact: {
      title: "تواصل مع بونيار",
      phone: "+968 0000 0000",
      email: "hello@boniar.om",
      location: "تركيز مدينة السلطان هيثم، عُمان",
    },
    footer: "فرص المدن المستقبلية في عُمان، والبداية من مدينة السلطان هيثم.",
    foundersKicker: "تواصل معنا",
    foundersTitle: "تواصل مع المؤسسين",
    foundersBody: "تحدث مباشرة مع المؤسسين للحصول على إرشاد شخصي.",
    founderEmail: "راسل المؤسس",
    founderContact: "تواصل",
    founderNote:
      "تعمل بونيار على تقديم تجارب سكنية راقية في عُمان، ونمزج بين الأناقة والمجتمع والثقة في كل خيار نعرضه.",
    founderPrompt: "لنجد منزلك القادم.",
    founders: [
      {
        name: "عصام الحارثي",
        role: "المؤسس",
        body: "إرشاد هادئ للمقارنة بين الخيارات والتوفر الحالي والخطوة التالية بوضوح.",
        email: "hello@boniar.om",
      },
      {
        name: "محمد الحارثي",
        role: "المؤسس",
        body: "تركيز على الخيارات المناسبة والتنسيق الخاص ودعم المعاينة بدون ضغط.",
        email: "hello@boniar.om",
      },
    ],
    peopleTitle: "خطوة أهدأ لعائلتك.",
    peopleBody:
      "عندما تشعر أن المدينة مناسبة، يجب أن تكون الخطوة التالية بسيطة. شارك الحي المفضل وسنجهز قائمة مختصرة قبل أي معاينة.",
    peopleAlt: "عائلة عُمانية سعيدة تبتسم معاً",
  },
} as const;

function routeFromHash(): Route {
  const path = window.location.hash.replace(/^#/, "") || "/";
  return routeMap[path] ?? "home";
}

function setRoute(path: string) {
  window.location.hash = path;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function App() {
  const [lang, setLang] = useState<Lang>("en");
  const [route, setCurrentRoute] = useState<Route>(() => routeFromHash());
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [preferredDistrict, setPreferredDistrict] = useState<string>("open");
  const t = copy[lang];
  const isArabic = lang === "ar";

  useEffect(() => {
    const updateRoute = () => setCurrentRoute(routeFromHash());
    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
  }, [isArabic, lang]);

  useEffect(() => {
    if (route === "wadi-zaha" || route === "hay-alahlam") {
      setPreferredDistrict(route);
    }
  }, [route]);

  const activeDistrict = route === "wadi-zaha" || route === "hay-alahlam" ? t.districts[route] : null;
  const districtImage = route === "hay-alahlam" ? assets.alahlam : assets.wadi;

  const navItems = useMemo(() => t.nav, [t.nav]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  function requestForDistrict(key: DistrictKey) {
    setPreferredDistrict(key);
    document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        {t.skip}
      </a>

        <SiteHeader
          lang={lang}
          navItems={navItems}
          menuOpen={menuOpen}
          setLang={setLang}
          setMenuOpen={setMenuOpen}
          route={route}
          labels={{ brandSub: t.brandSub, language: t.language, menu: t.menu, close: t.close, requestOptions: t.requestOptions }}
        />

      {menuOpen && (
        <MobileNav
          navItems={navItems}
          close={() => setMenuOpen(false)}
          requestOptions={t.requestOptions}
        />
      )}

      <main id="main">
        {route === "home" && (
          <HomePage
            t={t}
            isArabic={isArabic}
            requestForDistrict={requestForDistrict}
          />
        )}

        {route === "city" && (
          <CityPage
            t={t}
            isArabic={isArabic}
            requestForDistrict={requestForDistrict}
          />
        )}

        {activeDistrict && (
          <DistrictPage
            district={activeDistrict}
            image={districtImage}
            isArabic={isArabic}
            labels={t}
            districtKey={route as DistrictKey}
            requestForDistrict={requestForDistrict}
          />
        )}

        <FoundersSection t={t} isArabic={isArabic} />
        <PeopleCue t={t} isArabic={isArabic} />
        <LeadSection
          t={t}
          preferredDistrict={preferredDistrict}
          setPreferredDistrict={setPreferredDistrict}
          submitted={submitted}
          onSubmit={onSubmit}
        />
      </main>

      <StickyAction label={t.requestOptions} />
      <Footer t={t} lang={lang} />
    </div>
  );
}

function SiteHeader({
  lang,
  navItems,
  menuOpen,
  setLang,
  setMenuOpen,
  labels,
}: {
  lang: Lang;
  navItems: readonly ({ label: string; href?: string; route?: string })[];
  menuOpen: boolean;
  setLang: (lang: Lang) => void;
  setMenuOpen: (value: boolean) => void;
  route: Route;
  labels: { brandSub: string; language: string; menu: string; close: string; requestOptions: string };
}) {
  return (
    <header className="site-header" aria-label="Primary navigation">
      <button className="brand brand-button" type="button" onClick={() => setRoute("/")}>
        <BrandMark lang={lang} />
      </button>

      <nav className="desktop-nav" aria-label="Main">
        {navItems.map((item) =>
          item.route ? (
            <button key={item.label} type="button" onClick={() => setRoute(item.route!)}>
              {item.label}
            </button>
          ) : (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ),
        )}
      </nav>

      <div className="header-actions">
        <button
          className="lang-button"
          type="button"
          onClick={() => setLang(lang === "ar" ? "en" : "ar")}
          aria-label="Switch language"
        >
          <Languages aria-hidden="true" size={18} />
          <span>{labels.language}</span>
        </button>
        <a className="nav-cta" href="#lead-form">
          {labels.requestOptions}
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? labels.close : labels.menu}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}

function BrandMark({ lang }: { lang: Lang }) {
  return (
    <img
      className="brand-logo"
      src={lang === "ar" ? assets.logoAr : assets.logoEn}
      alt={lang === "ar" ? "Boniar - المدن المستقبلية في عُمان" : "Boniar - Future Cities Oman"}
      width="512"
      height="168"
    />
  );
}

function MobileNav({
  navItems,
  close,
  requestOptions,
}: {
  navItems: readonly ({ label: string; href?: string; route?: string })[];
  close: () => void;
  requestOptions: string;
}) {
  return (
    <div className="mobile-panel" role="dialog" aria-label="Mobile navigation">
      {navItems.map((item) =>
        item.route ? (
          <button
            key={item.label}
            type="button"
            onClick={() => {
              setRoute(item.route!);
              close();
            }}
          >
            {item.label}
            <ChevronRight aria-hidden="true" size={18} />
          </button>
        ) : (
          <a key={item.label} href={item.href} onClick={close}>
            {item.label}
            <ChevronRight aria-hidden="true" size={18} />
          </a>
        ),
      )}
      <a className="mobile-primary" href="#lead-form" onClick={close}>
        {requestOptions}
      </a>
    </div>
  );
}

function HomePage({
  t,
  isArabic,
  requestForDistrict,
}: {
  t: (typeof copy)["en"] | (typeof copy)["ar"];
  isArabic: boolean;
  requestForDistrict: (key: DistrictKey) => void;
}) {
  return (
    <>
      <Hero t={t} isArabic={isArabic} />
      <TrustStrip items={t.heroTrust} />
      <OmanStory t={t} isArabic={isArabic} />

      <section className="city-intro-section" id="sultan-haitham" aria-labelledby="city-intro-title">
        <div className="city-intro-panel">
          <div className="section-copy">
            <h2 id="city-intro-title">{t.cityIntroTitle}</h2>
            <p>{t.cityIntroBody}</p>
            <div className="section-actions">
              <button className="primary-button" type="button" onClick={() => setRoute("/city/sultan-haitham")}>
                {t.exploreCity}
                <ArrowUpRight aria-hidden="true" size={18} />
              </button>
              <a className="text-link" href="#lead-form">
                {t.requestOptions}
              </a>
            </div>
          </div>
          <div className="city-intro-media" aria-hidden="true">
            <img src={assets.omanFuture} alt="" width="1536" height="864" loading="lazy" />
            <img src={assets.peopleFamily} alt="" width="1792" height="1024" loading="lazy" />
          </div>
        </div>
      </section>

      <HomeDetails t={t} />
      <FutureCities t={t} />
      <DistrictCards t={t} requestForDistrict={requestForDistrict} />
      <ConversionBand t={t} />
    </>
  );
}

function Hero({ t, isArabic }: { t: (typeof copy)["en"] | (typeof copy)["ar"]; isArabic: boolean }) {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <img
        className="hero-image"
        src={assets.hero}
        alt={isArabic ? "فيلا حديثة ضمن مدينة مستقبلية في عُمان مع الجبال عند الغروب" : "Modern villa in an Oman future city setting with mountains at sunset"}
        width="1792"
        height="1024"
      />
      <div className="hero-overlay" />
      <div className="hero-content">
        <h1 id="hero-title">{t.heroTitle}</h1>
        <p>{t.heroBody}</p>
        <div className="hero-actions">
          <a className="primary-button" href="#lead-form">
            {t.requestOptions}
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
          <button className="secondary-button" type="button" onClick={() => setRoute("/city/sultan-haitham")}>
            {t.exploreCity}
          </button>
        </div>
      </div>
      <div className="hero-stats" aria-label="Boniar highlights">
        {t.heroTrust.map((item) => (
          <div key={item}>
            <strong>{item}</strong>
            <span>Sultan Haitham City</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function TrustStrip({ items }: { items: readonly string[] }) {
  return (
    <section className="trust-strip" aria-label="Conversion trust points">
      {items.map((item) => (
        <div key={item}>
          <Check aria-hidden="true" size={18} />
          <span>{item}</span>
        </div>
      ))}
    </section>
  );
}

function OmanStory({ t, isArabic }: { t: (typeof copy)["en"] | (typeof copy)["ar"]; isArabic: boolean }) {
  return (
    <section className="oman-story-section" aria-labelledby="oman-story-title">
      <div className="oman-story-copy">
        <span>{t.omanStoryKicker}</span>
        <h2 id="oman-story-title">{t.omanStoryTitle}</h2>
        <p>{t.omanStoryBody}</p>
        <div className="oman-story-points">
          {t.omanStoryStats.map((item) => (
            <div key={item}>
              <Check aria-hidden="true" size={16} />
              <span>{item}</span>
            </div>
          ))}
        </div>
        <a className="primary-button" href="#lead-form">
          {t.omanStoryCta}
          <ArrowUpRight aria-hidden="true" size={18} />
        </a>
      </div>
      <div className="oman-collage">
        <figure className="collage-card collage-arches">
          <img
            src={assets.omanArches}
            alt={isArabic ? "أقواس معمارية عُمانية بإضاءة دافئة" : "Warm Omani architectural arches"}
            width="1536"
            height="864"
            loading="lazy"
          />
        </figure>
        <figure className="collage-card collage-elder">
          <img
            src={assets.omanElder}
            alt={isArabic ? "امرأة عُمانية بلباس تقليدي" : "Omani woman in traditional dress"}
            width="1024"
            height="1280"
            loading="lazy"
          />
        </figure>
        <figure className="collage-card collage-young">
          <img
            src={assets.omanYoung}
            alt={isArabic ? "ابتسامة عُمانية بلباس تراثي" : "Smiling Omani woman in heritage dress"}
            width="1024"
            height="1280"
            loading="lazy"
          />
        </figure>
        <figure className="collage-card collage-road">
          <img
            src={assets.omanRoad}
            alt={isArabic ? "طريق جبلي في عُمان عند الغروب" : "Oman mountain road at sunset"}
            width="1536"
            height="864"
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  );
}

function HomeDetails({ t }: { t: (typeof copy)["en"] | (typeof copy)["ar"] }) {
  const icons = [Building2, Trees, Home, Users];
  const detailImages = [assets.omanFuture, assets.omanRoad, assets.peopleFamily, assets.omanArches];

  return (
    <section className="home-detail-section" aria-labelledby="home-detail-title">
      <div className="split-heading">
        <h2 id="home-detail-title">{t.homeDetailsTitle}</h2>
        <p>{t.homeDetailsBody}</p>
      </div>
      <div className="home-detail-grid">
        {t.homeDetails.map((item, index) => {
          const Icon = icons[index] ?? Check;
          return (
            <article className="home-detail-card" key={item.title}>
              <img className="detail-card-image" src={detailImages[index]} alt="" width="768" height="520" loading="lazy" />
              <span className="detail-icon">
                <Icon aria-hidden="true" size={22} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function FutureCities({ t }: { t: (typeof copy)["en"] | (typeof copy)["ar"] }) {
  const futureImages = [assets.omanFuture, assets.omanArches, assets.omanRoad];

  return (
    <section className="future-section" id="future-cities" aria-labelledby="future-title">
      <div className="split-heading">
        <h2 id="future-title">{t.futureCitiesTitle}</h2>
        <p>{t.futureCitiesBody}</p>
      </div>
      <div className="future-grid">
        {t.futureCities.map((city, index) => (
          <article className={`future-card ${index === 0 ? "active-city" : ""}`} key={city.title}>
            <img className="future-card-image" src={futureImages[index]} alt="" width="900" height="560" loading="lazy" />
            <div className="city-status">
              {index === 0 ? <Sparkles aria-hidden="true" size={18} /> : <Clock aria-hidden="true" size={18} />}
              <span>{index === 0 ? t.active : t.comingSoon}</span>
            </div>
            <h3>{city.title}</h3>
            <p>{city.body}</p>
            {"route" in city && city.route ? (
              <button className="text-link with-icon" type="button" onClick={() => setRoute(city.route)}>
                {city.cta}
                <ChevronRight aria-hidden="true" size={18} />
              </button>
            ) : (
              <a className="muted-link" href="#lead-form">
                {t.requestOptions}
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function DistrictCards({
  t,
  requestForDistrict,
}: {
  t: (typeof copy)["en"] | (typeof copy)["ar"];
  requestForDistrict: (key: DistrictKey) => void;
}) {
  return (
    <section className="district-section" id="districts" aria-labelledby="district-title">
      <div className="section-copy narrow">
        <h2 id="district-title">{t.districtsTitle}</h2>
        <p>{t.districtsBody}</p>
      </div>
      <div className="district-grid">
        {districtKeys.map((key) => {
          const district = t.districts[key];
          return (
            <article className="district-card" key={key}>
              <img
                src={key === "wadi-zaha" ? assets.wadi : assets.alahlam}
                alt={`${district.title} lifestyle`}
                width="1536"
                height="1024"
                loading="lazy"
              />
              <div>
                <span>{district.arabic}</span>
                <h3>{district.title}</h3>
                <p>{district.short}</p>
                <div className="card-actions">
                  <button type="button" className="text-link with-icon" onClick={() => setRoute(`/district/${key}`)}>
                    {t.exploreDistrict}
                    <ChevronRight aria-hidden="true" size={18} />
                  </button>
                  <button type="button" className="small-cta" onClick={() => requestForDistrict(key)}>
                    {t.shortlist}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function CityPage({
  t,
  isArabic,
  requestForDistrict,
}: {
  t: (typeof copy)["en"] | (typeof copy)["ar"];
  isArabic: boolean;
  requestForDistrict: (key: DistrictKey) => void;
}) {
  return (
    <>
      <section className="page-hero" aria-labelledby="city-page-title">
        <img
          src={assets.city}
          alt={isArabic ? "مشهد مدينة السلطان هيثم المستقبلي مع الجبال والطبيعة" : "Sultan Haitham City future living landscape"}
          width="1536"
          height="1024"
        />
        <div className="page-hero-copy">
          <span>{t.active}</span>
          <h1 id="city-page-title">{t.cityPage.title}</h1>
          <p>{t.cityPage.body}</p>
          <a className="primary-button" href="#lead-form">
            {t.requestOptions}
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </div>
      </section>
      <section className="proof-section">
        {t.cityPage.points.map((point) => (
          <article key={point}>
            <Check aria-hidden="true" size={18} />
            <p>{point}</p>
          </article>
        ))}
      </section>
      <section className="contact-band city-band">
        <div>
          <h2>{t.cityPage.ctaTitle}</h2>
          <p>{t.cityPage.ctaBody}</p>
        </div>
        <div className="band-actions">
          <button className="primary-button" type="button" onClick={() => requestForDistrict("wadi-zaha")}>
            {t.districts["wadi-zaha"].title}
          </button>
          <button className="secondary-button light" type="button" onClick={() => requestForDistrict("hay-alahlam")}>
            {t.districts["hay-alahlam"].title}
          </button>
        </div>
      </section>
      <DistrictCards t={t} requestForDistrict={requestForDistrict} />
    </>
  );
}

function DistrictPage({
  district,
  image,
  isArabic,
  labels,
  districtKey,
  requestForDistrict,
}: {
  district: (typeof copy)["en"]["districts"][DistrictKey] | (typeof copy)["ar"]["districts"][DistrictKey];
  image: string;
  isArabic: boolean;
  labels: (typeof copy)["en"] | (typeof copy)["ar"];
  districtKey: DistrictKey;
  requestForDistrict: (key: DistrictKey) => void;
}) {
  return (
    <>
      <section className="page-hero" aria-labelledby="district-page-title">
        <img
          src={image}
          alt={isArabic ? `${district.title} داخل مدينة السلطان هيثم` : `${district.title} in Sultan Haitham City`}
          width="1536"
          height="1024"
        />
        <div className="page-hero-copy">
          <span>{district.arabic}</span>
          <h1 id="district-page-title">{district.pageTitle}</h1>
          <p>{district.pageBody}</p>
          <div className="hero-actions">
            <button className="primary-button" type="button" onClick={() => requestForDistrict(districtKey)}>
              {labels.requestOptions}
              <ArrowUpRight aria-hidden="true" size={18} />
            </button>
            <a className="secondary-button" href="https://wa.me/96800000000">
              {labels.whatsapp}
            </a>
          </div>
        </div>
      </section>
      <section className="district-detail-grid">
        <article>
          <Building2 aria-hidden="true" />
          <h2>{district.developer}</h2>
          <p>{district.unitFit}</p>
        </article>
        <article>
          <Home aria-hidden="true" />
          <h2>{labels.shortlist}</h2>
          <p>{labels.formIntro}</p>
        </article>
      </section>
      <section className="highlight-section">
        {district.highlights.map((item) => (
          <div key={item}>
            <Check aria-hidden="true" size={18} />
            <span>{item}</span>
          </div>
        ))}
      </section>
      <section className="faq-section" aria-labelledby="faq-title">
        <h2 id="faq-title">FAQ</h2>
        <div className="faq-list">
          {district.faq.map(([question, answer]) => (
            <article key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </article>
          ))}
        </div>
      </section>
      <ConversionBand t={labels} districtKey={districtKey} requestForDistrict={requestForDistrict} />
    </>
  );
}

function ConversionBand({
  t,
  districtKey,
  requestForDistrict,
}: {
  t: (typeof copy)["en"] | (typeof copy)["ar"];
  districtKey?: DistrictKey;
  requestForDistrict?: (key: DistrictKey) => void;
}) {
  return (
    <section className="contact-band" aria-label="Conversion action">
      <div>
        <h2>{t.cityPage.ctaTitle}</h2>
        <p>{t.cityPage.ctaBody}</p>
      </div>
      {districtKey && requestForDistrict ? (
        <button className="primary-button" type="button" onClick={() => requestForDistrict(districtKey)}>
          {t.requestOptions}
          <ArrowUpRight aria-hidden="true" size={18} />
        </button>
      ) : (
        <a className="primary-button" href="#lead-form">
          {t.requestOptions}
          <ArrowUpRight aria-hidden="true" size={18} />
        </a>
      )}
    </section>
  );
}

function FoundersSection({ t, isArabic }: { t: (typeof copy)["en"] | (typeof copy)["ar"]; isArabic: boolean }) {
  const founderImages = [assets.founderEsam, assets.founderMohammed];

  return (
    <section className="founders-section" aria-labelledby="founders-title">
      <div className="section-copy narrow">
        <span className="section-kicker">{t.foundersKicker}</span>
        <h2 id="founders-title">{t.foundersTitle}</h2>
        <p>{t.foundersBody}</p>
      </div>
      <div className="founders-grid">
        {t.founders.map((founder, index) => (
          <article className="founder-card boniar-founder-portrait-card" key={founder.name}>
            <div
              className="founder-photo boniar-founder-portrait-preset"
              data-preset="Boniar Founder Portrait Preset — Warm Editorial Beige"
            >
              <img
                src={founderImages[index]}
                alt={isArabic ? `${founder.name}، ${founder.role}` : `${founder.name}, ${founder.role}`}
                width="1024"
                height="1280"
                loading="lazy"
              />
            </div>
            <div className="founder-actions">
              <a href={`mailto:${founder.email}`}>
                <Mail aria-hidden="true" size={18} />
                <span>{t.founderEmail}</span>
              </a>
              <a className="founder-button" href="#lead-form">
                {t.founderContact}
              </a>
            </div>
          </article>
        ))}
      </div>
      <div className="founder-note">
        <BrandMark lang={isArabic ? "ar" : "en"} />
        <p>{t.founderNote}</p>
        <span>{t.founderPrompt}</span>
        <a className="primary-button" href="#lead-form">
          {t.bookViewing}
          <ArrowUpRight aria-hidden="true" size={18} />
        </a>
      </div>
    </section>
  );
}

function PeopleCue({ t, isArabic }: { t: (typeof copy)["en"] | (typeof copy)["ar"]; isArabic: boolean }) {
  return (
    <section className="people-cue" aria-labelledby="people-cue-title">
      <div className="people-copy">
        <span>{t.brandSub}</span>
        <h2 id="people-cue-title">{t.peopleTitle}</h2>
        <p>{t.peopleBody}</p>
        <a className="primary-button" href="#lead-form">
          {t.requestOptions}
          <ArrowUpRight aria-hidden="true" size={18} />
        </a>
      </div>
      <div className="people-stage" aria-hidden="true">
        <img className="people-family" src={assets.peopleFamily} alt="" width="1792" height="1024" loading="lazy" />
        <img className="people-couple" src={assets.peopleCouple} alt="" width="1536" height="1024" loading="lazy" />
      </div>
      <span className="sr-only">{isArabic ? t.peopleAlt : t.peopleAlt}</span>
    </section>
  );
}

function LeadSection({
  t,
  preferredDistrict,
  setPreferredDistrict,
  submitted,
  onSubmit,
}: {
  t: (typeof copy)["en"] | (typeof copy)["ar"];
  preferredDistrict: string;
  setPreferredDistrict: (value: string) => void;
  submitted: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <section className="form-section" id="lead-form" aria-labelledby="form-title">
      <div className="contact-details">
        <h2>{t.contact.title}</h2>
        <p>{t.formIntro}</p>
        <a href="https://wa.me/96800000000">
          <MessageCircle aria-hidden="true" size={20} />
          <span>{t.whatsapp}</span>
        </a>
        <a href="tel:+96800000000">
          <Phone aria-hidden="true" size={20} />
          <span>{t.contact.phone}</span>
        </a>
        <a href="mailto:hello@boniar.om">
          <Mail aria-hidden="true" size={20} />
          <span>{t.contact.email}</span>
        </a>
        <p>
          <MapPin aria-hidden="true" size={20} />
          <span>{t.contact.location}</span>
        </p>
      </div>
      <form className="inquiry-form" onSubmit={onSubmit}>
        <h2 id="form-title">{t.formTitle}</h2>
        {submitted && (
          <p className="success-message" role="status">
            <Check aria-hidden="true" size={18} />
            <span>{t.formLabels.success}</span>
          </p>
        )}
        <label>
          <span>{t.formLabels.name}</span>
          <input name="name" type="text" placeholder={t.placeholders.name} required />
        </label>
        <label>
          <span>{t.formLabels.phone}</span>
          <input name="phone" type="tel" placeholder={t.placeholders.phone} required />
        </label>
        <label>
          <span>{t.formLabels.district}</span>
          <select name="district" value={preferredDistrict} onChange={(event) => setPreferredDistrict(event.target.value)}>
            <option value="open">{t.formOptions.open}</option>
            <option value="wadi-zaha">{t.formOptions.wadi}</option>
            <option value="hay-alahlam">{t.formOptions.alahlam}</option>
          </select>
        </label>
        <label>
          <span>{t.formLabels.budget}</span>
          <input name="budget" type="text" placeholder={t.placeholders.budget} />
        </label>
        <label>
          <span>{t.formLabels.purpose}</span>
          <select name="purpose" defaultValue="living">
            <option value="living">{t.formOptions.living}</option>
            <option value="planning">{t.formOptions.planning}</option>
            <option value="compare">{t.formOptions.compare}</option>
          </select>
        </label>
        <label>
          <span>{t.formLabels.message}</span>
          <textarea name="message" rows={5} placeholder={t.placeholders.message} />
        </label>
        <button className="primary-button form-submit" type="submit">
          {t.formLabels.submit}
          <ArrowUpRight aria-hidden="true" size={18} />
        </button>
      </form>
    </section>
  );
}

function StickyAction({ label }: { label: string }) {
  return (
    <a className="sticky-action" href="#lead-form">
      <MessageCircle aria-hidden="true" size={18} />
      <span>{label}</span>
    </a>
  );
}

function Footer({ t, lang }: { t: (typeof copy)["en"] | (typeof copy)["ar"]; lang: Lang }) {
  return (
    <footer className="site-footer">
      <div className="brand footer-brand" aria-label="Boniar">
        <BrandMark lang={lang} />
      </div>
      <p>{t.footer}</p>
    </footer>
  );
}
