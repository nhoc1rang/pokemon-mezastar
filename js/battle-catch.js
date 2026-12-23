/* ==========================================================================
   battle-catch.js — Tab 🔴 Battle Catch (3 Địch Xuất Hiện Trên Máy)
   Helps players quickly choose optimal types & 3-card lineup during Mezastar
   "Battle and Catch!" encounters against 3 wild Pokémon on the field.
   ========================================================================== */

const BC_PRESETS = [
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
let bcSelectedTypeFilter = "ALL"; // "ALL", "ATK:Ice", "BODY:Rock", etc.

const BC_SLOT_TITLES = [
  "👾 MÁY #1 (CÁNH TRÁI)",
  "👑 MÁY #2 (GIỮA / BOSS)",
  "👾 MÁY #3 (CÁNH PHẢI)"
];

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
    // Synthetic tag object compatible with calcDirectCombatDamage & type functions
    const synthTag = {
      code: `HỆ-${idx + 1}`,
      name: `Địch Hệ ${labelName}`,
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

function getBcAllowedSeasons(wildList) {
  const sel = document.getElementById("bcSeasonCapSel");
  const val = sel ? sel.value : "AUTO_CAP";
  if (val === "ALL") return { allowedSet: null, labelVi: "Tất cả các mùa" };
  if (val === "AUTO_CAP") {
    let maxIdx = -1;
    let maxCapName = "ALL";
    for (const w of wildList) {
      if (w.isCustomType) continue;
      const cap = resolveSeasonCapForTag(w.tag);
      const sIdx = SEASON_IDX_ORDER.indexOf(cap);
      if (sIdx > maxIdx) {
        maxIdx = sIdx;
        maxCapName = cap;
      }
    }
    if (maxIdx < 0) return { allowedSet: null, labelVi: "Tất cả các mùa" };
    return {
      allowedSet: getAllowedSeasonsForCap(maxCapName),
      labelVi: `Từ ${maxCapName} trở về trước`
    };
  }
  return {
    allowedSet: getAllowedSeasonsForCap(val),
    labelVi: `Từ ${val} trở về trước`
  };
}

function analyzeBcTypePriorities(wildList) {
  // 1. Analyze all 18 Attack Move Types against the active wild Pokémon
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

    // Multi-target AoE Catch Gauge synergy bonus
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

  // 2. Analyze all 18 Pokémon Body Types (Defensive safety vs Wild Attacks + Offensive STAB synergy)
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

      // Worst incoming multiplier from this wild Pokémon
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

function buildBcRecommendedTeamAndPool(wildList, allowedSet, minStars) {
  const candidates = TAGS.filter(t => {
    if (!t.move_type) return false;
    if (allowedSet && !allowedSet.has(t.season)) return false;
    const isSpecial = !t.stars && (t.grade_category.includes("Special") || t.grade_category.includes("Promo"));
    if (minStars === 6) return t.stars === 6;
    if (minStars > 0) return (t.stars && t.stars >= minStars) || isSpecial;
    return true;
  });

  // Score a candidate tag when placed directly in front of `primaryWild`, splashing onto the others
  function scoreTagForLane(tag, primaryWild) {
    const s = getEffectiveCombatStats(tag);
    const mech = parseSpecialMechanic(tag);
    const directHit = calcDirectCombatDamage(tag, primaryWild.tag, { rouletteVal: 70, isDirectTarget: true });
    const inFromPrimary = calcDirectCombatDamage(primaryWild.tag, tag, { rouletteVal: 50, isDirectTarget: true });
    const defMultPrimary = evalWorstDefense(primaryWild.tag, tag.types);

    let score = 0;
    // 1. Direct type multiplier & damage % against paired wild Pokémon (prioritize reliable main move, plus bonus for secondary Double/Tag move)
    if (directHit.mainMult >= 4) score += 130;
    else if (directHit.mainMult >= 2) score += 85;
    else if (directHit.mainMult === 1) score += 15;
    else score -= 45;

    if (directHit.secMult >= 4) score += 42;
    else if (directHit.secMult >= 2) score += 26;

    score += Math.min(95, directHit.pctOfDefHp * 0.62);

    // 2. AoE Splash onto the other wild Pokémon on the field (fills multiple Catch Gauges!)
    let splashSeHits = 0;
    const otherBreakdown = [];
    for (const ow of wildList) {
      if (ow.idx === primaryWild.idx) continue;
      const spHit = calcDirectCombatDamage(tag, ow.tag, { rouletteVal: 70, isDirectTarget: false });
      const wMult = ow.isPriority ? 1.35 : 1.0;
      if (spHit.bestMult >= 4) {
        splashSeHits++;
        score += 40 * wMult;
      } else if (spHit.bestMult >= 2) {
        splashSeHits++;
        score += 26 * wMult;
      } else if (spHit.bestMult < 1) {
        score -= 8;
      }
      score += Math.min(24, spHit.pctOfDefHp * 0.22);
      otherBreakdown.push({ wild: ow, hit: spHit });
    }

    // 3. Defensive resistance against paired opponent AND field opponents
    let fieldWeakCount = 0;
    let fieldResistCount = 0;
    for (const ow of wildList) {
      const dm = ow.isCustomType
        ? Math.max(...ow.types.map(tp => calcMult(tp, tag.types)))
        : evalWorstDefense(ow.tag, tag.types);
      const isPaired = ow.idx === primaryWild.idx;
      if (dm === 0) {
        fieldResistCount++;
        score += isPaired ? 34 : 16;
      } else if (dm <= 0.5) {
        fieldResistCount++;
        score += isPaired ? 22 : 11;
      } else if (dm >= 4) {
        fieldWeakCount++;
        score -= isPaired ? 58 : 28;
      } else if (dm >= 2) {
        fieldWeakCount++;
        score -= isPaired ? 34 : 16;
      }
    }

    // 4. Speed advantage (attack first -> fill Catch Gauge before taking damage!)
    const oppSpd = primaryWild.stats?.speed || 100;
    const mySpd = s.speed || 90;
    if (mySpd >= oppSpd) score += 18 + Math.min(12, (mySpd - oppSpd) * 0.2);
    else score -= Math.min(14, (oppSpd - mySpd) * 0.2);

    // 5. Gimmick & wide AoE bonus
    score += gimmickBonus(tag.special_mechanic) * 0.85;
    if (directHit.isWideSplash) score += 10;

    return {
      tag,
      primaryWild,
      score: Math.round(score),
      directHit,
      inFromPrimary,
      defMultPrimary,
      splashSeHits,
      otherBreakdown,
      fieldWeakCount,
      fieldResistCount,
      spdDiff: mySpd - oppSpd,
      quotaGroup: mech.quotaGroup || null
    };
  }

  // Pick 1 best card for each active wild slot (up to 3 slots; if <3 wilds entered, fill remaining slots with best general AoE counters)
  const laneTargets = [0, 1, 2].map(laneIdx => {
    const exact = wildList.find(w => w.idx === laneIdx);
    if (exact) return { laneIdx, wild: exact, isFallbackLane: false };
    const prio = wildList.find(w => w.isPriority) || wildList[0];
    return { laneIdx, wild: prio, isFallbackLane: true };
  });

  // Order selection so priority catch slot gets first pick of tags & gimmick quota!
  const pickOrder = [...laneTargets].sort((a, b) => (b.wild.isPriority ? 1 : 0) - (a.wild.isPriority ? 1 : 0));
  const usedCodes = new Set();
  const usedPokemonNames = new Set();
  const usedQuotas = new Set();
  const chosenByLane = {};

  for (const lt of pickOrder) {
    const scored = candidates
      .filter(t => !usedCodes.has(t.code))
      .map(t => {
        const base = scoreTagForLane(t, lt.wild);
        let adj = base.score;
        if (base.quotaGroup && usedQuotas.has(base.quotaGroup)) adj -= 24; // avoid duplicate Dynamax/Z-Move/Mega quota
        if (usedPokemonNames.has(t.name)) adj -= 18; // prefer diverse species
        return { ...base, adjScore: adj, laneIdx: lt.laneIdx, isFallbackLane: lt.isFallbackLane };
      })
      .sort((a, b) => b.adjScore - a.adjScore);

    if (scored.length) {
      const best = scored[0];
      chosenByLane[lt.laneIdx] = best;
      usedCodes.add(best.tag.code);
      usedPokemonNames.add(best.tag.name);
      if (best.quotaGroup) usedQuotas.add(best.quotaGroup);
    }
  }

  const teamSlots = [0, 1, 2].map(i => chosenByLane[i]).filter(Boolean);

  // Overall ranked pool against the whole 3-opponent field (for filtering by Recommended Types!)
  const anchorWild = wildList.find(w => w.isPriority) || wildList[0];
  const poolScored = candidates
    .map(t => {
      // Evaluate across all wilds and pick the wild it counters hardest as its best matchup
      let bestEval = null;
      for (const w of wildList) {
        const ev = scoreTagForLane(t, w);
        const weighted = ev.score + (w.isPriority && ev.directHit.bestMult >= 2 ? 18 : 0);
        if (!bestEval || weighted > bestEval.weightedScore) {
          bestEval = { ...ev, weightedScore: weighted };
        }
      }
      return bestEval || scoreTagForLane(t, anchorWild);
    })
    .sort((a, b) => b.weightedScore - a.weightedScore);

  return { teamSlots, poolScored };
}

function renderBcWildSlots() {
  const wrap = document.getElementById("bcWildSlotsGrid");
  if (!wrap) return;

  wrap.innerHTML = [0, 1, 2].map(idx => {
    const resolved = resolveBcWildEntry(bcWildSlots[idx], idx);
    const isPrio = Boolean(bcPriorityCatch[idx]);

    if (!resolved) {
      const typeOpts = `<option value="">-- Chọn Hệ 1 --</option>` + TYPES.map(tp => `<option value="${tp}">${tp} (${VI[tp]})</option>`).join("");
      const type2Opts = `<option value="">(Không có Hệ 2)</option>` + TYPES.map(tp => `<option value="${tp}">${tp} (${VI[tp]})</option>`).join("");
      return `
        <div class="slot-picker-card empty-slot" data-bc-slot="${idx}">
          <div class="slot-top-bar">
            <span class="code-chip" style="color:var(--accent);">${BC_SLOT_TITLES[idx]}</span>
            <button type="button" class="mini-btn ${isPrio ? 'primary' : ''}" data-bc-prio="${idx}" title="Đánh dấu Pokémon bạn muốn ưu tiên bắt nhất">
              ${isPrio ? "⭐ Mục tiêu bắt" : "☆ Ưu tiên bắt"}
            </button>
          </div>
          <div class="search-box-wrap">
            <input type="text" class="slot-search-inp" data-bc-search="${idx}" autocomplete="off" placeholder="Gõ tên / mã Pokémon xuất hiện #${idx + 1}..." />
            <div class="slot-dropdown" data-bc-dd="${idx}"></div>
          </div>
          <div style="font-size:0.74rem; color:var(--muted); margin-top:2px;">
            ⚡ Hoặc <strong>chọn nhanh theo Hệ</strong> nếu chỉ nhìn thấy icon hệ trên máy:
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
          <span class="code-chip" style="color:${isPrio ? 'var(--gold)' : 'var(--accent)'};">${BC_SLOT_TITLES[idx]}</span>
          <div style="display:flex; gap:4px; align-items:center;">
            <button type="button" class="mini-btn ${isPrio ? 'primary' : ''}" data-bc-prio="${idx}" style="${isPrio ? 'background:linear-gradient(135deg,#f59e0b,#d97706);' : ''}" title="Ưu tiên khắc hệ & làm đầy thanh bắt Pokémon này">
              ${isPrio ? "⭐ Muốn bắt" : "☆ Muốn bắt"}
            </button>
            ${!resolved.isCustomType ? `<button type="button" class="mini-btn" data-bc-info="${t.code}" title="Xem hồ sơ chi tiết">🔍</button>` : ""}
            <button type="button" class="mini-btn" data-bc-clear="${idx}" title="Xóa ô này để chọn lại">✕</button>
          </div>
        </div>

        <div class="search-box-wrap">
          <input type="text" class="slot-search-inp" data-bc-search="${idx}" autocomplete="off" value="[${resolved.code}] ${resolved.name}${resolved.form ? ' (' + resolved.form + ')' : ''}" placeholder="Đổi Pokémon khác..." />
          <div class="slot-dropdown" data-bc-dd="${idx}"></div>
        </div>

        <div class="card-art-row">
          <div class="card-art-wrap" style="width:58px; height:58px;">
            ${resolved.isCustomType ? `<div style="font-size:1.5rem;">🎯</div>` : pokeImgTag(t)}
          </div>
          <div style="min-width:0; flex:1;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
              <strong style="font-size:0.98rem;">${resolved.name}</strong>
              <span class="pe-badge" style="font-size:0.73rem; padding:2px 7px;">⚡SPD ${s.speed ?? "?"} • PE ${s.poke_energy ?? "?"}</span>
            </div>
            <div style="font-size:0.72rem; color:var(--muted); margin:2px 0 5px;">${resolved.grade} • ${shortenBcSeason(resolved.season)}</div>
            <div style="display:flex; flex-wrap:wrap; gap:4px;">${resolved.types.map(typeBadge).join("")}</div>
          </div>
        </div>

        <div style="font-size:0.77rem;">
          Đòn địch: <strong>${resolved.moveName}</strong> ${miniTypeBadge(resolved.moveType)}
        </div>

        <div class="type-matchup-box">
          ${w4.length ? `<div><strong style="color:#ef4444;">🔥 Sợ x4:</strong> ${w4.map(tp => miniTypeBadge(tp)).join(" ")}</div>` : ""}
          <div><strong style="color:#f59e0b;">⚡ Sợ x2:</strong> ${w2.map(tp => miniTypeBadge(tp)).join(" ") || "Không có"}</div>
        </div>
      </div>
    `;
  }).join("");

  // Bind priority, detail, clear, quick-type, and autocomplete events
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

function shortenBcSeason(season) {
  if (!season) return "";
  return season
    .replace("Stardust Version ", "Stardust V")
    .replace("Galaxy Version ", "Galaxy V")
    .replace(/\s*\(.+\)$/, "");
}

function formatBcMultChip(mult, labelPrefix) {
  if (mult >= 4) return `<span class="bc-target-chip x4">${labelPrefix}: <strong>x4 🔥</strong></span>`;
  if (mult >= 2) return `<span class="bc-target-chip x2">${labelPrefix}: <strong>x2 ⚡</strong></span>`;
  if (mult === 0) return `<span class="bc-target-chip bad">${labelPrefix}: <strong>x0 🚫</strong></span>`;
  if (mult < 1) return `<span class="bc-target-chip resist">${labelPrefix}: <strong>x${mult}</strong></span>`;
  return `<span class="bc-target-chip neu">${labelPrefix}: x1</span>`;
}

function renderBcAnalysisAndTeam() {
  const typeArea = document.getElementById("bcTypePriorityArea");
  const teamArea = document.getElementById("bcRecommendedTeamArea");
  if (!typeArea || !teamArea) return;

  const wildList = getActiveBcWildList();
  if (!wildList.length) {
    typeArea.innerHTML = `
      <div class="panel" style="text-align:center; color:var(--muted); padding:24px;">
        👆 Hãy chọn ít nhất <strong>1 đến 3 Pokémon xuất hiện trên máy</strong> (hoặc chọn nhanh theo Hệ) ở khung trên để nhận gợi ý Hệ ưu tiên và Đội hình 3 thẻ ra trận!
      </div>
    `;
    teamArea.innerHTML = "";
    return;
  }

  const nWild = wildList.length;
  const { atkRankings, bodyRankings, dangerTypes } = analyzeBcTypePriorities(wildList);
  const topAtk = atkRankings.filter(r => r.seCount > 0).slice(0, 6);
  const topBody = bodyRankings.filter(b => b.totalRoleScore > 0).slice(0, 6);

  // Shared move types that hit >=2 wild Pokémon for Super Effective
  const sharedAtkTypes = atkRankings.filter(r => r.seCount >= Math.min(2, nWild));

  const { allowedSet, labelVi: seasonCapLabel } = getBcAllowedSeasons(wildList);
  const minStars = parseInt(document.getElementById("bcMinStarsSel")?.value || "5", 10);

  // Render Section 2: Type Priority Analysis (Offensive Move Types + Defensive/Dual-Role Body Types + Danger Types)
  typeArea.innerHTML = `
    <div class="panel">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
        <div>
          <span class="step-badge">BƯỚC 2 • GỢI Ý HỆ ƯU TIÊN</span>
          <strong style="font-size:1.05rem; margin-left:8px;">🧭 Các Hệ Nên Ưu Tiên Đưa Ra Trận Để Tối Đa Lợi Thế Tương Khắc (${nWild} Địch)</strong>
        </div>
        <span class="hint-click">Chạm vào hệ bất kỳ để lọc nhanh thẻ bên dưới</span>
      </div>

      ${sharedAtkTypes.length && nWild >= 2 ? `
        <div class="reward-banner" style="margin-top:0; margin-bottom:14px; line-height:1.5;">
          🌟 <strong>Hệ Giao Thoa Đánh Lan Nhiều Địch Cùng Lúc (Làm đầy nhiều Thanh Bắt nhất):</strong>
          ${sharedAtkTypes.slice(0, 4).map(r => `${miniTypeBadge(r.type)} <strong>(Khắc ${r.seCount}/${nWild} địch${r.x4Count ? `, có x4!` : ""})</strong>`).join(" • ")}
        </div>
      ` : ""}

      <div class="analysis-grid" style="margin-bottom:12px;">
        <!-- OFFENSIVE MOVE TYPE PRIORITY -->
        <div class="bc-priority-box">
          <h4 style="font-size:0.9rem; color:var(--green); margin-bottom:6px;">⚔️ 1. Hệ CHIÊU TẤN CÔNG Nên Ưu Tiên Nhất</h4>
          <p style="font-size:0.75rem; color:var(--muted); margin-bottom:10px;">
            Ưu tiên thẻ có <strong>chiêu thức thuộc các hệ này</strong> để gây x2/x4 trực diện và đánh lan AoE làm đầy nhanh Thanh Bắt (Catch Gauge):
          </p>
          <div style="display:grid; gap:8px;">
            ${topAtk.map((r, idx) => {
              const filterKey = `ATK:${r.type}`;
              const isAct = bcSelectedTypeFilter === filterKey;
              const verdict = r.seCount === nWild && nWild >= 2
                ? `🔥 Khắc toàn bộ ${r.seCount}/${nWild} địch!`
                : r.seCount >= 2
                  ? `⚡ Khắc ${r.seCount}/${nWild} địch${r.resistCount === 0 && r.immuneCount === 0 ? " • Không bị kháng" : ""}`
                  : r.x4Count > 0
                    ? `🎯 Khắc chí mạng x4!`
                    : `✅ Khắc ${r.seCount}/${nWild} địch`;
              return `
                <div class="bc-type-row ${isAct ? 'active' : ''}" data-bc-filter="${filterKey}">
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
          <h4 style="font-size:0.9rem; color:var(--accent); margin-bottom:6px;">🛡️ 2. Hệ POKÉMON CỦA TA Nên Chọn (Kháng Thủ + STAB Công)</h4>
          <p style="font-size:0.75rem; color:var(--muted); margin-bottom:10px;">
            Ưu tiên mang Pokémon mang <strong>hệ thân này</strong> để vừa <strong>kháng/miễn nhiễm đòn đánh của ${nWild} địch</strong> (trụ sân bền), vừa hưởng <strong>×1.20 STAB</strong> khi phản công:
          </p>
          <div style="display:grid; gap:8px;">
            ${topBody.map((b, idx) => {
              const filterKey = `BODY:${b.type}`;
              const isAct = bcSelectedTypeFilter === filterKey;
              const roleNotes = [];
              if (b.stabSeCount > 0) roleNotes.push(`<span style="color:var(--green); font-weight:700;">⚔️ STAB khắc ${b.stabSeCount}/${nWild} địch</span>`);
              if (b.safeCount > 0) roleNotes.push(`<span style="color:var(--accent); font-weight:700;">🛡️ Kháng/Miễn ${b.safeCount}/${nWild} địch</span>`);
              if (b.weakInCount === 0) roleNotes.push(`<span style="color:var(--muted);">✅ Không sợ đòn địch nào</span>`);
              else roleNotes.push(`<span style="color:#f59e0b;">⚠️ Cẩn thận ${b.weakInCount} đòn x2</span>`);

              return `
                <div class="bc-type-row ${isAct ? 'active' : ''}" data-bc-filter="${filterKey}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
                    <div style="display:flex; align-items:center; gap:6px;">
                      <span class="code-chip">#${idx + 1}</span>
                      ${typeBadge(b.type)}
                    </div>
                    <span style="font-size:0.72rem; color:var(--muted); font-weight:700;">Điểm lợi thế: +${b.totalRoleScore}</span>
                  </div>
                  <div style="font-size:0.74rem; margin-top:5px; display:flex; flex-wrap:wrap; gap:8px;">
                    ${roleNotes.join(" • ")}
                  </div>
                  <div style="display:flex; flex-wrap:wrap; gap:4px; margin-top:5px;">
                    ${b.incomingDetails.map(inc => {
                      const lbl = `Đòn #${inc.idx + 1} (${inc.atkTypes.join("/")})`;
                      if (inc.mult === 0) return `<span class="bc-target-chip x2">${lbl}: <strong>x0 Miễn nhiễm</strong></span>`;
                      if (inc.mult <= 0.5) return `<span class="bc-target-chip x2">${lbl}: <strong>x${inc.mult} Kháng</strong></span>`;
                      if (inc.mult >= 2) return `<span class="bc-target-chip bad">${lbl}: <strong>x${inc.mult} Đau!</strong></span>`;
                      return `<span class="bc-target-chip neu">${lbl}: x1</span>`;
                    }).join("")}
                  </div>
                </div>
              `;
            }).join("")}
          </div>

          ${dangerTypes.length ? `
            <div style="margin-top:10px; padding:9px 11px; border-radius:10px; background:var(--eff-warn-bg); border:1px solid rgba(239,68,68,0.35); font-size:0.76rem; line-height:1.45;">
              <strong style="color:var(--eff-warn-txt);">⛔ Hệ Pokémon CẦN TRÁNH Mang Ra Trận (Dễ bị địch bắn hạ sớm):</strong>
              <div style="display:flex; flex-wrap:wrap; gap:5px; margin-top:5px;">
                ${dangerTypes.map(d => `${miniTypeBadge(d.type, ` (Bị ${d.weakInCount}/${nWild} địch khắc)`)}`).join(" ")}
              </div>
            </div>
          ` : ""}
        </div>
      </div>
    </div>
  `;

  // Render Section 3: Recommended 3-Card Lineup + Filterable Priority Pool
  const { teamSlots, poolScored } = buildBcRecommendedTeamAndPool(wildList, allowedSet, minStars);
  const totalTeamPe = teamSlots.reduce((acc, s) => acc + (s.tag.stats.poke_energy || 0), 0);

  let filteredPool = poolScored;
  let activeFilterTitle = "Tất cả Hệ ưu tiên";
  if (bcSelectedTypeFilter.startsWith("ATK:")) {
    const tp = bcSelectedTypeFilter.slice(4);
    activeFilterTitle = `Thẻ có Chiêu hệ ${tp} (${VI[tp] || tp})`;
    filteredPool = poolScored.filter(item => {
      const m = parseSpecialMechanic(item.tag);
      return item.tag.move_type === tp || m.secondaryMoveType === tp;
    });
  } else if (bcSelectedTypeFilter.startsWith("BODY:")) {
    const tp = bcSelectedTypeFilter.slice(5);
    activeFilterTitle = `Pokémon mang Hệ ${tp} (${VI[tp] || tp})`;
    filteredPool = poolScored.filter(item => item.tag.types.includes(tp));
  }

  const filterPillsHtml = [
    `<button type="button" class="skill-sort-pill ${bcSelectedTypeFilter === 'ALL' ? 'active' : ''}" data-bc-pill="ALL">🌟 Tất cả gợi ý mạnh nhất</button>`,
    ...topAtk.slice(0, 4).map(r => `<button type="button" class="skill-sort-pill ${bcSelectedTypeFilter === 'ATK:' + r.type ? 'active' : ''}" data-bc-pill="ATK:${r.type}">⚔️ Chiêu ${r.type} (${VI[r.type]})</button>`),
    ...topBody.slice(0, 3).map(b => `<button type="button" class="skill-sort-pill ${bcSelectedTypeFilter === 'BODY:' + b.type ? 'active' : ''}" data-bc-pill="BODY:${b.type}">🛡️ Hệ ${b.type} (${VI[b.type]})</button>`)
  ].join("");

  teamArea.innerHTML = `
    <div class="panel">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
        <div>
          <span class="step-badge">BƯỚC 3 • ĐỘI HÌNH 3 THẺ KHUYÊN DÙNG</span>
          <strong style="font-size:1.05rem; margin-left:8px;">🏆 Gợi Ý 3 Thẻ Đặt Lên 3 Làn Máy (${seasonCapLabel})</strong>
        </div>
        <span class="pe-badge">Tổng 3 thẻ: PE ${totalTeamPe}</span>
      </div>

      <div class="grid-row-3" style="margin-bottom:18px;">
        ${teamSlots.map((item, idx) => renderBcRecommendedCard(item, idx + 1, true)).join("") || `<div style="color:var(--muted); font-size:0.85rem;">Không có thẻ phù hợp trong giới hạn mùa/sao đang chọn.</div>`}
      </div>

      <div style="border-top:1px solid var(--border); padding-top:14px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <strong style="font-size:0.96rem;">📋 Lựa Chọn Thẻ Thay Thế Trong Hộp Thẻ Của Bạn (${activeFilterTitle})</strong>
          <span class="hint-click">Nhấn vào thẻ bất kỳ để mở hồ sơ chi tiết</span>
        </div>
        <div class="skill-sort-bar" style="margin-bottom:12px;">
          ${filterPillsHtml}
        </div>
        <div class="cards-grid">
          ${filteredPool.slice(0, 9).map((item, idx) => renderBcRecommendedCard(item, idx + 1, false)).join("") || `<div style="color:var(--muted); font-size:0.84rem; padding:10px 0;">Không có thẻ nào thuộc bộ lọc "${activeFilterTitle}" trong giới hạn mùa hiện tại.</div>`}
        </div>
      </div>
    </div>
  `;

  // Bind clicks on type priority rows & filter pills & cards
  typeArea.querySelectorAll("[data-bc-filter]").forEach(row => {
    row.onclick = () => {
      const fk = row.dataset.bcFilter;
      bcSelectedTypeFilter = (bcSelectedTypeFilter === fk) ? "ALL" : fk;
      renderBcAnalysisAndTeam();
    };
  });

  teamArea.querySelectorAll("[data-bc-pill]").forEach(btn => {
    btn.onclick = () => {
      bcSelectedTypeFilter = btn.dataset.bcPill;
      renderBcAnalysisAndTeam();
    };
  });

  teamArea.querySelectorAll("[data-bc-detail]").forEach(card => {
    card.onclick = () => openPokemonDetail(card.dataset.bcDetail);
  });
}

function renderBcRecommendedCard(item, rankNum, isLaneSlot) {
  const c = item.tag;
  const s = c.stats;
  const mech = parseSpecialMechanic(c);
  const pw = item.primaryWild;
  const dh = item.directHit;
  const defLabel = item.defMultPrimary === 0
    ? "Miễn nhiễm x0"
    : item.defMultPrimary < 1
      ? `Kháng x${item.defMultPrimary}`
      : item.defMultPrimary > 1
        ? `Bị khắc x${item.defMultPrimary}`
        : "Nhận x1";
  const defCls = item.defMultPrimary < 1 ? "eff-good" : (item.defMultPrimary > 1 ? "eff-warn" : "eff-neutral");

  const splashSummary = item.otherBreakdown.length
    ? item.otherBreakdown.map(ob => `#${ob.wild.idx + 1} ${ob.wild.name.split(" ")[0]}: -${ob.hit.totalDmg} HP (x${ob.hit.bestMult})`).join(" • ")
    : "";

  const spdBadge = item.spdDiff >= 0
    ? `<span style="color:var(--green); font-weight:800;">🟦 Nhanh hơn +${item.spdDiff} SPD</span>`
    : `<span style="color:#f59e0b; font-weight:700;">🟥 Chậm hơn ${item.spdDiff} SPD</span>`;

  return `
    <div class="tag-card ${isLaneSlot ? 'rank-top' : ''}" data-bc-detail="${c.code}">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
        <span class="rank-ribbon">
          ${isLaneSlot ? `🎯 Đặt Làn #${item.laneIdx + 1} • Đấu #${pw.idx + 1}${pw.isPriority ? "⭐" : ""} ${pw.name.split(" ")[0]}` : `Gợi ý #${rankNum} • Khắc #${pw.idx + 1} ${pw.name.split(" ")[0]}`}
        </span>
        <span class="pe-badge">PE ${s.poke_energy ?? "—"}</span>
      </div>

      <div class="card-art-row">
        <div class="card-art-wrap">${pokeImgTag(c)}</div>
        <div style="min-width:0; flex:1;">
          <div>
            <span class="code-chip">${c.code}</span>
            <strong style="font-size:1.02rem; margin-left:4px;">${c.name}</strong>${c.form ? ` <small style="color:var(--muted)">(${c.form})</small>` : ""}
          </div>
          <div style="font-size:0.73rem; color:var(--muted); margin:2px 0 5px;">${c.grade_category} • ${shortenBcSeason(c.season)}</div>
          <div style="display:flex; flex-wrap:wrap; gap:4px;">${c.types.map(typeBadge).join("")}</div>
        </div>
      </div>

      <div style="font-size:0.81rem;">
        Chiêu: <strong>${c.move_name || "—"}</strong> ${miniTypeBadge(c.move_type)}
        ${renderSkillCompactMetaLine(c.move_name, c)}
        ${mech.secondaryMoveType ? `<div style="margin-top:3px; font-size:0.75rem;">➕ Bồi: <strong>${mech.secondaryMoveName}</strong> ${miniTypeBadge(mech.secondaryMoveType)}</div>` : ""}
      </div>

      ${c.special_mechanic && c.special_mechanic !== "None" ? `<div class="mechanic-line">✨ ${c.special_mechanic}</div>` : ""}

      <div style="display:grid; gap:4px; font-size:0.75rem;">
        <div class="eff-good" style="padding:5px 8px; border-radius:8px; background:var(--eff-good-bg); color:var(--eff-good-txt); font-weight:700;">
          ⚔️ Đánh #${pw.idx + 1} ${pw.name.split(" ")[0]}: -${dh.totalDmg} HP (${dh.pctOfDefHp}% máu • x${dh.bestMult})
        </div>
        ${splashSummary ? `<div style="padding:4px 8px; border-radius:8px; background:var(--bg-sub); color:var(--text); font-size:0.72rem;">🌊 Đánh lan sang địch cạnh: <strong>${splashSummary}</strong></div>` : ""}
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap; padding:3px 2px;">
          <span class="${defCls}" style="font-weight:700;">🛡️ Thủ trước #${pw.idx + 1}: ${defLabel} (${item.fieldResistCount} kháng / ${item.fieldWeakCount} yếu)</span>
          ${spdBadge}
        </div>
      </div>

      <div class="stat-bars" style="margin-top:4px;">
        <div class="stat-box"><span>HP</span><strong>${s.hp ?? "—"}</strong></div>
        <div class="stat-box"><span>ATK</span><strong>${s.atk ?? "—"}</strong></div>
        <div class="stat-box"><span>DEF</span><strong>${s.def ?? "—"}</strong></div>
        <div class="stat-box"><span>SP.A</span><strong>${s.sp_atk ?? "—"}</strong></div>
        <div class="stat-box"><span>SP.D</span><strong>${s.sp_def ?? "—"}</strong></div>
        <div class="stat-box" style="border-color:var(--accent);"><span>⚡SPD</span><strong style="color:var(--green);">${s.speed ?? "—"}</strong></div>
      </div>
    </div>
  `;
}

function loadBcPresetById(presetId) {
  const p = BC_PRESETS.find(x => x.id === presetId);
  if (!p) return;
  bcWildSlots = p.codes.map(c => (c && TAG_BY_CODE[c]) ? { kind: "tag", code: c } : null);
  bcPriorityCatch = [...p.priorityMask];
  bcSelectedTypeFilter = "ALL";
  renderBattleCatchAll();
}

function renderBattleCatchAll() {
  renderBcWildSlots();
  renderBcAnalysisAndTeam();
}

function initBattleCatchTab() {
  const presetSel = document.getElementById("bcPresetSel");
  const seasonCapSel = document.getElementById("bcSeasonCapSel");
  const minStarsSel = document.getElementById("bcMinStarsSel");
  const clearAllBtn = document.getElementById("bcClearAllBtn");

  if (presetSel) {
    presetSel.innerHTML = BC_PRESETS.map(p => `<option value="${p.id}">${p.label}</option>`).join("");
    presetSel.addEventListener("change", () => loadBcPresetById(presetSel.value));
  }

  if (seasonCapSel) {
    seasonCapSel.addEventListener("change", () => renderBcAnalysisAndTeam());
  }
  if (minStarsSel) {
    minStarsSel.addEventListener("change", () => renderBcAnalysisAndTeam());
  }
  if (clearAllBtn) {
    clearAllBtn.addEventListener("click", () => {
      bcWildSlots = [null, null, null];
      bcPriorityCatch = [false, true, false];
      bcSelectedTypeFilter = "ALL";
      renderBattleCatchAll();
    });
  }

  renderBattleCatchAll();
}
