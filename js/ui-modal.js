/* ==========================================================================
   ui-modal.js — Theme Switcher, Tab Navigation & Pokémon Detail Modal
   ========================================================================== */

function applyTheme(theme) {
  const switchInp = document.getElementById("themeSwitchInput");
  const switchTxt = document.getElementById("themeSwitchText");
  const themeMeta = document.getElementById("themeColorMeta");
  const isDark = theme === "dark";
  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  if (themeMeta) themeMeta.setAttribute("content", isDark ? "#070b14" : "#f4f7fb");
  if (switchInp) switchInp.checked = isDark;
  if (switchTxt) switchTxt.textContent = isDark ? "Dark" : "Light";
  try {
    localStorage.setItem("mezastar_theme", isDark ? "dark" : "light");
  } catch (e) {}
}

function switchTab(tabId) {
  if (!document.getElementById(tabId)) return;
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tabId));
  document.querySelectorAll(".tab-pane").forEach(p => p.classList.toggle("active", p.id === tabId));
  try {
    if (typeof history !== "undefined" && history.replaceState) {
      history.replaceState(null, "", "#" + tabId);
    }
  } catch (e) {}
}

function refreshHeaderStats() {
  const headerStatsEl = document.getElementById("headerDataStats");
  if (!headerStatsEl || typeof TAGS === "undefined") return;
  const en = typeof isEn === "function" && isEn();
  headerStatsEl.innerHTML = en
    ? `
      <span class="code-chip">🗂️ Database: ${TAGS.length} tags (${allSeasons.length} seasons)</span>
      <span class="code-chip">🌐 International Edition (EN)</span>
      <span class="code-chip">📱 Mobile & Desktop Ready</span>
    `
    : `
      <span class="code-chip">🗂️ Dữ liệu: ${TAGS.length} thẻ (${allSeasons.length} nhóm mùa)</span>
      <span class="code-chip">📦 Bản Quốc Tế (English)</span>
      <span class="code-chip">📱 Tối ưu Mobile & PC</span>
    `;
}

