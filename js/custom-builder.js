/* ==========================================================================
   custom-builder.js — Tab 🛠️ Tự Xây Trận Đấu & Chấm Điểm
   Layouts:
   - 4vs4: 4 Opponent Pokémon on 1 row + 4 Player slots on 1 row (player may
     leave 1 slot empty to run a 3-Pokémon AoE Low-PE team!).
   - 6vs6: 6 Opponent Pokémon (3 per row) + 2 Machines (each machine = 1 row
     of 3 Pokémon: Máy 1 [0,1,2] & Máy 2 [3,4,5]).
   ========================================================================== */

let cbMode = "4v4"; // "4v4" or "6v6"
let cbOppCount = 4; // 4 in "4v4", 6 in "6v6"
let cbMyCount = 4;  // 4 UI slots in "4v4" (1 may be empty), 6 UI slots in "6v6"
let cbOppCodes = ["2-1-005", "2-1-008", "2-1-011", "2-1-001"];
let cbMyCodes = ["2-1-014", "2-1-017", "2-1-002", null]; // Default 4v4 showcase with 1 slot empty (3-Tag AoE!)
let cbOppRoles = ["start_t1", "start_t2", "start_t3", "reserve_ace"];
let cbMyRoles = ["turn1", "turn2", "turn3", "reserve"];
let cbTurnOverrides4v4 = [
  { myUiIdx: "auto", oppIdx: "auto", firstStrike: "auto" },
  { myUiIdx: "auto", oppIdx: "auto", firstStrike: "auto" },
  { myUiIdx: "auto", oppIdx: "auto", firstStrike: "auto" }
];
let cbConfirmed = true;

let cbModeSel;
let cbSeasonCapSel;
let cbPresetSel;
let cbMyRouletteSel;
let cbOppRouletteSel;
let cbSpeedRaceSel;
let cbOppSlotsArea;
let cbAdvisorArea;
let cbMySlotsArea;
let cbEvaluationArea;
let currentLiveSim = null;

function getRouletteSettings() {
  return {
    myRoul: cbMyRouletteSel ? (parseInt(cbMyRouletteSel.value, 10) || 70) : 70,
    oppRoul: cbOppRouletteSel ? (parseInt(cbOppRouletteSel.value, 10) || 50) : 50,
    speedRaceMode: cbSpeedRaceSel ? (cbSpeedRaceSel.value || "raw") : "raw"
  };
}

function resetTurnOverrides4v4() {
  cbTurnOverrides4v4 = [
    { myUiIdx: "auto", oppIdx: "auto", firstStrike: "auto" },
    { myUiIdx: "auto", oppIdx: "auto", firstStrike: "auto" },
    { myUiIdx: "auto", oppIdx: "auto", firstStrike: "auto" }
  ];
}

function resetDefaultRoles4v4(resetOpp = true, resetMy = true) {
  if (resetOpp) cbOppRoles = ["start_t1", "start_t2", "start_t3", "reserve_ace"];
  if (resetMy) {
    const filled = [0, 1, 2, 3].filter(i => cbMyCodes[i] && TAG_BY_CODE[cbMyCodes[i]]);
    const defaults = ["turn1", "turn2", "turn3", "reserve"];
    cbMyRoles = ["reserve", "reserve", "reserve", "reserve"];
    filled.forEach((slotIdx, pos) => {
      cbMyRoles[slotIdx] = defaults[pos] || "reserve";
    });
  }
  resetTurnOverrides4v4();
}

function normalizeOppRoles4v4() {
  const validStart = new Set(["start_t1", "start_t2", "start_t3", "start_auto"]);
  const validRes = new Set(["reserve_ace", "reserve_wait"]);
  while (cbOppRoles.length < 4) cbOppRoles.push("start_auto");
  for (let i = 0; i < 4; i++) {
    if (!validStart.has(cbOppRoles[i]) && !validRes.has(cbOppRoles[i])) {
      cbOppRoles[i] = i === 3 ? "reserve_ace" : `start_t${i + 1}`;
    }
  }
  const resIndices = [0, 1, 2, 3].filter(i => validRes.has(cbOppRoles[i]));
  if (resIndices.length === 0) {
    cbOppRoles[3] = "reserve_ace";
  } else if (resIndices.length > 1) {
    for (let k = 1; k < resIndices.length; k++) {
      cbOppRoles[resIndices[k]] = "start_auto";
    }
  }
  // Ensure unique start_t1 / start_t2 / start_t3
  const seenTurn = new Set();
  for (let i = 0; i < 4; i++) {
    const r = cbOppRoles[i];
    if (r === "start_t1" || r === "start_t2" || r === "start_t3") {
      if (seenTurn.has(r)) cbOppRoles[i] = "start_auto";
      else seenTurn.add(r);
    }
  }
}

function normalizeMyRoles4v4() {
  const valid = new Set(["turn1", "turn2", "turn3", "onfield_idle", "reserve"]);
  while (cbMyRoles.length < 4) cbMyRoles.push("reserve");
  for (let i = 0; i < 4; i++) {
    if (!valid.has(cbMyRoles[i])) cbMyRoles[i] = "reserve";
  }
  const filled = [0, 1, 2, 3].filter(i => cbMyCodes[i] && TAG_BY_CODE[cbMyCodes[i]]);
  if (!filled.length) return;

  if (filled.length <= 3) {
    // When 1..3 Pokémon are chosen in 4vs4, ALL chosen Pokémon sit on the 3 starting battlefield lanes!
    // None of them may be left in off-field 'reserve' (reserve only exists when a 4th Pokémon is added).
    const usedTurns = new Set();
    for (const i of filled) {
      const r = cbMyRoles[i];
      if ((r === "turn1" || r === "turn2" || r === "turn3") && !usedTurns.has(r)) {
        usedTurns.add(r);
      } else if (r !== "onfield_idle") {
        cbMyRoles[i] = "__need_turn__";
      }
    }
    for (const i of filled) {
      if (cbMyRoles[i] === "__need_turn__") {
        const freeT = ["turn1", "turn2", "turn3"].find(t => !usedTurns.has(t)) || "onfield_idle";
        cbMyRoles[i] = freeT;
        if (freeT.startsWith("turn")) usedTurns.add(freeT);
      }
    }
    // Keep empty slots marked as 'reserve' so adding a 4th card later naturally defaults the 4th card to Reserve
    for (let i = 0; i < 4; i++) {
      if (!filled.includes(i)) cbMyRoles[i] = "reserve";
    }
  } else {
    // All 4 slots filled: max 3 on-field + at least 1 reserve (enforce exactly 3 on-field + 1 reserve)
    let resSlots = [0, 1, 2, 3].filter(i => cbMyRoles[i] === "reserve");
    if (resSlots.length === 0) {
      cbMyRoles[3] = "reserve";
      resSlots = [3];
    } else if (resSlots.length > 1) {
      for (let k = 1; k < resSlots.length; k++) {
        cbMyRoles[resSlots[k]] = "onfield_idle";
      }
    }
    const onField = [0, 1, 2, 3].filter(i => cbMyRoles[i] !== "reserve");
    const usedTurns = new Set();
    for (const i of onField) {
      const r = cbMyRoles[i];
      if (r === "turn1" || r === "turn2" || r === "turn3") {
        if (usedTurns.has(r)) cbMyRoles[i] = "onfield_idle";
        else usedTurns.add(r);
      }
    }
    for (const i of onField) {
      if (cbMyRoles[i] === "onfield_idle") {
        const freeT = ["turn1", "turn2", "turn3"].find(t => !usedTurns.has(t));
        if (freeT) {
          cbMyRoles[i] = freeT;
          usedTurns.add(freeT);
        }
      }
    }
  }
}

function setOppSlotRole4v4(idx, newRole) {
  normalizeOppRoles4v4();
  const oldRole = cbOppRoles[idx];
  if (oldRole === newRole) return;
  const isNewRes = newRole.startsWith("reserve");
  const isOldRes = oldRole.startsWith("reserve");

  if (isNewRes) {
    const otherRes = [0, 1, 2, 3].find(j => j !== idx && cbOppRoles[j].startsWith("reserve"));
    cbOppRoles[idx] = newRole;
    if (otherRes !== undefined) {
      cbOppRoles[otherRes] = isOldRes ? "start_auto" : oldRole;
    }
  } else {
    if (newRole !== "start_auto") {
      const otherSame = [0, 1, 2, 3].find(j => j !== idx && cbOppRoles[j] === newRole);
      if (otherSame !== undefined) {
        cbOppRoles[otherSame] = oldRole;
      }
    } else if (isOldRes) {
      const fallbackRes = [3, 2, 1, 0].find(j => j !== idx);
      if (fallbackRes !== undefined) cbOppRoles[fallbackRes] = "reserve_ace";
    }
    cbOppRoles[idx] = newRole;
  }
  normalizeOppRoles4v4();
  resetTurnOverrides4v4();
}

function setMySlotRole4v4(idx, newRole) {
  normalizeMyRoles4v4();
  const oldRole = cbMyRoles[idx];
  if (oldRole === newRole) return;
  const filled = [0, 1, 2, 3].filter(i => cbMyCodes[i] && TAG_BY_CODE[cbMyCodes[i]]);
  if (newRole !== "onfield_idle") {
    const otherSame = filled.find(j => j !== idx && cbMyRoles[j] === newRole);
    if (otherSame !== undefined) {
      cbMyRoles[otherSame] = oldRole;
    }
  }
  cbMyRoles[idx] = newRole;
  normalizeMyRoles4v4();
  resetTurnOverrides4v4();
}

function build4v4SimulationInputs() {
  normalizeOppRoles4v4();
  normalizeMyRoles4v4();

  const oppReserveIdx = [0, 1, 2, 3].find(i => cbOppRoles[i].startsWith("reserve")) ?? 3;
  const oppInitialFieldIndices = [0, 1, 2, 3].filter(i => i !== oppReserveIdx).slice(0, 3);
  const oppReserveMode = cbOppRoles[oppReserveIdx] || "reserve_ace";
  const oppPlannedByTurn = {};
  [0, 1, 2, 3].forEach(i => {
    if (i === oppReserveIdx) return;
    if (cbOppRoles[i] === "start_t1") oppPlannedByTurn[0] = i;
    if (cbOppRoles[i] === "start_t2") oppPlannedByTurn[1] = i;
    if (cbOppRoles[i] === "start_t3") oppPlannedByTurn[2] = i;
  });

  const filledMy = [0, 1, 2, 3].filter(i => cbMyCodes[i] && TAG_BY_CODE[cbMyCodes[i]]);
  // Reserve ONLY exists when all 4 Pokémon slots are filled (with <=3 Pokémon, all 3 sit on the 3 battlefield lanes!)
  let reserveMyIdx = filledMy.length >= 4
    ? (filledMy.find(i => cbMyRoles[i] === "reserve") ?? filledMy[3])
    : null;

  const roleRank = { turn1: 0, turn2: 1, turn3: 2, onfield_idle: 3, reserve: 4 };
  const onFieldMyIndices = filledMy
    .filter(i => i !== reserveMyIdx)
    .sort((a, b) => (roleRank[cbMyRoles[a]] ?? 3) - (roleRank[cbMyRoles[b]] ?? 3) || a - b)
    .slice(0, 3);

  const orderedEntries = onFieldMyIndices.map((uiIdx, turnIdx) => ({
    uiIdx,
    tag: TAG_BY_CODE[cbMyCodes[uiIdx]],
    role: cbMyRoles[uiIdx],
    wDef: getWaveDefForMySlot(turnIdx, false, 3)
  }));

  const reserveEntry = (reserveMyIdx !== null && cbMyCodes[reserveMyIdx] && TAG_BY_CODE[cbMyCodes[reserveMyIdx]])
    ? {
        uiIdx: reserveMyIdx,
        tag: TAG_BY_CODE[cbMyCodes[reserveMyIdx]],
        role: "reserve",
        wDef: getWaveDefForMySlot(3, false, 4)
      }
    : null;

  const flexConfig4v4 = {
    oppInitialFieldIndices,
    oppReserveIdx,
    oppReserveMode,
    oppPlannedByTurn,
    turnOverrides: cbTurnOverrides4v4
  };

  return { orderedEntries, reserveEntry, flexConfig4v4, filledMy };
}

function optimizeSelectedTeamOrder4v4() {
  if (cbMode !== "4v4") return;
  const oppTags = cbOppCodes.slice(0, 4).map(c => c ? TAG_BY_CODE[c] : null);
  if (oppTags.some(x => !x)) return;
  const filledMy = [0, 1, 2, 3].filter(i => cbMyCodes[i] && TAG_BY_CODE[cbMyCodes[i]]);
  if (filledMy.length < 2) return;

  normalizeOppRoles4v4();
  const savedOverrides = cbTurnOverrides4v4;
  resetTurnOverrides4v4();
  const { flexConfig4v4 } = build4v4SimulationInputs();
  const { myRoul, oppRoul, speedRaceMode } = getRouletteSettings();

  const permute = (arr) => {
    if (arr.length <= 1) return [arr];
    const res = [];
    arr.forEach((item, idx) => {
      const rest = [...arr.slice(0, idx), ...arr.slice(idx + 1)];
      permute(rest).forEach(p => res.push([item, ...p]));
    });
    return res;
  };

  const perms = permute(filledMy);
  let bestPerm = null;
  let bestVal = -1e12;

  for (const p of perms) {
    const mainIdx = p.slice(0, 3);
    const resIdx = p.length >= 4 ? p[3] : null;
    const entries = mainIdx.map((uiIdx, tIdx) => ({
      uiIdx,
      tag: TAG_BY_CODE[cbMyCodes[uiIdx]],
      wDef: getWaveDefForMySlot(tIdx, false, 3)
    }));
    const resEntry = resIdx !== null
      ? { uiIdx: resIdx, tag: TAG_BY_CODE[cbMyCodes[resIdx]], wDef: getWaveDefForMySlot(3, false, 4) }
      : null;
    const sim = simulateTwoWayBattle(oppTags, entries, false, myRoul, oppRoul, resEntry, speedRaceMode, flexConfig4v4);
    const outspd = sim.turnLogs.filter(l => l.outspeedsAll).length;
    const earlyBonus = sim.earlyVictoryTurn ? (4 - sim.earlyVictoryTurn) * 2500 : 0;
    const val =
      sim.oppsKodCount * 25000 +
      earlyBonus -
      sim.myFaintedCount * 12000 +
      outspd * 900 +
      sim.myTeamHpRemainPct * 40 +
      Math.min(sim.totalTeamOverkill, 350) * 12 +
      sim.totalTeamDmgDealt * 2;
    if (val > bestVal) {
      bestVal = val;
      bestPerm = p;
    }
  }

  if (bestPerm) {
    const roleNames = ["turn1", "turn2", "turn3", "reserve"];
    bestPerm.forEach((slotIdx, pos) => {
      cbMyRoles[slotIdx] = roleNames[pos] || "reserve";
    });
    cbConfirmed = true;
    renderCustomBuilderAll();
  } else {
    cbTurnOverrides4v4 = savedOverrides;
  }
}

