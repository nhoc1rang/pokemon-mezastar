/* ==========================================================================
   battle-catch.js — Tab 🔴 Battle Catch (3 Pokémon)
   2-Step Fast Type Advantage Advisor for Mezastar "Battle and Catch!":
   - Step 1: Select the 3 Pokémon appearing on the machine (by Tag or Quick Type)
   - Step 2: Recommend Priority Attack Move Types & Pokémon Body Types (Offense + Defense)
             so the player can freely pick their own Pokémon cards to deploy.
   ========================================================================== */

const BC_PRESETS = [
  {
    id: "gv4_primal",
    label: "[Galaxy V4] Săn Primal Kyogre & Primal Groudon + Baxcalibur (6★)",
    codes: ["2-4-001", "2-4-002", "2-4-010"],
    priorityMask: [false, true, false]
  },
  {
    id: "gv2_rayquaza",
    label: "[Galaxy V2] Săn Rayquaza (6★) + Charizard + Latias",
    codes: ["2-2-004", "2-2-007", "2-2-008"],
    priorityMask: [false, true, false]
  },
  {
    id: "gv3_koraidon",
    label: "[Galaxy V3] Săn Koraidon (6★) + Lugia + Ho-Oh",
    codes: ["2-3-007", "2-3-001", "2-3-008"],
    priorityMask: [false, true, false]
  },
  {
    id: "sv4_dialga",
    label: "[Stardust V4] Săn Dialga (6★) + Xerneas + Yveltal",
    codes: ["1-4-003", "1-4-001", "1-4-004"],
    priorityMask: [false, true, false]
  },
  {
    id: "gv1_starters",
    label: "[Galaxy V1] Rillaboom + Cinderace + Inteleon (3 Hệ Khác Nhau)",
    codes: ["2-1-001", "2-1-002", "2-1-003"],
    priorityMask: [false, true, false]
  },
  {
    id: "sv1_zacian",
    label: "[Stardust V1] Săn Zacian (6★) + Tyranitar + Mewtwo",
    codes: ["1-1-005", "1-1-003", "1-1-001"],
    priorityMask: [false, true, false]
  }
];

// Each slot holds either { kind: "tag", code: "2-2-007" } or { kind: "types", type1: "Dragon", type2: "Flying" } or null
let bcWildSlots = [
  { kind: "tag", code: "2-2-004" },
  { kind: "tag", code: "2-2-007" },
  { kind: "tag", code: "2-2-008" }
];
let bcPriorityCatch = [false, true, false];

const BC_SLOT_TITLES = [
  "👾 MÁY #1 (CÁNH TRÁI)",
  "👑 MÁY #2 (GIỮA / BOSS)",
  "👾 MÁY #3 (CÁNH PHẢI)"
];

function shortenBcSeason(season) {
  if (!season) return "";
  return season
    .replace("Stardust Version ", "Stardust V")
    .replace("Galaxy Version ", "Galaxy V")
    .replace(/\s*\(.+\)$/, "");
}

