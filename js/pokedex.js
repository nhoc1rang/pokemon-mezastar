/* ==========================================================================
   pokedex.js — Tab 📚 Kho Thẻ
   Supports:
   - Search, Filter & Sort by Skill Accuracy, Skill Critical Hit, Skill Power, Special Mechanic & Stats
   - View Mode Switcher: Compact Full-Stat Table ⇄ Card Grid ⇄ Unique Skill Ranking Table
   ========================================================================== */

let dexViewMode = "table"; // "table", "grid", or "skills" (desktop); mobile always uses compact basic cards
let dexFiltersOpen = true;
let lastDexIsMobile = false;

function isDexMobileViewport() {
  return typeof window !== "undefined" && Boolean(window.innerWidth) && window.innerWidth <= 768;
}

function shortenSeasonLabel(season) {
  if (!season) return "";
  return season
    .replace("Stardust Version ", "Stardust V")
    .replace("Galaxy Version ", "Galaxy V")
    .replace(/\s*\(.+\)$/, "");
}

function setDexFiltersOpen(open) {
  dexFiltersOpen = Boolean(open);
  const wrap = document.getElementById("dexCollapsibleFilters");
  const btn = document.getElementById("dexFilterToggleBtn");
  const chev = document.getElementById("dexFilterChevron");
  if (wrap) wrap.classList.toggle("collapsed", !dexFiltersOpen);
  if (btn) btn.setAttribute("aria-expanded", dexFiltersOpen ? "true" : "false");
  if (chev) chev.textContent = dexFiltersOpen ? "▴" : "▾";
}

function syncDexFilterMeta() {
  const q = (document.getElementById("dexSearch")?.value || "").trim();
  const filterIds = ["dexSeason", "dexCategory", "dexPokeType", "dexMoveType", "dexMechanic"];
  let activeCount = filterIds.reduce((acc, id) => acc + ((document.getElementById(id)?.value || "") ? 1 : 0), 0);
  const sortVal = document.getElementById("dexSort")?.value || "code";
  if (sortVal !== "code") activeCount++;

  const badge = document.getElementById("dexFilterBadge");
  const toggleBtn = document.getElementById("dexFilterToggleBtn");
  const resetBtn = document.getElementById("dexResetFiltersBtn");
  const clearSearchBtn = document.getElementById("dexClearSearchBtn");

  if (badge) {
    badge.style.display = activeCount > 0 ? "inline-flex" : "none";
    badge.textContent = String(activeCount);
  }
  if (toggleBtn) toggleBtn.classList.toggle("has-active", activeCount > 0);
  if (resetBtn) resetBtn.style.display = (activeCount > 0 || q.length > 0) ? "inline-flex" : "none";
  if (clearSearchBtn) clearSearchBtn.style.display = q.length > 0 ? "inline-flex" : "none";
}

function renderDexMobileBasicCard(t, sortKey) {
  const s = t.stats;
  const mg = getTagMechanicGroup(t);
  const spInfo = getTagSpecialSkillInfo(t);
  let skillQuickNote = "";
  if (t.move_name && sortKey && sortKey.startsWith("skill_")) {
    const sp = getMoveSkillProfile(t.move_name, t);
    skillQuickNote = `<span style="font-size:0.68rem; color:var(--muted);">⚡${sp.power} • 🎯${sp.accShort} • 💥${sp.critPct}</span>`;
  }
  return `
    <div class="dex-mobile-card" data-grid-code="${t.code}">
      <div class="dex-mobile-art">${pokeImgTag(t)}</div>
      <div class="dex-mobile-main">
        <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
          <span class="code-chip" style="padding:2px 6px; font-size:0.7rem;">${t.code}</span>
          <strong style="font-size:0.95rem; line-height:1.2;">${t.name}</strong>${t.form ? `<small style="color:var(--muted); font-size:0.72rem;">(${t.form})</small>` : ""}
        </div>
        <div style="display:flex; align-items:center; gap:4px; flex-wrap:wrap; font-size:0.71rem; color:var(--muted);">
          <span>${t.grade_category} • ${shortenSeasonLabel(t.season)}</span>
          ${t.types.map(tp => miniTypeBadge(tp)).join("")}
        </div>
        <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap; font-size:0.75rem;">
          <span>⚔️ <strong>${t.move_name || "—"}</strong></span>
          ${t.move_type ? miniTypeBadge(t.move_type) : ""}
          ${!getTagZMoveProfile(t) && mg.isCombatMech ? `<span class="mech-tag" style="padding:1px 6px; font-size:0.67rem;">✨ ${spInfo ? spInfo.label : mg.group}</span>` : ""}
          ${skillQuickNote}
        </div>
        ${renderCompactZMoveStrip(t, true)}
      </div>
      <div class="dex-mobile-right">
        <span class="pe-badge" style="font-size:0.73rem; padding:2px 8px;">PE ${s.poke_energy ?? "—"}</span>
        <span style="font-size:0.71rem; color:var(--green); font-weight:800;">⚡SPD ${s.speed ?? "—"}</span>
        <span style="font-size:0.66rem; color:var(--muted);">${typeof isEn === "function" && isEn() ? "Details ›" : "Chi tiết ›"}</span>
      </div>
    </div>
  `;
}

