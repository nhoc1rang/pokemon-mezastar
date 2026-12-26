/* ==========================================================================
   i18n.js — Bilingual Support (Vietnamese 'vi' ⇄ English 'en')
   Provides:
   - Persistent language state (localStorage: "mezastar_lang")
   - L(vi, en) inline helper for modular JS renderers
   - Static DOM translator for index.html elements & select options
   - Phrase-level DOM translator for complex builder/evaluator panels when EN is active
   ========================================================================== */

let currentLang = (() => {
  try {
    const saved = localStorage.getItem("mezastar_lang");
    return saved === "en" ? "en" : "vi";
  } catch (e) {
    return "vi";
  }
})();

function getLang() {
  return currentLang;
}

function isEn() {
  return currentLang === "en";
}

function L(vi, en) {
  return currentLang === "en" ? en : vi;
}

// Track original Vietnamese HTML/text/attributes so switching EN -> VI restores 100% faithfully
const _i18nOriginalCache = new WeakMap();
const _i18nAttrCache = new WeakMap();

function _setElI18n(el, enHtml, isHtml = false) {
  if (!el) return;
  if (!_i18nOriginalCache.has(el)) {
    _i18nOriginalCache.set(el, isHtml ? el.innerHTML : el.textContent);
  }
  if (isEn()) {
    if (isHtml) el.innerHTML = enHtml;
    else el.textContent = enHtml;
  } else {
    const orig = _i18nOriginalCache.get(el);
    if (isHtml) el.innerHTML = orig;
    else el.textContent = orig;
  }
}

function _setAttrI18n(el, attr, enVal) {
  if (!el) return;
  let attrMap = _i18nAttrCache.get(el);
  if (!attrMap) {
    attrMap = {};
    _i18nAttrCache.set(el, attrMap);
  }
  if (!(attr in attrMap)) {
    attrMap[attr] = el.getAttribute(attr) || "";
  }
  el.setAttribute(attr, isEn() ? enVal : attrMap[attr]);
}

function _setSelectOptionsI18n(selId, enLabels) {
  const sel = document.getElementById(selId);
  if (!sel) return;
  Array.from(sel.options).forEach((opt, idx) => {
    if (!("_origText" in opt.dataset)) {
      opt.dataset._origText = opt.textContent;
    }
    if (isEn() && enLabels[idx] !== undefined) {
      opt.textContent = enLabels[idx];
    } else if (!isEn()) {
      opt.textContent = opt.dataset._origText;
    }
  });
}

