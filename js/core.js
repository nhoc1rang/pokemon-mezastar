/* ==========================================================================
   core.js — Shared Data References, Type Effectiveness Math & Special Mechanics
   ========================================================================== */

const TAGS = window.MEZASTAR_DATA.TAGS;
const TAG_BY_CODE = Object.fromEntries(TAGS.map(t => [t.code, t]));
const TYPE_DATA = window.MEZASTAR_DATA.TYPE_CHART;
const BT_DATA = window.MEZASTAR_DATA.BATTLES;

const TYPES = TYPE_DATA.types;
const VI = TYPE_DATA.type_names_vi;
const MATRIX = TYPE_DATA.matrix;
const allSeasons = [...new Set(TAGS.map(t => t.season))];

const TYPE_COLORS = {
  Normal: "#75756b",
  Fire: "#e5632a",
  Water: "#3278e6",
  Electric: "#d99f16",
  Grass: "#3c9c46",
  Ice: "#3aa3b8",
  Fighting: "#b8352c",
  Poison: "#913da6",
  Ground: "#b88a35",
  Flying: "#677be6",
  Psychic: "#db4275",
  Bug: "#7d991f",
  Rock: "#9c8538",
  Ghost: "#5c4999",
  Dragon: "#573be0",
  Dark: "#4c3c32",
  Steel: "#5e7d91",
  Fairy: "#cf5b97"
};

const SEASON_IDX_ORDER = [
  "Stardust Version 1",
  "Stardust Version 2",
  "Stardust Version 3",
  "Stardust Version 4",
  "Galaxy Version 1",
  "Galaxy Version 2",
  "Galaxy Version 3",
  "Galaxy Version 4"
];

const LEGACY_BY_IDX = {
  2: "Legacy Tags (Stardust Version 3)",
  3: "Legacy Tags (Stardust Version 4)",
  4: "Legacy Tags (Galaxy Version 1)",
  5: "Legacy Tags (Galaxy Version 2)",
  6: "Legacy Tags (Galaxy Version 3)"
};

const TAG_MOVE_SECONDARY_TYPES = {
  "blizzard": { move: "Blizzard", type: "Ice" },
  "rock blast": { move: "Rock Blast", type: "Rock" },
  "psychic": { move: "Psychic", type: "Psychic" },
  "psycho cut": { move: "Psycho Cut", type: "Psychic" },
  "waterfall": { move: "Waterfall", type: "Water" },
  "dazzling gleam": { move: "Dazzling Gleam", type: "Fairy" },
  "crunch": { move: "Crunch", type: "Dark" },
  "ice beam": { move: "Ice Beam", type: "Ice" },
  "meteor assault": { move: "Meteor Assault", type: "Fighting" },
  "moonblast": { move: "Moonblast", type: "Fairy" },
  "dark pulse": { move: "Dark Pulse", type: "Dark" },
  "fusion bolt": { move: "Fusion Bolt", type: "Electric" },
  "flash cannon": { move: "Flash Cannon", type: "Steel" },
  "first impression": { move: "First Impression", type: "Bug" }
};

const MECHANIC_ORDER_RANK = {
  "Gigantamax": 1,
  "Dynamax": 2,
  "Z-Move": 3,
  "Primal Reversion": 4,
  "Mega Evolution": 5,
  "Double Move": 6,
  "Tag Move": 7,
  "Chain Attack": 8,
  "Miracle Go First": 9,
  "None": 99
};

function typeBadge(t) {
  if (!t) return '<span style="color:var(--muted)">—</span>';
  const c = TYPE_COLORS[t] || "#475569";
  const en = typeof isEn === "function" && isEn();
  return `<span class="type-badge" style="background:${c}">${t}${!en && VI[t] ? ` (${VI[t]})` : ""}</span>`;
}

function miniTypeBadge(t, extra = "") {
  if (!t) return "";
  const c = TYPE_COLORS[t] || "#475569";
  const en = typeof isEn === "function" && isEn();
  const label = !en && VI[t] ? `${t} (${VI[t]})` : t;
  return `<span class="type-badge mini" style="background:${c}" title="${label}">${label}${extra}</span>`;
}