function formatDexSeasonCell(season) {
  if (!season) return "—";
  const m = season.match(/^(.+?)\s*\((.+)\)$/);
  if (m) {
    const prefix = m[1].trim();
    const inner = m[2].trim();
    if (prefix.toLowerCase().includes("legacy")) {
      return `<div style="white-space:nowrap;">${inner}</div><div style="font-size:0.68rem; color:var(--gold); font-weight:700;">${prefix}</div>`;
    }
    return `<div style="white-space:nowrap;">${prefix}</div><div style="font-size:0.68rem; color:var(--accent);">${inner}</div>`;
  }
  return `<span style="white-space:nowrap;">${season}</span>`;
}

function getTagSkillSortMetrics(t) {
  const hasMove = Boolean(t.move_name);
  if (!hasMove) {
    return {
      hasMove: false,
      accNum: -1,
      critStage: -1,
      secCritStage: -1,
      power: -1,
      sureHitGimmick: 0,
      pe: t.stats?.poke_energy ?? -1,
      spd: t.stats?.speed ?? -1
    };
  }
  const sp = getMoveSkillProfile(t.move_name, t);
  const mech = parseSpecialMechanic(t);
  const secProfile = mech.secondaryMoveName ? getMoveSkillProfile(mech.secondaryMoveName, t) : null;
  const sureHitGimmick = (mech.hasZMove || mech.hasDynamax || mech.isGigantamax) ? 1 : 0;
  return {
    hasMove: true,
    accNum: sp.rawAcc === "∞" ? 101 : Number(sp.rawAcc),
    critStage: sp.critStage,
    secCritStage: secProfile ? secProfile.critStage : 0,
    power: sp.power,
    sureHitGimmick,
    pe: t.stats?.poke_energy ?? -1,
    spd: t.stats?.speed ?? -1
  };
}

function syncSkillSortUI(sortKey) {
  const en = typeof isEn === "function" && isEn();
  const labels = en ? {
    crit: { base: "💥 Critical Rate ⇅", desc: "💥 Critical Rate ↓ (100%→4.2%)", asc: "💥 Critical Rate ↑ (4.2%→100%)", miniBase: "💥Crit⇅", miniDesc: "💥Crit↓", miniAsc: "💥Crit↑" },
    acc:  { base: "🎯 Accuracy ⇅", desc: "🎯 Accuracy ↓ (∞→50%)", asc: "🎯 Accuracy ↑ (50%→∞)", miniBase: "🎯Acc⇅", miniDesc: "🎯Acc↓", miniAsc: "🎯Acc↑" },
    power:{ base: "⚡ Skill Power ⇅", desc: "⚡ Skill Power ↓ (High→Low)", asc: "⚡ Skill Power ↑ (Low→High)", miniBase: "⚡Pow⇅", miniDesc: "⚡Pow↓", miniAsc: "⚡Pow↑" }
  } : {
    crit: { base: "💥 Tỷ lệ Critical ⇅", desc: "💥 Tỷ lệ Critical ↓ (100%→4.2%)", asc: "💥 Tỷ lệ Critical ↑ (4.2%→100%)", miniBase: "💥Crit⇅", miniDesc: "💥Crit↓", miniAsc: "💥Crit↑" },
    acc:  { base: "🎯 Tỷ lệ Đánh Trúng ⇅", desc: "🎯 Tỷ lệ Đánh Trúng ↓ (∞→50%)", asc: "🎯 Tỷ lệ Đánh Trúng ↑ (50%→∞)", miniBase: "🎯Trúng⇅", miniDesc: "🎯Trúng↓", miniAsc: "🎯Trúng↑" },
    power:{ base: "⚡ Uy lực Skill ⇅", desc: "⚡ Uy lực Skill ↓ (Cao→Thấp)", asc: "⚡ Uy lực Skill ↑ (Thấp→Cao)", miniBase: "⚡Lực⇅", miniDesc: "⚡Lực↓", miniAsc: "⚡Lực↑" }
  };

  document.querySelectorAll(".skill-sort-pill[data-skill-sort]").forEach(btn => {
    const fam = btn.dataset.skillSort;
    const cfg = labels[fam];
    if (!cfg) return;
    const isDesc = sortKey === `skill_${fam}_desc`;
    const isAsc = sortKey === `skill_${fam}_asc`;
    btn.classList.toggle("active", isDesc || isAsc);
    btn.textContent = isDesc ? cfg.desc : (isAsc ? cfg.asc : cfg.base);
  });

  document.querySelectorAll(".th-mini-sort[data-skill-sort]").forEach(el => {
    const fam = el.dataset.skillSort;
    const cfg = labels[fam];
    if (!cfg) return;
    const isDesc = sortKey === `skill_${fam}_desc`;
    const isAsc = sortKey === `skill_${fam}_asc`;
    el.classList.toggle("active", isDesc || isAsc);
    el.textContent = isDesc ? cfg.miniDesc : (isAsc ? cfg.miniAsc : cfg.miniBase);
  });
}