function applyStaticI18n() {
  if (typeof document === "undefined") return;
  document.documentElement.lang = currentLang;
  document.title = isEn()
    ? "Pokémon Mezastar (EN) — Type Matrix, Tag Dex & Battle Advisor"
    : "Pokémon Mezastar (EN) — Cẩm Nang Khắc Hệ & Kho Thẻ";

  // Header & Brand
  _setElI18n(document.querySelector(".brand h1"), "⚡ Pokémon Mezastar (English) — Type Guide & Tag Dex");
  _setElI18n(
    document.querySelector(".brand p"),
    'Tag encyclopedia, <strong>Battle Catch (3 Pokémon)</strong> type advisor, <strong>Single Boss Counter</strong>, quick <strong>Z-Move inputs</strong> & <strong>4vs4 / 6vs6</strong> score simulator for Mobile & Desktop.',
    true
  );
  _setAttrI18n(document.querySelector(".theme-switch"), "title", "Toggle Light / Dark theme");
  _setAttrI18n(document.getElementById("themeSwitchInput"), "aria-label", "Toggle Light / Dark theme");
  _setAttrI18n(document.querySelector('.lang-btn[data-lang="vi"]'), "title", "Switch to Vietnamese");
  _setAttrI18n(document.querySelector('.lang-btn[data-lang="en"]'), "title", "English");
  _setAttrI18n(document.getElementById("clearBossSearch"), "title", "Clear search");
  _setAttrI18n(document.getElementById("dexClearSearchBtn"), "title", "Clear search");
  _setAttrI18n(document.getElementById("dexResetFiltersBtn"), "title", "Reset all filters");

  // Navigation Tabs
  const tabEn = {
    dexTab: "📚 Tag Dex",
    counterTab: "🎯 Boss Counter",
    battleCatchTab: "🔴 Battle Catch (3 Pokémon)",
    matrixTab: "⚡ Type Matrix & Z-Move",
    compareTab: "⚖️ Compare (2–3)",
    builderTab: "🛠️ Battle Builder & Score"
  };
  document.querySelectorAll(".tab-btn").forEach(btn => {
    const t = btn.dataset.tab;
    if (tabEn[t]) _setElI18n(btn, tabEn[t]);
  });

  // Footer
  _setElI18n(document.querySelector(".footer-col-heading"), "Quick Navigation");
  document.querySelectorAll("[data-footer-tab]").forEach(btn => {
    const t = btn.dataset.footerTab;
    if (tabEn[t]) _setElI18n(btn, tabEn[t]);
  });
  _setElI18n(document.getElementById("footerBackTopBtn"), "⬆️ Back to top");
  const fBottom = document.querySelector(".footer-bottom");
  if (fBottom) {
    const divs = fBottom.querySelectorAll("div");
    _setElI18n(
      divs[0],
      'Community fan-made reference tool for <strong>Pokémon Mezastar</strong> • Works smoothly Online & Offline.',
      true
    );
    _setElI18n(
      divs[1],
      '<em>Pokémon</em> and <em>Pokémon Mezastar</em> are trademarks of Nintendo, Creatures Inc., GAME FREAK inc., The Pokémon Company, and Takara Tomy A.R.T.S / Marvelous.',
      true
    );
  }

  // TAB 1: Tag Dex (#dexTab)
  _setAttrI18n(document.getElementById("dexSearch"), "placeholder", "Search Pokémon / Tag Code / Move / Z-Move (e.g. Rayquaza, 1-4-012)...");
  _setElI18n(
    document.getElementById("dexFilterToggleBtn"),
    '🎛️ Filters <span id="dexFilterBadge" class="dex-filter-badge" style="display:none;">0</span> <span id="dexFilterChevron">▴</span>',
    true
  );
  _setElI18n(document.getElementById("dexResetFiltersBtn"), "↺ Reset");

  const dexLabels = document.querySelectorAll("#dexCollapsibleFilters label.field > span");
  const dexLblEn = [
    "Release Season",
    "Star Grade",
    "Pokémon Type",
    "Attack Move Type",
    "Special Mechanic",
    "Sort By"
  ];
  dexLabels.forEach((sp, i) => { if (dexLblEn[i]) _setElI18n(sp, dexLblEn[i]); });

  _setSelectOptionsI18n("dexCategory", [
    "All Grades",
    "Superstar (6★)",
    "Legacy (6★)",
    "Star (5★)",
    "Regular (4★)",
    "Regular (3★)",
    "Regular (2★)",
    "Regular Special (R-1 / R-2)",
    "Promo / Special (P)"
  ]);
  _setSelectOptionsI18n("dexMechanic", [
    "All Mechanics",
    "✨ Any Combat Mechanic",
    "Gigantamax (G-Max)",
    "Dynamax",
    "Z-Move",
    "Primal Reversion",
    "Mega Evolution",
    "Double Move (2 Attacks)",
    "Tag Move / Tag Attack",
    "Chain Tag / Chain Attack",
    "Miracle Go First",
    "None (Standard Tag)"
  ]);
  _setSelectOptionsI18n("dexSort", [
    "Tag Code (Default)",
    "💥 Skill Critical Rate (High → Low: 100% → 12.5% → 4.2%)",
    "💥 Skill Critical Rate (Low → High: 4.2% → 12.5% → 100%)",
    "🎯 Skill Accuracy (High → Low: ∞ Sure-Hit → 100% → 50%)",
    "🎯 Skill Accuracy (Low → High: 50% → 100% → ∞ Sure-Hit)",
    "⚡ Skill Power (High → Low)",
    "⚡ Skill Power (Low → High)",
    "✨ Special Mechanic (G-Max → Dynamax → Z-Move → Mega → Double → Tag → Chain)",
    "✨ Special Mechanic (A → Z, Mechanics First)",
    "⚡ SPEED (High → Low)",
    "PokéEne (PE High → Low)",
    "PokéEne (PE Low → High — Low-PE Builds)",
    "HP (High → Low)",
    "ATK (High → Low)",
    "SP.ATK (High → Low)",
    "DEF (High → Low)",
    "SP.DEF (High → Low)"
  ]);

  const quickBarLbl = document.querySelector("#dexQuickSkillSortBar > span");
  _setElI18n(quickBarLbl, "Quick Skill Sort:");
  _setElI18n(document.getElementById("dexViewTableBtn"), "📋 Table");
  _setElI18n(document.getElementById("dexViewGridBtn"), "🗂️ Cards");
  _setElI18n(document.getElementById("dexViewSkillsBtn"), "⚔️ Skills");

  const dexThs = document.querySelectorAll("#dexTableWrap thead th");
  if (dexThs.length >= 14) {
    _setElI18n(dexThs[0], "Code ⇅");
    _setElI18n(dexThs[1], "Season");
    _setElI18n(dexThs[2], "Pokémon (Click for details)");
    _setElI18n(dexThs[3], "Grade");
    _setElI18n(dexThs[4], "Types");
    const mvTitle = dexThs[5].querySelector("div");
    _setElI18n(mvTitle, "Move (Type)");
    _setElI18n(dexThs[6], "✨ Mechanic ⇅");
    _setElI18n(dexThs[7], "PE ⇅");
  }

  // TAB 2: Boss Counter (#counterTab)
  const cntLabels = document.querySelectorAll("#counterTab label.field > span");
  const cntLblEn = [
    "1. Enter Boss Pokémon Name or Tag Code (Autocomplete)",
    "2. Filter Your Counter Tag Pool",
    "3. Minimum Counter Star Grade"
  ];
  cntLabels.forEach((sp, i) => { if (cntLblEn[i]) _setElI18n(sp, cntLblEn[i]); });
  _setAttrI18n(document.getElementById("bossSearchInput"), "placeholder", "Type Boss name or code (e.g. Koraidon, Rayquaza, Mewtwo, 2-3-001)...");
  _setSelectOptionsI18n("poolMinStars", [
    "All Grades (2★–6★, Promo, Special)",
    "4★ and above (+ Special/Promo)",
    "5★ Star & 6★ Superstar Only (+ Special/Promo)",
    "6★ Superstar & Legacy Only"
  ]);
  const cntSubtitles = document.querySelectorAll("#counterTab .section-subtitle");
  if (cntSubtitles[0]) {
    const sp0 = cntSubtitles[0].querySelector("span");
    _setElI18n(sp0, '🏆 Recommended 3-Tag Team <span class="hint-click">(Click any card for full details)</span>', true);
  }
  _setElI18n(cntSubtitles[1], "📋 Other Strong Counter Options");

  // TAB 3: Battle Catch (#battleCatchTab)
  _setElI18n(document.querySelector("#battleCatchTab .step-badge"), "BATTLE & CATCH! MODE • 3 POKÉMON ON FIELD");
  _setElI18n(document.querySelector("#battleCatchTab h2"), "🔴 Priority Type Advisor for Battle Catch (3 Pokémon)");
  _setElI18n(
    document.querySelector("#battleCatchTab .panel p"),
    'Select the <strong>3 Pokémon appearing on the machine</strong> (or pick quickly by <strong>Type</strong>): the advisor highlights the best <strong>AoE Attack Move Types</strong> and <strong>Defensive + STAB Pokémon Types</strong> so you can pick your own tags!',
    true
  );
  _setElI18n(document.getElementById("bcClearAllBtn"), "🗑️ Clear all 3 slots");
  _setElI18n(document.querySelector("#battleCatchTab label.field > span"), "Try a 3-Pokémon sample encounter");
  const bcPanels = document.querySelectorAll("#battleCatchTab .panel");
  if (bcPanels[1]) {
    _setElI18n(bcPanels[1].querySelector(".step-badge"), "STEP 1 • 3 POKÉMON ON FIELD");
    _setElI18n(bcPanels[1].querySelector("strong[style]"), "Select 3 Pokémon Appearing on Screen (Left • Center/Boss • Right)");
    _setElI18n(bcPanels[1].querySelector(".hint-click"), "Click ⭐ Priority Catch on the Pokémon you want to fill the Catch Gauge fastest");
  }

  // TAB 4: Type Matrix & Z-Move (#matrixTab)
  const matPanels = document.querySelectorAll("#matrixTab > .panel");
  if (matPanels[0]) {
    _setElI18n(matPanels[0].querySelector("h3"), "🔍 Single / Dual-Type Weakness Calculator");
    const mLbls = matPanels[0].querySelectorAll("label.field > span");
    _setElI18n(mLbls[0], "Defender Type 1");
    _setElI18n(mLbls[1], "Defender Type 2 (Optional)");
  }
  if (matPanels[1]) {
    _setElI18n(matPanels[1].querySelector("h3"), "📊 18-Type Effectiveness Matrix (Rows: Attack → Cols: Defense)");
    _setElI18n(
      document.getElementById("matrixActiveReadout"),
      "💡 Swipe horizontally / vertically to inspect (Attack column & Defense row pinned) • Tap any cell to highlight!"
    );
  }

  // TAB 4B: Compare 2-3 Pokémon (#compareTab)
  const cmpPanel = document.querySelector("#compareTab > .panel");
  if (cmpPanel) {
    _setElI18n(cmpPanel.querySelector(".step-badge"), "SIDE-BY-SIDE COMPARISON (2–3 TAGS)");
    _setElI18n(cmpPanel.querySelector("h2"), "⚖️ Compare Pokémon Stats, Moves & Matchups (2–3 Pokémon)");
    _setElI18n(
      cmpPanel.querySelector("p"),
      'Pick <strong>2 or 3 Pokémon tags</strong> to compare <strong>PE</strong>, <strong>6 battle stats</strong>, <strong>Power / Accuracy / Critical</strong>, <strong>Z-Move / G-Max</strong> & <strong>Type Matchups</strong> side by side!',
      true
    );
    _setElI18n(document.getElementById("compareClearBtn"), "🗑️ Clear all slots");
    _setElI18n(cmpPanel.querySelector("label.field > span"), "Try a sample comparison");
  }

  // TAB 5: Battle Builder (#builderTab)
  const bPanels = document.querySelectorAll("#builderTab > .panel");
  if (bPanels[0]) {
    _setElI18n(bPanels[0].querySelector(".step-badge"), "CUSTOM STRATEGY & SCORE SIMULATOR");
    _setElI18n(bPanels[0].querySelector("h2"), "🛠️ Custom Battle Builder & Score Evaluator (4vs4 & 6vs6)");
    _setElI18n(
      bPanels[0].querySelector("p"),
      '<strong>4vs4 Mode:</strong> 4 Pokémon per side; you can <strong>leave 1 slot empty (use 3 AoE Pokémon)</strong> to keep total <strong>PE</strong> ultra-low for maximum Battle Score! • <strong>6vs6 Mode:</strong> 3 opponents per wave across 2 Arcade Machines (3 Pokémon each).',
      true
    );
    _setElI18n(document.getElementById("cbClearOppBtn"), "🗑️ Clear Opponent Team");
    _setElI18n(document.getElementById("cbClearMyBtn"), "🗑️ Clear My Team");
    const cbLbls = bPanels[0].querySelectorAll("label.field > span");
    const cbLblEn = [
      "1. Battle Mode",
      "2. Allowed Tag Pool (Your Team)",
      "3. Your Roulette / Z-Move Timing",
      "4. Opponent Roulette",
      "5. Speed Race & First-Attack Turn Order",
      "6. Quick-Load Sample Opponent Lineup (e.g. [B-10 • Stardust V4] 5★ Trainer Tarmo)"
    ];
    cbLbls.forEach((sp, i) => { if (cbLblEn[i]) _setElI18n(sp, cbLblEn[i]); });
    _setSelectOptionsI18n("cbModeSel", [
      "4vs4 Mode — Battle Score / Tag Battle (4 Pokémon • Optional empty slot)",
      "6vs6 Mode — Special Tag Battle 2vs2 (2 Machines × 3 Pokémon)"
    ]);
    _setSelectOptionsI18n("cbSeasonCapSel", [
      "All Seasons (Full Tag Pool)",
      "Stardust Version 1 & earlier",
      "Stardust Version 2 & earlier",
      "Stardust Version 3 & earlier",
      "Stardust Version 4 & earlier",
      "Galaxy Version 1 & earlier",
      "Galaxy Version 2 & earlier",
      "Galaxy Version 3 & earlier",
      "Galaxy Version 4 & earlier"
    ]);
    _setSelectOptionsI18n("cbMyRouletteSel", [
      "🎯 Red Slot / Z-Move MAX! (70 — ×1.12 Damage)",
      "⚖️ Orange Slot / Good Timing (50 — ×1.00 Damage)",
      "⚠️ Missed / Low Timing (35 — ×0.82 Damage)"
    ]);
    _setSelectOptionsI18n("cbOppRouletteSel", [
      "⚖️ Standard NPC (50 — ×1.00 Damage)",
      "🔥 Opponent Red Slot (70 — ×1.12 Damage)",
      "🛡️ Opponent Low Slot (35 — ×0.82 Damage)"
    ]);
    _setSelectOptionsI18n("cbSpeedRaceSel", [
      "📊 Card SPD Standard (Faster Opponent → Red Bar attacks first!)",
      "⚡ Win First Attack Chance! (+55 SPD to steal first turn)",
      "🟦 Always Attack First (100% First Attack Win)",
      "🟥 Opponent Always Attacks First (Tank & Slot #4 Backup Test)"
    ]);
  }
  if (bPanels[1]) {
    _setElI18n(bPanels[1].querySelector(".step-badge"), "STEP 1");
    _setElI18n(bPanels[1].querySelector(".hint-click"), "Type name/code to pick • Use ◀ / ▶ to reorder • Click 🔍 for details");
  }
  if (bPanels[2]) {
    _setElI18n(bPanels[2].querySelector(".step-badge"), "STEP 3");
    _setElI18n(document.getElementById("cbOptimizeOrderBtn"), "🧠 Auto-Optimize Turn Order (Keep Selected)");
    _setElI18n(document.getElementById("cbAutoFillSpdBtn"), "⚡ Auto-Fill High-SPD & Multi-Mechanic Team");
    _setElI18n(document.getElementById("cbAutoFillScoreBtn"), "🔥 Auto-Fill Low-PE High-Score Team");
    _setElI18n(
      bPanels[2].querySelector("p"),
      '💡 <strong>4vs4 Field Rule (3 Active + 1 Reserve) & AoE Splash:</strong> In 4vs4, only <strong>3 Pokémon appear on the field</strong> (3 lanes / 3 turns); slot #4 stays in <strong>Reserve</strong> and <strong>only enters the exact lane of a KO\'d Pokémon</strong>! Knocking out at least 1 foe in Turn 1 pulls #4 in early to take Turn 2 splash damage before your Turn 3 finisher. Leaving <strong>Reserve #4 empty</strong> saves ~100+ PE for maximum Handicap Score if your 3 active Pokémon survive!',
      true
    );
    _setElI18n(document.getElementById("cbConfirmBtn"), "✅ CONFIRM LINEUP & EVALUATE 12 BATTLE SCORE RULES");
  }

  // Language switcher active button state
  document.querySelectorAll(".lang-btn[data-lang]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });
}

// Lightweight phrase translator for dynamically generated Vietnamese panels (Builder & Score Evaluator)
const _EN_PHRASE_PAIRS = [
  ["-- Chọn mẫu đội hình đối thủ để nạp nhanh (tự chuyển đúng 4vs4 hoặc 6vs6) --", "-- Quick-load sample opponent lineup (auto-switches 4vs4 or 6vs6) --"],
  ["Chọn 4 Pokémon Đối Thủ (#1, #2, #3 Xuất Hiện Trên Sân Đấu • #4 Dự Bị Chỉ Ra Sân Khi 1 Địch Mất Khả Năng Chiến Đấu)", "Select 4 Opponent Pokémon (#1, #2, #3 Active on Field • #4 Reserve Enters When an Active Foe Faints)"],
  ["Chọn 4 Pokémon Đội Bạn (#1, #2, #3 Xuất Hiện Trên Sân Đấu • #4 Dự Bị Hoặc Để Trống Để Ép Low-PE)", "Select 4 Team Pokémon (#1, #2, #3 Active on Field • #4 Reserve or Leave Empty for Low-PE)"],
  ["BƯỚC 2 • PHÂN TÍCH HỆ, CHỈ SỐ & CHIẾN THUẬT GỢI Ý", "STEP 2 • TYPE, STAT & TURN STRATEGY ANALYSIS"],
  ["BƯỚC 4 • KẾT QUẢ MÔ PHỎNG & CHẤM ĐIỂM THEO 12 QUY TẮC", "STEP 4 • SIMULATION RESULTS & 12-RULE SCORE BREAKDOWN"],
  ["Chọn 4 Pokémon Đối Thủ Theo Thứ Tự Xuất Hiện", "Select 4 Opponent Pokémon in Appearance Order"],
  ["Chọn Đội Hình Ra Trận Của Bạn Theo Thứ Tự Xuất Hiện", "Select Your Battle Lineup in Appearance Order"],
  ["Chọn 6 Pokémon Đối Thủ (2 Máy × 3 Địch)", "Select 6 Opponent Pokémon (2 Machines × 3 Each)"],
  ["Chọn Đội Hình 6 Pokémon (Máy 1 & Máy 2)", "Select Your 6-Pokémon Team (Machine 1 & Machine 2)"],
  ["Phân Tích Hệ Đánh Lan Toàn Sân (AoE), Cơ Chế Địch & Gợi Ý Từng Ô", "Full-Field AoE Type Analysis, Enemy Mechanics & Slot Recommendations"],
  ["Top Hệ Chiêu Đánh Lan Trúng Nhiều Đối Thủ Nhất", "Top AoE Move Types Hitting Multiple Opponents"],
  ["Cảnh báo Pokémon đối thủ có Cơ chế đặc biệt:", "Warning — Opponents with Special Mechanics:"],
  ["Chiến Thuật Tối Ưu Điểm (4vs4 • 3 Trên Sân + 1 Dự Bị)", "Score Optimization Strategy (4vs4 • 3 Active + 1 Reserve)"],
  ["Top Gợi Ý Pokémon Cho Từng Ô (Nhấn ➕ để đưa ngay vào Đội Của Bạn)", "Top Recommended Pokémon Per Slot (Click ➕ to add to Your Team)"],
  ["KẾT QUẢ MÔ PHỎNG SÁT THƯƠNG 2 CHIỀU & CHẤM ĐIỂM", "2-WAY DAMAGE SIMULATION & BATTLE SCORE RESULTS"],
  ["Bảng Tổng Kết Sát Thương Gây Ra – Nhận Vào & Máu (HP) Cuối Trận Của Cả 2 Phe", "Battle Summary: Damage Dealt, Damage Taken & Remaining HP (Both Sides)"],
  ["Đánh giá Chi tiết Theo 12 Quy Tắc Chấm Điểm Battle Score", "Detailed Evaluation by 12 Battle Score Rules"],
  ["Xếp Lại Mặc Định (#1,#2,#3 Ra Sân • #4 Dự Bị)", "Reset Default Order (#1,#2,#3 Active • #4 Reserve)"],
  ["Mất khả năng chiến đấu", "KO'd (Fainted)"],
  ["mất khả năng chiến đấu", "KO'd (fainted)"],
  ["mất lượt trước khi ra đòn", "loses turn before attacking"],
  ["ĐÃ XUẤT HIỆN TRÊN SÂN:", "ENTERED THE FIELD:"],
  ["Ra sân từ đầu", "Started on field"],
  ["Trên sân từ đầu", "Started on field"],
  ["(Xuất chiến Hiệp 1 theo thứ tự đã xếp)", "(Active Turn 1 in assigned order)"],
  ["(Xuất chiến Hiệp 2 theo thứ tự đã xếp)", "(Active Turn 2 in assigned order)"],
  ["(Xuất chiến Hiệp 3 theo thứ tự đã xếp)", "(Active Turn 3 in assigned order)"],
  ["Dự bị (Ra khi 1 địch 0 HP & Ưu tiên đánh ngay)", "Reserve (Enters when a foe hits 0 HP & attacks immediately)"],
  ["Dự bị (Ra khi 1 địch 0 HP • Lấp chỗ chờ lượt)", "Reserve (Enters when a foe hits 0 HP • Waits for turn)"],
  ["Dự bị (Chỉ ra khi 1 quân mình 0 HP)", "Reserve (Enters only if an active ally faints)"],
  ["Hàng Dự Bị (Chỉ mở khi chọn đủ 4 Pokémon)", "Reserve Bench (Active only with 4 Pokémon)"],
  ["Để trống Ô Dự Bị #4 (Tối ưu PE!)", "Reserve #4 Empty (Max PE Score!)"],
  ["3 thẻ trên sân •", "3 active tags •"],
  ["4 thẻ trên sân", "4 active tags"],
  ["Sân đầu (Làn 1 • Hiệp 1)", "Field (Lane 1 • Turn 1)"],
  ["Sân đầu (Làn 2 • Hiệp 2)", "Field (Lane 2 • Turn 2)"],
  ["Sân đầu (Làn 3 • Hiệp 3)", "Field (Lane 3 • Turn 3)"],
  ["Ra sân đầu • Xuất chiến Hiệp", "Starter • Active Turn"],
  ["Ra sân đầu • AI tự chọn lượt", "Starter • AI Auto-Order"],
  ["Ra sân đầu • Đánh Hiệp 1", "Starter • Attack Turn 1"],
  ["Ra sân đầu • Đánh Hiệp 2", "Starter • Attack Turn 2"],
  ["Ra sân đầu • Đánh Hiệp 3 (Cuối)", "Starter • Attack Turn 3 (Finisher)"],
  ["Ra sân đầu • Đứng sân (Dự phòng)", "Starter • On Field (Backup)"],
  ["ĐỊCH XUẤT CHIẾN:", "ACTIVE FOES:"],
  ["Địch xuất chiến:", "Active foes:"],
  ["Trực diện & Lan (3 địch trên sân):", "Direct & Splash (3 active foes):"],
  ["Đòn địch tấn công hiệp này:", "Incoming enemy attacks this turn:"],
  ["bị bạn đánh trước hạ gục (0 HP) → Hủy lượt tấn công của địch!", "KO'd by your first strike (0 HP) → Enemy attack canceled!"],
  ["Dính thêm", "Took"],
  ["đòn lan của địch khi đứng ở làn phụ", "enemy splash hits in side lane"],
  ["(Máu cuối trận:", "(End HP:"],
  ["Lực công đòn địch lên", "Enemy attack power vs"],
  ["Giành lượt", "First Attack"],
  ["Tổng gây:", "Total Dealt:"],
  ["Tổng nhận:", "Total Taken:"],
  ["Tổng đánh bạn:", "Total Dealt to You:"],
  ["Nhận tổng:", "Total Taken:"],
  ["Nhận từ địch:", "Taken from Foes:"],
  ["Địch đánh bạn:", "Foe hits you:"],
  ["thực chiến trên máy thùng:", "arcade Battle Score estimate:"],
  ["thực chiến", "actual"],
  ["Dự báo khung", "Estimated"],
  ["Điểm Chiến Thuật:", "Tactical Score:"],
  ["(Khá Tốt)", "(Good)"],
  ["(Xuất Sắc)", "(Excellent)"],
  ["(Trung Bình)", "(Average)"],
  ["(Cần Cải Thiện)", "(Needs Work)"],
  ["Đội Hình Của Bạn", "Your Team"],
  ["Đội Hình Đối Thủ", "Opponent Team"],
  ["Tổng PE Đội Đối Thủ:", "Opponent Total PE:"],
  ["TỔNG PE ĐỘI BẠN CHỌN:", "YOUR TEAM TOTAL PE:"],
  ["Tổng PE Đội Mình:", "Your Total PE:"],
  ["Tổng PE Đội Bạn:", "Your Total PE:"],
  ["So với đối thủ:", "vs Opponent:"],
  ["Thấp hơn địch", "Lower than foe by"],
  ["Cao hơn địch", "Higher than foe by"],
  ["Vùng Cân Bằng Sức Mạnh & Điểm Số", "Balanced Power & Score Zone"],
  ["Vùng Low-PE Tối Ưu Điểm", "Optimal Low-PE Score Zone"],
  ["Cộng chi tiết từng vị trí:", "Slot PE Breakdown:"],
  ["cần vượt SPD", "need higher SPD"],
  ["hạ trước khi địch kịp bật!", "to KO before mechanic activates!"],
  ["(Bắt buộc mở khóa #4", "(Must KO 1 foe to pull #4"],
  ["(Đánh lan cấu máu #4 + dọn sân):", "(AoE chip #4 + clear field):"],
  ["(Lượt cuối — Gimmick Overkill #4", "(Final Turn — Gimmick Overkill #4"],
  ["Đánh lan khắc", "AoE hits"],
  ["đối thủ:", "opponents:"],
  ["Vị trí #", "Slot #"],
  ["Mở màn #1–#3", "Openers #1–#3"],
  ["Giữa sân & #4", "Mid-game & #4"],
  ["Gõ tên hoặc mã thẻ để tìm nhanh...", "Type name or tag code to search..."],
  ["Bỏ trống (Chỉ đánh 3 thẻ)", "Leave Empty (Use 3 Tags Only)"],
  ["LÀN 1 • TURN 1", "LANE 1 • TURN 1"],
  ["LÀN 2 • TURN 2", "LANE 2 • TURN 2"],
  ["LÀN 3 • TURN 3", "LANE 3 • TURN 3"],
  ["Chiêu (Đặc biệt):", "Move (Special):"],
  ["Chiêu (Vật lý):", "Move (Physical):"],
  ["Chiêu (Xuyên giáp):", "Move (Pierce):"],
  ["Đòn đánh lan tiêu chuẩn", "Standard AoE attack"],
  ["Bồi (Tag):", "Follow-up (Tag):"],
  ["Bồi (Double):", "Follow-up (Double):"],
  ["Tất cả thẻ trong đội hợp lệ", "All tags in team are eligible"],
  ["Chưa xác nhận đội hình", "Lineup not confirmed"],
  ["Tổng điểm dự kiến", "Estimated Total Score"],
  ["Điểm cơ bản & Thưởng", "Base & Bonus Score"],
  ["Chênh lệch PE", "PE Advantage"],
  ["Đánh giá tổng quan", "Overall Evaluation"],
  ["BƯỚC 2", "STEP 2"],
  ["BƯỚC 3", "STEP 3"],
  ["BƯỚC 4", "STEP 4"],
  ["Quy tắc ", "Rule "],
  ["Đã chọn ", "Selected "],
  ["Trung bình", "Avg"],
  ["PE/thẻ", "PE/tag"],
  ["Còn ", "Left "],
  ["Hạ địch:", "Foes KO'd:"],
  ["Hạ ở ", "KO'd "],
  ["Bị hạ ở ", "KO'd "],
  ["Thu hồi", "Recalled"],
  ["Trực diện", "Direct"],
  ["Lan ", "Splash "],
  ["Gây:", "Dealt:"],
  ["Nhận:", "Taken:"],
  ["MÁY 1 • ", "MACHINE 1 • "],
  ["MÁY 2 • ", "MACHINE 2 • "],
  ["ĐỊCH #", "FOE #"],
  ["QUÂN #", "ALLY #"],
  ["Xóa ô này", "Clear slot"],
  ["Xem hồ sơ", "View details"],
  ["Hiệp 1", "Turn 1"],
  ["Hiệp 2", "Turn 2"],
  ["Hiệp 3", "Turn 3"],
  ["Hiệp ", "Turn "],
  ["Làn ", "Lane "],
  ["Vào Làn", "Entered Lane"],
  ["thế chỗ", "replacing"],
  ["HP/đòn", "HP/hit"],
  ["Tổng 3 thẻ:", "3-Tag Total:"],
  ["Tổng 4 thẻ:", "4-Tag Total:"],
  ["Hạng ", "Rank "],
  ["điểm", "pts"],
  ["Tự động", "Auto"],
  ["Không có", "None"],
  ["Chưa chọn", "Not selected"],
  ["Khắc chế", "Super Effective"],
  ["Bị kháng", "Resisted"],
  ["Vô hiệu", "Immune"],
  ["Miễn nhiễm", "Immune"],
  ["Điểm yếu", "Weakness"],
  ["Sát thương", "Damage"],
  ["Tốc độ", "Speed"],
  ["Chiến thuật", "Strategy"],
  ["Lượt ", "Turn "],
  ["Đội hình", "Lineup"],
  ["Đối thủ", "Opponent"],
  ["Dự bị", "Reserve"],
  ["Trên sân", "On Field"],
  ["Đánh lan", "AoE Splash"],
  ["Xếp hạng", "Rank"],
  ["(3 ĐẤU 4)", "(3 VS 4)"],
  ["(4 ĐẤU 4)", "(4 VS 4)"],
  ["(6 ĐẤU 6)", "(6 VS 6)"],
  [" Ô #", " Slot #"],
  ["ô •", "slots •"],
  [" thẻ)", " tags)"],
  [" thẻ", " tags"]
].sort((a, b) => b[0].length - a[0].length);

function translateDynamicContainerToEn(rootEl) {
  if (!rootEl || !isEn()) return;
  const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null);
  let node;
  while ((node = walker.nextNode())) {
    let txt = node.nodeValue;
    if (!txt || !txt.trim()) continue;
    let changed = false;
    for (const [vi, en] of _EN_PHRASE_PAIRS) {
      if (txt.includes(vi)) {
        txt = txt.split(vi).join(en);
        changed = true;
      }
    }
    if (changed) node.nodeValue = txt;
  }
  rootEl.querySelectorAll("option").forEach(opt => {
    let txt = opt.textContent;
    if (!txt) return;
    let changed = false;
    for (const [vi, en] of _EN_PHRASE_PAIRS) {
      if (txt.includes(vi)) {
        txt = txt.split(vi).join(en);
        changed = true;
      }
    }
    if (changed) opt.textContent = txt;
  });
}

