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
  // === Comprehensive Battle Builder, 4v4 Arena Timeline & 12-Rule Score Evaluator ===
  ["Đầu trận mỗi bên chỉ có 3 Pokémon xuất hiện trên sân (#1, #2, #3). Chỉ khi 1 Pokémon trên sân hết HP bị thu hồi, Pokémon thứ 4 từ Dự Bị mới xuất hiện thế chỗ vào đúng làn đó.", "At the start, only 3 Pokémon per side appear on the field (#1, #2, #3). Only when an active Pokémon faints (0 HP) does #4 enter from Reserve into that exact lane."],
  ["Cần hạ gục ít nhất 1 trong 3 đối thủ đầu sân để ép #4", "Need to KO at least 1 of the 3 starters to force #4"],
  ["phải xuất hiện ngay đầu Hiệp 2 và ăn sát thương lan.", "onto the field at Turn 2 so it takes AoE splash damage."],
  ["Khi #4 vừa nhảy vào thế chỗ, đòn đánh ở Hiệp 2 sẽ cấu máu lan lên #4; nếu đã có ≥2 địch gục, số mục tiêu ít đi giúp đòn lan dồn mạnh hơn.", "Once #4 subs in, your Turn 2 attack chips #4 with splash; if ≥2 foes are down, fewer targets concentrate splash damage."],
  ["Tung Z-Move / G-Max / Dynamax / Mega dứt điểm trực diện #4 và nổ lan quét nốt mục tiêu còn lại.", "Unleash Z-Move / G-Max / Dynamax / Mega directly on #4 and splash-clear any remaining foes."],
  ["Tái Hiện & Điều Phối Hiệp Xuất Chiến Linh Hoạt 4vs4 (3 Trên Sân + 1 Dự Bị)", "Interactive 4vs4 Turn Simulator & Flexible Pairing (3 Active + 1 Reserve)"],
  ["Bạn có thể đổi vai trò", "You can change slot roles"],
  ["ngay trên từng thẻ ở trên, hoặc chỉ định trực tiếp cặp ra đòn ở từng hiệp bên dưới!", "on each card above, or pick exact turn matchups below!"],
  ["Đặt lại thứ tự mặc định", "Reset default order"],
  ["Trước Khi Giao Đấu", "Pre-Turn Setup"],
  ["Chọn linh hoạt cặp ra đòn & lượt tấn công", "Flexible matchup & first-attack selector"],
  ["Phe Bạn đẩy lên:", "Your Active Attacker:"],
  ["Auto theo vai trò ô", "Auto by slot role"],
  ["AI / Theo vai trò", "AI / By role"],
  ["Ai tấn công trước ở hiệp này:", "Who attacks first this turn:"],
  ["Theo tốc độ SPD (🟦 Bạn đánh trước)", "By SPD (🟦 You attack first)"],
  ["Theo tốc độ SPD (🟥 Địch đánh trước)", "By SPD (🟥 Enemy attacks first)"],
  ["Bạn cướp lượt đánh trước (First Attack!)", "Force First Attack (Blue Bar!)"],
  ["Để Địch tấn công trước", "Let Enemy Attack First"],
  ["Sân Đối Thủ (Tối đa 3 trên sân):", "Opponent Field (Max 3 active):"],
  ["Sân Của Bạn (Tối đa 3 trên sân):", "Your Field (Max 3 active):"],
  ["(Chờ 1 địch 0 HP)", "(Waiting for 1 foe KO)"],
  ["Không mang Reserve (Tối ưu Low-PE)", "No Reserve (Max Low-PE Score)"],
  ["(Trống — Đã thu hồi)", "(Empty — Recalled)"],
  ["Reserve địch:", "Enemy Reserve:"],
  ["Đã tung vào sân", "Deployed to field"],
  ["[Reserve mới vào]", "[Fresh Reserve]"],
  ["[Đánh lại → Tired!]", "[Re-used → Tired!]"],
  ["Cuối Hiệp 1: Địch", "End of Turn 1: Foe"],
  ["Cuối Hiệp 2: Địch", "End of Turn 2: Foe"],
  ["Cuối Hiệp 3: Địch", "End of Turn 3: Foe"],
  ["hết HP bị thu hồi →", "fainted (0 HP) →"],
  ["bị thu hồi → Sân địch còn", "recalled → Foes left on field:"],
  ["mục tiêu.", "target(s)."],
  ["xuất hiện ở Làn", "entered Lane"],
  ["Bạn đánh:", "Your Attack:"],
  ["Địch đánh:", "Enemy Attack:"],
  ["Thắng Sớm Sau Hiệp", "Early Win After Turn"],
  ["THẮNG SỚM Ở HIỆP 2: Đã quét sạch toàn bộ 4/4 Pokémon đối thủ — Trận đấu kết thúc ngay mà không cần đánh tiếp hiệp sau!", "EARLY WIN IN TURN 2: Swept all 4/4 opponents — match ends immediately!"],
  ["ĐỊCH ĐÁNH TRƯỚC", "ENEMY ATTACKS FIRST"],
  ["Bấm First Attack Chance!", "Mash for First Attack Chance!"],
  ["Vừa từ dự bị vào sân & được ưu tiên đẩy lên xuất chiến ngay!", "Just entered from Reserve & prioritized to attack immediately!"],
  ["HẠ GỤC!", "KO!"],
  ["Quét sạch toàn bộ đội địch — Thắng dứt điểm ngay ở Hiệp", "Swept entire enemy team — Clean victory in Turn"],
  ["Trận đấu đã thắng dứt điểm ngay ở Hiệp", "Match won decisively in Turn"],
  ["(hạ sạch 4/4 đối thủ)!", "(all 4/4 foes KO'd)!"],
  ["(hạ sạch 6/6 đối thủ)!", "(all 6/6 foes KO'd)!"],
  ["đòn đánh lan từ đối thủ khi đứng trên sân!", "enemy splash hits while on the field!"],
  ["Đã nhận", "Took"],
  ["Slot #4 • Dự Bị Trống (Tối ưu 3 Thẻ)", "Slot #4 • Empty Reserve (Optimal 3-Tag)"],
  ["Đang để trống 1 ô (Chiến thuật 3 Pokémon Đánh Lan Toàn Sân)", "1 slot left empty (3-Pokémon Full-Field AoE Strategy)"],
  ["Giúp giảm tổng PE xuống thấp nhất để tối ưu hệ số điểm Battle Score!", "Keeps total PE minimal to maximize your Battle Score Handicap bonus!"],
  ["Ô Dự Bị #4: Khuyên Để Trống (Tối ưu 3 Thẻ) — Hoặc chọn bảo hiểm khi có thẻ gục:", "Reserve #4: Keep Empty (Optimal 3-Tag) — Or pick a backup if an ally faints:"],
  ["(Gimmick kết liễu)", "(Gimmick Finisher)"],
  ["Reserve tiếp viện • Opponent #4", "Reserve Backup • Opponent #4"],
  ["Reserve tiếp viện • Player #4", "Reserve Backup • Player #4"],
  ["lên đội bạn", "to your team"],
  ["mất ", "lost "],
  ["% máu)", "% HP)"],
  ["Chậm ", "Slower by "],
  ["(Kháng chiêu địch", "(Resisted enemy move"],
  ["trực diện (+lan", "direct (+splash"],
  ["lên đồng đội trên sân)", "to active allies)"],
  ["từ #", "from #"],
  ["Phân Tích Chi Tiết Đội Hình Của Bạn Theo 12 Quy Tắc Tính Thêm Điểm", "Detailed Team Evaluation by 12 Battle Score Rules"],
  ["#1. Đua Tốc Độ (SPD) Giành Thanh Xanh Trên Toàn Cụm Sân & Chống Mệt (Tired)", "#1. Speed Race (Blue Bar) & Avoiding Tired Status"],
  ["#2. Độ Phủ Khắc Hệ Đánh Lan Toàn Sân (AoE Multi-Target x2 / x4)", "#2. Full-Field AoE Type Coverage (Multi-Target 2× / 4×)"],
  ["#3. Hệ Số Thưởng Handicap Tổng PokéEne (Để Trống 1 Ô Ép Tổng PE Tối Đa)", "#3. Total PokéEne Handicap Bonus (Empty Reserve Low-PE Meta)"],
  ["#4. Tổng Sát Thương Thực Chiến (HP), Mở Khóa #4 Đúng Nhịp & Lượng Overkill", "#4. Total Damage Dealt, #4 Reserve Timing & Overkill Bonus"],
  ["#5. Sát Thương Nhận Từ Đối Thủ & Bảo Toàn Máu Cuối Trận (% HP / Zero Faints)", "#5. Damage Taken & End-of-Match HP Preservation (Zero Faints)"],
  ["#6. Cướp Lượt Khẩn Cấp (First Attack Chance! & Miracle Go First)", "#6. Emergency Turn Steal (First Attack Chance! & Miracle Go First)"],
  ["#7. Kích Hoạt Gimmick Chính & Kiểm Tra Trùng Hạn Ngạch 1 Lần/Máy", "#7. Primary Gimmick Activation & 1-Per-Machine Quota Check"],
  ["#8. Đòn Đánh Liên Hoàn Đa Mục Tiêu (Double Move, Tag Move & Chain Attack)", "#8. Multi-Hit Combos (Double Move, Tag Move & Chain Attack)"],
  ["#9. Tối Ưu 3 Làn Sân Đấu (Để Trống Ô Dự Bị #4)", "#9. 3-Lane Field Optimization (Empty Reserve Slot #4)"],
  ["#10. Chuẩn Xác Vòng Quay Attack Roulette & Kỹ Thuật Nhấp Nút Z-Move", "#10. Attack Roulette Timing & Z-Move Button Accuracy"],
  ["#11. Kiểm Soát Nhịp Lượt Đấu (Turn Pacing) & Tính Hợp Lệ Mùa Thẻ", "#11. Turn Pacing & Season Eligibility"],
  ["#12. Vé Hỗ Trợ Support Pokémon Ticket & Chốt Điểm Chiến Đấu", "#12. Support Pokémon Ticket & Final Score Lock-In"],
  ["✅ Tối ưu (", "✅ Optimal ("],
  ["⚠️ Khá (", "⚠️ Good ("],
  ["❌ Cần sửa (", "❌ Needs Fix ("],
  ["Đội của bạn giành lượt đánh trước (Thanh Xanh) ở", "Your team wins First Attack (Blue Bar) in"],
  ["3 Pokémon trên 3 làn sân đấu", "3 Pokémon across 3 lanes"],
  ["(mỗi thẻ ra đòn đúng 1 hiệp), đội bạn có", "(1 attack per tag), your team has"],
  ["0% nguy cơ bị Tired", "0% risk of Tired status"],
  ["💡 Gợi ý:", "💡 Tip:"],
  ["chậm hơn địch", "slower than foe"],
  ["Đòn đánh lan toàn sân đã khắc hệ Hiệu Quả", "Full-field AoE hit Super Effective against"],
  ["Pokémon đối thủ, tạo ra tổng cộng", "opponent(s), dealing"],
  ["lượt sát thương khắc hệ cộng dồn", "total super-effective hits"],
  ["Còn sót mục tiêu chưa dính đòn khắc hệ", "Missed super-effective coverage on"],
  ["hãy chọn thẻ có hệ chiêu rộng hơn hoặc Double Move / Tag Move 2 hệ!", "consider broader move types or a dual-type Double/Tag Move!"],
  ["Đang để trống 1 ô (Meta 3 Pokémon Tối Ưu Điểm):", "1 empty slot (Optimal 3-Pokémon Score Meta):"],
  ["Tổng PE cả đội chỉ", "Total team PE is only"],
  ["(tiết kiệm hẳn 1 thẻ ~95–150 PE so với lấp đủ 4 ô!).", "(saving ~95–150 PE compared to a full 4-tag lineup!)."],
  ["Hãy cân bằng giữa PE thấp và đủ lực sát thương HP để đảm bảo hạ sạch 100% đối thủ!", "Balance low PE with enough damage to guarantee 100% KO!"],
  ["Tổng sát thương đội bạn gây ra:", "Total damage dealt by your team:"],
  ["Hạ gục:", "KO'd:"],
  ["Tổng Overkill:", "Total Overkill:"],
  ["Địch #4 đã xuất hiện ở Làn 1 ngay sau Hiệp 1 (thế chỗ #1 hết HP)!", "Foe #4 entered Lane 1 right after Turn 1 (replacing fainted #1)!"],
  ["Sát thương thực chiến mở khóa #4 đúng nhịp, dọn sạch 100% cây máu cả 4 địch trong 3 hiệp và nổ Overkill rất tốt!", "Great damage pacing: unlocked #4 on time, cleared 100% of all 4 foes in 3 turns with strong Overkill!"],
  ["Tổng sát thương đội bạn bị địch đánh trúng:", "Total damage taken from enemy attacks:"],
  ["Lượng máu toàn đội còn lại:", "Remaining team HP:"],
  ["Số thẻ bị gục:", "Allies fainted:"],
  ["Không có thẻ nào bị gục (0 Faint). Nếu muốn giữ 100% HP, hãy ưu tiên thẻ vượt SPD để hạ địch trước khi chúng phản đòn.", "Zero faints! To keep 100% HP, prioritize higher SPD tags to KO foes before they strike."],
  ["Có 1 hiệp chậm hơn đối thủ bắt cặp — khiến địch kịp đánh phủ đầu gây mất máu trước khi bạn ra chiêu.", "1 turn was slower than the matched foe, allowing a preemptive enemy hit."],
  ["Khi vạch chia Đỏ rung lên đầu hiệp, nhấp nhanh cả 2 nút trái-phải để lật sang Thanh Xanh chặn đứng đòn phủ đầu của địch!", "When the Red bar shakes at turn start, mash both Left & Right buttons to flip it Blue and block the enemy's first strike!"],
  ["Kích hoạt hợp lệ (đã nhân sát thương vào mô phỏng):", "Valid Gimmick activations (damage applied to simulation):"],
  ["Phân bổ cơ chế đặc biệt chuẩn xác, không bị trùng khóa hạn ngạch trên bàn máy!", "Clean Gimmick distribution with no duplicate 1-per-machine quota conflicts!"],
  ["Đội hình hiện dùng đòn đơn từng lượt.", "Current lineup uses single-hit moves each turn."],
  ["1 thẻ Double Move hoặc Tag Move giúp bạn tung 2 đòn đánh lan liên tiếp chỉ trong 1 hiệp!", "Adding 1 Double Move or Tag Move lets you fire 2 consecutive AoE attacks in a single turn!"],
  ["Bố trí chuẩn", "Optimal setup:"],
  ["3 thẻ trên 3 làn sân đấu (để trống Ô Dự Bị #4)", "3 tags across 3 lanes (empty Reserve #4)"],
  ["để quét sạch", "to sweep"],
  ["chỉ trong 3 hiệp!", "in just 3 turns!"],
  ["Lượt 1 đẩy Làn 1 hạ ≥1 địch gọi #4 ra sân → Lượt 2 đẩy Làn 2 đánh lan cấu máu #4 → Lượt 3 đẩy Làn 3 bật Gimmick kết liễu!", "Turn 1 Lane 1 KOs ≥1 foe to summon #4 → Turn 2 Lane 2 chips #4 with splash → Turn 3 Lane 3 finishes with Gimmick!"],
  ["Đang mô phỏng với", "Simulating with"],
  ["Roulette Quân Bạn =", "Your Roulette ="],
  ["Roulette Đối Thủ =", "Enemy Roulette ="],
  ["Bạn có thể thử đổi ô '3. Roulette Quân Bạn' lên/xuống (70 / 50 / 35) ở khung trên để kiểm tra xem nếu lỡ quay trượt thì đội bạn có còn đủ sát thương hạ sạch địch hay không.", "Try toggling '3. Your Roulette' (70 / 50 / 35) above to stress-test whether your team still KOs all foes on lower rolls."],
  ["Không dọn quá sớm nếu chưa kịp kích hoạt Gimmick chốt hạ ở lượt cuối gặp Át chủ bài.", "Avoid sweeping too early before triggering your final-turn Gimmick finisher on the Boss."],
  ["Điểm Battle Score kết thúc ngay khi hạ xong đối thủ cuối cùng (mỗi 10.000 điểm quy đổi thêm Star Points).", "Battle Score locks in as soon as the final foe faints (every 10,000 pts converts into extra Star Points)."],
  ["Quét thêm Support Pokémon Ticket hợp lệ đầu trận để cộng chỉ số công (⤴) hoặc gọi thêm 1 đòn đánh phụ miễn phí!", "Scan a valid Support Pokémon Ticket at battle start for an attack buff (⤴) or a free bonus strike!"],
  ["Chọn Đội Hình Của Bạn (3 Ô Đầu Xuất Hiện Trên Sân Đấu 3 Lượt • Ô Thứ 4 Là Dự Bị Chỉ Ra Khi Có Thẻ 0 HP)", "Select Your Team (3 Starters for 3 Turns • Slot #4 Reserve Enters Only on 0 HP)"],
  ["Chọn 4 Pokémon Đối Thủ (3 Ô Đầu + 1 Dự Bị)", "Select 4 Opponent Pokémon (3 Starters + 1 Reserve)"],
  ["Tự điền 3 Chính + 1 Reserve #4 (An Toàn)", "Auto-Fill 3 Starters + 1 Reserve #4 (Safe)"],
  ["Tự điền 3 Pokémon Tối Ưu Điểm (Để trống Dự Bị #4)", "Auto-Fill 3-Pokémon Max Score (Empty Reserve #4)"],
  ["XÁC NHẬN ĐỘI HÌNH (", "CONFIRM LINEUP ("],
  ["& PHÂN TÍCH ĐIỂM 12 QUY TẮC", "& EVALUATE 12 BATTLE SCORE RULES"],
  ["TỔNG ", "TOTAL "],
  ["Chỉ khi 1 Pokémon hết HP (0 HP, bị thu hồi) thì Pokémon thứ 4 mới xuất hiện thế chỗ vào đúng làn đó!", "Only when 1 Pokémon faints (0 HP, recalled) does #4 enter that exact lane!"],
  ["sẽ cấu máu lan lên #4; nếu đã có ≥2 địch gục, số mục tiêu trên sân thu hẹp còn 2 hoặc 1.", "chips #4 with splash; if ≥2 foes are down, targets shrink to 2 or 1."],
  ["và nổ lan quét nốt mục tiêu còn sót!", "and splash-clear remaining targets!"],
  ["đối thủ (1 kèo x4!):", "opponent (1× 4×!):"],
  ["đối thủ (", "opponents ("],
  ["kèo x4!):", "4×!):"],
  ["Vùng Vàng Đua Điểm Low-PE (≤ 335 PE — Hệ số nhân điểm cao nhất!)", "Gold Low-PE Zone (≤ 335 PE — Max Score Multiplier!)"],
  ["Đã thả vào sân!", "Deployed!"],
  ["DỰ BỊ #4 (CHỈ RA KHI CÓ THẺ 0 HP)", "RESERVE #4 (ENTERS ON 0 HP)"],
  ["Hàng Dự Bị (Chỉ xuất hiện khi có thẻ 0 HP)", "Reserve Bench (Enters when an ally hits 0 HP)"],
  ["Vừa thế chỗ vào sân & được ưu tiên xuất chiến ngay nhờ Dynamax!", "Just subbed in & prioritized to attack immediately via Dynamax!"],
  ["Vừa thế chỗ vào sân & được ưu tiên xuất chiến ngay!", "Just subbed in & prioritized to attack immediately!"],
  ["Nhảy vào Làn", "Subbed into Lane"],
  ["nhảy vào Làn", "entered Lane"],
  ["hết HP)", "fainted)"],
  ["hết HP →", "fainted →"],
  ["Phe Địch xuất chiến:", "Enemy Attacker:"],
  ["Tái Hiện & Điều Phối Lượt Xuất Chiến Linh Hoạt 4vs4", "Interactive 4vs4 Turn Simulator & Flexible Pairing"],
  ["Chờ khi có thẻ 0 HP", "Waiting for 0 HP"],
  ["Reserve bạn:", "Your Reserve:"],
  ["Đã nhảy vào sân!", "Entered the field!"],
  ["Cuối Lượt ", "End of Turn "],
  ["Cuối Hiệp ", "End of Turn "],
  ["(lan ", "(splash "],
  ["+ lan", "+ splash"],
  ["lên ", "to "],
  ["sau Hiệp ", "after Turn "],
  ["sau Lượt ", "after Turn "],
  ["Diễn Biến Sát Thương 2 Chiều Từng Hiệp (Đòn Bạn Đánh Địch & Đòn Địch Đánh Trả)", "Turn-by-Turn 2-Way Damage Breakdown (Your Hits & Enemy Counterattacks)"],
  ["Đầu trận mỗi bên chỉ có 3 Pokémon xuất hiện trên sân (#1, #2, #3).", "At battle start, 3 Pokémon per side appear on the field (#1, #2, #3)."],
  ["Chỉ khi 1 Pokémon trên sân hết HP bị thu hồi, Pokémon thứ 4 từ Dự Bị mới xuất hiện thế chỗ vào đúng làn đó.", "Only when an active Pokémon hits 0 HP does #4 enter from Reserve into that lane."],
  ["Tung Z-Move / G-Max / Dynamax / Mega dứt điểm trực diện", "Unleash Z-Move / G-Max / Dynamax / Mega directly on"],
  ["và nổ lan quét nốt mục tiêu còn lại.", "and splash-clear any remaining targets."],
  ["Khi #4 vừa nhảy vào thế chỗ, đòn đánh ở", "When #4 subs in, your attack in"],
  ["sẽ cấu máu lan lên #4; nếu đã có ≥2 địch gục, số mục tiêu ít đi giúp đòn lan dồn mạnh hơn.", "chips #4 with splash; if ≥2 foes are down, fewer targets concentrate splash damage."],
  ["Cần hạ gục ít nhất 1 trong 3 đối thủ đầu sân để ép", "KO at least 1 of the 3 starters to force"],
  ["phải xuất hiện ngay đầu", "onto the field at"],
  ["và ăn sát thương lan.", "and take AoE splash damage."],
  ["Tái Hiện & Điều Phối Hiệp Xuất Chiến Linh Hoạt 4vs4", "Interactive 4vs4 Turn Simulator & Flexible Pairing"],
  ["Đánh Lan 3 đối thủ trên sân đầu (#1, #2, #3) — Hạ ≥1 địch để gọi #4 ra sân!", "AoE Splash 3 starters (#1, #2, #3) — KO ≥1 foe to summon #4!"],
  ["Địch không còn dự bị, trên sân chỉ còn", "No enemy reserve left; foes remaining on field:"],
  ["xuất hiện trên sân thế chỗ Làn", "entered the field replacing Lane"],
  ["Recalled & Tiếp viện Địch:", "Recalled & Enemy Sub-in:"],
  ["Thu hồi & Tiếp viện Địch:", "Recalled & Enemy Sub-in:"],
  ["Thu hồi Địch:", "Enemy Recalled:"],
  ["Recalled Địch:", "Enemy Recalled:"],
  ["Tổng sát thương gây ra:", "Total Damage Dealt:"],
  ["Đội bạn nhận vào:", "Your Team Taken:"],
  ["Thực chiến gây", "Actual dealt"],
  ["địch trên sân):", "active foe(s)):"],
  ["Địch trên sân:", "Active foes:"],
  ["max SPD sân đầu", "max starter SPD"],
  ["Reserve tiếp viện", "Reserve Backup"],
  ["Dự Bị Trống (Tối ưu 3 Thẻ)", "Empty Reserve (Optimal 3-Tag)"],
  ["Tối ưu 3 Thẻ", "Optimal 3-Tag"],
  ["Tối ưu Low-PE", "Optimal Low-PE"],
  ["Quy tắc sân đấu", "Field Rule"],
  ["Rule sân đấu", "Field Rule"],
  ["3 Trên Sân + 1 Dự Bị", "3 Active + 1 Reserve"],
  ["3 Trên Sân", "3 Active"],
  ["1 Dự Bị", "1 Reserve"],
  ["Reserve mới vào", "Fresh Reserve"],
  ["vào thay thế", "subbed in"],
  ["thế chỗ Làn", "replacing Lane"],
  ["➕ Chọn", "➕ Pick"],
  [" gây ", " dealt "],
  [" ở ", " in "],
  ["#9. Cơ Chế 3 Thẻ Trên Sân + 1 Thẻ Dự Bị Tiếp Viện Khi Hết HP", "#9. 3-Starter + 1-Reserve Sub-In Mechanic"],
  ["#11. Kiểm Soát Nhịp Lượt Đấu (Turn Pacing) & Tính Hợp Lệ Mùa Thẻ", "#11. Turn Pacing & Season Eligibility"],
  ["Hoàn hảo! Đội hình phủ khắc hệ trọn vẹn 100% (4/4) đội hình đối thủ!", "Perfect! Your team hits 100% (4/4) of the enemy lineup Super Effective!"],
  ["Hoàn hảo! Đội hình phủ khắc hệ trọn vẹn 100% (6/6) đội hình đối thủ!", "Perfect! Your team hits 100% (6/6) of the enemy lineup Super Effective!"],
  ["Mẹo cao thủ: Nếu 3 thẻ đầu đã đủ sát thương hạ trọn 4/4 đối thủ, hãy nhấn ✕ xóa bớt 1 ô để giảm ~100+ PE và tăng mạnh hệ số nhân điểm!", "Pro tip: If your 3 starters can already sweep 4/4 foes, click ✕ on Slot #4 to cut ~100+ PE and boost your Handicap multiplier!"],
  ["Bạn có thể thử đổi ô '3. Roulette Quân Bạn' lên/xuống (70 / 50 / 35) ở khung trên để kiểm tra xem nếu lỡ quay trượt thì đội bạn có còn đủ sát thương hạ hết địch không!", "Try toggling '3. Your Roulette' (70 / 50 / 35) above to check if your team still KOs all foes on lower rolls!"],
  ["Hãy đổi sang thẻ kháng hệ chiêu của địch hoặc có SPD cao hơn để hạ địch trước khi bị đánh!", "Switch to a tag that resists the foe's move or has higher SPD to KO them first!"],
  ["Luôn kéo thẻ vừa ra đòn lùi về nghỉ và đẩy làn kế tiếp lên để giữ 100% SPD.", "Always rotate the tag that just attacked to rest and push the next lane up to keep 100% SPD."],
  ["Hiệp 1 đẩy Làn 1 hạ ≥1 địch gọi #4 ra sân → Hiệp 2 đẩy Làn 2 đánh lan cấu máu #4 → Hiệp 3 đẩy Làn 3 bật Gimmick kết liễu!", "Turn 1 Lane 1 KOs ≥1 foe to summon #4 → Turn 2 Lane 2 chips #4 with splash → Turn 3 Lane 3 finishes with Gimmick!"],
  ["Đòn đánh lan toàn sân đã khắc hệ", "Full-field AoE hit Super Effective against"],
  ["nên đổi sang thẻ SPD cao hơn hoặc bấm nhanh First Attack Chance!", "consider a higher-SPD tag or mash for First Attack Chance!"],
  ["Có thẻ của bạn bị đối thủ đánh gục hết máu", "Ally fainted from enemy damage"],
  ["3 thẻ ra sân đầu + 1 thẻ Dự bị #4", "3 starters + 1 Reserve #4"],
  ["Thẻ Dự bị #4 đã nhảy vào Làn", "Reserve #4 subbed into Lane"],
  ["100% thẻ trong đội hợp lệ với giới hạn mùa", "100% of your tags are eligible for the season cap"],
  ["Tổng cả 4 ô:", "4-Slot Total:"],
  ["(3 ô đầu:", "(3 starters:"],
  ["Máy 1:", "Machine 1:"],
  ["Máy 2:", "Machine 2:"],
  ["đối thủ", "foes"],
  ["Với ", "With "],
  ["/18đ)", "/18 pts)"],
  ["/22đ)", "/22 pts)"],
  ["/12đ)", "/12 pts)"],
  ["/10đ)", "/10 pts)"],
  ["/5đ)", "/5 pts)"],
  ["/4đ)", "/4 pts)"],
  ["/2đ)", "/2 pts)"],
  ["🔄 Reserve tiếp viện • Opponent #4", "🔄 Reserve Backup • Opponent #4"],
  ["🔄 Reserve tiếp viện • Player #4", "🔄 Reserve Backup • Player #4"],
  ["Reserve tiếp viện", "Reserve Backup"],
  ["Auto theo vai trò ô", "Auto by slot role"],
  ["Không mang Reserve (Optimal Low-PE)", "No Reserve (Optimal Low-PE)"],
  ["[Reserve mới vào]", "[Fresh Reserve]"],
  ["🔄 Reserve địch:", "🔄 Enemy Reserve:"],
  ["#11. Kiểm Soát Nhịp Turn Đấu (Turn Pacing) & Tính Hợp Lệ Mùa Thẻ", "#11. Turn Pacing & Season Eligibility"],
  ["#11. Kiểm Soát Nhịp Lượt Đấu (Turn Pacing) & Tính Hợp Lệ Mùa Thẻ", "#11. Turn Pacing & Season Eligibility"],
  ["Đánh Lan 3 đối thủ trên sân đầu (#1, #2, #3) — Hạ ≥1 địch để gọi #4 ra sân!", "AoE Splash 3 starters (#1, #2, #3) — KO ≥1 foe to summon #4!"],
  ["Đánh Lan các đối thủ đang đứng trên sân (cấu máu #4 nếu đã xuất hiện)", "AoE Splash active foes (chip #4 if on field)"],
  ["Sát thương trực diện (100%) & gián tiếp lên lân cận:", "Direct (100%) & adjacent splash damage:"],
  ["(Địch tấn công trước (SPD địch cao hơn — Vạch Đỏ!)) dùng", "(Enemy attacks first — Red Bar!) used"],
  ["🌊 Đòn địch đánh lan sang các làn bên cạnh của bạn:", "🌊 Enemy splash hits on your side lanes:"],
  ["🏆 CHIẾN THẮNG SỚM Ở HIỆP 2: Đã quét sạch toàn bộ 4/4 Pokémon đối thủ — Trận đấu kết thúc ngay mà không cần đánh tiếp hiệp sau!", "🏆 EARLY WIN IN TURN 2: Swept all 4/4 opponents — match ends immediately!"],
  ["Đồng đội dính lan", "Allies took splash"],
  ["• Tổng đội bạn mất", "• Team total lost"],
  ["🟦 GIÀNH LƯỢT", "🟦 FIRST ATTACK"],
  ["Bắt cặp vs", "Matched vs"],
  ["Xuất chiến Hiệp 1 theo thứ tự đã xếp", "Active Turn 1 in assigned order"],
  ["Xuất chiến Hiệp 2 theo thứ tự đã xếp", "Active Turn 2 in assigned order"],
  ["Xuất chiến Hiệp 3 theo thứ tự đã xếp", "Active Turn 3 in assigned order"],
  ["Máu địch:", "Enemy HP:"],
  ["mục tiêu!", "target(s)!"],
  ["trên sân đầu", "starters"],
  [" và ", " & "],
  ["Gõ tên Pokémon, mã thẻ, cơ chế...", "Search Pokémon, tag code, mechanic..."],
  ["Chưa chọn Pokémon cho ô này.", "No Pokémon selected for this slot."],
  ["Gõ tên vào ô tìm kiếm hoặc bấm", "Type in the search box or click"],
  ["trong Bước 2.", "in Step 2."],
  ["Chưa có Pokémon nào được chọn trong đội hình của bạn.", "No Pokémon selected in your team yet."],
  ["Hãy chọn tối thiểu 3 Pokémon để tính ngưỡng thưởng Handicap điểm số", "Select at least 3 Pokémon to calculate Handicap Score bonus"],
  ["(3 Ô Đầu Xuất Hiện Trên Sân Đấu 3 Lượt • Ô Thứ 4 Là Dự Bị Chỉ Ra Khi Có Thẻ 0 HP)", "(3 Starters for 3 Turns • Slot #4 Reserve Enters Only on 0 HP)"],
  ["(#1, #2, #3 Xuất Hiện Trên Sân Đấu • #4 Dự Bị Chỉ Ra Sân Khi 1 Địch Mất Khả Năng Chiến Đấu)", "(#1, #2, #3 Active on Field • #4 Reserve Enters When an Active Foe Faints)"],
  ["Chọn 4 Pokémon Đối Thủ", "Select 4 Opponent Pokémon"],
  ["Chọn Đội Hình Của Bạn", "Select Your Team"],
  ["⚡ Tự điền 3 Chính + 1 Reserve #4 (An Toàn)", "⚡ Auto-Fill 3 Starters + 1 Reserve #4 (Safe)"],
  ["Hạ ≥1 địch để gọi #4 ra sân!", "KO ≥1 foe to summon #4!"],
  ["các đối thủ đang đứng trên sân (cấu máu #4 nếu đã xuất hiện)", "active foes (chip #4 if on field)"],
  ["(Địch tấn công trước (SPD địch cao hơn — Vạch Đỏ!)) dùng", "(Enemy attacks first — Red Bar!) used"],
  ["(3 Ô Đầu Xuất Hiện Trên Sân Đấu 3 Turn • Ô Thứ 4 Là Dự Bị Chỉ Ra Khi Có Thẻ 0 HP)", "(3 Starters for 3 Turns • Slot #4 Reserve Enters Only on 0 HP)"],
  ["Dự bị #4 (Chỉ ra khi có thẻ 0 HP)", "Reserve #4 (Enters on 0 HP)"],
  ["Bước 2", "Step 2"],
  ["(Lượt cuối) • Chủ lực Gimmick dứt điểm Overkill #4 & quét sạch sân", "(Final Turn) • Gimmick Overkill #4 & sweep the field"],
  ["(Turn cuối) • Chủ lực Gimmick dứt điểm Overkill #4 & quét sạch sân", "(Final Turn) • Gimmick Overkill #4 & sweep the field"],
  ["Trùng ZMOVE trên Máy", "Duplicate Z-Move on Machine"],
  ["Trùng DYNAMAX trên Máy", "Duplicate Dynamax on Machine"],
  ["Trùng MEGA trên Máy", "Duplicate Mega on Machine"],
  ["(Địch tấn công trước (SPD địch cao hơn — Vạch Đỏ!))", "(Enemy attacks first — Higher SPD Red Bar!)"],
  ["(First Attack tấn công trước (SPD địch cao hơn — Vạch Đỏ!))", "(Enemy attacks first — Higher SPD Red Bar!)"],
  ["Xuyên Giáp SP.A→DEF", "Pierce SP.A→DEF"],
  ["ATK toàn đội", "Team ATK"],
  ["SP.A toàn đội", "Team SP.A"],
  ["dùng ", "used "],
  ["Đội hình hiện chưa đủ sát thương kết liễu hết máu địch — hãy tăng thẻ có ATK/SP.A cao hơn hoặc dùng Gimmick mạnh hơn!", "Current lineup lacks enough damage to KO all foes — pick tags with higher ATK/SP.A or a stronger Gimmick!"],
  ["Cảnh báo trùng hạn ngạch (bị khóa không nhân sát thương lần 2):", "Quota conflict (2nd activation blocked):"],
  ["Trong 3 thẻ trên cùng 1 máy, hãy phối lệch nhóm cơ chế (1 Dynamax/G-Max + 1 Z-Move + 1 Mega) để cả 3 thẻ đều được nhân sát thương!", "Across 3 tags on 1 machine, mix Gimmick types (1 Dynamax/G-Max + 1 Z-Move + 1 Mega) so all 3 activate!"],
  ["chậm hơn đối thủ bắt cặp — khiến địch kịp đánh phủ đầu gây mất máu trước khi bạn ra chiêu.", "slower than the matched foe — allowing preemptive enemy hits before you attack."],
  ["Còn sót địch chưa gục hết máu:", "Foes still standing:"],
  ["bị trùng hạn ngạch ZMOVE.", "shares Z-Move quota."],
  ["bị trùng hạn ngạch DYNAMAX.", "shares Dynamax quota."],
  ["bị trùng hạn ngạch MEGA.", "shares Mega quota."],
  ["Kiểm Soát Nhịp Turn Đấu (Turn Pacing) & Tính Hợp Lệ Mùa Thẻ", "Turn Pacing & Season Eligibility"],
  ["Kiểm Soát Nhịp Lượt Đấu (Turn Pacing) & Tính Hợp Lệ Mùa Thẻ", "Turn Pacing & Season Eligibility"],
  ["SPD địch", "Enemy SPD"],
  ["(bạn đánh trước)", "(you attack first)"],
  ["đối thủ.", "opponent(s)."],
  ["hiệp đấu.", "turn(s)."],
  ["cơ chế đặc biệt", "special mechanic"],
  ["Quy tắc", "Rule"],
  ["Ô#", "Slot #"],
  ["Ô #", "Slot #"],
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
  rootEl.querySelectorAll("input[placeholder]").forEach(inp => {
    let ph = inp.getAttribute("placeholder");
    if (!ph) return;
    let changed = false;
    for (const [vi, en] of _EN_PHRASE_PAIRS) {
      if (ph.includes(vi)) {
        ph = ph.split(vi).join(en);
        changed = true;
      }
    }
    if (changed) inp.setAttribute("placeholder", ph);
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