function toggleSkillSortFamily(family) {
  const dexSortEl = document.getElementById("dexSort");
  if (!dexSortEl) return;
  const descVal = `skill_${family}_desc`;
  const ascVal = `skill_${family}_asc`;
  dexSortEl.value = (dexSortEl.value === descVal) ? ascVal : descVal;
  renderDex();
}

function setDexViewMode(mode, persist = true) {
  dexViewMode = (mode === "grid" || mode === "skills") ? mode : "table";
  const tableBtn = document.getElementById("dexViewTableBtn");
  const gridBtn = document.getElementById("dexViewGridBtn");
  const skillsBtn = document.getElementById("dexViewSkillsBtn");
  const tableWrap = document.getElementById("dexTableWrap");
  const gridWrap = document.getElementById("dexGridWrap");
  const skillsWrap = document.getElementById("dexSkillsWrap");

  if (tableBtn) tableBtn.classList.toggle("active", dexViewMode === "table");
  if (gridBtn) gridBtn.classList.toggle("active", dexViewMode === "grid");
  if (skillsBtn) skillsBtn.classList.toggle("active", dexViewMode === "skills");
  if (tableWrap) tableWrap.style.display = dexViewMode === "table" ? "" : "none";
  if (gridWrap) gridWrap.style.display = dexViewMode === "grid" ? "grid" : "none";
  if (skillsWrap) skillsWrap.style.display = dexViewMode === "skills" ? "" : "none";

  if (persist) {
    try {
      localStorage.setItem("mezastar_dex_view", dexViewMode);
    } catch (e) {}
  }

  renderDex();
}

