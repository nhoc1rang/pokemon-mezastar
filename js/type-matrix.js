/* ==========================================================================
   type-matrix.js — Tab ⚡ Ma Trận 18 Hệ & Dual-Type Weakness Calculator
   ========================================================================== */

function renderDualCalc() {
  const calcT1 = document.getElementById("calcType1");
  const calcT2 = document.getElementById("calcType2");
  const defs = [calcT1.value];
  if (calcT2.value && calcT2.value !== calcT1.value) defs.push(calcT2.value);

  const groups = { 4: [], 2: [], 0.5: [], 0.25: [], 0: [] };
  for (const atk of TYPES) {
    const m = calcMult(atk, defs);
    if (groups[m]) groups[m].push(atk);
  }

  document.getElementById("calcResultArea").innerHTML = `
    <div style="display:grid; gap:8px; font-size:0.86rem;">
      <div><strong style="color:#ef4444;">Điểm yếu x4:</strong> ${groups[4].map(typeBadge).join(" ") || "Không có"}</div>
      <div><strong style="color:#f59e0b;">Điểm yếu x2:</strong> ${groups[2].map(typeBadge).join(" ") || "Không có"}</div>
      <div><strong style="color:var(--accent);">Kháng x0.5:</strong> ${groups[0.5].map(typeBadge).join(" ") || "Không có"}</div>
      <div><strong style="color:var(--accent);">Kháng mạnh x0.25:</strong> ${groups[0.25].map(typeBadge).join(" ") || "Không có"}</div>
      <div><strong style="color:var(--muted);">Miễn nhiễm x0:</strong> ${groups[0].map(typeBadge).join(" ") || "Không có"}</div>
    </div>
  `;
}

function renderMatrix() {
  let html = `<thead><tr><th class="matrix-corner">⚔️Công \\ 🛡️Thủ</th>`
    + TYPES.map(t => `<th data-col-def="${t}">${t.slice(0, 3).toUpperCase()}<br><small>${VI[t]}</small></th>`).join("")
    + `</tr></thead><tbody>`;
  for (const atk of TYPES) {
    html += `<tr data-row-atk="${atk}"><th class="matrix-atk-head" data-head-atk="${atk}">${typeBadge(atk)}</th>`;
    for (const def of TYPES) {
      const v = MATRIX[atk][def];
      const cls = v === 2 ? "cell-2" : v === 0.5 ? "cell-half" : v === 0 ? "cell-0" : "";
      const txt = v === 2 ? "2×" : v === 0.5 ? "½" : v === 0 ? "0" : "·";
      html += `<td class="${cls}" data-atk="${atk}" data-def="${def}" data-val="${v}">${txt}</td>`;
    }
    html += `</tr>`;
  }
  html += `</tbody>`;

  const tbl = document.getElementById("matrixTable");
  tbl.innerHTML = html;

  const readout = document.getElementById("matrixActiveReadout");
  tbl.querySelectorAll("td[data-atk]").forEach(td => {
    td.addEventListener("click", () => {
      const atk = td.dataset.atk;
      const def = td.dataset.def;
      const v = parseFloat(td.dataset.val);

      tbl.querySelectorAll(".matrix-row-hl").forEach(el => el.classList.remove("matrix-row-hl"));
      tbl.querySelectorAll(".matrix-col-hl").forEach(el => el.classList.remove("matrix-col-hl"));
      tbl.querySelectorAll(".matrix-head-hl").forEach(el => el.classList.remove("matrix-head-hl"));
      tbl.querySelectorAll(".matrix-cell-active").forEach(el => el.classList.remove("matrix-cell-active"));

      const row = tbl.querySelector(`tr[data-row-atk="${atk}"]`);
      if (row) row.classList.add("matrix-row-hl");
      tbl.querySelectorAll(`td[data-def="${def}"]`).forEach(c => c.classList.add("matrix-col-hl"));
      const colHead = tbl.querySelector(`th[data-col-def="${def}"]`);
      const rowHead = tbl.querySelector(`th[data-head-atk="${atk}"]`);
      if (colHead) colHead.classList.add("matrix-head-hl");
      if (rowHead) rowHead.classList.add("matrix-head-hl");
      td.classList.add("matrix-cell-active");

      if (readout) {
        const verdict = v === 2
          ? `<strong style="color:var(--green);">🔥 Khắc chế x2 (200% sát thương)</strong>`
          : v === 0.5
            ? `<strong style="color:#f87171;">🛡️ Bị kháng x0.5 (50% sát thương)</strong>`
            : v === 0
              ? `<strong style="color:var(--muted);">🚫 Vô hiệu x0 (0 sát thương)</strong>`
              : `<strong>⚖️ Sát thương chuẩn x1 (100%)</strong>`;
        readout.innerHTML = `⚔️ Chiêu ${miniTypeBadge(atk)} tấn công → 🛡️ Pokémon hệ ${miniTypeBadge(def)} phòng thủ: ${verdict}`;
      }
    });
  });
}

