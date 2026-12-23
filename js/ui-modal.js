/* ==========================================================================
   ui-modal.js — Theme Switcher, Tab Navigation & Pokémon Detail Modal
   ========================================================================== */

function applyTheme(theme) {
  const switchInp = document.getElementById("themeSwitchInput");
  const switchTxt = document.getElementById("themeSwitchText");
  const isDark = theme === "dark";
  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  if (switchInp) switchInp.checked = isDark;
  if (switchTxt) switchTxt.textContent = isDark ? "Dark" : "Light";
  try {
    localStorage.setItem("mezastar_theme", isDark ? "dark" : "light");
  } catch (e) {}
}

function switchTab(tabId) {
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tabId));
  document.querySelectorAll(".tab-pane").forEach(p => p.classList.toggle("active", p.id === tabId));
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

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });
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

  // Live head-to-head matchup against currently selected Opponents in Custom Builder (if any!)
  const activeOpps = (typeof cbOppCodes !== "undefined" && typeof cbOppCount !== "undefined")
    ? cbOppCodes.slice(0, cbOppCount).map((c, idx) => c && TAG_BY_CODE[c] ? { idx, op: TAG_BY_CODE[c] } : null).filter(Boolean)
    : [];
  const liveMatchupSection = activeOpps.length ? `
    <div class="modal-card" style="margin-bottom:14px; border-color:rgba(59,130,246,0.45);">
      <h4>🎯 So Kèo Tương Khắc & Sát Thương Trực Tiếp Với Đội Đối Thủ Đang Chọn</h4>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(min(100%, 200px), 1fr)); gap:8px; font-size:0.78rem;">
        ${activeOpps.map(({ idx, op }) => {
          const dOut = calcDirectCombatDamage(t, op, { rouletteVal: 70, isDirectTarget: true });
          const dIn = calcDirectCombatDamage(op, t, { rouletteVal: 50, isDirectTarget: true });
          const mySpd = getEffectiveCombatStats(t).speed;
          const opSpd = getEffectiveCombatStats(op).speed;
          const diff = mySpd - opSpd;
          return `
            <div style="padding:8px 10px; border-radius:10px; background:var(--bg-panel); border:1px solid var(--border); display:grid; gap:3px;">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <strong>#${idx + 1} ${op.name}</strong>
                <span style="font-weight:700; color:${diff >= 0 ? 'var(--green)' : '#f59e0b'};">${diff >= 0 ? `🟦+${diff} SPD` : `🟥${diff} SPD`}</span>
              </div>
              <div style="color:${dOut.bestMult >= 2 ? 'var(--green)' : (dOut.bestMult < 1 ? 'var(--muted)' : 'var(--text)')};">
                ⚔️ Đánh địch: <strong>x${dOut.bestMult} (-${dOut.totalDmg} HP • ${dOut.pctOfDefHp}%)</strong>
              </div>
              <div style="color:${dIn.bestMult > 1 ? '#f87171' : (dIn.bestMult < 1 ? 'var(--accent)' : 'var(--muted)')};">
                🛡️ Nhận từ địch: <strong>x${dIn.bestMult} (-${dIn.totalDmg} HP • ${dIn.pctOfDefHp}%)</strong>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  ` : "";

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
        ${t.special_mechanic && t.special_mechanic !== "None" ? `<div class="mechanic-line">✨ Cơ chế đặc biệt: ${t.special_mechanic}</div>` : ""}
        <button type="button" class="btn-set-boss" id="modalSetBossBtn">🎯 Chọn thẻ này làm Boss để tìm đội hình khắc chế</button>
      </div>
    </div>

    <div class="modal-grid">
      <div class="modal-card">
        <h4>📊 Chỉ Số Chiến Đấu Mặt Sau ${totalStats ? `(Tổng: ${totalStats})` : ""}</h4>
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
        <h4>⚔️ Kỹ Năng Tấn Công Trên Thẻ</h4>
        <div style="font-size:1rem; margin-bottom:6px;">
          <strong>${t.move_name || "Chưa công bố"}</strong> ${typeBadge(t.move_type)}
        </div>
        ${(() => {
          const sp = getMoveSkillProfile(t.move_name, t);
          let gimmickPowNote = "";
          if (mech.hasZMove) gimmickPowNote = ` → <strong style="color:#f59e0b;">Z-Move: ${Math.round(Math.max(sp.power * 1.68, 205))}</strong>`;
          else if (mech.isGigantamax) gimmickPowNote = ` → <strong style="color:#f43f5e;">G-Max: ${Math.round(Math.max(sp.power * 1.52, 180))}</strong>`;
          else if (mech.hasDynamax) gimmickPowNote = ` → <strong style="color:#ec4899;">Max Move: ${Math.round(Math.max(sp.power * 1.38, 160))}</strong>`;
          const accCol = sp.rawAcc === "∞" ? "var(--green)" : (typeof sp.rawAcc === "number" && sp.rawAcc <= 80 ? "#f59e0b" : "var(--text)");
          const critCol = sp.critStage >= 3 ? "#f43f5e" : (sp.critStage >= 1 ? "var(--gold)" : "var(--text)");
          return `
            <div style="display:grid; gap:5px; font-size:0.77rem; margin-bottom:10px; padding:8px 10px; border-radius:8px; background:rgba(56,189,248,0.06); border:1px solid rgba(56,189,248,0.2);">
              <div>📌 <span style="color:var(--muted);">Phân loại & Uy lực:</span> <strong style="color:var(--accent);">${sp.catVi}</strong> • Uy lực gốc: <strong>${sp.power}</strong>${gimmickPowNote}</div>
              <div>🎯 <span style="color:var(--muted);">Tỷ lệ đánh trúng (Accuracy):</span> Gốc <strong style="color:${accCol};">${sp.accText}</strong> • Thực chiến Mezastar: <strong>${sp.mezastarHitText}</strong></div>
              <div>💥 <span style="color:var(--muted);">Tỷ lệ Critical (Chí mạng):</span> <strong style="color:${critCol};">${sp.critDetailVi}</strong></div>
              <div>🌊 <span style="color:var(--muted);">Biên độ đánh lan lân cận:</span> <strong>${sp.splashPct}%</strong> lực đòn trực diện${sp.isWide ? " (Đòn diện rộng AoE)" : ""}</div>
            </div>
          `;
        })()}
        ${t.move_type ? `
          <div style="display:grid; gap:7px; font-size:0.8rem;">
            <div><strong style="color:var(--green);">Khắc chế x2:</strong> ${moveSE.map(typeBadge).join(" ") || "Không có"}</div>
            <div><strong style="color:var(--muted);">Bị kháng x0.5:</strong> ${moveNVE.map(typeBadge).join(" ") || "Không có"}</div>
            ${moveZero.length ? `<div><strong style="color:var(--muted);">Vô hiệu x0:</strong> ${moveZero.map(typeBadge).join(" ")}</div>` : ""}
          </div>
        ` : `<div style="font-size:0.82rem; color:var(--muted);">Chưa có dữ liệu hệ chiêu thức cho thẻ sự kiện này.</div>`}
        ${mech.secondaryMoveType ? `
          <div style="margin-top:10px; padding-top:9px; border-top:1px dashed var(--border);">
            <div style="font-size:0.9rem; margin-bottom:4px;">
              <strong>➕ Chiêu bồi (${mech.hasDoubleMove ? "Double Move" : "Tag Move"}): ${mech.secondaryMoveName}</strong> ${typeBadge(mech.secondaryMoveType)}
              ${renderSkillCompactMetaLine(mech.secondaryMoveName, t)}
            </div>
            <div style="display:grid; gap:6px; font-size:0.78rem; margin-top:6px;">
              <div><strong style="color:var(--green);">Chiêu bồi khắc x2:</strong> ${secSE.map(typeBadge).join(" ") || "Không có"}</div>
              ${secNVE.length ? `<div><strong style="color:var(--muted);">Chiêu bồi bị kháng x0.5:</strong> ${secNVE.map(typeBadge).join(" ")}</div>` : ""}
              ${secZero.length ? `<div><strong style="color:var(--muted);">Chiêu bồi vô hiệu x0:</strong> ${secZero.map(typeBadge).join(" ")}</div>` : ""}
            </div>
          </div>
        ` : ""}
      </div>
    </div>

    ${(() => {
      const zInfo = getTagZMoveProfile(t);
      if (!zInfo) return "";
      const zSE = TYPES.filter(d => MATRIX[zInfo.zType] && MATRIX[zInfo.zType][d] === 2);
      const zNVE = TYPES.filter(d => MATRIX[zInfo.zType] && MATRIX[zInfo.zType][d] === 0.5);
      const zZero = TYPES.filter(d => MATRIX[zInfo.zType] && MATRIX[zInfo.zType][d] === 0);
      return `
        <div class="modal-card zmove-modal-card" style="margin-bottom:14px;">
          <h4>💎 Tuyệt Kỹ Z-Move & Thứ Tự Bấm Phím Trái / Phải Trên Máy (${zInfo.isSignature ? "Z-Move Độc Quyền Pokémon" : "Z-Move Theo Hệ"})</h4>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
            <div style="font-size:1.05rem;">
              <strong style="color:var(--gold);">${zInfo.zName}</strong>
              <span style="font-size:0.82rem; color:var(--muted);"> — ${zInfo.zNameVi}</span>
            </div>
            <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
              ${typeBadge(zInfo.zType)}
              <span class="pe-badge" style="font-size:0.76rem;">🔮 ${zInfo.crystal}</span>
            </div>
          </div>

          <div style="padding:10px 12px; border-radius:11px; background:var(--bg-panel); border:1px solid rgba(251,191,36,0.45); margin-bottom:10px;">
            <div style="font-size:0.78rem; font-weight:800; color:var(--text); margin-bottom:7px;">
              🕹️ Thứ tự 4 nhịp bấm nút <span style="color:#60a5fa;">← Trái (Xanh)</span> / <span style="color:#fbbf24;">→ Phải (Cam)</span> khi kích hoạt Z-Move:
            </div>
            ${renderZMoveButtonsHtml(zInfo.buttons, "lg")}
          </div>

          <div style="display:grid; gap:6px; font-size:0.8rem; padding:9px 11px; border-radius:9px; background:var(--bg-panel); border:1px solid var(--border); margin-bottom:9px;">
            <div>⚡ <span style="color:var(--muted);">Nâng cấp uy lực:</span> Từ chiêu gốc <strong>${zInfo.baseMoveName} (${zInfo.basePower})</strong> → Uy lực Z chuẩn: <strong style="color:var(--gold);">${zInfo.canonicalZPower}</strong> • Lực công máy Mezastar: <strong style="color:var(--gold);">${zInfo.mezastarZPower}</strong> (${zInfo.catVi})</div>
            <div>🎯 <span style="color:var(--muted);">Độ chính xác & Đánh lan:</span> <strong style="color:var(--green);">∞ Tất trúng 100%</strong> • <strong>🌊 Quét toàn sân ${zInfo.aoeSplashPct}%</strong> lực đòn lên cả 3 đối thủ • 🛡️ Xuyên giảm khiên Boss/Dynamax</div>
            <div>✨ <span style="color:var(--muted);">Đặc tính & Giới hạn:</span> ${zInfo.specialEffectVi} (Tối đa <strong>1 lần Z-Move / máy / trận</strong>)</div>
          </div>
          <div style="display:grid; gap:6px; font-size:0.79rem;">
            <div><strong style="color:var(--green);">Z-Move khắc chế x2:</strong> ${zSE.map(typeBadge).join(" ") || "Không có"}</div>
            ${zNVE.length ? `<div><strong style="color:var(--muted);">Z-Move bị kháng x0.5:</strong> ${zNVE.map(typeBadge).join(" ")}</div>` : ""}
            ${zZero.length ? `<div><strong style="color:var(--muted);">Z-Move vô hiệu x0:</strong> ${zZero.map(typeBadge).join(" ")}</div>` : ""}
          </div>
        </div>
      `;
    })()}

    ${liveMatchupSection}

    <div class="modal-card" style="margin-bottom:14px;">
      <h4>🛡️ Tương Khắc Phòng Thủ (Khi Pokémon Này Bị Tấn Công)</h4>
      <div style="display:grid; gap:7px; font-size:0.82rem;">
        ${defGroups[4].length ? `<div><strong style="color:#ef4444;">Điểm yếu chí mạng x4:</strong> ${defGroups[4].map(typeBadge).join(" ")}</div>` : ""}
        <div><strong style="color:#f59e0b;">Điểm yếu x2:</strong> ${defGroups[2].map(typeBadge).join(" ")}</div>
        <div><strong style="color:var(--accent);">Kháng đòn x0.5:</strong> ${defGroups[0.5].map(typeBadge).join(" ") || "Không có"}</div>
        ${defGroups[0.25].length ? `<div><strong style="color:var(--accent);">Kháng mạnh x0.25:</strong> ${defGroups[0.25].map(typeBadge).join(" ")}</div>` : ""}
        ${defGroups[0].length ? `<div><strong style="color:var(--muted);">Miễn nhiễm x0:</strong> ${defGroups[0].map(typeBadge).join(" ")}</div>` : ""}
      </div>
    </div>

    <div class="modal-card">
      <h4>🗂️ Tất Cả Phiên Bản Thẻ Của ${t.name} Trong Game (${variants.length} thẻ)</h4>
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