function resolveBcWildEntry(slotEntry, idx) {
  if (!slotEntry) return null;
  if (slotEntry.kind === "tag") {
    const t = TAG_BY_CODE[slotEntry.code];
    if (!t) return null;
    return {
      idx,
      isCustomType: false,
      isPriority: Boolean(bcPriorityCatch[idx]),
      tag: t,
      code: t.code,
      name: t.name,
      form: t.form || "",
      types: t.types || ["Normal"],
      moveType: t.move_type || (t.types && t.types[0]) || "Normal",
      moveName: t.move_name || "Chiêu cơ bản",
      season: t.season,
      grade: t.grade_category,
      stats: t.stats
    };
  }
  if (slotEntry.kind === "types" && slotEntry.type1) {
    const tps = [slotEntry.type1];
    if (slotEntry.type2 && slotEntry.type2 !== slotEntry.type1) tps.push(slotEntry.type2);
    const labelName = tps.map(tp => VI[tp] || tp).join("/");
    const synthTag = {
      code: `HỆ-${idx + 1}`,
      name: `Pokémon Hệ ${labelName}`,
      form: "",
      national_dex: 25,
      season: "ALL",
      stars: 6,
      grade_category: "Theo Hệ",
      types: tps,
      move_name: `Đòn hệ ${tps[0]}`,
      move_type: tps[0],
      special_mechanic: "None",
      stats: { hp: 165, atk: 120, def: 105, sp_atk: 120, sp_def: 105, speed: 115, poke_energy: 140 }
    };
    return {
      idx,
      isCustomType: true,
      isPriority: Boolean(bcPriorityCatch[idx]),
      tag: synthTag,
      code: synthTag.code,
      name: synthTag.name,
      form: "",
      types: tps,
      moveType: tps[0],
      moveName: synthTag.move_name,
      season: "Tùy chọn theo Hệ",
      grade: "Chọn nhanh Hệ",
      stats: synthTag.stats
    };
  }
  return null;
}

function getActiveBcWildList() {
  return [0, 1, 2].map(i => resolveBcWildEntry(bcWildSlots[i], i)).filter(Boolean);
}

function analyzeBcTypePriorities(wildList) {
  // 1. Analyze all 18 Attack Move Types against the active Pokémon on field
  const atkRankings = TYPES.map(atkType => {
    let score = 0;
    let seCount = 0;
    let x4Count = 0;
    let neutralCount = 0;
    let resistCount = 0;
    let immuneCount = 0;
    let hitsPrioritySE = false;
    const perWild = wildList.map(w => {
      const m = calcMult(atkType, w.types);
      const weight = w.isPriority ? 1.45 : 1.0;
      if (m >= 4) {
        seCount++;
        x4Count++;
        if (w.isPriority) hitsPrioritySE = true;
        score += 54 * weight;
      } else if (m >= 2) {
        seCount++;
        if (w.isPriority) hitsPrioritySE = true;
        score += 34 * weight;
      } else if (m === 1) {
        neutralCount++;
        score += 6;
      } else if (m === 0) {
        immuneCount++;
        score -= 26 * weight;
      } else {
        resistCount++;
        score -= 14 * weight;
      }
      return { idx: w.idx, name: w.name, isPriority: w.isPriority, mult: m };
    });

    if (seCount === 3) score += 35;
    else if (seCount === 2 && immuneCount === 0 && resistCount === 0) score += 18;
    else if (seCount === 2) score += 10;

    return {
      type: atkType,
      score: Math.round(score),
      seCount,
      x4Count,
      neutralCount,
      resistCount,
      immuneCount,
      hitsPrioritySE,
      perWild
    };
  }).sort((a, b) => (b.score - a.score) || (b.seCount - a.seCount) || (b.x4Count - a.x4Count));

  const atkScoreByType = Object.fromEntries(atkRankings.map(r => [r.type, r]));

  // 2. Analyze all 18 Pokémon Body Types (Defensive safety vs Machine Attacks + Offensive STAB synergy)
  const bodyRankings = TYPES.map(bodyType => {
    let defScore = 0;
    let safeCount = 0;   // takes <= 0.5x
    let immuneInCount = 0;
    let weakInCount = 0; // takes >= 2x
    const incomingDetails = wildList.map(w => {
      const atkTypes = [];
      if (!w.isCustomType) {
        if (w.tag.move_type) atkTypes.push(w.tag.move_type);
        const mech = parseSpecialMechanic(w.tag);
        if (mech.secondaryMoveType && !atkTypes.includes(mech.secondaryMoveType)) {
          atkTypes.push(mech.secondaryMoveType);
        }
      }
      if (!atkTypes.length) atkTypes.push(...w.types);

      const mults = atkTypes.map(at => calcMult(at, [bodyType]));
      const worstMult = Math.max(...mults);
      const weight = w.isPriority ? 1.3 : 1.0;

      if (worstMult === 0) {
        safeCount++;
        immuneInCount++;
        defScore += 32 * weight;
      } else if (worstMult <= 0.5) {
        safeCount++;
        defScore += 22 * weight;
      } else if (worstMult >= 2) {
        weakInCount++;
        defScore -= 30 * weight;
      } else {
        defScore += 4;
      }
      return { idx: w.idx, name: w.name, atkTypes, mult: worstMult };
    });

    const stabOff = atkScoreByType[bodyType];
    const stabBonus = stabOff.seCount > 0 ? Math.max(0, stabOff.score * 0.62) : 0;
    const totalRoleScore = Math.round(defScore + stabBonus);

    return {
      type: bodyType,
      totalRoleScore,
      defScore: Math.round(defScore),
      safeCount,
      immuneInCount,
      weakInCount,
      stabSeCount: stabOff.seCount,
      stabX4Count: stabOff.x4Count,
      incomingDetails
    };
  }).sort((a, b) => (b.totalRoleScore - a.totalRoleScore) || (b.stabSeCount - a.stabSeCount) || (b.safeCount - a.safeCount));

  const dangerTypes = [...bodyRankings]
    .filter(b => b.weakInCount > 0)
    .sort((a, b) => (a.defScore - b.defScore) || (b.weakInCount - a.weakInCount))
    .slice(0, 5);

  return {
    atkRankings,
    bodyRankings,
    dangerTypes
  };
}

