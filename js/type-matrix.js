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
  let html = `<thead><tr><th>Công \\ Thủ</th>` + TYPES.map(t => `<th>${t.slice(0, 3).toUpperCase()}<br><small>${VI[t]}</small></th>`).join("") + `</tr></thead><tbody>`;
  for (const atk of TYPES) {
    html += `<tr><th style="text-align:left;">${typeBadge(atk)}</th>`;
    for (const def of TYPES) {
      const v = MATRIX[atk][def];
      const cls = v === 2 ? "cell-2" : v === 0.5 ? "cell-half" : v === 0 ? "cell-0" : "";
      const txt = v === 2 ? "2×" : v === 0.5 ? "½" : v === 0 ? "0" : "·";
      html += `<td class="${cls}">${txt}</td>`;
    }
    html += `</tr>`;
  }
  html += `</tbody>`;
  document.getElementById("matrixTable").innerHTML = html;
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
}