function renderZMoveCatalog() {
  const area = document.getElementById("zmoveCatalogArea");
  if (!area) return;

  // Group all Z-Move tags in TAGS by zType and signature status
  const tagsByZType = Object.fromEntries(TYPES.map(tp => [tp, []]));
  const signatureGroups = new Map();

  for (const t of TAGS) {
    const z = getTagZMoveProfile(t);
    if (!z) continue;
    if (z.isSignature) {
      if (!signatureGroups.has(z.zName)) {
        signatureGroups.set(z.zName, { profile: z, tags: [] });
      }
      signatureGroups.get(z.zName).tags.push(t);
    } else if (tagsByZType[z.zType]) {
      tagsByZType[z.zType].push({ tag: t, z });
    }
  }

  const sigList = [...signatureGroups.values()];

  area.innerHTML = `
    <div class="panel">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
        <div>
          <span class="step-badge" style="background:linear-gradient(135deg,#f59e0b,#d97706);">TUYỆT KỸ Z-MOVE • 18 HỆ & ĐỘC QUYỀN</span>
          <h3 style="font-size:1.12rem; font-weight:800; margin-top:6px;">💎 Thông Tin Tuyệt Kỹ Z-Move Của 18 Hệ & Cơ Chế Thực Chiến Mezastar</h3>
          <p style="font-size:0.8rem; color:var(--muted); margin-top:3px;">
            Mỗi hệ trong 18 hệ đều có một viên <strong>Pha Lê Z (Z-Crystal)</strong> nâng cấp chiêu tấn công cùng hệ thành <strong>Tuyệt kỹ Z-Move</strong>. Trên máy thùng Pokémon Mezastar, Z-Move mang <strong>🎯 Độ chính xác Tất trúng ∞ (100%)</strong>, <strong>🌊 Quét sát thương lan 90% toàn sân (cả 3 đối thủ)</strong>, <strong>🛡️ Xuyên giảm khiên Boss/Dynamax</strong> và kích hoạt mini-game <strong>nhấp nút "2 Giây Vàng" (MAX ×1.12)</strong> (tối đa 1 lần Z-Move mỗi máy/trận).
          </p>
        </div>
      </div>

      <div class="zmove-scale-bar">
        <strong>⚡ Quy đổi Uy lực Chiêu gốc → Uy lực Z-Move chuẩn:</strong>
        <span>≤55 → <strong>100</strong></span> •
        <span>60–65 → <strong>120</strong></span> •
        <span>70–75 → <strong>140</strong></span> •
        <span>80–85 → <strong>160</strong></span> •
        <span>90–95 → <strong>175</strong></span> •
        <span>100 → <strong>180</strong></span> •
        <span>110 → <strong>185</strong></span> •
        <span>120–125 → <strong>190</strong></span> •
        <span>130 → <strong>195</strong></span> •
        <span>≥140 → <strong>200</strong></span>
      </div>

      <div class="zmove-type-grid">
        ${TYPES.map(tp => {
          const zDef = ZMOVE_BY_TYPE[tp];
          const seTargets = TYPES.filter(def => MATRIX[tp] && MATRIX[tp][def] === 2);
          const nveTargets = TYPES.filter(def => MATRIX[tp] && (MATRIX[tp][def] === 0.5 || MATRIX[tp][def] === 0));
          const owners = tagsByZType[tp] || [];
          return `
            <div class="zmove-type-card">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
                ${typeBadge(tp)}
                <span class="pe-badge" style="font-size:0.72rem; padding:2px 8px;">🔮 ${zDef.crystal}</span>
              </div>

              <div>
                <div style="font-size:0.98rem; font-weight:800; color:var(--gold);">💎 ${zDef.name}</div>
                <div style="font-size:0.75rem; color:var(--muted);">${zDef.nameVi}</div>
              </div>

              <div style="font-size:0.73rem; padding:6px 8px; border-radius:8px; background:var(--bg-panel); border:1px solid var(--border); display:grid; gap:3px;">
                <div>⚡ <strong>Uy lực Z:</strong> ${zDef.powerRange} <span style="color:var(--muted);">(Vật lý / Đặc biệt theo chiêu gốc)</span></div>
                <div>🎯 <strong>Trúng:</strong> <strong style="color:var(--green);">∞ Tất trúng 100%</strong> • 🌊 <strong>Lan:</strong> <strong>90%</strong></div>
              </div>

              <div style="font-size:0.73rem; display:grid; gap:4px;">
                <div><strong style="color:var(--green);">⚔️ Khắc x2:</strong> ${seTargets.map(d => miniTypeBadge(d)).join(" ") || "Không có"}</div>
                ${nveTargets.length ? `<div><strong style="color:var(--muted);">🛡️ Kháng/Vô hiệu:</strong> ${nveTargets.map(d => miniTypeBadge(d, MATRIX[tp][d] === 0 ? " ×0" : "")).join(" ")}</div>` : ""}
              </div>

              <div style="margin-top:auto; padding-top:7px; border-top:1px dashed var(--border); font-size:0.72rem;">
                <div style="color:var(--muted); margin-bottom:4px; font-weight:700;">
                  🏷️ Thẻ Mezastar sở hữu (${owners.length} thẻ):
                </div>
                ${owners.length
                  ? `<div style="display:flex; flex-wrap:wrap; gap:4px;">
                      ${owners.map(({ tag, z }) => `<span class="skill-owner-chip" data-ztag-code="${tag.code}" title="${tag.season} • Chiêu gốc: ${z.baseMoveName} (${z.basePower}) → Z-Power ${z.canonicalZPower}"><strong>${tag.code}</strong> ${tag.name} <small style="color:var(--gold);">(Z-${z.canonicalZPower})</small></span>`).join("")}
                    </div>`
                  : `<span style="color:var(--muted); font-style:italic;">Chưa phát hành thẻ Z-Move hệ này ở bản EN</span>`}
              </div>
            </div>
          `;
        }).join("")}
      </div>

      ${sigList.length ? `
        <div style="margin-top:18px; padding-top:16px; border-top:1px solid var(--border);">
          <h4 style="font-size:0.96rem; font-weight:800; color:var(--gold); margin-bottom:10px;">🌟 Tuyệt Kỹ Z-Move Độc Quyền Theo Pokémon Có Trong Kho Thẻ Mezastar</h4>
          <div class="analysis-grid" style="margin-bottom:0;">
            ${sigList.map(({ profile: zp, tags }) => `
              <div class="zmove-type-card" style="border-color:rgba(251,191,36,0.5);">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
                  ${typeBadge(zp.zType)}
                  <span class="pe-badge" style="font-size:0.73rem;">🔮 ${zp.crystal} • Độc quyền ${zp.signatureOwner}</span>
                </div>
                <div>
                  <div style="font-size:1rem; font-weight:800; color:var(--gold);">💎 ${zp.zName}</div>
                  <div style="font-size:0.76rem; color:var(--muted);">${zp.zNameVi}</div>
                </div>
                <div style="font-size:0.75rem; line-height:1.42; padding:7px 9px; border-radius:8px; background:var(--bg-panel); border:1px solid rgba(251,191,36,0.3);">
                  ⚡ Chiêu gốc <strong>${zp.baseMoveName}</strong> → Uy lực Z cố định: <strong style="color:var(--gold);">${zp.canonicalZPower}</strong> (Mezastar <strong>${zp.mezastarZPower}</strong> • ${zp.catVi})<br>
                  ✨ ${zp.specialEffectVi}
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:5px;">
                  ${tags.map(tg => `<span class="skill-owner-chip" data-ztag-code="${tg.code}"><strong>${tg.code}</strong> ${tg.name}${tg.form ? " (" + tg.form + ")" : ""}</span>`).join("")}
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      ` : ""}
    </div>
  `;

  area.querySelectorAll("[data-ztag-code]").forEach(chip => {
    chip.onclick = () => openPokemonDetail(chip.dataset.ztagCode);
  });
}

function initTypeMatrixTab() {
  const calcT1 = document.getElementById("calcType1");
  const calcT2 = document.getElementById("calcType2");
  calcT1.innerHTML = TYPES.map(t => `<option value="${t}">${t} (${VI[t]})</option>`).join("");
  calcT2.innerHTML = `<option value="">(Không có hệ 2)</option>` + TYPES.map(t => `<option value="${t}">${t} (${VI[t]})</option>`).join("");
  calcT1.value = "Dragon";
  calcT2.value = "Flying";

  calcT1.addEventListener("change", renderDualCalc);
  calcT2.addEventListener("change", renderDualCalc);

  renderDualCalc();
  renderMatrix();
  renderZMoveCatalog();
}
