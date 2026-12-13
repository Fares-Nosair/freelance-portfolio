/**
 * Lumina Dental & Aesthetics — Live Demo #1 (Upgraded)
 * Features: EN/AR RTL sync, Service Category Tabs, 3-Case Shaded Before/After Slider,
 * Specialist Cards with Pre-Selected Booking, Live Price/Duration Estimate, Printable Receipt.
 */

(function () {
  "use strict";

  var TEXT = {
    en: {
      page_title: "Lumina Dental & Aesthetics — Luxury Cosmetic Dentistry",
      demo_back: "Back to Portfolio",
      demo_badge: "Live Demo #1 • Clinic Landing Page",
      brand_name: "LUMINA",
      brand_sub: "Dental & Aesthetics",
      nav_treatments: "Treatments",
      nav_results: "Smile Results",
      nav_doctors: "Specialists",
      nav_reviews: "Reviews",
      nav_faq: "FAQ",
      cta_book: "Book Consultation",
      hero_pill: "Award-Winning Digital Smile Studio",
      hero_title: "Precision Cosmetic Dentistry Crafted for Natural Confidence",
      hero_desc: "Experience pain-free porcelain veneers, 3D-guided implants, and laser whitening using ultra-low radiation imaging in a serene, boutique clinic.",
      cta_book_free: "Book Smile Assessment",
      cta_see_results: "View Before & After",
      stat_smiles_val: "12,000+",
      stat_smiles: "Smiles Designed",
      stat_rating_val: "4.9 ★",
      stat_rating: "Patient Rating",
      stat_tech_val: "3D Scan",
      stat_tech: "Digital Preview",
      card_badge: "Same-Week Digital Smile Preview",
      card_doc: "Dr. Nadia Mansour, DDS",
      card_doc_role: "Lead Prosthodontist • 14 Yrs Exp",
      card_open: "Open Today",
      srv_eyebrow: "Tailored Care",
      srv_title: "Signature Dental & Aesthetic Treatments",
      srv_sub: "Select a specialty below to view transparent pricing and estimated appointment duration.",
      tab_cosmetic: "Cosmetic & Veneers",
      tab_implants: "3D Implants",
      tab_ortho: "Clear Aligners",
      tab_whitening: "Laser Whitening",
      ba_eyebrow: "Real Clinical Precision",
      ba_title: "Interactive Before & After Smile Transformation",
      ba_desc: "Switch between 3 clinical cases below and drag the gold handle across the digital scan to inspect the transformation.",
      ba_case_veneers: "Porcelain Veneers",
      ba_case_whitening: "Laser Whitening",
      ba_case_aligners: "Clear Aligners",
      ba_pt_1: "Zero-sensitivity enamel preparation",
      ba_pt_2: "Custom shade matching to natural translucency",
      ba_pt_3: "Completed in just 2 clinic visits",
      cta_book_veneer: "Book Consultation",
      ba_before: "Before",
      ba_after: "After",
      ba_drag_hint: "Drag slider left or right to compare clinical outcome",
      doc_eyebrow: "Clinical Board",
      doc_title: "Meet Our Accredited Specialists",
      doc_sub: "Book directly with your preferred specialist—each fluent in English and Arabic consultations.",
      rev_eyebrow: "Patient Stories",
      rev_title: "Trusted by Patients Across the Region",
      rev_1_text: "\"Seeing the 3D digital preview before touching my teeth gave me complete peace of mind. My veneers look completely natural.\"",
      rev_1_name: "Sara Al-Khatib",
      rev_1_srv: "Porcelain Veneers",
      rev_2_text: "\"Booked online in two minutes and had zero waiting time at the clinic. Painless laser whitening in a single lunch break.\"",
      rev_2_name: "Daniel Brooks",
      rev_2_srv: "Laser Whitening",
      rev_3_text: "\"Clear pricing upfront, spotless hygiene standards, and warm doctors who explain every step in English and Arabic.\"",
      rev_3_name: "Omar Hassan",
      rev_3_srv: "Clear Aligners",
      faq_eyebrow: "Common Questions",
      faq_title: "Everything You Should Know Before Visiting",
      faq_1_q: "Do I get a 3D smile preview before starting veneers or aligners?",
      faq_1_a: "Yes. Every cosmetic and orthodontic consultation includes a digital intraoral scan so you can preview your final tooth shape and alignment on screen before any treatment begins.",
      faq_2_q: "Are installment plans available for implants and veneers?",
      faq_2_a: "Yes, we offer 0% interest 3-to-6 month payment milestones split across your scan, fitting, and final placement visits.",
      faq_3_q: "How quickly can I book an emergency or weekend slot?",
      faq_3_a: "We hold same-day emergency slots daily and remain open Saturdays from 10:00 AM to 6:00 PM. Use the instant booking button to reserve your time.",
      footer_addr: "Downtown Medical Plaza • Open Sat–Thu",
      modal_title: "Reserve Your Consultation",
      bk_treatment: "Treatment",
      bk_doctor: "Specialist",
      bk_date: "Preferred Date",
      bk_slot: "Available Time Slot",
      bk_name: "Full Name",
      bk_name_ph: "Your name",
      bk_phone: "Phone / WhatsApp",
      bk_phone_ph: "+1 / +20 / +966...",
      bk_confirm: "Confirm Appointment",
      ticket_title: "Appointment Reserved!",
      ticket_sub: "Show this reference code at reception (Demo Preview):",
      ticket_print: "Print / Save Receipt",
      ticket_again: "Book Another Slot",
      btn_select_book: "Reserve This Treatment",
      btn_book_doc: "Book with Specialist",
      est_fee: "Estimated Fee"
    },
    ar: {
      page_title: "لومينا لطب الأسنان — عيادة تجميل وزراعة الأسنان",
      demo_back: "العودة للمعرض",
      demo_badge: "تجربة حية #1 • موقع عيادة",
      brand_name: "لومينا",
      brand_sub: "لتجميل وزراعة الأسنان",
      nav_treatments: "العلاجات",
      nav_results: "نتائج الابتسامة",
      nav_doctors: "الأطباء",
      nav_reviews: "آراء المرضى",
      nav_faq: "الأسئلة الشائعة",
      cta_book: "احجز استشارة",
      hero_pill: "استوديو تصميم الابتسامة الرقمي",
      hero_title: "طب أسنان تجميلي دقيق يصنع ابتسامة طبيعية واثقة",
      hero_desc: "قشور خزفية فائقة الرقة بدون ألم، وزراعة موجهة ثلاثية الأبعاد، وتبييض بالليزر بأحدث أجهزة المسح الرقمي في أجواء علاجية هادئة.",
      cta_book_free: "احجز تقييم الابتسامة",
      cta_see_results: "شاهد النتائج قبل وبعد",
      stat_smiles_val: "+12,000",
      stat_smiles: "ابتسامة مصممة",
      stat_rating_val: "4.9 ★",
      stat_rating: "تقييم المراجعين",
      stat_tech_val: "مسح رقمي 3D",
      stat_tech: "معاينة ثلاثية الأبعاد",
      card_badge: "معاينة رقمية للابتسامة في نفس الأسبوع",
      card_doc: "د. نادية منصور",
      card_doc_role: "استشارية التركيبات التجميلية • 14 سنة خبرة",
      card_open: "مفتوح اليوم",
      srv_eyebrow: "رعاية مخصصة",
      srv_title: "باقات العلاجات التجميلية والطبية",
      srv_sub: "اختر التخصص للاطلاع على الأسعار الشفافة والمدة التقديرية لكل جلسة.",
      tab_cosmetic: "التجميل والقشور",
      tab_implants: "الزراعة ثلاثية الأبعاد",
      tab_ortho: "التقويم الشفاف",
      tab_whitening: "تبييض الليزر",
      ba_eyebrow: "دقة النتائج السريرية",
      ba_title: "معاينة تفاعلية لتغيير الابتسامة قبل وبعد",
      ba_desc: "بدّل بين 3 حالات سريرية أدناه واسحب المؤشر الذهبي لمقارنة النتيجة قبل وبعد الإجراء.",
      ba_case_veneers: "قشور البورسلين",
      ba_case_whitening: "تبييض الليزر",
      ba_case_aligners: "التقويم الشفاف",
      ba_pt_1: "تحضير محافظ للمينا بدون حساسية",
      ba_pt_2: "مطابقة لونية دقيقة تحاكي شفافية الأسنان الطبيعية",
      ba_pt_3: "إتمام النتيجة خلال زيارتين فقط",
      cta_book_veneer: "احجز استشارة",
      ba_before: "قبل",
      ba_after: "بعد",
      ba_drag_hint: "اسحب المؤشر يميناً أو يساراً لمقارنة النتيجة السريرية",
      doc_eyebrow: "الفريق الطبي",
      doc_title: "نخبة من الاستشاريين المعتمدين",
      doc_sub: "اختر طبيبك المفضل للحجز المباشر — جميع الاستشارات متاحة بالعربية والإنجليزية.",
      rev_eyebrow: "قصص المراجعين",
      rev_title: "ثقة آلاف المرضى في المنطقة",
      rev_1_text: "\"رؤية التصميم الرقمي ثلاثي الأبعاد قبل بدء أي إجراء أعطتني راحة بال كاملة. القشور تبدو طبيعية جداً.\"",
      rev_1_name: "سارة الخطيب",
      rev_1_srv: "قشور البورسلين",
      rev_2_text: "\"حجزت أونلاين في دقيقتين ولم أنتظر في العيادة. تبييض ليزر سريع ومريح في جلسة واحدة.\"",
      rev_2_name: "دانيال بروكس",
      rev_2_srv: "تبييض بالليزر",
      rev_3_text: "\"أسعار واضحة من البداية ومعايير تعقيم عالية وأطباء يشرحون كل خطوة بالعربية والإنجليزية.\"",
      rev_3_name: "عمر حسن",
      rev_3_srv: "التقويم الشفاف",
      faq_eyebrow: "أسئلة متكررة",
      faq_title: "كل ما تحتاج معرفته قبل زيارتك",
      faq_1_q: "هل أحصل على معاينة رقمية للابتسامة قبل تركيب القشور أو التقويم؟",
      faq_1_a: "نعم، تشمل كل استشارة تجميلية مسحاً رقمياً ثلاثي الأبعاد يتيح لك رؤية شكل الأسنان وتناسقها على الشاشة قبل بدء العلاج.",
      faq_2_q: "هل تتوفر خطط تقسيط للزراعة والقشور التجميلية؟",
      faq_2_a: "نعم، نوفر خطط سداد مرنة على دفعات بدون فوائد موزعة بين جلسة المسح الرقمي والتركيب النهائي.",
      faq_3_q: "ما مدى سرعة حجز موعد طارئ أو في عطلة نهاية الأسبوع؟",
      faq_3_a: "نخصص مواعيد يومية للحالات الطارئة، ونعمل يوم السبت من 10 صباحاً حتى 6 مساءً. يمكنك الحجز الفوري من خلال الموقع.",
      footer_addr: "المجمع الطبي بوسط المدينة • مفتوح السبت – الخميس",
      modal_title: "احجز موعد استشارتك",
      bk_treatment: "نوع العلاج",
      bk_doctor: "الطبيب المختص",
      bk_date: "التاريخ المفضل",
      bk_slot: "الوقت المتاح",
      bk_name: "الاسم الكامل",
      bk_name_ph: "أدخل اسمك",
      bk_phone: "رقم الهاتف / واتساب",
      bk_phone_ph: "+20 / +966 / +971...",
      bk_confirm: "تأكيد الحجز",
      ticket_title: "تم تأكيد حجز الموعد!",
      ticket_sub: "اعرض رمز المرجع التالي عند الاستقبال (معاينة تجريبية):",
      ticket_print: "طباعة / حفظ الإيصال",
      ticket_again: "حجز موعد آخر",
      btn_select_book: "احجز هذا العلاج",
      btn_book_doc: "احجز مع الطبيب",
      est_fee: "التكلفة التقديرية"
    }
  };

  var BA_CASES = {
    veneers: {
      beforeImg: "assets/veneers-before.jpg",
      afterImg: "assets/veneers-after.jpg",
      beforeCap: { en: "Shade A3 • Midline gap & worn edges", ar: "درجة A3 • فراغ أمامي وتآكل الحواف" },
      afterCap: { en: "Shade BL2 • Ultra-thin E.max Veneers", ar: "درجة BL2 • قشور E.max فائقة الرقة" },
      points: {
        en: ["Zero-sensitivity minimal enamel prep", "Hand-layered Swiss E.max ceramic", "Completed in just 2 clinic visits"],
        ar: ["تحضير محافظ للمينا بدون حساسية", "خزف E.max سويسري عالي المتانة", "إتمام النتيجة خلال زيارتين فقط"]
      }
    },
    whitening: {
      beforeImg: "assets/whitening-before.jpg",
      afterImg: "assets/whitening-after.jpg",
      beforeCap: { en: "Shade A3.5 • Deep coffee & tea staining", ar: "درجة A3.5 • تصبغات عميقة للقهوة والشاي" },
      afterCap: { en: "Shade B1 • Philips Zoom! Laser (+7 Shades)", ar: "درجة B1 • تبييض ليزر Zoom (+7 درجات)" },
      points: {
        en: ["Up to 7–8 shades brighter in 1 session", "Includes potassium nitrate sensitivity shield", "Safe enamel-preserving cold LED activation"],
        ar: ["تفتيح حتى 7–8 درجات في جلسة واحدة", "يشمل سيروم حماية لتقليل الحساسية", "تنشيط ضوئي بارد آمن تماماً على المينا"]
      }
    },
    aligners: {
      beforeImg: "assets/aligners-before.jpg",
      afterImg: "assets/aligners-after.jpg",
      beforeCap: { en: "Crowded lower incisors & rotated canines", ar: "ازدحام أمامي وميلان في الأنياب" },
      afterCap: { en: "Symmetrical arch • 7 Mo Clear Aligners", ar: "اصطفاف متناسق • 7 أشهر تقويم شفاف" },
      points: {
        en: ["100% removable transparent trays", "3D movement timeline shown on Day 1", "No metal brackets or food restrictions"],
        ar: ["قوالب شفافة قابلة للإزالة بنسبة 100%", "محاكاة ثلاثية الأبعاد للنتيجة من اليوم الأول", "بدون أسلاك معدنية أو قيود على الطعام"]
      }
    }
  };

  var DOCTORS = [
    {
      id: "Dr. Nadia Mansour",
      initials: "NM",
      accent: "#0F3D3E",
      name: { en: "Dr. Nadia Mansour, DDS", ar: "د. نادية منصور" },
      role: { en: "Lead Prosthodontist & Veneers", ar: "استشارية التركيبات التجميلية والقشور" },
      bio: { en: "14 years designing ultra-thin porcelain veneers and full-mouth digital smile rehabilitations.", ar: "14 عاماً من الخبرة في تصميم قشور البورسلين وإعادة تأهيل الابتسامة الرقمية." },
      langs: ["EN", "العربية", "14 Yrs"]
    },
    {
      id: "Dr. Kareem Zayed",
      initials: "KZ",
      accent: "#1C595B",
      name: { en: "Dr. Kareem Zayed, MSc", ar: "د. كريم زايد" },
      role: { en: "3D Guided Implantology", ar: "أخصائي الزراعة الموجهة ثلاثية الأبعاد" },
      bio: { en: "Specialist in minimally invasive Swiss titanium implants and same-day CBCT surgical planning.", ar: "متخصص في زراعة الأسنان السويسرية بالتوجيه الرقمي والتخطيط المقطعي الفوري." },
      langs: ["EN", "العربية", "11 Yrs"]
    },
    {
      id: "Dr. Elena Vance",
      initials: "EV",
      accent: "#8A6B3E",
      name: { en: "Dr. Elena Vance, DDM", ar: "د. إيلينا فانس" },
      role: { en: "Clear Aligners & Laser Aesthetics", ar: "أخصائية التقويم الشفاف وتبييض الليزر" },
      bio: { en: "Certified Diamond clear-aligner provider focused on rapid adult orthodontics and gentle whitening.", ar: "معتمدة في تقويم الأسنان الشفاف للبالغين وبروتوكولات التبييض اللطيف بالليزر." },
      langs: ["EN", "FR", "9 Yrs"]
    }
  ];

  var SERVICES = {
    cosmetic: [
      {
        id: "veneers",
        title: { en: "Ultra-Thin Porcelain Veneers", ar: "قشور البورسلين فائقة الرقة" },
        desc: { en: "Hand-layered E.max ceramic veneers designed digitally for lifelike translucency and durability.", ar: "قشور E.max خزفية مصممة رقمياً لمظهر طبيعي متناسق ومقاوم للتصبغ." },
        price: "$420 / tooth",
        time: { en: "2 Visits • 60 min", ar: "زيارتان • 60 دقيقة" }
      },
      {
        id: "bonding",
        title: { en: "Composite Edge Bonding", ar: "الترميم التجميلي للحواف" },
        desc: { en: "Same-day artistic resin sculpting to close minor gaps and repair chipped front enamel.", ar: "نحت فني فوري لإغلاق الفراغات البسيطة وإصلاح تكسر الحواف في جلسة واحدة." },
        price: "$190 / tooth",
        time: { en: "1 Visit • 45 min", ar: "زيارة واحدة • 45 دقيقة" }
      },
      {
        id: "gum",
        title: { en: "Laser Gum Contouring", ar: "توريد وتجميل اللثة بالليزر" },
        desc: { en: "Gentle painless reshaping for gummy smiles with rapid 24-hour healing.", ar: "إعادة تشكيل لطيفة للثة بدون جراحة أو نزيف مع تعافٍ سريع خلال 24 ساعة." },
        price: "$320",
        time: { en: "1 Visit • 30 min", ar: "زيارة واحدة • 30 دقيقة" }
      }
    ],
    implants: [
      {
        id: "single-implant",
        title: { en: "3D-Guided Titanium Implant", ar: "زراعة تيتانيوم موجهة ثلاثية الأبعاد" },
        desc: { en: "Swiss Straumann implant placed using computer-guided precision with minimal recovery.", ar: "غرسة سويسرية دقيقة تُزرع بدليل جراحي رقمي لأعلى درجات الأمان وسرعة الالتئام." },
        price: "$1,150",
        time: { en: "45 min Placement", ar: "45 دقيقة للغرس" }
      },
      {
        id: "zirconia-crown",
        title: { en: "Monolithic Zirconia Crown", ar: "تاج زركونيا عالي الصلابة" },
        desc: { en: "Metal-free biocompatible crown milled via CAD/CAM for exact bite comfort.", ar: "تاج خالٍ من المعادن مصمم بالكمبيوتر ليتطابق تماماً مع الإطباق الطبيعي." },
        price: "$480",
        time: { en: "2 Visits", ar: "زيارتان" }
      },
      {
        id: "cbct",
        title: { en: "3D CBCT Bone & Nerve Scan", ar: "أشعة مقطعية ثلاثية الأبعاد CBCT" },
        desc: { en: "Complete digital diagnostics package including bone density mapping and treatment plan.", ar: "تشخيص رقمي شامل لقياس كثافة العظام ووضع خطة زراعة مفصلة." },
        price: "$90",
        time: { en: "20 min Scan", ar: "20 دقيقة" }
      }
    ],
    ortho: [
      {
        id: "aligners-full",
        title: { en: "Invisible Clear Aligners (Full)", ar: "تقويم شفاف كامل غير مرئي" },
        desc: { en: "Removable, crystal-clear aligner trays planned with 3D movement simulation.", ar: "قوالب تقويم شفافة قابلة للإزالة مع محاكاة رقمية لحركة الأسنان خطوة بخطوة." },
        price: "$1,850",
        time: { en: "6–12 Months", ar: "6–12 شهراً" }
      },
      {
        id: "aligners-lite",
        title: { en: "Express Front Alignment", ar: "تعديل سريع للأسنان الأمامية" },
        desc: { en: "Targeted mild crowding correction for adults seeking fast results before events.", ar: "تصحيح سريع للازدحام الخفيف للبالغين الباحثين عن نتيجة خلال أشهر قليلة." },
        price: "$980",
        time: { en: "3–5 Months", ar: "3–5 أشهر" }
      },
      {
        id: "retainer",
        title: { en: "Digital 3D Vivera Retainers", ar: "مثبتات رقمية شفافة" },
        desc: { en: "Custom-fit durable night retainers scanned without messy putty molds.", ar: "مثبتات دقيقة تُطبع عبر المسح الرقمي دون الحاجة لطبعات تقليدية مزعجة." },
        price: "$240",
        time: { en: "15 min Scan", ar: "15 دقيقة" }
      }
    ],
    whitening: [
      {
        id: "laser-bright",
        title: { en: "Philips Zoom! Laser Brightening", ar: "تبييض بالليزر احترافي (Zoom)" },
        desc: { en: "Up to 8 shades brighter in a single visit with desensitizing mineral serum.", ar: "تفتيح حتى 8 درجات في جلسة واحدة مع سيروم حماية لتقليل الحساسية." },
        price: "$280",
        time: { en: "1 Visit • 50 min", ar: "زيارة واحدة • 50 دقيقة" }
      },
      {
        id: "airflow",
        title: { en: "Guided Airflow Stain Polish", ar: "تنظيف وإزالة تصبغات بتقنية Airflow" },
        desc: { en: "Warm water & fine erythritol mist gently lifts coffee and tea stains.", ar: "تنظيف لطيف بضغط الماء الدافئ لإزالة تصبغات القهوة والشاي دون خدش المينا." },
        price: "$110",
        time: { en: "30 min", ar: "30 دقيقة" }
      },
      {
        id: "home-kit",
        title: { en: "Custom Take-Home Whitening Trays", ar: "قوالب تبييض منزلية مخصصة" },
        desc: { en: "Precision-fitted trays plus clinical-grade whitening syringes for home upkeep.", ar: "قوالب مصممة على مقاس أسنانك مع جل طبي آمن للحفاظ على البياض بالمنزل." },
        price: "$160",
        time: { en: "15 min Fit", ar: "15 دقيقة" }
      }
    ]
  };

  var state = {
    lang: /[?&]lang=ar(&|$)/.test(window.location.search) ? "ar" : (/[?&]lang=en(&|$)/.test(window.location.search) ? "en" : (localStorage.getItem("portfolio_lang") === "ar" ? "ar" : "en")),
    activeCat: "cosmetic",
    activeBaCase: "veneers",
    sliderPct: 50,
    selectedSlot: "10:30 AM"
  };

  function getAllServices() {
    var all = [];
    Object.keys(SERVICES).forEach(function (cat) {
      SERVICES[cat].forEach(function (srv) { all.push(srv); });
    });
    return all;
  }

  function preloadCaseImages() {
    Object.keys(BA_CASES).forEach(function (k) {
      var imgB = new Image();
      imgB.src = BA_CASES[k].beforeImg;
      var imgA = new Image();
      imgA.src = BA_CASES[k].afterImg;
    });
  }

  function renderBeforeAfterCase() {
    var c = BA_CASES[state.activeBaCase] || BA_CASES.veneers;
    var lang = state.lang;

    var beforeImg = document.getElementById("ba-before-img");
    var afterImg = document.getElementById("ba-after-img");
    if (beforeImg) {
      beforeImg.src = c.beforeImg;
      beforeImg.alt = c.beforeCap[lang];
    }
    if (afterImg) {
      afterImg.src = c.afterImg;
      afterImg.alt = c.afterCap[lang];
    }

    var capBefore = document.getElementById("ba-cap-before");
    var capAfter = document.getElementById("ba-cap-after");
    if (capBefore) capBefore.textContent = c.beforeCap[lang];
    if (capAfter) capAfter.textContent = c.afterCap[lang];

    document.getElementById("ba-points").innerHTML = c.points[lang].map(function (pt) {
      return '<li>' + escapeHtml(pt) + '</li>';
    }).join("");

    updateComparisonSlider(state.sliderPct);
  }

  function renderDoctors() {
    var grid = document.getElementById("doctors-grid");
    var lang = state.lang;
    grid.innerHTML = DOCTORS.map(function (doc) {
      var avatarSvg =
        '<svg viewBox="0 0 60 60" class="doctor-avatar" aria-hidden="true">' +
          '<rect width="60" height="60" rx="16" fill="' + doc.accent + '" />' +
          '<circle cx="30" cy="23" r="10" fill="#FAF8F5" fill-opacity="0.22" />' +
          '<path d="M14 52 Q30 37 46 52" fill="#FAF8F5" fill-opacity="0.18" />' +
          '<text x="30" y="36" text-anchor="middle" fill="#FAF8F5" font-size="18" font-weight="800">' + doc.initials + '</text>' +
        '</svg>';
      return (
        '<article class="doctor-card">' +
          '<div class="doctor-top">' + avatarSvg +
            '<div><h3>' + escapeHtml(doc.name[lang]) + '</h3><span class="doctor-role">' + escapeHtml(doc.role[lang]) + '</span></div>' +
          '</div>' +
          '<p class="doctor-bio">' + escapeHtml(doc.bio[lang]) + '</p>' +
          '<div class="doctor-langs">' + doc.langs.map(function (l) { return '<span>' + escapeHtml(l) + '</span>'; }).join("") + '</div>' +
          '<button type="button" class="btn btn-outline book-doc-btn" data-doc="' + escapeHtml(doc.id) + '">' + escapeHtml(TEXT[lang].btn_book_doc) + '</button>' +
        '</article>'
      );
    }).join("");

    grid.querySelectorAll(".book-doc-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openBookingModal(null, btn.getAttribute("data-doc"));
      });
    });
  }

  function applyLanguage(lang) {
    state.lang = lang;
    localStorage.setItem("portfolio_lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    var dict = TEXT[lang];
    document.title = dict.page_title;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (dict[k] !== undefined) el.textContent = dict[k];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-placeholder");
      if (dict[k] !== undefined) el.setAttribute("placeholder", dict[k]);
    });

    renderServices();
    renderBeforeAfterCase();
    renderDoctors();
    populateTreatmentSelect();
    updateBookingEstimate();
  }

  function renderServices() {
    var grid = document.getElementById("treatments-grid");
    var list = SERVICES[state.activeCat] || [];
    var lang = state.lang;

    grid.innerHTML = list.map(function (item) {
      return (
        '<article class="treatment-card">' +
          '<h3>' + escapeHtml(item.title[lang]) + '</h3>' +
          '<p>' + escapeHtml(item.desc[lang]) + '</p>' +
          '<div class="treatment-meta">' +
            '<span class="treatment-price">' + escapeHtml(item.price) + '</span>' +
            '<span class="treatment-time">' + escapeHtml(item.time[lang]) + '</span>' +
          '</div>' +
          '<button type="button" class="btn btn-teal book-specific-btn" data-srv-id="' + escapeHtml(item.id) + '">' +
            escapeHtml(TEXT[lang].btn_select_book) +
          '</button>' +
        '</article>'
      );
    }).join("");

    grid.querySelectorAll(".book-specific-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openBookingModal(btn.getAttribute("data-srv-id"));
      });
    });
  }

  function populateTreatmentSelect() {
    var select = document.getElementById("bk-treatment");
    var currentId = select.value;
    var all = getAllServices();
    select.innerHTML = all.map(function (srv) {
      return '<option value="' + escapeHtml(srv.id) + '">' + escapeHtml(srv.title[state.lang]) + '</option>';
    }).join("");
    if (all.some(function (s) { return s.id === currentId; })) {
      select.value = currentId;
    }
  }

  function updateBookingEstimate() {
    var strip = document.getElementById("bk-estimate-strip");
    var selectedId = document.getElementById("bk-treatment").value;
    var found = getAllServices().filter(function (s) { return s.id === selectedId; })[0];
    if (!found || !strip) return;
    strip.innerHTML =
      '<span>' + escapeHtml(TEXT[state.lang].est_fee) + ': <strong>' + escapeHtml(found.price) + '</strong></span>' +
      '<span>' + escapeHtml(found.time[state.lang]) + '</span>';
  }

  function updateComparisonSlider(pct) {
    var clamped = Math.max(4, Math.min(96, Number(pct)));
    state.sliderPct = clamped;
    var beforeLayer = document.getElementById("ba-before-layer");
    var handle = document.getElementById("ba-handle");
    var range = document.getElementById("ba-range");

    beforeLayer.style.clipPath = "inset(0 " + (100 - clamped) + "% 0 0)";
    handle.style.left = clamped + "%";
    range.value = String(clamped);
  }

  function openBookingModal(preselectedId, preselectedDoctor) {
    var modal = document.getElementById("booking-modal");
    var form = document.getElementById("booking-form");
    var ticket = document.getElementById("booking-ticket");

    form.hidden = false;
    ticket.hidden = true;

    if (preselectedId) {
      document.getElementById("bk-treatment").value = preselectedId;
    }
    if (preselectedDoctor) {
      document.getElementById("bk-doctor").value = preselectedDoctor;
    }
    updateBookingEstimate();

    var dateInput = document.getElementById("bk-date");
    if (!dateInput.value) {
      var tomorrow = new Date(Date.now() + 86400000);
      dateInput.value = tomorrow.toISOString().split("T")[0];
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeBookingModal() {
    document.getElementById("booking-modal").hidden = true;
    document.body.style.overflow = "";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  document.addEventListener("DOMContentLoaded", function () {
    // Preserve ?safe=1 on back-to-portfolio links if active
    if (/[?&]safe=1(&|$)/.test(window.location.search)) {
      document.querySelectorAll('a[href="../../index.html"]').forEach(function (a) {
        a.setAttribute("href", "../../index.html?safe=1");
      });
    }

    preloadCaseImages();
    applyLanguage(state.lang);

    document.getElementById("lang-toggle").addEventListener("click", function () {
      applyLanguage(state.lang === "en" ? "ar" : "en");
    });

    var mobBtn = document.getElementById("mobile-toggle");
    var mobNav = document.getElementById("mobile-nav");
    mobBtn.addEventListener("click", function () {
      var isOpen = !mobNav.hidden;
      mobNav.hidden = isOpen;
      mobBtn.setAttribute("aria-expanded", String(!isOpen));
    });
    mobNav.querySelectorAll("a, button").forEach(function (el) {
      el.addEventListener("click", function () {
        mobNav.hidden = true;
        mobBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Service tabs
    document.querySelectorAll("#service-tabs .tab-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("#service-tabs .tab-btn").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        state.activeCat = btn.getAttribute("data-cat");
        renderServices();
      });
    });

    // 3 Before / After Case Presets
    document.querySelectorAll("#ba-case-pills .case-pill").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("#ba-case-pills .case-pill").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        state.activeBaCase = btn.getAttribute("data-ba");
        renderBeforeAfterCase();
      });
    });

    // Before / After Slider
    var range = document.getElementById("ba-range");
    range.addEventListener("input", function () {
      updateComparisonSlider(range.value);
    });

    // FAQ Accordion
    document.querySelectorAll(".faq-q").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var expanded = btn.getAttribute("aria-expanded") === "true";
        var panel = btn.nextElementSibling;
        btn.setAttribute("aria-expanded", String(!expanded));
        btn.querySelector(".faq-icon").textContent = expanded ? "+" : "−";
        panel.hidden = expanded;
      });
    });

    // Booking triggers
    document.querySelectorAll(".open-booking-btn").forEach(function (btn) {
      btn.addEventListener("click", function () { openBookingModal(); });
    });

    document.getElementById("bk-treatment").addEventListener("change", updateBookingEstimate);
    document.getElementById("close-booking").addEventListener("click", closeBookingModal);
    document.getElementById("booking-modal").addEventListener("click", function (e) {
      if (e.target.id === "booking-modal") closeBookingModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeBookingModal();
    });

    document.querySelectorAll(".slot-pill").forEach(function (pill) {
      pill.addEventListener("click", function () {
        document.querySelectorAll(".slot-pill").forEach(function (p) { p.classList.remove("active"); });
        pill.classList.add("active");
        state.selectedSlot = pill.getAttribute("data-slot");
      });
    });

    document.getElementById("booking-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var selectedId = document.getElementById("bk-treatment").value;
      var srvObj = getAllServices().filter(function (s) { return s.id === selectedId; })[0];
      var treatmentLabel = srvObj ? (srvObj.title[state.lang] + " (" + srvObj.price + ")") : selectedId;
      var doctor = document.getElementById("bk-doctor").value;
      var date = document.getElementById("bk-date").value;
      var name = document.getElementById("bk-name").value.trim();
      var phone = document.getElementById("bk-phone").value.trim();
      var ref = "LUM-" + Math.floor(1000 + Math.random() * 9000);

      var labels = state.lang === "ar"
        ? { ref: "المرجع", name: "المريض", tr: "العلاج", doc: "الطبيب", dt: "الموعد", ph: "الهاتف" }
        : { ref: "Ref Code", name: "Patient", tr: "Treatment", doc: "Specialist", dt: "Date & Time", ph: "Phone" };

      document.getElementById("ticket-details").innerHTML =
        '<div><strong>' + labels.ref + ':</strong> ' + ref + '</div>' +
        '<div><strong>' + labels.name + ':</strong> ' + escapeHtml(name) + '</div>' +
        '<div><strong>' + labels.tr + ':</strong> ' + escapeHtml(treatmentLabel) + '</div>' +
        '<div><strong>' + labels.doc + ':</strong> ' + escapeHtml(doctor) + '</div>' +
        '<div><strong>' + labels.dt + ':</strong> ' + escapeHtml(date + " • " + state.selectedSlot) + '</div>' +
        '<div><strong>' + labels.ph + ':</strong> ' + escapeHtml(phone) + '</div>';

      document.getElementById("booking-form").hidden = true;
      document.getElementById("booking-ticket").hidden = false;
    });

    document.getElementById("print-ticket-btn").addEventListener("click", function () {
      window.print();
    });

    document.getElementById("book-another-btn").addEventListener("click", function () {
      document.getElementById("booking-form").reset();
      openBookingModal();
    });
  });
})();
