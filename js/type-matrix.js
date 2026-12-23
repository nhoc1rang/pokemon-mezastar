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

  // Build rows for all Z-Moves that actually exist on English Mezastar tags (5★, 6★, Legacy, Promo), sorted cleanly A→Z by Type
  const activeTypeKeys = Object.keys(ZMOVE_BY_TYPE)
    .filter(tp => (tagsByZType[tp] || []).length > 0)
    .sort((a, b) => a.localeCompare(b));

  const sigList = [...signatureGroups.values()];

  const jpExtraTypeKeys = Object.keys(ZMOVE_BY_TYPE)
    .filter(tp => ZMOVE_BY_TYPE[tp].inMezastar && (tagsByZType[tp] || []).length === 0)
    .sort((a, b) => a.localeCompare(b));

  const renderChartRow = (typeName, zName, crystal, buttons, ownerItems, isSig = false) => `
    <tr>
      <td class="zchart-type-cell">
        <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;">
          ${typeBadge(typeName)}
          ${isSig ? `<span class="code-chip" style="color:var(--gold); border:1px solid rgba(251,191,36,0.45);">Độc quyền</span>` : ""}
        </div>
        <div style="font-size:0.77rem; font-weight:800; color:var(--gold); margin-top:3px;">💎 ${zName}</div>
        <div style="font-size:0.68rem; color:var(--muted);">🔮 ${crystal}</div>
      </td>
      <td class="zchart-btn-cell">
        ${renderZMoveButtonsHtml(buttons, "md")}
      </td>
      <td class="zchart-owners-cell">
        ${ownerItems.length
          ? `<div style="display:flex; flex-wrap:wrap; gap:5px;">
              ${ownerItems.map(item => {
                const tg = item.tag || item;
                return `<span class="skill-owner-chip" data-ztag-code="${tg.code}" title="${tg.grade_category} • ${tg.season}"><strong>${tg.code}</strong> ${tg.name} <small style="color:var(--muted);">(${tg.stars ? tg.stars + "★" : "Promo"})</small></span>`;
              }).join("")}
            </div>`
          : `<span style="font-size:0.73rem; color:var(--muted); font-style:italic;">Chưa phát hành thẻ bản EN (Chỉ có ở bản Nhật)</span>`}
      </td>
    </tr>
  `;

  area.innerHTML = `
    <div class="panel">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
        <div>
          <span class="step-badge" style="background:linear-gradient(135deg,#f59e0b,#d97706);">Z-MOVES • BẢNG PHÍM BẤM TRÁI / PHẢI</span>
          <h3 style="font-size:1.12rem; font-weight:800; margin-top:6px;">🕹️ Bảng Tra Cứu Nhanh Thứ Tự Bấm Nút Trái / Phải Z-Move (Chuẩn Máy Mezastar)</h3>
          <p style="font-size:0.8rem; color:var(--muted); margin-top:3px;">
            Trong Pokémon Mezastar, chỉ những thẻ <strong>5★ Star, 6★ Superstar / Legacy và thẻ Promo đặc biệt</strong> có biểu tượng Pha lê Z mới kích hoạt được Z-Move (tối đa 1 lần/trận). Khi vào hiệu ứng Z-Move, bấm đúng 4 nhịp nút <strong style="color:#60a5fa;">← Trái (Xanh)</strong> và <strong style="color:#fbbf24;">→ Phải (Cam)</strong> theo bảng dưới đây để đạt sát thương tối đa!
          </p>
        </div>
      </div>

      <div class="table-wrap">
        <table class="zchart-table">
          <thead>
            <tr>
              <th>Hệ & Tên Tuyệt Kỹ Z-Move</th>
              <th style="text-align:center;">Thứ Tự 4 Phím Bấm (1 → 2 → 3 → 4)</th>
              <th>Các Thẻ Pokémon Có Z-Move Này (5★ / 6★ / Promo — Nhấn Xem Chi Tiết)</th>
            </tr>
          </thead>
          <tbody>
            ${activeTypeKeys.map(tp => {
              const zDef = ZMOVE_BY_TYPE[tp];
              return renderChartRow(tp, zDef.name, zDef.crystal, zDef.buttons, tagsByZType[tp] || [], false);
            }).join("")}
            ${sigList.map(({ profile: zp, tags }) =>
              renderChartRow(zp.zType, `${zp.zName} (${zp.signatureOwner})`, zp.crystal, zp.buttons, tags, true)
            ).join("")}
            ${jpExtraTypeKeys.map(tp => {
              const zDef = ZMOVE_BY_TYPE[tp];
              return renderChartRow(tp, zDef.name, zDef.crystal, zDef.buttons, [], false);
            }).join("")}
          </tbody>
        </table>
      </div>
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
