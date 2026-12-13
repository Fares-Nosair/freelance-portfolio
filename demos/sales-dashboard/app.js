/**
 * PulseMetrics — Live Demo #2 (Upgraded)
 * Interactive Sales Analytics & Browser CSV Data Cleaner
 * Features: 3 Datasets, Drag & Drop CSV, Sample Messy CSV Download, Auto-Clean Audit Diff Log + Reset,
 * Data Health Score KPI, Monthly Bar / Cumulative Area Switcher, Regional Breakdown, CSV & JSON Export.
 */

(function () {
  "use strict";

  var TEXT = {
    en: {
      page_title: "PulseMetrics — Interactive Sales Analytics & CSV Cleaner",
      brand_name: "PulseMetrics",
      demo_back: "Back to Portfolio",
      demo_badge: "Live Demo #2 • Interactive Data Dashboard & CSV Cleaner",
      app_sub: "Browser-Based Analytics & Data Hygiene",
      btn_sample_csv: "Sample Messy CSV",
      btn_upload_csv: "Upload CSV",
      btn_export_json: "Export JSON",
      btn_export_csv: "Export Cleaned CSV",
      drop_hint: "Drag & drop any .CSV file here to inspect and auto-clean locally in your browser (100% private)",
      lbl_dataset: "Dataset:",
      ds_clean: "E-Commerce Sales",
      ds_saas: "SaaS MRR 2026",
      ds_messy: "Messy Retail Export (Test Cleaner)",
      search_ph: "Search product or order ID...",
      btn_auto_clean: "Auto-Clean & Deduplicate",
      btn_view_log: "View Audit Log",
      btn_hide_log: "Hide Audit Log",
      btn_reset_raw: "Reset to Raw",
      kpi_rev: "Total Revenue",
      kpi_orders: "Valid Records",
      kpi_aov: "Avg. Order Value",
      kpi_units: "Units Sold",
      kpi_health: "Data Health Score",
      kpi_aov_sub: "Mean transaction value",
      kpi_units_sub: "Total item quantity",
      health_ok: "Clean & Verified",
      health_warn: "Needs Cleanup",
      chart_monthly: "Monthly Revenue Trend",
      chart_monthly_sub: "Hover points or bars for exact revenue & order count",
      cm_bar: "Monthly Bars",
      cm_area: "Cumulative Area",
      chart_cat: "Category Revenue Share",
      chart_cat_sub: "Live share across filtered rows",
      top_products: "Top Products by Revenue",
      top_products_sub: "Ranked dynamically from clean dataset",
      reg_breakdown: "Revenue by Region",
      reg_breakdown_sub: "Geographic share across active filters",
      table_title: "Transactions Inspector",
      table_sort_hint: "Click headers to sort",
      col_id: "Order ID",
      col_date: "Date",
      col_product: "Product",
      col_category: "Category",
      col_region: "Region",
      col_units: "Units",
      col_amount: "Revenue",
      all_regions: "All Regions",
      all_categories: "All Categories",
      quality_title: "Data Quality Issues Detected",
      rev_sub: "Active filtered orders",
      orders_sub: "Unique validated rows",
      svg_total: "Total",
      orders_word: "orders",
      cum_word: "Cumulative",
      no_rows: "No matching records found."
    },
    ar: {
      page_title: "نبض البيانات — لوحة تحليلات المبيعات وتنظيف الجداول",
      brand_name: "نبض البيانات",
      demo_back: "العودة للمعرض",
      demo_badge: "تجربة حية #2 • لوحة بيانات تفاعلية ومنظف الجداول",
      app_sub: "تحليلات فورية وتنظيف بيانات في المتصفح",
      btn_sample_csv: "تحميل عينة غير منظمة",
      btn_upload_csv: "رفع ملف بيانات",
      btn_export_json: "تصدير البيانات",
      btn_export_csv: "تصدير الجدول النظيف",
      drop_hint: "اسحب وأفلت أي ملف جداول هنا لفحصه وتنظيفه محلياً في متصفحك (خصوصية 100%)",
      lbl_dataset: "البيانات:",
      ds_clean: "مبيعات المتجر",
      ds_saas: "اشتراكات السحابة 2026",
      ds_messy: "ملف غير منظم (جرّب التنظيف)",
      search_ph: "ابحث بالمنتج أو رقم الطلب...",
      btn_auto_clean: "تنظيف تلقائي وإزالة التكرار",
      btn_view_log: "عرض سجل التنظيف",
      btn_hide_log: "إخفاء السجل",
      btn_reset_raw: "إعادة للبيانات الخام",
      kpi_rev: "إجمالي الإيرادات",
      kpi_orders: "السجلات الصالحة",
      kpi_aov: "متوسط قيمة الطلب",
      kpi_units: "الوحدات المباعة",
      kpi_health: "نسبة جودة البيانات",
      kpi_aov_sub: "متوسط قيمة الفاتورة",
      kpi_units_sub: "إجمالي الكمية المباعة",
      health_ok: "نظيفة وموثقة",
      health_warn: "تحتاج للتنظيف",
      chart_monthly: "اتجاه الإيرادات الشهري",
      chart_monthly_sub: "مرر المؤشر فوق الأعمدة أو النقاط للتفاصيل",
      cm_bar: "أعمدة شهرية",
      cm_area: "تراكمي (مساحة)",
      chart_cat: "حصة الإيرادات حسب الفئة",
      chart_cat_sub: "نسب مباشرة حسب الفلاتر الحالية",
      top_products: "أعلى المنتجات إيراداً",
      top_products_sub: "مرتبة تلقائياً من البيانات النظيفة",
      reg_breakdown: "الإيرادات حسب المنطقة",
      reg_breakdown_sub: "التوزيع الجغرافي وفق الفلاتر النشطة",
      table_title: "جدول فحص المعاملات",
      table_sort_hint: "اضغط العناوين للترتيب",
      col_id: "رقم الطلب",
      col_date: "التاريخ",
      col_product: "المنتج",
      col_category: "الفئة",
      col_region: "المنطقة",
      col_units: "الكمية",
      col_amount: "الإيراد",
      all_regions: "كل المناطق",
      all_categories: "كل الفئات",
      quality_title: "تم اكتشاف مشاكل في جودة البيانات",
      rev_sub: "الطلبات النشطة بعد الفلترة",
      orders_sub: "صفوف موثقة بدون تكرار",
      svg_total: "الإجمالي",
      orders_word: "طلب",
      cum_word: "تراكمي",
      no_rows: "لا توجد نتائج مطابقة."
    }
  };

  var CLEAN_DATA = [
    { id: "ORD-201", date: "2026-01-06", product: "CloudPOS Terminal", category: "Hardware", region: "GCC & MENA", units: 4, amount: 1960 },
    { id: "ORD-202", date: "2026-01-12", product: "Analytics Pro Annual", category: "SaaS Licenses", region: "North America", units: 10, amount: 2400 },
    { id: "ORD-203", date: "2026-01-19", product: "Barcode Scanner X2", category: "Accessories", region: "Europe", units: 12, amount: 780 },
    { id: "ORD-204", date: "2026-01-24", product: "ERP Migration Audit", category: "Consulting", region: "GCC & MENA", units: 1, amount: 1850 },
    { id: "ORD-205", date: "2026-01-29", product: "Thermal Receipt Pack", category: "Accessories", region: "Asia Pacific", units: 25, amount: 625 },
    { id: "ORD-206", date: "2026-02-03", product: "Analytics Pro Annual", category: "SaaS Licenses", region: "Europe", units: 8, amount: 1920 },
    { id: "ORD-207", date: "2026-02-09", product: "Smart Kiosk Stand", category: "Hardware", region: "North America", units: 3, amount: 1650 },
    { id: "ORD-208", date: "2026-02-14", product: "Workflow Automation Pack", category: "Consulting", region: "GCC & MENA", units: 2, amount: 2200 },
    { id: "ORD-209", date: "2026-02-18", product: "CloudPOS Terminal", category: "Hardware", region: "Asia Pacific", units: 5, amount: 2450 },
    { id: "ORD-210", date: "2026-02-23", product: "USB-C Dock Hub", category: "Accessories", region: "Europe", units: 15, amount: 900 },
    { id: "ORD-211", date: "2026-02-27", product: "Team Seat Add-on", category: "SaaS Licenses", region: "North America", units: 18, amount: 1440 },
    { id: "ORD-212", date: "2026-03-04", product: "CloudPOS Terminal", category: "Hardware", region: "North America", units: 6, amount: 2940 },
    { id: "ORD-213", date: "2026-03-11", product: "Analytics Pro Annual", category: "SaaS Licenses", region: "GCC & MENA", units: 14, amount: 3360 },
    { id: "ORD-214", date: "2026-03-15", product: "Barcode Scanner X2", category: "Accessories", region: "GCC & MENA", units: 16, amount: 1040 },
    { id: "ORD-215", date: "2026-03-21", product: "Custom API Connector", category: "Consulting", region: "Europe", units: 1, amount: 1950 },
    { id: "ORD-216", date: "2026-03-26", product: "Smart Kiosk Stand", category: "Hardware", region: "Asia Pacific", units: 4, amount: 2200 },
    { id: "ORD-217", date: "2026-03-30", product: "Team Seat Add-on", category: "SaaS Licenses", region: "Europe", units: 20, amount: 1600 },
    { id: "ORD-218", date: "2026-04-05", product: "Workflow Automation Pack", category: "Consulting", region: "North America", units: 2, amount: 2400 },
    { id: "ORD-219", date: "2026-04-10", product: "Analytics Pro Annual", category: "SaaS Licenses", region: "Asia Pacific", units: 12, amount: 2880 },
    { id: "ORD-220", date: "2026-04-16", product: "CloudPOS Terminal", category: "Hardware", region: "GCC & MENA", units: 7, amount: 3430 },
    { id: "ORD-221", date: "2026-04-20", product: "Thermal Receipt Pack", category: "Accessories", region: "North America", units: 30, amount: 750 },
    { id: "ORD-222", date: "2026-04-25", product: "ERP Migration Audit", category: "Consulting", region: "Europe", units: 1, amount: 1850 },
    { id: "ORD-223", date: "2026-04-29", product: "USB-C Dock Hub", category: "Accessories", region: "GCC & MENA", units: 18, amount: 1080 },
    { id: "ORD-224", date: "2026-05-03", product: "Analytics Pro Annual", category: "SaaS Licenses", region: "North America", units: 16, amount: 3840 },
    { id: "ORD-225", date: "2026-05-08", product: "Smart Kiosk Stand", category: "Hardware", region: "GCC & MENA", units: 5, amount: 2750 },
    { id: "ORD-226", date: "2026-05-14", product: "Custom API Connector", category: "Consulting", region: "Asia Pacific", units: 2, amount: 3600 },
    { id: "ORD-227", date: "2026-05-19", product: "Barcode Scanner X2", category: "Accessories", region: "Europe", units: 22, amount: 1430 },
    { id: "ORD-228", date: "2026-05-25", product: "CloudPOS Terminal", category: "Hardware", region: "Europe", units: 6, amount: 2940 },
    { id: "ORD-229", date: "2026-05-29", product: "Team Seat Add-on", category: "SaaS Licenses", region: "GCC & MENA", units: 24, amount: 1920 },
    { id: "ORD-230", date: "2026-06-04", product: "Analytics Pro Annual", category: "SaaS Licenses", region: "GCC & MENA", units: 20, amount: 4800 },
    { id: "ORD-231", date: "2026-06-09", product: "CloudPOS Terminal", category: "Hardware", region: "North America", units: 8, amount: 3920 },
    { id: "ORD-232", date: "2026-06-14", product: "Workflow Automation Pack", category: "Consulting", region: "GCC & MENA", units: 3, amount: 3450 },
    { id: "ORD-233", date: "2026-06-18", product: "Smart Kiosk Stand", category: "Hardware", region: "Europe", units: 4, amount: 2200 },
    { id: "ORD-234", date: "2026-06-22", product: "USB-C Dock Hub", category: "Accessories", region: "Asia Pacific", units: 20, amount: 1200 },
    { id: "ORD-235", date: "2026-06-26", product: "Team Seat Add-on", category: "SaaS Licenses", region: "North America", units: 28, amount: 2240 },
    { id: "ORD-236", date: "2026-06-29", product: "Barcode Scanner X2", category: "Accessories", region: "GCC & MENA", units: 14, amount: 910 }
  ];

  var SAAS_DATA = [
    { id: "SUB-101", date: "2026-01-04", product: "Enterprise Workspace", category: "Enterprise Plan", region: "North America", units: 1, amount: 4200 },
    { id: "SUB-102", date: "2026-01-15", product: "Growth Team (25 Seats)", category: "Growth Plan", region: "GCC & MENA", units: 25, amount: 1750 },
    { id: "SUB-103", date: "2026-01-27", product: "API Sync Add-On", category: "Add-Ons", region: "Europe", units: 4, amount: 960 },
    { id: "SUB-104", date: "2026-02-05", product: "Enterprise Workspace", category: "Enterprise Plan", region: "Europe", units: 1, amount: 4500 },
    { id: "SUB-105", date: "2026-02-18", product: "Starter Pro Annual", category: "Starter Plan", region: "Asia Pacific", units: 12, amount: 1440 },
    { id: "SUB-106", date: "2026-02-26", product: "Growth Team (25 Seats)", category: "Growth Plan", region: "North America", units: 30, amount: 2100 },
    { id: "SUB-107", date: "2026-03-07", product: "Enterprise Workspace", category: "Enterprise Plan", region: "GCC & MENA", units: 2, amount: 8400 },
    { id: "SUB-108", date: "2026-03-19", product: "AI Automation Pack", category: "Add-Ons", region: "North America", units: 6, amount: 1800 },
    { id: "SUB-109", date: "2026-04-03", product: "Growth Team (25 Seats)", category: "Growth Plan", region: "Europe", units: 40, amount: 2800 },
    { id: "SUB-110", date: "2026-04-17", product: "Enterprise Workspace", category: "Enterprise Plan", region: "North America", units: 2, amount: 8800 },
    { id: "SUB-111", date: "2026-04-28", product: "Starter Pro Annual", category: "Starter Plan", region: "GCC & MENA", units: 18, amount: 2160 },
    { id: "SUB-112", date: "2026-05-06", product: "AI Automation Pack", category: "Add-Ons", region: "GCC & MENA", units: 9, amount: 2700 },
    { id: "SUB-113", date: "2026-05-19", product: "Enterprise Workspace", category: "Enterprise Plan", region: "Asia Pacific", units: 2, amount: 8400 },
    { id: "SUB-114", date: "2026-05-29", product: "Growth Team (25 Seats)", category: "Growth Plan", region: "GCC & MENA", units: 50, amount: 3500 },
    { id: "SUB-115", date: "2026-06-05", product: "Enterprise Workspace", category: "Enterprise Plan", region: "GCC & MENA", units: 3, amount: 12600 },
    { id: "SUB-116", date: "2026-06-14", product: "AI Automation Pack", category: "Add-Ons", region: "Europe", units: 10, amount: 3000 },
    { id: "SUB-117", date: "2026-06-24", product: "Starter Pro Annual", category: "Starter Plan", region: "North America", units: 22, amount: 2640 }
  ];

  var MESSY_DATA = [
    { id: "ORD-501", date: "2026-01-08", product: "  cloudpos terminal ", category: "hardware", region: "gcc & mena", units: 4, amount: "$1,960" },
    { id: "ORD-501", date: "2026-01-08", product: "  cloudpos terminal ", category: "hardware", region: "gcc & mena", units: 4, amount: "$1,960" },
    { id: "ORD-502", date: "2026-01-17", product: "Analytics Pro Annual", category: "SAAS LICENSES", region: "North America", units: 9, amount: "2160" },
    { id: "ORD-503", date: "2026-02-05", product: "Barcode Scanner X2", category: "accessories", region: "", units: 10, amount: "$650.00" },
    { id: "ORD-504", date: "2026-02-11", product: "ERP Migration Audit", category: "Consulting", region: "Europe", units: 1, amount: "N/A" },
    { id: "ORD-504", date: "2026-02-11", product: "ERP Migration Audit", category: "Consulting", region: "Europe", units: 1, amount: "N/A" },
    { id: "ORD-505", date: "2026-02-19", product: "Smart Kiosk Stand", category: "Hardware", region: "GCC & MENA", units: 5, amount: "$2,750" },
    { id: "ORD-506", date: "2026-03-04", product: "  Workflow Automation Pack", category: "CONSULTING", region: "north america", units: 2, amount: "2400" },
    { id: "ORD-507", date: "2026-03-14", product: "USB-C Dock Hub", category: "Accessories", region: "Asia Pacific", units: -3, amount: "180" },
    { id: "ORD-508", date: "2026-03-22", product: "Analytics Pro Annual", category: "SaaS Licenses", region: "Europe", units: 12, amount: "$2,880" },
    { id: "ORD-508", date: "2026-03-22", product: "Analytics Pro Annual", category: "SaaS Licenses", region: "Europe", units: 12, amount: "$2,880" },
    { id: "ORD-509", date: "2026-04-06", product: "CloudPOS Terminal", category: "Hardware", region: "GCC & MENA", units: 6, amount: "2940" },
    { id: "ORD-510", date: "2026-04-19", product: "Team Seat Add-on", category: "saas licenses", region: "  gcc & mena ", units: 15, amount: "$1,200" },
    { id: "ORD-511", date: "2026-05-09", product: "Custom API Connector", category: "Consulting", region: "", units: 2, amount: "3600" },
    { id: "ORD-512", date: "2026-05-21", product: "Thermal Receipt Pack", category: "Accessories", region: "North America", units: 20, amount: "$500" },
    { id: "ORD-512", date: "2026-05-21", product: "Thermal Receipt Pack", category: "Accessories", region: "North America", units: 20, amount: "$500" },
    { id: "ORD-513", date: "2026-06-07", product: "Analytics Pro Annual", category: "SaaS Licenses", region: "GCC & MENA", units: 18, amount: "$4,320" },
    { id: "ORD-514", date: "2026-06-18", product: "Smart Kiosk Stand", category: "hardware", region: "Europe", units: 4, amount: "2200" }
  ];

  var AR_LABELS = {
    "Hardware": "الأجهزة والمعدات",
    "SaaS Licenses": "التراخيص السحابية",
    "Accessories": "الملحقات",
    "Consulting": "الاستشارات",
    "Enterprise Plan": "خطة المؤسسات",
    "Growth Plan": "خطة النمو",
    "Starter Plan": "خطة البداية",
    "Add-Ons": "إضافات برمجية",
    "Other": "أخرى",
    "(Blank)": "(فارغ)",
    "GCC & MENA": "الخليج والشرق الأوسط",
    "North America": "أمريكا الشمالية",
    "Europe": "أوروبا",
    "Asia Pacific": "آسيا والمحيط الهادئ",
    "CloudPOS Terminal": "جهاز نقاط البيع السحابي",
    "Analytics Pro Annual": "باقة التحليلات السنوية",
    "Workflow Automation Pack": "حزمة أتمتة سير العمل",
    "Smart Kiosk Stand": "منصة الخدمة الذاتية",
    "Custom API Connector": "رابط برمجي مخصص",
    "ERP Migration Audit": "مراجعة وترحيل الأنظمة",
    "Team Seat Add-on": "مقاعد فريق إضافية",
    "USB-C Dock Hub": "محول توصيل متعدد",
    "Barcode Scanner X2": "قارئ باركود احترافي",
    "Thermal Receipt Pack": "حزمة ورق حراري",
    "Enterprise Workspace": "مساحة عمل المؤسسات",
    "Growth Team (25 Seats)": "فريق النمو (25 مقعداً)",
    "AI Automation Pack": "باقة الأتمتة الذكية",
    "Starter Pro Annual": "الباقة الأساسية السنوية",
    "API Sync Add-On": "إضافة مزامنة البيانات"
  };

  function trLabel(val) {
    var s = String(val || "").trim();
    if (state.lang !== "ar") return s;
    return AR_LABELS[s] || s;
  }

  var PALETTE = ["#38BDF8", "#2DD4BF", "#818CF8", "#F59E0B", "#EC4899", "#34D399"];

  var state = {
    lang: /[?&]lang=ar(&|$)/.test(window.location.search) ? "ar" : (/[?&]lang=en(&|$)/.test(window.location.search) ? "en" : (localStorage.getItem("portfolio_lang") === "ar" ? "ar" : "en")),
    datasetName: "clean",
    chartMode: "bar",
    rows: [],
    rawBackup: null,
    lastAuditLog: [],
    sortKey: "date",
    sortDir: "desc",
    regionFilter: "ALL",
    categoryFilter: "ALL",
    search: ""
  };

  function cloneRows(arr) {
    return arr.map(function (r) {
      return {
        id: r.id,
        date: r.date,
        product: r.product,
        category: r.category,
        region: r.region,
        units: r.units,
        amount: r.amount
      };
    });
  }

  function parseNumeric(val) {
    if (typeof val === "number") return isFinite(val) ? val : NaN;
    var cleaned = String(val === undefined || val === null ? "" : val).replace(/[^0-9.-]/g, "");
    if (!cleaned || cleaned === "-" || cleaned === ".") return NaN;
    var n = Number(cleaned);
    return isFinite(n) ? n : NaN;
  }

  function normalizeTitle(str) {
    return String(str || "")
      .trim()
      .replace(/\s+/g, " ")
      .replace(/\b\w/g, function (c) { return c.toUpperCase(); });
  }

  function normalizeRegion(str) {
    var s = String(str || "").trim().replace(/\s+/g, " ");
    if (!s) return "";
    if (/gcc|mena/i.test(s)) return "GCC & MENA";
    return normalizeTitle(s);
  }

  function normalizeCategory(str) {
    var s = String(str || "").trim().replace(/\s+/g, " ");
    if (!s) return "Uncategorized";
    if (/saas/i.test(s)) return "SaaS Licenses";
    return normalizeTitle(s);
  }

  function analyzeQuality(rows) {
    var seenIds = {};
    var duplicates = 0;
    var formatting = 0;
    var invalid = 0;
    var cleanRowCount = 0;

    rows.forEach(function (r) {
      var idKey = String(r.id || "").trim().toUpperCase();
      var isDup = false;
      if (idKey && seenIds[idKey]) {
        duplicates++;
        isDup = true;
      } else if (idKey) {
        seenIds[idKey] = true;
      }

      var rawProd = String(r.product || "");
      var rawCat = String(r.category || "");
      var rawReg = String(r.region || "");
      var amt = parseNumeric(r.amount);
      var units = parseNumeric(r.units);

      var hasFmt = (rawProd !== rawProd.trim()) ||
        (rawCat !== normalizeCategory(rawCat)) ||
        (!rawReg.trim()) ||
        (typeof r.amount === "string" && /[^0-9.]/.test(r.amount));

      var isBadNum = isNaN(amt) || amt <= 0 || isNaN(units) || units <= 0;

      if (hasFmt) formatting++;
      if (isBadNum) invalid++;
      r._isDup = isDup;
      r._isBad = hasFmt || isBadNum;
      if (!isDup && !hasFmt && !isBadNum) cleanRowCount++;
    });

    var healthPct = rows.length ? Math.round((cleanRowCount / rows.length) * 100) : 100;
    return {
      duplicates: duplicates,
      formatting: formatting,
      invalid: invalid,
      totalIssues: duplicates + formatting + invalid,
      healthPct: healthPct
    };
  }

  function cleanRowsEngine(inputRows) {
    var seen = {};
    var cleaned = [];
    var audit = [];
    var removedDups = 0;
    var droppedInvalid = 0;
    var fixedFields = 0;

    inputRows.forEach(function (r) {
      var id = String(r.id || "").trim().toUpperCase();
      if (id && seen[id]) {
        removedDups++;
        audit.push("[DEDUP] Removed duplicate order ID: " + id);
        return;
      }

      var amt = parseNumeric(r.amount);
      var units = parseNumeric(r.units);

      if (isNaN(amt) || amt <= 0) {
        droppedInvalid++;
        audit.push("[QUARANTINE] Dropped invalid amount on " + (id || "ROW") + " (raw=\"" + r.amount + "\")");
        return;
      }

      if (isNaN(units) || units <= 0) {
        var fixedU = Math.abs(units || 1);
        audit.push("[FIX] Corrected negative/invalid units on " + (id || "ROW") + " (" + r.units + " -> " + fixedU + ")");
        units = fixedU;
        fixedFields++;
      }

      var prod = normalizeTitle(r.product);
      var cat = normalizeCategory(r.category);
      var reg = normalizeRegion(r.region) || "Unassigned";

      if (prod !== r.product || cat !== r.category || reg !== r.region || typeof r.amount === "string") {
        fixedFields++;
        if (!String(r.region || "").trim()) {
          audit.push("[IMPUTE] Filled blank region on " + (id || "ROW") + " -> Unassigned");
        } else {
          audit.push("[NORMALIZE] Standardized text/currency formatting on " + (id || "ROW"));
        }
      }

      if (id) seen[id] = true;
      cleaned.push({
        id: id || "ROW-" + (cleaned.length + 1),
        date: String(r.date || "2026-01-01").trim(),
        product: prod,
        category: cat,
        region: reg,
        units: Math.round(units),
        amount: Math.round(amt * 100) / 100
      });
    });

    return {
      cleaned: cleaned,
      audit: audit,
      removedDups: removedDups,
      droppedInvalid: droppedInvalid,
      fixedFields: fixedFields
    };
  }

  function autoCleanDataset() {
    state.rawBackup = cloneRows(state.rows);
    var result = cleanRowsEngine(state.rows);
    state.rows = result.cleaned;
    state.lastAuditLog = result.audit;
    state.regionFilter = "ALL";
    state.categoryFilter = "ALL";
    populateFilterDropdowns();
    renderAll();

    var drawer = document.getElementById("audit-drawer");
    drawer.hidden = false;
    document.getElementById("clean-toast").textContent = state.lang === "ar"
      ? "تم التنظيف بنجاح: أزيلت " + result.removedDups + " تكرارات، واستُبعدت " + result.droppedInvalid + " صفوف تالفة، وتوحّد تنسيق " + result.fixedFields + " حقلاً."
      : "Auto-Clean Complete: Removed " + result.removedDups + " duplicates, quarantined " + result.droppedInvalid + " invalid rows, standardized " + result.fixedFields + " records.";

    var list = document.getElementById("audit-log-list");
    list.innerHTML = result.audit.map(function (line) {
      return '<li>' + escapeHtml(line) + '</li>';
    }).join("");
    list.hidden = true;
    document.getElementById("toggle-audit-btn").textContent = TEXT[state.lang].btn_view_log;
  }

  function resetToRaw() {
    if (!state.rawBackup) return;
    state.rows = cloneRows(state.rawBackup);
    state.rawBackup = null;
    state.lastAuditLog = [];
    document.getElementById("audit-drawer").hidden = true;
    state.regionFilter = "ALL";
    state.categoryFilter = "ALL";
    populateFilterDropdowns();
    renderAll();
  }

  function loadDataset(mode) {
    state.datasetName = mode;
    state.rawBackup = null;
    state.lastAuditLog = [];
    document.getElementById("audit-drawer").hidden = true;

    document.querySelectorAll(".ds-btn").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-ds") === mode);
    });

    if (mode === "messy") {
      state.rows = cloneRows(MESSY_DATA);
    } else if (mode === "saas") {
      state.rows = cloneRows(SAAS_DATA);
    } else {
      state.rows = cloneRows(CLEAN_DATA);
    }

    state.regionFilter = "ALL";
    state.categoryFilter = "ALL";
    state.search = "";
    document.getElementById("filter-search").value = "";
    populateFilterDropdowns();
    renderAll();
  }

  function populateFilterDropdowns() {
    var regions = {};
    var cats = {};
    state.rows.forEach(function (r) {
      var reg = String(r.region || "").trim() || "(Blank)";
      var cat = String(r.category || "").trim() || "(Blank)";
      regions[reg] = true;
      cats[cat] = true;
    });

    var regSelect = document.getElementById("filter-region");
    regSelect.innerHTML = '<option value="ALL">' + escapeHtml(TEXT[state.lang].all_regions) + '</option>' +
      Object.keys(regions).sort().map(function (r) {
        return '<option value="' + escapeHtml(r) + '">' + escapeHtml(trLabel(r)) + '</option>';
      }).join("");
    regSelect.value = state.regionFilter;

    var catSelect = document.getElementById("filter-category");
    catSelect.innerHTML = '<option value="ALL">' + escapeHtml(TEXT[state.lang].all_categories) + '</option>' +
      Object.keys(cats).sort().map(function (c) {
        return '<option value="' + escapeHtml(c) + '">' + escapeHtml(trLabel(c)) + '</option>';
      }).join("");
    catSelect.value = state.categoryFilter;
  }

  function getFilteredRows() {
    var q = state.search.trim().toLowerCase();
    var filtered = state.rows.filter(function (r) {
      var reg = String(r.region || "").trim() || "(Blank)";
      var cat = String(r.category || "").trim() || "(Blank)";
      if (state.regionFilter !== "ALL" && reg !== state.regionFilter) return false;
      if (state.categoryFilter !== "ALL" && cat !== state.categoryFilter) return false;
      if (q) {
        var hay = (r.id + " " + r.product + " " + r.category + " " + r.region).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    filtered.sort(function (a, b) {
      var va = a[state.sortKey];
      var vb = b[state.sortKey];
      if (state.sortKey === "amount" || state.sortKey === "units") {
        va = parseNumeric(va) || 0;
        vb = parseNumeric(vb) || 0;
      } else {
        va = String(va || "").toLowerCase();
        vb = String(vb || "").toLowerCase();
      }
      if (va < vb) return state.sortDir === "asc" ? -1 : 1;
      if (va > vb) return state.sortDir === "asc" ? 1 : -1;
      return 0;
    });

    return filtered;
  }

  function formatMoney(n) {
    return "$" + Math.round(n).toLocaleString("en-US");
  }

  function renderAll() {
    var quality = analyzeQuality(state.rows);
    var banner = document.getElementById("quality-banner");

    if (quality.totalIssues > 0) {
      banner.hidden = false;
      document.getElementById("quality-title").textContent = TEXT[state.lang].quality_title;
      document.getElementById("quality-desc").textContent = state.lang === "ar"
        ? "تم رصد " + quality.duplicates + " تكرارات، و" + quality.formatting + " أخطاء تنسيق، و" + quality.invalid + " قيم غير صالحة."
        : "Found " + quality.duplicates + " duplicate rows, " + quality.formatting + " formatting inconsistencies, and " + quality.invalid + " invalid amounts/units.";
    } else {
      banner.hidden = true;
    }

    var rows = getFilteredRows();
    var totalRev = 0, totalUnits = 0, validCount = 0;

    rows.forEach(function (r) {
      var amt = parseNumeric(r.amount);
      var units = parseNumeric(r.units);
      if (!isNaN(amt) && amt > 0) { totalRev += amt; validCount++; }
      if (!isNaN(units) && units > 0) totalUnits += units;
    });

    document.getElementById("kpi-revenue").textContent = formatMoney(totalRev);
    document.getElementById("kpi-orders").textContent = String(rows.length);
    document.getElementById("kpi-aov").textContent = validCount ? formatMoney(totalRev / validCount) : "$0";
    document.getElementById("kpi-units").textContent = totalUnits.toLocaleString("en-US");
    document.getElementById("kpi-rev-sub").textContent = TEXT[state.lang].rev_sub;
    document.getElementById("kpi-orders-sub").textContent = TEXT[state.lang].orders_sub;

    var healthCard = document.querySelector(".kpi-health");
    document.getElementById("kpi-health-val").textContent = quality.healthPct + "%";
    document.getElementById("kpi-health-sub").textContent = quality.totalIssues === 0 ? TEXT[state.lang].health_ok : TEXT[state.lang].health_warn;
    healthCard.classList.toggle("is-warn", quality.totalIssues > 0);
    healthCard.classList.toggle("is-ok", quality.totalIssues === 0);

    renderMainChart(rows);
    renderDonutChart(rows);
    renderTopProducts(rows);
    renderRegionBreakdown(rows);
    renderTable(rows);
  }

  function renderMainChart(rows) {
    var wrap = document.getElementById("bar-chart-wrap");
    var byMonth = {};
    rows.forEach(function (r) {
      var m = String(r.date || "").slice(0, 7) || "Unknown";
      var amt = parseNumeric(r.amount);
      if (isNaN(amt) || amt <= 0) return;
      if (!byMonth[m]) byMonth[m] = { sum: 0, count: 0 };
      byMonth[m].sum += amt;
      byMonth[m].count += 1;
    });

    var keys = Object.keys(byMonth).sort();
    if (!keys.length) {
      wrap.innerHTML = '<p style="color:var(--muted)">' + escapeHtml(TEXT[state.lang].no_rows) + '</p>';
      return;
    }

    var isArea = state.chartMode === "area";
    var running = 0;
    var series = keys.map(function (k) {
      running += byMonth[k].sum;
      return { key: k, monthly: byMonth[k].sum, cumulative: running, count: byMonth[k].count };
    });

    var maxVal = Math.max.apply(null, series.map(function (s) { return isArea ? s.cumulative : s.monthly; })) || 100;
    var W = 600, H = 240, padL = 56, padR = 20, padT = 18, padB = 34;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;
    var step = plotW / series.length;

    var gridLines = [0, 0.25, 0.5, 0.75, 1].map(function (f) {
      var y = padT + plotH * (1 - f);
      var lbl = maxVal >= 1000 ? "$" + Math.round((maxVal * f) / 100) / 10 + "k" : "$" + Math.round(maxVal * f);
      return '<line x1="' + padL + '" y1="' + y + '" x2="' + (W - padR) + '" y2="' + y + '" stroke="rgba(148,163,184,0.14)" />' +
             '<text x="' + (padL - 8) + '" y="' + (y + 4) + '" text-anchor="end" fill="#94A3B8" font-size="10">' + lbl + '</text>';
    }).join("");

    var bodySvg = "";
    if (isArea) {
      var pts = series.map(function (s, idx) {
        var x = padL + idx * step + step / 2;
        var y = padT + plotH - (s.cumulative / maxVal) * plotH;
        return { x: x, y: y, s: s };
      });
      var polyLine = pts.map(function (p) { return p.x + "," + p.y; }).join(" ");
      var areaPath = "M" + pts[0].x + "," + (padT + plotH) + " " +
        pts.map(function (p) { return "L" + p.x + "," + p.y; }).join(" ") +
        " L" + pts[pts.length - 1].x + "," + (padT + plotH) + " Z";

      bodySvg =
        '<path d="' + areaPath + '" fill="url(#areaGrad)" />' +
        '<polyline points="' + polyLine + '" fill="none" stroke="#2DD4BF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />' +
        pts.map(function (p) {
          return '<circle class="area-dot" data-month="' + escapeHtml(p.s.key) + '" data-val="' + Math.round(p.s.cumulative) + '" data-cnt="' + p.s.count + '" ' +
            'cx="' + p.x + '" cy="' + p.y + '" r="6" fill="#38BDF8" stroke="#0B1120" stroke-width="2" />' +
            '<text x="' + p.x + '" y="' + (H - 10) + '" text-anchor="middle" fill="#94A3B8" font-size="10">' + escapeHtml(p.s.key.slice(2)) + '</text>';
        }).join("");
    } else {
      var barW = Math.min(46, step * 0.6);
      bodySvg = series.map(function (s, idx) {
        var bh = (s.monthly / maxVal) * plotH;
        var x = padL + idx * step + (step - barW) / 2;
        var y = padT + plotH - bh;
        return '<rect class="bar-rect" data-month="' + escapeHtml(s.key) + '" data-val="' + Math.round(s.monthly) + '" data-cnt="' + s.count + '" ' +
               'x="' + x + '" y="' + y + '" width="' + barW + '" height="' + Math.max(2, bh) + '" rx="6" fill="url(#barGrad)" />' +
               '<text x="' + (x + barW / 2) + '" y="' + (H - 10) + '" text-anchor="middle" fill="#94A3B8" font-size="10">' + escapeHtml(s.key.slice(2)) + '</text>';
      }).join("");
    }

    wrap.innerHTML =
      '<svg viewBox="0 0 ' + W + ' ' + H + '" dir="ltr">' +
        '<defs>' +
          '<linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38BDF8" /><stop offset="100%" stop-color="#6366F1" /></linearGradient>' +
          '<linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2DD4BF" stop-opacity="0.38" /><stop offset="100%" stop-color="#2DD4BF" stop-opacity="0.02" /></linearGradient>' +
        '</defs>' +
        gridLines + bodySvg +
      '</svg>' +
      '<div class="chart-tooltip" id="bar-tooltip" hidden></div>';

    var tip = document.getElementById("bar-tooltip");
    var dict = TEXT[state.lang];
    wrap.querySelectorAll(".bar-rect, .area-dot").forEach(function (node) {
      node.addEventListener("mouseenter", function (e) {
        var m = node.getAttribute("data-month");
        var v = Number(node.getAttribute("data-val"));
        var c = node.getAttribute("data-cnt");
        tip.textContent = isArea
          ? m + " (" + dict.cum_word + "): " + formatMoney(v)
          : m + ": " + formatMoney(v) + " (" + c + " " + dict.orders_word + ")";
        tip.hidden = false;
        var box = wrap.getBoundingClientRect();
        var clampedX = Math.min(box.width - tip.offsetWidth - 10, Math.max(8, e.clientX - box.left - tip.offsetWidth / 2));
        tip.style.left = Math.max(8, clampedX) + "px";
        tip.style.top = Math.max(4, e.clientY - box.top - 36) + "px";
      });
      node.addEventListener("mouseleave", function () { tip.hidden = true; });
    });
  }

  function renderDonutChart(rows) {
    var wrap = document.getElementById("donut-chart-wrap");
    var legend = document.getElementById("donut-legend");
    var totals = {};
    var grand = 0;

    rows.forEach(function (r) {
      var amt = parseNumeric(r.amount);
      if (isNaN(amt) || amt <= 0) return;
      var cat = String(r.category || "Other").trim() || "Other";
      totals[cat] = (totals[cat] || 0) + amt;
      grand += amt;
    });

    var entries = Object.keys(totals).map(function (k) { return { name: k, val: totals[k] }; })
      .sort(function (a, b) { return b.val - a.val; });

    if (!grand || !entries.length) {
      wrap.innerHTML = "";
      legend.innerHTML = '<li>' + escapeHtml(TEXT[state.lang].no_rows) + '</li>';
      return;
    }

    var r = 64, cx = 90, cy = 90, C = 2 * Math.PI * r;
    var offset = 0;

    var circles = entries.map(function (item, idx) {
      var dash = (item.val / grand) * C;
      var color = PALETTE[idx % PALETTE.length];
      var seg = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="24" ' +
                'stroke-dasharray="' + dash + ' ' + (C - dash) + '" stroke-dashoffset="' + (-offset) + '" transform="rotate(-90 ' + cx + ' ' + cy + ')" />';
      offset += dash;
      return seg;
    }).join("");

    wrap.innerHTML =
      '<svg viewBox="0 0 180 180">' +
        circles +
        '<text x="90" y="85" text-anchor="middle" fill="#94A3B8" font-size="11">' + escapeHtml(TEXT[state.lang].svg_total) + '</text>' +
        '<text x="90" y="106" text-anchor="middle" fill="#F8FAFC" font-size="15" font-weight="800">' + formatMoney(grand) + '</text>' +
      '</svg>';

    legend.innerHTML = entries.map(function (item, idx) {
      var pct = Math.round((item.val / grand) * 100);
      var color = PALETTE[idx % PALETTE.length];
      return '<li>' +
        '<span class="legend-left"><span class="legend-dot" style="background:' + color + '"></span>' + escapeHtml(trLabel(item.name)) + '</span>' +
        '<strong>' + pct + '% (' + formatMoney(item.val) + ')</strong>' +
      '</li>';
    }).join("");
  }

  function renderTopProducts(rows) {
    renderRankedBars(rows, "product", "top-products-list", "rank-bar-fill", 6);
  }

  function renderRegionBreakdown(rows) {
    renderRankedBars(rows, "region", "region-bars-list", "rank-bar-reg", 6);
  }

  function renderRankedBars(rows, keyField, targetId, fillClass, limit) {
    var list = document.getElementById(targetId);
    var map = {};
    var grand = 0;
    rows.forEach(function (r) {
      var amt = parseNumeric(r.amount);
      if (isNaN(amt) || amt <= 0) return;
      var label = String(r[keyField] || "Unknown").trim() || "(Blank)";
      map[label] = (map[label] || 0) + amt;
      grand += amt;
    });

    var top = Object.keys(map).map(function (k) { return { name: k, val: map[k] }; })
      .sort(function (a, b) { return b.val - a.val; }).slice(0, limit);

    if (!top.length) {
      list.innerHTML = '<p style="color:var(--muted)">' + escapeHtml(TEXT[state.lang].no_rows) + '</p>';
      return;
    }

    var max = top[0].val || 1;
    list.innerHTML = top.map(function (item) {
      var w = Math.round((item.val / max) * 100);
      var pct = grand ? Math.round((item.val / grand) * 100) : 0;
      return '<div class="rank-item">' +
        '<div class="rank-top"><span>' + escapeHtml(trLabel(item.name)) + '</span><span>' + formatMoney(item.val) + ' (' + pct + '%)</span></div>' +
        '<div class="rank-bar-bg"><div class="' + fillClass + '" style="width:' + w + '%"></div></div>' +
      '</div>';
    }).join("");
  }

  function renderTable(rows) {
    var tbody = document.getElementById("table-body");
    document.getElementById("table-count-sub").textContent = state.lang === "ar"
      ? "عرض " + rows.length + " سجل"
      : "Showing " + rows.length + " rows";

    if (!rows.length) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:var(--muted);padding:1.5rem;">' + escapeHtml(TEXT[state.lang].no_rows) + '</td></tr>';
      return;
    }

    tbody.innerHTML = rows.slice(0, 100).map(function (r) {
      var amt = parseNumeric(r.amount);
      var units = parseNumeric(r.units);
      var badAmt = isNaN(amt) || amt <= 0;
      var badUnits = isNaN(units) || units <= 0;
      var rowClass = r._isBad || r._isDup ? ' class="row-dirty"' : '';
      var dupBadge = r._isDup ? '<span class="badge-dup">' + (state.lang === "ar" ? "مكرر" : "DUP") + '</span>' : '';
      var regText = String(r.region || "").trim();

      return '<tr' + rowClass + '>' +
        '<td>' + escapeHtml(r.id) + dupBadge + '</td>' +
        '<td>' + escapeHtml(r.date) + '</td>' +
        '<td>' + escapeHtml(trLabel(r.product)) + '</td>' +
        '<td>' + escapeHtml(trLabel(r.category)) + '</td>' +
        '<td' + (!regText ? ' class="bad-cell"' : '') + '>' + escapeHtml(regText ? trLabel(regText) : (state.lang === "ar" ? "مفقود" : "MISSING")) + '</td>' +
        '<td class="num' + (badUnits ? ' bad-cell' : '') + '">' + escapeHtml(String(r.units)) + '</td>' +
        '<td class="num' + (badAmt ? ' bad-cell' : '') + '">' + (badAmt ? escapeHtml(String(r.amount)) : formatMoney(amt)) + '</td>' +
      '</tr>';
    }).join("");
  }

  function parseCsvText(csv) {
    var rows = [];
    var current = [];
    var val = "";
    var inQuotes = false;

    for (var i = 0; i < csv.length; i++) {
      var ch = csv[i];
      var next = csv[i + 1];

      if (inQuotes) {
        if (ch === '"' && next === '"') { val += '"'; i++; }
        else if (ch === '"') { inQuotes = false; }
        else { val += ch; }
      } else {
        if (ch === '"') { inQuotes = true; }
        else if (ch === ",") { current.push(val); val = ""; }
        else if (ch === "\r" && next === "\n") { current.push(val); rows.push(current); current = []; val = ""; i++; }
        else if (ch === "\n" || ch === "\r") { current.push(val); rows.push(current); current = []; val = ""; }
        else { val += ch; }
      }
    }
    if (val.length || current.length) { current.push(val); rows.push(current); }
    if (rows.length < 2) return [];

    var headers = rows[0].map(function (h) { return h.trim().toLowerCase(); });
    function findCol(patterns, fallbackIdx) {
      for (var p = 0; p < patterns.length; p++) {
        for (var c = 0; c < headers.length; c++) {
          if (headers[c].indexOf(patterns[p]) !== -1) return c;
        }
      }
      return fallbackIdx < headers.length ? fallbackIdx : -1;
    }

    var idxId = findCol(["id", "order", "ref"], 0);
    var idxDate = findCol(["date", "month", "time"], 1);
    var idxProd = findCol(["product", "item", "name", "title"], 2);
    var idxCat = findCol(["cat", "type", "segment"], 3);
    var idxReg = findCol(["reg", "country", "city", "area"], 4);
    var idxUnits = findCol(["unit", "qty", "quant"], 5);
    var idxAmt = findCol(["amount", "rev", "total", "price", "sales"], headers.length - 1);

    var mapped = [];
    for (var r = 1; r < rows.length; r++) {
      var line = rows[r];
      if (line.length === 1 && !line[0].trim()) continue;
      mapped.push({
        id: idxId >= 0 ? (line[idxId] || ("CSV-" + r)) : ("CSV-" + r),
        date: idxDate >= 0 ? (line[idxDate] || "2026-01-01") : "2026-01-01",
        product: idxProd >= 0 ? (line[idxProd] || "Item " + r) : "Item " + r,
        category: idxCat >= 0 ? (line[idxCat] || "General") : "General",
        region: idxReg >= 0 ? (line[idxReg] || "") : "",
        units: idxUnits >= 0 ? (line[idxUnits] || 1) : 1,
        amount: idxAmt >= 0 ? (line[idxAmt] || 0) : 0
      });
    }
    return mapped;
  }

  function triggerDownload(content, filename, mime) {
    var blob = new Blob([content], { type: mime });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function rowsToCsv(rows) {
    var lines = ["Order ID,Date,Product,Category,Region,Units,Revenue"];
    rows.forEach(function (r) {
      lines.push([r.id, r.date, r.product, r.category, r.region, r.units, r.amount].map(csvCell).join(","));
    });
    return lines.join("\n");
  }

  function csvCell(val) {
    var s = String(val === undefined || val === null ? "" : val);
    if (/[",\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function handleCsvFile(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (ev) {
      var parsed = parseCsvText(String(ev.target.result || ""));
      if (parsed.length) {
        document.querySelectorAll(".ds-btn").forEach(function (b) { b.classList.remove("active"); });
        state.rows = parsed;
        state.rawBackup = null;
        state.regionFilter = "ALL";
        state.categoryFilter = "ALL";
        document.getElementById("audit-drawer").hidden = false;
        document.getElementById("clean-toast").textContent = state.lang === "ar"
          ? "تم استيراد " + parsed.length + " صف من ملف " + file.name
          : "Loaded " + parsed.length + " rows from " + file.name;
        document.getElementById("audit-log-list").hidden = true;
        populateFilterDropdowns();
        renderAll();
      }
    };
    reader.readAsText(file);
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

    populateFilterDropdowns();
    renderAll();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Export engine helpers for unit testing
  window.PulseMetricsEngine = {
    parseCsvText: parseCsvText,
    analyzeQuality: analyzeQuality,
    cleanRowsEngine: cleanRowsEngine,
    MESSY_DATA: MESSY_DATA
  };

  document.addEventListener("DOMContentLoaded", function () {
    if (/[?&]safe=1(&|$)/.test(window.location.search)) {
      document.querySelectorAll('a[href="../../index.html"]').forEach(function (a) {
        a.setAttribute("href", "../../index.html?safe=1");
      });
    }

    loadDataset("clean");
    applyLanguage(state.lang);

    document.getElementById("lang-toggle").addEventListener("click", function () {
      applyLanguage(state.lang === "en" ? "ar" : "en");
    });

    document.querySelectorAll(".ds-btn").forEach(function (btn) {
      btn.addEventListener("click", function () { loadDataset(btn.getAttribute("data-ds")); });
    });

    document.querySelectorAll(".cm-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.chartMode = btn.getAttribute("data-cm");
        document.querySelectorAll(".cm-btn").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        renderMainChart(getFilteredRows());
      });
    });

    document.getElementById("auto-clean-btn").addEventListener("click", autoCleanDataset);
    document.getElementById("reset-raw-btn").addEventListener("click", resetToRaw);

    document.getElementById("toggle-audit-btn").addEventListener("click", function () {
      var list = document.getElementById("audit-log-list");
      list.hidden = !list.hidden;
      document.getElementById("toggle-audit-btn").textContent = list.hidden
        ? TEXT[state.lang].btn_view_log
        : TEXT[state.lang].btn_hide_log;
    });

    document.getElementById("filter-region").addEventListener("change", function (e) { state.regionFilter = e.target.value; renderAll(); });
    document.getElementById("filter-category").addEventListener("change", function (e) { state.categoryFilter = e.target.value; renderAll(); });
    document.getElementById("filter-search").addEventListener("input", function (e) { state.search = e.target.value; renderAll(); });

    document.querySelectorAll("th.sortable").forEach(function (th) {
      th.addEventListener("click", function () {
        var key = th.getAttribute("data-sort");
        if (state.sortKey === key) state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
        else { state.sortKey = key; state.sortDir = "desc"; }
        renderAll();
      });
    });

    document.getElementById("download-sample-btn").addEventListener("click", function () {
      triggerDownload(rowsToCsv(MESSY_DATA), "sample_messy_retail_export.csv", "text/csv;charset=utf-8;");
    });

    document.getElementById("export-csv-btn").addEventListener("click", function () {
      triggerDownload(rowsToCsv(getFilteredRows()), "pulsemetrics_cleaned_export.csv", "text/csv;charset=utf-8;");
    });

    document.getElementById("export-json-btn").addEventListener("click", function () {
      var cleanObj = getFilteredRows().map(function (r) {
        return { id: r.id, date: r.date, product: r.product, category: r.category, region: r.region, units: r.units, amount: r.amount };
      });
      triggerDownload(JSON.stringify(cleanObj, null, 2), "pulsemetrics_cleaned_export.json", "application/json;charset=utf-8;");
    });

    document.getElementById("csv-upload").addEventListener("change", function (e) {
      handleCsvFile(e.target.files && e.target.files[0]);
    });

    // Drag & Drop CSV Zone
    var dz = document.getElementById("csv-dropzone");
    ["dragenter", "dragover"].forEach(function (evName) {
      dz.addEventListener(evName, function (e) { e.preventDefault(); dz.classList.add("is-dragover"); });
    });
    ["dragleave", "drop"].forEach(function (evName) {
      dz.addEventListener(evName, function (e) { e.preventDefault(); dz.classList.remove("is-dragover"); });
    });
    dz.addEventListener("drop", function (e) {
      var file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      handleCsvFile(file);
    });
  });
})();