function setLanguage(lang) {
  currentLang = lang === "en" ? "en" : "vi";
  try {
    localStorage.setItem("mezastar_lang", currentLang);
  } catch (e) {}

  applyStaticI18n();
  if (typeof refreshHeaderStats === "function") refreshHeaderStats();

  // Re-render all tabs & active modal cleanly in the selected language
  if (typeof populateDexFilterOptions === "function") populateDexFilterOptions();
  if (typeof renderDex === "function") renderDex();
  if (typeof populateBossPoolSeasonOptions === "function") populateBossPoolSeasonOptions();
  if (typeof renderBossAdvisor === "function") renderBossAdvisor();
  if (typeof renderBattleCatchAll === "function") renderBattleCatchAll();
  if (typeof renderCompareAll === "function") renderCompareAll();
  if (typeof initTypeMatrixTab === "function") {
    const c1 = document.getElementById("calcType1")?.value;
    const c2 = document.getElementById("calcType2")?.value;
    initTypeMatrixTab();
    if (c1 && document.getElementById("calcType1")) {
      document.getElementById("calcType1").value = c1;
      if (c2 !== undefined && document.getElementById("calcType2")) document.getElementById("calcType2").value = c2;
      if (typeof renderDualCalc === "function") renderDualCalc();
    }
  }
  if (typeof renderCustomBuilderAll === "function" && typeof cbOppSlotsArea !== "undefined" && cbOppSlotsArea) {
    renderCustomBuilderAll();
    translateDynamicContainerToEn(document.getElementById("builderTab"));
  }

  const modal = document.getElementById("detailModal");
  if (modal && modal.classList.contains("open") && window._lastModalCode && typeof openPokemonDetail === "function") {
    openPokemonDetail(window._lastModalCode);
  }
}
