/**
 * Main Portfolio Interactive Controller (Upgraded)
 * - Bilingual EN/AR i18n with RTL direction sync (persisted in localStorage)
 * - Dark/Light theme switcher + Scroll Progress + Scroll-Spy + Scroll Reveal
 * - Platform-Safe Mode (?safe=1 or config.platformSafeMode) for Upwork/Fiverr/Mostaql compliance
 * - Quick Embedded Live Preview Lightbox (Desktop / Mobile 390px switch)
 * - Interactive Case Study Modals (Before/After Automation toggle + Copy Code)
 * - Client FAQ Accordion & Quick Brief builder for WhatsApp & Email
 */

(function () {
  "use strict";

  var cfg = window.PORTFOLIO_CONFIG || {
    brandEn: "Fares Dev",
    brandAr: "فارس للحلول الرقمية",
    email: "faresnoser0@gmail.com",
    whatsapp: "201554612439",
    platformSafeMode: false,
    platforms: []
  };

  var isSafeMode = Boolean(cfg.platformSafeMode) || /[?&]safe=1(&|$)/.test(window.location.search);

  var TRANSLATIONS = {
    en: {
      page_title: "Fares Dev — Freelance Portfolio | Websites, Dashboards & Automation",
      nav_services: "Services",
      nav_projects: "Projects",
      nav_process: "Process",
      nav_faq: "FAQ",
      nav_contact: "Contact",
      nav_cta: "Hire Me",
      hero_badge: "Available for Freelance Projects • 24–72h Turnaround",
      hero_title: "Fast, High-Converting Websites, Data Dashboards & Business Automation",
      hero_subtitle: "I help businesses and founders turn messy spreadsheets, manual workflows, and outdated web pages into clean interactive tools—delivered fast in English & Arabic (RTL).",
      hero_cta_primary: "Explore Live Demos",
      hero_cta_secondary: "Start a Project",
      kpi_delivery: "Fast Prototype & Delivery",
      kpi_responsive: "Mobile & RTL Ready",
      kpi_hosting: "Free Static Hosting Ready",
      visual_status: "3 Live Demos",
      visual_metric_1_lbl: "Rows Cleaned",
      visual_metric_2_lbl: "Page Speed",
      visual_delta_1: "99.4% clean score",
      visual_delta_2: "Zero bloat • RTL",
      visual_chart_title: "Automated Revenue & Conversion Output",
      services_eyebrow: "Core Capabilities",
      services_title: "Focused Services Built for Fast ROI",
      services_subtitle: "Every deliverable is self-contained, responsive, well-documented, and easy for your team to host or run with zero recurring fees.",
      srv_1_title: "Landing Pages & Business Websites",
      srv_1_desc: "High-converting responsive websites for clinics, agencies, real estate, and SaaS—with booking modals, SEO tags, and bilingual EN/AR RTL support.",
      srv_1_price: "Typical: $50 – $300",
      srv_1_time: "1–3 Days",
      srv_2_title: "Data Dashboards & Python / CSV Cleanup",
      srv_2_desc: "Turn raw CSV or messy Excel exports into interactive browser dashboards, deduplicated master files, and automated Python reporting scripts.",
      srv_2_price: "Typical: $30 – $200",
      srv_2_time: "1–2 Days",
      srv_3_title: "Google Sheets Automation & Trackers",
      srv_3_desc: "Custom inventory, CRM, and expense trackers powered by Google Apps Script—auto-generating PDF invoices, alerts, and daily summaries.",
      srv_3_price: "Typical: $30 – $150",
      srv_3_time: "1–2 Days",
      srv_4_title: "Interactive Calculators & Micro-Tools",
      srv_4_desc: "Embeddable ROI estimators, instant price quote calculators, and multi-currency loan widgets designed to capture leads and boost conversions.",
      srv_4_price: "Typical: $50 – $200",
      srv_4_time: "1–2 Days",
      projects_eyebrow: "Interactive Showcase",
      projects_title: "Live Working Demos & Automation Case Studies",
      projects_subtitle: "Test the 3 live web apps directly inside a quick desktop/mobile preview or full screen, or inspect the interactive automation case studies.",
      filter_all: "All (5)",
      filter_websites: "Websites",
      filter_data: "Data & Dashboards",
      filter_automation: "Automation",
      filter_calculators: "Calculators",
      badge_live: "LIVE DEMO",
      badge_case: "CASE STUDY",
      tag_booking: "Booking UI",
      tag_charts: "SVG Charts",
      tag_csv: "CSV Cleaner",
      tag_zero_backend: "Zero Backend",
      tag_currency: "Multi-Currency",
      tag_roi: "5Y ROI & Quotes",
      tag_pdf: "PDF & CSV",
      tag_pdf_auto: "Auto PDF",
      proj_1_title: "Lumina Dental & Aesthetics — Luxury Clinic Website",
      proj_1_desc: "High-converting bilingual landing page featuring service category tabs, 3-case Before/After smile slider, specialist cards, FAQ accordion, and instant printable booking receipts.",
      proj_2_title: "PulseMetrics — Sales Analytics & CSV Cleaner",
      proj_2_desc: "Interactive analytics dashboard with drag-and-drop CSV upload, 3 datasets, auto-cleaning diff audit log, Bar/Area chart switcher, regional breakdown, and CSV/JSON export.",
      proj_3_title: "EstimaPro — Quote & Investment ROI Calculator",
      proj_3_desc: "Dual-mode Fintech engine with instant scope & regional market presets (US/Riyadh/Dubai/Cairo), 5-year equity projection chart, amortization CSV export, and WhatsApp quote dispatch.",
      proj_4_title: "SheetFlow — Automated Invoicing & Inventory Tracker",
      proj_4_desc: "End-to-end Google Sheets system that turns one status dropdown click into a branded PDF invoice emailed to clients, plus automated low-stock alerts.",
      proj_5_title: "PyClean — Batch Excel & PDF Reporting Pipeline",
      proj_5_desc: "Automated Python CLI pipeline that merges dozens of messy regional spreadsheets, standardizes currencies and dates, and exports formatted multi-sheet Excel reports.",
      btn_open_demo: "Launch Demo",
      btn_quick_preview: "Quick Preview",
      btn_inspect_case: "Inspect Case Study",
      process_eyebrow: "How We Work Together",
      process_title: "From Brief to Working Deliverable in 3 Steps",
      step_1_title: "Clear Scope & Fixed Quote",
      step_1_desc: "Send your requirements, sample spreadsheet, or reference link. You get a clear deliverable list, fixed price, and exact delivery timeline before any work begins.",
      step_2_title: "Fast Working Prototype",
      step_2_desc: "Within 24 hours you receive an interactive preview link or sample output to test on mobile and desktop and request quick tweaks early.",
      step_3_title: "Clean Handoff & Zero Lock-In",
      step_3_desc: "You get clean, documented source files plus simple instructions to deploy for $0 on GitHub Pages, Cloudflare Pages, Netlify, or your own server.",
      faq_eyebrow: "Client Questions",
      faq_title: "Frequently Asked Questions Before Hiring",
      faq_1_q: "Do I receive full source code ownership with zero monthly hosting fees?",
      faq_1_a: "Yes. You receive 100% clean, readable source code with zero proprietary lock-in. Static sites, calculators, and browser dashboards can be hosted completely free on GitHub Pages, Cloudflare Pages, or Netlify.",
      faq_2_q: "Can you build both Arabic (RTL) and English (LTR) in the same project?",
      faq_2_a: "Absolutely. Every live demo in this portfolio supports instant EN/AR switching with proper RTL layout mirroring, Arabic typography, and localized currency/number formatting.",
      faq_3_q: "How do revisions and post-delivery support work?",
      faq_3_a: "Every project includes a 24-hour prototype checkpoint plus 2 rounds of included revisions and 7 days of free bug-fix support after final handoff.",
      faq_4_q: "How do you handle sensitive client spreadsheets and data privacy?",
      faq_4_a: "Browser dashboards process your CSV files 100% locally on your device—no customer data is uploaded to third-party servers. Python scripts run locally on your machine or private environment.",
      contact_eyebrow: "Let's Build Something Useful",
      contact_title: "Hire Me on Your Preferred Platform or Direct",
      contact_subtitle: "Prefer escrow protection on Upwork, Fiverr, Mostaql, or Khamsat? Or want to start directly with a quick brief? Choose whichever fits best.",
      direct_email_lbl: "Direct Email",
      direct_wa_lbl: "WhatsApp Fast Reply",
      safe_mode_note: "Platform-Safe Mode active: Direct off-platform contact links are hidden. Please reach out via your preferred freelance marketplace above.",
      brief_title: "Quick Project Brief",
      brief_sub: "Fill in 4 fields and send your formatted brief directly via WhatsApp or Email.",
      brief_name_lbl: "Your Name / Company",
      brief_name_ph: "e.g. Ahmed / Horizon Clinic",
      brief_service_lbl: "Project Type",
      brief_budget_lbl: "Estimated Budget",
      brief_details_lbl: "Short Description",
      brief_details_ph: "Briefly describe what you need built or automated, language (EN/AR), and target deadline...",
      opt_web: "Landing Page / Business Website",
      opt_data: "Data Dashboard / CSV Cleanup",
      opt_auto: "Google Sheets / Python Automation",
      opt_calc: "Interactive Calculator / Micro-Tool",
      btn_send_wa: "Send via WhatsApp",
      btn_send_email: "Send via Email",
      footer_top: "Back to top ↑",
      vp_desktop: "Desktop",
      vp_mobile: "Mobile (390px)",
      btn_open_tab: "Open Full Screen ↗",
      msg_fill_required: "Please enter your name and a short project description first.",
      msg_opened_wa: "Formatted brief opened in WhatsApp!",
      msg_opened_email: "Formatted brief opened in your email client!",
      copy_code: "Copy Code",
      copied_code: "Copied ✓",
      cs_tab_after: "After Automation",
      cs_tab_before: "Before Automation"
    },
    ar: {
      page_title: "فارس للحلول الرقمية — معرض أعمال العمل الحر | مواقع، لوحات بيانات وأتمتة",
      nav_services: "الخدمات",
      nav_projects: "الأعمال",
      nav_process: "آلية العمل",
      nav_faq: "الأسئلة",
      nav_contact: "تواصل معي",
      nav_cta: "اطلب خدمتك",
      hero_badge: "متاح لمشاريع العمل الحر • تسليم خلال 24–72 ساعة",
      hero_title: "مواقع سريعة عالية التحويل، لوحات بيانات تفاعلية، وأتمتة ذكية للأعمال",
      hero_subtitle: "أساعد الشركات ورواد الأعمال على تحويل جداول البيانات المبعثرة والمهام اليدوية إلى أدوات ويب تفاعلية احترافية — بتصميم متجاوب يدعم العربية والإنجليزية (RTL/LTR).",
      hero_cta_primary: "استعرض المشاريع الحية",
      hero_cta_secondary: "ابدأ مشروعك الآن",
      kpi_delivery: "نموذج أولي وتسليم سريع",
      kpi_responsive: "متوافق مع الجوال و RTL",
      kpi_hosting: "جاهز للاستضافة المجانية",
      visual_status: "3 نماذج حية",
      visual_metric_1_lbl: "صفوف تمت معالجتها",
      visual_metric_2_lbl: "سرعة الصفحة",
      visual_delta_1: "نسبة نظافة 99.4%",
      visual_delta_2: "خفيف وسريع • RTL",
      visual_chart_title: "مخرجات الأتمتة وتحليل المبيعات",
      services_eyebrow: "التخصصات الأساسية",
      services_title: "خدمات مركزة لتحقيق عائد سريع",
      services_subtitle: "كل مشروع يُسلم بأكواد نظيفة وموثقة ومستقلة تماماً ليعمل على الاستضافات المجانية أو خوادمك الخاصة بدون رسوم شهرية إضافية.",
      srv_1_title: "صفحات الهبوط ومواقع الشركات",
      srv_1_desc: "تصميم وبرمجة مواقع سريعة ومتجاوبة للعيادات والشركات والعقارات، مع نماذج حجز فورية وتهيئة SEO ودعم كامل للغتين العربية والإنجليزية.",
      srv_1_price: "المتوسط: $50 – $300",
      srv_1_time: "1–3 أيام",
      srv_2_title: "لوحات البيانات وتنظيف ملفات CSV/Excel",
      srv_2_desc: "تحويل ملفات البيانات الخام إلى لوحات تحكم تفاعلية تعمل في المتصفح، مع إزالة التكرارات وتنظيف الأخطاء وتوليد تقارير بايثون آلية.",
      srv_2_price: "المتوسط: $30 – $200",
      srv_2_time: "1–2 يوم",
      srv_3_title: "أتمتة Google Sheets ونظم المتابعة",
      srv_3_desc: "بناء جداول إدارة المخزون والعملاء والمصروفات عبر Apps Script مع توليد فواتير PDF وإرسال التنبيهات والتقارير تلقائياً.",
      srv_3_price: "المتوسط: $30 – $150",
      srv_3_time: "1–2 يوم",
      srv_4_title: "الحاسبات التفاعلية والأدوات المصغرة",
      srv_4_desc: "حاسبات تسعير فورية وحاسبات عائد الاستثمار والقروض متعددة العملات قابلة للتضمين في أي موقع لزيادة العملاء المحتملين.",
      srv_4_price: "المتوسط: $50 – $200",
      srv_4_time: "1–2 يوم",
      projects_eyebrow: "معرض الأعمال التفاعلي",
      projects_title: "3 تطبيقات ويب حية + دراسات حالة للأتمتة",
      projects_subtitle: "جرّب التطبيقات الثلاثة مباشرة داخل نافذة المعاينة السريعة (كمبيوتر وجوال) أو بملء الشاشة، أو استعرض دراسات الحالة التفاعلية.",
      filter_all: "الكل (5)",
      filter_websites: "المواقع",
      filter_data: "البيانات واللوحات",
      filter_automation: "الأتمتة",
      filter_calculators: "الحاسبات",
      badge_live: "تجربة حية",
      badge_case: "دراسة حالة",
      tag_booking: "نظام حجز",
      tag_charts: "رسوم SVG",
      tag_csv: "تنظيف CSV",
      tag_zero_backend: "بدون خادم",
      tag_currency: "متعدد العملات",
      tag_roi: "عائد 5 سنوات",
      tag_pdf: "PDF و CSV",
      tag_pdf_auto: "فواتير تلقائية",
      proj_1_title: "Lumina Dental — موقع عيادة تجميل وأسنان فاخر",
      proj_1_desc: "صفحة هبوط ثنائية اللغة تضم تبويبات الخدمات، مقارنة تفاعلية لـ 3 حالات قبل وبعد، بطاقات الأطباء، أسئلة شائعة، وتذكرة حجز قابلة للطباعة.",
      proj_2_title: "PulseMetrics — لوحة تحليلات المبيعات وتنظيف CSV",
      proj_2_desc: "لوحة تحليلات تفاعلية تدعم سحب وإفلات ملفات CSV، و3 قواعد بيانات، وسجل تدقيق للتنظيف التلقائي، وتبديل الرسوم، وتصدير CSV و JSON.",
      proj_3_title: "EstimaPro — حاسبة تسعير المشاريع وعائد الاستثمار",
      proj_3_desc: "محرك مالي مزدوج مع قوالب أسواق جاهزة (الرياض/دبي/القاهرة/أمريكا)، ومخطط توقعات 5 سنوات، وتصدير جدول السداد CSV، وإرسال العرض عبر واتساب.",
      proj_4_title: "SheetFlow — نظام الفوترة والمخزون الآلي في Google Sheets",
      proj_4_desc: "نظام متكامل يحوّل تغيير حالة الطلب في الجدول إلى فاتورة PDF مرسلة تلقائياً لبريد العميل مع تنبيهات فورية عند انخفاض المخزون.",
      proj_5_title: "PyClean — خط معالجة وتنظيف ملفات Excel والتقارير",
      proj_5_desc: "أداة بايثون مؤتمتة لدمج عشرات الملفات المتفرقة، توحيد التواريخ والعملات، وإخراج ملف Excel منسق متعدد الصفحات وتقرير ملخص في ثوانٍ.",
      btn_open_demo: "تشغيل التجربة",
      btn_quick_preview: "معاينة سريعة",
      btn_inspect_case: "معاينة التفاصيل",
      process_eyebrow: "خطوات العمل",
      process_title: "من الفكرة إلى التسليم النهائي في 3 خطوات",
      step_1_title: "تحديد المتطلبات وسعر ثابت",
      step_1_desc: "تشاركني تفاصيل المشروع أو عينة البيانات، وأزودك بخطة تسليم واضحة وسعر محدد وموعد نهائي قبل البدء.",
      step_2_title: "نموذج تفاعلي خلال 24 ساعة",
      step_2_desc: "تحصل سريعاً على رابط معاينة أو مخرج أولي لتجربته على الجوال والكمبيوتر وطلب أي تعديلات مبكراً.",
      step_3_title: "تسليم نظيف وملكية كاملة",
      step_3_desc: "تستلم جميع الأكواد والملفات موثقة مع شرح خطوات الرفع المجاني على GitHub Pages أو Cloudflare Pages أو Netlify.",
      faq_eyebrow: "أسئلة العملاء",
      faq_title: "إجابات سريعة قبل بدء مشروعك",
      faq_1_q: "هل أمتلك الكود المصدري بالكامل بدون رسوم استضافة شهرية؟",
      faq_1_a: "نعم، تستلم ملفات المشروع كاملة ونظيفة بملكية 100%، ويمكن رفع المواقع ولوحات البيانات والحاسبات مجاناً على GitHub Pages أو Cloudflare Pages أو Netlify.",
      faq_2_q: "هل تدعم المشاريع اللغتين العربية (RTL) والإنجليزية (LTR) معاً؟",
      faq_2_a: "بالتأكيد. جميع النماذج الحية في هذا المعرض تدعم التبديل الفوري بين العربية والإنجليزية مع عكس الاتجاه وتنسيق الخطوط والعملات بشكل احترافي.",
      faq_3_q: "كيف تتم التعديلات والدعم الفني بعد التسليم؟",
      faq_3_a: "يشمل كل مشروع مراجعة نموذج أولي خلال 24 ساعة بالإضافة إلى جولتي تعديل مجانيتين ودعم لإصلاح أي خلل لمدة 7 أيام بعد التسليم.",
      faq_4_q: "كيف يتم الحفاظ على خصوصية ملفات Excel وبيانات الشركة؟",
      faq_4_a: "تعالج لوحات المتصفح ملفات CSV محلياً بالكامل على جهازك دون رفع أي بيانات لخوادم خارجية، وتعمل سكربتات بايثون محلياً داخل بيئتك الخاصة.",
      contact_eyebrow: "لنبدأ العمل معاً",
      contact_title: "وظّفني عبر منصات العمل الحر أو تواصل مباشرة",
      contact_subtitle: "تفضل الضمان عبر مستقل أو خمسات أو Upwork أو Fiverr؟ أو ترغب بمناقشة فكرة سريعة مباشرة؟ اختر الوسيلة الأنسب لك.",
      direct_email_lbl: "البريد الإلكتروني المباشر",
      direct_wa_lbl: "رد سريع عبر واتساب",
      safe_mode_note: "وضع المنصات الآمن مفعّل: تم إخفاء روابط التواصل المباشر الخارجية. يرجى التواصل عبر منصات العمل الحر أعلاه.",
      brief_title: "ملخص مشروع سريع",
      brief_sub: "املأ 4 حقول وسيتم تجهيز رسالتك لإرسالها مباشرة عبر واتساب أو البريد الإلكتروني.",
      brief_name_lbl: "الاسم / اسم الشركة",
      brief_name_ph: "مثال: أحمد / عيادة الأفق",
      brief_service_lbl: "نوع المشروع",
      brief_budget_lbl: "الميزانية التقديرية",
      brief_details_lbl: "وصف مختصر",
      brief_details_ph: "اشرح باختصار المطلوب بناؤه أو أتمتته، اللغة المطلوبة، وموعد التسليم المفضل...",
      opt_web: "صفحة هبوط / موقع شركة",
      opt_data: "لوحة بيانات / تنظيف CSV",
      opt_auto: "أتمتة Google Sheets / بايثون",
      opt_calc: "حاسبة تفاعلية / أداة ويب",
      btn_send_wa: "إرسال عبر واتساب",
      btn_send_email: "إرسال عبر البريد",
      footer_top: "العودة للأعلى ↑",
      vp_desktop: "كمبيوتر",
      vp_mobile: "جوال (390px)",
      btn_open_tab: "فتح بملء الشاشة ↗",
      msg_fill_required: "يرجى كتابة الاسم ووصف مختصر للمشروع أولاً.",
      msg_opened_wa: "تم فتح الرسالة المنسقة في واتساب!",
      msg_opened_email: "تم تجهيز الرسالة في تطبيق البريد!",
      copy_code: "نسخ الكود",
      copied_code: "تم النسخ ✓",
      cs_tab_after: "بعد الأتمتة",
      cs_tab_before: "قبل الأتمتة"
    }
  };

  var CASE_STUDIES = {
    sheetflow: {
      eyebrow: { en: "GOOGLE SHEETS + APPS SCRIPT CASE STUDY", ar: "دراسة حالة: أتمتة Google Sheets و Apps Script" },
      title: { en: "SheetFlow — Automated Invoicing & Stock Alert System", ar: "SheetFlow — نظام الفوترة التلقائية وتنبيهات المخزون" },
      metrics: [
        { val: "4 hrs/wk", label: { en: "Admin time saved", ar: "توفير أسبوعي للوقت" } },
        { val: "< 3 sec", label: { en: "PDF invoice generation", ar: "إنشاء وإرسال الفاتورة" } },
        { val: "$0/mo", label: { en: "Zero Zapier/SaaS fees", ar: "بدون اشتراكات شهرية" } }
      ],
      problemTitle: { en: "The Client Problem", ar: "التحدي لدى العميل" },
      problem: {
        en: "A wholesale distributor spent hours manually copying customer rows from Google Sheets into Word templates, exporting PDFs, emailing buyers, and often missing low-stock SKUs.",
        ar: "كان موزع جملة يقضي ساعات أسبوعياً في نسخ بيانات العملاء يدوياً إلى قوالب فواتير، وحفظها كـ PDF، وإرسالها بالبريد، مع نسيان تنبيهات نفاد المخزون."
      },
      solutionTitle: { en: "Automated Solution Built", ar: "الحل البرمجي المنفذ" },
      solution: {
        en: "Built a custom Google Apps Script bound to their workbook. Changing the row status to 'Issue Invoice' auto-fills a hidden invoice template, saves the PDF to Google Drive, emails the client, and logs the link.",
        ar: "برمجة سكربت Apps Script مرتبط بملف العمل: بمجرد تغيير حالة الطلب إلى 'إصدار فاتورة'، يتم تعبئة قالب الفاتورة، حفظها بصيغة PDF، إرسالها للعميل بالبريد، وتسجيل رابطها تلقائياً."
      },
      deliverablesTitle: { en: "What the Client Received", ar: "مخرجات التسليم للعميل" },
      deliverables: {
        en: [
          "Master Google Sheet with Orders, Inventory & Customer tabs",
          "Branded Invoice Template tab auto-exported as clean PDF",
          "Daily 8:00 AM trigger emailing low-stock SKU alerts",
          "1-page walkthrough guide + clean commented Apps Script"
        ],
        ar: [
          "ملف Google Sheet رئيسي يضم تبويبات الطلبات والمخزون والعملاء",
          "قالب فاتورة رسمي يتم تصديره كـ PDF تلقائياً عند الطلب",
          "مؤقت يومي الساعة 8 صباحاً يرسل تنبيهات الأصناف منخفضة المخزون",
          "دليل استخدام مختصر + كود Apps Script موثق وسهل التعديل"
        ]
      },
      tableHeaders: {
        en: ["Order ID", "Client", "Total", "Stock Status", "Workflow State"],
        ar: ["رقم الطلب", "العميل", "الإجمالي", "حالة المخزون", "حالة العملية"]
      },
      tableRowsAfter: [
        ["INV-1042", "Al-Noor Trading", "$1,250", "In Stock (48)", "Auto-PDF Emailed in 2.4s ✓"],
        ["INV-1043", "Apex Clinic", "$840", "In Stock (19)", "Paid & Archived to Drive ✓"],
        ["INV-1044", "Metro Supply", "$420", "Low Stock (4)", "8 AM Restock Alert Sent !"]
      ],
      tableRowsBefore: [
        ["INV-1042", "Al-Noor Trading", "$1,250", "Unchecked", "15 min manual Word copy-paste"],
        ["INV-1043", "Apex Clinic", "$840", "Unchecked", "Forgot to attach PDF once"],
        ["INV-1044", "Metro Supply", "$420", "Missed stockout", "Lost order due to 0 stock"]
      ],
      codeSnippet:
`function onOrderStatusChange(e) {
  const sheet = e.range.getSheet();
  if (sheet.getName() !== "Orders" || e.range.getColumn() !== 6) return;
  if (e.value !== "Issue Invoice") return;

  const row = e.range.getRow();
  const [id, client, email, total] = sheet.getRange(row, 1, 1, 4).getValues()[0];
  const pdfBlob = buildInvoicePdf(id, client, total);
  MailApp.sendEmail(email, "Invoice #" + id, "Please find your invoice attached.", {
    attachments: [pdfBlob]
  });
  sheet.getRange(row, 7).setValue("Sent • " + new Date().toLocaleDateString());
}`
    },
    pyclean: {
      eyebrow: { en: "PYTHON + PANDAS + OPENPYXL CASE STUDY", ar: "دراسة حالة: تنظيف البيانات وتقارير بايثون" },
      title: { en: "PyClean — Multi-Branch Excel Consolidation Pipeline", ar: "PyClean — نظام دمج وتنظيف تقارير Excel آلياً" },
      metrics: [
        { val: "14,200 → 12,840", label: { en: "Duplicates stripped", ar: "صف بعد إزالة التكرار" } },
        { val: "4.2 sec", label: { en: "Full batch runtime", ar: "زمن تشغيل الدفعة" } },
        { val: "18 Files", label: { en: "Merged per run", ar: "ملفات مدمجة تلقائياً" } }
      ],
      problemTitle: { en: "The Client Problem", ar: "التحدي لدى العميل" },
      problem: {
        en: "An e-commerce ops manager received 18 regional Excel exports every Monday with inconsistent date formats, trailing spaces, duplicate order IDs, and broken currency strings.",
        ar: "كان مدير عمليات تجارة إلكترونية يستلم 18 ملف Excel كل أسبوع من عدة فروع بتنسيقات تواريخ متضاربة، ومسافات زائدة، وطلبات مكررة، ونصوص عملات غير موحدة."
      },
      solutionTitle: { en: "Automated Solution Built", ar: "الحل البرمجي المنفذ" },
      solution: {
        en: "Delivered a single-command Python pipeline using Pandas and OpenPyXL that ingests any folder of .xlsx/.csv files, normalizes schemas, flags anomalies, and outputs a styled Executive Workbook.",
        ar: "تطوير أداة بايثون (Pandas + OpenPyXL) تقرأ مجلد الملفات بضغطة واحدة، وتنظف التواريخ والعملات والتكرارات، وتُصدر ملف Excel تنفيذياً منسقاً بالألوان والملخصات."
      },
      deliverablesTitle: { en: "What the Client Received", ar: "مخرجات التسليم للعميل" },
      deliverables: {
        en: [
          "Modular Python script (pyclean_pipeline.py) + requirements.txt",
          "Multi-sheet Executive Excel output (Summary KPIs, Clean Data, Error Log)",
          "Automatic currency & ISO date normalization across branches",
          "One-click Windows .bat runner so non-technical staff can run it"
        ],
        ar: [
          "سكربت بايثون نظيف (pyclean_pipeline.py) مع ملف الاعتماديات",
          "ملف Excel نهائي متعدد التبويبات (ملخص المؤشرات، البيانات النظيفة، سجل الأخطاء)",
          "توحيد تلقائي للعملات وصيغ التواريخ بين جميع الفروع",
          "ملف تشغيل سريع لنظام ويندوز ليتمكن أي موظف من تشغيله بنقرة واحدة"
        ]
      },
      tableHeaders: {
        en: ["Metric / Check", "Before Pipeline", "After PyClean", "Status"],
        ar: ["الفحص / المؤشر", "قبل المعالجة", "بعد PyClean", "الحالة"]
      },
      tableRowsAfter: [
        ["Duplicate Order IDs", "1,360 duplicates", "0 duplicates", "Deduplicated ✓"],
        ["Date Formats", "4 mixed formats", "YYYY-MM-DD unified", "Normalized ✓"],
        ["Branch Sheet Merging", "~3 hours manual copy", "4.2 seconds", "Automated ✓"]
      ],
      tableRowsBefore: [
        ["Duplicate Order IDs", "1,360 double-counted", "Inflated revenue +9.5%", "Manual error risk"],
        ["Date Formats", "DD/MM vs MM/DD mix", "Broken pivot tables", "Manual Excel edits"],
        ["Branch Sheet Merging", "18 tabs copied weekly", "3+ hours every Monday", "Bottleneck"]
      ],
      codeSnippet:
`def clean_branch_exports(input_dir: Path, out_xlsx: Path) -> None:
    frames = [pd.read_excel(f) for f in input_dir.glob("*.xlsx")]
    df = pd.concat(frames, ignore_index=True)
    df["order_date"] = pd.to_datetime(df["order_date"], errors="coerce")
    df["amount"] = df["amount"].astype(str).str.replace(r"[^0-9.-]", "", regex=True).astype(float)
    df = df.drop_duplicates(subset=["order_id"]).dropna(subset=["order_date", "amount"])
    with pd.ExcelWriter(out_xlsx, engine="openpyxl") as writer:
        df.groupby("region")["amount"].sum().to_excel(writer, sheet_name="Summary")
        df.to_excel(writer, sheet_name="Clean_Transactions", index=False)`
    }
  };

  var state = {
    lang: /[?&]lang=ar(&|$)/.test(window.location.search) ? "ar" : (/[?&]lang=en(&|$)/.test(window.location.search) ? "en" : (localStorage.getItem("portfolio_lang") === "ar" ? "ar" : "en")),
    theme: localStorage.getItem("portfolio_theme") === "light" ? "light" : "dark",
    filter: "all",
    activeCaseKey: null,
    caseViewMode: "after",
    activePreviewTitleKey: null
  };

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio_theme", theme);
  }

  function applySafeMode() {
    if (!isSafeMode) return;
    var direct = document.getElementById("direct-cards-wrap");
    var brief = document.getElementById("brief-card-wrap");
    var note = document.getElementById("safe-mode-note");
    var grid = document.getElementById("contact-grid");
    if (direct) direct.hidden = true;
    if (brief) brief.hidden = true;
    if (note) note.hidden = false;
    if (grid) grid.classList.add("safe-mode");

    // Propagate ?safe=1 to demo links so sub-demos also hide direct off-platform triggers
    document.querySelectorAll('a[href*="./demos/"]').forEach(function (a) {
      var href = a.getAttribute("href");
      if (href && href.indexOf("safe=1") === -1) {
        a.setAttribute("href", href + (href.indexOf("?") === -1 ? "?safe=1" : "&safe=1"));
      }
    });
    document.querySelectorAll('.open-preview-btn[data-url]').forEach(function (btn) {
      var u = btn.getAttribute("data-url");
      if (u && u.indexOf("safe=1") === -1) {
        btn.setAttribute("data-url", u + (u.indexOf("?") === -1 ? "?safe=1" : "&safe=1"));
      }
    });
  }

  function applyLanguage(lang) {
    state.lang = lang;
    localStorage.setItem("portfolio_lang", lang);

    var html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";

    var dict = TRANSLATIONS[lang];
    document.title = dict.page_title;

    var brandText = document.getElementById("nav-brand");
    if (brandText) {
      brandText.textContent = lang === "ar" ? cfg.brandAr : cfg.brandEn;
    }

    var footerCopy = document.getElementById("footer-copy");
    if (footerCopy) {
      var year = new Date().getFullYear();
      footerCopy.textContent = lang === "ar"
        ? "© " + year + " " + cfg.brandAr + ". مطور باستخدام HTML و CSS و JS نظيف بدون تبعيات ثقيلة."
        : "© " + year + " " + cfg.brandEn + ". Built with clean HTML, CSS & Vanilla JS.";
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    if (state.activeCaseKey && !document.getElementById("case-modal").hidden) {
      renderCaseStudyBody(state.activeCaseKey);
    }

    if (state.activePreviewTitleKey && !document.getElementById("preview-modal").hidden) {
      document.getElementById("preview-modal-title").textContent = dict[state.activePreviewTitleKey] || "Preview";
    }

    renderPlatforms();
  }

  function renderPlatforms() {
    var container = document.getElementById("platforms-grid");
    if (!container) return;

    var list = Array.isArray(cfg.platforms) ? cfg.platforms : [];
    container.innerHTML = "";

    list.forEach(function (p) {
      if (!p.url) return;
      var a = document.createElement("a");
      a.className = "platform-card";
      a.href = p.url;
      a.target = "_blank";
      a.rel = "noopener";

      var name = state.lang === "ar" ? p.nameAr : p.nameEn;
      var tag = state.lang === "ar" ? p.tagAr : p.tagEn;

      a.innerHTML =
        '<div>' +
          '<span class="platform-name">' + escapeHtml(name) + '</span>' +
          '<span class="platform-tag">' + escapeHtml(tag) + '</span>' +
        '</div>' +
        '<span class="platform-arrow rtl-flip" aria-hidden="true">→</span>';

      container.appendChild(a);
    });

    var emailLink = document.getElementById("direct-email-link");
    var emailText = document.getElementById("direct-email-text");
    if (emailLink && emailText && cfg.email) {
      emailLink.href = "mailto:" + cfg.email;
      emailText.textContent = cfg.email;
    }

    var waLink = document.getElementById("direct-wa-link");
    var waText = document.getElementById("direct-wa-text");
    if (waLink && waText && cfg.whatsapp) {
      var cleanWa = String(cfg.whatsapp).replace(/\D/g, "");
      waLink.href = "https://wa.me/" + cleanWa;
      waText.textContent = "+" + cleanWa;
    }
  }

  function applyFilter(category) {
    state.filter = category;
    document.querySelectorAll(".filter-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-filter") === category);
    });

    document.querySelectorAll(".project-card").forEach(function (card) {
      var cats = (card.getAttribute("data-category") || "").split(/\s+/);
      var show = category === "all" || cats.indexOf(category) !== -1;
      card.hidden = !show;
    });
  }

  function openCaseStudy(key) {
    if (!CASE_STUDIES[key]) return;
    state.activeCaseKey = key;
    state.caseViewMode = "after";
    renderCaseStudyBody(key);
    document.getElementById("case-modal").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function renderCaseStudyBody(key) {
    var data = CASE_STUDIES[key];
    var lang = state.lang;
    var dict = TRANSLATIONS[lang];

    document.getElementById("case-modal-eyebrow").textContent = data.eyebrow[lang];
    document.getElementById("case-modal-title").textContent = data.title[lang];

    var metricsHtml = '<div class="cs-metrics">' +
      data.metrics.map(function (m) {
        return '<div class="cs-metric"><strong>' + escapeHtml(m.val) + '</strong><span>' + escapeHtml(m.label[lang]) + '</span></div>';
      }).join("") +
      '</div>';

    var problemSolHtml =
      '<div class="cs-grid-2">' +
        '<div class="cs-box"><h4>' + escapeHtml(data.problemTitle[lang]) + '</h4><p>' + escapeHtml(data.problem[lang]) + '</p></div>' +
        '<div class="cs-box"><h4>' + escapeHtml(data.solutionTitle[lang]) + '</h4><p>' + escapeHtml(data.solution[lang]) + '</p></div>' +
      '</div>';

    var toggleHtml =
      '<div class="cs-toggle-bar" role="tablist">' +
        '<button type="button" class="cs-toggle-btn' + (state.caseViewMode === "after" ? ' active' : '') + '" data-cs-mode="after">' + escapeHtml(dict.cs_tab_after) + '</button>' +
        '<button type="button" class="cs-toggle-btn' + (state.caseViewMode === "before" ? ' active' : '') + '" data-cs-mode="before">' + escapeHtml(dict.cs_tab_before) + '</button>' +
      '</div>';

    var activeRows = state.caseViewMode === "before" ? data.tableRowsBefore : data.tableRowsAfter;
    var tableHtml =
      '<table class="cs-sheet-table">' +
        '<thead><tr>' + data.tableHeaders[lang].map(function (h) { return '<th>' + escapeHtml(h) + '</th>'; }).join("") + '</tr></thead>' +
        '<tbody>' + activeRows.map(function (r) {
          return '<tr>' + r.map(function (cell) { return '<td>' + escapeHtml(cell) + '</td>'; }).join("") + '</tr>';
        }).join("") + '</tbody>' +
      '</table>';

    var deliverablesHtml =
      '<div class="cs-box"><h4>' + escapeHtml(data.deliverablesTitle[lang]) + '</h4><ul>' +
        data.deliverables[lang].map(function (item) { return '<li>' + escapeHtml(item) + '</li>'; }).join("") +
      '</ul></div>';

    var codeHtml =
      '<div class="cs-code-wrap">' +
        '<button type="button" class="copy-code-btn" id="copy-cs-code">' + escapeHtml(dict.copy_code) + '</button>' +
        '<pre class="cs-code"><code>' + escapeHtml(data.codeSnippet) + '</code></pre>' +
      '</div>';

    var body = document.getElementById("case-modal-body");
    body.innerHTML = metricsHtml + problemSolHtml + toggleHtml + tableHtml + deliverablesHtml + codeHtml;

    body.querySelectorAll(".cs-toggle-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.caseViewMode = btn.getAttribute("data-cs-mode");
        renderCaseStudyBody(key);
      });
    });

    var copyBtn = document.getElementById("copy-cs-code");
    copyBtn.addEventListener("click", function () {
      copyText(data.codeSnippet, function () {
        copyBtn.textContent = dict.copied_code;
        setTimeout(function () { copyBtn.textContent = dict.copy_code; }, 1800);
      });
    });
  }

  function closeCaseStudy() {
    document.getElementById("case-modal").hidden = true;
    document.body.style.overflow = "";
  }

  function openPreviewModal(url, titleKey) {
    state.activePreviewTitleKey = titleKey;
    var dict = TRANSLATIONS[state.lang];
    document.getElementById("preview-modal-title").textContent = dict[titleKey] || "Live Preview";
    document.getElementById("preview-open-tab").setAttribute("href", url);
    document.getElementById("preview-iframe").setAttribute("src", url);

    var stage = document.getElementById("preview-stage");
    stage.classList.remove("is-mobile");
    document.querySelectorAll(".vp-btn").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-vp") === "desktop");
    });

    document.getElementById("preview-modal").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closePreviewModal() {
    document.getElementById("preview-modal").hidden = true;
    document.getElementById("preview-iframe").setAttribute("src", "about:blank");
    document.body.style.overflow = "";
  }

  function copyText(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone).catch(function () {
        fallbackCopy(text);
        onDone();
      });
    } else {
      fallbackCopy(text);
      onDone();
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
  }

  function buildBriefMessage() {
    var name = document.getElementById("brief-name").value.trim();
    var service = document.getElementById("brief-service").value;
    var budget = document.getElementById("brief-budget").value;
    var details = document.getElementById("brief-details").value.trim();
    var feedback = document.getElementById("form-feedback");

    if (!name || !details) {
      feedback.textContent = TRANSLATIONS[state.lang].msg_fill_required;
      return null;
    }

    if (state.lang === "ar") {
      return {
        subject: "طلب مشروع جديد من " + name + " (" + service + ")",
        body:
          "مرحباً، لدي مشروع جديد:\n" +
          "• الاسم / الشركة: " + name + "\n" +
          "• نوع الخدمة: " + service + "\n" +
          "• الميزانية التقديرية: " + budget + "\n" +
          "• التفاصيل:\n" + details
      };
    }

    return {
      subject: "New Freelance Project Inquiry from " + name + " (" + service + ")",
      body:
        "Hello! I have a new project brief:\n" +
        "- Name / Company: " + name + "\n" +
        "- Service: " + service + "\n" +
        "- Budget Range: " + budget + "\n" +
        "- Details:\n" + details
    };
  }

  function initScrollFeatures() {
    // Scroll Progress & Active Nav Spy
    var progressBar = document.getElementById("scroll-progress");
    var sectionIds = ["services", "projects", "process", "faq", "contact"];

    function onScroll() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop;
      var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progressBar) {
        progressBar.style.width = Math.min(100, (scrollTop / maxScroll) * 100) + "%";
      }

      var current = "";
      sectionIds.forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) {
          current = id;
        }
      });

      document.querySelectorAll(".nav-links a[data-nav]").forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("data-nav") === current);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Scroll Reveal
    var reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      reveals.forEach(function (el) { obs.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add("is-visible"); });
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(state.theme);
    applySafeMode();
    applyLanguage(state.lang);
    initScrollFeatures();

    document.getElementById("theme-toggle").addEventListener("click", function () {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    document.getElementById("lang-toggle").addEventListener("click", function () {
      applyLanguage(state.lang === "en" ? "ar" : "en");
    });

    var mobileBtn = document.getElementById("mobile-menu-btn");
    var mobileDrawer = document.getElementById("mobile-drawer");
    mobileBtn.addEventListener("click", function () {
      var expanded = mobileBtn.getAttribute("aria-expanded") === "true";
      mobileBtn.setAttribute("aria-expanded", String(!expanded));
      mobileDrawer.hidden = expanded;
    });

    mobileDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileDrawer.hidden = true;
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });

    document.querySelectorAll(".filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyFilter(btn.getAttribute("data-filter"));
      });
    });

    // Quick Preview Lightbox triggers
    document.querySelectorAll(".open-preview-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openPreviewModal(btn.getAttribute("data-url"), btn.getAttribute("data-title-key"));
      });
    });

    document.getElementById("preview-modal-close").addEventListener("click", closePreviewModal);
    document.getElementById("preview-modal").addEventListener("click", function (e) {
      if (e.target.id === "preview-modal") closePreviewModal();
    });

    document.querySelectorAll(".vp-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var isMobile = btn.getAttribute("data-vp") === "mobile";
        document.querySelectorAll(".vp-btn").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        document.getElementById("preview-stage").classList.toggle("is-mobile", isMobile);
      });
    });

    // Case study triggers
    document.querySelectorAll(".open-case-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openCaseStudy(btn.getAttribute("data-case"));
      });
    });

    document.getElementById("case-modal-close").addEventListener("click", closeCaseStudy);
    document.getElementById("case-modal").addEventListener("click", function (e) {
      if (e.target.id === "case-modal") closeCaseStudy();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeCaseStudy();
        closePreviewModal();
      }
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

    // Quick Brief Buttons
    document.getElementById("send-wa-btn").addEventListener("click", function () {
      var msg = buildBriefMessage();
      if (!msg) return;
      var phone = String(cfg.whatsapp || "").replace(/\D/g, "");
      var url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(msg.body);
      window.open(url, "_blank", "noopener");
      document.getElementById("form-feedback").textContent = TRANSLATIONS[state.lang].msg_opened_wa;
    });

    document.getElementById("send-email-btn").addEventListener("click", function () {
      var msg = buildBriefMessage();
      if (!msg) return;
      var email = cfg.email || "faresnoser0@gmail.com";
      var mailto = "mailto:" + encodeURIComponent(email) +
        "?subject=" + encodeURIComponent(msg.subject) +
        "&body=" + encodeURIComponent(msg.body);
      window.location.href = mailto;
      document.getElementById("form-feedback").textContent = TRANSLATIONS[state.lang].msg_opened_email;
    });
  });
})();
