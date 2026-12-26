/* ==========================================================================
   score-evaluator.js — Two-Way AoE Combat Simulator & 12-Rule Battle Score Evaluator
   Computes & displays real numeric HP damage dealt to opponents AND received
   from opponents across every turn, plus final HP summary for BOTH teams!
   ========================================================================== */

function renderCbEvaluation() {
  if (!cbConfirmed) {
    cbEvaluationArea.innerHTML = "";
    return;
  }

  const is6v6 = cbMode === "6v6";
  const oppTags = cbOppCodes.slice(0, cbOppCount).map(c => c ? TAG_BY_CODE[c] : null);
  if (oppTags.some(x => !x)) {
    cbEvaluationArea.innerHTML = `
      <div class="panel" style="border-color:#f59e0b;">
        <strong style="color:#f59e0b;">⚠️ Bạn chưa chọn đủ ${cbOppCount} Pokémon đối thủ!</strong>
        <p style="font-size:0.84rem; color:var(--muted); margin-top:4px;">Hãy chọn đủ ${cbOppCount} Pokémon đối thủ ở Bước 1 (hoặc nạp mẫu trận đấu có sẵn) trước khi chấm điểm.</p>
      </div>
    `;
    return;
  }

  const rawMySlots = cbMyCodes.slice(0, cbMyCount).map((c, uiIdx) => c && TAG_BY_CODE[c] ? { uiIdx, tag: TAG_BY_CODE[c] } : null);
  const orderedEntries = [];
  let effMyCount = 0;

  let reserveEntry4v4 = null;
  let flexCfg4v4 = null;

  if (is6v6) {
    const m1Valid = [0, 1, 2].every(i => rawMySlots[i]);
    const m2Valid = [3, 4, 5].every(i => rawMySlots[i]);
    const totalNonNull = rawMySlots.filter(Boolean).length;

    if (m1Valid && m2Valid) {
      for (const slotIdx of [0, 3, 1, 4, 2, 5]) {
        orderedEntries.push({
          uiIdx: slotIdx,
          tag: rawMySlots[slotIdx].tag,
          wDef: getWaveDefForMySlot(slotIdx, true, 6)
        });
      }
      effMyCount = 6;
    } else if (totalNonNull === 3 && (m1Valid || m2Valid)) {
      const threeList = m1Valid ? [rawMySlots[0], rawMySlots[1], rawMySlots[2]] : [rawMySlots[3], rawMySlots[4], rawMySlots[5]];
      threeList.forEach((item, idx) => {
        orderedEntries.push({
          uiIdx: item.uiIdx,
          tag: item.tag,
          wDef: getWaveDefForMySlot(idx, true, 3)
        });
      });
      effMyCount = 3;
    } else {
      cbEvaluationArea.innerHTML = `
        <div class="panel" style="border-color:#f59e0b;">
          <strong style="color:#f59e0b;">⚠️ Ở hình thức 6vs6, hãy chọn đủ 6 Pokémon trên cả 2 Máy (3 thẻ Máy 1 + 3 thẻ Máy 2), hoặc đủ 3 thẻ trên 1 Máy!</strong>
          <p style="font-size:0.84rem; color:var(--muted); margin-top:4px;">Hiện bạn mới chọn ${totalNonNull}/6 ô. Bạn có thể bấm nút <em>⚡ Tự điền Đủ 6 Pokémon 2 Máy</em> rồi nhấn Xác nhận.</p>
        </div>
      `;
      return;
    }
  } else {
    const nonNullList = rawMySlots.filter(Boolean);
    if (nonNullList.length < 3) {
      cbEvaluationArea.innerHTML = `
        <div class="panel" style="border-color:#f59e0b;">
          <strong style="color:#f59e0b;">⚠️ Ở hình thức 4vs4, bạn chỉ được để trống tối đa 1 ô (cần chọn 3 hoặc 4 Pokémon — hiện mới có ${nonNullList.length} thẻ)!</strong>
          <p style="font-size:0.84rem; color:var(--muted); margin-top:4px;">Hãy chọn thêm Pokémon hoặc bấm nút <em>🔥 Tự điền 3 Pokémon Tối Ưu Điểm (Để trống ô #4)</em> rồi nhấn Xác nhận.</p>
        </div>
      `;
      return;
    }
    effMyCount = nonNullList.length;
    const inputs4 = build4v4SimulationInputs();
    inputs4.orderedEntries.forEach(e => orderedEntries.push(e));
    reserveEntry4v4 = inputs4.reserveEntry;
    flexCfg4v4 = inputs4.flexConfig4v4;
  }

  // Run full Two-Way Damage & Persistent HP Battle Simulation (in 4vs4: strictly 3 turns + flexible roles & per-turn overrides)!
  const { myRoul, oppRoul, speedRaceMode } = getRouletteSettings();
  const sim = simulateTwoWayBattle(oppTags, orderedEntries, is6v6, myRoul, oppRoul, reserveEntry4v4, speedRaceMode, flexCfg4v4);

  const activeMyTags = reserveEntry4v4 ? [...orderedEntries.map(x => x.tag), reserveEntry4v4.tag] : orderedEntries.map(x => x.tag);
  const effTurnCount = sim.turnLogs.length || 1;
  const isThreeTagMeta = effMyCount === 3;
  const isTwoMachines = effMyCount === 6;

  let outspeedCnt = 0;
  let tiredViolations = 0;
  let duplicateCodes = 0;
  let totalAoESeHits = 0;
  let totalAoEX4Hits = 0;
  const coveredOppSet = new Set();
  const seenCodes = new Set();
  const activatedGimmicks = [];
  const wastedGimmicks = [];
  const multiHitUsers = [];

  for (const tl of sim.turnLogs) {
    const my = tl.myTag;
    if (seenCodes.has(my.code)) duplicateCodes++;
    seenCodes.add(my.code);
    if (tl.isTired) tiredViolations++;
    if (tl.outspeedsAll) outspeedCnt++;

    for (const oe of tl.outgoingEvents) {
      if (oe.bestMult >= 2) {
        coveredOppSet.add(oe.oppIdx);
        totalAoESeHits++;
      }
      if (oe.bestMult >= 4) totalAoEX4Hits++;
    }

    const mech = tl.myMech;
    if (mech.quotaGroup) {
      if (tl.wastedMyQuota) {
        wastedGimmicks.push(`Máy ${tl.machineNum}: ${my.name} bị trùng hạn ngạch ${mech.quotaGroup}`);
      } else {
        activatedGimmicks.push(`Máy ${tl.machineNum}: ${my.name} (${mech.cleanLabel})`);
      }
    }
    if (mech.hasDoubleMove || mech.hasTagMove || mech.hasChain) {
      multiHitUsers.push(`${my.name} (${mech.cleanLabel})`);
    }
  }

  const coveredOppCount = coveredOppSet.size;
  const uncoveredOpps = oppTags
    .map((op, oi) => (!coveredOppSet.has(oi) ? `#${oi + 1} ${op.name}` : null))
    .filter(Boolean);
  const survivingOpps = sim.oppStates.filter(os => os.curHp > 0);

  const m1Tags = isTwoMachines ? [rawMySlots[0].tag, rawMySlots[1].tag, rawMySlots[2].tag] : activeMyTags.slice(0, 3);
  const m2Tags = isTwoMachines ? [rawMySlots[3].tag, rawMySlots[4].tag, rawMySlots[5].tag] : [];
  const m1PE = m1Tags.reduce((a, t) => a + (t.stats.poke_energy || 0), 0);
  const m2PE = m2Tags.reduce((a, t) => a + (t.stats.poke_energy || 0), 0);
  const totalPE = activeMyTags.reduce((a, t) => a + (t.stats.poke_energy || 0), 0);
  const benchMarkPE = isTwoMachines ? Math.round((m1PE + m2PE) / 2) : totalPE;

  const allowedSeasons = getAllowedSeasonsForCap(cbSeasonCapSel.value);
  const illegalCards = allowedSeasons ? activeMyTags.filter(t => !allowedSeasons.has(t.season)) : [];

  // Rule #4 & Rule #5 now use REAL simulated KOs, Overkill HP, Remaining HP %, and Faint count!
  const allOppsKod = sim.oppsKodCount === cbOppCount;
  const overkillPts = sim.totalTeamOverkill >= 90 ? 4 : sim.totalTeamOverkill >= 35 ? 3 : sim.totalTeamOverkill > 0 ? 2 : 0;
  const koPts = Math.round((sim.oppsKodCount / cbOppCount) * 6);
  const rule4Pts = Math.min(10, koPts + overkillPts);

  const rule5Pts = sim.myFaintedCount > 0
    ? Math.max(0, Math.round((sim.myTeamHpRemainPct / 100) * 6) - sim.myFaintedCount * 3)
    : (sim.myTeamHpRemainPct >= 85 ? 10 : sim.myTeamHpRemainPct >= 65 ? 8 : 6);

  const rulesEval = [
    {
      num: 1,
      title: "Đua Tốc Độ (SPD) Giành Thanh Xanh Trên Toàn Cụm Sân & Chống Mệt (Tired)",
      status: (outspeedCnt === effTurnCount && tiredViolations === 0) ? "pass" : (outspeedCnt >= Math.ceil(effTurnCount * 0.65) && tiredViolations === 0 ? "warn" : "fail"),
      pts: Math.round((outspeedCnt / effTurnCount) * 18) - tiredViolations * 6,
      maxPts: 18,
      detail: `Đội của bạn giành lượt đánh trước (Thanh Xanh) ở <strong>${outspeedCnt}/${effTurnCount}</strong> hiệp đấu.${!is6v6 && tiredViolations === 0 ? " Với <strong>3 Pokémon trên 3 làn sân đấu</strong> (mỗi thẻ ra đòn đúng 1 hiệp), đội bạn có <strong>0% nguy cơ bị Tired</strong>!" : (tiredViolations ? ` ❌ Phát hiện ${tiredViolations} lượt dùng lặp thẻ liên tiếp gây Tired!` : "")}`,
      advice: outspeedCnt < effTurnCount
        ? `Hiệp chậm hơn địch (${sim.turnLogs.filter(p => !p.outspeedsAll).map(p => `${p.myTag.name} SPD ${p.effMySpd} < SPD địch ${p.maxOpSpd}`).join("; ")}) nên đổi sang thẻ SPD cao hơn hoặc bấm nhanh First Attack Chance!`
        : "Tuyệt vời! Cả đội giành quyền đánh trước 100% trước khi đối thủ bắt cặp kịp tung đòn."
    },
    {
      num: 2,
      title: "Độ Phủ Khắc Hệ Đánh Lan Toàn Sân (AoE Multi-Target x2 / x4)",
      status: coveredOppCount === cbOppCount ? "pass" : (coveredOppCount >= cbOppCount - 1 ? "warn" : "fail"),
      pts: Math.round((coveredOppCount / cbOppCount) * 18) + Math.min(totalAoEX4Hits * 2 + (totalAoESeHits > cbOppCount ? 2 : 0), 4),
      maxPts: 22,
      detail: `Đòn đánh lan toàn sân đã khắc hệ Super Effective <strong>${coveredOppCount}/${cbOppCount}</strong> Pokémon đối thủ, tạo ra tổng cộng <strong>${totalAoESeHits} lượt sát thương khắc hệ cộng dồn</strong>${totalAoEX4Hits ? ` (có <strong>${totalAoEX4Hits}</strong> đòn hủy diệt <strong>x4</strong>)` : ""}!`,
      advice: uncoveredOpps.length
        ? `Còn sót mục tiêu chưa dính đòn khắc hệ (${uncoveredOpps.join(", ")}) — hãy chọn thẻ có hệ chiêu rộng hơn hoặc Double Move / Tag Move 2 hệ!`
        : `Hoàn hảo! Đội hình phủ khắc hệ trọn vẹn 100% (${cbOppCount}/${cbOppCount}) đội hình đối thủ!`
    },
    {
      num: 3,
      title: "Hệ Số Thưởng Handicap Tổng PokéEne (Để Trống 1 Ô Ép Tổng PE Tối Đa)",
      status: (isThreeTagMeta && totalPE <= 345) || (!isThreeTagMeta && benchMarkPE <= 335) ? "pass" : "warn",
      pts: isThreeTagMeta
        ? (totalPE <= 315 ? 12 : totalPE <= 360 ? 11 : 9)
        : (benchMarkPE <= 335 ? 11 : benchMarkPE <= 440 ? 8 : 5),
      maxPts: 12,
      detail: isThreeTagMeta
        ? `🌟 <strong>Đang để trống 1 ô (Meta 3 Pokémon Tối Ưu Điểm):</strong> Tổng PE cả đội chỉ <strong>${totalPE} PE</strong> (tiết kiệm hẳn 1 thẻ ~95–150 PE so với lấp đủ 4 ô!).`
        : (isTwoMachines
            ? `PE Máy 1: <strong>${m1PE}</strong> • PE Máy 2: <strong>${m2PE}</strong> (TB <strong>${benchMarkPE} PE/máy</strong> • Tổng 2 Máy: <strong>${totalPE} PE</strong>).`
            : `Tổng cả 4 ô: <strong>${totalPE} PE</strong> (3 ô đầu: ${m1PE} PE).`),
      advice: !isThreeTagMeta && !is6v6
        ? "Mẹo cao thủ: Nếu 3 thẻ đầu đã đủ sát thương hạ trọn 4/4 đối thủ, hãy nhấn ✕ xóa bớt 1 ô để giảm ~100+ PE và tăng mạnh hệ số nhân điểm!"
        : "Hãy cân bằng giữa PE thấp và đủ lực sát thương HP để đảm bảo hạ sạch 100% đối thủ!"
    },
    {
      num: 4,
      title: "Tổng Sát Thương Thực Chiến (HP), Mở Khóa #4 Đúng Nhịp & Lượng Overkill",
      status: allOppsKod && sim.totalTeamOverkill >= 40 ? "pass" : (allOppsKod ? "warn" : "fail"),
      pts: rule4Pts,
      maxPts: 10,
      detail: `Tổng sát thương đội bạn gây ra: <strong>${sim.totalTeamDmgDealt} HP</strong> • Hạ gục: <strong>${sim.oppsKodCount}/${cbOppCount}</strong> đối thủ • Tổng Overkill: <strong style="color:var(--green);">+${sim.totalTeamOverkill} HP</strong>.${!is6v6 ? (sim.ace4Released ? (sim.ace4EnteredTooLate ? `<br><span style="color:#f59e0b;">⚠️ Mãi cuối Hiệp ${sim.ace4EnteredTurn} mới hạ được địch đầu tiên nên #4 vừa xuất hiện đã hết 3 hiệp đấu!</span>` : `<br><span style="color:var(--accent);">🔄 Địch #4 đã xuất hiện ở Làn ${(sim.ace4ReplacedLane ?? 0) + 1} ngay sau Hiệp ${sim.ace4EnteredTurn} (thế chỗ #${(sim.ace4ReplacedIdx ?? 0) + 1} hết HP)!</span>`) : `<br><span style="color:#ef4444;">🔒 Địch #4 CHƯA HỀ XUẤT HIỆN TRÊN SÂN vì cả 3 đối thủ #1–#3 đầu sân chưa ai hết HP!</span>`) : ""}${survivingOpps.length ? `<br><span style="color:#ef4444;">❌ Còn đối thủ chưa gục hết máu: ${survivingOpps.map(o => `#${o.idx + 1} ${o.tag.name} còn ${o.curHp}/${o.maxHp} HP`).join(", ")}!</span>` : ""}`,
      advice: survivingOpps.length
        ? (!is6v6 && (!sim.ace4Released || sim.ace4EnteredTooLate)
            ? "Ở 4vs4 chỉ có 3 hiệp và 3 địch trên sân đầu: bạn BẮT BUỘC phải hạ ít nhất 1 địch ở Hiệp 1 (hoặc chậm nhất Hiệp 2) để #4 xuất hiện kịp lúc nhận đòn dứt điểm!"
            : "Đội hình hiện chưa đủ sát thương kết liễu hết máu đối thủ — hãy tăng thẻ có ATK/SP.A cao hơn hoặc dùng Gimmick mạnh hơn!")
        : "Sát thương thực chiến mở khóa #4 đúng nhịp, dọn sạch 100% cây máu cả 4 địch trong 3 hiệp và nổ Overkill rất tốt!"
    },
    {
      num: 5,
      title: "Sát Thương Nhận Từ Đối Thủ & Bảo Toàn Máu Cuối Trận (% HP / Zero Faints)",
      status: sim.myFaintedCount === 0 && sim.myTeamHpRemainPct >= 80 ? "pass" : (sim.myFaintedCount === 0 ? "warn" : "fail"),
      pts: rule5Pts,
      maxPts: 10,
      detail: `Tổng sát thương đội bạn bị địch đánh trúng: <strong style="color:${sim.totalTeamDmgTaken > 0 ? '#f87171' : 'var(--green)'};">-${sim.totalTeamDmgTaken} HP</strong> • Lượng máu toàn đội còn lại: <strong>${sim.sumMyCurHp}/${sim.sumMyMaxHp} HP (${sim.myTeamHpRemainPct}%)</strong> • Số thẻ bị gục: <strong>${sim.myFaintedCount} Faint</strong>.`,
      advice: sim.myFaintedCount > 0
        ? `❌ Có thẻ của bạn bị đối thủ đánh gục hết máu (${sim.myStates.filter(m => m.fainted).map(m => m.tag.name).join(", ")})! Hãy đổi sang thẻ kháng hệ chiêu của địch hoặc có SPD cao hơn để hạ địch trước khi bị đánh!`
        : (sim.totalTeamDmgTaken === 0
            ? "Tuyệt đối hoàn hảo! Đội bạn không mất một giọt máu nào (0 sát thương nhận vào) nhờ vượt SPD dọn sạch trước khi địch kịp phản đòn!"
            : "Không có thẻ nào bị gục (0 Faint). Nếu muốn giữ 100% HP, hãy ưu tiên thẻ vượt SPD để hạ địch trước khi chúng phản đòn.")
    },
    {
      num: 6,
      title: "Cướp Lượt Khẩn Cấp (First Attack Chance! & Miracle Go First)",
      status: outspeedCnt === effTurnCount ? "pass" : "warn",
      pts: outspeedCnt === effTurnCount ? 5 : 3,
      maxPts: 5,
      detail: outspeedCnt === effTurnCount
        ? "Toàn bộ các hiệp đều tự động lấy Thanh Xanh nhờ SPD vượt trội mà không phải phụ thuộc xác suất First Attack Chance."
        : `Có ${effTurnCount - outspeedCnt} hiệp chậm hơn đối thủ bắt cặp — khiến địch kịp đánh phủ đầu gây mất máu trước khi bạn ra chiêu.`,
      advice: "Khi vạch chia Đỏ rung lên đầu hiệp, nhấp nhanh cả 2 nút trái-phải để lật sang Thanh Xanh chặn đứng đòn phủ đầu của địch!"
    },
    {
      num: 7,
      title: "Kích Hoạt Gimmick Chính & Kiểm Tra Trùng Hạn Ngạch 1 Lần/Máy",
      status: (activatedGimmicks.length >= (isTwoMachines ? 2 : 1) && wastedGimmicks.length === 0) ? "pass" : (activatedGimmicks.length >= 1 ? "warn" : "fail"),
      pts: (activatedGimmicks.length >= (isTwoMachines ? 2 : 1) ? 10 : (activatedGimmicks.length ? 6 : 0)) - (wastedGimmicks.length ? 3 : 0),
      maxPts: 10,
      detail: `${activatedGimmicks.length ? `Kích hoạt hợp lệ (đã nhân sát thương vào mô phỏng): <strong>${activatedGimmicks.join(" • ")}</strong>.` : "❌ Đội hình chưa có Mega / Dynamax / Gigantamax / Z-Move!"} ${wastedGimmicks.length ? `<br><span style="color:#f59e0b;">⚠️ Cảnh báo trùng hạn ngạch (bị khóa không nhân sát thương lần 2): ${wastedGimmicks.join("; ")}.</span>` : ""}`,
      advice: wastedGimmicks.length
        ? "Trong 3 thẻ trên cùng 1 máy, hãy phối lệch nhóm cơ chế (1 Dynamax/G-Max + 1 Z-Move + 1 Mega) để cả 3 thẻ đều được nhân sát thương!"
        : "Phân bổ cơ chế đặc biệt chuẩn xác, không bị trùng khóa hạn ngạch trên bàn máy!"
    },
    {
      num: 8,
      title: "Đòn Đánh Liên Hoàn Đa Mục Tiêu (Double Move, Tag Move & Chain Attack)",
      status: multiHitUsers.length > 0 ? "pass" : "warn",
      pts: multiHitUsers.length > 0 ? 5 : 3,
      maxPts: 5,
      detail: multiHitUsers.length
        ? `Đội hình sở hữu cơ chế đánh bồi (đã cộng cả sát thương chiêu phụ vào tổng HP): <strong>${multiHitUsers.join(", ")}</strong>.`
        : "Đội hình hiện dùng đòn đơn từng lượt.",
      advice: "1 thẻ Double Move hoặc Tag Move giúp bạn tung 2 đòn đánh lan liên tiếp chỉ trong 1 hiệp!"
    },
    {
      num: 9,
      title: isThreeTagMeta ? "Tối Ưu 3 Làn Sân Đấu (Để Trống Ô Dự Bị #4)" : (isTwoMachines ? "Phối Hợp 2 Máy: Shared Roulette & Everyone Attack!" : "Cơ Chế 3 Thẻ Trên Sân + 1 Thẻ Dự Bị Tiếp Viện Khi Hết HP"),
      status: duplicateCodes === 0 ? "pass" : "warn",
      pts: duplicateCodes === 0 ? 4 : 2,
      maxPts: 4,
      detail: isThreeTagMeta
        ? `✅ Bố trí chuẩn <strong>3 thẻ trên 3 làn sân đấu (để trống Ô Dự Bị #4)</strong> để quét sạch <strong>${cbOppCount} đối thủ</strong> chỉ trong 3 hiệp!`
        : (isTwoMachines
            ? `Đã bố trí đủ 6 thẻ trên 2 Máy (${duplicateCodes === 0 ? "không trùng mã" : `trùng ${duplicateCodes} mã`}).`
            : `Bố trí <strong>3 thẻ ra sân đầu + 1 thẻ Dự Bị #4 (${sim.reserveMyState?.tag.name || ""})</strong>: ${sim.reserveMyState?.enteredBattle ? `🔄 Thẻ Dự Bị #4 đã nhảy vào Làn ${(sim.reserveMyState.replacedLane ?? 0) + 1} sau Hiệp ${sim.reserveMyState.replacedTurn} thế chỗ ${sim.reserveMyState.replacedName} hết HP!` : "🪑 Cả 3 thẻ trên sân đều trụ vững suốt 3 hiệp nên Dự Bị #4 không cần xuất hiện."}`),
      advice: isThreeTagMeta
        ? "Hiệp 1 đẩy Làn 1 hạ ≥1 địch gọi #4 ra sân → Hiệp 2 đẩy Làn 2 đánh lan cấu máu #4 → Hiệp 3 đẩy Làn 3 bật Gimmick kết liễu!"
        : (!isTwoMachines && !sim.reserveMyState?.enteredBattle
            ? "Vì 3 thẻ trên sân không ai bị gục (0 Faint), thẻ Dự Bị #4 không hề phải ra sân — bạn có thể xóa Ô #4 để giảm PE lấy điểm cao hơn!"
            : "Luôn kéo thẻ vừa ra đòn lùi về nghỉ và đẩy làn kế tiếp lên để giữ 100% SPD.")
    },
    {
      num: 10,
      title: "Chuẩn Xác Vòng Quay Attack Roulette & Kỹ Thuật Nhấp Nút Z-Move",
      status: myRoul >= 70 ? "pass" : "warn",
      pts: myRoul >= 70 ? 2 : 1,
      maxPts: 2,
      detail: `Đang mô phỏng với <strong>Roulette Quân Bạn = ${myRoul} (×${ROULETTE_FACTOR[myRoul] || 1})</strong> và <strong>Roulette Đối Thủ = ${oppRoul} (×${ROULETTE_FACTOR[oppRoul] || 1})</strong>.`,
      advice: "Bạn có thể thử đổi ô '3. Roulette Quân Bạn' lên/xuống (70 / 50 / 35) ở khung trên để kiểm tra xem nếu lỡ quay trượt thì đội bạn có còn đủ sát thương hạ hết địch không!"
    },
    {
      num: 11,
      title: "Kiểm Soát Nhịp Hiệp Đấu (Turn Pacing) & Tính Hợp Lệ Mùa Thẻ",
      status: illegalCards.length === 0 ? "pass" : "fail",
      pts: illegalCards.length === 0 ? 2 : 0,
      maxPts: 2,
      detail: illegalCards.length === 0
        ? `100% thẻ trong đội hợp lệ với giới hạn mùa (${cbSeasonCapSel.options[cbSeasonCapSel.selectedIndex].text}).`
        : `❌ Phát hiện ${illegalCards.length} thẻ vượt quá mùa giới hạn: ${illegalCards.map(t => `${t.code} ${t.name} (${t.season})`).join(", ")}!`,
      advice: "Không dọn quá sớm nếu chưa kịp kích hoạt Gimmick chốt hạ ở lượt cuối gặp Át chủ bài."
    },
    {
      num: 12,
      title: "Vé Hỗ Trợ Support Pokémon Ticket & Chốt Điểm Chiến Đấu",
      status: "pass",
      pts: 2,
      maxPts: 2,
      detail: "Điểm Battle Score kết thúc ngay khi hạ xong đối thủ cuối cùng (mỗi 10.000 điểm quy đổi thêm Star Points).",
      advice: "Quét thêm Support Pokémon Ticket hợp lệ đầu trận để cộng chỉ số công (⤴) hoặc gọi thêm 1 đòn đánh phụ miễn phí!"
    }
  ];

  const rawScore = Math.max(0, Math.min(100, rulesEval.reduce((a, r) => a + r.pts, 0)));
  const grade = rawScore >= 92 ? "S+ (Chuẩn Cao Thủ Đua Top)" : rawScore >= 82 ? "S (Rất Mạnh & Tối Ưu)" : rawScore >= 70 ? "A (Khá Tốt)" : rawScore >= 55 ? "B (Cần Tinh Chỉnh)" : "C (Rủi Ro Cao)";

  let estMin = 172000 + rawScore * 760 + Math.min(sim.totalTeamOverkill * 65, 18000);
  let estMax = 192000 + rawScore * 940 + Math.min(sim.totalTeamOverkill * 85, 24000);
  if (!allOppsKod) {
    estMin -= 35000;
    estMax -= 35000;
  }
  if (isThreeTagMeta && allOppsKod && sim.myFaintedCount === 0) {
    if (totalPE <= 335) {
      estMin += 24000;
      estMax += 32000;
    } else {
      estMin += 12000;
      estMax += 18000;
    }
  }
  estMin = Math.round(estMin / 1000) * 1000;
  estMax = Math.round(estMax / 1000) * 1000;

  cbEvaluationArea.innerHTML = `
    <div class="score-hero-box">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px;">
        <div>
          <span class="step-badge">KẾT QUẢ MÔ PHỎNG SÁT THƯƠNG 2 CHIỀU & CHẤM ĐIỂM (${effMyCount} ĐẤU ${cbOppCount})</span>
          <h2 style="font-size:1.42rem; font-weight:800; margin-top:6px;">🏆 Điểm Chiến Thuật: ${rawScore}/100 — Hạng ${grade}</h2>
          <div style="font-size:0.9rem; color:var(--muted); margin-top:4px;">
            Dự báo khung <strong>Battle Score</strong> thực chiến trên máy thùng:
            <strong style="color:var(--gold); font-size:1.05rem;">${estMin.toLocaleString("vi-VN")} – ${estMax.toLocaleString("vi-VN")}+ điểm</strong>
          </div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <span class="comp-pill" style="color:var(--green);">⚔️ Tổng gây: ${sim.totalTeamDmgDealt} HP (+${sim.totalTeamOverkill} Overkill)</span>
          <span class="comp-pill" style="color:${allOppsKod ? 'var(--green)' : '#f59e0b'};">💀 Hạ địch: ${sim.oppsKodCount}/${cbOppCount}</span>
          <span class="comp-pill" style="color:${sim.totalTeamDmgTaken === 0 ? 'var(--green)' : '#f87171'};">🛡️ Nhận từ địch: -${sim.totalTeamDmgTaken} HP (Còn ${sim.myTeamHpRemainPct}% HP)</span>
          <span class="comp-pill" style="color:var(--gold);">⚖️ ${isTwoMachines ? `PE Máy 1: ${m1PE} • Máy 2: ${m2PE}` : `Tổng ${effMyCount} thẻ: ${totalPE} PE`}</span>
        </div>
      </div>
    </div>

    <!-- TWO-WAY FINAL HP & DAMAGE DASHBOARD FOR BOTH TEAMS -->
    <div class="panel">
      <h3 style="font-size:1.03rem; font-weight:800; margin-bottom:12px;">📊 Bảng Tổng Kết Sát Thương Gây Ra – Nhận Vào & Máu (HP) Cuối Trận Của Cả 2 Phe</h3>
      <div class="analysis-grid" style="margin-bottom:0;">
        <div style="background:var(--bg-sub); border:1px solid var(--border); border-radius:12px; padding:13px;">
          <h4 style="font-size:0.88rem; margin-bottom:9px; color:var(--green);">🎮 Đội Hình Của Bạn (Tổng gây: ${sim.totalTeamDmgDealt} HP • Tổng nhận: -${sim.totalTeamDmgTaken} HP)</h4>
          <div style="display:grid; gap:8px;">
            ${sim.myStates.map(ms => {
              const myRoleBadge = ms.isReserve
                ? (ms.enteredBattle
                    ? `<span style="color:var(--accent); font-weight:700;"> (🔄 Dự bị vào Làn ${(ms.replacedLane ?? 0) + 1} sau Hiệp ${ms.replacedTurn})</span>`
                    : `<span style="color:var(--muted); font-weight:700;"> (🪑 Dự bị — Không cần ra sân)</span>`)
                : (ms.fainted
                    ? `<span style="color:#ef4444; font-weight:800;"> (💀 Hết HP ở Hiệp ${ms.recalledTurn} → Thu hồi!)</span>`
                    : `<span style="color:var(--green); font-weight:700;"> (🏟️ Trên sân từ đầu)</span>`);
              return `
              <div style="padding:8px 10px; border-radius:10px; background:var(--bg-panel); border:1px ${ms.isReserve && !ms.enteredBattle ? 'dashed' : 'solid'} var(--border); font-size:0.78rem; display:grid; gap:4px;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                  <div><span class="code-chip">${ms.tag.code}</span> <strong>${ms.tag.name}</strong>${myRoleBadge}</div>
                  <div>
                    <span style="color:var(--green); font-weight:700;">⚔️ Gây: ${ms.dmgDealt} HP</span>
                    <span style="margin-left:8px; color:${ms.dmgTaken > 0 ? '#f87171' : 'var(--muted)'}; font-weight:700;">🛡️ Nhận: -${ms.dmgTaken} HP</span>
                    ${ms.dmgTaken > 0 ? `<span style="font-size:0.7rem; color:var(--muted);"> (Trực diện -${ms.directDmgTaken || 0} / Lan -${ms.splashDmgTaken || 0})</span>` : ""}
                  </div>
                </div>
                ${renderHpMiniBar(ms.curHp, ms.maxHp)}
              </div>
            `;
            }).join("")}
          </div>
        </div>

        <div style="background:var(--bg-sub); border:1px solid var(--border); border-radius:12px; padding:13px;">
          <h4 style="font-size:0.88rem; margin-bottom:9px; color:#f59e0b;">👾 Đội Hình Đối Thủ (Tổng nhận: -${sim.totalTeamDmgDealt} HP • Tổng đánh bạn: ${sim.totalTeamDmgTaken} HP)</h4>
          <div style="display:grid; gap:8px;">
            ${sim.oppStates.map(os => {
              let oppRoleTxt = "";
              if (!is6v6 && os.isReserveSlot) {
                if (os.enteredTurn === null) {
                  oppRoleTxt = `<span style="color:var(--muted); font-weight:700;"> (🔒 Dự bị — Chưa xuất hiện vì 3 địch sân đầu chưa ai gục!)</span>`;
                } else if (os.enteredTooLate) {
                  oppRoleTxt = `<span style="color:#f59e0b; font-weight:700;"> (⚠️ Vừa vào Làn ${(os.replacedLane ?? 0) + 1} cuối Hiệp 3 thì hết giờ!)</span>`;
                } else if (os.curHp === 0) {
                  oppRoleTxt = `<span style="color:var(--green); font-weight:700;"> (🔄 Vào Làn ${(os.replacedLane ?? 0) + 1} sau Hiệp ${os.enteredTurn} → 💀 Hạ ở Hiệp ${os.koByTurn}${os.overkillTaken ? ` • Overkill +${os.overkillTaken}` : ""})</span>`;
                } else {
                  oppRoleTxt = `<span style="color:#f59e0b; font-weight:700;"> (🔄 Vào Làn ${(os.replacedLane ?? 0) + 1} sau Hiệp ${os.enteredTurn} • ⚠️ Còn trụ lại!)</span>`;
                }
              } else {
                oppRoleTxt = os.curHp === 0
                  ? `<span style="color:var(--green); font-weight:700;"> (💀 Hạ ở Hiệp ${os.koByTurn} → Thu hồi${os.overkillTaken ? ` • Overkill +${os.overkillTaken}` : ""})</span>`
                  : `<span style="color:#f59e0b; font-weight:700;"> (⚠️ Còn trụ lại!)</span>`;
              }
              return `
              <div style="padding:8px 10px; border-radius:10px; background:var(--bg-panel); border:1px ${(!is6v6 && os.isReserveSlot && os.enteredTurn === null) ? 'dashed var(--border)' : (os.curHp === 0 ? 'solid rgba(16,185,129,0.45)' : 'solid rgba(245,158,11,0.6)')}; font-size:0.78rem; display:grid; gap:4px;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                  <div>
                    <span class="code-chip">#${os.idx + 1}</span> <strong>${os.tag.name}</strong>${oppRoleTxt}
                  </div>
                  <div>
                    <span style="color:var(--accent); font-weight:700;">🎯 Nhận: -${os.dmgTaken} HP</span>
                    <span style="font-size:0.7rem; color:var(--muted);"> (Trực diện -${os.directDmgTaken} / Lan -${os.splashDmgTaken})</span>
                    <span style="margin-left:6px; color:${os.dmgDealt > 0 ? '#f87171' : 'var(--muted)'}; font-weight:700;">💥 Gây: ${os.dmgDealt} HP</span>
                  </div>
                </div>
                ${renderHpMiniBar(os.curHp, os.maxHp)}
              </div>
            `;
            }).join("")}
          </div>
        </div>
      </div>
    </div>

    <!-- TURN-BY-TURN TWO-WAY COMBAT LOG -->
    <div class="panel">
      <h3 style="font-size:1.05rem; font-weight:800; margin-bottom:12px;">⚔️ Diễn Biến Sát Thương 2 Chiều Từng Hiệp (Đòn Bạn Đánh Địch & Đòn Địch Đánh Trả)</h3>
      ${sim.turnLogs.map(tl => {
        const mechBadge = tl.myMech.quotaGroup
          ? (tl.wastedMyQuota
              ? `<span class="eff-warn">⚠️ Trùng ${tl.myMech.quotaGroup} trên Máy ${tl.machineNum}</span>`
              : `<span class="mech-tag">✨ ${tl.myMech.cleanLabel}</span>`)
          : (tl.myMech.hasAny ? `<span class="mech-tag">✨ ${tl.myMech.cleanLabel}</span>` : "");

        const incomingSummaryHtml = tl.incomingEvents.length
          ? tl.incomingEvents.map(ie => {
              const splashDetail = ie.splashHits && ie.splashHits.length
                ? `<div style="margin-top:2px; padding-left:16px; font-size:0.7rem; color:#fecaca;">🌊 Đòn địch đánh lan sang các làn bên cạnh của bạn: ${ie.splashHits.map(sh => `<strong>${sh.name} -${sh.dmg} HP</strong> (${sh.hpBefore}→${sh.hpAfter} HP${sh.causedFaint ? " 💀 GỤC!" : ""})`).join(" • ")}</div>`
                : "";
              return `
                <div style="margin-top:4px; font-size:0.73rem; color:#fca5a5;">
                  💥 <strong>#${ie.oppIdx + 1} ${ie.oppName}</strong> (${ie.timingLabel}) dùng <em>${ie.moveName}</em>${ie.mechUsedLabel ? ` [${ie.mechUsedLabel}]` : ""} → Trực diện <strong>-${ie.dmg} HP</strong> (x${ie.bestMult}) lên ${tl.myTag.name}${ie.causedFaint ? " 💀 GỤC!" : ""}${ie.splashTotalDmg > 0 ? ` • Tổng đội bạn mất <strong>-${ie.totalTeamDmg} HP</strong>` : ""}
                  ${splashDetail}
                </div>
              `;
            }).join("")
          : `<div style="margin-top:4px; font-size:0.73rem; color:var(--green);">🛡️ ${tl.oppAttackCancelledReason || "Không nhận sát thương nào từ đối thủ ở hiệp này (0 HP)!"}</div>`;

        const replacementHtml = tl.replacementEvents && tl.replacementEvents.length
          ? `<div style="margin-top:5px; padding:5px 8px; border-radius:8px; background:rgba(59,130,246,0.12); border:1px solid rgba(59,130,246,0.42); font-size:0.72rem; line-height:1.42;">
              ${tl.replacementEvents.map(ev => {
                if (ev.type === "opp_replace") return `🔄 <strong>Thu hồi & Tiếp viện Địch:</strong> #${ev.recalledIdx + 1} ${ev.recalledName} mất khả năng chiến đấu (0 HP) → <strong>#4 ${ev.enteredName}</strong> xuất hiện trên sân thế chỗ Làn ${ev.lane + 1}!`;
                if (ev.type === "opp_replace_too_late") return `⚠️ <strong>Địch #4 xuất hiện quá muộn:</strong> Cuối Hiệp 3 mới hạ được #${ev.recalledIdx + 1} ${ev.recalledName} → <strong>#4 ${ev.enteredName}</strong> vừa ra Làn ${ev.lane + 1} thì hết lượt đấu!`;
                if (ev.type === "opp_recall_empty") return `💀 <strong>Thu hồi Địch:</strong> #${ev.recalledIdx + 1} ${ev.recalledName} hết HP bị thu hồi → Địch không còn dự bị, trên sân chỉ còn <strong>${ev.remainingOnField}</strong> mục tiêu!`;
                if (ev.type === "my_replace") return `🚨 <strong>Thu hồi & Tiếp viện Phe Bạn:</strong> ${ev.recalledName} mất khả năng chiến đấu (0 HP) → Thẻ dự bị <strong>[${ev.enteredCode}] ${ev.enteredName}</strong> nhảy vào thế chỗ Làn ${ev.lane + 1}!`;
                return `💀 <strong>Thu hồi Phe Bạn:</strong> ${ev.recalledName} mất khả năng chiến đấu (0 HP) — không có thẻ dự bị #4 nên trên sân bạn còn ${ev.remainingOnField} Pokémon!`;
              }).join("<br>")}
            </div>`
          : "";

        return `
          <div class="sim-row">
            <div style="display:flex; gap:10px; align-items:flex-start;">
              <div class="card-art-wrap" style="width:54px; height:54px;">${pokeImgTag(tl.myTag)}</div>
              <div style="flex:1; min-width:0;">
                <div style="font-size:0.74rem; color:var(--accent); font-weight:800;">${tl.turnLabel} • Địch trên sân: ${tl.activeOppIndices.map(oi => "#" + (oi + 1)).join(", ")}</div>
                <strong>[${tl.myTag.code}] ${tl.myTag.name}</strong>${tl.myState.isReserve ? ' <span class="code-chip" style="color:var(--accent);">🔄 Từ Dự Bị #4</span>' : ''} • <span style="color:var(--gold); font-weight:700;">PE ${tl.myTag.stats.poke_energy ?? "?"}</span> • <strong>⚡SPD ${tl.effMySpd}</strong>${tl.isTired ? ' <span style="color:#ef4444;">(Tired!)</span>' : ''}
                <div style="margin-top:4px; display:flex; gap:6px; flex-wrap:wrap;">
                  <span class="eff-good">⚔️ Tổng sát thương gây ra: ${tl.turnDmgDealt} HP</span>
                  <span class="${tl.turnDmgTaken === 0 ? 'eff-good' : 'eff-warn'}">🛡️ Đội bạn nhận vào: -${tl.turnDmgTaken} HP (${tl.myTag.name}: ${tl.myHpStart} → ${tl.myHpEnd}/${tl.myMaxHp} HP${tl.turnSplashDmgTaken > 0 ? ` • Đồng đội dính lan -${tl.turnSplashDmgTaken} HP` : ""})</span>
                  ${mechBadge}
                </div>
                ${incomingSummaryHtml}
                ${replacementHtml}
                ${tl.endedBattleInVictory && tl.turnIdx < 2 ? `<div style="margin-top:5px; padding:5px 8px; border-radius:8px; background:rgba(16,185,129,0.14); border:1px solid rgba(16,185,129,0.5); color:var(--green); font-size:0.74rem; font-weight:800;">🏆 CHIẾN THẮNG SỚM Ở HIỆP ${tl.turnIdx + 1}: Đã quét sạch toàn bộ ${cbOppCount}/${cbOppCount} Pokémon đối thủ — Trận đấu kết thúc ngay mà không cần đánh tiếp hiệp sau!</div>` : ""}
              </div>
            </div>

            <div style="text-align:center; padding:6px 12px; border-radius:10px; background:var(--bg-panel); border:1px solid var(--border-strong); font-size:0.8rem; font-weight:800;">
              ${tl.outspeedsAll
                ? `<div style="color:var(--green);">🟦 GIÀNH LƯỢT (${tl.wonTurnByMiracle ? "Miracle" : (tl.wonTurnByMash ? `Nhấp nút +${tl.spdDiff}` : "+" + tl.rawSpdDiff + " SPD")})</div><div style="font-size:0.71rem; color:var(--muted);">Bắt cặp vs #${(tl.pairedOppIdx ?? 0) + 1} ${tl.pairedOppName} (SPD ${tl.pairedOpSpd})</div>`
                : `<div style="color:#f59e0b;">🟥 ĐỊCH ĐÁNH TRƯỚC (${tl.spdDiff} SPD)</div><div style="font-size:0.71rem; color:var(--muted);">#${(tl.pairedOppIdx ?? 0) + 1} ${tl.pairedOppName} (SPD ${tl.pairedOpSpd}) • Bấm First Attack Chance!</div>`}
              ${tl.pairedOppReasonVi && !is6v6 ? `<div style="font-size:0.67rem; color:var(--accent); font-weight:600; margin-top:2px;">⚡ ${tl.pairedOppReasonVi}</div>` : ""}
            </div>

            <div class="sim-outgoing-col">
              <div style="font-size:0.73rem; color:var(--muted); font-weight:700;">Sát thương trực diện (100%) & gián tiếp lên lân cận:</div>
              <div class="sim-outgoing-list">
                ${tl.outgoingEvents.length ? tl.outgoingEvents.map(oe => `
                  <div style="padding:6px 9px; border-radius:9px; background:var(--bg-panel); border:1px solid ${oe.justKOd ? 'rgba(16,185,129,0.6)' : (oe.isDirect ? 'rgba(59,130,246,0.55)' : 'var(--border)')}; font-size:0.74rem; text-align:left;">
                    <div style="display:flex; justify-content:space-between; gap:6px; flex-wrap:wrap;">
                      <strong>${oe.isDirect ? "🎯 Trực diện" : `🌊 Lan (${oe.splashPct}%)`} • #${oe.oppIdx + 1} ${oe.oppTag.name}</strong>
                      <span style="font-weight:800; color:${oe.bestMult >= 4 ? '#f43f5e' : oe.bestMult >= 2 ? 'var(--green)' : 'var(--text)'};">
                        -${oe.dmg} HP (x${oe.bestMult})${oe.secDmg > 0 ? ` [${oe.mainDmg}+${oe.secDmg}]` : ""}
                      </span>
                    </div>
                    <div style="font-size:0.7rem; color:var(--muted); margin-top:2px;">
                      Máu địch: <strong>${oe.hpBefore} → ${oe.hpAfter}/${oe.oppMaxHp} HP</strong>
                      ${oe.justKOd ? `<strong style="color:var(--green);"> 💀 HẠ GỤC!${oe.overkill > 0 ? ` (Overkill +${oe.overkill} HP)` : ""}</strong>` : ""}
                    </div>
                  </div>
                `).join("") : `<div style="font-size:0.75rem; color:#ef4444;">Không gây được sát thương (Thẻ bạn bị hạ trước khi ra chiêu!)</div>`}
              </div>
            </div>
          </div>
        `;
      }).join("")}
    </div>

    <div class="panel">
      <h3 style="font-size:1.05rem; font-weight:800; margin-bottom:12px;">📋 Phân Tích Chi Tiết Đội Hình Của Bạn Theo 12 Quy Tắc Tính Thêm Điểm</h3>
      <div class="score-guide-grid">
        ${rulesEval.map(r => `
          <div class="rule-eval-card ${r.status}">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
              <strong style="font-size:0.86rem;">#${r.num}. ${r.title}</strong>
              <span class="code-chip">${r.status === "pass" ? "✅ Tối ưu" : r.status === "warn" ? "⚠️ Khá" : "❌ Cần sửa"} (${r.pts}/${r.maxPts}đ)</span>
            </div>
            <div>${r.detail}</div>
            <div style="color:var(--muted); font-size:0.77rem;"><strong>💡 Gợi ý:</strong> ${r.advice}</div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
  if (typeof isEn === "function" && isEn() && typeof translateDynamicContainerToEn === "function") {
    translateDynamicContainerToEn(cbEvaluationArea);
  }
}
