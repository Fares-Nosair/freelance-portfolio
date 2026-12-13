/**
 * EstimaPro — Live Demo #3 (Upgraded)
 * Multi-Currency Project Quote Estimator & Investor-Grade Real Estate / Loan ROI Calculator
 */

(function () {
  "use strict";

  var cfg = window.PORTFOLIO_CONFIG || { whatsapp: "201554612439", platformSafeMode: false };
  var isSafeMode = Boolean(cfg.platformSafeMode) || /[?&]safe=1(&|$)/.test(window.location.search);

  var CURRENCIES = {
    USD: { rate: 1, symbolEn: "$", symbolAr: "$", labelAr: "دولار أمريكي" },
    SAR: { rate: 3.75, symbolEn: "SAR ", symbolAr: "ر.س ", labelAr: "ريال سعودي" },
    AED: { rate: 3.67, symbolEn: "AED ", symbolAr: "د.إ ", labelAr: "درهم إماراتي" },
    EGP: { rate: 49.5, symbolEn: "EGP ", symbolAr: "ج.م ", labelAr: "جنيه مصري" }
  };

  var BASE_SOLUTIONS = {
    landing: { baseUsd: 80, perUnitUsd: 25, daysBase: 1, nameEn: "Landing Page", nameAr: "صفحة هبوط احترافية" },
    multipage: { baseUsd: 140, perUnitUsd: 35, daysBase: 2, nameEn: "Multi-Page Website", nameAr: "موقع متعدد الصفحات" },
    dashboard: { baseUsd: 120, perUnitUsd: 30, daysBase: 2, nameEn: "Interactive Data Dashboard", nameAr: "لوحة بيانات تفاعلية" },
    automation: { baseUsd: 90, perUnitUsd: 28, daysBase: 1, nameEn: "Sheets / Python Automation", nameAr: "أتمتة Google Sheets / بايثون" }
  };

  var QUOTE_PRESETS = {
    starter: { type: "landing", comp: 2, bilingual: false, seo: true, charts: false, express: false },
    analytics: { type: "dashboard", comp: 5, bilingual: true, seo: false, charts: true, express: false },
    agency: { type: "multipage", comp: 7, bilingual: true, seo: true, charts: true, express: true }
  };

  var MARKET_PRESETS = {
    us: { curr: "USD", priceUsd: 260000, down: 20, rate: 6.25, years: 30, rentUsd: 2550, opex: 18, apprec: 3.5 },
    riyadh: { curr: "SAR", priceUsd: 240000, down: 20, rate: 5.5, years: 20, rentUsd: 2150, opex: 12, apprec: 5.0 },
    dubai: { curr: "AED", priceUsd: 220000, down: 25, rate: 5.25, years: 20, rentUsd: 2250, opex: 15, apprec: 5.5 },
    cairo: { curr: "EGP", priceUsd: 95000, down: 25, rate: 12.0, years: 10, rentUsd: 950, opex: 10, apprec: 8.5 }
  };

  var TEXT = {
    en: {
      page_title: "EstimaPro — Multi-Currency Project Quote & Investment ROI Calculator",
      brand_name: "EstimaPro",
      curr_usd: "USD $",
      curr_sar: "SAR",
      curr_aed: "AED",
      curr_egp: "EGP",
      demo_back: "Back to Portfolio",
      demo_badge: "Live Demo #3 • Multi-Currency Quote & ROI Calculator",
      app_sub: "Interactive Quote Estimator & Investment ROI Engine",
      mode_quote: "Project Quote",
      mode_roi: "Investment ROI",
      q_title: "Configure Your Project Scope",
      q_sub: "Pick a quick preset or customize complexity and add-ons for an instant transparent estimate.",
      presets_lbl: "Quick Presets:",
      qp_starter: "Starter Site",
      qp_analytics: "Dashboard + CSV",
      qp_agency: "Full Bilingual Suite",
      q_type_lbl: "Solution Type",
      qt_landing: "Landing Page",
      qt_multi: "Multi-Page Site",
      qt_dash: "Data Dashboard",
      qt_auto: "Sheets / Python",
      q_comp_lbl: "Pages / Modules / Workflow Complexity",
      q_scale_min: "Starter (1)",
      q_scale_max: "Enterprise (10)",
      q_addons_lbl: "Optional Add-Ons",
      ad_bilingual: "Bilingual EN / AR (RTL) Support",
      ad_seo: "Technical SEO & Analytics Setup",
      ad_charts: "Custom Interactive Charts / CSV Export",
      ad_express: "Express 48-Hour Priority Delivery",
      q_est_lbl: "Estimated Investment",
      q_share_lbl: "Cost Share Breakdown",
      btn_copy: "Copy Quote Summary",
      btn_print: "Print / PDF",
      btn_wa_quote: "Send This Exact Quote via WhatsApp",
      r_title: "Property & Financing Parameters",
      r_sub: "Simulate mortgage payments, net cap rate, cash-on-cash ROI, and 5-year wealth gain.",
      market_presets_lbl: "Market Presets:",
      rp_us: "US Rental (USD)",
      rp_riyadh: "Riyadh Apt (SAR)",
      rp_dubai: "Dubai Studio (AED)",
      rp_cairo: "Cairo Unit (EGP)",
      r_price_lbl: "Asset / Property Price",
      r_down_lbl: "Down Payment (%)",
      r_rate_lbl: "Annual Rate (%)",
      r_years_lbl: "Loan Term (Yrs)",
      r_rent_lbl: "Expected Monthly Rental Income",
      r_opex_lbl: "Operating Costs (%)",
      r_apprec_lbl: "Annual Appreciation (%)",
      r_kpi_pmt: "Monthly Mortgage",
      r_kpi_cash: "Monthly Net Cashflow",
      r_kpi_cap: "Net Cap Rate",
      r_kpi_coc: "Cash-on-Cash ROI",
      r_kpi_int: "Total Interest Paid",
      r_kpi_5y: "5-Year Total Wealth Gain",
      r_proj_title: "5-Year Equity & Appreciation Projection",
      leg_equity: "Principal + Appr.",
      leg_cash: "Cum. Cashflow",
      r_amort_title: "Year-by-Year Amortization Summary",
      col_yr: "Year",
      col_prin: "Principal Paid",
      col_intr: "Interest Paid",
      col_bal: "Remaining Balance",
      btn_copy_roi: "Copy ROI Report",
      btn_export_amort: "Export CSV",
      base_scope: "Core Build",
      comp_scope: "Complexity Modules",
      addons_scope: "Selected Add-Ons",
      prin_lbl: "Loan Principal",
      int_lbl: "Total Interest",
      down_lbl: "Down Payment",
      copied_msg: "Summary copied to clipboard!",
      rd_1: "Scope & Architecture",
      rd_2: "Working Prototype",
      rd_3: "QA & Final Handoff"
    },
    ar: {
      page_title: "إستيما برو — حاسبة تسعير المشاريع وعائد الاستثمار",
      brand_name: "إستيما برو",
      curr_usd: "دولار $",
      curr_sar: "ريال",
      curr_aed: "درهم",
      curr_egp: "جنيه",
      demo_back: "العودة للمعرض",
      demo_badge: "تجربة حية #3 • حاسبة تسعير وعائد استثمار متعددة العملات",
      app_sub: "محرك فوري لتسعير المشاريع وحساب العائد المالي",
      mode_quote: "تسعير مشروع",
      mode_roi: "عائد الاستثمار",
      q_title: "حدد نطاق مشروعك",
      q_sub: "اختر قالباً جاهزاً أو عدّل التعقيد والإضافات للحصول على تقدير فوري شفاف.",
      presets_lbl: "قوالب سريعة:",
      qp_starter: "موقع تعريفي",
      qp_analytics: "لوحة بيانات + جداول",
      qp_agency: "باقة ثنائية اللغة",
      q_type_lbl: "نوع المشروع",
      qt_landing: "صفحة هبوط",
      qt_multi: "موقع متعدد الصفحات",
      qt_dash: "لوحة بيانات",
      qt_auto: "أتمتة الجداول / بايثون",
      q_comp_lbl: "عدد الصفحات / الوحدات / تعقيد الأتمتة",
      q_scale_min: "بسيط (1)",
      q_scale_max: "متكامل (10)",
      q_addons_lbl: "إضافات اختيارية",
      ad_bilingual: "دعم ثنائي اللغة عربي / إنجليزي (يمين لليسار)",
      ad_seo: "تهيئة محركات البحث والتحليلات",
      ad_charts: "رسوم بيانية تفاعلية وتصدير الجداول",
      ad_express: "تسليم سريع خلال 48 ساعة",
      q_est_lbl: "التكلفة التقديرية",
      q_share_lbl: "توزيع حصص التكلفة",
      btn_copy: "نسخ ملخص العرض",
      btn_print: "طباعة / حفظ مستند",
      btn_wa_quote: "إرسال هذا العرض عبر واتساب",
      r_title: "بيانات الأصل والتمويل",
      r_sub: "احسب القسط الشهري، صافي معدل الرسملة، العائد على النقد، ومكاسب الثروة خلال 5 سنوات.",
      market_presets_lbl: "أمثلة أسواق:",
      rp_us: "عقار أمريكي (USD)",
      rp_riyadh: "شقة الرياض (SAR)",
      rp_dubai: "استوديو دبي (AED)",
      rp_cairo: "وحدة القاهرة (EGP)",
      r_price_lbl: "قيمة العقار / الأصل",
      r_down_lbl: "الدفعة المقدمة (%)",
      r_rate_lbl: "نسبة الفائدة السنوية (%)",
      r_years_lbl: "مدة التمويل (سنوات)",
      r_rent_lbl: "الإيجار الشهري المتوقع",
      r_opex_lbl: "المصاريف التشغيلية (%)",
      r_apprec_lbl: "نمو قيمة العقار سنوياً (%)",
      r_kpi_pmt: "القسط الشهري",
      r_kpi_cash: "صافي التدفق الشهري",
      r_kpi_cap: "صافي العائد (Cap Rate)",
      r_kpi_coc: "العائد على النقد المدفوع",
      r_kpi_int: "إجمالي الفوائد المدفوعة",
      r_kpi_5y: "مكسب الثروة خلال 5 سنوات",
      r_proj_title: "توقعات حقوق الملكية والنمو خلال 5 سنوات",
      leg_equity: "سداد الأصل + النمو",
      leg_cash: "التدفق التراكمي",
      r_amort_title: "جدول السداد السنوي",
      col_yr: "السنة",
      col_prin: "أصل الدين المسدد",
      col_intr: "الفوائد المسددة",
      col_bal: "الرصيد المتبقي",
      btn_copy_roi: "نسخ تقرير العائد",
      btn_export_amort: "تصدير CSV",
      base_scope: "التطوير الأساسي",
      comp_scope: "وحدات إضافية",
      addons_scope: "الإضافات المختارة",
      prin_lbl: "مبلغ التمويل",
      int_lbl: "إجمالي الفوائد",
      down_lbl: "الدفعة المقدمة",
      copied_msg: "تم نسخ الملخص إلى الحافظة!",
      rd_1: "النطاق والهيكل",
      rd_2: "نموذج تفاعلي",
      rd_3: "المراجعة والتسليم"
    }
  };

  var state = {
    lang: /[?&]lang=ar(&|$)/.test(window.location.search) ? "ar" : (/[?&]lang=en(&|$)/.test(window.location.search) ? "en" : (localStorage.getItem("portfolio_lang") === "ar" ? "ar" : "en")),
    mode: "quote",
    currency: "USD",
    solutionType: "landing",
    latestSummaryText: "",
    latestAmortRows: []
  };

  function computeInvestmentMetrics(params) {
    var priceUsd = Math.max(1, Number(params.priceUsd) || 0);
    var downPct = Math.max(0, Math.min(100, Number(params.downPct) || 0));
    var ratePct = Math.max(0, Number(params.ratePct) || 0);
    var years = Math.max(1, Math.round(Number(params.years) || 1));
    var rentUsd = Math.max(0, Number(params.rentUsd) || 0);
    var opexPct = Math.max(0, Math.min(100, Number(params.opexPct) || 0));
    var apprecPct = Math.max(0, Number(params.apprecPct) || 0);

    var downUsd = priceUsd * (downPct / 100);
    var loanUsd = Math.max(0, priceUsd - downUsd);
    var monthlyRate = (ratePct / 100) / 12;
    var n = years * 12;

    var monthlyPmt = 0;
    if (loanUsd > 0) {
      if (monthlyRate === 0) {
        monthlyPmt = loanUsd / n;
      } else {
        var factor = Math.pow(1 + monthlyRate, n);
        monthlyPmt = loanUsd * (monthlyRate * factor) / (factor - 1);
      }
    }

    var totalPaid = monthlyPmt * n;
    var totalInterest = Math.max(0, totalPaid - loanUsd);
    var monthlyOpex = rentUsd * (opexPct / 100);
    var monthlyNoi = rentUsd - monthlyOpex;
    var monthlyCashflow = monthlyNoi - monthlyPmt;
    var annualNoi = monthlyNoi * 12;
    var annualCashflow = monthlyCashflow * 12;

    var capRate = (annualNoi / priceUsd) * 100;
    var cocRoi = downUsd > 0 ? (annualCashflow / downUsd) * 100 : (annualCashflow / priceUsd) * 100;

    var bal = loanUsd;
    var amort = [];
    var cumPrin = 0;
    var projection5Y = [];

    for (var yr = 1; yr <= years; yr++) {
      var yrPrin = 0, yrInt = 0;
      for (var m = 1; m <= 12; m++) {
        if (bal <= 0) break;
        var intM = bal * monthlyRate;
        var prinM = Math.min(bal, monthlyPmt - intM);
        yrInt += intM;
        yrPrin += prinM;
        bal = Math.max(0, bal - prinM);
      }
      cumPrin += yrPrin;
      amort.push({ year: yr, principal: yrPrin, interest: yrInt, balance: bal });

      if (yr <= 5) {
        var appreciatedValue = priceUsd * Math.pow(1 + apprecPct / 100, yr);
        var appreciationGain = appreciatedValue - priceUsd;
        projection5Y.push({
          year: yr,
          equityGain: cumPrin + appreciationGain,
          cumCashflow: annualCashflow * yr
        });
      }
    }

    // Pad projection to 5 years if loan term < 5 years
    for (var extraYr = years + 1; extraYr <= 5; extraYr++) {
      var apprVal = priceUsd * Math.pow(1 + apprecPct / 100, extraYr);
      var postLoanCash = annualNoi * (extraYr - years) + annualCashflow * years;
      projection5Y.push({
        year: extraYr,
        equityGain: cumPrin + (apprVal - priceUsd),
        cumCashflow: postLoanCash
      });
    }

    var y5 = projection5Y[projection5Y.length - 1] || { equityGain: 0, cumCashflow: 0 };
    var wealthGain5Y = y5.equityGain + y5.cumCashflow;

    return {
      downUsd: downUsd,
      loanUsd: loanUsd,
      monthlyPmt: monthlyPmt,
      monthlyCashflow: monthlyCashflow,
      capRate: capRate,
      cocRoi: cocRoi,
      totalInterest: totalInterest,
      wealthGain5Y: wealthGain5Y,
      amort: amort,
      projection5Y: projection5Y
    };
  }

  function fmtCurrency(usdAmount) {
    var c = CURRENCIES[state.currency];
    var converted = Math.round(usdAmount * c.rate);
    var sym = state.lang === "ar" ? c.symbolAr : c.symbolEn;
    var sign = converted < 0 ? "-" : "";
    return sign + sym + Math.abs(converted).toLocaleString("en-US");
  }

  function updateAddonLabels() {
    document.querySelectorAll(".addon-price").forEach(function (el) {
      var usd = Number(el.getAttribute("data-usd") || 0);
      el.textContent = "+" + fmtCurrency(usd);
    });
  }

  function computeQuote() {
    var sol = BASE_SOLUTIONS[state.solutionType];
    var comp = Number(document.getElementById("q-complexity").value);
    document.getElementById("q-comp-val").textContent = String(comp);

    var baseUsd = sol.baseUsd;
    var compUsd = (comp - 1) * sol.perUnitUsd;

    var addonsUsd = 0;
    if (document.getElementById("addon-bilingual").checked) addonsUsd += 55;
    if (document.getElementById("addon-seo").checked) addonsUsd += 35;
    if (document.getElementById("addon-charts").checked) addonsUsd += 70;
    var isExpress = document.getElementById("addon-express").checked;
    if (isExpress) addonsUsd += 65;

    var totalLow = baseUsd + compUsd + addonsUsd;
    var totalHigh = Math.round(totalLow * 1.18);
    var days = isExpress ? 2 : Math.max(2, sol.daysBase + Math.ceil(comp / 3));

    document.getElementById("q-total-display").textContent = fmtCurrency(totalLow) + " – " + fmtCurrency(totalHigh);
    document.getElementById("q-curr-pill").textContent = state.lang === "ar"
      ? CURRENCIES[state.currency].labelAr
      : state.currency;
    document.getElementById("q-days-pill").textContent = state.lang === "ar"
      ? "مدة التنفيذ: " + days + " أيام"
      : "Delivery: " + days + " Days";

    // Delivery Roadmap Strip
    var t = TEXT[state.lang];
    var midDay = Math.max(1, Math.floor(days / 2));
    var dayWord = state.lang === "ar" ? "اليوم" : "Day";
    document.getElementById("q-roadmap-strip").innerHTML =
      '<div class="road-step"><span>' + dayWord + ' 1</span><strong>' + escapeHtml(t.rd_1) + '</strong></div>' +
      '<div class="road-step"><span>' + dayWord + ' ' + midDay + '</span><strong>' + escapeHtml(t.rd_2) + '</strong></div>' +
      '<div class="road-step"><span>' + dayWord + ' ' + days + '</span><strong>' + escapeHtml(t.rd_3) + '</strong></div>';

    // SVG Stacked Share Bar
    var sum = totalLow || 1;
    var w1 = (baseUsd / sum) * 400;
    var w2 = (compUsd / sum) * 400;
    var w3 = Math.max(0, 400 - w1 - w2);
    document.getElementById("q-share-svg").innerHTML =
      '<rect x="0" y="0" width="' + w1 + '" height="26" fill="#4F46E5" />' +
      '<rect x="' + w1 + '" y="0" width="' + w2 + '" height="26" fill="#0D9488" />' +
      '<rect x="' + (w1 + w2) + '" y="0" width="' + w3 + '" height="26" fill="#F59E0B" />';

    document.getElementById("q-breakdown-list").innerHTML =
      rowHtml(t.base_scope + " (" + (state.lang === "ar" ? sol.nameAr : sol.nameEn) + ")", fmtCurrency(baseUsd), "#4F46E5") +
      rowHtml(t.comp_scope + " (×" + (comp - 1) + ")", fmtCurrency(compUsd), "#0D9488") +
      rowHtml(t.addons_scope, fmtCurrency(addonsUsd), "#F59E0B");

    state.latestSummaryText =
      (state.lang === "ar" ? "تقدير مشروع EstimaPro" : "EstimaPro Project Quote") + "\n" +
      "- " + (state.lang === "ar" ? sol.nameAr : sol.nameEn) + " (x" + comp + ")\n" +
      "- " + t.q_est_lbl + ": " + fmtCurrency(totalLow) + " - " + fmtCurrency(totalHigh) + "\n" +
      "- " + document.getElementById("q-days-pill").textContent;
  }

  function rowHtml(label, val, dotColor) {
    return '<div class="breakdown-row">' +
      '<span><span style="display:inline-block;width:9px;height:9px;border-radius:3px;background:' + dotColor + ';margin-inline-end:6px;"></span>' + escapeHtml(label) + '</span>' +
      '<strong>' + escapeHtml(val) + '</strong>' +
    '</div>';
  }

  function computeRoi() {
    var params = {
      priceUsd: Number(document.getElementById("r-price").value),
      downPct: Number(document.getElementById("r-down").value),
      ratePct: Number(document.getElementById("r-rate").value),
      years: Number(document.getElementById("r-years").value),
      rentUsd: Number(document.getElementById("r-rent").value),
      opexPct: Number(document.getElementById("r-opex").value),
      apprecPct: Number(document.getElementById("r-apprec").value)
    };

    var m = computeInvestmentMetrics(params);
    state.latestAmortRows = m.amort;

    document.getElementById("r-price-val").textContent = fmtCurrency(params.priceUsd);
    document.getElementById("r-down-val").textContent = params.downPct + "% (" + fmtCurrency(m.downUsd) + ")";
    document.getElementById("r-rate-val").textContent = params.ratePct.toFixed(2) + "%";
    document.getElementById("r-years-val").textContent = params.years + (state.lang === "ar" ? " سنة" : " yrs");
    document.getElementById("r-rent-val").textContent = fmtCurrency(params.rentUsd);
    document.getElementById("r-opex-val").textContent = params.opexPct + "%";
    document.getElementById("r-apprec-val").textContent = params.apprecPct.toFixed(1) + "%";

    document.getElementById("r-monthly-pmt").textContent = fmtCurrency(m.monthlyPmt);

    var cfEl = document.getElementById("r-cashflow");
    cfEl.textContent = fmtCurrency(m.monthlyCashflow);
    cfEl.className = m.monthlyCashflow >= 0 ? "val-pos" : "val-neg";

    document.getElementById("r-cap-rate").textContent = m.capRate.toFixed(1) + "%";

    var roiEl = document.getElementById("r-coc-roi");
    roiEl.textContent = m.cocRoi.toFixed(1) + "%";
    roiEl.className = m.cocRoi >= 0 ? "val-pos" : "val-neg";

    document.getElementById("r-total-int").textContent = fmtCurrency(m.totalInterest);
    document.getElementById("r-5y-gain").textContent = fmtCurrency(m.wealthGain5Y);

    // Donut SVG: Principal vs Total Interest
    var totalCost = Math.max(1, m.loanUsd + m.totalInterest);
    var r = 44, cx = 56, cy = 56, C = 2 * Math.PI * r;
    var pDash = (m.loanUsd / totalCost) * C;
    var iDash = C - pDash;

    document.getElementById("roi-donut-wrap").innerHTML =
      '<svg viewBox="0 0 112 112">' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#4F46E5" stroke-width="16" stroke-dasharray="' + pDash + ' ' + iDash + '" transform="rotate(-90 ' + cx + ' ' + cy + ')" />' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#0D9488" stroke-width="16" stroke-dasharray="' + iDash + ' ' + pDash + '" stroke-dashoffset="' + (-pDash) + '" transform="rotate(-90 ' + cx + ' ' + cy + ')" />' +
        '<text x="' + cx + '" y="61" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="800">' + Math.round((m.loanUsd / totalCost) * 100) + '%</text>' +
      '</svg>';

    var t = TEXT[state.lang];
    document.getElementById("roi-donut-legend").innerHTML =
      '<div class="roi-leg-item"><span class="leg-badge"><span class="leg-dot" style="background:#4F46E5"></span>' + escapeHtml(t.prin_lbl) + '</span><strong>' + fmtCurrency(m.loanUsd) + '</strong></div>' +
      '<div class="roi-leg-item"><span class="leg-badge"><span class="leg-dot" style="background:#0D9488"></span>' + escapeHtml(t.int_lbl) + '</span><strong>' + fmtCurrency(m.totalInterest) + '</strong></div>' +
      '<div class="roi-leg-item"><span class="leg-badge"><span class="leg-dot" style="background:#94A3B8"></span>' + escapeHtml(t.down_lbl) + '</span><strong>' + fmtCurrency(m.downUsd) + '</strong></div>';

    // 5-Year Equity & Cashflow Grouped SVG Bar Chart
    render5YChart(m.projection5Y);

    // Yearly Amortization Table
    document.getElementById("amort-body").innerHTML = m.amort.map(function (row) {
      return '<tr>' +
        '<td>' + row.year + '</td>' +
        '<td>' + fmtCurrency(row.principal) + '</td>' +
        '<td>' + fmtCurrency(row.interest) + '</td>' +
        '<td>' + fmtCurrency(row.balance) + '</td>' +
      '</tr>';
    }).join("");

    state.latestSummaryText =
      (state.lang === "ar" ? "تقرير عائد الاستثمار EstimaPro" : "EstimaPro Investment ROI Report") + "\n" +
      "- " + t.r_price_lbl + ": " + fmtCurrency(params.priceUsd) + " (" + params.downPct + "% down)\n" +
      "- " + t.r_kpi_pmt + ": " + fmtCurrency(m.monthlyPmt) + "\n" +
      "- " + t.r_kpi_cash + ": " + fmtCurrency(m.monthlyCashflow) + "\n" +
      "- " + t.r_kpi_cap + ": " + m.capRate.toFixed(1) + "% | " + t.r_kpi_coc + ": " + m.cocRoi.toFixed(1) + "%\n" +
      "- " + t.r_kpi_5y + ": " + fmtCurrency(m.wealthGain5Y);
  }

  function render5YChart(proj) {
    var wrap = document.getElementById("roi-5y-chart");
    var maxVal = Math.max.apply(null, proj.map(function (p) {
      return Math.max(Math.abs(p.equityGain), Math.abs(p.cumCashflow), 1000);
    }));

    var W = 440, H = 148, padL = 12, padR = 12, padT = 16, padB = 26;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;
    var groupW = plotW / proj.length;
    var barW = Math.min(26, groupW * 0.34);
    var yrPrefix = state.lang === "ar" ? "س" : "Y";

    var bars = proj.map(function (p, i) {
      var gx = padL + i * groupW + groupW / 2;
      var hEq = Math.max(4, (Math.max(0, p.equityGain) / maxVal) * plotH);
      var hCf = Math.max(4, (Math.abs(p.cumCashflow) / maxVal) * plotH);
      var cfColor = p.cumCashflow >= 0 ? "#0D9488" : "#DC2626";
      return (
        '<rect x="' + (gx - barW - 2) + '" y="' + (padT + plotH - hEq) + '" width="' + barW + '" height="' + hEq + '" rx="4" fill="#4F46E5" />' +
        '<rect x="' + (gx + 2) + '" y="' + (padT + plotH - hCf) + '" width="' + barW + '" height="' + hCf + '" rx="4" fill="' + cfColor + '" />' +
        '<text x="' + gx + '" y="' + (H - 7) + '" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="700">' + yrPrefix + p.year + '</text>'
      );
    }).join("");

    wrap.innerHTML =
      '<svg viewBox="0 0 ' + W + ' ' + H + '" dir="ltr">' +
        '<line x1="' + padL + '" y1="' + (padT + plotH) + '" x2="' + (W - padR) + '" y2="' + (padT + plotH) + '" stroke="#CBD5E1" />' +
        bars +
      '</svg>';
  }

  function exportAmortCsv() {
    var rate = CURRENCIES[state.currency].rate;
    var lines = ["Year,Principal Paid (" + state.currency + "),Interest Paid (" + state.currency + "),Remaining Balance (" + state.currency + ")"];
    state.latestAmortRows.forEach(function (r) {
      lines.push([r.year, Math.round(r.principal * rate), Math.round(r.interest * rate), Math.round(r.balance * rate)].join(","));
    });
    var blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "estimapro_amortization_" + state.currency + ".csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function copySummary() {
    var text = state.latestSummaryText;
    var toastId = state.mode === "quote" ? "quote-toast" : "roi-toast";
    var toast = document.getElementById(toastId);

    function showDone() {
      toast.textContent = TEXT[state.lang].copied_msg;
      toast.hidden = false;
      setTimeout(function () { toast.hidden = true; }, 2600);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showDone).catch(function () { fallbackCopy(text); showDone(); });
    } else {
      fallbackCopy(text);
      showDone();
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (err) { /* ignore */ }
    document.body.removeChild(ta);
  }

  function setCurrency(curr) {
    if (!CURRENCIES[curr]) return;
    state.currency = curr;
    document.querySelectorAll(".curr-btn").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-curr") === curr);
    });
    updateAddonLabels();
    computeQuote();
    computeRoi();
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

    updateAddonLabels();
    computeQuote();
    computeRoi();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Export math engine for unit tests
  window.EstimaProEngine = {
    computeInvestmentMetrics: computeInvestmentMetrics
  };

  document.addEventListener("DOMContentLoaded", function () {
    if (isSafeMode) {
      var waBtn = document.getElementById("send-quote-wa-btn");
      if (waBtn) waBtn.hidden = true;
      document.querySelectorAll('a[href="../../index.html"]').forEach(function (a) {
        a.setAttribute("href", "../../index.html?safe=1");
      });
    }

    applyLanguage(state.lang);

    document.getElementById("lang-toggle").addEventListener("click", function () {
      applyLanguage(state.lang === "en" ? "ar" : "en");
    });

    document.querySelectorAll(".mode-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.mode = btn.getAttribute("data-mode");
        document.querySelectorAll(".mode-btn").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        document.getElementById("panel-quote").hidden = state.mode !== "quote";
        document.getElementById("panel-roi").hidden = state.mode !== "roi";
        if (state.mode === "quote") computeQuote(); else computeRoi();
      });
    });

    document.querySelectorAll(".curr-btn").forEach(function (btn) {
      btn.addEventListener("click", function () { setCurrency(btn.getAttribute("data-curr")); });
    });

    document.querySelectorAll("#q-type-grid .type-card").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.solutionType = btn.getAttribute("data-type");
        document.querySelectorAll("#q-type-grid .type-card").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        computeQuote();
      });
    });

    // Quote Presets
    document.querySelectorAll("[data-qpreset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var p = QUOTE_PRESETS[btn.getAttribute("data-qpreset")];
        if (!p) return;
        state.solutionType = p.type;
        document.querySelectorAll("#q-type-grid .type-card").forEach(function (b) {
          b.classList.toggle("active", b.getAttribute("data-type") === p.type);
        });
        document.getElementById("q-complexity").value = String(p.comp);
        document.getElementById("addon-bilingual").checked = p.bilingual;
        document.getElementById("addon-seo").checked = p.seo;
        document.getElementById("addon-charts").checked = p.charts;
        document.getElementById("addon-express").checked = p.express;
        computeQuote();
      });
    });

    // Regional Market ROI Presets
    document.querySelectorAll("[data-rpreset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var p = MARKET_PRESETS[btn.getAttribute("data-rpreset")];
        if (!p) return;
        document.getElementById("r-price").value = String(p.priceUsd);
        document.getElementById("r-down").value = String(p.down);
        document.getElementById("r-rate").value = String(p.rate);
        document.getElementById("r-years").value = String(p.years);
        document.getElementById("r-rent").value = String(p.rentUsd);
        document.getElementById("r-opex").value = String(p.opex);
        document.getElementById("r-apprec").value = String(p.apprec);
        setCurrency(p.curr);
      });
    });

    ["q-complexity", "addon-bilingual", "addon-seo", "addon-charts", "addon-express"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", computeQuote);
      document.getElementById(id).addEventListener("change", computeQuote);
    });

    ["r-price", "r-down", "r-rate", "r-years", "r-rent", "r-opex", "r-apprec"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", computeRoi);
    });

    document.querySelectorAll(".copy-summary-btn").forEach(function (btn) {
      btn.addEventListener("click", copySummary);
    });

    document.querySelectorAll(".print-pdf-btn").forEach(function (btn) {
      btn.addEventListener("click", function () { window.print(); });
    });

    document.getElementById("export-amort-btn").addEventListener("click", exportAmortCsv);

    document.getElementById("send-quote-wa-btn").addEventListener("click", function () {
      var phone = String(cfg.whatsapp || "").replace(/\D/g, "");
      if (!phone) return;
      var url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(state.latestSummaryText);
      window.open(url, "_blank", "noopener");
    });
  });
})();
