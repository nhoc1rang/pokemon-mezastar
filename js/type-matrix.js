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

  const en = typeof isEn === "function" && isEn();
  document.getElementById("calcResultArea").innerHTML = `
    <div style="display:grid; gap:8px; font-size:0.86rem;">
      <div><strong style="color:#ef4444;">${en ? "4× Weakness:" : "Điểm yếu x4:"}</strong> ${groups[4].map(typeBadge).join(" ") || (en ? "None" : "Không có")}</div>
      <div><strong style="color:#f59e0b;">${en ? "2× Weakness:" : "Điểm yếu x2:"}</strong> ${groups[2].map(typeBadge).join(" ") || (en ? "None" : "Không có")}</div>
      <div><strong style="color:var(--accent);">${en ? "0.5× Resist:" : "Kháng x0.5:"}</strong> ${groups[0.5].map(typeBadge).join(" ") || (en ? "None" : "Không có")}</div>
      <div><strong style="color:var(--accent);">${en ? "0.25× Double Resist:" : "Kháng mạnh x0.25:"}</strong> ${groups[0.25].map(typeBadge).join(" ") || (en ? "None" : "Không có")}</div>
      <div><strong style="color:var(--muted);">${en ? "0× Immune:" : "Miễn nhiễm x0:"}</strong> ${groups[0].map(typeBadge).join(" ") || (en ? "None" : "Không có")}</div>
    </div>
  `;
}

function renderMatrix() {
  const en = typeof isEn === "function" && isEn();
  let html = `<thead><tr><th class="matrix-corner">${en ? "⚔️Atk \\ 🛡️Def" : "⚔️Công \\ 🛡️Thủ"}</th>`
    + TYPES.map(t => `<th data-col-def="${t}">${t.slice(0, 3).toUpperCase()}${en ? "" : `<br><small>${VI[t]}</small>`}</th>`).join("")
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
        const isEnNow = typeof isEn === "function" && isEn();
        const verdict = v === 2
          ? `<strong style="color:var(--green);">${isEnNow ? "🔥 Super Effective 2× (200% dmg)" : "🔥 Khắc chế x2 (200% sát thương)"}</strong>`
          : v === 0.5
            ? `<strong style="color:#f87171;">${isEnNow ? "🛡️ Resisted 0.5× (50% dmg)" : "🛡️ Bị kháng x0.5 (50% sát thương)"}</strong>`
            : v === 0
              ? `<strong style="color:var(--muted);">${isEnNow ? "🚫 Immune 0× (0 dmg)" : "🚫 Vô hiệu x0 (0 sát thương)"}</strong>`
              : `<strong>${isEnNow ? "⚖️ Normal 1× (100% dmg)" : "⚖️ Sát thương chuẩn x1 (100%)"}</strong>`;
        readout.innerHTML = isEnNow
          ? `⚔️ ${miniTypeBadge(atk)} move → 🛡️ ${miniTypeBadge(def)} Pokémon: ${verdict}`
          : `⚔️ Chiêu ${miniTypeBadge(atk)} tấn công → 🛡️ Pokémon hệ ${miniTypeBadge(def)} phòng thủ: ${verdict}`;
      }
    });
  });
}

function setSectionCollapsibleState(bodyEl, btnEl, isOpen, storageKey) {
  if (!bodyEl || !btnEl) return;
  const en = typeof isEn === "function" && isEn();
  bodyEl.style.display = isOpen ? "" : "none";
  btnEl.setAttribute("aria-expanded", isOpen ? "true" : "false");
  btnEl.textContent = isOpen ? (en ? "Hide ▴" : "Ẩn bảng ▴") : (en ? "Show ▾" : "Hiện bảng ▾");
  btnEl.classList.toggle("collapsed", !isOpen);
  if (storageKey) {
    try {
      localStorage.setItem(storageKey, isOpen ? "1" : "0");
    } catch (e) {}
  }
}