function renderDexSkillsTable(rows, sortKey) {
  const skillsWrap = document.getElementById("dexSkillsWrap");
  if (!skillsWrap) return;

  const skillMap = new Map();
  for (const t of rows) {
    if (!t.move_name) continue;
    let entry = skillMap.get(t.move_name);
    if (!entry) {
      const sp = getMoveSkillProfile(t.move_name, null);
      entry = {
        moveName: t.move_name,
        moveType: t.move_type,
        profile: sp,
        accNum: sp.rawAcc === "∞" ? 101 : Number(sp.rawAcc),
        tags: [],
        sureHitTagCount: 0
      };
      skillMap.set(t.move_name, entry);
    }
    entry.tags.push(t);
    const mech = parseSpecialMechanic(t);
    if (mech.hasZMove || mech.hasDynamax || mech.isGigantamax) {
      entry.sureHitTagCount++;
    }
  }

  const skills = [...skillMap.values()];
  if (sortKey === "skill_crit_desc") {
    skills.sort((a, b) => (b.profile.critStage - a.profile.critStage) || (b.profile.power - a.profile.power) || (b.accNum - a.accNum) || a.moveName.localeCompare(b.moveName));
  } else if (sortKey === "skill_crit_asc") {
    skills.sort((a, b) => (a.profile.critStage - b.profile.critStage) || (a.profile.power - b.profile.power) || (a.accNum - b.accNum) || a.moveName.localeCompare(b.moveName));
  } else if (sortKey === "skill_acc_desc") {
    skills.sort((a, b) => (b.accNum - a.accNum) || (b.profile.critStage - a.profile.critStage) || (b.profile.power - a.profile.power) || a.moveName.localeCompare(b.moveName));
  } else if (sortKey === "skill_acc_asc") {
    skills.sort((a, b) => (a.accNum - b.accNum) || (b.profile.power - a.profile.power) || (b.profile.critStage - a.profile.critStage) || a.moveName.localeCompare(b.moveName));
  } else if (sortKey === "skill_power_desc") {
    skills.sort((a, b) => (b.profile.power - a.profile.power) || (b.profile.critStage - a.profile.critStage) || (b.accNum - a.accNum) || a.moveName.localeCompare(b.moveName));
  } else if (sortKey === "skill_power_asc") {
    skills.sort((a, b) => (a.profile.power - b.profile.power) || (a.accNum - b.accNum) || a.moveName.localeCompare(b.moveName));
  } else {
    // Default in Skill Table when no skill sort is chosen yet: sort by Critical Desc -> Accuracy Desc -> Power Desc
    skills.sort((a, b) => (b.profile.critStage - a.profile.critStage) || (b.accNum - a.accNum) || (b.profile.power - a.profile.power) || a.moveName.localeCompare(b.moveName));
  }

  const accArrow = sortKey === "skill_acc_desc" ? "↓" : (sortKey === "skill_acc_asc" ? "↑" : "⇅");
  const critArrow = sortKey === "skill_crit_desc" ? "↓" : (sortKey === "skill_crit_asc" ? "↑" : "⇅");
  const powArrow = sortKey === "skill_power_desc" ? "↓" : (sortKey === "skill_power_asc" ? "↑" : "⇅");

  if (!skills.length) {
    skillsWrap.innerHTML = `<div style="padding:18px; color:var(--muted); font-size:0.86rem;">Không có kỹ năng nào khớp với bộ lọc hiện tại.</div>`;
    return skills.length;
  }

  skillsWrap.innerHTML = `
    <table class="dex-table">
      <thead>
        <tr>
          <th style="min-width:155px;">Kỹ năng (Skill)</th>
          <th style="min-width:115px;">Hệ chiêu</th>
          <th style="min-width:150px;">Phân loại & Đánh lan</th>
          <th class="col-stat" data-skill-th="power" style="cursor:pointer; min-width:86px; color:${sortKey.startsWith('skill_power') ? 'var(--accent)' : ''};" title="Nhấn để sắp xếp theo Uy lực gốc">⚡ Uy lực ${powArrow}</th>
          <th data-skill-th="acc" style="cursor:pointer; min-width:195px; color:${sortKey.startsWith('skill_acc') ? 'var(--accent)' : ''};" title="Nhấn để sắp xếp theo Tỷ lệ đánh trúng">🎯 Tỷ lệ Đánh Trúng ${accArrow}</th>
          <th data-skill-th="crit" style="cursor:pointer; min-width:195px; color:${sortKey.startsWith('skill_crit') ? 'var(--accent)' : ''};" title="Nhấn để sắp xếp theo Tỷ lệ Critical">💥 Tỷ lệ Critical ${critArrow}</th>
          <th style="min-width:240px;">Thẻ Pokémon sở hữu (Nhấn xem chi tiết)</th>
        </tr>
      </thead>
      <tbody>
        ${skills.map(item => {
          const sp = item.profile;
          const accColor = sp.rawAcc === "∞" ? "var(--green)" : (typeof sp.rawAcc === "number" && sp.rawAcc <= 80 ? "#f59e0b" : "var(--text)");
          const critColor = sp.critStage >= 3 ? "#f43f5e" : (sp.critStage >= 1 ? "var(--gold)" : "var(--muted)");
          const previewTags = item.tags.slice(0, 6);
          const extraCount = item.tags.length - previewTags.length;
          return `
            <tr>
              <td>
                <strong style="font-size:0.9rem;">${item.moveName}</strong>
                <div style="font-size:0.7rem; color:var(--muted); margin-top:2px;">${item.tags.length} thẻ sử dụng</div>
              </td>
              <td>${typeBadge(item.moveType)}</td>
              <td style="font-size:0.76rem;">
                <div style="font-weight:700; color:var(--accent);">${sp.catVi}</div>
                <div style="font-size:0.7rem; color:var(--muted); margin-top:2px;">🌊 Lan lân cận: ${sp.splashPct}%${sp.isWide ? " (Đòn AoE)" : ""}</div>
              </td>
              <td class="col-stat"><strong style="font-size:0.92rem;">${sp.power}</strong></td>
              <td style="font-size:0.78rem;">
                <div>Gốc: <strong style="color:${accColor}; font-size:0.88rem;">${sp.accText}</strong></div>
                <div style="font-size:0.69rem; color:var(--muted); margin-top:2px;">Máy Mezastar: ${sp.mezastarHitText}</div>
                ${item.sureHitTagCount > 0 && sp.rawAcc !== "∞" ? `<div style="font-size:0.68rem; color:var(--green); margin-top:1px;">✨ ${item.sureHitTagCount} thẻ có Z-Move/Dynamax (100% trúng)</div>` : ""}
              </td>
              <td style="font-size:0.78rem;">
                <strong style="color:${critColor}; font-size:0.88rem;">${sp.critShortVi}</strong>
                <div style="font-size:0.69rem; color:var(--muted); margin-top:2px;">${sp.critFraction} • Nhân ×1.5 khi nổ Crit</div>
              </td>
              <td>
                <div style="display:flex; flex-wrap:wrap; gap:4px;">
                  ${previewTags.map(t => `<span class="skill-owner-chip" data-owner-code="${t.code}" title="${t.season} • ${t.grade_category}"><strong>${t.code}</strong> ${t.name}</span>`).join("")}
                  ${extraCount > 0 ? `<span style="font-size:0.71rem; color:var(--muted); align-self:center;">+${extraCount} thẻ khác</span>` : ""}
                </div>
              </td>
            </tr>
          `;
        }).join("")}
      </tbody>
    </table>
  `;

  skillsWrap.querySelectorAll("th[data-skill-th]").forEach(th => {
    th.onclick = () => toggleSkillSortFamily(th.dataset.skillTh);
  });
  skillsWrap.querySelectorAll("[data-owner-code]").forEach(chip => {
    chip.onclick = () => openPokemonDetail(chip.dataset.ownerCode);
  });

  return skills.length;
}