function renderBcWildSlots() {
  const wrap = document.getElementById("bcWildSlotsGrid");
  if (!wrap) return;

  const en = typeof isEn === "function" && isEn();
  const slotTitles = en
    ? ["👾 LANE #1 (LEFT)", "👑 LANE #2 (CENTER / BOSS)", "👾 LANE #3 (RIGHT)"]
    : BC_SLOT_TITLES;

  wrap.innerHTML = [0, 1, 2].map(idx => {
    const resolved = resolveBcWildEntry(bcWildSlots[idx], idx);
    const isPrio = Boolean(bcPriorityCatch[idx]);

    if (!resolved) {
      const typeOpts = `<option value="">${en ? "-- Type 1 --" : "-- Chọn Hệ 1 --"}</option>` + TYPES.map(tp => `<option value="${tp}">${en ? tp : `${tp} (${VI[tp]})`}</option>`).join("");
      const type2Opts = `<option value="">${en ? "(No Type 2)" : "(Không có Hệ 2)"}</option>` + TYPES.map(tp => `<option value="${tp}">${en ? tp : `${tp} (${VI[tp]})`}</option>`).join("");
      return `
        <div class="slot-picker-card empty-slot" data-bc-slot="${idx}">
          <div class="slot-top-bar">
            <span class="code-chip" style="color:var(--accent);">${slotTitles[idx]}</span>
            <button type="button" class="mini-btn ${isPrio ? 'primary' : ''}" data-bc-prio="${idx}" title="${en ? "Mark as priority catch target" : "Đánh dấu Pokémon bạn muốn ưu tiên bắt nhất"}">
              ${isPrio ? (en ? "⭐ Priority Catch" : "⭐ Muốn bắt") : (en ? "☆ Priority Catch" : "☆ Muốn bắt")}
            </button>
          </div>
          <div class="search-box-wrap">
            <input type="text" class="slot-search-inp" data-bc-search="${idx}" autocomplete="off" placeholder="${en ? `Type Pokémon #${idx + 1} name or code...` : `Gõ tên / mã Pokémon xuất hiện #${idx + 1}...`}" />
            <div class="slot-dropdown" data-bc-dd="${idx}"></div>
          </div>
          <div style="font-size:0.74rem; color:var(--muted); margin-top:2px;">
            ${en ? "⚡ Or <strong>quick-pick by Type</strong> if you only see type icons:" : "⚡ Hoặc <strong>chọn nhanh theo Hệ</strong> nếu chỉ nhìn thấy icon hệ trên máy:"}
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px;">
            <select class="slot-role-sel" data-bc-qtype1="${idx}">${typeOpts}</select>
            <select class="slot-role-sel" data-bc-qtype2="${idx}">${type2Opts}</select>
          </div>
        </div>
      `;
    }

    const t = resolved.tag;
    const s = resolved.stats;
    const w4 = TYPES.filter(tp => calcMult(tp, resolved.types) === 4);
    const w2 = TYPES.filter(tp => calcMult(tp, resolved.types) === 2);

    return `
      <div class="slot-picker-card" data-bc-slot="${idx}" style="${isPrio ? 'border-color:rgba(251,191,36,0.75); box-shadow:0 0 0 1px rgba(251,191,36,0.28), var(--shadow);' : ''}">
        <div class="slot-top-bar">
          <span class="code-chip" style="color:${isPrio ? 'var(--gold)' : 'var(--accent)'};">${slotTitles[idx]}</span>
          <div style="display:flex; gap:4px; align-items:center;">
            <button type="button" class="mini-btn ${isPrio ? 'primary' : ''}" data-bc-prio="${idx}" style="${isPrio ? 'background:linear-gradient(135deg,#f59e0b,#d97706);' : ''}" title="${en ? "Prioritize Catch Gauge for this Pokémon" : "Ưu tiên khắc hệ & làm đầy thanh bắt Pokémon này"}">
              ${isPrio ? (en ? "⭐ Priority Catch" : "⭐ Muốn bắt") : (en ? "☆ Priority Catch" : "☆ Muốn bắt")}
            </button>
            ${!resolved.isCustomType ? `<button type="button" class="mini-btn" data-bc-info="${t.code}" title="${en ? "View full profile" : "Xem hồ sơ chi tiết"}">🔍</button>` : ""}
            <button type="button" class="mini-btn" data-bc-clear="${idx}" title="${en ? "Clear slot" : "Xóa ô này để chọn lại"}">✕</button>
          </div>
        </div>

        <div class="search-box-wrap">
          <input type="text" class="slot-search-inp" data-bc-search="${idx}" autocomplete="off" value="[${resolved.code}] ${resolved.name}${resolved.form ? ' (' + resolved.form + ')' : ''}" placeholder="${en ? "Change Pokémon..." : "Đổi Pokémon khác..."}" />
          <div class="slot-dropdown" data-bc-dd="${idx}"></div>
        </div>

        <div class="card-art-row">
          <div class="card-art-wrap" style="width:58px; height:58px;">
            ${resolved.isCustomType ? `<div style="font-size:1.5rem;">🎯</div>` : pokeImgTag(t)}
          </div>
          <div style="min-width:0; flex:1;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
              <strong style="font-size:0.98rem;">${resolved.name}</strong>
              ${!resolved.isCustomType ? `<span class="pe-badge" style="font-size:0.73rem; padding:2px 7px;">⚡SPD ${s.speed ?? "?"} • PE ${s.poke_energy ?? "?"}</span>` : ""}
            </div>
            <div style="font-size:0.72rem; color:var(--muted); margin:2px 0 5px;">${resolved.grade} • ${shortenBcSeason(resolved.season)}</div>
            <div style="display:flex; flex-wrap:wrap; gap:4px;">${resolved.types.map(typeBadge).join("")}</div>
          </div>
        </div>

        <div style="font-size:0.77rem;">
          ${en ? "Move:" : "Chiêu sử dụng:"} <strong>${resolved.moveName}</strong> ${miniTypeBadge(resolved.moveType)}
          ${!resolved.isCustomType ? renderCompactZMoveStrip(t, true) : ""}
        </div>

        <div class="type-matchup-box">
          ${w4.length ? `<div><strong style="color:#ef4444;">${en ? "🔥 Weak 4×:" : "🔥 Sợ x4:"}</strong> ${w4.map(tp => miniTypeBadge(tp)).join(" ")}</div>` : ""}
          <div><strong style="color:#f59e0b;">${en ? "⚡ Weak 2×:" : "⚡ Sợ x2:"}</strong> ${w2.map(tp => miniTypeBadge(tp)).join(" ") || (en ? "None" : "Không có")}</div>
        </div>
      </div>
    `;
  }).join("");

  wrap.querySelectorAll("[data-bc-prio]").forEach(btn => {
    btn.onclick = () => {
      const i = parseInt(btn.dataset.bcPrio, 10);
      bcPriorityCatch[i] = !bcPriorityCatch[i];
      renderBattleCatchAll();
    };
  });

  wrap.querySelectorAll("[data-bc-info]").forEach(btn => {
    btn.onclick = () => openPokemonDetail(btn.dataset.bcInfo);
  });

  wrap.querySelectorAll("[data-bc-clear]").forEach(btn => {
    btn.onclick = () => {
      const i = parseInt(btn.dataset.bcClear, 10);
      bcWildSlots[i] = null;
      renderBattleCatchAll();
      const inp = document.querySelector(`[data-bc-search="${i}"]`);
      if (inp) inp.focus();
    };
  });

  wrap.querySelectorAll("[data-bc-qtype1]").forEach(sel1 => {
    const i = parseInt(sel1.dataset.bcQtype1, 10);
    const sel2 = wrap.querySelector(`[data-bc-qtype2="${i}"]`);
    const onTypePick = () => {
      if (!sel1.value) return;
      bcWildSlots[i] = { kind: "types", type1: sel1.value, type2: sel2 ? sel2.value : "" };
      renderBattleCatchAll();
    };
    sel1.onchange = onTypePick;
    if (sel2) sel2.onchange = onTypePick;
  });

  wrap.querySelectorAll("[data-bc-search]").forEach(inp => {
    const i = parseInt(inp.dataset.bcSearch, 10);
    const dd = wrap.querySelector(`[data-bc-dd="${i}"]`);

    const showSuggestions = (queryText) => {
      const q = queryText.trim().toLowerCase();
      let matches = [...TAGS];
      matches.sort((a, b) => (b.stars || 0) - (a.stars || 0) || (b.stats.poke_energy || 0) - (a.stats.poke_energy || 0));
      if (q) {
        matches = matches.filter(t => {
          const hay = `${t.code} ${t.name} ${t.form || ""} ${t.season} ${t.types.join(" ")}`.toLowerCase();
          return hay.includes(q);
        });
      } else {
        matches = matches.filter(t => (t.stars || 0) >= 5);
      }
      const top = matches.slice(0, 22);
      if (!top.length) {
        dd.innerHTML = `<div style="padding:10px; font-size:0.8rem; color:var(--muted);">Không tìm thấy "${queryText}".</div>`;
      } else {
        dd.innerHTML = top.map(t => `
          <div class="suggest-item" data-pick-code="${t.code}">
            ${pokeImgTag(t)}
            <div class="suggest-meta">
              <div class="suggest-title"><span class="code-chip">${t.code}</span> ${t.name}${t.form ? ` (${t.form})` : ""}</div>
              <div class="suggest-sub">${t.grade_category} • ${shortenBcSeason(t.season)} • ${t.types.join("/")}</div>
            </div>
            <span class="pe-badge">PE ${t.stats.poke_energy ?? "?"}</span>
          </div>
        `).join("");
      }
      dd.classList.add("open");
      dd.querySelectorAll("[data-pick-code]").forEach(item => {
        item.onmousedown = e => {
          e.preventDefault();
          bcWildSlots[i] = { kind: "tag", code: item.dataset.pickCode };
          dd.classList.remove("open");
          renderBattleCatchAll();
        };
      });
    };

    inp.onfocus = () => {
      inp.select();
      showSuggestions("");
    };
    inp.oninput = () => showSuggestions(inp.value);
    inp.onblur = () => setTimeout(() => dd.classList.remove("open"), 160);
  });
}

function formatBcMultChip(mult, labelPrefix) {
  if (mult >= 4) return `<span class="bc-target-chip x4">${labelPrefix}: <strong>x4 🔥</strong></span>`;
  if (mult >= 2) return `<span class="bc-target-chip x2">${labelPrefix}: <strong>x2 ⚡</strong></span>`;
  if (mult === 0) return `<span class="bc-target-chip bad">${labelPrefix}: <strong>x0 🚫</strong></span>`;
  if (mult < 1) return `<span class="bc-target-chip resist">${labelPrefix}: <strong>x${mult}</strong></span>`;
  return `<span class="bc-target-chip neu">${labelPrefix}: x1</span>`;
}

function renderBcTypePriorities() {
  const typeArea = document.getElementById("bcTypePriorityArea");
  if (!typeArea) return;
  const en = typeof isEn === "function" && isEn();

  const wildList = getActiveBcWildList();
  if (!wildList.length) {
    typeArea.innerHTML = `
      <div class="panel" style="text-align:center; color:var(--muted); padding:24px;">
        ${en
          ? "👆 Select <strong>1 to 3 Pokémon appearing on the machine</strong> (or pick quickly by Type) in Step 1 to see recommended priority types!"
          : "👆 Hãy chọn ít nhất <strong>1 đến 3 Pokémon xuất hiện trên sân</strong> (hoặc chọn nhanh theo Hệ) ở Bước 1 để xem gợi ý Hệ ưu tiên ra trận!"}
      </div>
    `;
    return;
  }

  const nWild = wildList.length;
  const { atkRankings, bodyRankings, dangerTypes } = analyzeBcTypePriorities(wildList);
  const topAtk = atkRankings.filter(r => r.seCount > 0).slice(0, 6);
  const topBody = bodyRankings.filter(b => b.totalRoleScore > 0).slice(0, 6);
  const sharedAtkTypes = atkRankings.filter(r => r.seCount >= Math.min(2, nWild));

  typeArea.innerHTML = `
    <div class="panel">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
        <div>
          <span class="step-badge">${en ? "STEP 2 • PRIORITY TYPES" : "BƯỚC 2 • GỢI Ý HỆ ƯU TIÊN"}</span>
          <strong style="font-size:1.05rem; margin-left:8px;">🧭 ${en ? `Best Types to Deploy for Maximum Matchup Advantage (${nWild} Pokémon)` : `Các Hệ Nên Ưu Tiên Đưa Ra Trận Để Tối Đa Lợi Thế Tương Khắc (${nWild} Pokémon)`}</strong>
        </div>
      </div>

      ${sharedAtkTypes.length && nWild >= 2 ? `
        <div class="reward-banner" style="margin-top:0; margin-bottom:14px; line-height:1.5;">
          🌟 <strong>${en ? "Multi-Target AoE Overlap (Fastest Catch Gauge):" : "Hệ Giao Thoa Đánh Lan Nhiều Pokémon Cùng Lúc (Làm đầy nhiều Thanh Bắt nhất):"}</strong>
          ${sharedAtkTypes.slice(0, 4).map(r => `${miniTypeBadge(r.type)} <strong>(${en ? `Hits ${r.seCount}/${nWild}` : `Khắc ${r.seCount}/${nWild} Pokémon`}${r.x4Count ? (en ? `, incl. 4×!` : `, có x4!`) : ""})</strong>`).join(" • ")}
        </div>
      ` : ""}

      <div class="analysis-grid" style="margin-bottom:0;">
        <!-- OFFENSIVE MOVE TYPE PRIORITY -->
        <div class="bc-priority-box">
          <h4 style="font-size:0.9rem; color:var(--green); margin-bottom:6px;">⚔️ ${en ? "1. Priority ATTACK Move Types" : "1. Hệ CHIÊU TẤN CÔNG Nên Ưu Tiên Nhất"}</h4>
          <p style="font-size:0.75rem; color:var(--muted); margin-bottom:10px;">
            ${en
              ? "Pick tags with <strong>moves of these types</strong> for 2×/4× direct hits and AoE splash to fill the Catch Gauge fast:"
              : "Ưu tiên tự chọn thẻ có <strong>chiêu thức thuộc các hệ này</strong> để gây x2/x4 trực diện và đánh lan AoE làm đầy nhanh Thanh Bắt (Catch Gauge):"}
          </p>
          <div style="display:grid; gap:8px;">
            ${topAtk.map((r, idx) => {
              const verdict = r.seCount === nWild && nWild >= 2
                ? (en ? `🔥 Hits all ${r.seCount}/${nWild} Pokémon!` : `🔥 Khắc toàn bộ ${r.seCount}/${nWild} Pokémon!`)
                : r.seCount >= 2
                  ? (en ? `⚡ Hits ${r.seCount}/${nWild} Pokémon${r.resistCount === 0 && r.immuneCount === 0 ? " • Unresisted" : ""}` : `⚡ Khắc ${r.seCount}/${nWild} Pokémon${r.resistCount === 0 && r.immuneCount === 0 ? " • Không bị kháng" : ""}`)
                  : r.x4Count > 0
                    ? (en ? `🎯 4× Super Effective!` : `🎯 Khắc chí mạng x4!`)
                    : (en ? `✅ Hits ${r.seCount}/${nWild} Pokémon` : `✅ Khắc ${r.seCount}/${nWild} Pokémon`);
              return `
                <div class="bc-type-row">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
                    <div style="display:flex; align-items:center; gap:6px;">
                      <span class="code-chip">#${idx + 1}</span>
                      ${typeBadge(r.type)}
                    </div>
                    <span style="font-size:0.75rem; font-weight:800; color:${r.seCount >= 2 || r.x4Count ? 'var(--gold)' : 'var(--green)'};">${verdict}</span>
                  </div>
                  <div style="display:flex; flex-wrap:wrap; gap:4px; margin-top:6px;">
                    ${r.perWild.map(pw => formatBcMultChip(pw.mult, `#${pw.idx + 1}${pw.isPriority ? "⭐" : ""} ${pw.name.split(" ")[0]}`)).join("")}
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <!-- DEFENSIVE & DUAL-ROLE BODY TYPE PRIORITY -->
        <div class="bc-priority-box">
          <h4 style="font-size:0.9rem; color:var(--accent); margin-bottom:6px;">🛡️ ${en ? "2. Priority POKÉMON Body Types (Defense + STAB)" : "2. Hệ POKÉMON CỦA TA Nên Chọn (Kháng Thủ + STAB Công)"}</h4>
          <p style="font-size:0.75rem; color:var(--muted); margin-bottom:10px;">
            ${en
              ? `Pick Pokémon with <strong>these body types</strong> to resist incoming moves from the ${nWild} field Pokémon while gaining <strong>×1.20 STAB</strong>:`
              : `Ưu tiên tự chọn Pokémon mang <strong>hệ thân này</strong> để vừa <strong>kháng/miễn nhiễm chiêu của ${nWild} Pokémon trên máy</strong> (trụ sân bền), vừa hưởng <strong>×1.20 STAB</strong> khi phản công:`}
          </p>
          <div style="display:grid; gap:8px;">
            ${topBody.map((b, idx) => {
              const roleNotes = [];
              if (b.stabSeCount > 0) roleNotes.push(`<span style="color:var(--green); font-weight:700;">⚔️ ${en ? `STAB hits ${b.stabSeCount}/${nWild}` : `STAB khắc ${b.stabSeCount}/${nWild} Pokémon`}</span>`);
              if (b.safeCount > 0) roleNotes.push(`<span style="color:var(--accent); font-weight:700;">🛡️ ${en ? `Resists/Immune ${b.safeCount}/${nWild}` : `Kháng/Miễn ${b.safeCount}/${nWild} Pokémon`}</span>`);
              if (b.weakInCount === 0) roleNotes.push(`<span style="color:var(--muted);">✅ ${en ? "No weaknesses on field" : "Không sợ đòn nào trên sân"}</span>`);
              else roleNotes.push(`<span style="color:#f59e0b;">⚠️ ${en ? `Watch out for ${b.weakInCount} 2× hits` : `Cẩn thận ${b.weakInCount} đòn x2`}</span>`);

              return `
                <div class="bc-type-row">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
                    <div style="display:flex; align-items:center; gap:6px;">
                      <span class="code-chip">#${idx + 1}</span>
                      ${typeBadge(b.type)}
                    </div>
                    <span style="font-size:0.72rem; color:var(--muted); font-weight:700;">${en ? "Advantage Score" : "Điểm lợi thế"}: +${b.totalRoleScore}</span>
                  </div>
                  <div style="font-size:0.74rem; margin-top:5px; display:flex; flex-wrap:wrap; gap:8px;">
                    ${roleNotes.join(" • ")}
                  </div>
                  <div style="display:flex; flex-wrap:wrap; gap:4px; margin-top:5px;">
                    ${b.incomingDetails.map(inc => {
                      const lbl = `${en ? "Move" : "Chiêu"} #${inc.idx + 1} (${inc.atkTypes.join("/")})`;
                      if (inc.mult === 0) return `<span class="bc-target-chip x2">${lbl}: <strong>x0 ${en ? "Immune" : "Miễn nhiễm"}</strong></span>`;
                      if (inc.mult <= 0.5) return `<span class="bc-target-chip x2">${lbl}: <strong>x${inc.mult} ${en ? "Resist" : "Kháng"}</strong></span>`;
                      if (inc.mult >= 2) return `<span class="bc-target-chip bad">${lbl}: <strong>x${inc.mult} ${en ? "Weak!" : "Đau!"}</strong></span>`;
                      return `<span class="bc-target-chip neu">${lbl}: x1</span>`;
                    }).join("")}
                  </div>
                </div>
              `;
            }).join("")}
          </div>

          ${dangerTypes.length ? `
            <div style="margin-top:10px; padding:9px 11px; border-radius:10px; background:var(--eff-warn-bg); border:1px solid rgba(239,68,68,0.35); font-size:0.76rem; line-height:1.45;">
              <strong style="color:var(--eff-warn-txt);">⛔ ${en ? "Pokémon Types TO AVOID (Risk of quick KO):" : "Hệ Pokémon CẦN TRÁNH Mang Ra Trận (Dễ bị hạ sớm):"}</strong>
              <div style="display:flex; flex-wrap:wrap; gap:5px; margin-top:5px;">
                ${dangerTypes.map(d => `${miniTypeBadge(d.type, en ? ` (Weak to ${d.weakInCount}/${nWild})` : ` (Bị ${d.weakInCount}/${nWild} Pokémon khắc)`)}`).join(" ")}
              </div>
            </div>
          ` : ""}
        </div>
      </div>
    </div>
  `;
}

function loadBcPresetById(presetId) {
  const p = BC_PRESETS.find(x => x.id === presetId);
  if (!p) return;
  bcWildSlots = p.codes.map(c => (c && TAG_BY_CODE[c]) ? { kind: "tag", code: c } : null);
  bcPriorityCatch = [...p.priorityMask];
  renderBattleCatchAll();
}

function renderBattleCatchAll() {
  renderBcWildSlots();
  renderBcTypePriorities();
}

function initBattleCatchTab() {
  const presetSel = document.getElementById("bcPresetSel");
  const clearAllBtn = document.getElementById("bcClearAllBtn");

  if (presetSel) {
    presetSel.innerHTML = BC_PRESETS.map(p => `<option value="${p.id}">${p.label}</option>`).join("");
    presetSel.addEventListener("change", () => loadBcPresetById(presetSel.value));
  }

  if (clearAllBtn) {
    clearAllBtn.addEventListener("click", () => {
      bcWildSlots = [null, null, null];
      bcPriorityCatch = [false, true, false];
      renderBattleCatchAll();
    });
  }

  renderBattleCatchAll();
}