function renderZMoveCatalog() {
  const area = document.getElementById("zmoveCatalogArea");
  if (!area) return;

  const activeTypeKeys = Object.keys(ZMOVE_BY_TYPE)
    .filter(tp => ZMOVE_BY_TYPE[tp].inMezastar && ZMOVE_BY_TYPE[tp].buttons)
    .sort((a, b) => a.localeCompare(b));

  // Only list an extra signature row if its button combo actually differs from its elemental Z-Move type AND exists in TAGS
  const activeSigNames = new Set(
    TAGS.map(t => getTagZMoveProfile(t)).filter(z => z && z.isSignature).map(z => z.zName.toLowerCase())
  );
  const sigRows = Object.entries(EXCLUSIVE_ZMOVES)
    .filter(([k, s]) => s.buttons && activeSigNames.has(k))
    .map(([, s]) => s)
    .filter(s => {
      const baseBtns = ZMOVE_BY_TYPE[s.type]?.buttons;
      return !baseBtns || baseBtns.join("") !== s.buttons.join("");
    });

  const en = typeof isEn === "function" && isEn();
  const savedOpen = (() => {
    try { return localStorage.getItem("mezastar_zmove_open"); } catch (e) { return null; }
  })();
  const isZOpen = savedOpen !== "0";

  area.innerHTML = `
    <div class="panel">
      <div class="collapsible-panel-head" id="zmovePanelHead">
        <h3 style="margin:0; font-size:1rem;">🕹️ ${en ? "Z-Move Left / Right Button Order by Move Type" : "Thứ Tự Phím Bấm Trái / Phải Z-Move Theo Hệ Chiêu Z"}</h3>
        <button type="button" class="section-collapse-btn" id="zmoveToggleBtn" aria-expanded="${isZOpen ? 'true' : 'false'}">${isZOpen ? (en ? "Hide ▴" : "Ẩn bảng ▴") : (en ? "Show ▾" : "Hiện bảng ▾")}</button>
      </div>
      <div id="zmoveCollapsibleBody" style="margin-top:12px; ${isZOpen ? '' : 'display:none;'}">
        <div style="font-size:0.77rem; color:var(--muted); margin-bottom:10px;">
          ${en
            ? '💡 Based on the <strong>Z-Move Crystal type on the back of the tag</strong> — for dual-type Pokémon, match the Z-Move type icon (e.g. Garchomp <code>2-4-009</code> Dragon/Ground uses <strong>Ground</strong> Z-Move, Mimikyu <code>1-4-007</code> Ghost/Fairy uses <strong>Fairy</strong> Z-Move).'
            : '💡 Tính theo <strong>hệ của chiêu Z-Move (Pha lê Z in trên thẻ)</strong> — với Pokémon song hệ, hãy tra theo hệ chiêu Z-Move trên mặt sau thẻ (VD: Garchomp <code>2-4-009</code> hệ Rồng/Đất dùng Z-Move hệ <strong>Ground (Đất)</strong>, Mimikyu <code>1-4-007</code> hệ Ma/Tiên dùng Z-Move hệ <strong>Fairy (Tiên)</strong>).'}
        </div>
        <div class="zquick-grid">
          ${activeTypeKeys.map(tp => `
            <div class="zquick-row">
              <div>${typeBadge(tp)}</div>
              <div>${renderZMoveButtonsHtml(ZMOVE_BY_TYPE[tp].buttons, "md")}</div>
            </div>
          `).join("")}
          ${sigRows.map(sig => `
            <div class="zquick-row">
              <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                ${typeBadge(sig.type)}
                <span class="code-chip" style="font-size:0.68rem; padding:2px 6px; color:var(--gold);">${sig.owner}</span>
              </div>
              <div>${renderZMoveButtonsHtml(sig.buttons, "md")}</div>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;

  const head = document.getElementById("zmovePanelHead");
  const btn = document.getElementById("zmoveToggleBtn");
  const body = document.getElementById("zmoveCollapsibleBody");
  let openState = isZOpen;
  if (head && btn && body) {
    head.onclick = () => {
      openState = !openState;
      setSectionCollapsibleState(body, btn, openState, "mezastar_zmove_open");
    };
  }
}

function initTypeMatrixTab() {
  const en = typeof isEn === "function" && isEn();
  const calcT1 = document.getElementById("calcType1");
  const calcT2 = document.getElementById("calcType2");
  calcT1.innerHTML = TYPES.map(t => `<option value="${t}">${en ? t : `${t} (${VI[t]})`}</option>`).join("");
  calcT2.innerHTML = `<option value="">${en ? "(No 2nd Type)" : "(Không có hệ 2)"}</option>` + TYPES.map(t => `<option value="${t}">${en ? t : `${t} (${VI[t]})`}</option>`).join("");
  calcT1.value = "Dragon";
  calcT2.value = "Flying";

  calcT1.addEventListener("change", renderDualCalc);
  calcT2.addEventListener("change", renderDualCalc);

  renderDualCalc();
  renderMatrix();
  renderZMoveCatalog();

  const mHead = document.getElementById("matrixPanelHead");
  const mBtn = document.getElementById("matrixToggleBtn");
  const mBody = document.getElementById("matrixCollapsibleBody");
  if (mHead && mBtn && mBody) {
    const savedMatrixOpen = (() => {
      try { return localStorage.getItem("mezastar_matrix_open"); } catch (e) { return null; }
    })();
    let mOpen = savedMatrixOpen !== "0";
    setSectionCollapsibleState(mBody, mBtn, mOpen, null);
    mHead.onclick = () => {
      mOpen = !mOpen;
      setSectionCollapsibleState(mBody, mBtn, mOpen, "mezastar_matrix_open");
    };
  }
}