function buildLivePreviewSimulation() {
  const is6v6 = cbMode === "6v6";
  const oppTags = cbOppCodes.slice(0, cbOppCount).map(c => c ? TAG_BY_CODE[c] : null);
  if (oppTags.some(x => !x)) return null;

  const rawMySlots = cbMyCodes.slice(0, cbMyCount).map((c, uiIdx) => c && TAG_BY_CODE[c] ? { uiIdx, tag: TAG_BY_CODE[c] } : null);
  const orderedEntries = [];

  if (is6v6) {
    const m1Valid = [0, 1, 2].every(i => rawMySlots[i]);
    const m2Valid = [3, 4, 5].every(i => rawMySlots[i]);
    const nonNull = rawMySlots.filter(Boolean);
    if (m1Valid && m2Valid) {
      for (const slotIdx of [0, 3, 1, 4, 2, 5]) {
        orderedEntries.push({
          uiIdx: slotIdx,
          tag: rawMySlots[slotIdx].tag,
          wDef: getWaveDefForMySlot(slotIdx, true, 6)
        });
      }
    } else if (nonNull.length === 3 && (m1Valid || m2Valid)) {
      const list3 = m1Valid ? [rawMySlots[0], rawMySlots[1], rawMySlots[2]] : [rawMySlots[3], rawMySlots[4], rawMySlots[5]];
      list3.forEach((item, idx) => {
        orderedEntries.push({
          uiIdx: item.uiIdx,
          tag: item.tag,
          wDef: getWaveDefForMySlot(idx, true, 3)
        });
      });
    } else {
      return null;
    }
  } else {
    const { orderedEntries: entries4, reserveEntry, flexConfig4v4, filledMy } = build4v4SimulationInputs();
    if (filledMy.length < 1 || !entries4.length) return null;
    const { myRoul, oppRoul, speedRaceMode } = getRouletteSettings();
    return simulateTwoWayBattle(oppTags, entries4, false, myRoul, oppRoul, reserveEntry, speedRaceMode, flexConfig4v4);
  }

  const { myRoul, oppRoul, speedRaceMode } = getRouletteSettings();
  return simulateTwoWayBattle(oppTags, orderedEntries, is6v6, myRoul, oppRoul, null, speedRaceMode);
}

function resolvePresetOpponentCode(enc, op, opIdx) {
  const roleStr = String(op.role || "");
  const codeMatch = roleStr.match(/\(([12]-[1-4]-\d{3}|L-[A-Z0-9-]+|R-[12]-\d+|P-\d+)\)/);
  if (codeMatch && TAG_BY_CODE[codeMatch[1]]) {
    return codeMatch[1];
  }
  const allowed = getAllowedSeasonsForCap(enc.season);
  let cands = TAGS.filter(t => t.name === op.name && t.stats.hp !== null);
  if (allowed) {
    const inAllowed = cands.filter(t => allowed.has(t.season));
    if (inAllowed.length) cands = inAllowed;
  }
  if (cands.length) {
    cands.sort((a, b) => Math.abs((a.stats.speed || 80) - (op.spd || 80)) - Math.abs((b.stats.speed || 80) - (op.spd || 80)));
    return cands[0].code;
  }

  // Trainer NPC-only Pokémon (not released as a playable EN tag in this season pool):
  // Create a virtual TAG_BY_CODE entry so it displays its true name, types & SPD instead of substituting a random Pokémon.
  const npcCode = `NPC-${enc.battle_id}-${opIdx + 1}`;
  if (!TAG_BY_CODE[npcCode]) {
    const isAce = /ace|át chủ bài|g-max|gigantamax|dynamax|mega|primal/i.test(roleStr);
    const hasDmax = /dynamax/i.test(roleStr);
    const hasMega = /mega/i.test(roleStr);
    const baseHp = isAce ? 165 : 138;
    const baseAtk = isAce ? 128 : 102;
    const moveGuess = op.move_name || `${op.move_type || op.types[0]} Attack`;
    TAG_BY_CODE[npcCode] = {
      season: enc.season,
      code: npcCode,
      national_dex: 0,
      name: op.name,
      form: op.form || null,
      stars: isAce ? 6 : 5,
      grade_category: "Trainer NPC",
      types: op.types || ["Normal"],
      type_1: (op.types && op.types[0]) || "Normal",
      type_2: (op.types && op.types[1]) || null,
      move_name: moveGuess,
      move_type: op.move_type || (op.types && op.types[0]) || "Normal",
      special_mechanic: hasDmax ? "Dynamax" : (hasMega ? "Mega Evolution" : "None"),
      image_url: op.image_url || "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
      stats: {
        poke_energy: isAce ? 150 : 118,
        hp: baseHp,
        atk: baseAtk,
        def: isAce ? 105 : 88,
        sp_atk: baseAtk,
        sp_def: isAce ? 105 : 88,
        speed: op.spd || 85
      }
    };
  }
  return npcCode;
}

function findBestMatchingCodeByName(name, types, targetSpd, maxSeason) {
  const allowed = getAllowedSeasonsForCap(maxSeason);
  let cands = TAGS.filter(t => t.name === name && t.stats.hp !== null);
  if (allowed) {
    const inAllowed = cands.filter(t => allowed.has(t.season));
    if (inAllowed.length) cands = inAllowed;
  }
  if (!cands.length) {
    cands = TAGS.filter(t => t.stats.hp !== null && (!allowed || allowed.has(t.season)) && types.every(tp => t.types.includes(tp)));
  }
  if (!cands.length) cands = TAGS.filter(t => t.stats.hp !== null);
  cands.sort((a, b) => Math.abs((a.stats.speed || 80) - (targetSpd || 80)) - Math.abs((b.stats.speed || 80) - (targetSpd || 80)));
  return cands[0] ? cands[0].code : "1-1-001";
}

/**
 * Returns the AoE field wave definition for:
 * - In 6v6: `idx` is the UI slot index 0..5 (Máy 1 = 0..2, Máy 2 = 3..5)
 * - In 4v4: `idx` is the active turn index (0..2 when 3 cards selected, or 0..3 when 4 cards selected)
 */
function getWaveDefForMySlot(idx, is6v6, effectiveMyCount) {
  if (is6v6) {
    if (effectiveMyCount === 3) {
      const pairs = [[0, 1], [2, 3], [4, 5]][idx] || [4, 5];
      return {
        oppIndices: pairs, primaryIdx: pairs[0], machineNum: 1, wave: idx, isFinal: idx === 2,
        shortWaveLabel: `Hiệp ${idx + 1} • Đánh cặp #${pairs[0] + 1}–#${pairs[1] + 1}`,
        turnLabel: `Hiệp ${idx + 1} • Đánh lan cặp #${pairs[0] + 1} & #${pairs[1] + 1}`
      };
    }
    const machineNum = idx < 3 ? 1 : 2;
    const wave = idx % 3;
    const pairs = [wave * 2, wave * 2 + 1];
    const primaryIdx = wave * 2 + (machineNum - 1);
    return {
      oppIndices: pairs,
      primaryIdx,
      machineNum,
      wave,
      isFinal: wave === 2,
      shortWaveLabel: `Hiệp ${wave + 1} (Đánh #${pairs[0] + 1}–#${pairs[1] + 1})`,
      turnLabel: `Hiệp ${wave + 1} • Máy ${machineNum} (Đánh lan cặp #${pairs[0] + 1} & #${pairs[1] + 1})`
    };
  }

  // 4vs4 Mode: STRICTLY 3 ON-FIELD LANES & 3 BATTLE TURNS (idx 0, 1, 2) + 1 RESERVE BENCH SLOT (idx 3)!
  if (idx === 0) {
    return {
      oppIndices: [0, 1, 2], primaryIdx: 0, machineNum: 1, wave: 0, isFinal: false, isReserveSlot: false,
      shortWaveLabel: "Làn 1 • Hiệp 1 (Mở màn #1–#3)",
      turnLabel: "Hiệp 1 • Đánh lan 3 đối thủ trên sân đầu (#1, #2, #3) — Hạ ≥1 địch để gọi #4 ra sân!"
    };
  }
  if (idx === 1) {
    return {
      oppIndices: [0, 1, 2, 3], primaryIdx: 1, machineNum: 1, wave: 1, isFinal: false, isReserveSlot: false,
      shortWaveLabel: "Làn 2 • Hiệp 2 (Giữa sân & #4)",
      turnLabel: "Hiệp 2 • Đánh lan các đối thủ đang đứng trên sân (cấu máu #4 nếu đã xuất hiện)"
    };
  }
  if (idx === 2) {
    return {
      oppIndices: [2, 3], primaryIdx: 3, machineNum: 1, wave: 2, isFinal: true, isReserveSlot: false,
      shortWaveLabel: "Làn 3 • Hiệp 3 (Gimmick kết liễu)",
      turnLabel: "Hiệp 3 (Lượt cuối) • Chủ lực Gimmick dứt điểm Overkill #4 & quét sạch sân"
    };
  }
  return {
    oppIndices: [1, 2, 3], primaryIdx: 3, machineNum: 1, wave: 3, isFinal: false, isReserveSlot: true,
    shortWaveLabel: "Dự Bị #4 (Chỉ ra khi có thẻ 0 HP)",
    turnLabel: "Hàng Dự Bị #4 • Chỉ xuất hiện trên sân khi 1 trong 3 Pokémon trên sân mất khả năng chiến đấu"
  };
}

// Helper for UI card preview: maps a physical UI slot `uiIdx` in 4v4 to its flexible assigned role!
function getUiSlotWaveDef(uiIdx) {
  if (cbMode === "6v6") {
    return getWaveDefForMySlot(uiIdx, true, 6);
  }
  normalizeMyRoles4v4();
  const filledIndices = [0, 1, 2, 3].filter(i => cbMyCodes[i] && TAG_BY_CODE[cbMyCodes[i]]);
  if (!cbMyCodes[uiIdx] || !TAG_BY_CODE[cbMyCodes[uiIdx]]) {
    if (filledIndices.length === 3) {
      return {
        oppIndices: [2, 3], primaryIdx: 3, machineNum: 1, wave: 3, isFinal: false, isReserveSlot: true,
        shortWaveLabel: "Dự Bị Trống (Tối ưu 3 Thẻ)",
        turnLabel: "Ô Dự Bị Để Trống"
      };
    }
    return getWaveDefForMySlot(Math.min(uiIdx, 3), false, 4);
  }
  const role = cbMyRoles[uiIdx];
  if (role === "turn1") return getWaveDefForMySlot(0, false, 3);
  if (role === "turn2") return getWaveDefForMySlot(1, false, 3);
  if (role === "turn3") return getWaveDefForMySlot(2, false, 3);
  if (role === "onfield_idle") {
    return {
      oppIndices: [0, 1, 2, 3], primaryIdx: 2, machineNum: 1, wave: 2, isFinal: false, isReserveSlot: false,
      shortWaveLabel: "Trên sân • Đứng sân (Dự phòng)",
      turnLabel: "Đứng trên sân (Không mặc định đẩy lên)"
    };
  }
  return getWaveDefForMySlot(3, false, 4);
}

function evalAoEOnTargets(cand, targetItems) {
  const mech = parseSpecialMechanic(cand);
  const hits = targetItems.map(({ idx, op }) => {
    const mMain = cand.move_type ? calcMult(cand.move_type, op.types) : 1;
    const mSec = mech.secondaryMoveType ? calcMult(mech.secondaryMoveType, op.types) : 0;
    const bestMult = Math.max(mMain, mSec);
    const usedSecondary = mSec > mMain;
    return {
      idx, op, mMain, mSec, bestMult, usedSecondary,
      moveUsed: usedSecondary ? mech.secondaryMoveName : (cand.move_name || "Chiêu chính"),
      typeUsed: usedSecondary ? mech.secondaryMoveType : (cand.move_type || "Normal")
    };
  });
  const seHits = hits.filter(h => h.bestMult >= 2);
  const x4Hits = hits.filter(h => h.bestMult >= 4);
  const maxOpSpd = targetItems.reduce((mx, x) => Math.max(mx, x.op.stats.speed || 0), 0);
  return { mech, hits, seHits, x4Hits, maxOpSpd };
}

function populateCbPresets() {
  const want6 = cbMode === "6v6";
  const matching = BT_DATA.encounters.filter(e => (e.opponent_lineup.length === 6) === want6);
  const others = BT_DATA.encounters.filter(e => (e.opponent_lineup.length === 6) !== want6);
  const ordered = [...matching, ...others];

  cbPresetSel.innerHTML = `<option value="">-- Chọn mẫu đội hình đối thủ để nạp nhanh (tự chuyển đúng 4vs4 hoặc 6vs6) --</option>` +
    ordered.map(e => {
      const kind = e.opponent_lineup.length === 6 ? "6vs6 • Special Tag" : "4vs4 • Battle Score / Trainer";
      return `<option value="${e.battle_id}">[${e.battle_id} • ${e.season} • ${kind}] ${e.opponent_name}</option>`;
    }).join("");
}

function syncModeVars(mode) {
  cbMode = mode === "6v6" ? "6v6" : "4v4";
  cbOppCount = cbMode === "6v6" ? 6 : 4;
  cbMyCount = cbMode === "6v6" ? 6 : 4;
  if (cbModeSel) cbModeSel.value = cbMode;
}

function loadCbPreset(battleId, preferThreeTagIn4v4 = true) {
  const enc = BT_DATA.encounters.find(e => e.battle_id === battleId);
  if (!enc) return;

  syncModeVars(enc.opponent_lineup.length === 6 ? "6v6" : "4v4");
  cbSeasonCapSel.value = enc.season;
  cbOppCodes = enc.opponent_lineup.map((op, opIdx) => resolvePresetOpponentCode(enc, op, opIdx));

  if (cbMode === "6v6") {
    // Machine 1 = slots [0,1,2] (Row 1), Machine 2 = slots [3,4,5] (Row 2)
    const m1 = enc.optimal_power_team.map(c => c.code);
    const m2 = enc.optimal_partner_2v2_team.map(c => c.code);
    cbMyCodes = [m1[0], m1[1], m1[2], m2[0], m2[1], m2[2]];
    cbConfirmed = true;
    renderCustomBuilderAll();
  } else {
    resetDefaultRoles4v4(true, true);
    autoBuildCustomTeam(preferThreeTagIn4v4);
  }
}

function getSlotLabel(side, idx) {
  if (side === "opp") {
    if (cbMode === "6v6") {
      const wave = Math.floor(idx / 2) + 1;
      const sideTxt = idx % 2 === 0 ? "Trái" : "Phải";
      const aceTag = wave === 3 ? " • Át Chủ Bài" : "";
      return `Đối thủ #${idx + 1} • Hiệp ${wave} (${sideTxt})${aceTag}`;
    }
    normalizeOppRoles4v4();
    const r = cbOppRoles[idx];
    if (r.startsWith("reserve")) return `🔄 Dự bị tiếp viện • Đối thủ #${idx + 1}`;
    const startOrder = [0, 1, 2, 3].filter(i => !cbOppRoles[i].startsWith("reserve"));
    const laneNum = startOrder.indexOf(idx) + 1;
    const tNote = r === "start_t1" ? "Hiệp 1" : r === "start_t2" ? "Hiệp 2" : r === "start_t3" ? "Hiệp 3" : "AI tự chọn";
    return `🏟️ Sân đầu (Làn ${laneNum} • ${tNote}) • #${idx + 1}`;
  }

  // Player side
  if (cbMode === "6v6") {
    const machineNum = idx < 3 ? 1 : 2;
    const wave = (idx % 3) + 1;
    return `🎮 Máy ${machineNum} • Hiệp ${wave}${wave === 3 ? " (Chủ Lực)" : ""}`;
  }

  const wDef = getUiSlotWaveDef(idx);
  const icon = wDef.isReserveSlot ? "🔄" : "🏟️";
  return `${icon} Ô #${idx + 1} • ${wDef.shortWaveLabel}`;
}