function renderCompactTypeMatchupBox(tag) {
  if (!tag) return "";
  const mech = parseSpecialMechanic(tag);
  const moveSE = tag.move_type ? TYPES.filter(d => MATRIX[tag.move_type] && MATRIX[tag.move_type][d] === 2) : [];
  const secSE = mech.secondaryMoveType ? TYPES.filter(d => MATRIX[mech.secondaryMoveType] && MATRIX[mech.secondaryMoveType][d] === 2) : [];

  const w4 = [];
  const w2 = [];
  const resHalf = [];
  const resQuarter = [];
  const imm = [];
  for (const atk of TYPES) {
    const m = calcMult(atk, tag.types);
    if (m === 4) w4.push(atk);
    else if (m === 2) w2.push(atk);
    else if (m === 0.5) resHalf.push(atk);
    else if (m === 0.25) resQuarter.push(atk);
    else if (m === 0) imm.push(atk);
  }

  const resBadges = [
    ...resQuarter.map(tp => miniTypeBadge(tp, " ¼")),
    ...resHalf.map(tp => miniTypeBadge(tp))
  ].join(" ");

  const en = typeof isEn === "function" && isEn();
  return `
    <div class="type-matchup-box">
      ${tag.move_type ? `<div><strong style="color:var(--green);">${en ? "⚔️ Move 2×:" : "⚔️ Chiêu khắc x2:"}</strong> ${moveSE.map(tp => miniTypeBadge(tp)).join(" ") || (en ? "None" : "Không có")}</div>` : ""}
      ${secSE.length ? `<div><strong style="color:var(--purple-txt);">${en ? "➕ Bonus 2×:" : "➕ Chiêu bồi khắc x2:"}</strong> ${secSE.map(tp => miniTypeBadge(tp)).join(" ")}</div>` : ""}
      ${w4.length ? `<div><strong style="color:#ef4444;">${en ? "🔥 Weak 4×:" : "🔥 Sợ x4:"}</strong> ${w4.map(tp => miniTypeBadge(tp)).join(" ")}</div>` : ""}
      <div><strong style="color:#f59e0b;">${en ? "⚡ Weak 2×:" : "⚡ Sợ x2:"}</strong> ${w2.map(tp => miniTypeBadge(tp)).join(" ") || (en ? "None" : "Không có")}</div>
      ${resBadges ? `<div><strong style="color:var(--accent);">${en ? "🛡️ Resist (½/¼):" : "🛡️ Kháng (x0.5/¼):"}</strong> ${resBadges}</div>` : ""}
      ${imm.length ? `<div><strong style="color:var(--muted);">${en ? "🚫 Immune (0×):" : "🚫 Miễn nhiễm (x0):"}</strong> ${imm.map(tp => miniTypeBadge(tp)).join(" ")}</div>` : ""}
    </div>
  `;
}

function pokeImgTag(tag, cls = "") {
  const dex3 = String(tag.national_dex || 25).padStart(3, "0");
  const fallback = `https://assets.pokemon.com/assets/cms2/img/pokedex/detail/${dex3}.png`;
  return `<img src="${tag.image_url}" alt="${tag.name}" width="48" height="48" class="${cls}" loading="lazy" decoding="async" onerror="if(this.src!=='${fallback}')this.src='${fallback}'" />`;
}

function calcMult(atkType, defTypes) {
  if (!atkType || !MATRIX[atkType]) return 1;
  let m = 1;
  for (const dt of defTypes) {
    if (MATRIX[atkType][dt] !== undefined) m *= MATRIX[atkType][dt];
  }
  return m;
}

function gimmickBonus(g) {
  if (!g || g === "None") return 0;
  const gl = g.toLowerCase();
  if (["gigantamax", "dynamax", "mega evolution", "primal reversion", "z-move", "double move"].some(k => gl.includes(k))) return 18;
  if (["tag move", "chain"].some(k => gl.includes(k))) return 12;
  return 5;
}

function resolveSeasonCapForTag(tagOrSeason) {
  const s = typeof tagOrSeason === "string" ? tagOrSeason : (tagOrSeason?.season || "");
  if (!s || s === "Promo Tags") return "ALL";
  if (SEASON_IDX_ORDER.includes(s)) return s;
  for (const mainS of SEASON_IDX_ORDER) {
    if (s.includes(mainS)) return mainS;
  }
  if (s.includes("Stardust")) return "Stardust Version 4";
  if (s.includes("Galaxy")) return "Galaxy Version 4";
  return "ALL";
}