function renderDex() {
  const q = document.getElementById("dexSearch").value.trim().toLowerCase();
  const sVal = document.getElementById("dexSeason").value;
  const cVal = document.getElementById("dexCategory").value;
  const ptVal = document.getElementById("dexPokeType").value;
  const mtVal = document.getElementById("dexMoveType").value;
  const mechVal = document.getElementById("dexMechanic").value;
  const sortKey = document.getElementById("dexSort").value;

  const isMobile = isDexMobileViewport();
  syncSkillSortUI(sortKey);
  syncDexFilterMeta();

  const rows = TAGS.filter(t => {
    if (sVal && t.season !== sVal) return false;
    if (cVal && t.grade_category !== cVal) return false;
    if (ptVal && !t.types.includes(ptVal)) return false;
    if (mtVal && t.move_type !== mtVal) return false;
    if (mechVal) {
      const mg = getTagMechanicGroup(t);
      if (mechVal === "ANY" && !mg.isCombatMech) return false;
      if (mechVal === "NONE" && mg.isCombatMech) return false;
      if (mechVal !== "ANY" && mechVal !== "NONE" && mg.group !== mechVal) return false;
    }
    if (q) {
      const spInfo = getTagSpecialSkillInfo(t);
      const hay = `${t.code} ${t.name} ${t.form || ""} ${t.move_name || ""} ${t.special_mechanic || ""} ${spInfo ? spInfo.label + " " + spInfo.specialName : ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (sortKey.startsWith("skill_")) {
    rows.sort((a, b) => {
      const ma = getTagSkillSortMetrics(a);
      const mb = getTagSkillSortMetrics(b);
      if (ma.hasMove !== mb.hasMove) return ma.hasMove ? -1 : 1;
      if (!ma.hasMove && !mb.hasMove) return (mb.pe - ma.pe) || (mb.spd - ma.spd);

      if (sortKey === "skill_crit_desc") {
        return (mb.critStage - ma.critStage) || (mb.secCritStage - ma.secCritStage) || (mb.power - ma.power) || (mb.accNum - ma.accNum) || (mb.pe - ma.pe) || (mb.spd - ma.spd);
      }
      if (sortKey === "skill_crit_asc") {
        return (ma.critStage - mb.critStage) || (ma.secCritStage - mb.secCritStage) || (ma.power - mb.power) || (mb.pe - ma.pe) || (mb.spd - ma.spd);
      }
      if (sortKey === "skill_acc_desc") {
        return (mb.accNum - ma.accNum) || (mb.sureHitGimmick - ma.sureHitGimmick) || (mb.critStage - ma.critStage) || (mb.power - ma.power) || (mb.pe - ma.pe) || (mb.spd - ma.spd);
      }
      if (sortKey === "skill_acc_asc") {
        return (ma.accNum - mb.accNum) || (ma.sureHitGimmick - mb.sureHitGimmick) || (mb.power - ma.power) || (mb.pe - ma.pe) || (mb.spd - ma.spd);
      }
      if (sortKey === "skill_power_desc") {
        return (mb.power - ma.power) || (mb.critStage - ma.critStage) || (mb.accNum - ma.accNum) || (mb.pe - ma.pe) || (mb.spd - ma.spd);
      }
      if (sortKey === "skill_power_asc") {
        return (ma.power - mb.power) || (ma.accNum - mb.accNum) || (mb.pe - ma.pe) || (mb.spd - ma.spd);
      }
      return 0;
    });
  } else if (sortKey === "mechanic") {
    rows.sort((a, b) => {
      const ma = getTagMechanicGroup(a);
      const mb = getTagMechanicGroup(b);
      if (ma.rank !== mb.rank) return ma.rank - mb.rank;
      const peDiff = (b.stats.poke_energy || -1) - (a.stats.poke_energy || -1);
      if (peDiff !== 0) return peDiff;
      return (b.stats.speed || -1) - (a.stats.speed || -1);
    });
  } else if (sortKey === "mechanic_az") {
    rows.sort((a, b) => {
      const ma = getTagMechanicGroup(a);
      const mb = getTagMechanicGroup(b);
      if (ma.isCombatMech !== mb.isCombatMech) return ma.isCombatMech ? -1 : 1;
      const cmp = ma.label.localeCompare(mb.label);
      if (cmp !== 0) return cmp;
      return (b.stats.poke_energy || -1) - (a.stats.poke_energy || -1);
    });
  } else if (sortKey === "poke_energy_asc") {
    rows.sort((a, b) => {
      const pa = a.stats.poke_energy !== null ? a.stats.poke_energy : 9999;
      const pb = b.stats.poke_energy !== null ? b.stats.poke_energy : 9999;
      if (pa !== pb) return pa - pb;
      return (b.stats.speed || -1) - (a.stats.speed || -1);
    });
  } else if (sortKey !== "code") {
    rows.sort((a, b) => (b.stats[sortKey] || -1) - (a.stats[sortKey] || -1));
  }

  if (isMobile) {
    const en = typeof isEn === "function" && isEn();
    const tableWrap = document.getElementById("dexTableWrap");
    const skillsWrap = document.getElementById("dexSkillsWrap");
    const gridWrap = document.getElementById("dexGridWrap");
    if (tableWrap) tableWrap.style.display = "none";
    if (skillsWrap) skillsWrap.style.display = "none";
    if (gridWrap) {
      gridWrap.style.display = "grid";
      gridWrap.innerHTML = rows.map(t => renderDexMobileBasicCard(t, sortKey)).join("");
      gridWrap.scrollTop = 0;
      gridWrap.querySelectorAll("[data-grid-code]").forEach(card => {
        card.onclick = () => openPokemonDetail(card.dataset.gridCode);
      });
    }
    document.getElementById("dexCountLabel").textContent = rows.length
      ? (en ? `📱 Showing ${rows.length} Pokémon • Tap any card for full profile` : `📱 Hiển thị ${rows.length} Pokémon • Chạm vào Pokémon bất kỳ để xem hồ sơ đầy đủ`)
      : (en ? "No Pokémon match your current filters." : "Không tìm thấy Pokémon nào khớp với bộ lọc hiện tại.");
    return;
  }

  const enDesk = typeof isEn === "function" && isEn();
  if (dexViewMode === "skills") {
    const skillCount = renderDexSkillsTable(rows, sortKey);
    const sw = document.getElementById("dexSkillsWrap");
    if (sw) sw.scrollTop = 0;
    document.getElementById("dexCountLabel").textContent = skillCount
      ? (enDesk ? `⚔️ Showing ${skillCount} Skills (${rows.length} matching tags) • Click Critical, Accuracy or column headers to sort` : `⚔️ Đang hiển thị ${skillCount} Kỹ năng (từ ${rows.length} thẻ khớp lọc) • Nhấn nút '💥 Tỷ lệ Critical', '🎯 Tỷ lệ Đánh Trúng' hoặc tiêu đề cột để đảo chiều sắp xếp`)
      : (enDesk ? "No skills match your current filters." : "Không tìm thấy kỹ năng nào khớp với bộ lọc hiện tại.");
    return;
  }

  document.getElementById("dexCountLabel").textContent = rows.length
    ? (dexViewMode === "table"
        ? (enDesk ? `💡 Showing ${rows.length} tags • Click '🎯Acc⇅', '💥Crit⇅', '✨ Mechanic ⇅', 'PE ⇅', 'SPD ⇅' or switch to ⚔️ Skills` : `💡 Đang hiển thị ${rows.length} thẻ • Nhấn '🎯Trúng⇅', '💥Crit⇅', '✨ Cơ chế ⇅', 'PE ⇅', 'SPD ⇅' hoặc chuyển sang ⚔️ Bảng Skill ở góc phải`)
        : (enDesk ? `💡 Showing ${rows.length} tags (Card View) • Use Quick Skill Sort above to rank by Crit / Accuracy` : `💡 Đang hiển thị ${rows.length} thẻ dạng Lưới • Dùng các nút Sắp xếp nhanh Skill phía trên để xếp theo Crit / Đánh trúng`))
    : (enDesk ? "No tags match your current filters." : "Không tìm thấy thẻ nào khớp với bộ lọc hiện tại.");

  if (dexViewMode === "grid") {
    const gridWrap = document.getElementById("dexGridWrap");
    gridWrap.innerHTML = rows.map(t => {
      const s = t.stats;
      const mg = getTagMechanicGroup(t);
      const spInfo = getTagSpecialSkillInfo(t);
      return `
        <div class="tag-card" data-grid-code="${t.code}">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
            <div style="display:flex; align-items:center; gap:6px;">
              <span class="code-chip">${t.code}</span>
              <span style="font-size:0.76rem; font-weight:700; white-space:nowrap;">${t.grade_category}</span>
            </div>
            <span class="pe-badge">PE ${s.poke_energy ?? "—"}</span>
          </div>

          <div class="card-art-row">
            <div class="card-art-wrap">${pokeImgTag(t)}</div>
            <div style="min-width:0; flex:1;">
              <div>
                <strong style="font-size:1.05rem;">${t.name}</strong>${t.form ? ` <small style="color:var(--muted)">(${t.form})</small>` : ""}
              </div>
              <div style="font-size:0.74rem; color:var(--muted); margin:2px 0 6px;">#${t.national_dex} • ${t.season}</div>
              <div style="display:flex; flex-wrap:wrap; gap:4px;">${t.types.map(typeBadge).join("")}</div>
            </div>
          </div>

          <div style="font-size:0.82rem;">
            ${enDesk ? "Move:" : "Chiêu:"} <strong>${t.move_name || "—"}</strong> ${typeBadge(t.move_type)}
            ${renderSkillCompactMetaLine(t.move_name, t)}
          </div>

          ${getTagZMoveProfile(t)
            ? `${renderCompactZMoveStrip(t)}${renderSpecialSkillMetaLine(t)}`
            : (mg.isCombatMech
                ? `<div class="mech-tag">✨ ${spInfo ? spInfo.label : mg.label}</div>${renderSpecialSkillMetaLine(t)}`
                : `<div style="font-size:0.74rem; color:var(--muted);">${mg.distNote || (enDesk ? "Standard attack" : "Đòn đánh tiêu chuẩn")}</div>`)}

          ${renderCompactTypeMatchupBox(t)}

          <div class="stat-bars">
            <div class="stat-box"><span>HP</span><strong>${s.hp ?? "—"}</strong></div>
            <div class="stat-box"><span>ATK</span><strong>${s.atk ?? "—"}</strong></div>
            <div class="stat-box"><span>DEF</span><strong>${s.def ?? "—"}</strong></div>
            <div class="stat-box"><span>SP.A</span><strong>${s.sp_atk ?? "—"}</strong></div>
            <div class="stat-box"><span>SP.D</span><strong>${s.sp_def ?? "—"}</strong></div>
            <div class="stat-box" style="border-color:var(--accent);"><span>⚡SPD</span><strong style="color:var(--green);">${s.speed ?? "—"}</strong></div>
          </div>
        </div>
      `;
    }).join("");

    gridWrap.scrollTop = 0;
    gridWrap.querySelectorAll("[data-grid-code]").forEach(card => {
      card.onclick = () => openPokemonDetail(card.dataset.gridCode);
    });
    return;
  }

  // Table Mode (Option 1 — Compact 14-Column Layout fitting all Stats cleanly!)
  const tbody = document.getElementById("dexTableBody");
  tbody.innerHTML = rows.map(t => {
    const s = t.stats;
    const mg = getTagMechanicGroup(t);
    const spInfo = getTagSpecialSkillInfo(t);
    const zProf = getTagZMoveProfile(t);
    const mechCell = zProf
      ? `${renderCompactZMoveStrip(t, true)}${renderSpecialSkillMetaLine(t)}${mg.distNote ? `<div style="font-size:0.66rem; color:var(--muted); margin-top:2px;">${mg.distNote}</div>` : ""}`
      : (mg.isCombatMech
          ? `<span class="mech-tag" style="padding:3px 7px; font-size:0.72rem;">✨ ${spInfo ? spInfo.label : mg.label}</span>${renderSpecialSkillMetaLine(t)}${mg.distNote ? `<div style="font-size:0.66rem; color:var(--muted); margin-top:2px;">${mg.distNote}</div>` : ""}`
          : (mg.distNote ? `<span style="font-size:0.7rem; color:var(--muted);">${mg.distNote}</span>` : "—"));
    return `
      <tr class="clickable-row" data-row-code="${t.code}">
        <td class="col-code"><span class="code-chip">${t.code}</span></td>
        <td class="col-season">${formatDexSeasonCell(t.season)}</td>
        <td class="col-poke">
          <div class="dex-poke-cell">
            ${pokeImgTag(t, "dex-thumb")}
            <div>
              <strong>${t.name}</strong>${t.form ? ` <small style="color:var(--muted)">(${t.form})</small>` : ""}
              <div style="font-size:0.71rem; color:var(--muted);">#${t.national_dex}</div>
            </div>
          </div>
        </td>
        <td class="col-grade">${t.grade_category}</td>
        <td class="col-types"><div style="display:flex; flex-wrap:wrap; gap:3px;">${t.types.map(typeBadge).join("")}</div></td>
        <td class="col-move">
          ${t.move_name ? `<div style="font-weight:700; margin-bottom:2px;">${t.move_name}</div>` : ""}
          <div>${typeBadge(t.move_type)}</div>
          ${t.move_name ? (() => {
            const sp = getMoveSkillProfile(t.move_name, t);
            const aCol = sp.rawAcc === "∞" ? "var(--green)" : (typeof sp.rawAcc === "number" && sp.rawAcc <= 80 ? "#f59e0b" : "var(--muted)");
            const cCol = sp.critStage >= 3 ? "#f43f5e" : (sp.critStage >= 1 ? "var(--gold)" : "var(--muted)");
            return `<div style="font-size:0.67rem; color:var(--muted); margin-top:2px; white-space:nowrap;">⚡${sp.power} • <span style="color:${aCol}; font-weight:${sp.rawAcc === '∞' || sp.rawAcc <= 80 ? '700' : '500'};">🎯${sp.accShort}</span> • <span style="color:${cCol}; font-weight:${sp.critStage >= 1 ? '700' : '500'};">💥${sp.critPct}</span></div>`;
          })() : ""}
        </td>
        <td class="col-mech" style="font-size:0.76rem;">${mechCell}</td>
        <td class="col-stat"><strong style="color:var(--gold)">${s.poke_energy ?? "—"}</strong></td>
        <td class="col-stat">${s.hp ?? "—"}</td>
        <td class="col-stat">${s.atk ?? "—"}</td>
        <td class="col-stat">${s.def ?? "—"}</td>
        <td class="col-stat">${s.sp_atk ?? "—"}</td>
        <td class="col-stat">${s.sp_def ?? "—"}</td>
        <td class="col-stat"><strong style="color:var(--green)">${s.speed ?? "—"}</strong></td>
      </tr>
    `;
  }).join("");

  const tw = document.getElementById("dexTableWrap");
  if (tw) tw.scrollTop = 0;
  tbody.querySelectorAll(".clickable-row").forEach(tr => {
    tr.onclick = () => openPokemonDetail(tr.dataset.rowCode);
  });
}

function populateDexFilterOptions() {
  const en = typeof isEn === "function" && isEn();
  const dexSeason = document.getElementById("dexSeason");
  const dexPokeType = document.getElementById("dexPokeType");
  const dexMoveType = document.getElementById("dexMoveType");
  if (!dexSeason || !dexPokeType || !dexMoveType) return;
  const sPrev = dexSeason.value;
  const pPrev = dexPokeType.value;
  const mPrev = dexMoveType.value;
  dexSeason.innerHTML = `<option value="">${en ? "All Seasons" : "Tất cả các mùa"}</option>` + allSeasons.map(s => `<option value="${s}">${s}</option>`).join("");
  const typeOpts = `<option value="">${en ? "All Types" : "Tất cả hệ"}</option>` + TYPES.map(t => `<option value="${t}">${en ? t : `${t} (${VI[t]})`}</option>`).join("");
  dexPokeType.innerHTML = typeOpts;
  dexMoveType.innerHTML = typeOpts;
  dexSeason.value = sPrev;
  dexPokeType.value = pPrev;
  dexMoveType.value = mPrev;
}

function initPokedexTab() {
  const dexSeason = document.getElementById("dexSeason");
  const dexPokeType = document.getElementById("dexPokeType");
  const dexMoveType = document.getElementById("dexMoveType");
  const dexSortEl = document.getElementById("dexSort");
  const tableBtn = document.getElementById("dexViewTableBtn");
  const gridBtn = document.getElementById("dexViewGridBtn");
  const skillsBtn = document.getElementById("dexViewSkillsBtn");

  populateDexFilterOptions();

  ["dexSearch", "dexSeason", "dexCategory", "dexPokeType", "dexMoveType", "dexMechanic", "dexSort"].forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener("input", renderDex);
    el.addEventListener("change", renderDex);
  });

  if (tableBtn) tableBtn.addEventListener("click", () => setDexViewMode("table"));
  if (gridBtn) gridBtn.addEventListener("click", () => setDexViewMode("grid"));
  if (skillsBtn) skillsBtn.addEventListener("click", () => setDexViewMode("skills"));

  document.querySelectorAll("[data-skill-sort]").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      toggleSkillSortFamily(btn.dataset.skillSort);
    });
  });

  document.querySelectorAll("th[data-dex-sort]").forEach(th => {
    th.addEventListener("click", () => {
      const targetSort = th.dataset.dexSort;
      if (targetSort === "mechanic" && dexSortEl.value === "mechanic") {
        dexSortEl.value = "mechanic_az";
      } else if (targetSort === "poke_energy" && dexSortEl.value === "poke_energy") {
        dexSortEl.value = "poke_energy_asc";
      } else {
        dexSortEl.value = targetSort;
      }
      renderDex();
    });
  });

  const filterToggleBtn = document.getElementById("dexFilterToggleBtn");
  const resetFiltersBtn = document.getElementById("dexResetFiltersBtn");
  const clearSearchBtn = document.getElementById("dexClearSearchBtn");

  if (filterToggleBtn) {
    filterToggleBtn.addEventListener("click", () => setDexFiltersOpen(!dexFiltersOpen));
  }
  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      const inp = document.getElementById("dexSearch");
      if (inp) {
        inp.value = "";
        inp.focus();
        renderDex();
      }
    });
  }
  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", () => {
      ["dexSearch", "dexSeason", "dexCategory", "dexPokeType", "dexMoveType", "dexMechanic"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = "";
      });
      if (dexSortEl) dexSortEl.value = "code";
      renderDex();
    });
  }

  const savedView = (() => {
    try { return localStorage.getItem("mezastar_dex_view"); } catch (e) { return null; }
  })();
  lastDexIsMobile = isDexMobileViewport();
  setDexFiltersOpen(!lastDexIsMobile);
  setDexViewMode(savedView || "table", false);

  if (typeof window !== "undefined" && window.addEventListener) {
    window.addEventListener("resize", () => {
      const nowMobile = isDexMobileViewport();
      if (nowMobile !== lastDexIsMobile) {
        lastDexIsMobile = nowMobile;
        setDexFiltersOpen(!nowMobile);
        setDexViewMode(dexViewMode, false);
      }
    });
  }
}