function renderPickerSlotCard(side, idx, code, totalSlots) {
  const t = code ? TAG_BY_CODE[code] : null;
  const label = getSlotLabel(side, idx);

  if (!t) {
    const filledMyCount = cbMyCodes.slice(0, cbMyCount).filter(c => c && TAG_BY_CODE[c]).length;
    const isIntentionalBlank4v4 = side === "my" && cbMode === "4v4" && filledMyCount === 3;
    return `
      <div class="slot-picker-card empty-slot" data-picker-side="${side}" data-picker-idx="${idx}" style="${isIntentionalBlank4v4 ? 'border-color:rgba(16,185,129,0.55);' : ''}">
        <div class="slot-top-bar">
          <span class="rank-ribbon">${label}</span>
          <div style="display:flex; gap:4px; align-items:center;">
            ${idx > 0 ? `<button type="button" class="mini-btn slot-move-prev" title="Đổi sang trái">◀</button>` : ""}
            ${idx < totalSlots - 1 ? `<button type="button" class="mini-btn slot-move-next" title="Đổi sang phải">▶</button>` : ""}
          </div>
        </div>
        <div class="search-box-wrap">
          <input type="text" class="slot-search-inp" placeholder="${isIntentionalBlank4v4 ? '➕ Gõ tên nếu muốn thêm thẻ thứ 4...' : '🔍 Gõ tên Pokémon, mã thẻ, cơ chế...'}" autocomplete="off" />
          <div class="slot-dropdown"></div>
        </div>
        <div style="padding:16px 8px; text-align:center; font-size:0.8rem; line-height:1.45; color:${isIntentionalBlank4v4 ? 'var(--green)' : 'var(--muted)'};">
          ${isIntentionalBlank4v4
            ? "✨ <strong>Đang để trống 1 ô (Chiến thuật 3 Pokémon Đánh Lan Toàn Sân)</strong><br><span style='color:var(--muted); font-size:0.74rem;'>Giúp giảm tổng PE xuống thấp nhất để tối ưu hệ số điểm Battle Score!</span>"
            : "Chưa chọn Pokémon cho ô này.<br><span style='font-size:0.74rem;'>Gõ tên vào ô tìm kiếm hoặc bấm ➕ Chọn ở Bước 2.</span>"}
        </div>
      </div>
    `;
  }

  const s = t.stats;
  const effStats = getEffectiveCombatStats(t);
  const mvMeta = getMoveMeta(t.move_name, effStats, t.stars);
  const mvCatShort = mvMeta.cat === "P" ? "Vật lý" : (mvMeta.cat === "Y" ? "Xuyên Giáp" : "Đặc biệt");
  const mech = parseSpecialMechanic(t);
  const w4 = TYPES.filter(tp => calcMult(tp, t.types) === 4);
  const w2 = TYPES.filter(tp => calcMult(tp, t.types) === 2);
  const { myRoul, oppRoul } = getRouletteSettings();

  let matchupQuickHtml = "";
  let oppTwoWayHtml = "";

  if (side === "my") {
    const wDef = getUiSlotWaveDef(idx);
    const waveTargets = wDef.oppIndices
      .map(oi => cbOppCodes[oi] && TAG_BY_CODE[cbOppCodes[oi]] ? { idx: oi, op: TAG_BY_CODE[cbOppCodes[oi]] } : null)
      .filter(Boolean);
    const mySimState = currentLiveSim ? currentLiveSim.myStates.find(m => m.uiIdx === idx) : null;
    const turnLog = currentLiveSim ? currentLiveSim.turnLogs.find(l => l.myState.uiIdx === idx) : null;

    let reserveBannerHtml = "";
    if (mySimState && mySimState.isReserve) {
      if (mySimState.enteredBattle) {
        reserveBannerHtml = `
          <div style="font-size:0.72rem; padding:5px 8px; border-radius:8px; background:rgba(16,185,129,0.13); border:1px solid rgba(16,185,129,0.45); color:var(--green); font-weight:700;">
            🚨 ĐÃ XUẤT HIỆN TRÊN SÂN: Nhảy vào Làn ${(mySimState.replacedLane ?? 0) + 1} sau Hiệp ${mySimState.replacedTurn} (thế chỗ <strong>${mySimState.replacedName}</strong> hết HP)${mySimState.actedInTurn ? ` → Ra đòn ở Hiệp ${mySimState.actedInTurn}!` : (mySimState.enteredTooLate ? " (vừa vào sân thì hết 3 hiệp)" : "")}
          </div>
        `;
      } else {
        reserveBannerHtml = `
          <div style="font-size:0.72rem; padding:6px 8px; border-radius:8px; background:var(--bg-sub); border:1px dashed var(--border-strong); color:var(--muted); line-height:1.42;">
            🪑 <strong style="color:var(--text);">Đang chờ ở Hàng Dự Bị (Chưa xuất hiện trên sân):</strong><br>
            Cả 3 Pokémon trên sân đầu của bạn đều chưa ai mất khả năng chiến đấu (0 HP) trong 3 hiệp.<br>
            <span style="color:var(--green);">💡 Mẹo tối ưu PE: Nếu không cần bảo hiểm dự bị, bấm ✕ xóa ô này để giảm ${s.poke_energy ?? 0} PE!</span>
          </div>
        `;
      }
    }

    if (turnLog) {
      const pairOp = (turnLog.pairedOppIdx !== null && cbOppCodes[turnLog.pairedOppIdx]) ? TAG_BY_CODE[cbOppCodes[turnLog.pairedOppIdx]] : null;
      const pairTitle = turnLog.pairedOppIdx !== null ? `vs #${turnLog.pairedOppIdx + 1} ${turnLog.pairedOppName}` : "";
      const winReasonTxt = turnLog.wonTurnByMiracle
        ? "Miracle"
        : (turnLog.wonTurnByMash ? `Nhấp nút First Attack! +${turnLog.spdDiff}` : `+${turnLog.rawSpdDiff} SPD`);
      const spdBadge = turnLog.outspeedsAll
        ? `<span class="eff-good">🟦 Giành lượt (${winReasonTxt} ${pairTitle})</span>`
        : `<span class="eff-warn">🟥 Chậm ${-turnLog.spdDiff} SPD ${pairTitle}</span>`;
      const outHitsTxt = turnLog.outgoingEvents.map(e =>
        `${e.isDirect ? "🎯" : "🌊"}#${e.oppIdx + 1} <strong>-${e.dmg} HP</strong> (${e.isDirect ? "100%" : `lan ${e.splashPct}%`}×${e.bestMult}${e.justKOd ? " 💀" : ""})`
      ).join(" • ") || "Chưa kịp ra đòn (Bị hạ trước!)";

      let defVsPairNote = "";
      if (pairOp) {
        const pairDefMult = evalWorstDefense(pairOp, t.types);
        const defVerdict = pairDefMult === 0 ? "Miễn nhiễm x0!" : pairDefMult < 1 ? `Kháng chiêu địch x${pairDefMult}` : pairDefMult > 1 ? `Bị chiêu địch khắc x${pairDefMult}` : "Sát thương x1";
        defVsPairNote = `<span style="color:var(--muted);">(${defVerdict})</span>`;
      }
      let inHitsTxt = "";
      if (turnLog.incomingEvents.length > 0) {
        const ie0 = turnLog.incomingEvents[0];
        const splashNote = ie0.splashTotalDmg > 0 ? ` (+lan -${ie0.splashTotalDmg} HP lên đồng đội trên sân)` : "";
        inHitsTxt = `<span style="color:#f87171; font-weight:700;">-${ie0.dmg} HP trực diện${splashNote}</span> từ #${ie0.oppIdx + 1} ${ie0.oppName} ${defVsPairNote}`;
      } else {
        inHitsTxt = `<span style="color:var(--green); font-weight:700;">0 HP (${turnLog.oppAttackCancelledReason || "Địch bị hạ trước khi kịp đánh!"})</span>`;
      }
      const sideSplashTakenNote = mySimState && mySimState.splashDmgTaken > 0
        ? `<div style="font-size:0.69rem; color:#fca5a5;">🌊 Dính thêm <strong>-${mySimState.splashDmgTaken} HP</strong> đòn lan của địch khi đứng ở làn phụ (Máu cuối trận: <strong>${mySimState.curHp}/${mySimState.maxHp} HP</strong>)</div>`
        : "";
      const faintRecallNote = mySimState && mySimState.fainted
        ? `<div style="color:#ef4444; font-weight:800;">💀 Mất khả năng chiến đấu cuối Hiệp ${mySimState.recalledTurn} → Bị thu hồi khỏi sân!</div>`
        : "";
      const oppChoiceNote = turnLog.pairedOppReasonVi && cbMode === "4v4"
        ? `<div style="font-size:0.69rem; color:var(--accent);">⚡ Địch xuất chiến: <strong>#${(turnLog.pairedOppIdx ?? 0) + 1} ${turnLog.pairedOppName}</strong> (${turnLog.pairedOppReasonVi})</div>`
        : "";
      const earlyWinNote = turnLog.endedBattleInVictory && turnLog.turnIdx < 2
        ? `<div style="color:var(--green); font-weight:800;">🏆 Quét sạch toàn bộ đội địch — Thắng dứt điểm ngay ở Hiệp ${turnLog.turnIdx + 1}!</div>`
        : "";

      matchupQuickHtml = `
        ${reserveBannerHtml}
        <div class="eff-row">${spdBadge} <span class="eff-good">⚔️ Tổng gây: ${turnLog.turnDmgDealt} HP</span></div>
        <div style="font-size:0.73rem; background:var(--bg-sub); padding:6px 8px; border-radius:8px; border:1px solid var(--border); display:grid; gap:4px;">
          ${oppChoiceNote}
          <div>💥 <strong>Trực diện & Lan (${turnLog.activeOppsCount} địch trên sân):</strong> ${outHitsTxt}</div>
          <div>🛡️ <strong>Đòn địch tấn công hiệp này:</strong> ${inHitsTxt}</div>
          ${sideSplashTakenNote}
          ${earlyWinNote}
          ${faintRecallNote}
          ${renderHpMiniBar(mySimState ? mySimState.curHp : turnLog.myHpEnd, turnLog.myMaxHp)}
        </div>
        ${renderCompactTypeMatchupBox(t)}
      `;
    } else if (mySimState && !mySimState.isReserve && currentLiveSim && currentLiveSim.earlyVictoryTurn) {
      const splashChipNote = mySimState.splashDmgTaken > 0
        ? `<div style="color:#fca5a5; margin-top:3px;">🌊 Đã nhận <strong>-${mySimState.splashDmgTaken} HP</strong> đòn đánh lan từ đối thủ khi đứng trên sân!</div>`
        : `<span style="color:var(--muted); font-weight:500;">Thẻ này đứng trên sân giữ nguyên ${mySimState.curHp}/${mySimState.maxHp} HP mà không cần phải ra đòn.</span>`;
      matchupQuickHtml = `
        <div style="font-size:0.72rem; padding:6px 8px; border-radius:8px; background:rgba(16,185,129,0.13); border:1px solid rgba(16,185,129,0.45); color:var(--green); font-weight:700; line-height:1.42;">
          🏆 Trận đấu đã thắng dứt điểm ngay ở Hiệp ${currentLiveSim.earlyVictoryTurn} (hạ sạch ${cbOppCount}/${cbOppCount} đối thủ)!<br>
          ${splashChipNote}
          <div style="margin-top:4px;">${renderHpMiniBar(mySimState.curHp, mySimState.maxHp)}</div>
        </div>
        ${renderCompactTypeMatchupBox(t)}
      `;
    } else if (reserveBannerHtml) {
      matchupQuickHtml = `
        ${reserveBannerHtml}
        ${renderCompactTypeMatchupBox(t)}
      `;
    } else if (waveTargets.length) {
      const primaryTarget = waveTargets.find(wt => wt.idx === wDef.primaryIdx) || waveTargets[0];
      const mySpd = effStats.speed;
      const spdDiff = mySpd - (primaryTarget.op.stats.speed || 0);
      const spdBadge = spdDiff >= 0
        ? `<span class="eff-good">🟦 +${spdDiff} SPD vs #${primaryTarget.idx + 1}</span>`
        : `<span class="eff-warn">🟥 ${spdDiff} SPD vs #${primaryTarget.idx + 1}</span>`;
      const dmgPrev = waveTargets.map(wt => {
        const isDir = wt.idx === primaryTarget.idx;
        const dOut = calcDirectCombatDamage(t, wt.op, { rouletteVal: myRoul, isDirectTarget: isDir });
        return `${isDir ? "🎯" : "🌊"}#${wt.idx + 1}: -${dOut.totalDmg} HP (${dOut.splashPct}%×${dOut.bestMult})`;
      }).join(" • ");
      matchupQuickHtml = `
        <div class="eff-row">${spdBadge}</div>
        <div style="font-size:0.72rem; background:var(--bg-sub); padding:6px 8px; border-radius:8px; border:1px solid var(--border);">${dmgPrev}</div>
        ${renderCompactTypeMatchupBox(t)}
      `;
    } else {
      matchupQuickHtml = renderCompactTypeMatchupBox(t);
    }
  } else {
    // OPPONENT CARD: Display field appearance state (3 on-field vs #4 reserve replacement) + two-way damage!
    const os = currentLiveSim ? currentLiveSim.oppStates[idx] : null;
    const pickedMyTags = cbMyCodes.slice(0, cbMyCount).map(c => c ? TAG_BY_CODE[c] : null).filter(Boolean);
    let refMyTag = null;
    if (cbMode === "6v6") {
      const w = Math.floor(idx / 2);
      const mSlot = (idx % 2 === 0) ? w : (3 + w);
      refMyTag = (cbMyCodes[mSlot] && TAG_BY_CODE[cbMyCodes[mSlot]]) || pickedMyTags[0] || null;
    } else {
      const refSlot = Math.min(idx < 3 ? idx : 2, pickedMyTags.length - 1);
      refMyTag = refSlot >= 0 ? pickedMyTags[refSlot] : null;
    }
    const potentialStrike = refMyTag ? calcDirectCombatDamage(t, refMyTag, { rouletteVal: oppRoul, aoeTargetsCount: 1 }) : null;

    let oppFieldStateBanner = "";
    if (cbMode === "4v4" && os) {
      if (os.isReserveSlot) {
        if (os.enteredTurn === null) {
          oppFieldStateBanner = `
            <div style="font-size:0.72rem; padding:5px 8px; border-radius:8px; background:var(--bg-sub); border:1px dashed #f59e0b; color:#f59e0b; font-weight:700;">
              🔒 CHƯA XUẤT HIỆN TRÊN SÂN! (Cả 3 đối thủ sân đầu đều còn trụ vững, chưa ai mất khả năng chiến đấu nên thẻ dự bị này chưa ra sân)
            </div>
          `;
        } else if (os.enteredTooLate) {
          oppFieldStateBanner = `
            <div style="font-size:0.72rem; padding:5px 8px; border-radius:8px; background:rgba(245,158,11,0.13); border:1px solid rgba(245,158,11,0.5); color:#f59e0b; font-weight:700;">
              ⚠️ XUẤT HIỆN QUÁ MUỘN: Cuối Hiệp ${os.enteredTurn} mới hạ được #${(os.replacedOppIdx ?? 0) + 1} → Vừa vào Làn ${(os.replacedLane ?? 0) + 1} thì hết 3 hiệp!
            </div>
          `;
        } else {
          oppFieldStateBanner = `
            <div style="font-size:0.72rem; padding:5px 8px; border-radius:8px; background:rgba(59,130,246,0.13); border:1px solid rgba(59,130,246,0.45); color:var(--accent); font-weight:700;">
              🚨 ĐÃ XUẤT HIỆN TRÊN SÂN: Vào Làn ${(os.replacedLane ?? 0) + 1} sau Hiệp ${os.enteredTurn} (thế chỗ #${(os.replacedOppIdx ?? 0) + 1} mất khả năng chiến đấu)
            </div>
          `;
        }
      } else {
        const startOrder = [0, 1, 2, 3].filter(i => !cbOppRoles[i].startsWith("reserve"));
        const laneDisp = startOrder.indexOf(idx) + 1;
        oppFieldStateBanner = os.curHp === 0
          ? `<div style="font-size:0.71rem; color:var(--green); font-weight:700;">🏟️ Ra sân từ đầu (Làn ${laneDisp}) → 💀 Mất khả năng chiến đấu ở Hiệp ${os.koByTurn} (Thu hồi)</div>`
          : `<div style="font-size:0.71rem; color:var(--accent); font-weight:700;">🏟️ Đứng trên sân từ đầu trận (Làn ${laneDisp})</div>`;
      }
    }

    let oppDmgBlock = "";
    if (os) {
      const statusTxt = os.curHp === 0
        ? `<span style="color:var(--green); font-weight:700;">💀 Bị hạ ở Hiệp ${os.koByTurn}${os.overkillTaken ? ` (Overkill +${os.overkillTaken} HP)` : ""}</span>`
        : (cbMode === "4v4" && os.isReserveSlot && os.enteredTurn === null
            ? `<span style="color:var(--muted); font-weight:700;">🪑 Chưa ra sân (${os.curHp}/${os.maxHp} HP nguyên vẹn)</span>`
            : `<span style="color:#f59e0b; font-weight:700;">⚠️ Còn trụ lại ${os.curHp}/${os.maxHp} HP!</span>`);
      const dealtTxt = os.dmgDealt > 0
        ? `<span style="color:#f87171; font-weight:700;">Thực chiến gây -${os.dmgDealt} HP</span> lên đội bạn`
        : `<span style="color:var(--green); font-weight:700;">0 HP thực chiến</span>`;
      const potTxt = potentialStrike
        ? `<div style="color:var(--muted); font-size:0.7rem;">⚡ Lực công đòn địch lên ${refMyTag.name}: <strong>~${potentialStrike.totalDmg} HP/đòn</strong> (x${potentialStrike.bestMult} • mất ${potentialStrike.pctOfDefHp}% máu)</div>`
        : "";
      oppDmgBlock = `
        <div style="display:grid; gap:3px;">
          ${oppFieldStateBanner}
          <div>🎯 <strong>Nhận tổng: -${os.dmgTaken} HP</strong> <span style="color:var(--muted); font-size:0.69rem;">(Trực diện -${os.directDmgTaken} • Lan -${os.splashDmgTaken})</span></div>
          <div>${statusTxt}</div>
          ${renderHpMiniBar(os.curHp, os.maxHp)}
          <div>💥 <strong>Địch đánh bạn:</strong> ${dealtTxt}</div>
          ${potTxt}
        </div>
      `;
    } else if (potentialStrike) {
      const incomingFromRef = calcDirectCombatDamage(refMyTag, t, { rouletteVal: myRoul, aoeTargetsCount: cbMode === "6v6" ? 2 : 3 });
      oppDmgBlock = `
        <div style="display:grid; gap:3px;">
          <div>🎯 <strong>Nhận từ ${refMyTag.name}:</strong> ~-${incomingFromRef.totalDmg} HP / ${effStats.hp} HP</div>
          <div>💥 <strong>Đòn địch đánh ${refMyTag.name}:</strong> <strong style="color:#f87171;">-${potentialStrike.totalDmg} HP/đòn</strong> (x${potentialStrike.bestMult})</div>
        </div>
      `;
    }

    oppTwoWayHtml = `
      ${renderCompactTypeMatchupBox(t)}
      ${oppDmgBlock ? `<div style="font-size:0.73rem; background:var(--bg-sub); padding:6px 8px; border-radius:8px; border:1px solid var(--border);">${oppDmgBlock}</div>` : ""}
    `;
  }

  const isReserveCardVisual = cbMode === "4v4" && (
    (side === "opp" && cbOppRoles[idx] && cbOppRoles[idx].startsWith("reserve")) ||
    (side === "my" && getUiSlotWaveDef(idx).isReserveSlot)
  );
  const reserveBorderStyle = isReserveCardVisual ? 'style="border-style:dashed;"' : "";

  let roleSelectorHtml = "";
  if (cbMode === "4v4") {
    if (side === "opp") {
      normalizeOppRoles4v4();
      const curR = cbOppRoles[idx] || "start_auto";
      roleSelectorHtml = `
        <select class="slot-role-sel" data-role-side="opp" data-role-idx="${idx}" title="Chọn linh hoạt vị trí ra sân đầu hay dự bị & hiệp xuất chiến của đối thủ này">
          <option value="start_t1" ${curR === "start_t1" ? "selected" : ""}>🏟️ Ra sân đầu • Xuất chiến Hiệp 1</option>
          <option value="start_t2" ${curR === "start_t2" ? "selected" : ""}>🏟️ Ra sân đầu • Xuất chiến Hiệp 2</option>
          <option value="start_t3" ${curR === "start_t3" ? "selected" : ""}>🏟️ Ra sân đầu • Xuất chiến Hiệp 3</option>
          <option value="start_auto" ${curR === "start_auto" ? "selected" : ""}>🏟️ Ra sân đầu • AI tự chọn lượt</option>
          <option value="reserve_ace" ${curR === "reserve_ace" ? "selected" : ""}>🔄 Dự bị (Ra khi 1 địch 0 HP & Ưu tiên đánh ngay)</option>
          <option value="reserve_wait" ${curR === "reserve_wait" ? "selected" : ""}>🔄 Dự bị (Ra khi 1 địch 0 HP • Lấp chỗ chờ lượt)</option>
        </select>
      `;
    } else {
      normalizeMyRoles4v4();
      const filledCnt = [0, 1, 2, 3].filter(i => cbMyCodes[i] && TAG_BY_CODE[cbMyCodes[i]]).length;
      const curR = cbMyRoles[idx] || "turn1";
      roleSelectorHtml = `
        <select class="slot-role-sel" data-role-side="my" data-role-idx="${idx}" title="Chọn linh hoạt thẻ này ra sân ở Hiệp mấy${filledCnt >= 4 ? ' hoặc nằm ở Hàng Dự Bị' : ''} (tự động tráo đổi với thẻ khác)">
          <option value="turn1" ${curR === "turn1" ? "selected" : ""}>🏟️ Ra sân đầu • Đánh Hiệp 1</option>
          <option value="turn2" ${curR === "turn2" ? "selected" : ""}>🏟️ Ra sân đầu • Đánh Hiệp 2</option>
          <option value="turn3" ${curR === "turn3" ? "selected" : ""}>🏟️ Ra sân đầu • Đánh Hiệp 3 (Cuối)</option>
          <option value="onfield_idle" ${curR === "onfield_idle" ? "selected" : ""}>🏟️ Ra sân đầu • Đứng sân (Dự phòng)</option>
          ${filledCnt >= 4
            ? `<option value="reserve" ${curR === "reserve" ? "selected" : ""}>🔄 Hàng Dự Bị (Chỉ xuất hiện khi có thẻ 0 HP)</option>`
            : `<option value="reserve" disabled>🔄 Hàng Dự Bị (Chỉ mở khi chọn đủ 4 Pokémon)</option>`}
        </select>
      `;
    }
  }

  return `
    <div class="slot-picker-card" data-picker-side="${side}" data-picker-idx="${idx}" ${reserveBorderStyle}>
      <div class="slot-top-bar">
        <span class="rank-ribbon">${label}</span>
        <div style="display:flex; gap:3px; align-items:center;">
          ${idx > 0 ? `<button type="button" class="mini-btn slot-move-prev" title="Đẩy sang trái / lên sớm hơn">◀</button>` : ""}
          ${idx < totalSlots - 1 ? `<button type="button" class="mini-btn slot-move-next" title="Đẩy sang phải / xuống sau">▶</button>` : ""}
          <button type="button" class="mini-btn slot-detail-btn" title="Xem hồ sơ chi tiết">🔍</button>
          <button type="button" class="mini-btn slot-clear-btn" title="${side === 'my' && cbMode === '4v4' ? 'Xóa để trống ô này (Đánh 3 thẻ tối ưu PE)' : 'Xóa ô này'}">✕</button>
        </div>
      </div>
      ${roleSelectorHtml}

      <div class="search-box-wrap">
        <input type="text" class="slot-search-inp" value="[${t.code}] ${t.name}${t.form ? ' (' + t.form + ')' : ''}" placeholder="🔍 Đổi Pokémon khác..." autocomplete="off" />
        <div class="slot-dropdown"></div>
      </div>

      <div class="card-art-row">
        <div class="card-art-wrap">${pokeImgTag(t)}</div>
        <div style="min-width:0; flex:1;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:4px; flex-wrap:wrap;">
            <div>
              <span class="code-chip">${t.code}</span>
              <strong style="font-size:0.96rem; margin-left:3px;">${t.name}</strong>
            </div>
            <span class="pe-badge" style="font-size:0.76rem; padding:3px 7px;">⚡${s.speed ?? "?"} • PE ${s.poke_energy ?? "?"}</span>
          </div>
          <div style="font-size:0.71rem; color:var(--muted); margin:2px 0 4px;">${t.grade_category} • ${t.season}</div>
          <div style="display:flex; gap:4px; flex-wrap:wrap;">${t.types.map(typeBadge).join("")}</div>
        </div>
      </div>

      <div style="font-size:0.78rem;">
        Chiêu (${mvCatShort}): <strong>${t.move_name || "—"}</strong> ${typeBadge(t.move_type)}
        ${renderSkillCompactMetaLine(t.move_name, t)}
        ${mech.secondaryMoveType ? `<div style="margin-top:4px;">Bồi (${mech.hasDoubleMove ? "Double" : "Tag"}): <strong>${mech.secondaryMoveName}</strong> ${typeBadge(mech.secondaryMoveType)}${renderSkillCompactMetaLine(mech.secondaryMoveName, t)}</div>` : ""}
      </div>

      ${mech.hasZMove ? renderCompactZMoveStrip(t) : (mech.hasAny ? `<div class="mech-tag">✨ ${mech.cleanLabel}</div>` : `<div style="font-size:0.73rem; color:var(--muted);">Đòn đánh lan tiêu chuẩn</div>`)}

      ${side === "opp" ? oppTwoWayHtml : matchupQuickHtml}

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
}

function bindPickerEvents(container) {
  container.querySelectorAll(".slot-picker-card").forEach(card => {
    const side = card.dataset.pickerSide;
    const idx = parseInt(card.dataset.pickerIdx, 10);
    const arr = side === "opp" ? cbOppCodes : cbMyCodes;
    const inp = card.querySelector(".slot-search-inp");
    const dd = card.querySelector(".slot-dropdown");

    const renderDropdown = () => {
      const q = inp.value.trim().toLowerCase();
      const capSeasons = getAllowedSeasonsForCap(cbSeasonCapSel.value);
      const allowed = side === "my" ? capSeasons : null;
      let pool = TAGS.filter(t => t.stats.hp !== null && (!allowed || allowed.has(t.season)));

      let waveTargets = [];
      if (side === "my") {
        const wDef = getUiSlotWaveDef(idx);
        waveTargets = wDef.oppIndices
          .map(oi => cbOppCodes[oi] && TAG_BY_CODE[cbOppCodes[oi]] ? { idx: oi, op: TAG_BY_CODE[cbOppCodes[oi]] } : null)
          .filter(Boolean);
      }

      if (q && !q.startsWith("[")) {
        pool = pool.filter(t => {
          const hay = `${t.code} ${t.name} ${t.form || ""} ${t.types.join(" ")} ${t.move_name || ""} ${t.move_type || ""} ${t.special_mechanic || ""}`.toLowerCase();
          return hay.includes(q);
        });
      }

      if (waveTargets.length && (!q || q.startsWith("["))) {
        pool.sort((a, b) => {
          const aa = evalAoEOnTargets(a, waveTargets);
          const ab = evalAoEOnTargets(b, waveTargets);
          if (ab.seHits.length !== aa.seHits.length) return ab.seHits.length - aa.seHits.length;
          if (ab.x4Hits.length !== aa.x4Hits.length) return ab.x4Hits.length - aa.x4Hits.length;
          const sa = (a.stats.speed || 0) >= aa.maxOpSpd ? 1 : 0;
          const sb = (b.stats.speed || 0) >= ab.maxOpSpd ? 1 : 0;
          if (sb !== sa) return sb - sa;
          return (b.stats.speed || 0) - (a.stats.speed || 0);
        });
      } else {
        // Prioritize cards belonging to the currently selected Season Cap first so searching Opponent cards in Stardust V4 puts Stardust cards ahead of Galaxy cards!
        pool.sort((a, b) => {
          if (capSeasons) {
            const inA = capSeasons.has(a.season) ? 1 : 0;
            const inB = capSeasons.has(b.season) ? 1 : 0;
            if (inB !== inA) return inB - inA;
          }
          return (b.stars || 0) - (a.stars || 0) || (b.stats.poke_energy || 0) - (a.stats.poke_energy || 0);
        });
      }

      const top = pool.slice(0, 24);
      if (!top.length) {
        dd.innerHTML = `<div style="padding:10px; font-size:0.8rem; color:var(--muted);">Không tìm thấy thẻ phù hợp trong giới hạn mùa hiện tại.</div>`;
      } else {
        dd.innerHTML = top.map(t => {
          const m = parseSpecialMechanic(t);
          let tagExtra = "";
          if (waveTargets.length) {
            const aoe = evalAoEOnTargets(t, waveTargets);
            const outspd = (t.stats.speed || 0) >= aoe.maxOpSpd;
            tagExtra = `<div style="font-size:0.71rem; color:var(--green); font-weight:700;">💥Đánh lan khắc ${aoe.seHits.length}/${waveTargets.length} mục tiêu • ${outspd ? "🟦Vượt SPD cụm" : "🟥Chậm hơn"}</div>`;
          }
          return `
            <div class="suggest-item" data-pick-code="${t.code}">
              ${pokeImgTag(t)}
              <div class="suggest-meta">
                <div class="suggest-title"><span class="code-chip">${t.code}</span> ${t.name}${t.form ? ` (${t.form})` : ""}</div>
                <div class="suggest-sub">${t.grade_category} • ${t.move_type || "—"} ${m.hasAny ? `• ✨${m.cleanLabel}` : ""}</div>
                ${tagExtra}
              </div>
              <span class="pe-badge">SPD ${t.stats.speed ?? "?"} • PE ${t.stats.poke_energy ?? "?"}</span>
            </div>
          `;
        }).join("");
      }
      dd.classList.add("open");
      dd.querySelectorAll(".suggest-item").forEach(item => {
        item.addEventListener("mousedown", e => {
          e.preventDefault();
          arr[idx] = item.dataset.pickCode;
          renderCustomBuilderAll();
        });
      });
    };

    inp.addEventListener("focus", () => {
      inp.select();
      renderDropdown();
    });
    inp.addEventListener("input", renderDropdown);
    inp.addEventListener("blur", () => {
      setTimeout(() => {
        dd.classList.remove("open");
        const cur = arr[idx] ? TAG_BY_CODE[arr[idx]] : null;
        if (cur) inp.value = `[${cur.code}] ${cur.name}${cur.form ? ' (' + cur.form + ')' : ''}`;
      }, 160);
    });

    const roleSel = card.querySelector(".slot-role-sel");
    if (roleSel) {
      roleSel.addEventListener("change", () => {
        if (side === "opp") setOppSlotRole4v4(idx, roleSel.value);
        else setMySlotRole4v4(idx, roleSel.value);
        renderCustomBuilderAll();
      });
    }

    const prevBtn = card.querySelector(".slot-move-prev");
    if (prevBtn) prevBtn.onclick = () => {
      [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
      if (cbMode === "4v4") {
        const rolesArr = side === "opp" ? cbOppRoles : cbMyRoles;
        [rolesArr[idx - 1], rolesArr[idx]] = [rolesArr[idx], rolesArr[idx - 1]];
        resetTurnOverrides4v4();
      }
      renderCustomBuilderAll();
    };
    const nextBtn = card.querySelector(".slot-move-next");
    if (nextBtn) nextBtn.onclick = () => {
      [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]];
      if (cbMode === "4v4") {
        const rolesArr = side === "opp" ? cbOppRoles : cbMyRoles;
        [rolesArr[idx + 1], rolesArr[idx]] = [rolesArr[idx], rolesArr[idx + 1]];
        resetTurnOverrides4v4();
      }
      renderCustomBuilderAll();
    };
    const detBtn = card.querySelector(".slot-detail-btn");
    if (detBtn && arr[idx]) detBtn.onclick = () => openPokemonDetail(arr[idx]);
    const clrBtn = card.querySelector(".slot-clear-btn");
    if (clrBtn) clrBtn.onclick = () => {
      arr[idx] = null;
      if (cbMode === "4v4" && side === "my") {
        normalizeMyRoles4v4();
        resetTurnOverrides4v4();
      }
      renderCustomBuilderAll();
    };
  });
}

function scoreCandidateForAoEWave(cand, waveTargets, primaryOp, uncoveredSet, allOppTags, preferLowPe, usedQuotaOnMachine, isFinalWave) {
  const s = cand.stats;
  if (!cand.move_type || s.hp === null || s.poke_energy === null || s.speed === null) return -1e9;
  if (cand.season === "Promo Tags" && preferLowPe) return -1e9;
  if (!waveTargets.length) return -1e9;

  const aoe = evalAoEOnTargets(cand, waveTargets);
  const mech = aoe.mech;
  const pe = s.poke_energy;
  const spd = s.speed;
  const hp = s.hp;

  const primaryHit = primaryOp ? evalBestOffense(cand, primaryOp.types).bestMult : 2;
  if (isFinalWave && primaryHit < 2) return -1e9;
  if (!isFinalWave && aoe.seHits.length === 0) return -1e9;

  if (preferLowPe) {
    if (cand.stars === 2 || hp < 72) return -1e9;
    if (!isFinalWave && !mech.hasAny && (cand.stars === 6 || pe > 112)) return -1e9;
    if (!isFinalWave && mech.hasAny && (pe > 136 || (cand.stars === 6 && pe > 118))) return -1e9;
    if (isFinalWave && pe > 156) return -1e9;
  } else {
    if (cand.stars !== null && cand.stars < 4) return -1e9;
  }

  let aoeScore = aoe.seHits.length * 135 + aoe.x4Hits.length * 52;
  if (aoe.seHits.length >= 2) aoeScore += 80;
  if (aoe.seHits.length >= 3) aoeScore += 95;
  if (uncoveredSet && uncoveredSet.size > 0) {
    for (const h of aoe.seHits) {
      if (uncoveredSet.has(h.idx)) aoeScore += 225;
    }
  }

  const refSpd = isFinalWave && primaryOp ? Math.max(primaryOp.stats.speed || 80, aoe.maxOpSpd * 0.92) : aoe.maxOpSpd;
  const spdDiff = spd - refSpd;
  const worstDef = Math.max(...waveTargets.map(wt => evalWorstDefense(wt.op, cand.types)));

  let spdScore = 0;
  if (spd >= aoe.maxOpSpd) spdScore = 185 + Math.min(spd - aoe.maxOpSpd, 40);
  else if (primaryOp && spd >= (primaryOp.stats.speed || 80)) spdScore = 115 + (spd - (primaryOp.stats.speed || 80));
  else if (worstDef === 0) spdScore = 85 + spd * 0.35;
  else if (worstDef <= 0.5) spdScore = 30 + spdDiff * 1.1 + spd * 0.25;
  else spdScore = -65 + spdDiff * 2.2;

  const defScore = worstDef >= 4 ? -125 : worstDef >= 2 ? (spd >= aoe.maxOpSpd ? -25 : -105) : worstDef === 0 ? 60 : worstDef <= 0.5 ? 32 : 10;

  let mechBonus = 0;
  if (mech.quotaGroup) {
    if (usedQuotaOnMachine.has(mech.quotaGroup)) {
      mechBonus -= 55;
    } else {
      mechBonus += isFinalWave ? 85 : 36;
    }
  } else if (isFinalWave && !mech.hasDoubleMove && !mech.hasTagMove) {
    mechBonus -= 35;
  }
  if (mech.hasDoubleMove) mechBonus += isFinalWave ? 62 : 48;
  if (mech.hasTagMove) mechBonus += 34;
  if (mech.hasChain) mechBonus += 26;
  if (mech.hasMiracleFirst && spd < aoe.maxOpSpd) mechBonus += 35;

  const globalHits = allOppTags.filter(ot => ot && evalBestOffense(cand, ot.types).bestMult >= 2).length;
  const atk = Math.max(s.atk || 0, s.sp_atk || 0);
  const bulk = hp + ((s.def || 0) + (s.sp_def || 0)) * 0.5;

  // Real two-way simulated damage term (100% direct on paired target + 45%/62% indirect splash on neighbors!)
  const canUseQuota = !mech.quotaGroup || !usedQuotaOnMachine.has(mech.quotaGroup);
  let realOutDmg = 0;
  let realInRisk = 0;
  for (const wt of waveTargets) {
    const isDirect = primaryOp ? (wt.op.code === primaryOp.code && wt === waveTargets.find(x => x.op.code === primaryOp.code)) : false;
    const dOut = calcDirectCombatDamage(cand, wt.op, {
      rouletteVal: 70,
      isDirectTarget: isDirect,
      allowQuotaMechanic: canUseQuota
    });
    realOutDmg += Math.min(dOut.totalDmg, dOut.defenderMaxHp * 1.35);
    if (isDirect && ((wt.op.stats.speed || 0) > spd || !dOut.isOneShot)) {
      const dIn = calcDirectCombatDamage(wt.op, cand, { rouletteVal: 50, isDirectTarget: true });
      realInRisk += dIn.totalDmg * ((wt.op.stats.speed || 0) > spd ? 1.0 : 0.45);
    }
  }
  const dmgNetBonus = realOutDmg * 0.32 - realInRisk * 0.38;

  if (!preferLowPe) {
    return aoeScore + spdScore + defScore + mechBonus + dmgNetBonus + globalHits * 14 + pe * 0.45 + atk * 0.26 + bulk * 0.08;
  }

  const targetPe = isFinalWave ? 108 : (mech.hasAny ? 96 : 86);
  const peSweet = 48 - Math.abs(pe - targetPe) * 0.78;
  const eff = ((atk + spd * 1.15 + bulk * 0.35) / Math.max(pe, 58)) * 28;
  return aoeScore + spdScore * 0.94 + defScore + mechBonus + dmgNetBonus + globalHits * 14 + peSweet + eff;
}

/**
 * In 4v4:
 *   - preferLowPe === true  -> Builds optimal 3-Pokémon AoE Low-PE team & leaves Slot #4 empty (`null`)!
 *   - preferLowPe === false -> Builds full 4-Pokémon High-SPD team across all 4 slots!
 * In 6v6:
 *   - Builds all 6 Pokémon across Machine 1 [0,1,2] & Machine 2 [3,4,5]!
 */
function autoBuildCustomTeam(preferLowPe) {
  const is6v6 = cbMode === "6v6";
  const allowed = getAllowedSeasonsForCap(cbSeasonCapSel.value);
  const pool = TAGS.filter(t => t.stats.hp !== null && (!allowed || allowed.has(t.season)));
  const oppTags = cbOppCodes.slice(0, cbOppCount).map(c => c ? TAG_BY_CODE[c] : null);

  // 4vs4 BUILDER: STRICTLY 3 ON-FIELD LANES (Slots 0, 1, 2 for Hiệp 1, 2, 3) + OPTIONAL 4TH RESERVE SLOT (Slot 3)!
  if (!is6v6 && oppTags.filter(Boolean).length >= 3) {
    const resCodes = [null, null, null, null];
    const usedCodes = new Set();
    const usedNames = new Set();
    const quotaM1 = new Set();

    // 1. Slot 2 (Làn 3 • Hiệp 3 Cuối): Main Gimmick Finisher targeting #4 (if released) & mid-field survivors
    const w3Targets = [2, 3].filter(i => oppTags[i]).map(i => ({ idx: i, op: oppTags[i] }));
    const aceOp = oppTags[3] || oppTags[2];
    let finisher = null;
    let bestFinScore = -1e9;
    for (const cand of pool) {
      const v = scoreCandidateForAoEWave(cand, w3Targets, aceOp, null, oppTags, preferLowPe, quotaM1, true);
      if (v > bestFinScore) { bestFinScore = v; finisher = cand; }
    }
    if (!finisher) {
      for (const cand of pool) {
        const v = scoreCandidateForAoEWave(cand, w3Targets, aceOp, null, oppTags, false, quotaM1, true);
        if (v > bestFinScore) { bestFinScore = v; finisher = cand; }
      }
    }
    if (finisher) {
      resCodes[2] = finisher.code;
      usedCodes.add(finisher.code);
      usedNames.add(finisher.name);
      const mf = parseSpecialMechanic(finisher);
      if (mf.quotaGroup) quotaM1.add(mf.quotaGroup);
    }

    // 2. Slot 0 (Làn 1 • Hiệp 1): Must prioritize KO'ing >= 1 front-liner (#1, #2, or #3) so #4 appears on the field for Hiệp 2!
    const w1Targets = [0, 1, 2].filter(i => oppTags[i]).map(i => ({ idx: i, op: oppTags[i] }));
    const scoreTurn1Unlock = (cand, lowPeFlag) => {
      let base = scoreCandidateForAoEWave(cand, w1Targets, oppTags[0], new Set([0, 1, 2]), oppTags, lowPeFlag, quotaM1, false);
      if (base <= -1e8) return base;
      const cMech = parseSpecialMechanic(cand);
      const canQ = !cMech.quotaGroup || !quotaM1.has(cMech.quotaGroup);
      if (oppTags[0]) {
        const d1 = calcDirectCombatDamage(cand, oppTags[0], { rouletteVal: 70, isDirectTarget: true, allowQuotaMechanic: canQ });
        if (d1.isOneShot) base += 260; // Huge tactical bonus: guarantees #1 faints in Hiệp 1 -> summons #4 immediately!
      }
      return base;
    };

    let candsT1 = pool
      .filter(c => !usedCodes.has(c.code) && !usedNames.has(c.name))
      .map(c => ({ c, v: scoreTurn1Unlock(c, preferLowPe) }))
      .filter(x => x.v > -1e8)
      .sort((a, b) => b.v - a.v)
      .slice(0, 20);
    if (!candsT1.length) {
      candsT1 = pool
        .filter(c => !usedCodes.has(c.code))
        .map(c => ({ c, v: scoreTurn1Unlock(c, false) }))
        .filter(x => x.v > -1e8)
        .sort((a, b) => b.v - a.v)
        .slice(0, 20);
    }

    const finCovered = new Set(finisher ? evalAoEOnTargets(finisher, w3Targets).seHits.map(h => h.idx) : []);
    let bestPair = null;
    let bestPairScore = -1e9;

    for (const item1 of candsT1) {
      const c1 = item1.c;
      const m1 = parseSpecialMechanic(c1);
      const qAfter1 = new Set(quotaM1);
      if (m1.quotaGroup) qAfter1.add(m1.quotaGroup);

      const c1Hits = new Set(evalAoEOnTargets(c1, w1Targets).seHits.map(h => h.idx));
      const t2IdxList = [0, 1, 2].filter(i => oppTags[i] && !c1Hits.has(i));
      if (!t2IdxList.length && oppTags[1]) t2IdxList.push(1);
      if (oppTags[2] && !t2IdxList.includes(2)) t2IdxList.push(2);
      if (oppTags[3] && !t2IdxList.includes(3)) t2IdxList.push(3);
      const w2Targets = t2IdxList.map(i => ({ idx: i, op: oppTags[i] }));
      const uncoveredForT2 = new Set([0, 1, 2, 3].filter(i => oppTags[i] && !c1Hits.has(i) && !finCovered.has(i)));

      let candsT2 = pool
        .filter(c => c.code !== c1.code && c.name !== c1.name && !usedCodes.has(c.code) && !usedNames.has(c.name))
        .map(c => ({ c, v: scoreCandidateForAoEWave(c, w2Targets, oppTags[1] || w2Targets[0]?.op, uncoveredForT2, oppTags, preferLowPe, qAfter1, false) }))
        .filter(x => x.v > -1e8)
        .sort((a, b) => b.v - a.v)
        .slice(0, 12);
      if (!candsT2.length) {
        candsT2 = pool
          .filter(c => c.code !== c1.code && !usedCodes.has(c.code))
          .map(c => ({ c, v: scoreCandidateForAoEWave(c, w2Targets, oppTags[1] || w2Targets[0]?.op, uncoveredForT2, oppTags, false, qAfter1, false) }))
          .filter(x => x.v > -1e8)
          .sort((a, b) => b.v - a.v)
          .slice(0, 8);
      }

      for (const item2 of candsT2) {
        const c2 = item2.c;
        const c2Hits = new Set(evalAoEOnTargets(c2, w2Targets).seHits.map(h => h.idx));
        const totalCovered = new Set([...c1Hits, ...c2Hits, ...finCovered]);
        const coverBonus = totalCovered.size * 420;
        const pairScore = coverBonus + item1.v + item2.v;
        if (pairScore > bestPairScore) {
          bestPairScore = pairScore;
          bestPair = [c1, c2];
        }
      }
    }

    if (bestPair) {
      resCodes[0] = bestPair[0].code;
      resCodes[1] = bestPair[1].code;
      usedCodes.add(bestPair[0].code);
      usedCodes.add(bestPair[1].code);
      usedNames.add(bestPair[0].name);
      usedNames.add(bestPair[1].name);
      const m1 = parseSpecialMechanic(bestPair[0]);
      const m2 = parseSpecialMechanic(bestPair[1]);
      if (m1.quotaGroup) quotaM1.add(m1.quotaGroup);
      if (m2.quotaGroup) quotaM1.add(m2.quotaGroup);
    } else if (candsT1[0]) {
      resCodes[0] = candsT1[0].c.code;
      usedCodes.add(candsT1[0].c.code);
      usedNames.add(candsT1[0].c.name);
    }

    if (preferLowPe) {
      resCodes[3] = null; // Leave 4th reserve slot intentionally empty for maximum Low-PE Handicap!
    } else {
      // Fill Slot 3 (Ô #4 Dự Bị Thay Thế) with a strong High-SPD Reserve Insurance Pokémon!
      const backupTargets = [1, 2, 3].filter(i => oppTags[i]).map(i => ({ idx: i, op: oppTags[i] }));
      let bestBackup = null;
      let bestBackupScore = -1e9;
      for (const cand of pool) {
        if (usedCodes.has(cand.code) || usedNames.has(cand.name)) continue;
        const v = scoreCandidateForAoEWave(cand, backupTargets, aceOp, null, oppTags, false, quotaM1, false);
        if (v > bestBackupScore) { bestBackupScore = v; bestBackup = cand; }
      }
      resCodes[3] = bestBackup ? bestBackup.code : null;
    }

    cbMyCodes = resCodes;
    resetDefaultRoles4v4(false, true);
    cbConfirmed = true;
    renderCustomBuilderAll();
    return;
  }

  // 6-SLOT (6v6 2-Machine) BUILDER
  const targetSlots = is6v6 ? 6 : 4;
  const resCodes = new Array(targetSlots).fill(null);
  const usedCodes = new Set();
  const usedNames = new Set();
  const quotaM1 = new Set();
  const quotaM2 = new Set();
  const coveredOpps = new Set();

  const slotOrder = is6v6 ? [2, 5, 0, 3, 1, 4] : [2, 0, 1, 3];

  for (const myIdx of slotOrder) {
    const wDef = getWaveDefForMySlot(myIdx, is6v6, targetSlots);
    const waveTargets = wDef.oppIndices.filter(oi => oppTags[oi]).map(oi => ({ idx: oi, op: oppTags[oi] }));
    if (!waveTargets.length) continue;
    const primaryOp = oppTags[wDef.primaryIdx] || waveTargets[0].op;
    const qSet = wDef.machineNum === 2 ? quotaM2 : quotaM1;
    const uncov = new Set(waveTargets.map(x => x.idx).filter(oi => !coveredOpps.has(oi)));

    let best = null;
    let bestVal = -1e9;
    for (const cand of pool) {
      if (usedCodes.has(cand.code) || usedNames.has(cand.name)) continue;
      const v = scoreCandidateForAoEWave(cand, waveTargets, primaryOp, uncov, oppTags, preferLowPe, qSet, wDef.isFinal);
      if (v > bestVal) { bestVal = v; best = cand; }
    }
    if (!best) {
      for (const cand of pool) {
        if (usedCodes.has(cand.code)) continue;
        const v = scoreCandidateForAoEWave(cand, waveTargets, primaryOp, uncov, oppTags, false, qSet, wDef.isFinal);
        if (v > bestVal) { bestVal = v; best = cand; }
      }
    }
    if (best) {
      resCodes[myIdx] = best.code;
      usedCodes.add(best.code);
      usedNames.add(best.name);
      const m = parseSpecialMechanic(best);
      if (m.quotaGroup) qSet.add(m.quotaGroup);
      evalAoEOnTargets(best, waveTargets).seHits.forEach(h => coveredOpps.add(h.idx));
    }
  }

  cbMyCodes = resCodes;
  cbConfirmed = true;
  renderCustomBuilderAll();
}

function renderLivePeBars() {
  const oppBar = document.getElementById("cbOppPeSummaryBar");
  const myBar = document.getElementById("cbMyPeSummaryBar");

  const oppPicked = cbOppCodes.slice(0, cbOppCount).map((c, idx) => c && TAG_BY_CODE[c] ? { idx, t: TAG_BY_CODE[c] } : null).filter(Boolean);
  const oppTotalPE = oppPicked.reduce((s, x) => s + (x.t.stats.poke_energy || 0), 0);
  const oppAvgPE = oppPicked.length ? Math.round(oppTotalPE / oppPicked.length) : 0;

  if (oppBar) {
    oppBar.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; padding:9px 13px; border-radius:11px; background:var(--bg-sub); border:1px solid var(--border); font-size:0.82rem;">
        <div>
          <strong style="color:var(--gold);">⚖️ Tổng PE Đội Đối Thủ: ${oppTotalPE} PE</strong>
          <span style="color:var(--muted); margin-left:6px;">(Đã chọn ${oppPicked.length}/${cbOppCount} Pokémon${oppPicked.length ? ` • TB ${oppAvgPE} PE/thẻ` : ""})</span>
        </div>
        <div style="color:var(--muted); font-size:0.77rem;">
          ${oppPicked.length ? oppPicked.map(x => `${x.idx === 3 && cbMode === "4v4" ? "🔄Dự bị " : "🏟️"}#${x.idx + 1} ${x.t.name} (${x.t.stats.poke_energy ?? "?"})`).join(" + ") : "Chưa chọn đối thủ"}
        </div>
      </div>
    `;
  }

  const mySlots = cbMyCodes.slice(0, cbMyCount).map((c, idx) => c && TAG_BY_CODE[c] ? { idx, t: TAG_BY_CODE[c] } : null);
  const myPicked = mySlots.filter(Boolean);
  const myTotalPE = myPicked.reduce((s, x) => s + (x.t.stats.poke_energy || 0), 0);
  const myAvgPE = myPicked.length ? Math.round(myTotalPE / myPicked.length) : 0;
  const missingPeCards = myPicked.filter(x => x.t.stats.poke_energy === null);

  let machineBreakdownHtml = "";
  let refMachinePE = myTotalPE;
  if (cbMode === "6v6") {
    const m1List = [mySlots[0], mySlots[1], mySlots[2]].filter(Boolean);
    const m2List = [mySlots[3], mySlots[4], mySlots[5]].filter(Boolean);
    const m1PE = m1List.reduce((s, x) => s + (x.t.stats.poke_energy || 0), 0);
    const m2PE = m2List.reduce((s, x) => s + (x.t.stats.poke_energy || 0), 0);
    refMachinePE = Math.round((m1PE + m2PE) / 2);
    machineBreakdownHtml = `
      <span class="comp-pill" style="color:var(--accent);">🎮 Máy 1 (${m1List.length}/3 thẻ): <strong>${m1PE} PE</strong></span>
      <span class="comp-pill" style="color:var(--accent);">🎮 Máy 2 (${m2List.length}/3 thẻ): <strong>${m2PE} PE</strong></span>
    `;
  } else if (myPicked.length === 3) {
    machineBreakdownHtml = `<span class="comp-pill" style="color:var(--green);">⭐ 3 thẻ trên sân • Để trống Ô Dự Bị #4 (Tối ưu PE!)</span>`;
  } else if (myPicked.length === 4) {
    const first3PE = myPicked.slice(0, 3).reduce((s, x) => s + (x.t.stats.poke_energy || 0), 0);
    const res4PE = myPicked[3].t.stats.poke_energy || 0;
    const reserveUsed = currentLiveSim?.reserveMyState?.enteredBattle;
    machineBreakdownHtml = `<span class="comp-pill">🏟️ 3 thẻ trên sân: <strong>${first3PE} PE</strong> • 🔄 Dự bị #4: <strong>+${res4PE} PE</strong> (${reserveUsed ? "Đã thả vào sân!" : "Chưa cần thả vào sân"})</span>`;
  }

  let handicapBadge = "";
  if (myPicked.length >= 3) {
    if (refMachinePE <= 335) {
      handicapBadge = `<span class="eff-good" style="font-size:0.78rem;">🟢 Vùng Vàng Đua Điểm Low-PE (≤ 335 PE — Hệ số nhân điểm cao nhất!)</span>`;
    } else if (refMachinePE <= 430) {
      handicapBadge = `<span class="eff-neutral" style="font-size:0.78rem;">🟡 Vùng Cân Bằng Sức Mạnh & Điểm Số (${refMachinePE} PE)</span>`;
    } else {
      handicapBadge = `<span class="eff-warn" style="font-size:0.78rem;">🔵 Cấu Hình Sức Mạnh Cao (${refMachinePE} PE — Thắng chắc, thưởng Handicap thấp hơn)</span>`;
    }
  } else {
    handicapBadge = `<span style="font-size:0.78rem; color:var(--muted);">Hãy chọn tối thiểu 3 Pokémon để tính ngưỡng thưởng Handicap điểm số</span>`;
  }

  const diffVsOpp = oppPicked.length ? (myTotalPE - oppTotalPE) : null;
  const diffTxt = diffVsOpp !== null
    ? `<span class="comp-pill" style="color:${diffVsOpp <= 0 ? 'var(--green)' : 'var(--muted)'};">So với đối thủ: ${diffVsOpp <= 0 ? `${diffVsOpp} PE (Thấp hơn địch ${-diffVsOpp} PE!)` : `+${diffVsOpp} PE`}</span>`
    : "";

  const formulaStr = myPicked.length
    ? myPicked.map((x, pIdx) => `${cbMode === "4v4" && pIdx === 3 ? "🔄Dự bị " : "🏟️"}Ô #${x.idx + 1} ${x.t.name} (<strong>${x.t.stats.poke_energy ?? "?"}</strong>)`).join(" + ") + ` = <strong style="color:var(--gold);">${myTotalPE} PE</strong>`
    : "Chưa có Pokémon nào được chọn trong đội hình của bạn.";

  if (myBar) {
    myBar.innerHTML = `
      <div style="padding:12px 15px; border-radius:13px; background:var(--bg-sub); border:1.5px solid rgba(245, 158, 11, 0.55); display:grid; gap:8px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span class="pe-badge" style="font-size:0.98rem; padding:5px 12px;">⚡ TỔNG PE ĐỘI BẠN CHỌN: ${myTotalPE} PE</span>
            <span style="font-size:0.82rem; color:var(--muted);">
              (Đã chọn <strong>${myPicked.length}/${cbMyCount}</strong> ô${myPicked.length ? ` • Trung bình <strong>${myAvgPE} PE/thẻ</strong>` : ""})
            </span>
            ${machineBreakdownHtml}
            ${diffTxt}
          </div>
          <div>${handicapBadge}</div>
        </div>
        <div style="font-size:0.8rem; color:var(--muted);">
          🧮 <strong>Cộng chi tiết từng vị trí:</strong> ${formulaStr}
          ${missingPeCards.length ? ` <span style="color:#f59e0b;">(Lưu ý: ${missingPeCards.map(x => x.t.code).join(", ")} là thẻ Promo không công bố chỉ số PE)</span>` : ""}
        </div>
      </div>
    `;
  }

  const confirmBtn = document.getElementById("cbConfirmBtn");
  if (confirmBtn) {
    confirmBtn.textContent = `✅ XÁC NHẬN ĐỘI HÌNH (${myPicked.length} POKÉMON • TỔNG ${myTotalPE} PE) & PHÂN TÍCH ĐIỂM 12 QUY TẮC`;
  }
}

