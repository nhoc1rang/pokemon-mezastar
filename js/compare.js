/* ==========================================================================
   compare.js — Tab ⚖️ So Sánh 2–3 Pokémon (Side-by-Side Tag Comparison)
   Supports comparing 2 or 3 Pokémon tags across Stats, PE, Moves, Accuracy,
   Critical Rate, Special Mechanics / Z-Move inputs, Defenses & Head-to-Head.
   ========================================================================== */

let compareCodes = ["2-4-001", "2-4-002", "2-4-009"]; // Default sample: Primal Kyogre vs Primal Groudon vs Garchomp
let compareMobilePickerOpen = false;

const COMPARE_PRESETS = [
  {
    id: "gv4_legends",
    labelVi: "[Galaxy V4] Primal Kyogre vs Primal Groudon vs Garchomp",
    labelEn: "[Galaxy V4] Primal Kyogre vs Primal Groudon vs Garchomp",
    codes: ["2-4-001", "2-4-002", "2-4-009"]
  },
  {
    id: "necrozma_trio",
    labelVi: "[Promo & Galaxy V4] P-043 Necrozma vs Lunala vs Solgaleo",
    labelEn: "[Promo & Galaxy V4] P-043 Necrozma vs Lunala vs Solgaleo",
    codes: ["P-043", "2-4-007", "2-4-006"]
  },
  {
    id: "gv4_kanto",
    labelVi: "[Galaxy V4 G-Max] Venusaur vs Charizard vs Blastoise",
    labelEn: "[Galaxy V4 G-Max] Venusaur vs Charizard vs Blastoise",
    codes: ["2-4-003", "2-4-004", "2-4-005"]
  },
  {
    id: "dragons_6star",
    labelVi: "[6★ Dragon] Rayquaza (2-2-007) vs Baxcalibur (2-4-010) vs Eternatus (2-3-002)",
    labelEn: "[6★ Dragon] Rayquaza (2-2-007) vs Baxcalibur (2-4-010) vs Eternatus (2-3-002)",
    codes: ["2-2-007", "2-4-010", "2-3-002"]
  }
];

