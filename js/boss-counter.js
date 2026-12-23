/* ==========================================================================
   boss-counter.js — Tab 🎯 Khắc Boss Đơn (Boss Autocomplete & Top 3 Counters)
   ========================================================================== */

let currentBossCode = "1-1-001";
let suggestMatches = [];
let highlightIdx = -1;

function formatBossInputLabel(t) {
  return `[${t.code}] ${t.name}${t.form ? ` (${t.form})` : ""} — ${t.grade_category} (${t.season})`;
}

function selectBossByCode(code) {
  const t = TAG_BY_CODE[code];
  if (!t) return;
  currentBossCode = code;
  const bossSearchInput = document.getElementById("bossSearchInput");
  const bossSuggestMenu = document.getElementById("bossSuggestMenu");
  if (bossSearchInput) bossSearchInput.value = formatBossInputLabel(t);
  if (bossSuggestMenu) bossSuggestMenu.classList.remove("open");
  renderBossAdvisor();
}

function updateBossSuggestions() {
  const bossSearchInput = document.getElementById("bossSearchInput");
  const bossSuggestMenu = document.getElementById("bossSuggestMenu");
  const q = bossSearchInput.value.trim().toLowerCase();
  let pool = [...TAGS];
  pool.sort((a, b) => (b.stars || 0) - (a.stars || 0) || (b.stats.poke_energy || 0) - (a.stats.poke_energy || 0));

  if (q) {
    pool = pool.filter(t => {
      const hay = `${t.code} ${t.name} ${t.form || ""} ${t.season} ${t.types.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  } else {
    pool = pool.filter(t => t.stars === 6);
  }

  suggestMatches = pool.slice(0, 25);
  highlightIdx = suggestMatches.length ? 0 : -1;

  if (!suggestMatches.length) {
    bossSuggestMenu.innerHTML = `<div style="padding:12px; color:var(--muted); font-size:0.85rem;">Không tìm thấy Pokémon nào khớp với "${bossSearchInput.value}".</div>`;
  } else {
    bossSuggestMenu.innerHTML = suggestMatches.map((t, idx) => `
      <div class="suggest-item ${idx === 0 ? 'highlighted' : ''}" data-code="${t.code}">
        ${pokeImgTag(t)}
        <div class="suggest-meta">
          <div class="suggest-title">
            <span class="code-chip">${t.code}</span> ${t.name}${t.form ? ` (${t.form})` : ""}
          </div>
          <div class="suggest-sub">${t.grade_category} • ${t.season} • ${t.types.join("/")}</div>
        </div>
        <span class="pe-badge">PE ${t.stats.poke_energy ?? "?"}</span>
      </div>
    `).join("");
  }
  bossSuggestMenu.classList.add("open");

  bossSuggestMenu.querySelectorAll(".suggest-item").forEach(el => {
    el.addEventListener("mousedown", e => {
      e.preventDefault();
      selectBossByCode(el.dataset.code);
    });
  });
}

function renderCounterCard(item, rankIdx) {
  const c = item.tag;
  const s = c.stats;
  const f = c.form ? ` <small style="color:var(--muted)">(${c.form})</small>` : "";
  const defClass = item.defMult < 1 ? "eff-good" : (item.defMult > 1 ? "eff-warn" : "eff-neutral");
  const defLabel = item.defMult === 0 ? "Miễn nhiễm chiêu Boss (x0)" :
                   item.defMult < 1 ? `Kháng chiêu Boss (x${item.defMult})` :
                   item.defMult > 1 ? `Bị Boss khắc (x${item.defMult})` : `Nhận sát thương thường (x1)`;
  const outHit = item.outHit;
  const inHit = item.inHit;
  return `
    <div class="tag-card ${rankIdx <= 3 ? 'rank-top' : ''}" data-detail-code="${c.code}">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
        <span class="rank-ribbon">${rankIdx <= 3 ? `Slot #${rankIdx} Khuyên Dùng` : `Hạng #${rankIdx}`}</span>
        <span class="pe-badge">PE ${s.poke_energy ?? "—"}</span>
      </div>
      <div class="card-art-row">
        <div class="card-art-wrap">${pokeImgTag(c)}</div>
        <div style="min-width:0;">
          <div>
            <span class="code-chip">${c.code}</span>
            <strong style="font-size:1.06rem; margin-left:5px;">${c.name}</strong>${f}
          </div>
          <div style="font-size:0.75rem; color:var(--muted); margin:3px 0 6px;">#${c.national_dex} • ${c.grade_category} • ${c.season}</div>
          <div style="display:flex; flex-wrap:wrap; gap:5px;">${c.types.map(typeBadge).join("")}</div>
        </div>
      </div>
      <div style="font-size:0.84rem;">
        Chiêu (${outHit.categoryVi.split(" ")[0]}): <strong>${c.move_name || "—"}</strong> ${typeBadge(c.move_type)}
        ${renderSkillCompactMetaLine(c.move_name, c)}
      </div>
      <div class="eff-row">
        <span class="eff-good">⚔️ Đánh Boss: -${outHit.totalDmg} HP (${outHit.pctOfDefHp}% máu Boss • x${outHit.bestMult})</span>
        <span class="${defClass}">🛡️ Nhận đòn Boss: -${inHit.totalDmg} HP (Mất ${inHit.pctOfDefHp}% máu • ${defLabel})</span>
      </div>
      ${getTagZMoveProfile(c) ? renderCompactZMoveStrip(c) : (c.special_mechanic && c.special_mechanic !== "None" ? `<div class="mechanic-line">✨ ${c.special_mechanic}</div>` : "")}
      <div class="stat-bars">
        <div class="stat-box"><span>HP</span><strong>${s.hp ?? "—"}</strong></div>
        <div class="stat-box"><span>ATK</span><strong>${s.atk ?? "—"}</strong></div>
        <div class="stat-box"><span>DEF</span><strong>${s.def ?? "—"}</strong></div>
        <div class="stat-box"><span>SP.A</span><strong>${s.sp_atk ?? "—"}</strong></div>
        <div class="stat-box"><span>SP.D</span><strong>${s.sp_def ?? "—"}</strong></div>
        <div class="stat-box"><span>SPD</span><strong>${s.speed ?? "—"}</strong></div>
      </div>
    </div>
  `;
}

function renderBossAdvisor() {
  const boss = TAG_BY_CODE[currentBossCode] || TAGS[0];
  if (!boss) return;
  const bs = boss.stats;
  const w4 = TYPES.filter(t => calcMult(t, boss.types) === 4);
  const w2 = TYPES.filter(t => calcMult(t, boss.types) === 2);
  const rHalf = TYPES.filter(t => calcMult(t, boss.types) === 0.5);
  const rQuarter = TYPES.filter(t => calcMult(t, boss.types) === 0.25);
  const imm = TYPES.filter(t => calcMult(t, boss.types) === 0);

  document.getElementById("bossSummaryArea").innerHTML = `
    <div class="boss-card" data-detail-code="${boss.code}" title="Nhấn để xem chi tiết Boss">
      <div class="boss-top-flex">
        <div class="boss-art-wrap">${pokeImgTag(boss)}</div>
        <div style="flex:1; min-width:0;">
          <div class="boss-header" style="margin-bottom:6px;">
            <div>
              <span class="code-chip">${boss.code}</span>
              <span style="font-size:0.76rem; color:var(--muted); margin-left:6px;">#${boss.national_dex} • ${boss.season}</span>
              <div class="boss-title" style="margin-top:4px;">${boss.name}${boss.form ? ` (${boss.form})` : ""}</div>
            </div>
            <span class="pe-badge">PE ${bs.poke_energy ?? "—"}</span>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:8px;">
            ${boss.types.map(typeBadge).join("")}
          </div>
          <div style="font-size:0.86rem;">
            Chiêu của Boss: <strong>${boss.move_name || "—"}</strong> ${typeBadge(boss.move_type)}
          </div>
          ${getTagZMoveProfile(boss) ? `<div style="margin-top:6px;">${renderCompactZMoveStrip(boss)}</div>` : (boss.special_mechanic && boss.special_mechanic !== "None" ? `<div class="mechanic-line" style="margin-top:4px;">✨ Cơ chế Boss: ${boss.special_mechanic}</div>` : "")}
        </div>
      </div>
      <div class="stat-bars">
        <div class="stat-box"><span>HP</span><strong>${bs.hp ?? "—"}</strong></div>
        <div class="stat-box"><span>ATK</span><strong>${bs.atk ?? "—"}</strong></div>
        <div class="stat-box"><span>DEF</span><strong>${bs.def ?? "—"}</strong></div>
        <div class="stat-box"><span>SP.A</span><strong>${bs.sp_atk ?? "—"}</strong></div>
        <div class="stat-box"><span>SP.D</span><strong>${bs.sp_def ?? "—"}</strong></div>
        <div class="stat-box"><span>SPD</span><strong>${bs.speed ?? "—"}</strong></div>
      </div>
    </div>
    <div class="panel" style="margin-bottom:0; display:flex; flex-direction:column; justify-content:center; gap:10px;">
      <div>
        <strong style="color:#ef4444;">🔥 Điểm yếu x4 (Ưu tiên số 1):</strong>
        <div style="margin-top:5px;">${w4.length ? w4.map(typeBadge).join(" ") : '<span style="color:var(--muted); font-size:0.85rem;">Không có điểm yếu x4</span>'}</div>
      </div>
      <div>
        <strong style="color:#f59e0b;">⚡ Điểm yếu x2 (Rất hiệu quả):</strong>
        <div style="margin-top:5px;">${w2.length ? w2.map(typeBadge).join(" ") : '<span style="color:var(--muted); font-size:0.85rem;">Không có</span>'}</div>
      </div>
      <div>
        <strong style="color:var(--accent);">🛡️ Hệ bị Boss kháng / Miễn nhiễm (Nên tránh mang chiêu hệ này):</strong>
        <div style="margin-top:5px;">
          ${[...imm.map(t => `<span class="mult-pill mult-zero">${t} (x0)</span>`),
             ...rQuarter.map(t => `<span class="mult-pill mult-half">${t} (x0.25)</span>`),
             ...rHalf.map(t => `<span class="mult-pill mult-half">${t} (x0.5)</span>`)].join(" ") || '<span style="color:var(--muted); font-size:0.85rem;">Không có</span>'}
        </div>
      </div>
    </div>
  `;

  const poolSeason = document.getElementById("poolSeasonSel").value || "BOSS_CAP";
  const minStars = parseInt(document.getElementById("poolMinStars").value, 10);

  let allowedSet = null;
  let exactSeason = null;
  let activeSeasonBannerTxt = "Tất cả các mùa";
  if (poolSeason === "BOSS_CAP") {
    const bossCap = resolveSeasonCapForTag(boss);
    allowedSet = getAllowedSeasonsForCap(bossCap);
    activeSeasonBannerTxt = bossCap === "ALL" ? "Tất cả các mùa" : `Từ ${bossCap} trở về trước`;
  } else if (poolSeason.startsWith("CAP:")) {
    const capName = poolSeason.slice(4);
    allowedSet = getAllowedSeasonsForCap(capName);
    activeSeasonBannerTxt = `Từ ${capName} trở về trước`;
  } else if (poolSeason === "SAME_SEASON") {
    exactSeason = boss.season;
    activeSeasonBannerTxt = `Chỉ riêng mùa ${boss.season}`;
  } else if (poolSeason.startsWith("EXACT:")) {
    exactSeason = poolSeason.slice(6);
    activeSeasonBannerTxt = `Chỉ riêng mùa ${exactSeason}`;
  } else if (poolSeason !== "ALL") {
    exactSeason = poolSeason;
    activeSeasonBannerTxt = `Chỉ riêng mùa ${exactSeason}`;
  }

  const scored = [];

  for (const cand of TAGS) {
    if (cand.code === boss.code) continue;
    if (allowedSet && !allowedSet.has(cand.season)) continue;
    if (exactSeason && cand.season !== exactSeason) continue;
    if (minStars === 6 && cand.stars !== 6) continue;
    if (minStars > 0 && minStars < 6 && cand.stars !== null && cand.stars < minStars) continue;

    const outHit = calcDirectCombatDamage(cand, boss, { rouletteVal: 70, aoeTargetsCount: 1 });
    const inHit = calcDirectCombatDamage(boss, cand, { rouletteVal: 50, aoeTargetsCount: 1 });
    const offMult = outHit.bestMult;
    if (offMult < 2) continue;
    const defMult = inHit.bestMult;

    const s = cand.stats;
    const pe = s.poke_energy || 100;
    const spd = s.speed || 0;
    const total = outHit.totalDmg * 0.95 - inHit.totalDmg * 0.65 + (offMult >= 4 ? 70 : 0) + (defMult === 0 ? 45 : 0) + pe * 0.4 + spd * 0.12 + gimmickBonus(cand.special_mechanic);
    scored.push({ tag: cand, offMult, defMult, outHit, inHit, score: total });
  }

  scored.sort((a, b) => b.score - a.score || ((b.tag.stats.poke_energy || 0) - (a.tag.stats.poke_energy || 0)));
  const unique = [];
  const seen = new Set();
  for (const item of scored) {
    const sig = `${item.tag.name}|${item.tag.move_name}|${item.tag.stats.poke_energy}`;
    if (seen.has(sig)) continue;
    seen.add(sig);
    unique.push(item);
    if (unique.length >= 12) break;
  }

  const top3Items = unique.slice(0, 3);
  const top3TotalPE = top3Items.reduce((acc, x) => acc + (x.tag.stats.poke_energy || 0), 0);
  const top3PeEl = document.getElementById("top3PeBadge");
  if (top3PeEl) {
    top3PeEl.textContent = top3Items.length
      ? `⏳ ${activeSeasonBannerTxt} • ⚖️ Tổng PE 3 Thẻ Đề Xuất: ${top3TotalPE} PE`
      : `⏳ ${activeSeasonBannerTxt}`;
  }

  document.getElementById("top3Grid").innerHTML = top3Items.map((x, i) => renderCounterCard(x, i + 1)).join("") ||
    `<div class="panel">Không tìm thấy thẻ khắc chế phù hợp với bộ lọc hiện tại. Hãy giảm mức sao tối thiểu hoặc mở rộng mùa thẻ!</div>`;
  document.getElementById("moreCountersGrid").innerHTML = unique.slice(3, 12).map((x, i) => renderCounterCard(x, i + 4)).join("");

  document.querySelectorAll("[data-detail-code]").forEach(el => {
    el.onclick = () => openPokemonDetail(el.dataset.detailCode);
  });
}

function initBossCounterTab() {
  const bossSearchInput = document.getElementById("bossSearchInput");
  const clearBossSearch = document.getElementById("clearBossSearch");
  const bossSuggestMenu = document.getElementById("bossSuggestMenu");
  const poolSeasonSel = document.getElementById("poolSeasonSel");
  const poolMinStars = document.getElementById("poolMinStars");

  poolSeasonSel.innerHTML =
    `<option value="BOSS_CAP" selected>⏳ Từ mùa của Boss trở về trước (Mặc định chuẩn thực tế)</option>` +
    `<optgroup label="Lọc tích lũy (Từ mùa chọn trở về trước)">` +
      SEASON_IDX_ORDER.map(s => `<option value="CAP:${s}">Từ ${s} trở về trước</option>`).join("") +
    `</optgroup>` +
    `<optgroup label="Mở rộng hoặc chỉ 1 mùa riêng lẻ">` +
      `<option value="ALL">Tất cả các mùa (Toàn bộ kho thẻ)</option>` +
      `<option value="SAME_SEASON">Chỉ lấy thẻ đúng mùa của Boss</option>` +
      allSeasons.map(s => `<option value="EXACT:${s}">Chỉ mùa: ${s}</option>`).join("") +
    `</optgroup>`;

  bossSearchInput.addEventListener("focus", () => {
    bossSearchInput.select();
    updateBossSuggestions();
  });
  bossSearchInput.addEventListener("input", updateBossSuggestions);
  bossSearchInput.addEventListener("keydown", e => {
    if (!bossSuggestMenu.classList.contains("open")) return;
    const items = bossSuggestMenu.querySelectorAll(".suggest-item");
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (items.length) highlightIdx = (highlightIdx + 1) % items.length;
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (items.length) highlightIdx = (highlightIdx - 1 + items.length) % items.length;
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (highlightIdx >= 0 && suggestMatches[highlightIdx]) {
        selectBossByCode(suggestMatches[highlightIdx].code);
        bossSearchInput.blur();
      }
      return;
    } else if (e.key === "Escape") {
      bossSuggestMenu.classList.remove("open");
      return;
    }
    items.forEach((el, i) => {
      el.classList.toggle("highlighted", i === highlightIdx);
      if (i === highlightIdx) el.scrollIntoView({ block: "nearest" });
    });
  });
  bossSearchInput.addEventListener("blur", () => {
    setTimeout(() => {
      bossSuggestMenu.classList.remove("open");
      if (TAG_BY_CODE[currentBossCode]) {
        bossSearchInput.value = formatBossInputLabel(TAG_BY_CODE[currentBossCode]);
      }
    }, 150);
  });
  clearBossSearch.addEventListener("click", () => {
    bossSearchInput.value = "";
    bossSearchInput.focus();
    updateBossSuggestions();
  });

  poolSeasonSel.addEventListener("change", renderBossAdvisor);
  poolMinStars.addEventListener("change", renderBossAdvisor);

  selectBossByCode("2-3-001");
}