function initThemeAndTabs() {
  const switchInp = document.getElementById("themeSwitchInput");
  const savedTheme = (() => {
    try { return localStorage.getItem("mezastar_theme"); } catch (e) { return null; }
  })() || "dark";
  applyTheme(savedTheme);

  if (switchInp) {
    switchInp.addEventListener("change", () => {
      applyTheme(switchInp.checked ? "dark" : "light");
    });
  }

  document.querySelectorAll(".lang-btn[data-lang]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (typeof setLanguage === "function") setLanguage(btn.dataset.lang);
    });
  });

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll("[data-footer-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      switchTab(btn.dataset.footerTab);
      if (typeof window !== "undefined" && window.scrollTo) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  });

  const backTopBtn = document.getElementById("footerBackTopBtn");
  if (backTopBtn) {
    backTopBtn.addEventListener("click", () => {
      if (typeof window !== "undefined" && window.scrollTo) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  refreshHeaderStats();

  if (typeof location !== "undefined" && location.hash) {
    const hashTab = location.hash.slice(1);
    if (document.getElementById(hashTab)) switchTab(hashTab);
  }
}

function closeModal() {
  const detailModal = document.getElementById("detailModal");
  if (detailModal) detailModal.classList.remove("open");
}

function openPokemonDetail(code) {
  const t = TAG_BY_CODE[code];
  const detailModal = document.getElementById("detailModal");
  const detailModalContent = document.getElementById("detailModalContent");
  if (!t || !detailModal || !detailModalContent) return;
  if (typeof window !== "undefined") window._lastModalCode = code;
  const en = typeof isEn === "function" && isEn();

  const s = t.stats;
  const statDefs = [
    ["HP", s.hp, "#f59e0b", 240],
    ["ATK", s.atk, "#ef4444", 230],
    ["DEF", s.def, "#f97316", 220],
    ["SP.A", s.sp_atk, "#3b82f6", 220],
    ["SP.D", s.sp_def, "#6366f1", 220],
    ["SPD", s.speed, "#10b981", 200]
  ];
  const statVals = statDefs.map(x => x[1]).filter(v => v !== null && v !== undefined);
  const totalStats = statVals.length === 6 ? statVals.reduce((a, b) => a + b, 0) : null;

  const defGroups = { 4: [], 2: [], 0.5: [], 0.25: [], 0: [] };
  for (const atk of TYPES) {
    const m = calcMult(atk, t.types);
    if (defGroups[m]) defGroups[m].push(atk);
  }

  const mech = parseSpecialMechanic(t);
  const moveSE = t.move_type ? TYPES.filter(d => MATRIX[t.move_type][d] === 2) : [];
  const moveNVE = t.move_type ? TYPES.filter(d => MATRIX[t.move_type][d] === 0.5) : [];
  const moveZero = t.move_type ? TYPES.filter(d => MATRIX[t.move_type][d] === 0) : [];
  const secSE = mech.secondaryMoveType ? TYPES.filter(d => MATRIX[mech.secondaryMoveType] && MATRIX[mech.secondaryMoveType][d] === 2) : [];
  const secNVE = mech.secondaryMoveType ? TYPES.filter(d => MATRIX[mech.secondaryMoveType] && MATRIX[mech.secondaryMoveType][d] === 0.5) : [];
  const secZero = mech.secondaryMoveType ? TYPES.filter(d => MATRIX[mech.secondaryMoveType] && MATRIX[mech.secondaryMoveType][d] === 0) : [];
  const variants = TAGS.filter(x => x.national_dex === t.national_dex);

  detailModalContent.innerHTML = `
    <button class="modal-close" type="button" id="closeModalBtn" title="Đóng (Esc)">✕</button>
    <div class="modal-hero">
      <div class="modal-art">${pokeImgTag(t)}</div>
      <div style="flex:1; min-width:min(100%, 190px);">
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
          <span class="code-chip">${t.code}</span>
          <span style="font-size:0.82rem; color:var(--muted); font-weight:700;">#${t.national_dex} • ${t.grade_category} • ${t.season}</span>
          <span class="pe-badge">PE ${s.poke_energy ?? "—"}</span>
        </div>
        <h2 style="font-size:1.6rem; font-weight:800; margin-bottom:8px;">
          ${t.name}${t.form ? ` <span style="font-size:1.05rem; color:var(--muted); font-weight:600;">(${t.form})</span>` : ""}
        </h2>
        <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:8px;">
          ${t.types.map(typeBadge).join("")}
        </div>
        ${(() => {
          const spInfo = getTagSpecialSkillInfo(t);
          if (spInfo) return `<div class="mechanic-line">✨ ${en ? "Special Technique" : "Tuyệt kỹ đặc biệt"}: <strong>${spInfo.label}</strong></div>`;
          return (t.special_mechanic && t.special_mechanic !== "None") ? `<div class="mechanic-line">✨ ${en ? "Special Mechanic" : "Cơ chế đặc biệt"}: ${t.special_mechanic}</div>` : "";
        })()}
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:6px;">
          <button type="button" class="btn-set-boss" id="modalSetBossBtn">${en ? "🎯 Set as Boss to Find Counters" : "🎯 Chọn thẻ này làm Boss để tìm đội hình khắc chế"}</button>
          <button type="button" class="btn-set-boss" id="modalCompareBtn" style="border-color:rgba(16,185,129,0.45); background:rgba(16,185,129,0.14); color:var(--green);">${en ? "⚖️ Add to Compare" : "⚖️ Thêm vào So Sánh"}</button>
        </div>
      </div>
    </div>

    <div class="modal-grid">
      <div class="modal-card">
        <h4>📊 ${en ? "Back-Side Battle Stats" : "Chỉ Số Chiến Đấu Mặt Sau"} ${totalStats ? `(${en ? "Total" : "Tổng"}: ${totalStats})` : ""}</h4>
        ${statDefs.map(([lbl, val, col, maxV]) => {
          const pct = val ? Math.min(100, Math.round((val / maxV) * 100)) : 0;
          return `
            <div class="bar-row">
              <span style="color:var(--muted); font-weight:700;">${lbl}</span>
              <strong>${val ?? "—"}</strong>
              <div class="bar-track"><div class="bar-fill" style="width:${pct}%; background:${col};"></div></div>
            </div>
          `;
        }).join("")}
      </div>

      <div class="modal-card">
        <h4>⚔️ ${en ? "Tag Attack Move" : "Kỹ Năng Tấn Công Trên Thẻ"}</h4>
        <div style="font-size:1rem; margin-bottom:6px;">
          <strong>${t.move_name || (en ? "TBA" : "Chưa công bố")}</strong> ${typeBadge(t.move_type)}
        </div>
        ${(() => {
          const sp = getMoveSkillProfile(t.move_name, t);
          const spInfo = getTagSpecialSkillInfo(t);
          const zInfo = getTagZMoveProfile(t);
          let gimmickPowNote = "";
          if (zInfo) gimmickPowNote = ` → <strong style="color:#f59e0b;">💎 ${zInfo.zName}: ${Math.round(Math.max(sp.power * 1.68, 205))}</strong>`;
          else if (mech.isGigantamax) gimmickPowNote = ` → <strong style="color:#f43f5e;">✨ ${spInfo ? spInfo.specialName : "G-Max"}: ${Math.round(Math.max(sp.power * 1.52, 180))}</strong>`;
          else if (mech.hasDynamax) gimmickPowNote = ` → <strong style="color:#ec4899;">✨ ${spInfo ? spInfo.specialName : "Max Move"}: ${Math.round(Math.max(sp.power * 1.38, 160))}</strong>`;
          const accCol = sp.rawAcc === "∞" ? "var(--green)" : (typeof sp.rawAcc === "number" && sp.rawAcc <= 80 ? "#f59e0b" : "var(--text)");
          const critCol = sp.critStage >= 3 ? "#f43f5e" : (sp.critStage >= 1 ? "var(--gold)" : "var(--text)");
          return `
            <div style="display:grid; gap:5px; font-size:0.77rem; margin-bottom:10px; padding:8px 10px; border-radius:8px; background:rgba(56,189,248,0.06); border:1px solid rgba(56,189,248,0.2);">
              <div>📌 <span style="color:var(--muted);">${en ? "Category & Power" : "Phân loại & Uy lực"}:</span> <strong style="color:var(--accent);">${en ? (sp.cat === "P" ? "Physical (ATK→DEF)" : "Special (SP.A→SP.D)") : sp.catVi}</strong> • ${en ? "Base Power" : "Uy lực gốc"}: <strong>${sp.power}</strong>${gimmickPowNote}</div>
              <div>🎯 <span style="color:var(--muted);">${en ? "Accuracy" : "Tỷ lệ đánh trúng (Accuracy)"}:</span> <strong style="color:${accCol};">${sp.accText}</strong>${en ? "" : ` • Thực chiến Mezastar: <strong>${sp.mezastarHitText}</strong>`}</div>
              <div>💥 <span style="color:var(--muted);">${en ? "Critical Ratio" : "Tỷ lệ Critical (Chí mạng)"}:</span> <strong style="color:${critCol};">${en ? `${sp.critPct} (${sp.critFraction})` : sp.critDetailVi}</strong></div>
              <div>🌊 <span style="color:var(--muted);">${en ? "AoE Splash Ratio" : "Biên độ đánh lan lân cận"}:</span> <strong>${sp.splashPct}%</strong> ${en ? "of direct hit" : "lực đòn trực diện"}${sp.isWide ? (en ? " (Wide AoE)" : " (Đòn diện rộng AoE)") : ""}</div>
            </div>
            ${(() => {
              const sProf = typeof getSpecialSkillCombatProfile === "function" ? getSpecialSkillCombatProfile(t) : null;
              if (!sProf || sProf.mechanic === "Double Move" || sProf.mechanic === "Tag Move") return "";
              return `
                <div style="display:grid; gap:4px; font-size:0.77rem; margin-bottom:10px; padding:8px 10px; border-radius:8px; background:rgba(168,85,247,0.09); border:1px solid rgba(168,85,247,0.32);">
                  <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                    <strong style="color:var(--purple-txt);">✨ ${en ? "Special Skill" : "Tuyệt kỹ đặc biệt"} (${sProf.mechanic}): ${sProf.name}</strong>
                    ${sProf.type ? miniTypeBadge(sProf.type) : ""}
                  </div>
                  <div>⚡ ${en ? "Power" : "Uy lực"}: <strong style="color:var(--gold);">${sProf.power}</strong> • 🎯 ${en ? "Accuracy" : "Độ chính xác"}: <strong style="color:var(--green);">${sProf.accFull}</strong> • 💥 Crit: <strong>${sProf.critShort}</strong> • 🌊 ${en ? "Splash" : "Lan"}: <strong>${sProf.splashPct}%</strong></div>
                </div>
              `;
            })()}
          `;
        })()}
        ${t.move_type ? `
          <div style="display:grid; gap:7px; font-size:0.8rem;">
            <div><strong style="color:var(--green);">${en ? "Super Effective 2×:" : "Khắc chế x2:"}</strong> ${moveSE.map(typeBadge).join(" ") || (en ? "None" : "Không có")}</div>
            <div><strong style="color:var(--muted);">${en ? "Resisted 0.5×:" : "Bị kháng x0.5:"}</strong> ${moveNVE.map(typeBadge).join(" ") || (en ? "None" : "Không có")}</div>
            ${moveZero.length ? `<div><strong style="color:var(--muted);">${en ? "No Effect 0×:" : "Vô hiệu x0:"}</strong> ${moveZero.map(typeBadge).join(" ")}</div>` : ""}
          </div>
        ` : `<div style="font-size:0.82rem; color:var(--muted);">${en ? "Move type data not yet announced." : "Chưa có dữ liệu hệ chiêu thức cho thẻ sự kiện này."}</div>`}
        ${mech.secondaryMoveType ? `
          <div style="margin-top:10px; padding-top:9px; border-top:1px dashed var(--border);">
            <div style="font-size:0.9rem; margin-bottom:4px;">
              <strong>➕ ${en ? "Follow-up Move" : "Chiêu bồi"} (${mech.hasDoubleMove ? "Double Move" : "Tag Move"}): ${mech.secondaryMoveName}</strong> ${typeBadge(mech.secondaryMoveType)}
              ${renderSkillCompactMetaLine(mech.secondaryMoveName, t)}
            </div>
            <div style="display:grid; gap:6px; font-size:0.78rem; margin-top:6px;">
              <div><strong style="color:var(--green);">${en ? "Follow-up 2×:" : "Chiêu bồi khắc x2:"}</strong> ${secSE.map(typeBadge).join(" ") || (en ? "None" : "Không có")}</div>
              ${secNVE.length ? `<div><strong style="color:var(--muted);">${en ? "Follow-up 0.5×:" : "Chiêu bồi bị kháng x0.5:"}</strong> ${secNVE.map(typeBadge).join(" ")}</div>` : ""}
              ${secZero.length ? `<div><strong style="color:var(--muted);">${en ? "Follow-up 0×:" : "Chiêu bồi vô hiệu x0:"}</strong> ${secZero.map(typeBadge).join(" ")}</div>` : ""}
            </div>
          </div>
        ` : ""}
      </div>
    </div>

    ${(() => {
      const zInfo = getTagZMoveProfile(t);
      if (!zInfo) return "";
      return `
        <div class="modal-card zmove-modal-card" style="margin-bottom:14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:10px;">
            <h4 style="margin:0;">💎 Z-Move: ${zInfo.zName} — ${en ? "Type & Arcade Button Order" : "Hệ & Thứ Tự Phím Bấm"}</h4>
            ${typeBadge(zInfo.zType)}
          </div>
          ${renderZMoveButtonsHtml(zInfo.buttons, "lg")}
        </div>
      `;
    })()}

    <div class="modal-card" style="margin-bottom:14px;">
      <h4>🛡️ ${en ? "Defensive Matchups (When Taking Hits)" : "Tương Khắc Phòng Thủ (Khi Pokémon Này Bị Tấn Công)"}</h4>
      <div style="display:grid; gap:7px; font-size:0.82rem;">
        ${defGroups[4].length ? `<div><strong style="color:#ef4444;">${en ? "4× Weakness:" : "Điểm yếu chí mạng x4:"}</strong> ${defGroups[4].map(typeBadge).join(" ")}</div>` : ""}
        <div><strong style="color:#f59e0b;">${en ? "2× Weakness:" : "Điểm yếu x2:"}</strong> ${defGroups[2].map(typeBadge).join(" ") || (en ? "None" : "Không có")}</div>
        <div><strong style="color:var(--accent);">${en ? "0.5× Resist:" : "Kháng đòn x0.5:"}</strong> ${defGroups[0.5].map(typeBadge).join(" ") || (en ? "None" : "Không có")}</div>
        ${defGroups[0.25].length ? `<div><strong style="color:var(--accent);">${en ? "0.25× Resist:" : "Kháng mạnh x0.25:"}</strong> ${defGroups[0.25].map(typeBadge).join(" ")}</div>` : ""}
        ${defGroups[0].length ? `<div><strong style="color:var(--muted);">${en ? "0× Immune:" : "Miễn nhiễm x0:"}</strong> ${defGroups[0].map(typeBadge).join(" ")}</div>` : ""}
      </div>
    </div>

    <div class="modal-card">
      <h4>🗂️ ${en ? `All Tag Versions of ${t.name} (${variants.length} tags)` : `Tất Cả Phiên Bản Thẻ Của ${t.name} Trong Game (${variants.length} thẻ)`}</h4>
      <div>
        ${variants.map(v => `
          <button type="button" class="variant-pill ${v.code === t.code ? 'current' : ''}" data-vcode="${v.code}">
            <span class="code-chip">${v.code}</span>
            <span>${v.grade_category}</span>
            <span style="color:var(--gold); font-weight:700;">PE ${v.stats.poke_energy ?? "?"}</span>
            <span style="color:var(--muted);">(${v.season})</span>
          </button>
        `).join("")}
      </div>
    </div>
  `;

  const cmpBtn = document.getElementById("modalCompareBtn");
  if (cmpBtn) {
    cmpBtn.onclick = () => {
      if (typeof addTagToCompare === "function") addTagToCompare(t.code);
    };
  }
  detailModal.classList.add("open");
  document.getElementById("closeModalBtn").onclick = closeModal;
  document.getElementById("modalSetBossBtn").onclick = () => {
    selectBossByCode(t.code);
    closeModal();
    switchTab("counterTab");
    if (typeof window.scrollTo === "function") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  detailModalContent.querySelectorAll(".variant-pill").forEach(btn => {
    btn.addEventListener("click", () => openPokemonDetail(btn.dataset.vcode));
  });
}

function initDetailModal() {
  const detailModal = document.getElementById("detailModal");
  if (detailModal) {
    detailModal.addEventListener("click", e => {
      if (e.target === detailModal) closeModal();
    });
  }
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
  });
}