function getAllowedSeasonsForCap(capVal) {
  if (!capVal || capVal === "ALL") return null;
  const idx = SEASON_IDX_ORDER.indexOf(capVal);
  if (idx < 0) return null;
  const set = new Set(SEASON_IDX_ORDER.slice(0, idx + 1));
  set.add("Stardust Series (Regular Special)");
  if (idx >= 4) set.add("Galaxy Series (Regular Special)");
  for (const [k, v] of Object.entries(LEGACY_BY_IDX)) {
    if (idx >= parseInt(k, 10)) set.add(v);
  }
  return set;
}

function getTagMechanicGroup(t) {
  const raw = (t.special_mechanic && t.special_mechanic !== "None") ? t.special_mechanic : "";
  const basePart = raw.split("|")[0].trim();
  const low = basePart.toLowerCase();
  if (!basePart || low.startsWith("dist:")) {
    return {
      group: "None",
      rank: 99,
      label: "—",
      isCombatMech: false,
      distNote: low.startsWith("dist:") ? basePart : ""
    };
  }
  let group = "None";
  if (low.includes("gigantamax")) group = "Gigantamax";
  else if (low.includes("dynamax")) group = "Dynamax";
  else if (low.includes("z-move")) group = "Z-Move";
  else if (low.includes("primal")) group = "Primal Reversion";
  else if (low.includes("mega")) group = "Mega Evolution";
  else if (low.includes("double move")) group = "Double Move";
  else if (low.includes("tag move") || low.includes("tag attack")) group = "Tag Move";
  else if (low.includes("chain")) group = "Chain Attack";
  else if (low.includes("miracle")) group = "Miracle Go First";
  return {
    group,
    rank: MECHANIC_ORDER_RANK[group] || 50,
    label: basePart,
    isCombatMech: group !== "None",
    distNote: raw.includes("|") ? raw.split("|").slice(1).join(" | ").trim() : ""
  };
}