function addTagToCompare(code) {
  if (!TAG_BY_CODE[code]) return;
  const existingIdx = compareCodes.indexOf(code);
  if (existingIdx === -1) {
    const emptyIdx = compareCodes.findIndex(c => !c || !TAG_BY_CODE[c]);
    if (emptyIdx >= 0) compareCodes[emptyIdx] = code;
    else compareCodes[2] = code;
  }
  if (typeof closeModal === "function") closeModal();
  if (typeof switchTab === "function") switchTab("compareTab");
  renderCompareAll();
  if (typeof window !== "undefined" && window.scrollTo) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function renderCompareMobilePickerBar() {
  const bar = document.getElementById("compareMobilePickerBar");
  const grid = document.getElementById("compareSlotsGrid");
  if (!bar || !grid) return;
  const en = typeof isEn === "function" && isEn();
  const active = compareCodes.map((c, idx) => ({ idx, tag: c ? TAG_BY_CODE[c] : null })).filter(x => x.tag);
  const autoOpen = active.length < 2 ? true : compareMobilePickerOpen;
  grid.classList.toggle("cmp-mobile-collapsed", !autoOpen);

  bar.innerHTML = `
    <div class="cmp-mobile-bar-head">
      <button type="button" class="dex-filter-toggle-btn" id="cmpMobileToggleBtn" aria-expanded="${autoOpen ? "true" : "false"}" style="flex:1; justify-content:space-between;">
        <span>🎛️ ${en ? `Select Pokémon (${active.length}/3)` : `Chọn Pokémon (${active.length}/3)`}</span>
        <span>${autoOpen ? (en ? "Hide ▴" : "Thu gọn ▴") : (en ? "Change ▾" : "Đổi thẻ ▾")}</span>
      </button>
    </div>
    ${!autoOpen && active.length ? `
      <div class="cmp-mobile-selected-strip">
        ${active.map(({ idx, tag }) => `
          <div class="cmp-mini-pill" data-cmp-mini-open="${tag.code}">
            ${pokeImgTag(tag, "cmp-mini-img")}
            <div style="min-width:0; flex:1;">
              <div style="font-weight:800; font-size:0.78rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${idx + 1}. ${tag.name}</div>
              <div style="font-size:0.67rem; color:var(--gold); font-weight:700;">PE ${tag.stats?.poke_energy ?? "—"}</div>
            </div>
            <button type="button" class="cmp-mini-x" data-cmp-mini-clear="${idx}" aria-label="${en ? "Remove" : "Xóa"}">✕</button>
          </div>
        `).join("")}
      </div>
    ` : ""}
  `;

  const tBtn = document.getElementById("cmpMobileToggleBtn");
  if (tBtn) {
    tBtn.onclick = () => {
      compareMobilePickerOpen = !autoOpen;
      renderCompareMobilePickerBar();
    };
  }
  bar.querySelectorAll("[data-cmp-mini-clear]").forEach(btn => {
    btn.onclick = e => {
      e.stopPropagation();
      const idx = parseInt(btn.dataset.cmpMiniClear, 10);
      compareCodes[idx] = "";
      compareMobilePickerOpen = true;
      renderCompareAll();
    };
  });
  bar.querySelectorAll("[data-cmp-mini-open]").forEach(el => {
    el.onclick = () => openPokemonDetail(el.dataset.cmpMiniOpen);
  });
}

function renderCompareSlots() {
  renderCompareMobilePickerBar();
  const wrap = document.getElementById("compareSlotsGrid");
  if (!wrap) return;
  const en = typeof isEn === "function" && isEn();

  wrap.innerHTML = [0, 1, 2].map(idx => {
    const code = compareCodes[idx];
    const t = code ? TAG_BY_CODE[code] : null;
    const slotLabel = en
      ? (idx === 2 ? `POKÉMON #3 (Optional)` : `POKÉMON #${idx + 1}`)
      : (idx === 2 ? `POKÉMON #3 (Tùy chọn)` : `POKÉMON #${idx + 1}`);

    if (!t) {
      return `
        <div class="slot-picker-card empty-slot" data-cmp-slot="${idx}">
          <div class="slot-top-bar">
            <span class="code-chip" style="color:var(--accent);">${slotLabel}</span>
          </div>
          <div class="search-box-wrap">
            <input type="text" class="slot-search-inp" data-cmp-search="${idx}" autocomplete="off"
              placeholder="${en ? `Search Pokémon #${idx + 1} (name or code)...` : `Gõ tên hoặc mã Pokémon #${idx + 1}...`}" />
            <div class="slot-dropdown" data-cmp-dd="${idx}"></div>
          </div>
          <div style="font-size:0.76rem; color:var(--muted);">
            ${en ? "Pick 2 or 3 Pokémon tags to compare stats, moves, mechanics & matchups." : "Chọn 2 hoặc 3 thẻ Pokémon để so sánh chỉ số, chiêu thức & cơ chế."}
          </div>
        </div>
      `;
    }

    const s = t.stats || {};
    return `
      <div class="slot-picker-card" data-cmp-slot="${idx}">
        <div class="slot-top-bar">
          <span class="code-chip" style="color:var(--accent);">${slotLabel}</span>
          <div style="display:flex; gap:4px; align-items:center;">
            <button type="button" class="mini-btn" data-cmp-info="${t.code}" title="${en ? "View full profile" : "Xem hồ sơ chi tiết"}">🔍</button>
            <button type="button" class="mini-btn" data-cmp-clear="${idx}" title="${en ? "Clear slot" : "Xóa ô này"}">✕</button>
          </div>
        </div>
        <div class="search-box-wrap">
          <input type="text" class="slot-search-inp" data-cmp-search="${idx}" autocomplete="off"
            value="[${t.code}] ${t.name}${t.form ? ` (${t.form})` : ""}"
            placeholder="${en ? "Change Pokémon..." : "Đổi Pokémon khác..."}" />
          <div class="slot-dropdown" data-cmp-dd="${idx}"></div>
        </div>
        <div class="card-art-row">
          <div class="card-art-wrap" style="width:56px; height:56px;">${pokeImgTag(t)}</div>
          <div style="min-width:0; flex:1;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
              <strong style="font-size:0.96rem;">${t.name}${t.form ? ` <small style="color:var(--muted);">(${t.form})</small>` : ""}</strong>
              <span class="pe-badge" style="font-size:0.72rem; padding:2px 7px;">PE ${s.poke_energy ?? "—"}</span>
            </div>
            <div style="font-size:0.71rem; color:var(--muted); margin:2px 0 5px;">${t.grade_category} • ${t.season}</div>
            <div style="display:flex; flex-wrap:wrap; gap:4px;">${t.types.map(typeBadge).join("")}</div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  wrap.querySelectorAll("[data-cmp-info]").forEach(btn => {
    btn.onclick = () => openPokemonDetail(btn.dataset.cmpInfo);
  });
  wrap.querySelectorAll("[data-cmp-clear]").forEach(btn => {
    btn.onclick = () => {
      const i = parseInt(btn.dataset.cmpClear, 10);
      compareCodes[i] = "";
      renderCompareAll();
    };
  });

  wrap.querySelectorAll("[data-cmp-search]").forEach(inp => {
    const i = parseInt(inp.dataset.cmpSearch, 10);
    const dd = wrap.querySelector(`[data-cmp-dd="${i}"]`);

    const showSuggestions = (queryText) => {
      const q = queryText.trim().toLowerCase();
      let matches = [...TAGS];
      matches.sort((a, b) => (b.stars || 0) - (a.stars || 0) || (b.stats.poke_energy || 0) - (a.stats.poke_energy || 0));
      if (q) {
        matches = matches.filter(t => {
          const hay = `${t.code} ${t.name} ${t.form || ""} ${t.season} ${t.types.join(" ")} ${t.move_name || ""}`.toLowerCase();
          return hay.includes(q);
        });
      } else {
        matches = matches.filter(t => (t.stars || 0) >= 5 || t.code.startsWith("P-"));
      }
      const top = matches.slice(0, 24);
      if (!top.length) {
        dd.innerHTML = `<div style="padding:10px; font-size:0.8rem; color:var(--muted);">${en ? `No match for "${queryText}".` : `Không tìm thấy "${queryText}".`}</div>`;
      } else {
        dd.innerHTML = top.map(t => `
          <div class="suggest-item" data-cmp-pick="${t.code}">
            ${pokeImgTag(t)}
            <div class="suggest-meta">
              <div class="suggest-title"><span class="code-chip">${t.code}</span> ${t.name}${t.form ? ` (${t.form})` : ""}</div>
              <div class="suggest-sub">${t.grade_category} • ${t.season} • ${t.types.join("/")}</div>
            </div>
            <span class="pe-badge">PE ${t.stats.poke_energy ?? "?"}</span>
          </div>
        `).join("");
      }
      dd.classList.add("open");
      dd.querySelectorAll("[data-cmp-pick]").forEach(item => {
        item.onmousedown = e => {
          e.preventDefault();
          compareCodes[i] = item.dataset.cmpPick;
          dd.classList.remove("open");
          renderCompareAll();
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

function renderCompareTable() {
  const area = document.getElementById("compareResultArea");
  if (!area) return;
  const en = typeof isEn === "function" && isEn();

  const items = compareCodes
    .map((c, idx) => ({ idx, tag: c ? TAG_BY_CODE[c] : null }))
    .filter(x => x.tag);

  if (items.length < 2) {
    area.innerHTML = `
      <div class="panel" style="text-align:center; color:var(--muted); padding:26px;">
        ${en
          ? "👆 Select at least <strong>2 Pokémon</strong> above to view the side-by-side comparison!"
          : "👆 Hãy chọn ít nhất <strong>2 Pokémon</strong> ở trên để xem bảng so sánh chi tiết!"}
      </div>
    `;
    return;
  }

  const statDefs = [
    ["poke_energy", "PokéEne (PE)", 220, false],
    ["hp", "HP", 260, true],
    ["atk", "ATK", 240, true],
    ["def", "DEF", 240, true],
    ["sp_atk", "SP.A", 240, true],
    ["sp_def", "SP.D", 240, true],
    ["speed", "SPD", 200, true]
  ];

  const totals = items.map(({ tag }) => {
    const s = tag.stats || {};
    const vals = [s.hp, s.atk, s.def, s.sp_atk, s.sp_def, s.speed];
    return vals.every(v => typeof v === "number") ? vals.reduce((a, b) => a + b, 0) : null;
  });
  const validTotals = totals.filter(v => v !== null);
  const maxTotal = validTotals.length ? Math.max(...validTotals) : null;

  const moveProfiles = items.map(({ tag }) => tag.move_name ? getMoveSkillProfile(tag.move_name, tag) : null);
  const maxPower = Math.max(...moveProfiles.map(p => p ? p.power : -1));

  // Build Head-to-Head matchup summary
  const speedOrder = [...items]
    .filter(x => typeof x.tag.stats?.speed === "number")
    .sort((a, b) => b.tag.stats.speed - a.tag.stats.speed);

  const peOrder = [...items]
    .filter(x => typeof x.tag.stats?.poke_energy === "number")
    .sort((a, b) => a.tag.stats.poke_energy - b.tag.stats.poke_energy);

  const duelLines = [];
  for (let a = 0; a < items.length; a++) {
    for (let b = 0; b < items.length; b++) {
      if (a === b) continue;
      const att = items[a].tag;
      const def = items[b].tag;
      const ev = evalBestOffense(att, def.types);
      if (ev.bestMult >= 2) {
        duelLines.push(
          en
            ? `🔥 <strong>${att.name}</strong> (${att.code}) hits <strong>${def.name}</strong> (${def.code}) for <strong>${ev.bestMult}×</strong> with <em>${ev.bestMoveName}</em> (${ev.bestMoveType})`
            : `🔥 <strong>${att.name}</strong> (${att.code}) khắc <strong>${def.name}</strong> (${def.code}) mức <strong>x${ev.bestMult}</strong> bằng chiêu <em>${ev.bestMoveName}</em> (${ev.bestMoveType})`
        );
      }
    }
  }

  area.innerHTML = `
    <div class="panel">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
        <h3 style="margin:0; font-size:1.05rem;">⚖️ ${en ? `Side-by-Side Comparison (${items.length} Pokémon)` : `Bảng So Sánh Trực Tiếp (${items.length} Pokémon)`}</h3>
        <span class="hint-click">${en ? "👑 Highlights mark the highest value in each row" : "👑 Viền nổi bật đánh dấu chỉ số cao nhất mỗi hàng"}</span>
      </div>

      <div class="table-wrap">
        <table class="compare-table">
          <thead>
            <tr>
              <th style="min-width:140px;">${en ? "Attribute" : "Tiêu chí"}</th>
              ${items.map(({ tag }) => `
                <th style="min-width:200px; cursor:pointer;" data-cmp-open="${tag.code}">
                  <div style="display:flex; align-items:center; gap:9px;">
                    <div class="card-art-wrap" style="width:46px; height:46px; flex-shrink:0;">${pokeImgTag(tag)}</div>
                    <div style="text-align:left; min-width:0;">
                      <div><span class="code-chip" style="font-size:0.68rem; padding:1px 6px;">${tag.code}</span></div>
                      <div style="font-size:0.95rem; font-weight:800; margin-top:2px;">${tag.name}${tag.form ? ` <small style="color:var(--muted);">(${tag.form})</small>` : ""}</div>
                      <div style="font-size:0.7rem; color:var(--muted); font-weight:600;">${tag.grade_category} • ${tag.season}</div>
                    </div>
                  </div>
                </th>
              `).join("")}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>${en ? "Pokémon Types" : "Hệ Pokémon"}</strong></td>
              ${items.map(({ tag }) => `<td><div style="display:flex; flex-wrap:wrap; gap:4px;">${tag.types.map(typeBadge).join("")}</div></td>`).join("")}
            </tr>

            ${statDefs.map(([key, label, maxScale, isCombatStat]) => {
              const vals = items.map(({ tag }) => tag.stats?.[key] ?? null);
              const numeric = vals.filter(v => typeof v === "number");
              const bestVal = numeric.length ? Math.max(...numeric) : null;
              const minPeVal = key === "poke_energy" && numeric.length ? Math.min(...numeric) : null;
              return `
                <tr>
                  <td><strong>${label}</strong></td>
                  ${vals.map(v => {
                    const isBest = typeof v === "number" && bestVal !== null && v === bestVal && numeric.filter(x => x === bestVal).length < items.length;
                    const isLowestPe = key === "poke_energy" && typeof v === "number" && minPeVal !== null && v === minPeVal && numeric.filter(x => x === minPeVal).length < items.length;
                    const pct = typeof v === "number" ? Math.min(100, Math.round((v / maxScale) * 100)) : 0;
                    const barColor = key === "speed" ? "#10b981" : key === "poke_energy" ? "#fbbf24" : "#3b82f6";
                    return `
                      <td class="${isBest ? "compare-best-cell" : ""}">
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                          <strong style="font-size:0.95rem;">${v ?? "—"}</strong>
                          ${isBest ? `<span class="compare-win-pill">👑 ${en ? "Best" : "Cao nhất"}</span>` : ""}
                          ${isLowestPe ? `<span class="compare-lowpe-pill">💎 ${en ? "Low PE" : "PE thấp"}</span>` : ""}
                        </div>
                        ${isCombatStat || key === "poke_energy" ? `<div class="compare-bar-track"><div class="compare-bar-fill" style="width:${pct}%; background:${barColor};"></div></div>` : ""}
                      </td>
                    `;
                  }).join("")}
                </tr>
              `;
            }).join("")}

            <tr>
              <td><strong>${en ? "Total Stats (6 Stats)" : "Tổng 6 Chỉ Số"}</strong></td>
              ${totals.map(tot => {
                const isBest = tot !== null && maxTotal !== null && tot === maxTotal && validTotals.filter(x => x === maxTotal).length < items.length;
                return `
                  <td class="${isBest ? "compare-best-cell" : ""}">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                      <strong style="font-size:0.96rem;">${tot ?? "—"}</strong>
                      ${isBest ? `<span class="compare-win-pill">👑 ${en ? "Highest" : "Mạnh nhất"}</span>` : ""}
                    </div>
                  </td>
                `;
              }).join("")}
            </tr>

            <tr>
              <td><strong>${en ? "Attack Move & Power" : "Chiêu Thức & Uy Lực"}</strong></td>
              ${items.map(({ tag }, idx) => {
                const sp = moveProfiles[idx];
                const isBestPow = sp && sp.power === maxPower && moveProfiles.filter(p => p && p.power === maxPower).length < items.length;
                return `
                  <td class="${isBestPow ? "compare-best-cell" : ""}">
                    <div style="margin-bottom:4px;">
                      <strong>${tag.move_name || "—"}</strong> ${typeBadge(tag.move_type)}
                    </div>
                    ${sp ? `
                      <div style="font-size:0.74rem; color:var(--muted);">
                        ${en ? (sp.cat === "P" ? "Physical" : "Special") : sp.catVi} •
                        ${en ? "Power" : "Uy lực"}: <strong style="color:var(--text);">${sp.power}</strong>
                        ${isBestPow ? `<span class="compare-win-pill" style="margin-left:4px;">⚡ ${en ? "Top Power" : "Mạnh nhất"}</span>` : ""}
                      </div>
                      <div style="font-size:0.73rem; color:var(--muted); margin-top:2px;">
                        🎯 ${sp.accShort} • 💥 ${sp.critPct} • 🌊 ${en ? `Splash ${sp.splashPct}%` : `Lan ${sp.splashPct}%`}
                      </div>
                    ` : ""}
                  </td>
                `;
              }).join("")}
            </tr>

            <tr>
              <td><strong>${en ? "Special Mechanic" : "Tuyệt Kỹ / Cơ Chế"}</strong></td>
              ${items.map(({ tag }) => {
                const zProf = getTagZMoveProfile(tag);
                const spInfo = getTagSpecialSkillInfo(tag);
                if (zProf) {
                  return `<td>${renderCompactZMoveStrip(tag, true)}${renderSpecialSkillMetaLine(tag)}</td>`;
                }
                if (spInfo) {
                  return `<td><span class="mech-tag" style="font-size:0.73rem; padding:3px 8px;">✨ ${spInfo.label}</span>${renderSpecialSkillMetaLine(tag)}</td>`;
                }
                return `<td style="color:var(--muted); font-size:0.78rem;">${en ? "Standard attack" : "Đòn đánh tiêu chuẩn"}</td>`;
              }).join("")}
            </tr>

            <tr>
              <td><strong>${en ? "Weaknesses (4× / 2×)" : "Điểm Yếu (x4 / x2)"}</strong></td>
              ${items.map(({ tag }) => {
                const w4 = TYPES.filter(tp => calcMult(tp, tag.types) === 4);
                const w2 = TYPES.filter(tp => calcMult(tp, tag.types) === 2);
                const html = [
                  ...w4.map(tp => miniTypeBadge(tp, " 4×")),
                  ...w2.map(tp => miniTypeBadge(tp))
                ].join(" ");
                return `<td><div style="display:flex; flex-wrap:wrap; gap:4px;">${html || (en ? "None" : "Không có")}</div></td>`;
              }).join("")}
            </tr>

            <tr>
              <td><strong>${en ? "Resist / Immune" : "Kháng / Miễn Nhiễm"}</strong></td>
              ${items.map(({ tag }) => {
                const imm = TYPES.filter(tp => calcMult(tp, tag.types) === 0);
                const r4 = TYPES.filter(tp => calcMult(tp, tag.types) === 0.25);
                const r2 = TYPES.filter(tp => calcMult(tp, tag.types) === 0.5);
                const html = [
                  ...imm.map(tp => miniTypeBadge(tp, " 0×")),
                  ...r4.map(tp => miniTypeBadge(tp, " ¼")),
                  ...r2.map(tp => miniTypeBadge(tp))
                ].join(" ");
                return `<td><div style="display:flex; flex-wrap:wrap; gap:4px;">${html || (en ? "None" : "Không có")}</div></td>`;
              }).join("")}
            </tr>
          </tbody>
        </table>
      </div>

      <!-- MOBILE VERTICAL COMPARISON CARDS (Zero Horizontal Scroll) -->
      <div class="compare-mobile-view">
        <div class="compare-mobile-sticky">
          ${items.map(({ tag }, i) => `
            <button type="button" class="cmp-sticky-chip" data-cmp-open="${tag.code}">
              ${pokeImgTag(tag, "cmp-sticky-img")}
              <div style="min-width:0; text-align:left;">
                <div style="font-weight:800; font-size:0.75rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${i + 1}. ${tag.name}</div>
                <div style="font-size:0.65rem; color:var(--gold); font-weight:700;">PE ${tag.stats?.poke_energy ?? "—"}</div>
              </div>
            </button>
          `).join("")}
        </div>

        <div class="compare-mobile-cards">
          <!-- Card 1: Types & PE & Total Stats -->
          <div class="cmp-m-card">
            <div class="cmp-m-title">⚖️ ${en ? "Types, PE & Total Stats" : "Hệ, PE & Tổng 6 Chỉ Số"}</div>
            <div class="cmp-m-group">
              ${items.map(({ tag }, i) => {
                const pe = tag.stats?.poke_energy ?? null;
                const tot = totals[i];
                const peNums = items.map(x => x.tag.stats?.poke_energy).filter(v => typeof v === "number");
                const minPe = peNums.length ? Math.min(...peNums) : null;
                const isLowPe = typeof pe === "number" && minPe !== null && pe === minPe && peNums.filter(v => v === minPe).length < items.length;
                const isBestTot = tot !== null && maxTotal !== null && tot === maxTotal && validTotals.filter(v => v === maxTotal).length < items.length;
                return `
                  <div class="cmp-m-row ${isBestTot ? "is-best" : ""}">
                    <div class="cmp-m-row-top">
                      <strong>${i + 1}. ${tag.name}</strong>
                      <div style="display:flex; gap:4px; align-items:center; flex-wrap:wrap;">
                        <span class="pe-badge" style="font-size:0.7rem; padding:2px 7px;">PE ${pe ?? "—"}</span>
                        ${isLowPe ? `<span class="compare-lowpe-pill">💎 ${en ? "Low PE" : "PE thấp"}</span>` : ""}
                        <span style="font-size:0.74rem; color:var(--muted);">${en ? "Total" : "Tổng"}: <strong style="color:var(--text);">${tot ?? "—"}</strong></span>
                        ${isBestTot ? `<span class="compare-win-pill">👑</span>` : ""}
                      </div>
                    </div>
                    <div style="display:flex; gap:4px; flex-wrap:wrap; margin-top:4px;">${tag.types.map(tp => miniTypeBadge(tp)).join("")}</div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>

          <!-- Card 2: 6 Battle Stats -->
          <div class="cmp-m-card">
            <div class="cmp-m-title">📊 ${en ? "Battle Stats Comparison" : "So Sánh 6 Chỉ Số Mặt Sau"}</div>
            <div style="display:grid; gap:10px;">
              ${statDefs.filter(([k]) => k !== "poke_energy").map(([key, label, maxScale]) => {
                const vals = items.map(({ tag }) => tag.stats?.[key] ?? null);
                const numeric = vals.filter(v => typeof v === "number");
                const bestVal = numeric.length ? Math.max(...numeric) : null;
                const barColor = key === "speed" ? "#10b981" : "#3b82f6";
                return `
                  <div class="cmp-m-stat-block">
                    <div class="cmp-m-stat-lbl">${label}</div>
                    ${items.map(({ tag }, i) => {
                      const v = vals[i];
                      const isBest = typeof v === "number" && bestVal !== null && v === bestVal && numeric.filter(x => x === bestVal).length < items.length;
                      const pct = typeof v === "number" ? Math.min(100, Math.round((v / maxScale) * 100)) : 0;
                      return `
                        <div class="cmp-m-bar-row ${isBest ? "is-best" : ""}">
                          <span class="cmp-m-name">${i + 1}. ${tag.name}</span>
                          <div class="compare-bar-track" style="margin-top:0;"><div class="compare-bar-fill" style="width:${pct}%; background:${barColor};"></div></div>
                          <span class="cmp-m-val">${v ?? "—"} ${isBest ? "👑" : ""}</span>
                        </div>
                      `;
                    }).join("")}
                  </div>
                `;
              }).join("")}
            </div>
          </div>

          <!-- Card 3: Moves & Special Skills -->
          <div class="cmp-m-card">
            <div class="cmp-m-title">⚔️ ${en ? "Moves & Special Skills" : "Chiêu Thức & Tuyệt Kỹ"}</div>
            <div class="cmp-m-group">
              ${items.map(({ tag }, i) => {
                const sp = moveProfiles[i];
                const isBestPow = sp && sp.power === maxPower && moveProfiles.filter(p => p && p.power === maxPower).length < items.length;
                const zProf = getTagZMoveProfile(tag);
                const spInfo = getTagSpecialSkillInfo(tag);
                return `
                  <div class="cmp-m-row ${isBestPow ? "is-best" : ""}">
                    <div class="cmp-m-row-top">
                      <strong>${i + 1}. ${tag.name}</strong>
                      ${isBestPow ? `<span class="compare-win-pill">⚡ ${en ? "Top Power" : "Mạnh nhất"}</span>` : ""}
                    </div>
                    <div style="font-size:0.8rem; margin-top:4px;">
                      <strong>${tag.move_name || "—"}</strong> ${miniTypeBadge(tag.move_type)}
                    </div>
                    ${sp ? `<div style="font-size:0.72rem; color:var(--muted); margin-top:2px;">⚡${sp.power} • 🎯${sp.accShort} • 💥${sp.critPct} • 🌊${en ? "Splash" : "Lan"} ${sp.splashPct}%</div>` : ""}
                    ${zProf ? `<div style="margin-top:5px;">${renderCompactZMoveStrip(tag, true)}${renderSpecialSkillMetaLine(tag)}</div>` : (spInfo ? `<div style="margin-top:5px;"><span class="mech-tag" style="font-size:0.7rem; padding:2px 7px;">✨ ${spInfo.label}</span>${renderSpecialSkillMetaLine(tag)}</div>` : "")}
                  </div>
                `;
              }).join("")}
            </div>
          </div>

          <!-- Card 4: Weaknesses & Resistances -->
          <div class="cmp-m-card">
            <div class="cmp-m-title">🛡️ ${en ? "Weaknesses & Resistances" : "Điểm Yếu & Kháng Hệ"}</div>
            <div class="cmp-m-group">
              ${items.map(({ tag }, i) => {
                const w4 = TYPES.filter(tp => calcMult(tp, tag.types) === 4);
                const w2 = TYPES.filter(tp => calcMult(tp, tag.types) === 2);
                const imm = TYPES.filter(tp => calcMult(tp, tag.types) === 0);
                const r4 = TYPES.filter(tp => calcMult(tp, tag.types) === 0.25);
                const r2 = TYPES.filter(tp => calcMult(tp, tag.types) === 0.5);
                const wHtml = [...w4.map(tp => miniTypeBadge(tp, " 4×")), ...w2.map(tp => miniTypeBadge(tp))].join(" ");
                const rHtml = [...imm.map(tp => miniTypeBadge(tp, " 0×")), ...r4.map(tp => miniTypeBadge(tp, " ¼")), ...r2.map(tp => miniTypeBadge(tp))].join(" ");
                return `
                  <div class="cmp-m-row">
                    <strong style="font-size:0.82rem;">${i + 1}. ${tag.name}</strong>
                    <div style="font-size:0.73rem; margin-top:4px;"><span style="color:#f59e0b; font-weight:700;">${en ? "Weak:" : "Sợ:"}</span> ${wHtml || (en ? "None" : "Không")}</div>
                    <div style="font-size:0.73rem; margin-top:4px;"><span style="color:var(--accent); font-weight:700;">${en ? "Resist:" : "Kháng:"}</span> ${rHtml || (en ? "None" : "Không")}</div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        </div>
      </div>

      <div class="compare-summary-box">
        <div style="font-weight:800; font-size:0.88rem; margin-bottom:6px;">
          🧠 ${en ? "Quick Tactical Verdict" : "Nhận Xét Nhanh Khi Chọn Thẻ"}
        </div>
        <div style="display:grid; gap:5px; font-size:0.8rem; color:var(--muted);">
          ${speedOrder.length >= 2 ? `
            <div>⚡ <strong>${en ? "Turn Speed Order:" : "Thứ tự tốc độ (SPD):"}</strong> ${speedOrder.map(x => `<strong style="color:var(--text);">${x.tag.name}</strong> (${x.tag.stats.speed})`).join(" → ")}</div>
          ` : ""}
          ${peOrder.length >= 2 ? `
            <div>💎 <strong>${en ? "Lowest PE (Battle Score Handicap):" : "PE thấp nhất (Tối ưu điểm Handicap):"}</strong> <strong style="color:var(--gold);">${peOrder[0].tag.name}</strong> (PE ${peOrder[0].tag.stats.poke_energy})</div>
          ` : ""}
          ${duelLines.length ? duelLines.map(ln => `<div>${ln}</div>`).join("") : `<div>⚖️ ${en ? "No direct 2×/4× type advantage between these Pokémon." : "Các Pokémon này không khắc hệ trực tiếp x2/x4 lẫn nhau."}</div>`}
        </div>
      </div>
    </div>
  `;

  area.querySelectorAll("[data-cmp-open]").forEach(th => {
    th.onclick = () => openPokemonDetail(th.dataset.cmpOpen);
  });
}

function populateComparePresets() {
  const sel = document.getElementById("comparePresetSel");
  if (!sel) return;
  const en = typeof isEn === "function" && isEn();
  const prev = sel.value;
  sel.innerHTML = `<option value="">${en ? "-- Choose a sample comparison --" : "-- Chọn cặp đấu so sánh mẫu --"}</option>`
    + COMPARE_PRESETS.map(p => `<option value="${p.id}">${en ? p.labelEn : p.labelVi}</option>`).join("");
  if (prev) sel.value = prev;
}

function renderCompareAll() {
  populateComparePresets();
  renderCompareSlots();
  renderCompareTable();
}

function initCompareTab() {
  const presetSel = document.getElementById("comparePresetSel");
  const clearBtn = document.getElementById("compareClearBtn");
  if (presetSel) {
    presetSel.addEventListener("change", () => {
      const p = COMPARE_PRESETS.find(x => x.id === presetSel.value);
      if (p) {
        compareCodes = [...p.codes];
        renderCompareAll();
      }
    });
  }
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      compareCodes = ["", "", ""];
      if (presetSel) presetSel.value = "";
      renderCompareAll();
    });
  }
  renderCompareAll();
}