function renderCbAdvisor() {
  const oppTags = cbOppCodes.slice(0, cbOppCount).map(c => c ? TAG_BY_CODE[c] : null);
  const validOpps = oppTags.filter(Boolean);
  if (!validOpps.length) {
    cbAdvisorArea.innerHTML = "";
    return;
  }

  const is6v6 = cbMode === "6v6";
  const myFilledCount = cbMyCodes.slice(0, cbMyCount).filter(c => c && TAG_BY_CODE[c]).length;
  const effAdvCount = (!is6v6 && myFilledCount === 3) ? 3 : cbMyCount;

  const typeRanks = [];
  for (const atkT of TYPES) {
    const mults = validOpps.map(op => calcMult(atkT, op.types));
    const seCnt = mults.filter(m => m >= 2).length;
    const x4Cnt = mults.filter(m => m >= 4).length;
    const blkCnt = mults.filter(m => m < 1).length;
    if (seCnt > 0) {
      const hitList = oppTags
        .map((op, i) => op && calcMult(atkT, op.types) >= 2 ? `#${i + 1} ${op.name} (x${calcMult(atkT, op.types)})` : null)
        .filter(Boolean);
      typeRanks.push({ atkT, seCnt, x4Cnt, blkCnt, hitList });
    }
  }
  typeRanks.sort((a, b) => b.seCnt - a.seCnt || b.x4Cnt - a.x4Cnt || a.blkCnt - b.blkCnt);

  const oppMechs = oppTags
    .map((op, i) => op ? { idx: i + 1, op, m: parseSpecialMechanic(op) } : null)
    .filter(x => x && x.m.hasAny);

  const allowed = getAllowedSeasonsForCap(cbSeasonCapSel.value);
  const pool = TAGS.filter(t => t.stats.hp !== null && (!allowed || allowed.has(t.season)));

  const recSlotsCount = is6v6 ? 6 : 4;
  const slotRecHtml = Array.from({ length: recSlotsCount }, (_, uiIdx) => {
    if (!is6v6 && uiIdx === 3) {
      const op4 = oppTags[3] || oppTags[2];
      const backupWave = [1, 2, 3].filter(i => oppTags[i]).map(i => ({ idx: i, op: oppTags[i] }));
      const scored4 = backupWave.length ? pool
        .map(c => ({ c, v: scoreCandidateForAoEWave(c, backupWave, op4, new Set([3]), validOpps, false, new Set(), false) }))
        .filter(x => x.v > -1e8)
        .sort((a, b) => b.v - a.v)
        .slice(0, 3) : [];
      return `
        <div class="opp-card" style="border-style:dashed;">
          <div style="font-size:0.78rem; font-weight:800; color:var(--green);">
            🔄 Ô Dự Bị #4: Khuyên Để Trống (Tối ưu 3 Thẻ) — Hoặc chọn bảo hiểm khi có thẻ gục:
          </div>
          ${scored4.map(({ c }) => `
            <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; padding:5px 7px; border-radius:8px; background:var(--bg-panel); border:1px solid var(--border); font-size:0.74rem;">
              <div style="min-width:0;">
                <span class="code-chip">${c.code}</span> <strong>${c.name}</strong>
                <div style="color:var(--muted);">SPD ${c.stats.speed} • PE ${c.stats.poke_energy}</div>
              </div>
              <button type="button" class="mini-btn cb-quick-pick" data-slot="3" data-code="${c.code}">➕ Chọn</button>
            </div>
          `).join("")}
        </div>
      `;
    }

    const wDef = is6v6
      ? getWaveDefForMySlot(uiIdx, true, 6)
      : getWaveDefForMySlot(uiIdx, false, 3);
    const waveTargets = wDef.oppIndices.filter(oi => oppTags[oi]).map(oi => ({ idx: oi, op: oppTags[oi] }));
    if (!waveTargets.length) return "";
    const primaryOp = oppTags[wDef.primaryIdx] || waveTargets[0].op;
    const uncov = new Set(waveTargets.map(x => x.idx));

    const scored = pool
      .map(c => ({ c, v: scoreCandidateForAoEWave(c, waveTargets, primaryOp, uncov, validOpps, effAdvCount === 3, new Set(), wDef.isFinal) }))
      .filter(x => x.v > -1e8)
      .sort((a, b) => b.v - a.v)
      .slice(0, 3);

    const headerTitle = is6v6
      ? `Máy ${uiIdx < 3 ? 1 : 2} • Hiệp ${(uiIdx % 3) + 1} (Đánh #${wDef.oppIndices[0] + 1}–#${wDef.oppIndices[1] + 1})`
      : `🏟️ Ô #${uiIdx + 1}: ${wDef.shortWaveLabel}`;

    return `
      <div class="opp-card">
        <div style="font-size:0.78rem; font-weight:800; color:var(--accent);">${headerTitle}</div>
        ${scored.map(({ c }) => {
          const aoe = evalAoEOnTargets(c, waveTargets);
          const diff = (c.stats.speed || 0) - aoe.maxOpSpd;
          const seNames = aoe.seHits.map(h => `#${h.idx + 1} x${h.bestMult}`).join(", ");
          return `
            <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; padding:5px 7px; border-radius:8px; background:var(--bg-panel); border:1px solid var(--border); font-size:0.74rem;">
              <div style="min-width:0;">
                <span class="code-chip">${c.code}</span> <strong>${c.name}</strong>
                <div style="color:var(--muted); margin-top:2px;">
                  SPD ${c.stats.speed} (${diff >= 0 ? `🟦+${diff}` : `🟥${diff}`}) • PE ${c.stats.poke_energy} • 💥${seNames}
                  ${aoe.mech.hasAny ? ` • ✨${aoe.mech.cleanLabel}` : ""}
                </div>
              </div>
              <button type="button" class="mini-btn primary cb-quick-pick" data-slot="${uiIdx}" data-code="${c.code}">➕</button>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }).join("");

  const turnPlans = [];
  if (!is6v6) {
    const w1MaxSpd = Math.max(...[0, 1, 2].map(i => oppTags[i]?.stats.speed || 0));
    const ace = oppTags[3];
    turnPlans.push(`• 🏟️ Quy tắc sân đấu 4vs4 (3 Hiệp • 3 Trên Sân + 1 Dự Bị): Đầu trận mỗi bên chỉ có 3 Pokémon xuất hiện trên sân (#1, #2, #3). Chỉ khi 1 Pokémon hết HP (0 HP, bị thu hồi) thì Pokémon thứ 4 mới xuất hiện thế vào đúng làn đó!`);
    turnPlans.push(`• Hiệp 1 (Bắt buộc mở khóa #4 — max SPD sân đầu ${w1MaxSpd}): Cần hạ gục ít nhất 1 trong 3 đối thủ đầu sân để ép #4 ${ace ? ace.name : ""} phải xuất hiện ngay đầu Hiệp 2!`);
    turnPlans.push(`• Hiệp 2 (Đánh lan cấu máu #4 + dọn sân): Khi #4 vừa nhảy vào thế chỗ, đòn đánh ở Hiệp 2 sẽ cấu máu lan lên #4; nếu đã có ≥2 địch gục, số mục tiêu trên sân thu hẹp còn 2 hoặc 1.`);
    turnPlans.push(`• Hiệp 3 (Lượt cuối — Gimmick Overkill #4 ${ace ? `SPD ${ace.stats.speed}` : ""}): Tung Z-Move / G-Max / Dynamax / Mega dứt điểm trực diện #4 và nổ lan quét nốt mục tiêu còn sót!`);
  } else {
    for (let w = 0; w < 3; w++) {
      const oL = oppTags[w * 2], oR = oppTags[w * 2 + 1];
      if (!oL && !oR) continue;
      const maxSpd = Math.max(oL?.stats.speed || 0, oR?.stats.speed || 0);
      turnPlans.push(`• Hiệp ${w + 1} (Máy 1 Hiệp ${w + 1} + Máy 2 Hiệp ${w + 1} cùng đánh lan cặp #${w*2+1} ${oL?.name || ""} & #${w*2+2} ${oR?.name || ""}, max SPD ${maxSpd}): Đẩy cặp thẻ SPD > ${maxSpd} khắc hệ chéo${w === 2 ? " + bật Gimmick dồn Overkill & Everyone Attack!" : "."}`);
    }
  }

  cbAdvisorArea.innerHTML = `
    <div class="panel">
      <div style="margin-bottom:10px;">
        <span class="step-badge">BƯỚC 2</span>
        <strong style="font-size:1.06rem; margin-left:8px;">Phân Tích Hệ Đánh Lan Toàn Sân (AoE), Cơ Chế Địch & Gợi Ý Từng Ô</strong>
      </div>

      <div class="analysis-grid" style="margin-bottom:12px;">
        <div style="background:var(--bg-sub); border:1px solid var(--border); border-radius:12px; padding:13px;">
          <h4 style="font-size:0.9rem; margin-bottom:8px;">💥 Top Hệ Chiêu Đánh Lan Trúng Nhiều Đối Thủ Nhất</h4>
          <div style="display:grid; gap:6px; font-size:0.81rem;">
            ${typeRanks.slice(0, 5).map(r => `
              <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;">
                ${typeBadge(r.atkT)}
                <strong>Đánh lan khắc ${r.seCnt}/${validOpps.length} đối thủ${r.x4Cnt ? ` (${r.x4Cnt} kèo x4!)` : ""}:</strong>
                <span style="color:var(--muted);">${r.hitList.join(", ")}</span>
              </div>
            `).join("")}
          </div>
          ${oppMechs.length ? `
            <div style="margin-top:10px; padding-top:9px; border-top:1px solid var(--border); font-size:0.8rem;">
              <strong style="color:#f59e0b;">⚠️ Cảnh báo Pokémon đối thủ có Cơ chế đặc biệt:</strong>
              <div style="margin-top:4px; display:grid; gap:3px;">
                ${oppMechs.map(x => `<div>• Vị trí #${x.idx} <strong>${x.op.name}</strong>: <span style="color:var(--purple-txt); font-weight:700;">${x.m.cleanLabel}</span> — cần vượt SPD (${x.op.stats.speed}) hạ trước khi địch kịp bật!</div>`).join("")}
              </div>
            </div>
          ` : ""}
        </div>

        <div style="background:var(--bg-sub); border:1px solid var(--border); border-radius:12px; padding:13px;">
          <h4 style="font-size:0.9rem; margin-bottom:8px;">🧠 Chiến Thuật Tối Ưu Điểm (${is6v6 ? "6vs6 • 2 Máy" : "4vs4 • 3 Trên Sân + 1 Dự Bị"})</h4>
          <div style="font-size:0.81rem; line-height:1.58; white-space:pre-line;">${turnPlans.join("\n")}</div>
        </div>
      </div>

      <h4 style="font-size:0.9rem; margin-bottom:8px;">🎯 Top Gợi Ý Pokémon Cho Từng Ô (Nhấn ➕ để đưa ngay vào Đội Của Bạn)</h4>
      <div class="${is6v6 ? 'grid-row-3' : 'grid-row-4'}">${slotRecHtml}</div>
    </div>
  `;

  cbAdvisorArea.querySelectorAll(".cb-quick-pick").forEach(btn => {
    btn.onclick = () => {
      const sl = parseInt(btn.dataset.slot, 10);
      cbMyCodes[sl] = btn.dataset.code;
      renderCustomBuilderAll();
    };
  });
}

function renderLive4v4ArenaTimeline(sim) {
  if (!sim || !sim.turnLogs.length) return "";

  const hasAnyManualOverride = cbTurnOverrides4v4.some(o => o.myUiIdx !== "auto" || o.oppIdx !== "auto" || (o.firstStrike && o.firstStrike !== "auto"));

  const renderSnapMini = (snap, title, turnLog, turnIdx = null) => {
    if (!snap) return "";
    const ovr = turnIdx !== null ? (cbTurnOverrides4v4[turnIdx] || { myUiIdx: "auto", oppIdx: "auto", firstStrike: "auto" }) : null;

    // Flexible per-turn override dropdowns right inside each Turn Stage!
    let turnOverrideBoxHtml = "";
    let turnCombatOutcomeHtml = "";
    if (turnIdx !== null && turnLog) {
      const aliveMyLanes = snap.myLanes.filter(l => !l.empty && l.curHp > 0);
      const aliveOppLanes = snap.oppLanes.filter(l => !l.empty && l.curHp > 0);
      const prevActedCode = turnIdx > 0 ? sim.turnLogs[turnIdx - 1]?.myTag?.code : null;
      const curFs = ovr.firstStrike || "auto";

      turnOverrideBoxHtml = `
        <div style="padding:6px; border-radius:8px; background:var(--bg-panel); border:1px solid var(--border-strong); display:grid; gap:4px; margin-bottom:2px;">
          <div style="font-size:0.68rem; font-weight:800; color:var(--muted);">🎛️ Chọn linh hoạt cặp ra đòn & lượt tấn công Hiệp ${turnIdx + 1}:</div>
          <label style="display:grid; gap:2px; font-size:0.67rem; color:var(--green); font-weight:700;">
            <span>🎮 Phe Bạn đẩy lên:</span>
            <select class="turn-ovr-sel turn-ovr-my" data-turn-idx="${turnIdx}">
              <option value="auto" ${ovr.myUiIdx === "auto" ? "selected" : ""}>🤖 Tự động theo vai trò ô (${turnLog.myTag.name})</option>
              ${aliveMyLanes.map(l => {
                const tiredWarn = prevActedCode && l.code === prevActedCode ? " [Đánh lại → Tired!]" : "";
                const resNote = l.isReserve ? " [Dự bị mới vào]" : ` [Ô #${l.uiIdx + 1}]`;
                return `<option value="${l.uiIdx}" ${String(ovr.myUiIdx) === String(l.uiIdx) ? "selected" : ""}>⚔️ Làn ${l.lane + 1}: ${l.name}${resNote}${tiredWarn}</option>`;
              }).join("")}
            </select>
          </label>
          <label style="display:grid; gap:2px; font-size:0.67rem; color:#f59e0b; font-weight:700;">
            <span>👾 Phe Địch xuất chiến:</span>
            <select class="turn-ovr-sel turn-ovr-opp" data-turn-idx="${turnIdx}">
              <option value="auto" ${ovr.oppIdx === "auto" ? "selected" : ""}>🤖 AI / Theo vai trò (#${(turnLog.pairedOppIdx ?? 0) + 1} ${turnLog.pairedOppName})</option>
              ${aliveOppLanes.map(l => {
                const resNote = l.isReserve ? " [Dự bị mới vào]" : "";
                return `<option value="${l.idx}" ${String(ovr.oppIdx) === String(l.idx) ? "selected" : ""}>🎯 Làn ${l.lane + 1}: #${l.idx + 1} ${l.name}${resNote}</option>`;
              }).join("")}
            </select>
          </label>
          <label style="display:grid; gap:2px; font-size:0.67rem; color:var(--accent); font-weight:700;">
            <span>⚡ Ai tấn công trước ở hiệp này:</span>
            <select class="turn-ovr-sel turn-ovr-fs" data-turn-idx="${turnIdx}">
              <option value="auto" ${curFs === "auto" ? "selected" : ""}>🤖 Theo tốc độ SPD (${turnLog.outspeedsAll ? "🟦 Bạn đánh trước" : "🟥 Địch đánh trước"})</option>
              <option value="my" ${curFs === "my" ? "selected" : ""}>🟦 Bạn cướp lượt đánh trước (First Attack!)</option>
              <option value="opp" ${curFs === "opp" ? "selected" : ""}>🟥 Để Địch tấn công trước</option>
            </select>
          </label>
        </div>
      `;

      const oppAtkLine = turnLog.incomingEvents.length
        ? turnLog.incomingEvents.map(ie => {
            const spl = ie.splashHits && ie.splashHits.length
              ? ` + lan (${ie.splashHits.map(sh => `${sh.name} -${sh.dmg}${sh.causedFaint ? "💀" : ""}`).join(", ")})`
              : "";
            return `💥 <strong>Địch đánh:</strong> #${ie.oppIdx + 1} ${ie.oppName} → <strong style="color:#f87171;">-${ie.dmg} HP</strong> lên ${turnLog.myTag.name}${ie.causedFaint ? "💀" : ""}${spl}`;
          }).join("<br>")
        : `🚫 <strong>Địch đánh:</strong> <span style="color:var(--green);">0 HP (${turnLog.oppAttackCancelledReason || "Bị hạ trước khi ra chiêu"})</span>`;

      turnCombatOutcomeHtml = `
        <div style="margin-top:3px; padding:5px 6px; border-radius:7px; background:var(--bg-panel); border:1px solid var(--border); font-size:0.67rem; line-height:1.38; display:grid; gap:2px;">
          <div>⚔️ <strong>Bạn đánh:</strong> ${turnLog.myTag.name} gây <strong style="color:var(--green);">-${turnLog.turnDmgDealt} HP</strong></div>
          <div>${oppAtkLine}</div>
        </div>
      `;
    }

    const oppLanesHtml = snap.oppLanes.map(l => {
      if (l.empty) {
        return `<div style="padding:4px 6px; border-radius:6px; background:var(--bg-panel); border:1px dashed var(--border); color:var(--muted); font-size:0.69rem;">Làn ${l.lane + 1}: <em>(Trống — Đã thu hồi)</em></div>`;
      }
      const isDirect = turnLog && turnLog.pairedOppIdx === l.idx;
      const badge = l.isReserve ? `🔄#${l.idx + 1} ` : `#${l.idx + 1} `;
      return `
        <div style="padding:4px 6px; border-radius:6px; background:var(--bg-panel); border:1px solid ${l.isReserve ? 'rgba(59,130,246,0.6)' : (isDirect ? 'rgba(245,158,11,0.6)' : 'var(--border)')}; font-size:0.7rem; display:flex; justify-content:space-between; gap:4px;">
          <span>${isDirect ? "🎯" : "🏟️"}L${l.lane + 1}: <strong>${badge}${l.name}</strong></span>
          <span style="color:${l.curHp === 0 ? '#ef4444' : 'var(--green)'}; font-weight:700;">${l.curHp}/${l.maxHp}</span>
        </div>
      `;
    }).join("");

    const oppResHtml = snap.oppReserve
      ? `<div style="padding:4px 6px; border-radius:6px; background:var(--bg-sub); border:1px dashed #f59e0b; color:#f59e0b; font-size:0.69rem;">🔒 Dự bị #${snap.oppReserve.idx + 1}: <strong>${snap.oppReserve.name}</strong> (Chờ 1 địch 0 HP)</div>`
      : `<div style="padding:4px 6px; border-radius:6px; background:var(--bg-sub); border:1px dashed var(--border); color:var(--muted); font-size:0.68rem;">🔄 Dự bị địch: <em>Đã tung vào sân</em></div>`;

    const myLanesHtml = snap.myLanes.map(l => {
      if (l.empty) {
        return `<div style="padding:4px 6px; border-radius:6px; background:var(--bg-panel); border:1px dashed var(--border); color:var(--muted); font-size:0.69rem;">Làn ${l.lane + 1}: <em>(Chưa chọn / Đã thu hồi)</em></div>`;
      }
      const isActing = turnLog && turnLog.myState.uiIdx === l.uiIdx;
      const badge = l.isReserve ? "🔄Dự bị " : `Ô#${l.uiIdx + 1} `;
      return `
        <div style="padding:4px 6px; border-radius:6px; background:var(--bg-panel); border:1px solid ${isActing ? 'var(--green)' : (l.isReserve ? 'rgba(59,130,246,0.6)' : 'var(--border)')}; font-size:0.7rem; display:flex; justify-content:space-between; gap:4px;">
          <span>${isActing ? "⚔️" : "🏟️"}L${l.lane + 1}: <strong>${badge}${l.name}</strong></span>
          <span style="color:${l.curHp === 0 ? '#ef4444' : 'var(--green)'}; font-weight:700;">${l.curHp}/${l.maxHp}</span>
        </div>
      `;
    }).join("");

    const myResHtml = snap.myReserve
      ? `<div style="padding:4px 6px; border-radius:6px; background:var(--bg-sub); border:1px dashed var(--border-strong); color:var(--muted); font-size:0.69rem;">🪑 Dự bị (Ô#${snap.myReserve.uiIdx + 1}): <strong>${snap.myReserve.name}</strong> (Chờ khi có thẻ 0 HP)</div>`
      : (sim.reserveMyState
          ? `<div style="padding:4px 6px; border-radius:6px; background:rgba(16,185,129,0.12); border:1px dashed rgba(16,185,129,0.5); color:var(--green); font-size:0.68rem;">🔄 Dự bị bạn: <em>Đã nhảy vào sân!</em></div>`
          : `<div style="padding:4px 6px; border-radius:6px; background:var(--bg-sub); border:1px dashed rgba(16,185,129,0.45); color:var(--green); font-size:0.68rem;">✨ Không mang Dự bị (Tối ưu Low-PE)</div>`);

    const repNotes = turnLog && turnLog.replacementEvents.length
      ? `<div style="margin-top:5px; padding:4px 6px; border-radius:6px; background:rgba(245,158,11,0.12); border:1px solid rgba(245,158,11,0.4); font-size:0.68rem; line-height:1.38;">
          ${turnLog.replacementEvents.map(ev => {
            if (ev.type === "opp_replace") return `🔄 Cuối Hiệp ${ev.turnNum}: Địch <strong>#${ev.recalledIdx + 1} ${ev.recalledName}</strong> hết HP bị thu hồi → <strong>#${ev.enteredIdx + 1} ${ev.enteredName}</strong> xuất hiện ở Làn ${ev.lane + 1}!`;
            if (ev.type === "opp_replace_too_late") return `⚠️ Cuối Hiệp ${ev.turnNum}: <strong>#${ev.recalledIdx + 1} ${ev.recalledName}</strong> mới gục → <strong>#${ev.enteredIdx + 1} ${ev.enteredName}</strong> vừa ra sân thì hết 3 hiệp!`;
            if (ev.type === "opp_recall_empty") return `💀 Cuối Hiệp ${ev.turnNum}: Địch <strong>#${ev.recalledIdx + 1} ${ev.recalledName}</strong> bị thu hồi → Sân địch còn ${ev.remainingOnField} mục tiêu.`;
            if (ev.type === "my_replace") return `🚨 Cuối Hiệp ${ev.turnNum}: <strong>${ev.recalledName}</strong> hết HP → Dự bị <strong>${ev.enteredName}</strong> nhảy vào Làn ${ev.lane + 1}!`;
            return `💀 Cuối Hiệp ${ev.turnNum}: <strong>${ev.recalledName}</strong> hết HP bị thu hồi (không có thẻ dự bị thay thế)!`;
          }).join("<br>")}
        </div>`
      : "";

    return `
      <div style="background:var(--bg-sub); border:1px solid var(--border); border-radius:11px; padding:9px; display:flex; flex-direction:column; gap:5px;">
        <div style="font-size:0.76rem; font-weight:800; color:var(--accent);">${title}</div>
        ${turnOverrideBoxHtml}
        <div style="font-size:0.68rem; font-weight:700; color:#f59e0b;">👾 Sân Đối Thủ (Tối đa 3 trên sân):</div>
        ${oppLanesHtml}
        ${oppResHtml}
        <div style="font-size:0.68rem; font-weight:700; color:var(--green); margin-top:3px;">🎮 Sân Của Bạn (Tối đa 3 trên sân):</div>
        ${myLanesHtml}
        ${myResHtml}
        ${turnCombatOutcomeHtml}
        ${repNotes}
      </div>
    `;
  };

  const stagesHtml = [
    ...sim.turnLogs.map((tl, idx) => renderSnapMini(tl.fieldSnapshotStart, `🏟️ Hiệp ${idx + 1}/3 • Trước Khi Giao Đấu`, tl, idx)),
    renderSnapMini(sim.finalFieldSnapshot, sim.earlyVictoryTurn ? `🏆 Thắng Sớm Sau Hiệp ${sim.earlyVictoryTurn}` : `🏁 Kết Thúc 3 Hiệp Đấu`, null, null)
  ].join("");

  return `
    <div style="margin-top:12px; padding:12px; border-radius:13px; background:var(--bg-panel); border:1.5px solid var(--border-strong);">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:9px;">
        <div>
          <strong style="font-size:0.88rem;">🏟️ Tái Hiện & Điều Phối Lượt Xuất Chiến Linh Hoạt 4vs4 (3 Trên Sân + 1 Dự Bị)</strong>
          <div style="font-size:0.73rem; color:var(--muted); margin-top:2px;">Bạn có thể đổi vai trò <em>Hiệp 1 / Hiệp 2 / Hiệp 3 / Dự bị</em> ngay trên từng thẻ ở trên, hoặc chỉ định trực tiếp cặp ra đòn ở từng hiệp bên dưới!</div>
        </div>
        <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
          ${hasAnyManualOverride ? `<button type="button" class="mini-btn" id="cbResetTurnOvrBtn" style="border-color:#f59e0b; color:#f59e0b;">🔄 Bỏ ép lượt thủ công</button>` : ""}
          <button type="button" class="mini-btn" id="cbResetRolesBtn" title="Đặt lại thứ tự mặc định Ô 1→2→3 ra sân, Ô 4 dự bị">↺ Đặt lại thứ tự mặc định</button>
        </div>
      </div>
      <div class="grid-row-4">${stagesHtml}</div>
    </div>
  `;
}

function renderCustomBuilderAll() {
  const is6v6 = cbMode === "6v6";
  while (cbOppCodes.length < cbOppCount) cbOppCodes.push(null);
  while (cbMyCodes.length < cbMyCount) cbMyCodes.push(null);
  currentLiveSim = buildLivePreviewSimulation();

  const spdBtn = document.getElementById("cbAutoFillSpdBtn");
  const scoreBtn = document.getElementById("cbAutoFillScoreBtn");
  if (spdBtn && scoreBtn) {
    if (is6v6) {
      spdBtn.textContent = "⚡ Tự điền Đủ 6 Pokémon 2 Máy (Vượt SPD)";
      scoreBtn.textContent = "🔥 Tự điền 6 Pokémon 2 Máy Low-PE";
    } else {
      spdBtn.textContent = "⚡ Tự điền 3 Chính + 1 Dự Bị #4 (An Toàn)";
      scoreBtn.textContent = "🔥 Tự điền 3 Pokémon Tối Ưu Điểm (Để trống Dự Bị #4)";
    }
  }

  const en = typeof isEn === "function" && isEn();
  document.getElementById("cbOppHeading").textContent = is6v6
    ? (en
        ? "Select 6 Opponent Pokémon in Appearance Order (3 per row: #1–#3 & #4–#6)"
        : "Chọn 6 Pokémon Đối Thủ Theo Thứ Tự Xuất Hiện (Mỗi dòng 3 Pokémon: #1–#3 & #4–#6)")
    : (en
        ? "Select 4 Opponent Pokémon (#1, #2, #3 Starters on Field • #4 Reserve Enters When 1 Foe Faints)"
        : "Chọn 4 Pokémon Đối Thủ (#1, #2, #3 Xuất Hiện Trên Sân Đầu • #4 Dự Bị Chỉ Ra Sân Khi 1 Địch Mất Khả Năng Chiến Đấu)");

  document.getElementById("cbMyHeading").textContent = is6v6
    ? (en
        ? "Select Your Team Across 2 Machines (3 Pokémon per Machine: Turn 1 → Turn 2 → Turn 3)"
        : "Chọn Đội Hình Của Bạn Trên 2 Máy (Mỗi Máy 1 Dòng 3 Pokémon: Hiệp 1 → Hiệp 2 → Hiệp 3)")
    : (en
        ? "Select Your Team (3 Starters for 3 Turns • Slot #4 Reserve Enters Only on 0 HP)"
        : "Chọn Đội Hình Của Bạn (3 Ô Đầu Xuất Hiện Trên Sân Đấu 3 Hiệp • Ô Thứ 4 Là Dự Bị Chỉ Ra Khi Có Thẻ 0 HP)");

  if (is6v6) {
    cbOppSlotsArea.innerHTML = `<div class="grid-row-3">${[0, 1, 2, 3, 4, 5].map(i => renderPickerSlotCard("opp", i, cbOppCodes[i], 6)).join("")}</div>`;

    const m1PE = [0, 1, 2].reduce((s, i) => s + ((cbMyCodes[i] && TAG_BY_CODE[cbMyCodes[i]]?.stats.poke_energy) || 0), 0);
    const m2PE = [3, 4, 5].reduce((s, i) => s + ((cbMyCodes[i] && TAG_BY_CODE[cbMyCodes[i]]?.stats.poke_energy) || 0), 0);

    cbMySlotsArea.innerHTML = `
      <div class="machine-box" style="margin-bottom:12px;">
        <div class="machine-header">
          <strong>🎮 MÁY 1 (NGƯỜI CHƠI 1 — 3 POKÉMON TRÊN 1 DÒNG: HIỆP 1 → HIỆP 2 → HIỆP 3)</strong>
          <span class="pe-badge">Tổng PE Máy 1: ${m1PE} PE</span>
        </div>
        <div class="grid-row-3">
          ${[0, 1, 2].map(i => renderPickerSlotCard("my", i, cbMyCodes[i], 6)).join("")}
        </div>
      </div>
      <div class="machine-box" style="margin-bottom:12px;">
        <div class="machine-header">
          <strong>🎮 MÁY 2 (NGƯỜI CHƠI 2 — 3 POKÉMON TRÊN 1 DÒNG: HIỆP 1 → HIỆP 2 → HIỆP 3)</strong>
          <span class="pe-badge">Tổng PE Máy 2: ${m2PE} PE</span>
        </div>
        <div class="grid-row-3">
          ${[3, 4, 5].map(i => renderPickerSlotCard("my", i, cbMyCodes[i], 6)).join("")}
        </div>
      </div>
    `;
  } else {
    // 4vs4: 3 on-field + 1 dashed reserve slot on 1 row, PLUS live 4-stage Arena Timeline!
    cbOppSlotsArea.innerHTML = `<div class="grid-row-4">${[0, 1, 2, 3].map(i => renderPickerSlotCard("opp", i, cbOppCodes[i], 4)).join("")}</div>`;
    cbMySlotsArea.innerHTML = `
      <div class="grid-row-4">${[0, 1, 2, 3].map(i => renderPickerSlotCard("my", i, cbMyCodes[i], 4)).join("")}</div>
      ${renderLive4v4ArenaTimeline(currentLiveSim)}
    `;
  }

  const optBtn = document.getElementById("cbOptimizeOrderBtn");
  if (optBtn) optBtn.style.display = is6v6 ? "none" : "";

  bindPickerEvents(cbOppSlotsArea);
  bindPickerEvents(cbMySlotsArea);

  if (!is6v6) {
    cbMySlotsArea.querySelectorAll(".turn-ovr-my").forEach(sel => {
      sel.addEventListener("change", () => {
        const ti = parseInt(sel.dataset.turnIdx, 10);
        if (cbTurnOverrides4v4[ti]) {
          cbTurnOverrides4v4[ti].myUiIdx = sel.value === "auto" ? "auto" : parseInt(sel.value, 10);
          for (let k = ti + 1; k < 3; k++) cbTurnOverrides4v4[k] = { myUiIdx: "auto", oppIdx: "auto", firstStrike: "auto" };
          renderCustomBuilderAll();
        }
      });
    });
    cbMySlotsArea.querySelectorAll(".turn-ovr-opp").forEach(sel => {
      sel.addEventListener("change", () => {
        const ti = parseInt(sel.dataset.turnIdx, 10);
        if (cbTurnOverrides4v4[ti]) {
          cbTurnOverrides4v4[ti].oppIdx = sel.value === "auto" ? "auto" : parseInt(sel.value, 10);
          for (let k = ti + 1; k < 3; k++) cbTurnOverrides4v4[k] = { myUiIdx: "auto", oppIdx: "auto", firstStrike: "auto" };
          renderCustomBuilderAll();
        }
      });
    });
    cbMySlotsArea.querySelectorAll(".turn-ovr-fs").forEach(sel => {
      sel.addEventListener("change", () => {
        const ti = parseInt(sel.dataset.turnIdx, 10);
        if (cbTurnOverrides4v4[ti]) {
          cbTurnOverrides4v4[ti].firstStrike = sel.value || "auto";
          for (let k = ti + 1; k < 3; k++) cbTurnOverrides4v4[k] = { myUiIdx: "auto", oppIdx: "auto", firstStrike: "auto" };
          renderCustomBuilderAll();
        }
      });
    });
    const resetOvrBtn = document.getElementById("cbResetTurnOvrBtn");
    if (resetOvrBtn) {
      resetOvrBtn.onclick = () => {
        resetTurnOverrides4v4();
        renderCustomBuilderAll();
      };
    }
    const resetRolesBtn = document.getElementById("cbResetRolesBtn");
    if (resetRolesBtn) {
      resetRolesBtn.onclick = () => {
        resetDefaultRoles4v4(true, true);
        renderCustomBuilderAll();
      };
    }
  }

  renderLivePeBars();
  renderCbAdvisor();
  renderCbEvaluation();
  if (typeof isEn === "function" && isEn() && typeof translateDynamicContainerToEn === "function") {
    translateDynamicContainerToEn(document.getElementById("builderTab"));
  }
}

function initCustomBuilderTab() {
  cbModeSel = document.getElementById("cbModeSel");
  cbSeasonCapSel = document.getElementById("cbSeasonCapSel");
  cbPresetSel = document.getElementById("cbPresetSel");
  cbMyRouletteSel = document.getElementById("cbMyRouletteSel");
  cbOppRouletteSel = document.getElementById("cbOppRouletteSel");
  cbSpeedRaceSel = document.getElementById("cbSpeedRaceSel");
  cbOppSlotsArea = document.getElementById("cbOppSlotsArea");
  cbAdvisorArea = document.getElementById("cbAdvisorArea");
  cbMySlotsArea = document.getElementById("cbMySlotsArea");
  cbEvaluationArea = document.getElementById("cbEvaluationArea");

  if (cbMyRouletteSel) cbMyRouletteSel.addEventListener("change", renderCustomBuilderAll);
  if (cbOppRouletteSel) cbOppRouletteSel.addEventListener("change", renderCustomBuilderAll);
  if (cbSpeedRaceSel) cbSpeedRaceSel.addEventListener("change", renderCustomBuilderAll);

  cbModeSel.addEventListener("change", () => {
    syncModeVars(cbModeSel.value);
    populateCbPresets();
    const sampleEnc = BT_DATA.encounters.find(e => e.opponent_lineup.length === cbOppCount && e.season === cbSeasonCapSel.value)
      || BT_DATA.encounters.find(e => e.opponent_lineup.length === cbOppCount);
    if (sampleEnc) {
      loadCbPreset(sampleEnc.battle_id, true);
    } else {
      renderCustomBuilderAll();
    }
  });

  cbSeasonCapSel.addEventListener("change", renderCustomBuilderAll);
  cbPresetSel.addEventListener("change", () => {
    if (cbPresetSel.value) loadCbPreset(cbPresetSel.value, true);
  });

  document.getElementById("cbClearOppBtn").addEventListener("click", () => {
    cbOppCodes = new Array(cbOppCount).fill(null);
    cbConfirmed = false;
    renderCustomBuilderAll();
  });
  document.getElementById("cbClearMyBtn").addEventListener("click", () => {
    cbMyCodes = new Array(cbMyCount).fill(null);
    cbConfirmed = false;
    renderCustomBuilderAll();
  });

  const optOrderBtn = document.getElementById("cbOptimizeOrderBtn");
  if (optOrderBtn) optOrderBtn.addEventListener("click", optimizeSelectedTeamOrder4v4);
  document.getElementById("cbAutoFillSpdBtn").addEventListener("click", () => autoBuildCustomTeam(false));
  document.getElementById("cbAutoFillScoreBtn").addEventListener("click", () => autoBuildCustomTeam(true));
  document.getElementById("cbConfirmBtn").addEventListener("click", () => {
    cbConfirmed = true;
    renderCbEvaluation();
    cbEvaluationArea.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  populateCbPresets();
  loadCbPreset("B-15", true);
}