function parseSpecialMechanic(tag) {
  const raw = (tag && tag.special_mechanic && tag.special_mechanic !== "None") ? tag.special_mechanic : "";
  const basePart = raw.split("|")[0].trim();
  const low = basePart.toLowerCase();
  const info = {
    raw,
    cleanLabel: basePart || "Không có",
    hasAny: false,
    isGigantamax: low.includes("gigantamax"),
    hasDynamax: low.includes("dynamax") || low.includes("gigantamax"),
    hasPrimal: low.includes("primal reversion"),
    hasMega: low.includes("mega evolution"),
    hasUltraBurst: low.includes("ultra burst"),
    hasZMove: low.includes("z-move"),
    hasDoubleMove: low.includes("double move"),
    hasTagMove: low.includes("tag move") || low.includes("tag attack"),
    hasChain: low.includes("chain"),
    hasMiracleFirst: low.includes("miracle go first"),
    secondaryMoveName: null,
    secondaryMoveType: null,
    quotaGroup: null, // "DYNAMAX" | "ZMOVE" | "MEGA" (once per machine!)
    effectsVi: []
  };

  // Parse Double Move (MoveName [Type])
  const dmMatch = basePart.match(/Double Move\s*\(([^\[]+)\[([^\]]+)\]\)/i);
  if (dmMatch) {
    info.secondaryMoveName = dmMatch[1].trim();
    info.secondaryMoveType = dmMatch[2].trim();
  }

  // Parse Tag Move (w/ Partner - MoveName) or Tag Attack (Partner)
  if (!info.secondaryMoveType && info.hasTagMove) {
    for (const [k, mv] of Object.entries(TAG_MOVE_SECONDARY_TYPES)) {
      if (low.includes(k)) {
        info.secondaryMoveName = mv.move;
        info.secondaryMoveType = mv.type;
        break;
      }
    }
    if (!info.secondaryMoveType && low.includes("pikachu")) {
      info.secondaryMoveName = "Thunderbolt (Tag)";
      info.secondaryMoveType = "Electric";
    } else if (!info.secondaryMoveType && low.includes("yveltal")) {
      info.secondaryMoveName = "Dark Pulse (Tag)";
      info.secondaryMoveType = "Dark";
    } else if (!info.secondaryMoveType) {
      const altType = (tag.types || []).find(tp => tp !== tag.move_type) || tag.move_type || "Fighting";
      info.secondaryMoveName = altType === "Fighting" ? "Close Combat" : "Tag Strike";
      info.secondaryMoveType = altType;
    }
  }

  if (info.isGigantamax) {
    info.quotaGroup = "DYNAMAX";
    info.effectsVi.push("Gigantamax: Cường hóa G-Max Move cực đại + cộng thưởng Gimmick (Tối đa 1 lần G-Max/Dynamax mỗi máy)");
  } else if (info.hasDynamax) {
    info.quotaGroup = "DYNAMAX";
    info.effectsVi.push("Dynamax: Cường hóa Max Move + tăng chống chịu (Tối đa 1 lần Dynamax/G-Max mỗi máy)");
  }
  if (info.hasUltraBurst) {
    info.effectsVi.push("Ultra Burst: Hóa thân Ultra Necrozma, tăng mạnh chỉ số & mở khóa Z-Move 'Light That Burns the Sky'");
  }
  if (info.hasZMove) {
    info.quotaGroup = info.quotaGroup || "ZMOVE";
    info.effectsVi.push("Z-Move: Tuyệt kỹ dồn sát thương Overkill + bấm nút '2 Giây Vàng' (Tối đa 1 lần Z-Move mỗi máy)");
  }
  if (info.hasPrimal) {
    info.quotaGroup = info.quotaGroup || "PRIMAL";
    info.effectsVi.push("Primal Reversion: Hồi quy Nguyên thủy tăng mạnh chỉ số chiến đấu & uy lực chiêu đặc trưng");
  }
  if (info.hasMega) {
    info.quotaGroup = info.quotaGroup || "MEGA";
    info.effectsVi.push("Mega Evolution: Tăng chỉ số chiến đấu & điểm thưởng tiến hóa (Tối đa 1 lần Mega mỗi máy)");
  }
  if (info.hasDoubleMove) {
    info.effectsVi.push(`Double Move: Tung 2 đòn liên tiếp trong 1 lượt (${tag.move_type || "?"}${info.secondaryMoveType ? " + " + info.secondaryMoveType : ""})`);
  }
  if (info.hasTagMove) {
    info.effectsVi.push(`Tag Move: Hợp kích gọi đồng đội đánh bồi${info.secondaryMoveType ? " hệ " + info.secondaryMoveType : ""} ngay trong lượt`);
  }
  if (info.hasChain) {
    info.effectsVi.push("Chain Attack: Liên kết tối đa 3 Pokémon trên máy cùng tấn công liên hoàn");
  }
  if (info.hasMiracleFirst) {
    info.effectsVi.push("Miracle Go First: Tăng cơ hội cướp quyền đánh trước");
  }

  info.hasAny = info.effectsVi.length > 0;
  return info;
}

function evalBestOffense(attackerTag, defenderTypes) {
  const mInfo = parseSpecialMechanic(attackerTag);
  const mainMult = attackerTag.move_type ? calcMult(attackerTag.move_type, defenderTypes) : 1;
  let secMult = 0;
  if (mInfo.secondaryMoveType) {
    secMult = calcMult(mInfo.secondaryMoveType, defenderTypes);
  }
  if (secMult > mainMult) {
    return {
      bestMult: secMult,
      mainMult,
      secMult,
      usedSecondary: true,
      bestMoveName: mInfo.secondaryMoveName,
      bestMoveType: mInfo.secondaryMoveType,
      mech: mInfo
    };
  }
  return {
    bestMult: mainMult,
    mainMult,
    secMult,
    usedSecondary: false,
    bestMoveName: attackerTag.move_name || "Chiêu cơ bản",
    bestMoveType: attackerTag.move_type,
    mech: mInfo
  };
}

function evalWorstDefense(opponentTag, myTypes) {
  const mInfo = parseSpecialMechanic(opponentTag);
  const atkTypes = [];
  if (opponentTag.move_type) atkTypes.push(opponentTag.move_type);
  if (mInfo.secondaryMoveType) atkTypes.push(mInfo.secondaryMoveType);
  if (!atkTypes.length && opponentTag.types) atkTypes.push(...opponentTag.types);
  let worst = 1;
  for (const at of atkTypes) {
    const m = calcMult(at, myTypes);
    if (m > worst) worst = m;
  }
  if (atkTypes.length && atkTypes.every(at => calcMult(at, myTypes) < 1)) {
    worst = Math.max(...atkTypes.map(at => calcMult(at, myTypes)));
  }
  return worst;
}
