// Auto-synced from trainer_and_tag_battles.json — safe to load offline via file:/// without CORS
window.MEZASTAR_DATA = window.MEZASTAR_DATA || {};
window.MEZASTAR_DATA.BATTLES = {
  "game": "Pokémon Mezastar (English / International)",
  "total_encounters": 24,
  "battle_score_mechanics": {
    "general_rules": "1. Bản chất thật sự của chế độ Special Tag Battle (2vs2) & Trainer Battle (1vs1):\n- Nhấn đồng thời 2 nút Trái + Phải ở màn hình tiêu đề khi hiện 'Special Mode' để vào đấu với các Huấn Luyện Viên NPC của từng mùa.\n- Trainer Battle (1 Máy — 4 vs 4): Đối đầu 1 NPC Trainer mang 4 Pokémon. Người chơi chuẩn bị đủ 4 thẻ (3 thẻ đặt trên 3 làn chính + 1 thẻ #4 xoay vòng chống Mệt 'Tired').\n- Special Tag Battle / Event Tag Battle (2 Máy — 6 vs 6): Hai máy cạnh nhau ghép thành 1 màn hình đôi khổng lồ, đối đầu CẶP 2 NPC TRAINER có tổng cộng 6 Pokémon (mỗi Trainer 3 Pokémon, ra sân từng cặp theo 3 Hiệp). Phía người chơi phối hợp đủ 2 máy gồm 6 Pokémon (Máy 1 đặt 3 thẻ + Máy 2 đặt 3 thẻ).\n\n2. Quy tắc Giới hạn Mùa Thẻ (Season Pool Rule):\n- Ở mùa nào thì đội hình đối thủ và kho thẻ lựa chọn của người chơi CHỈ sử dụng các thẻ Pokémon đã phát hành từ mùa đó trở về trước (ví dụ đấu Galaxy Version 1 chỉ dùng thẻ Stardust V1–V4 và Galaxy V1).\n\n3. Cơ chế cốt lõi: Đua chỉ số Tốc độ (SPD) để Giành Lượt Đánh Trước (Thanh Xanh vs Thanh Đỏ):\n- Đầu mỗi hiệp, máy thùng so sánh trực tiếp chỉ số SPD (Speed in trên mặt sau thẻ) của Pokémon bạn đẩy lên với SPD của Pokémon đối thủ đang đứng sân:\n  • SPD phe ta > SPD đối thủ (Thanh Chia Màu Xanh): Phe ta GIÀNH QUYỀN ĐÁNH TRƯỚC! Nếu chọn đúng chiêu khắc hệ x2/x4 và dừng Roulette tốt, bạn sẽ hạ gục ngay Pokémon địch TRƯỚC KHI nó kịp ra chiêu (bảo toàn 100% máu, đối thủ mất lượt).\n  • SPD phe ta < SPD đối thủ (Thanh Chia Màu Đỏ): Đối thủ cướp lượt đánh trước! Nếu không nổ may mắn 'First Attack Chance!', Boss của Trainer sẽ tung chiêu trước gây mất máu nặng hoặc hạ gục (Faint) thẻ của bạn trước khi bạn kịp đánh.\n- Lưu ý trạng thái Mệt (Tired): Thẻ vừa tấn công ở hiệp trước sẽ bị 'Tired' ở hiệp kế tiếp (tụt mạnh SPD và khóa vòng quay Roulette). Do đó ở Special Tag Battle (3 hiệp), Máy 1 và Máy 2 phải phân bổ 3 cặp thẻ tươi khỏe lần lượt cho Hiệp 1 -> Hiệp 2 -> Hiệp 3!",
    "scoring_components": [
      {
        "name": "Đua Tốc Độ (SPD) Giành Lượt Đánh Trước & Xoay Vòng Chống Mệt (Tired)",
        "points_or_rule": "Chỉ số SPD quyết định trực tiếp phe nào ra đòn trước (Thanh Xanh = đánh trước; Thanh Đỏ = bị đánh trước). Pokémon vừa đánh lượt trước sẽ bị Tired làm tụt SPD nghiêm trọng.",
        "strategy_tip": "Ưu tiên số 1 khi xếp đội là chọn Pokémon vừa khắc hệ vừa có SPD CAO HƠN SPD của mục tiêu ở từng hiệp (Hiệp 1, Hiệp 2, Hiệp 3) để luôn giữ Thanh Xanh, hạ địch trước khi chúng kịp phản đòn và tuyệt đối không đẩy lại thẻ đang Tired."
      },
      {
        "name": "Khắc Hệ Tuyệt Đối (Super Effective x2 / x4) Từng Cặp Mục Tiêu",
        "points_or_rule": "Đánh trúng điểm yếu hệ (x2 và đặc biệt là x4) nhân mạnh sát thương để kết liễu gọn từng cặp Pokémon của Trainer chỉ trong 1 lượt, đồng thời cộng lớn vào điểm kỹ thuật.",
        "strategy_tip": "Ở 2vs2 (6 vs 6), phân công rõ Máy 1 nhắm mục tiêu bên trái, Máy 2 nhắm mục tiêu bên phải sao cho cả 6 Pokémon đối thủ đều bị đánh Super Effective 100%."
      },
      {
        "name": "Hệ Số Thưởng Handicap Tổng PokéEne (PE Thấp Điểm Nhân Cao)",
        "points_or_rule": "Khi đua Top bảng xếp hạng (Battle Score Cup), đội hình 3★–4★ có tổng PE vừa phải (~255–325 PE/máy) nhận hệ số nhân điểm ẩn cao hơn đội full 6★ PE 550+.",
        "strategy_tip": "Nếu mục tiêu là Thắng Chắc & Dễ Chơi: dùng Cấu hình 1 (5★–6★ SPD cao vượt tốc tuyệt đối). Nếu mục tiêu là Đua Top Điểm Số săn thẻ Gold: dùng Cấu hình 2 (3★–4★ Tốc độ cao + 1 thẻ Gimmick) nhưng vẫn phải giữ SPD cao chứ không mang thẻ chậm!"
      },
      {
        "name": "Tổng Sát Thương, Hạ Gục Trọn Vẹn (4/4 hoặc 6/6) & Overkill",
        "points_or_rule": "Hạ gục sạch toàn bộ đội hình Trainer và dồn sát thương vượt ngưỡng máu cuối (Overkill) vào con Át chủ bài (Ace) mang lại lượng điểm gốc cao nhất.",
        "strategy_tip": "Xếp thẻ có Gimmick mạnh nhất (Gigantamax, Dynamax, Z-Move, Mega, Double Move) vào Hiệp 3 để dứt điểm Overkill cặp Át chủ bài cuối cùng của đối thủ."
      },
      {
        "name": "Bảo Toàn Lượng Máu & Không Để Gục Thẻ Nào (Zero Faints / Remaining HP)",
        "points_or_rule": "Kết thúc trận với 0 Pokémon bị hạ gục (0 Faint) và cây máu còn đầy giúp nhận tối đa điểm thưởng sinh tồn cuối trận.",
        "strategy_tip": "Nếu gặp Át chủ bài đối thủ có SPD cực cao (như Pikachu G-Max SPD 145 khó vượt tốc bằng thẻ thường), bắt buộc chọn Pokémon KHÁNG hoặc MIỄN NHIỄM (x0) hệ chiêu của nó (ví dụ hệ Đất miễn nhiễm Điện x0) để không mất máu dù đánh sau!"
      },
      {
        "name": "Cướp Lượt Khẩn Cấp (First Attack Chance!)",
        "points_or_rule": "Khi thẻ của bạn có SPD thấp hơn đối thủ (hiện Thanh Đỏ), máy có xác suất kích hoạt 'First Attack Chance!' cho phép nhấp nút lật ngược thành Thanh Xanh.",
        "strategy_tip": "Ở Cấu hình Low-PE (thẻ 3★–4★ có trần SPD thấp hơn Boss 6★), ngay khi thấy Thanh Đỏ hiện thông báo First Attack Chance, cả 2 người chơi phải nhấp đồng thời 2 nút thật nhanh để cướp lại quyền đánh trước."
      },
      {
        "name": "Kích Hoạt Gimmick Chính (Gigantamax / Dynamax / Mega / Z-Move)",
        "points_or_rule": "Bật thành công cơ chế lớn cộng điểm thưởng Gimmick cố định và tăng vọt uy lực chiêu thức để xuyên thủng máu trâu của Ace đối thủ.",
        "strategy_tip": "Mỗi máy (cả Máy 1 lẫn Máy 2) phải cài ít nhất 1 thẻ sở hữu Gimmick chính. Đeo thêm Dynamax Band nếu giải đấu cho phép để đạt tỷ lệ kích hoạt 100%."
      },
      {
        "name": "Đòn Đánh Liên Hoàn (Double Move, Chain Attack & Tag Move)",
        "points_or_rule": "Cho phép tung 2–3 đòn đánh liên tiếp ngay trong cùng 1 hiệp mà không tốn thêm lượt đấu.",
        "strategy_tip": "Rất lợi hại ở chế độ 2vs2 chỉ có 3 hiệp chính: giúp 1 máy vừa dứt điểm mục tiêu của mình vừa đánh lan phụ sát thương sang mục tiêu của máy bên cạnh."
      },
      {
        "name": "Phối Hợp Vòng Quay Đôi & Tổng Tấn Công 6 Pokémon (Everyone Attack!)",
        "points_or_rule": "Ở Special Tag Battle, vòng quay Attack Roulette tự động lấy CON SỐ CAO HƠN giữa 2 người chơi. Hiệp cuối có thể nổ 'Everyone Attack!' để cả 6 Pokémon cùng lao lên.",
        "strategy_tip": "Chỉ cần 1 trong 2 người chơi canh chuẩn ô Đỏ 70+ là cả đội được hưởng sát thương tối đa. Khi hiện 'Everyone Attack!', cả 2 đẩy đồng loạt cả 6 thẻ lên hết cỡ và nhấp nút liên hoàn."
      },
      {
        "name": "Chuẩn Xác Attack Roulette & Nhịp Bấm Z-Move ('2 Giây Vàng')",
        "points_or_rule": "Dừng Roulette trúng ô số đỏ lớn nhất và bấm nhấp nút đúng nhịp quyết định trực tiếp việc có One-Shot được Pokémon của Star Trainer hay không.",
        "strategy_tip": "Khi tung Z-Move, chờ dòng chữ 'Ready~Go!' vừa tắt khoảng 1.5–2 giây rồi mới bấm dồn đều tay để đạt mốc lực công 77+."
      },
      {
        "name": "Kiểm Soát Nhịp Hiệp Đấu (Turn Pacing)",
        "points_or_rule": "Hoàn thành trận đấu gọn trong giới hạn hiệp chuẩn giúp cộng điểm hiệu suất, đồng thời vẫn phải đủ nhịp để kịp bật Gimmick.",
        "strategy_tip": "Hiệp 1 và Hiệp 2 ưu tiên tốc độ dọn sạch 4 Pokémon đầu, dành trọn Hiệp 3 cho pha bùng nổ Gimmick + Overkill vào cặp Boss khóa đuôi."
      },
      {
        "name": "Vé Hỗ Trợ Support Pokémon & Quy Đổi Star Points",
        "points_or_rule": "Vé Support cộng buff công (⤴) hoặc gọi đòn đánh phụ; cứ mỗi 10.000 Battle Score sẽ tích lũy thêm Star Points trên Trainer ID.",
        "strategy_tip": "Luôn quét vé Support Pokémon trước trận (nếu giải cho phép) và tập trung tối đa vào việc vượt SPD + khắc hệ vì điểm xếp hạng tính 100% trong pha chiến đấu."
      }
    ]
  },
  "encounters": [
    {
      "battle_id": "B-01",
      "season": "Stardust Version 1",
      "mode": "Trainer Battle",
      "is_2v2": false,
      "opponent_name": "Star Trainer Takeru",
      "event_or_rank": "Special Mode / Star Trainer (Stardust Version 1)",
      "reward_info": "Bonus Catch Time sau trận; tích lũy huy hiệu & Star Points trên Trainer ID",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Raichu",
          "form": null,
          "types": [
            "Electric"
          ],
          "move_type": "Electric",
          "spd": 84,
          "role": "Hiệp 1 • Mở màn (1-1-043)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/26.png",
          "weak_4x": [],
          "weak_2x": [
            "Ground"
          ],
          "resists": [
            "Electric",
            "Flying",
            "Steel"
          ],
          "immunities": []
        },
        {
          "slot": 2,
          "name": "Vaporeon",
          "form": null,
          "types": [
            "Water"
          ],
          "move_type": "Water",
          "spd": 62,
          "role": "Hiệp 2 • Máu trâu (1-1-011)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/134.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Grass"
          ],
          "resists": [
            "Fire",
            "Water",
            "Ice",
            "Steel"
          ],
          "immunities": []
        },
        {
          "slot": 3,
          "name": "Dragapult",
          "form": null,
          "types": [
            "Dragon",
            "Ghost"
          ],
          "move_type": "Dragon / Ghost",
          "spd": 127,
          "role": "Hiệp 3 • Tốc độ cao",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/887.png",
          "weak_4x": [],
          "weak_2x": [
            "Ice",
            "Ghost",
            "Dragon",
            "Dark",
            "Fairy"
          ],
          "resists": [
            "Fire",
            "Water",
            "Electric",
            "Grass",
            "Poison",
            "Bug"
          ],
          "immunities": [
            "Normal",
            "Fighting"
          ]
        },
        {
          "slot": 4,
          "name": "Charizard",
          "form": "Mega Charizard X",
          "types": [
            "Fire",
            "Dragon"
          ],
          "move_type": "Fire",
          "spd": 105,
          "role": "Át chủ bài • Mega Evolution (1-1-009)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10034.png",
          "weak_4x": [],
          "weak_2x": [
            "Ground",
            "Rock",
            "Dragon"
          ],
          "resists": [
            "Fire",
            "Electric",
            "Grass",
            "Bug",
            "Steel"
          ],
          "immunities": []
        }
      ],
      "opponent_analysis": "Đội hình 4 Pokémon (chỉ dùng thẻ từ Stardust Version 1 trở về trước): #1 Raichu [SPD 84 • Electric — sợ x2 Ground]; #2 Vaporeon [SPD 62 • Water — sợ x2 Electric, Grass]; #3 Dragapult [SPD 127 • Dragon/Ghost — sợ x2 Ice, Ghost, Dragon]; #4 Charizard (Mega Charizard X) [SPD 105 • Fire/Dragon — sợ x2 Ground, Rock, Dragon].",
      "recommended_attack_types": [
        {
          "type": "Ground",
          "type_vi": "Đất",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.5,
          "targets_hit": [
            "Raichu (x2)",
            "Charizard (x2)"
          ]
        },
        {
          "type": "Dragon",
          "type_vi": "Rồng",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.5,
          "targets_hit": [
            "Dragapult (x2)",
            "Charizard (x2)"
          ]
        },
        {
          "type": "Rock",
          "type_vi": "Đá",
          "hit_count": 1,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.25,
          "targets_hit": [
            "Charizard (x2)"
          ]
        },
        {
          "type": "Ghost",
          "type_vi": "Ma",
          "hit_count": 1,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.25,
          "targets_hit": [
            "Dragapult (x2)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Stardust Version 1. Hệ ưu tiên: Ground (Đất — khắc 2/4), Dragon (Rồng — khắc 2/4), Rock (Đá — khắc 1/4). Ghép trực tiếp 4 Slot theo từng hiệp để SPD phe ta cao hơn SPD từng Pokémon của Trainer (giành Thanh Xanh đánh trước) và luân phiên tránh Tired.",
      "optimal_power_team": [
        {
          "code": "1-1-018",
          "name": "Rhyperior",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ground",
            "Rock"
          ],
          "move_name": "Earthquake",
          "move_type": "Ground",
          "special_mechanic": "Z-Move (Tectonic Rage)",
          "poke_energy": 110,
          "hp": 155,
          "speed": 39,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/464.png",
          "assigned_target": "#1 Raichu (x2)",
          "assigned_target_spd": 84,
          "spd_diff": -45,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Miễn nhiễm x0 đòn của Raichu (SPD 39 vs 84)",
          "counters_targets": [
            "Raichu (x2)",
            "Charizard (x2)"
          ],
          "se_target_indices": [
            0,
            3
          ],
          "defense_note": "Miễn nhiễm đòn Raichu (x0)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Raichu)"
        },
        {
          "code": "1-1-007",
          "name": "Miraidon",
          "form": "Ultimate Mode",
          "season": "Stardust Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Electric",
            "Dragon"
          ],
          "move_name": "Electro Drift",
          "move_type": "Electric",
          "special_mechanic": "None",
          "poke_energy": 162,
          "hp": 172,
          "speed": 150,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1008.png",
          "assigned_target": "#2 Vaporeon (x2)",
          "assigned_target_spd": 62,
          "spd_diff": 88,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+88 SPD so với Vaporeon SPD 62)",
          "counters_targets": [
            "Vaporeon (x2)"
          ],
          "se_target_indices": [
            1
          ],
          "defense_note": "Kháng đòn Vaporeon (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Vaporeon)"
        },
        {
          "code": "1-1-020",
          "name": "Flygon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ground",
            "Dragon"
          ],
          "move_name": "Earthquake",
          "move_type": "Ground",
          "special_mechanic": "Dynamax",
          "poke_energy": 114,
          "hp": 132,
          "speed": 99,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
          "assigned_target": "#4 Charizard (x2)",
          "assigned_target_spd": 105,
          "spd_diff": -6,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Charizard + Bấm First Attack (99 vs 105)",
          "counters_targets": [
            "Raichu (x2)",
            "Charizard (x2)"
          ],
          "se_target_indices": [
            0,
            3
          ],
          "defense_note": "Kháng đòn Charizard (x0.5)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Charizard)"
        },
        {
          "code": "1-1-024",
          "name": "Obstagoon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Dark",
            "Normal"
          ],
          "move_name": "Throat Chop",
          "move_type": "Dark",
          "special_mechanic": "None",
          "poke_energy": 112,
          "hp": 141,
          "speed": 92,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/862.png",
          "assigned_target": "#3 Dragapult (x2)",
          "assigned_target_spd": 127,
          "spd_diff": -35,
          "outspeeds_target": false,
          "spd_verdict": "🟧 Kém 35 SPD vs Dragapult (127) → Bấm First Attack Chance!",
          "counters_targets": [
            "Dragapult (x2)"
          ],
          "se_target_indices": [
            2
          ],
          "defense_note": "Nhận sát thương thường từ Dragapult (x1)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Dragapult)"
        }
      ],
      "optimal_partner_2v2_team": [],
      "optimal_low_pe_score_team": [
        {
          "code": "1-1-056",
          "name": "Mudsdale",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Ground"
          ],
          "move_name": "Stomping Tantrum",
          "move_type": "Ground",
          "special_mechanic": "None",
          "poke_energy": 90,
          "hp": 124,
          "speed": 31,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/750.png",
          "assigned_target": "#1 Raichu (x2)",
          "assigned_target_spd": 84,
          "spd_diff": -53,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Miễn nhiễm x0 đòn của Raichu (SPD 31 vs 84)",
          "counters_targets": [
            "Raichu (x2)",
            "Charizard (x2)"
          ],
          "se_target_indices": [
            0,
            3
          ],
          "defense_note": "Miễn nhiễm đòn Raichu (x0)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Raichu)"
        },
        {
          "code": "1-1-019",
          "name": "Pikachu",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Electric"
          ],
          "move_name": "Thunderbolt",
          "move_type": "Electric",
          "special_mechanic": "Dynamax",
          "poke_energy": 96,
          "hp": 113,
          "speed": 114,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
          "assigned_target": "#2 Vaporeon (x2)",
          "assigned_target_spd": 62,
          "spd_diff": 52,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+52 SPD so với Vaporeon SPD 62)",
          "counters_targets": [
            "Vaporeon (x2)"
          ],
          "se_target_indices": [
            1
          ],
          "defense_note": "Nhận sát thương thường từ Vaporeon (x1)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Vaporeon)"
        },
        {
          "code": "1-1-020",
          "name": "Flygon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ground",
            "Dragon"
          ],
          "move_name": "Earthquake",
          "move_type": "Ground",
          "special_mechanic": "Dynamax",
          "poke_energy": 114,
          "hp": 132,
          "speed": 99,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
          "assigned_target": "#4 Charizard (x2)",
          "assigned_target_spd": 105,
          "spd_diff": -6,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Charizard + Bấm First Attack (99 vs 105)",
          "counters_targets": [
            "Raichu (x2)",
            "Charizard (x2)"
          ],
          "se_target_indices": [
            0,
            3
          ],
          "defense_note": "Kháng đòn Charizard (x0.5)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Charizard)"
        },
        {
          "code": "1-1-050",
          "name": "Weavile",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Dark",
            "Ice"
          ],
          "move_name": "Night Slash",
          "move_type": "Dark",
          "special_mechanic": "None",
          "poke_energy": 90,
          "hp": 98,
          "speed": 97,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/461.png",
          "assigned_target": "#3 Dragapult (x2)",
          "assigned_target_spd": 127,
          "spd_diff": -30,
          "outspeeds_target": false,
          "spd_verdict": "🟧 Kém 30 SPD vs Dragapult (127) → Bấm First Attack Chance!",
          "counters_targets": [
            "Dragapult (x2)"
          ],
          "se_target_indices": [
            2
          ],
          "defense_note": "Nhận sát thương thường từ Dragapult (x1)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Dragapult)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [],
      "power_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 1,
        "safe_defense_count": 3,
        "team_total": 4,
        "avg_speed": 95,
        "avg_opp_speed": 94,
        "gimmick_users": [
          "Rhyperior (Z-Move (Tectonic Rage))",
          "Flygon (Dynamax)"
        ],
        "total_pe": 498,
        "machine1_pe": 386,
        "machine2_pe": 0
      },
      "low_pe_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 1,
        "safe_defense_count": 3,
        "team_total": 4,
        "avg_speed": 85,
        "avg_opp_speed": 94,
        "gimmick_users": [
          "Pikachu (Dynamax)",
          "Flygon (Dynamax)"
        ],
        "total_pe": 390,
        "machine1_pe": 300,
        "machine2_pe": 0
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (4 thẻ, SPD TB 95 vs địch 94): Vượt tốc đánh trước 1/4 mục tiêu, khắc hệ 4/4 và dùng Slot #3 bật Gimmick kết liễu Ace!\n• Chiến lược 2 — Đua Top Low-PE Handicap (3 thẻ chính 300 PE, SPD TB 85): Vượt tốc 1/4 mục tiêu, giữ 0 Faint và ăn trọn thưởng Handicap PE thấp!"
    },
    {
      "battle_id": "B-02",
      "season": "Stardust Version 1",
      "mode": "Special Tag Battle (2vs2)",
      "is_2v2": true,
      "opponent_name": "Star Trainers Prince & Champ (Event Tag Battle SV1)",
      "event_or_rank": "Special Mode 2vs2 Tag Battle (Stardust Version 1 — 6 vs 6)",
      "reward_info": "Bonus Catch Time cho cả 2 máy & điểm sự kiện Tag Battle",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Eevee",
          "form": "Team Prince",
          "types": [
            "Normal"
          ],
          "move_type": "Normal",
          "spd": 44,
          "role": "Hiệp 1 (Trái) • Prince (1-1-044)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png",
          "weak_4x": [],
          "weak_2x": [
            "Fighting"
          ],
          "resists": [],
          "immunities": [
            "Ghost"
          ]
        },
        {
          "slot": 2,
          "name": "Weavile",
          "form": "Team Champ",
          "types": [
            "Dark",
            "Ice"
          ],
          "move_type": "Dark",
          "spd": 97,
          "role": "Hiệp 1 (Phải) • Champ (1-1-050)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/461.png",
          "weak_4x": [
            "Fighting"
          ],
          "weak_2x": [
            "Fire",
            "Bug",
            "Rock",
            "Steel",
            "Fairy"
          ],
          "resists": [
            "Ice",
            "Ghost",
            "Dark"
          ],
          "immunities": [
            "Psychic"
          ]
        },
        {
          "slot": 3,
          "name": "Pikachu",
          "form": "Team Prince",
          "types": [
            "Electric"
          ],
          "move_type": "Electric",
          "spd": 114,
          "role": "Hiệp 2 (Trái) • Dynamax (1-1-019)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
          "weak_4x": [],
          "weak_2x": [
            "Ground"
          ],
          "resists": [
            "Electric",
            "Flying",
            "Steel"
          ],
          "immunities": []
        },
        {
          "slot": 4,
          "name": "Cinderace",
          "form": "Team Champ",
          "types": [
            "Fire"
          ],
          "move_type": "Fire",
          "spd": 109,
          "role": "Hiệp 2 (Phải) • Pyro Ball (1-1-022)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/815.png",
          "weak_4x": [],
          "weak_2x": [
            "Water",
            "Ground",
            "Rock"
          ],
          "resists": [
            "Fire",
            "Grass",
            "Ice",
            "Bug",
            "Steel",
            "Fairy"
          ],
          "immunities": []
        },
        {
          "slot": 5,
          "name": "Mew",
          "form": "Team Prince Ace",
          "types": [
            "Psychic"
          ],
          "move_type": "Psychic",
          "spd": 109,
          "role": "Hiệp 3 (Trái) • 6★ Ace (1-1-002)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/151.png",
          "weak_4x": [],
          "weak_2x": [
            "Bug",
            "Ghost",
            "Dark"
          ],
          "resists": [
            "Fighting",
            "Psychic"
          ],
          "immunities": []
        },
        {
          "slot": 6,
          "name": "Tyranitar",
          "form": "Team Champ Ace",
          "types": [
            "Rock",
            "Dark"
          ],
          "move_type": "Rock",
          "spd": 69,
          "role": "Hiệp 3 (Phải) • 6★ Dynamax Ace (1-1-005)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/248.png",
          "weak_4x": [
            "Fighting"
          ],
          "weak_2x": [
            "Water",
            "Grass",
            "Ground",
            "Bug",
            "Steel",
            "Fairy"
          ],
          "resists": [
            "Normal",
            "Fire",
            "Poison",
            "Flying",
            "Ghost",
            "Dark"
          ],
          "immunities": [
            "Psychic"
          ]
        }
      ],
      "opponent_analysis": "Đội hình 6 Pokémon (chỉ dùng thẻ từ Stardust Version 1 trở về trước): #1 Eevee (Team Prince) [SPD 44 • Normal — sợ x2 Fighting]; #2 Weavile (Team Champ) [SPD 97 • Dark/Ice — sợ x4 Fighting]; #3 Pikachu (Team Prince) [SPD 114 • Electric — sợ x2 Ground]; #4 Cinderace (Team Champ) [SPD 109 • Fire — sợ x2 Water, Ground, Rock]; #5 Mew (Team Prince Ace) [SPD 109 • Psychic — sợ x2 Bug, Ghost, Dark]; #6 Tyranitar (Team Champ Ace) [SPD 69 • Rock/Dark — sợ x4 Fighting].",
      "recommended_attack_types": [
        {
          "type": "Fighting",
          "type_vi": "Giác Đấu",
          "hit_count": 3,
          "x4_count": 2,
          "blocked_count": 1,
          "avg_mult": 2.08,
          "targets_hit": [
            "Eevee (x2)",
            "Weavile (x4)",
            "Tyranitar (x4)"
          ]
        },
        {
          "type": "Ground",
          "type_vi": "Đất",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.5,
          "targets_hit": [
            "Pikachu (x2)",
            "Cinderace (x2)",
            "Tyranitar (x2)"
          ]
        },
        {
          "type": "Bug",
          "type_vi": "Bọ",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.42,
          "targets_hit": [
            "Weavile (x2)",
            "Mew (x2)",
            "Tyranitar (x2)"
          ]
        },
        {
          "type": "Water",
          "type_vi": "Nước",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.33,
          "targets_hit": [
            "Cinderace (x2)",
            "Tyranitar (x2)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Stardust Version 1. Hệ ưu tiên: Fighting (Giác Đấu — khắc 3/6), Ground (Đất — khắc 3/6), Bug (Bọ — khắc 3/6). Xếp 3 cặp thẻ trên Máy 1 + Máy 2 tương ứng với Hiệp 1 (#1–#2) -> Hiệp 2 (#3–#4) -> Hiệp 3 (#5–#6) sao cho SPD từng thẻ vượt SPD mục tiêu đối diện để giành Thanh Xanh đánh trước!",
      "optimal_power_team": [
        {
          "code": "R-1-2",
          "name": "Lucario",
          "form": null,
          "season": "Stardust Series (Regular Special)",
          "stars": null,
          "grade_category": "Regular Special",
          "types": [
            "Fighting",
            "Steel"
          ],
          "move_name": "Focus Blast",
          "move_type": "Fighting",
          "special_mechanic": "Dynamax",
          "poke_energy": 102,
          "hp": 110,
          "speed": 80,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png",
          "assigned_target": "#1 Eevee (x2)",
          "assigned_target_spd": 44,
          "spd_diff": 36,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+36 SPD so với Eevee SPD 44)",
          "counters_targets": [
            "Eevee (x2)",
            "Weavile (x4)",
            "Tyranitar (x4)"
          ],
          "se_target_indices": [
            0,
            1,
            5
          ],
          "defense_note": "Kháng đòn Eevee (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Eevee)"
        },
        {
          "code": "1-1-020",
          "name": "Flygon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ground",
            "Dragon"
          ],
          "move_name": "Earthquake",
          "move_type": "Ground",
          "special_mechanic": "Dynamax",
          "poke_energy": 114,
          "hp": 132,
          "speed": 99,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
          "assigned_target": "#3 Pikachu (x2)",
          "assigned_target_spd": 114,
          "spd_diff": -15,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Miễn nhiễm x0 đòn của Pikachu (SPD 99 vs 114)",
          "counters_targets": [
            "Pikachu (x2)",
            "Cinderace (x2)",
            "Tyranitar (x2)"
          ],
          "se_target_indices": [
            2,
            3,
            5
          ],
          "defense_note": "Miễn nhiễm đòn Pikachu (x0)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #3 Pikachu)"
        },
        {
          "code": "1-1-016",
          "name": "Gengar",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ghost",
            "Poison"
          ],
          "move_name": "Shadow Ball",
          "move_type": "Ghost",
          "special_mechanic": "Mega Evolution (Mega Gengar)",
          "poke_energy": 108,
          "hp": 111,
          "speed": 106,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png",
          "assigned_target": "#5 Mew (x2)",
          "assigned_target_spd": 109,
          "spd_diff": -3,
          "outspeeds_target": false,
          "spd_verdict": "🟧 Kém 3 SPD vs Mew (109) → Bấm First Attack Chance!",
          "counters_targets": [
            "Mew (x2)"
          ],
          "se_target_indices": [
            4
          ],
          "defense_note": "Hạ Mew trước khi địch đánh (nhận x2)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #5 Mew)"
        }
      ],
      "optimal_partner_2v2_team": [
        {
          "code": "1-1-003",
          "name": "Zacian",
          "form": "Crowned Sword",
          "season": "Stardust Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fairy",
            "Steel"
          ],
          "move_name": "Behemoth Blade",
          "move_type": "Steel",
          "special_mechanic": "None",
          "poke_energy": 162,
          "hp": 152,
          "speed": 153,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10188.png",
          "assigned_target": "#2 Weavile (x2)",
          "assigned_target_spd": 97,
          "spd_diff": 56,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+56 SPD so với Weavile SPD 97)",
          "counters_targets": [
            "Weavile (x2)",
            "Tyranitar (x2)"
          ],
          "se_target_indices": [
            1,
            5
          ],
          "defense_note": "Kháng đòn Weavile (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #2 Weavile)"
        },
        {
          "code": "1-1-023",
          "name": "Inteleon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Water"
          ],
          "move_name": "Snipe Shot",
          "move_type": "Water",
          "special_mechanic": "None",
          "poke_energy": 108,
          "hp": 115,
          "speed": 110,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/818.png",
          "assigned_target": "#4 Cinderace (x2)",
          "assigned_target_spd": 109,
          "spd_diff": 1,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+1 SPD so với Cinderace SPD 109)",
          "counters_targets": [
            "Cinderace (x2)",
            "Tyranitar (x2)"
          ],
          "se_target_indices": [
            3,
            5
          ],
          "defense_note": "Kháng đòn Cinderace (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #4 Cinderace)"
        },
        {
          "code": "1-1-006",
          "name": "Metagross",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Steel",
            "Psychic"
          ],
          "move_name": "Meteor Mash",
          "move_type": "Steel",
          "special_mechanic": "Dynamax",
          "poke_energy": 144,
          "hp": 147,
          "speed": 79,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/376.png",
          "assigned_target": "#6 Tyranitar (x2)",
          "assigned_target_spd": 69,
          "spd_diff": 10,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+10 SPD so với Tyranitar SPD 69)",
          "counters_targets": [
            "Weavile (x2)",
            "Tyranitar (x2)"
          ],
          "se_target_indices": [
            1,
            5
          ],
          "defense_note": "Kháng đòn Tyranitar (x0.5)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #6 Tyranitar)"
        }
      ],
      "optimal_low_pe_score_team": [
        {
          "code": "1-1-025",
          "name": "Keldeo",
          "form": "Ordinary Form",
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Water",
            "Fighting"
          ],
          "move_name": "Sacred Sword",
          "move_type": "Fighting",
          "special_mechanic": "None",
          "poke_energy": 122,
          "hp": 139,
          "speed": 104,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/647.png",
          "assigned_target": "#1 Eevee (x2)",
          "assigned_target_spd": 44,
          "spd_diff": 60,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+60 SPD so với Eevee SPD 44)",
          "counters_targets": [
            "Eevee (x2)",
            "Weavile (x4)",
            "Tyranitar (x4)"
          ],
          "se_target_indices": [
            0,
            1,
            5
          ],
          "defense_note": "Nhận sát thương thường từ Eevee (x1)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Eevee)"
        },
        {
          "code": "1-1-056",
          "name": "Mudsdale",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Ground"
          ],
          "move_name": "Stomping Tantrum",
          "move_type": "Ground",
          "special_mechanic": "None",
          "poke_energy": 90,
          "hp": 124,
          "speed": 31,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/750.png",
          "assigned_target": "#3 Pikachu (x2)",
          "assigned_target_spd": 114,
          "spd_diff": -83,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Miễn nhiễm x0 đòn của Pikachu (SPD 31 vs 114)",
          "counters_targets": [
            "Pikachu (x2)",
            "Cinderace (x2)",
            "Tyranitar (x2)"
          ],
          "se_target_indices": [
            2,
            3,
            5
          ],
          "defense_note": "Miễn nhiễm đòn Pikachu (x0)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #3 Pikachu)"
        },
        {
          "code": "1-1-016",
          "name": "Gengar",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ghost",
            "Poison"
          ],
          "move_name": "Shadow Ball",
          "move_type": "Ghost",
          "special_mechanic": "Mega Evolution (Mega Gengar)",
          "poke_energy": 108,
          "hp": 111,
          "speed": 106,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png",
          "assigned_target": "#5 Mew (x2)",
          "assigned_target_spd": 109,
          "spd_diff": -3,
          "outspeeds_target": false,
          "spd_verdict": "🟧 Kém 3 SPD vs Mew (109) → Bấm First Attack Chance!",
          "counters_targets": [
            "Mew (x2)"
          ],
          "se_target_indices": [
            4
          ],
          "defense_note": "Hạ Mew trước khi địch đánh (nhận x2)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #5 Mew)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [
        {
          "code": "R-1-2",
          "name": "Lucario",
          "form": null,
          "season": "Stardust Series (Regular Special)",
          "stars": null,
          "grade_category": "Regular Special",
          "types": [
            "Fighting",
            "Steel"
          ],
          "move_name": "Focus Blast",
          "move_type": "Fighting",
          "special_mechanic": "Dynamax",
          "poke_energy": 102,
          "hp": 110,
          "speed": 80,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png",
          "assigned_target": "#2 Weavile (x4)",
          "assigned_target_spd": 97,
          "spd_diff": -17,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Weavile + Bấm First Attack (80 vs 97)",
          "counters_targets": [
            "Eevee (x2)",
            "Weavile (x4)",
            "Tyranitar (x4)"
          ],
          "se_target_indices": [
            0,
            1,
            5
          ],
          "defense_note": "Kháng đòn Weavile (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #2 Weavile)"
        },
        {
          "code": "1-1-040",
          "name": "Inteleon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Water"
          ],
          "move_name": "Dive",
          "move_type": "Water",
          "special_mechanic": "None",
          "poke_energy": 90,
          "hp": 96,
          "speed": 91,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/818.png",
          "assigned_target": "#4 Cinderace (x2)",
          "assigned_target_spd": 109,
          "spd_diff": -18,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Cinderace + Bấm First Attack (91 vs 109)",
          "counters_targets": [
            "Cinderace (x2)",
            "Tyranitar (x2)"
          ],
          "se_target_indices": [
            3,
            5
          ],
          "defense_note": "Kháng đòn Cinderace (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #4 Cinderace)"
        },
        {
          "code": "1-1-020",
          "name": "Flygon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ground",
            "Dragon"
          ],
          "move_name": "Earthquake",
          "move_type": "Ground",
          "special_mechanic": "Dynamax",
          "poke_energy": 114,
          "hp": 132,
          "speed": 99,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
          "assigned_target": "#6 Tyranitar (x2)",
          "assigned_target_spd": 69,
          "spd_diff": 30,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+30 SPD so với Tyranitar SPD 69)",
          "counters_targets": [
            "Pikachu (x2)",
            "Cinderace (x2)",
            "Tyranitar (x2)"
          ],
          "se_target_indices": [
            2,
            3,
            5
          ],
          "defense_note": "Kháng đòn Tyranitar (x0.5)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #6 Tyranitar)"
        }
      ],
      "power_compliance": {
        "covered_count": 6,
        "opponent_total": 6,
        "outspeed_count": 4,
        "safe_defense_count": 5,
        "team_total": 6,
        "avg_speed": 104,
        "avg_opp_speed": 90,
        "gimmick_users": [
          "Lucario (Dynamax)",
          "Flygon (Dynamax)",
          "Gengar (Mega Evolution (Mega Gengar))",
          "Metagross (Dynamax)"
        ],
        "total_pe": 738,
        "machine1_pe": 324,
        "machine2_pe": 414
      },
      "low_pe_compliance": {
        "covered_count": 6,
        "opponent_total": 6,
        "outspeed_count": 2,
        "safe_defense_count": 5,
        "team_total": 6,
        "avg_speed": 85,
        "avg_opp_speed": 90,
        "gimmick_users": [
          "Gengar (Mega Evolution (Mega Gengar))",
          "Lucario (Dynamax)",
          "Flygon (Dynamax)"
        ],
        "total_pe": 626,
        "machine1_pe": 320,
        "machine2_pe": 306
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (6 thẻ 2 máy, SPD TB 104 vs địch 90): Vượt tốc đánh trước 4/6 mục tiêu (5/6 an toàn tuyệt đối), khắc hệ 6/6!\n• Chiến lược 2 — Đua Top Low-PE Handicap (Máy 1: 320 PE • Máy 2: 306 PE, SPD TB 85): Tận dụng thẻ 3★–4★ tốc độ cao + Gimmick Hiệp 3 (Gengar (Mega Evolution (Mega Gengar)), Lucario (Dynamax), Flygon (Dynamax)) để vừa cướp lượt vừa nhân hệ số điểm cao!"
    },
    {
      "battle_id": "B-03",
      "season": "Stardust Version 2",
      "mode": "Trainer Battle",
      "is_2v2": false,
      "opponent_name": "Star Trainer Nagusa (Battle Score Cup)",
      "event_or_rank": "Battle Score Cup Tháng 9/2025 & Special Mode",
      "reward_info": "Thẻ Special 'Celebi' Silver (tham gia) & 'Celebi' Gold (Top điểm cao); Bonus Catch Time",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Sylveon",
          "form": null,
          "types": [
            "Fairy"
          ],
          "move_type": "Fairy",
          "spd": 62,
          "role": "Hiệp 1 • Mở màn (1-2-014)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/700.png",
          "weak_4x": [],
          "weak_2x": [
            "Poison",
            "Steel"
          ],
          "resists": [
            "Fighting",
            "Bug",
            "Dark"
          ],
          "immunities": [
            "Dragon"
          ]
        },
        {
          "slot": 2,
          "name": "Flygon",
          "form": null,
          "types": [
            "Ground",
            "Dragon"
          ],
          "move_type": "Dragon",
          "spd": 83,
          "role": "Hiệp 2 • Đội hình chính (1-2-056)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
          "weak_4x": [
            "Ice"
          ],
          "weak_2x": [
            "Dragon",
            "Fairy"
          ],
          "resists": [
            "Fire",
            "Poison",
            "Rock"
          ],
          "immunities": [
            "Electric"
          ]
        },
        {
          "slot": 3,
          "name": "Inteleon",
          "form": null,
          "types": [
            "Water"
          ],
          "move_type": "Water",
          "spd": 91,
          "role": "Hiệp 3 • Tốc độ (1-1-040)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/818.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Grass"
          ],
          "resists": [
            "Fire",
            "Water",
            "Ice",
            "Steel"
          ],
          "immunities": []
        },
        {
          "slot": 4,
          "name": "Pidgeot",
          "form": "Mega Pidgeot",
          "types": [
            "Normal",
            "Flying"
          ],
          "move_type": "Flying",
          "spd": 93,
          "role": "Át chủ bài • Mega Evolution (1-1-015)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10073.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Ice",
            "Rock"
          ],
          "resists": [
            "Grass",
            "Bug"
          ],
          "immunities": [
            "Ground",
            "Ghost"
          ]
        }
      ],
      "opponent_analysis": "Đội hình 4 Pokémon (chỉ dùng thẻ từ Stardust Version 2 trở về trước): #1 Sylveon [SPD 62 • Fairy — sợ x2 Poison, Steel]; #2 Flygon [SPD 83 • Ground/Dragon — sợ x4 Ice]; #3 Inteleon [SPD 91 • Water — sợ x2 Electric, Grass]; #4 Pidgeot (Mega Pidgeot) [SPD 93 • Normal/Flying — sợ x2 Electric, Ice, Rock].",
      "recommended_attack_types": [
        {
          "type": "Ice",
          "type_vi": "Băng",
          "hit_count": 2,
          "x4_count": 1,
          "blocked_count": 1,
          "avg_mult": 1.88,
          "targets_hit": [
            "Flygon (x4)",
            "Pidgeot (x2)"
          ]
        },
        {
          "type": "Electric",
          "type_vi": "Điện",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.25,
          "targets_hit": [
            "Inteleon (x2)",
            "Pidgeot (x2)"
          ]
        },
        {
          "type": "Fairy",
          "type_vi": "Tiên",
          "hit_count": 1,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.25,
          "targets_hit": [
            "Flygon (x2)"
          ]
        },
        {
          "type": "Grass",
          "type_vi": "Cỏ",
          "hit_count": 1,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.12,
          "targets_hit": [
            "Inteleon (x2)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Stardust Version 2. Hệ ưu tiên: Ice (Băng — khắc 2/4), Electric (Điện — khắc 2/4), Fairy (Tiên — khắc 1/4). Ghép trực tiếp 4 Slot theo từng hiệp để SPD phe ta cao hơn SPD từng Pokémon của Trainer (giành Thanh Xanh đánh trước) và luân phiên tránh Tired.",
      "optimal_power_team": [
        {
          "code": "1-1-003",
          "name": "Zacian",
          "form": "Crowned Sword",
          "season": "Stardust Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fairy",
            "Steel"
          ],
          "move_name": "Behemoth Blade",
          "move_type": "Steel",
          "special_mechanic": "None",
          "poke_energy": 162,
          "hp": 152,
          "speed": 153,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10188.png",
          "assigned_target": "#1 Sylveon (x2)",
          "assigned_target_spd": 62,
          "spd_diff": 91,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+91 SPD so với Sylveon SPD 62)",
          "counters_targets": [
            "Sylveon (x2)"
          ],
          "se_target_indices": [
            0
          ],
          "defense_note": "Kháng đòn Sylveon (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Sylveon)"
        },
        {
          "code": "1-2-019",
          "name": "Ninetales",
          "form": "Alolan",
          "season": "Stardust Version 2",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ice",
            "Fairy"
          ],
          "move_name": "Blizzard",
          "move_type": "Ice",
          "special_mechanic": "Z-Move (Subzero Slammer)",
          "poke_energy": 122,
          "hp": 137,
          "speed": 118,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10104.png",
          "assigned_target": "#2 Flygon (x4)",
          "assigned_target_spd": 83,
          "spd_diff": 35,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+35 SPD so với Flygon SPD 83)",
          "counters_targets": [
            "Flygon (x4)",
            "Pidgeot (x2)"
          ],
          "se_target_indices": [
            1,
            3
          ],
          "defense_note": "Miễn nhiễm đòn Flygon (x0)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Flygon)"
        },
        {
          "code": "1-2-004",
          "name": "Pikachu",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Electric"
          ],
          "move_name": "Thunderbolt",
          "move_type": "Electric",
          "special_mechanic": "Z-Move (Gigavolt Havoc)",
          "poke_energy": 102,
          "hp": 118,
          "speed": 120,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
          "assigned_target": "#4 Pidgeot (x2)",
          "assigned_target_spd": 93,
          "spd_diff": 27,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+27 SPD so với Pidgeot SPD 93)",
          "counters_targets": [
            "Inteleon (x2)",
            "Pidgeot (x2)"
          ],
          "se_target_indices": [
            2,
            3
          ],
          "defense_note": "Kháng đòn Pidgeot (x0.5)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Pidgeot)"
        },
        {
          "code": "1-1-007",
          "name": "Miraidon",
          "form": "Ultimate Mode",
          "season": "Stardust Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Electric",
            "Dragon"
          ],
          "move_name": "Electro Drift",
          "move_type": "Electric",
          "special_mechanic": "None",
          "poke_energy": 162,
          "hp": 172,
          "speed": 150,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1008.png",
          "assigned_target": "#3 Inteleon (x2)",
          "assigned_target_spd": 91,
          "spd_diff": 59,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+59 SPD so với Inteleon SPD 91)",
          "counters_targets": [
            "Inteleon (x2)",
            "Pidgeot (x2)"
          ],
          "se_target_indices": [
            2,
            3
          ],
          "defense_note": "Kháng đòn Inteleon (x0.5)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Inteleon)"
        }
      ],
      "optimal_partner_2v2_team": [],
      "optimal_low_pe_score_team": [
        {
          "code": "1-2-040",
          "name": "Empoleon",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Water",
            "Steel"
          ],
          "move_name": "Steel Wing",
          "move_type": "Steel",
          "special_mechanic": "Z-Move (Corkscrew Crash)",
          "poke_energy": 92,
          "hp": 109,
          "speed": 49,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/395.png",
          "assigned_target": "#1 Sylveon (x2)",
          "assigned_target_spd": 62,
          "spd_diff": -13,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Sylveon + Bấm First Attack (49 vs 62)",
          "counters_targets": [
            "Sylveon (x2)"
          ],
          "se_target_indices": [
            0
          ],
          "defense_note": "Kháng đòn Sylveon (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Sylveon)"
        },
        {
          "code": "1-1-048",
          "name": "Sylveon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Fairy"
          ],
          "move_name": "Dazzling Gleam",
          "move_type": "Fairy",
          "special_mechanic": "None",
          "poke_energy": 96,
          "hp": 123,
          "speed": 51,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/700.png",
          "assigned_target": "#2 Flygon (x2)",
          "assigned_target_spd": 83,
          "spd_diff": -32,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Miễn nhiễm x0 đòn của Flygon (SPD 51 vs 83)",
          "counters_targets": [
            "Flygon (x2)"
          ],
          "se_target_indices": [
            1
          ],
          "defense_note": "Miễn nhiễm đòn Flygon (x0)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Flygon)"
        },
        {
          "code": "1-2-004",
          "name": "Pikachu",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Electric"
          ],
          "move_name": "Thunderbolt",
          "move_type": "Electric",
          "special_mechanic": "Z-Move (Gigavolt Havoc)",
          "poke_energy": 102,
          "hp": 118,
          "speed": 120,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
          "assigned_target": "#4 Pidgeot (x2)",
          "assigned_target_spd": 93,
          "spd_diff": 27,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+27 SPD so với Pidgeot SPD 93)",
          "counters_targets": [
            "Inteleon (x2)",
            "Pidgeot (x2)"
          ],
          "se_target_indices": [
            2,
            3
          ],
          "defense_note": "Kháng đòn Pidgeot (x0.5)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Pidgeot)"
        },
        {
          "code": "1-1-045",
          "name": "Jolteon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Electric"
          ],
          "move_name": "Thunder",
          "move_type": "Electric",
          "special_mechanic": "None",
          "poke_energy": 90,
          "hp": 92,
          "speed": 99,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/135.png",
          "assigned_target": "#3 Inteleon (x2)",
          "assigned_target_spd": 91,
          "spd_diff": 8,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+8 SPD so với Inteleon SPD 91)",
          "counters_targets": [
            "Inteleon (x2)",
            "Pidgeot (x2)"
          ],
          "se_target_indices": [
            2,
            3
          ],
          "defense_note": "Nhận sát thương thường từ Inteleon (x1)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Inteleon)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [],
      "power_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 4,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 135,
        "avg_opp_speed": 82,
        "gimmick_users": [
          "Ninetales (Z-Move (Subzero Slammer))",
          "Pikachu (Z-Move (Gigavolt Havoc))"
        ],
        "total_pe": 548,
        "machine1_pe": 386,
        "machine2_pe": 0
      },
      "low_pe_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 2,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 80,
        "avg_opp_speed": 82,
        "gimmick_users": [
          "Empoleon (Z-Move (Corkscrew Crash))",
          "Pikachu (Z-Move (Gigavolt Havoc))"
        ],
        "total_pe": 380,
        "machine1_pe": 290,
        "machine2_pe": 0
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (4 thẻ, SPD TB 135 vs địch 82): Vượt tốc đánh trước 4/4 mục tiêu, khắc hệ 4/4 và dùng Slot #3 bật Gimmick kết liễu Ace!\n• Chiến lược 2 — Đua Top Low-PE Handicap (3 thẻ chính 290 PE, SPD TB 80): Vượt tốc 2/4 mục tiêu, giữ 0 Faint và ăn trọn thưởng Handicap PE thấp!"
    },
    {
      "battle_id": "B-04",
      "season": "Stardust Version 2",
      "mode": "Trainer Battle",
      "is_2v2": false,
      "opponent_name": "Star Trainer Nagusa (Đội Hình Luân Phiên)",
      "event_or_rank": "Special Mode Star Trainer (Stardust Version 2)",
      "reward_info": "Bonus Catch Time & điểm tích lũy Trainer ID",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Sylveon",
          "form": null,
          "types": [
            "Fairy"
          ],
          "move_type": "Fairy",
          "spd": 62,
          "role": "Hiệp 1 • Mở màn (1-2-014)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/700.png",
          "weak_4x": [],
          "weak_2x": [
            "Poison",
            "Steel"
          ],
          "resists": [
            "Fighting",
            "Bug",
            "Dark"
          ],
          "immunities": [
            "Dragon"
          ]
        },
        {
          "slot": 2,
          "name": "Flygon",
          "form": null,
          "types": [
            "Ground",
            "Dragon"
          ],
          "move_type": "Ground",
          "spd": 99,
          "role": "Hiệp 2 • Dynamax (1-1-020)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
          "weak_4x": [
            "Ice"
          ],
          "weak_2x": [
            "Dragon",
            "Fairy"
          ],
          "resists": [
            "Fire",
            "Poison",
            "Rock"
          ],
          "immunities": [
            "Electric"
          ]
        },
        {
          "slot": 3,
          "name": "Swampert",
          "form": "Mega Swampert",
          "types": [
            "Water",
            "Ground"
          ],
          "move_type": "Ground",
          "spd": 67,
          "role": "Hiệp 3 • Mega Evolution",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10064.png",
          "weak_4x": [
            "Grass"
          ],
          "weak_2x": [],
          "resists": [
            "Fire",
            "Poison",
            "Rock",
            "Steel"
          ],
          "immunities": [
            "Electric"
          ]
        },
        {
          "slot": 4,
          "name": "Melmetal",
          "form": null,
          "types": [
            "Steel"
          ],
          "move_type": "Steel",
          "spd": 45,
          "role": "Át chủ bài • Double Iron Bash",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/809.png",
          "weak_4x": [],
          "weak_2x": [
            "Fire",
            "Fighting",
            "Ground"
          ],
          "resists": [
            "Normal",
            "Grass",
            "Ice",
            "Flying",
            "Psychic",
            "Bug",
            "Rock",
            "Dragon",
            "Steel",
            "Fairy"
          ],
          "immunities": [
            "Poison"
          ]
        }
      ],
      "opponent_analysis": "Đội hình 4 Pokémon (chỉ dùng thẻ từ Stardust Version 2 trở về trước): #1 Sylveon [SPD 62 • Fairy — sợ x2 Poison, Steel]; #2 Flygon [SPD 99 • Ground/Dragon — sợ x4 Ice]; #3 Swampert (Mega Swampert) [SPD 67 • Water/Ground — sợ x4 Grass]; #4 Melmetal [SPD 45 • Steel — sợ x2 Fire, Fighting, Ground].",
      "recommended_attack_types": [
        {
          "type": "Grass",
          "type_vi": "Cỏ",
          "hit_count": 1,
          "x4_count": 1,
          "blocked_count": 1,
          "avg_mult": 1.62,
          "targets_hit": [
            "Swampert (x4)"
          ]
        },
        {
          "type": "Ice",
          "type_vi": "Băng",
          "hit_count": 1,
          "x4_count": 1,
          "blocked_count": 1,
          "avg_mult": 1.62,
          "targets_hit": [
            "Flygon (x4)"
          ]
        },
        {
          "type": "Ground",
          "type_vi": "Đất",
          "hit_count": 1,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.25,
          "targets_hit": [
            "Melmetal (x2)"
          ]
        },
        {
          "type": "Fighting",
          "type_vi": "Giác Đấu",
          "hit_count": 1,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.12,
          "targets_hit": [
            "Melmetal (x2)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Stardust Version 2. Hệ ưu tiên: Grass (Cỏ — khắc 1/4), Ice (Băng — khắc 1/4), Ground (Đất — khắc 1/4). Ghép trực tiếp 4 Slot theo từng hiệp để SPD phe ta cao hơn SPD từng Pokémon của Trainer (giành Thanh Xanh đánh trước) và luân phiên tránh Tired.",
      "optimal_power_team": [
        {
          "code": "1-1-003",
          "name": "Zacian",
          "form": "Crowned Sword",
          "season": "Stardust Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fairy",
            "Steel"
          ],
          "move_name": "Behemoth Blade",
          "move_type": "Steel",
          "special_mechanic": "None",
          "poke_energy": 162,
          "hp": 152,
          "speed": 153,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10188.png",
          "assigned_target": "#1 Sylveon (x2)",
          "assigned_target_spd": 62,
          "spd_diff": 91,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+91 SPD so với Sylveon SPD 62)",
          "counters_targets": [
            "Sylveon (x2)"
          ],
          "se_target_indices": [
            0
          ],
          "defense_note": "Kháng đòn Sylveon (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Sylveon)"
        },
        {
          "code": "1-2-019",
          "name": "Ninetales",
          "form": "Alolan",
          "season": "Stardust Version 2",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ice",
            "Fairy"
          ],
          "move_name": "Blizzard",
          "move_type": "Ice",
          "special_mechanic": "Z-Move (Subzero Slammer)",
          "poke_energy": 122,
          "hp": 137,
          "speed": 118,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10104.png",
          "assigned_target": "#2 Flygon (x4)",
          "assigned_target_spd": 99,
          "spd_diff": 19,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+19 SPD so với Flygon SPD 99)",
          "counters_targets": [
            "Flygon (x4)"
          ],
          "se_target_indices": [
            1
          ],
          "defense_note": "Nhận sát thương thường từ Flygon (x1)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Flygon)"
        },
        {
          "code": "1-1-009",
          "name": "Charizard",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fire",
            "Flying"
          ],
          "move_name": "Flamethrower",
          "move_type": "Fire",
          "special_mechanic": "Mega Evolution (Mega Charizard X)",
          "poke_energy": 124,
          "hp": 138,
          "speed": 105,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png",
          "assigned_target": "#4 Melmetal (x2)",
          "assigned_target_spd": 45,
          "spd_diff": 60,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+60 SPD so với Melmetal SPD 45)",
          "counters_targets": [
            "Melmetal (x2)"
          ],
          "se_target_indices": [
            3
          ],
          "defense_note": "Kháng đòn Melmetal (x0.5)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Melmetal)"
        },
        {
          "code": "1-2-013",
          "name": "Leafeon",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Grass"
          ],
          "move_name": "Leaf Blade",
          "move_type": "Grass",
          "special_mechanic": "None",
          "poke_energy": 114,
          "hp": 118,
          "speed": 94,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/470.png",
          "assigned_target": "#3 Swampert (x4)",
          "assigned_target_spd": 67,
          "spd_diff": 27,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+27 SPD so với Swampert SPD 67)",
          "counters_targets": [
            "Swampert (x4)"
          ],
          "se_target_indices": [
            2
          ],
          "defense_note": "Kháng đòn Swampert (x0.5)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Swampert)"
        }
      ],
      "optimal_partner_2v2_team": [],
      "optimal_low_pe_score_team": [
        {
          "code": "1-2-040",
          "name": "Empoleon",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Water",
            "Steel"
          ],
          "move_name": "Steel Wing",
          "move_type": "Steel",
          "special_mechanic": "Z-Move (Corkscrew Crash)",
          "poke_energy": 92,
          "hp": 109,
          "speed": 49,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/395.png",
          "assigned_target": "#1 Sylveon (x2)",
          "assigned_target_spd": 62,
          "spd_diff": -13,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Sylveon + Bấm First Attack (49 vs 62)",
          "counters_targets": [
            "Sylveon (x2)"
          ],
          "se_target_indices": [
            0
          ],
          "defense_note": "Kháng đòn Sylveon (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Sylveon)"
        },
        {
          "code": "1-1-070",
          "name": "Frosmoth",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Ice",
            "Bug"
          ],
          "move_name": "Aurora Beam",
          "move_type": "Ice",
          "special_mechanic": "None",
          "poke_energy": 86,
          "hp": 101,
          "speed": 54,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/873.png",
          "assigned_target": "#2 Flygon (x4)",
          "assigned_target_spd": 99,
          "spd_diff": -45,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Flygon + Bấm First Attack (54 vs 99)",
          "counters_targets": [
            "Flygon (x4)"
          ],
          "se_target_indices": [
            1
          ],
          "defense_note": "Kháng đòn Flygon (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Flygon)"
        },
        {
          "code": "1-2-037",
          "name": "Infernape",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Fire",
            "Fighting"
          ],
          "move_name": "Brick Break",
          "move_type": "Fighting",
          "special_mechanic": "Z-Move (All-Out Pummeling)",
          "poke_energy": 92,
          "hp": 103,
          "speed": 84,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/392.png",
          "assigned_target": "#4 Melmetal (x2)",
          "assigned_target_spd": 45,
          "spd_diff": 39,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+39 SPD so với Melmetal SPD 45)",
          "counters_targets": [
            "Melmetal (x2)"
          ],
          "se_target_indices": [
            3
          ],
          "defense_note": "Kháng đòn Melmetal (x0.5)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Melmetal)"
        },
        {
          "code": "1-1-047",
          "name": "Leafeon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Grass"
          ],
          "move_name": "Razor Leaf",
          "move_type": "Grass",
          "special_mechanic": "None",
          "poke_energy": 94,
          "hp": 97,
          "speed": 77,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/470.png",
          "assigned_target": "#3 Swampert (x4)",
          "assigned_target_spd": 67,
          "spd_diff": 10,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+10 SPD so với Swampert SPD 67)",
          "counters_targets": [
            "Swampert (x4)"
          ],
          "se_target_indices": [
            2
          ],
          "defense_note": "Kháng đòn Swampert (x0.5)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Swampert)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [],
      "power_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 4,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 118,
        "avg_opp_speed": 68,
        "gimmick_users": [
          "Ninetales (Z-Move (Subzero Slammer))",
          "Charizard (Mega Evolution (Mega Charizard X))"
        ],
        "total_pe": 522,
        "machine1_pe": 408,
        "machine2_pe": 0
      },
      "low_pe_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 2,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 66,
        "avg_opp_speed": 68,
        "gimmick_users": [
          "Empoleon (Z-Move (Corkscrew Crash))",
          "Infernape (Z-Move (All-Out Pummeling))"
        ],
        "total_pe": 364,
        "machine1_pe": 270,
        "machine2_pe": 0
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (4 thẻ, SPD TB 118 vs địch 68): Vượt tốc đánh trước 4/4 mục tiêu, khắc hệ 4/4 và dùng Slot #3 bật Gimmick kết liễu Ace!\n• Chiến lược 2 — Đua Top Low-PE Handicap (3 thẻ chính 270 PE, SPD TB 66): Vượt tốc 2/4 mục tiêu, giữ 0 Faint và ăn trọn thưởng Handicap PE thấp!"
    },
    {
      "battle_id": "B-05",
      "season": "Stardust Version 2",
      "mode": "Special Tag Battle (2vs2)",
      "is_2v2": true,
      "opponent_name": "Star Trainers Yoctor & Hasas (Event Tag Battle SV2)",
      "event_or_rank": "Special Mode 2vs2 Trainer Tag Battle (Stardust Version 2 — 6 vs 6)",
      "reward_info": "Bonus Catch Time cho cả 2 máy & điểm xếp hạng đôi",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Lapras",
          "form": "Yoctor",
          "types": [
            "Water",
            "Ice"
          ],
          "move_type": "Ice",
          "spd": 60,
          "role": "Hiệp 1 (Trái) • Ice Beam",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/131.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Grass",
            "Fighting",
            "Rock"
          ],
          "resists": [
            "Water",
            "Ice"
          ],
          "immunities": []
        },
        {
          "slot": 2,
          "name": "Empoleon",
          "form": "Hasas",
          "types": [
            "Water",
            "Steel"
          ],
          "move_type": "Steel",
          "spd": 60,
          "role": "Hiệp 1 (Phải) • Z-Move (1-2-018)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/395.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Fighting",
            "Ground"
          ],
          "resists": [
            "Normal",
            "Water",
            "Ice",
            "Flying",
            "Psychic",
            "Bug",
            "Rock",
            "Dragon",
            "Steel",
            "Fairy"
          ],
          "immunities": [
            "Poison"
          ]
        },
        {
          "slot": 3,
          "name": "Magmortar",
          "form": "Yoctor",
          "types": [
            "Fire"
          ],
          "move_type": "Fire",
          "spd": 83,
          "role": "Hiệp 2 (Trái) • Flamethrower",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/467.png",
          "weak_4x": [],
          "weak_2x": [
            "Water",
            "Ground",
            "Rock"
          ],
          "resists": [
            "Fire",
            "Grass",
            "Ice",
            "Bug",
            "Steel",
            "Fairy"
          ],
          "immunities": []
        },
        {
          "slot": 4,
          "name": "Zapdos",
          "form": "Galarian (Hasas)",
          "types": [
            "Fighting",
            "Flying"
          ],
          "move_type": "Fighting",
          "spd": 100,
          "role": "Hiệp 2 (Phải) • Thunderous Kick",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10170.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Ice",
            "Flying",
            "Psychic",
            "Fairy"
          ],
          "resists": [
            "Grass",
            "Fighting",
            "Bug",
            "Dark"
          ],
          "immunities": [
            "Ground"
          ]
        },
        {
          "slot": 5,
          "name": "Reshiram",
          "form": "Yoctor Ace",
          "types": [
            "Dragon",
            "Fire"
          ],
          "move_type": "Fire",
          "spd": 100,
          "role": "Hiệp 3 (Trái) • 6★ Fusion Flare (1-2-008)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/643.png",
          "weak_4x": [],
          "weak_2x": [
            "Ground",
            "Rock",
            "Dragon"
          ],
          "resists": [
            "Fire",
            "Electric",
            "Grass",
            "Bug",
            "Steel"
          ],
          "immunities": []
        },
        {
          "slot": 6,
          "name": "Mewtwo",
          "form": "Hasas Dynamax Ace",
          "types": [
            "Psychic"
          ],
          "move_type": "Psychic",
          "spd": 140,
          "role": "Hiệp 3 (Phải) • 6★ Ace (1-1-001)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png",
          "weak_4x": [],
          "weak_2x": [
            "Bug",
            "Ghost",
            "Dark"
          ],
          "resists": [
            "Fighting",
            "Psychic"
          ],
          "immunities": []
        }
      ],
      "opponent_analysis": "Đội hình 6 Pokémon (chỉ dùng thẻ từ Stardust Version 2 trở về trước): #1 Lapras (Yoctor) [SPD 60 • Water/Ice — sợ x2 Electric, Grass, Fighting]; #2 Empoleon (Hasas) [SPD 60 • Water/Steel — sợ x2 Electric, Fighting, Ground]; #3 Magmortar (Yoctor) [SPD 83 • Fire — sợ x2 Water, Ground, Rock]; #4 Zapdos (Galarian (Hasas)) [SPD 100 • Fighting/Flying — sợ x2 Electric, Ice, Flying]; #5 Reshiram (Yoctor Ace) [SPD 100 • Dragon/Fire — sợ x2 Ground, Rock, Dragon]; #6 Mewtwo (Hasas Dynamax Ace) [SPD 140 • Psychic — sợ x2 Bug, Ghost, Dark].",
      "recommended_attack_types": [
        {
          "type": "Electric",
          "type_vi": "Điện",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.42,
          "targets_hit": [
            "Lapras (x2)",
            "Empoleon (x2)",
            "Zapdos (x2)"
          ]
        },
        {
          "type": "Rock",
          "type_vi": "Đá",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.42,
          "targets_hit": [
            "Lapras (x2)",
            "Magmortar (x2)",
            "Reshiram (x2)"
          ]
        },
        {
          "type": "Ground",
          "type_vi": "Đất",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.33,
          "targets_hit": [
            "Empoleon (x2)",
            "Magmortar (x2)",
            "Reshiram (x2)"
          ]
        },
        {
          "type": "Fighting",
          "type_vi": "Giác Đấu",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 2,
          "avg_mult": 1.17,
          "targets_hit": [
            "Lapras (x2)",
            "Empoleon (x2)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Stardust Version 2. Hệ ưu tiên: Electric (Điện — khắc 3/6), Rock (Đá — khắc 3/6), Ground (Đất — khắc 3/6). Xếp 3 cặp thẻ trên Máy 1 + Máy 2 tương ứng với Hiệp 1 (#1–#2) -> Hiệp 2 (#3–#4) -> Hiệp 3 (#5–#6) sao cho SPD từng thẻ vượt SPD mục tiêu đối diện để giành Thanh Xanh đánh trước!",
      "optimal_power_team": [
        {
          "code": "1-2-017",
          "name": "Infernape",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Fire",
            "Fighting"
          ],
          "move_name": "Close Combat",
          "move_type": "Fighting",
          "special_mechanic": "Z-Move (All-Out Pummeling)",
          "poke_energy": 114,
          "hp": 125,
          "speed": 104,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/392.png",
          "assigned_target": "#1 Lapras (x2)",
          "assigned_target_spd": 60,
          "spd_diff": 44,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+44 SPD so với Lapras SPD 60)",
          "counters_targets": [
            "Lapras (x2)",
            "Empoleon (x2)"
          ],
          "se_target_indices": [
            0,
            1
          ],
          "defense_note": "Kháng đòn Lapras (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Lapras)"
        },
        {
          "code": "1-1-020",
          "name": "Flygon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ground",
            "Dragon"
          ],
          "move_name": "Earthquake",
          "move_type": "Ground",
          "special_mechanic": "Dynamax",
          "poke_energy": 114,
          "hp": 132,
          "speed": 99,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
          "assigned_target": "#3 Magmortar (x2)",
          "assigned_target_spd": 83,
          "spd_diff": 16,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+16 SPD so với Magmortar SPD 83)",
          "counters_targets": [
            "Empoleon (x2)",
            "Magmortar (x2)",
            "Reshiram (x2)"
          ],
          "se_target_indices": [
            1,
            2,
            4
          ],
          "defense_note": "Kháng đòn Magmortar (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #3 Magmortar)"
        },
        {
          "code": "1-1-005",
          "name": "Tyranitar",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Rock",
            "Dark"
          ],
          "move_name": "Stone Edge",
          "move_type": "Rock",
          "special_mechanic": "Dynamax",
          "poke_energy": 144,
          "hp": 169,
          "speed": 69,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/248.png",
          "assigned_target": "#5 Reshiram (x2)",
          "assigned_target_spd": 100,
          "spd_diff": -31,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Reshiram + Bấm First Attack (69 vs 100)",
          "counters_targets": [
            "Lapras (x2)",
            "Magmortar (x2)",
            "Reshiram (x2)"
          ],
          "se_target_indices": [
            0,
            2,
            4
          ],
          "defense_note": "Kháng đòn Reshiram (x0.5)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #5 Reshiram)"
        }
      ],
      "optimal_partner_2v2_team": [
        {
          "code": "1-1-007",
          "name": "Miraidon",
          "form": "Ultimate Mode",
          "season": "Stardust Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Electric",
            "Dragon"
          ],
          "move_name": "Electro Drift",
          "move_type": "Electric",
          "special_mechanic": "None",
          "poke_energy": 162,
          "hp": 172,
          "speed": 150,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1008.png",
          "assigned_target": "#2 Empoleon (x2)",
          "assigned_target_spd": 60,
          "spd_diff": 90,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+90 SPD so với Empoleon SPD 60)",
          "counters_targets": [
            "Lapras (x2)",
            "Empoleon (x2)",
            "Zapdos (x2)"
          ],
          "se_target_indices": [
            0,
            1,
            3
          ],
          "defense_note": "Kháng đòn Empoleon (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #2 Empoleon)"
        },
        {
          "code": "1-1-001",
          "name": "Mewtwo",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Psychic"
          ],
          "move_name": "Psystrike",
          "move_type": "Psychic",
          "special_mechanic": "None",
          "poke_energy": 158,
          "hp": 172,
          "speed": 140,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png",
          "assigned_target": "#4 Zapdos (x2)",
          "assigned_target_spd": 100,
          "spd_diff": 40,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+40 SPD so với Zapdos SPD 100)",
          "counters_targets": [
            "Zapdos (x2)"
          ],
          "se_target_indices": [
            3
          ],
          "defense_note": "Kháng đòn Zapdos (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #4 Zapdos)"
        },
        {
          "code": "1-1-016",
          "name": "Gengar",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ghost",
            "Poison"
          ],
          "move_name": "Shadow Ball",
          "move_type": "Ghost",
          "special_mechanic": "Mega Evolution (Mega Gengar)",
          "poke_energy": 108,
          "hp": 111,
          "speed": 106,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png",
          "assigned_target": "#6 Mewtwo (x2)",
          "assigned_target_spd": 140,
          "spd_diff": -34,
          "outspeeds_target": false,
          "spd_verdict": "🟧 Kém 34 SPD vs Mewtwo (140) → Bấm First Attack Chance!",
          "counters_targets": [
            "Mewtwo (x2)"
          ],
          "se_target_indices": [
            5
          ],
          "defense_note": "Hạ Mewtwo trước khi địch đánh (nhận x2)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #6 Mewtwo)"
        }
      ],
      "optimal_low_pe_score_team": [
        {
          "code": "1-1-019",
          "name": "Pikachu",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Electric"
          ],
          "move_name": "Thunderbolt",
          "move_type": "Electric",
          "special_mechanic": "Dynamax",
          "poke_energy": 96,
          "hp": 113,
          "speed": 114,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
          "assigned_target": "#1 Lapras (x2)",
          "assigned_target_spd": 60,
          "spd_diff": 54,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+54 SPD so với Lapras SPD 60)",
          "counters_targets": [
            "Lapras (x2)",
            "Empoleon (x2)",
            "Zapdos (x2)"
          ],
          "se_target_indices": [
            0,
            1,
            3
          ],
          "defense_note": "Nhận sát thương thường từ Lapras (x1)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Lapras)"
        },
        {
          "code": "1-1-040",
          "name": "Inteleon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Water"
          ],
          "move_name": "Dive",
          "move_type": "Water",
          "special_mechanic": "None",
          "poke_energy": 90,
          "hp": 96,
          "speed": 91,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/818.png",
          "assigned_target": "#3 Magmortar (x2)",
          "assigned_target_spd": 83,
          "spd_diff": 8,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+8 SPD so với Magmortar SPD 83)",
          "counters_targets": [
            "Magmortar (x2)"
          ],
          "se_target_indices": [
            2
          ],
          "defense_note": "Kháng đòn Magmortar (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #3 Magmortar)"
        },
        {
          "code": "1-1-020",
          "name": "Flygon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ground",
            "Dragon"
          ],
          "move_name": "Earthquake",
          "move_type": "Ground",
          "special_mechanic": "Dynamax",
          "poke_energy": 114,
          "hp": 132,
          "speed": 99,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
          "assigned_target": "#5 Reshiram (x2)",
          "assigned_target_spd": 100,
          "spd_diff": -1,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Reshiram + Bấm First Attack (99 vs 100)",
          "counters_targets": [
            "Empoleon (x2)",
            "Magmortar (x2)",
            "Reshiram (x2)"
          ],
          "se_target_indices": [
            1,
            2,
            4
          ],
          "defense_note": "Kháng đòn Reshiram (x0.5)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #5 Reshiram)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [
        {
          "code": "1-1-045",
          "name": "Jolteon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Electric"
          ],
          "move_name": "Thunder",
          "move_type": "Electric",
          "special_mechanic": "None",
          "poke_energy": 90,
          "hp": 92,
          "speed": 99,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/135.png",
          "assigned_target": "#2 Empoleon (x2)",
          "assigned_target_spd": 60,
          "spd_diff": 39,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+39 SPD so với Empoleon SPD 60)",
          "counters_targets": [
            "Lapras (x2)",
            "Empoleon (x2)",
            "Zapdos (x2)"
          ],
          "se_target_indices": [
            0,
            1,
            3
          ],
          "defense_note": "Kháng đòn Empoleon (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #2 Empoleon)"
        },
        {
          "code": "1-2-062",
          "name": "Alakazam",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Psychic"
          ],
          "move_name": "Psychic",
          "move_type": "Psychic",
          "special_mechanic": "None",
          "poke_energy": 88,
          "hp": 87,
          "speed": 93,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/65.png",
          "assigned_target": "#4 Zapdos (x2)",
          "assigned_target_spd": 100,
          "spd_diff": -7,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Zapdos + Bấm First Attack (93 vs 100)",
          "counters_targets": [
            "Zapdos (x2)"
          ],
          "se_target_indices": [
            3
          ],
          "defense_note": "Kháng đòn Zapdos (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #4 Zapdos)"
        },
        {
          "code": "1-1-016",
          "name": "Gengar",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ghost",
            "Poison"
          ],
          "move_name": "Shadow Ball",
          "move_type": "Ghost",
          "special_mechanic": "Mega Evolution (Mega Gengar)",
          "poke_energy": 108,
          "hp": 111,
          "speed": 106,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png",
          "assigned_target": "#6 Mewtwo (x2)",
          "assigned_target_spd": 140,
          "spd_diff": -34,
          "outspeeds_target": false,
          "spd_verdict": "🟧 Kém 34 SPD vs Mewtwo (140) → Bấm First Attack Chance!",
          "counters_targets": [
            "Mewtwo (x2)"
          ],
          "se_target_indices": [
            5
          ],
          "defense_note": "Hạ Mewtwo trước khi địch đánh (nhận x2)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #6 Mewtwo)"
        }
      ],
      "power_compliance": {
        "covered_count": 6,
        "opponent_total": 6,
        "outspeed_count": 4,
        "safe_defense_count": 5,
        "team_total": 6,
        "avg_speed": 111,
        "avg_opp_speed": 90,
        "gimmick_users": [
          "Infernape (Z-Move (All-Out Pummeling))",
          "Flygon (Dynamax)",
          "Tyranitar (Dynamax)",
          "Gengar (Mega Evolution (Mega Gengar))"
        ],
        "total_pe": 800,
        "machine1_pe": 372,
        "machine2_pe": 428
      },
      "low_pe_compliance": {
        "covered_count": 6,
        "opponent_total": 6,
        "outspeed_count": 3,
        "safe_defense_count": 5,
        "team_total": 6,
        "avg_speed": 100,
        "avg_opp_speed": 90,
        "gimmick_users": [
          "Pikachu (Dynamax)",
          "Flygon (Dynamax)",
          "Gengar (Mega Evolution (Mega Gengar))"
        ],
        "total_pe": 586,
        "machine1_pe": 300,
        "machine2_pe": 286
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (6 thẻ 2 máy, SPD TB 111 vs địch 90): Vượt tốc đánh trước 4/6 mục tiêu (5/6 an toàn tuyệt đối), khắc hệ 6/6!\n• Chiến lược 2 — Đua Top Low-PE Handicap (Máy 1: 300 PE • Máy 2: 286 PE, SPD TB 100): Tận dụng thẻ 3★–4★ tốc độ cao + Gimmick Hiệp 3 (Pikachu (Dynamax), Flygon (Dynamax), Gengar (Mega Evolution (Mega Gengar))) để vừa cướp lượt vừa nhân hệ số điểm cao!"
    },
    {
      "battle_id": "B-06",
      "season": "Stardust Version 3",
      "mode": "Trainer Battle",
      "is_2v2": false,
      "opponent_name": "4★ Star Trainer Kinika",
      "event_or_rank": "Battle Score Cup (Tháng 11–12/2025) & Special Mode 4★",
      "reward_info": "Thẻ Special 'Celebi' Silver & Gold (Top điểm cao); Bonus Catch Time",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Vaporeon",
          "form": null,
          "types": [
            "Water"
          ],
          "move_type": "Water",
          "spd": 62,
          "role": "Hiệp 1 • Mở màn (1-1-011)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/134.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Grass"
          ],
          "resists": [
            "Fire",
            "Water",
            "Ice",
            "Steel"
          ],
          "immunities": []
        },
        {
          "slot": 2,
          "name": "Chandelure",
          "form": "Z-Move",
          "types": [
            "Ghost",
            "Fire"
          ],
          "move_type": "Ghost",
          "spd": 91,
          "role": "Hiệp 2 • Z-Move (1-3-014)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/609.png",
          "weak_4x": [],
          "weak_2x": [
            "Water",
            "Ground",
            "Rock",
            "Ghost",
            "Dark"
          ],
          "resists": [
            "Fire",
            "Grass",
            "Ice",
            "Poison",
            "Bug",
            "Steel",
            "Fairy"
          ],
          "immunities": [
            "Normal",
            "Fighting"
          ]
        },
        {
          "slot": 3,
          "name": "Lucario",
          "form": "Mega Lucario",
          "types": [
            "Fighting",
            "Steel"
          ],
          "move_type": "Fighting",
          "spd": 91,
          "role": "Hiệp 3 • Mega Evolution (1-2-015)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10059.png",
          "weak_4x": [],
          "weak_2x": [
            "Fire",
            "Fighting",
            "Ground"
          ],
          "resists": [
            "Normal",
            "Grass",
            "Ice",
            "Bug",
            "Rock",
            "Dragon",
            "Dark",
            "Steel"
          ],
          "immunities": [
            "Poison"
          ]
        },
        {
          "slot": 4,
          "name": "Rillaboom",
          "form": "Gigantamax",
          "types": [
            "Grass"
          ],
          "move_type": "Grass",
          "spd": 95,
          "role": "Át chủ bài • G-Max Drum Solo",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/812.png",
          "weak_4x": [],
          "weak_2x": [
            "Fire",
            "Ice",
            "Poison",
            "Flying",
            "Bug"
          ],
          "resists": [
            "Water",
            "Electric",
            "Grass",
            "Ground"
          ],
          "immunities": []
        }
      ],
      "opponent_analysis": "Đội hình 4 Pokémon (chỉ dùng thẻ từ Stardust Version 3 trở về trước): #1 Vaporeon [SPD 62 • Water — sợ x2 Electric, Grass]; #2 Chandelure (Z-Move) [SPD 91 • Ghost/Fire — sợ x2 Water, Ground, Rock]; #3 Lucario (Mega Lucario) [SPD 91 • Fighting/Steel — sợ x2 Fire, Fighting, Ground]; #4 Rillaboom (Gigantamax) [SPD 95 • Grass — sợ x2 Fire, Ice, Poison].",
      "recommended_attack_types": [
        {
          "type": "Ground",
          "type_vi": "Đất",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.38,
          "targets_hit": [
            "Chandelure (x2)",
            "Lucario (x2)"
          ]
        },
        {
          "type": "Fire",
          "type_vi": "Lửa",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 2,
          "avg_mult": 1.25,
          "targets_hit": [
            "Lucario (x2)",
            "Rillaboom (x2)"
          ]
        },
        {
          "type": "Flying",
          "type_vi": "Bay",
          "hit_count": 1,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.25,
          "targets_hit": [
            "Rillaboom (x2)"
          ]
        },
        {
          "type": "Ghost",
          "type_vi": "Ma",
          "hit_count": 1,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.25,
          "targets_hit": [
            "Chandelure (x2)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Stardust Version 3. Hệ ưu tiên: Ground (Đất — khắc 2/4), Fire (Lửa — khắc 2/4), Flying (Bay — khắc 1/4). Ghép trực tiếp 4 Slot theo từng hiệp để SPD phe ta cao hơn SPD từng Pokémon của Trainer (giành Thanh Xanh đánh trước) và luân phiên tránh Tired.",
      "optimal_power_team": [
        {
          "code": "1-1-007",
          "name": "Miraidon",
          "form": "Ultimate Mode",
          "season": "Stardust Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Electric",
            "Dragon"
          ],
          "move_name": "Electro Drift",
          "move_type": "Electric",
          "special_mechanic": "None",
          "poke_energy": 162,
          "hp": 172,
          "speed": 150,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1008.png",
          "assigned_target": "#1 Vaporeon (x2)",
          "assigned_target_spd": 62,
          "spd_diff": 88,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+88 SPD so với Vaporeon SPD 62)",
          "counters_targets": [
            "Vaporeon (x2)"
          ],
          "se_target_indices": [
            0
          ],
          "defense_note": "Kháng đòn Vaporeon (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Vaporeon)"
        },
        {
          "code": "1-3-005",
          "name": "Greninja",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Water",
            "Dark"
          ],
          "move_name": "Dark Pulse",
          "move_type": "Dark",
          "special_mechanic": "Z-Move (Black Hole Eclipse)",
          "poke_energy": 142,
          "hp": 151,
          "speed": 146,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/658.png",
          "assigned_target": "#2 Chandelure (x2)",
          "assigned_target_spd": 91,
          "spd_diff": 55,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+55 SPD so với Chandelure SPD 91)",
          "counters_targets": [
            "Chandelure (x2)"
          ],
          "se_target_indices": [
            1
          ],
          "defense_note": "Kháng đòn Chandelure (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Chandelure)"
        },
        {
          "code": "1-1-009",
          "name": "Charizard",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fire",
            "Flying"
          ],
          "move_name": "Flamethrower",
          "move_type": "Fire",
          "special_mechanic": "Mega Evolution (Mega Charizard X)",
          "poke_energy": 124,
          "hp": 138,
          "speed": 105,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png",
          "assigned_target": "#4 Rillaboom (x2)",
          "assigned_target_spd": 95,
          "spd_diff": 10,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+10 SPD so với Rillaboom SPD 95)",
          "counters_targets": [
            "Lucario (x2)",
            "Rillaboom (x2)"
          ],
          "se_target_indices": [
            2,
            3
          ],
          "defense_note": "Kháng đòn Rillaboom (x0.25)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Rillaboom)"
        },
        {
          "code": "1-3-008",
          "name": "Keldeo",
          "form": "Resolute Form",
          "season": "Stardust Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Water",
            "Fighting"
          ],
          "move_name": "Secret Sword",
          "move_type": "Fighting",
          "special_mechanic": "Dynamax",
          "poke_energy": 158,
          "hp": 179,
          "speed": 134,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10024.png",
          "assigned_target": "#3 Lucario (x2)",
          "assigned_target_spd": 91,
          "spd_diff": 43,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+43 SPD so với Lucario SPD 91)",
          "counters_targets": [
            "Lucario (x2)"
          ],
          "se_target_indices": [
            2
          ],
          "defense_note": "Nhận sát thương thường từ Lucario (x1)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Lucario)"
        }
      ],
      "optimal_partner_2v2_team": [],
      "optimal_low_pe_score_team": [
        {
          "code": "1-1-019",
          "name": "Pikachu",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Electric"
          ],
          "move_name": "Thunderbolt",
          "move_type": "Electric",
          "special_mechanic": "Dynamax",
          "poke_energy": 96,
          "hp": 113,
          "speed": 114,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
          "assigned_target": "#1 Vaporeon (x2)",
          "assigned_target_spd": 62,
          "spd_diff": 52,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+52 SPD so với Vaporeon SPD 62)",
          "counters_targets": [
            "Vaporeon (x2)"
          ],
          "se_target_indices": [
            0
          ],
          "defense_note": "Nhận sát thương thường từ Vaporeon (x1)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Vaporeon)"
        },
        {
          "code": "1-2-026",
          "name": "Meowscarada",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Grass",
            "Dark"
          ],
          "move_name": "Night Slash",
          "move_type": "Dark",
          "special_mechanic": "None",
          "poke_energy": 92,
          "hp": 103,
          "speed": 96,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/908.png",
          "assigned_target": "#2 Chandelure (x2)",
          "assigned_target_spd": 91,
          "spd_diff": 5,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+5 SPD so với Chandelure SPD 91)",
          "counters_targets": [
            "Chandelure (x2)"
          ],
          "se_target_indices": [
            1
          ],
          "defense_note": "Kháng đòn Chandelure (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Chandelure)"
        },
        {
          "code": "1-3-017",
          "name": "Pidgeot",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Normal",
            "Flying"
          ],
          "move_name": "Hurricane",
          "move_type": "Flying",
          "special_mechanic": "Tag Move (w/ Espeon - Psychic)",
          "poke_energy": 118,
          "hp": 150,
          "speed": 112,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/18.png",
          "assigned_target": "#4 Rillaboom (x2)",
          "assigned_target_spd": 95,
          "spd_diff": 17,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+17 SPD so với Rillaboom SPD 95)",
          "counters_targets": [
            "Rillaboom (x2)"
          ],
          "se_target_indices": [
            3
          ],
          "defense_note": "Kháng đòn Rillaboom (x0.5)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Rillaboom)"
        },
        {
          "code": "1-1-037",
          "name": "Cinderace",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Fire"
          ],
          "move_name": "Blaze Kick",
          "move_type": "Fire",
          "special_mechanic": "None",
          "poke_energy": 90,
          "hp": 103,
          "speed": 90,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/815.png",
          "assigned_target": "#3 Lucario (x2)",
          "assigned_target_spd": 91,
          "spd_diff": -1,
          "outspeeds_target": false,
          "spd_verdict": "🟧 Kém 1 SPD vs Lucario (91) → Bấm First Attack Chance!",
          "counters_targets": [
            "Lucario (x2)",
            "Rillaboom (x2)"
          ],
          "se_target_indices": [
            2,
            3
          ],
          "defense_note": "Nhận sát thương thường từ Lucario (x1)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Lucario)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [],
      "power_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 4,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 134,
        "avg_opp_speed": 85,
        "gimmick_users": [
          "Greninja (Z-Move (Black Hole Eclipse))",
          "Charizard (Mega Evolution (Mega Charizard X))",
          "Keldeo (Dynamax)"
        ],
        "total_pe": 586,
        "machine1_pe": 428,
        "machine2_pe": 0
      },
      "low_pe_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 3,
        "safe_defense_count": 3,
        "team_total": 4,
        "avg_speed": 103,
        "avg_opp_speed": 85,
        "gimmick_users": [
          "Pikachu (Dynamax)",
          "Pidgeot (Tag Move (w/ Espeon - Psychic))"
        ],
        "total_pe": 396,
        "machine1_pe": 306,
        "machine2_pe": 0
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (4 thẻ, SPD TB 134 vs địch 85): Vượt tốc đánh trước 4/4 mục tiêu, khắc hệ 4/4 và dùng Slot #3 bật Gimmick kết liễu Ace!\n• Chiến lược 2 — Đua Top Low-PE Handicap (3 thẻ chính 306 PE, SPD TB 103): Vượt tốc 3/4 mục tiêu, giữ 0 Faint và ăn trọn thưởng Handicap PE thấp!"
    },
    {
      "battle_id": "B-07",
      "season": "Stardust Version 3",
      "mode": "Special Tag Battle (2vs2)",
      "is_2v2": true,
      "opponent_name": "Star Trainers Shaoro & Noble (Event Tag Battle SV3)",
      "event_or_rank": "Special Mode 2vs2 Trainer Tag Battle (Stardust Version 3 — 6 vs 6)",
      "reward_info": "Bonus Catch Time cho cả 2 máy & điểm xếp hạng đôi",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Infernape",
          "form": "Shaoro",
          "types": [
            "Fire",
            "Fighting"
          ],
          "move_type": "Fighting",
          "spd": 104,
          "role": "Hiệp 1 (Trái) • Z-Move (1-2-017)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/392.png",
          "weak_4x": [],
          "weak_2x": [
            "Water",
            "Ground",
            "Flying",
            "Psychic"
          ],
          "resists": [
            "Fire",
            "Grass",
            "Ice",
            "Bug",
            "Dark",
            "Steel"
          ],
          "immunities": []
        },
        {
          "slot": 2,
          "name": "Chandelure",
          "form": "Noble",
          "types": [
            "Ghost",
            "Fire"
          ],
          "move_type": "Ghost",
          "spd": 91,
          "role": "Hiệp 1 (Phải) • Z-Move (1-3-014)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/609.png",
          "weak_4x": [],
          "weak_2x": [
            "Water",
            "Ground",
            "Rock",
            "Ghost",
            "Dark"
          ],
          "resists": [
            "Fire",
            "Grass",
            "Ice",
            "Poison",
            "Bug",
            "Steel",
            "Fairy"
          ],
          "immunities": [
            "Normal",
            "Fighting"
          ]
        },
        {
          "slot": 3,
          "name": "Groudon",
          "form": "Shaoro",
          "types": [
            "Ground"
          ],
          "move_type": "Ground",
          "spd": 95,
          "role": "Hiệp 2 (Trái) • 6★ Earthquake (1-2-002)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/383.png",
          "weak_4x": [],
          "weak_2x": [
            "Water",
            "Grass",
            "Ice"
          ],
          "resists": [
            "Poison",
            "Rock"
          ],
          "immunities": [
            "Electric"
          ]
        },
        {
          "slot": 4,
          "name": "Grimmsnarl",
          "form": "Noble",
          "types": [
            "Dark",
            "Fairy"
          ],
          "move_type": "Fairy",
          "spd": 69,
          "role": "Hiệp 2 (Phải) • 6★ Spirit Break (1-3-009)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/861.png",
          "weak_4x": [],
          "weak_2x": [
            "Poison",
            "Steel",
            "Fairy"
          ],
          "resists": [
            "Ghost",
            "Dark"
          ],
          "immunities": [
            "Psychic",
            "Dragon"
          ]
        },
        {
          "slot": 5,
          "name": "Kommo-o",
          "form": "Shaoro Ace",
          "types": [
            "Dragon",
            "Fighting"
          ],
          "move_type": "Fighting",
          "spd": 103,
          "role": "Hiệp 3 (Trái) • 6★ Dynamax (1-2-006)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/784.png",
          "weak_4x": [
            "Fairy"
          ],
          "weak_2x": [
            "Ice",
            "Flying",
            "Psychic",
            "Dragon"
          ],
          "resists": [
            "Fire",
            "Water",
            "Electric",
            "Grass",
            "Bug",
            "Rock",
            "Dark"
          ],
          "immunities": []
        },
        {
          "slot": 6,
          "name": "Keldeo",
          "form": "Noble Ace",
          "types": [
            "Water",
            "Fighting"
          ],
          "move_type": "Fighting",
          "spd": 134,
          "role": "Hiệp 3 (Phải) • 6★ Dynamax (1-3-008)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/647.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Grass",
            "Flying",
            "Psychic",
            "Fairy"
          ],
          "resists": [
            "Fire",
            "Water",
            "Ice",
            "Bug",
            "Rock",
            "Dark",
            "Steel"
          ],
          "immunities": []
        }
      ],
      "opponent_analysis": "Đội hình 6 Pokémon (chỉ dùng thẻ từ Stardust Version 3 trở về trước): #1 Infernape (Shaoro) [SPD 104 • Fire/Fighting — sợ x2 Water, Ground, Flying]; #2 Chandelure (Noble) [SPD 91 • Ghost/Fire — sợ x2 Water, Ground, Rock]; #3 Groudon (Shaoro) [SPD 95 • Ground — sợ x2 Water, Grass, Ice]; #4 Grimmsnarl (Noble) [SPD 69 • Dark/Fairy — sợ x2 Poison, Steel, Fairy]; #5 Kommo-o (Shaoro Ace) [SPD 103 • Dragon/Fighting — sợ x4 Fairy]; #6 Keldeo (Noble Ace) [SPD 134 • Water/Fighting — sợ x2 Electric, Grass, Flying].",
      "recommended_attack_types": [
        {
          "type": "Fairy",
          "type_vi": "Tiên",
          "hit_count": 3,
          "x4_count": 1,
          "blocked_count": 1,
          "avg_mult": 1.75,
          "targets_hit": [
            "Grimmsnarl (x2)",
            "Kommo-o (x4)",
            "Keldeo (x2)"
          ]
        },
        {
          "type": "Flying",
          "type_vi": "Bay",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.5,
          "targets_hit": [
            "Infernape (x2)",
            "Kommo-o (x2)",
            "Keldeo (x2)"
          ]
        },
        {
          "type": "Psychic",
          "type_vi": "Tâm Linh",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.33,
          "targets_hit": [
            "Infernape (x2)",
            "Kommo-o (x2)",
            "Keldeo (x2)"
          ]
        },
        {
          "type": "Water",
          "type_vi": "Nước",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 2,
          "avg_mult": 1.33,
          "targets_hit": [
            "Infernape (x2)",
            "Chandelure (x2)",
            "Groudon (x2)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Stardust Version 3. Hệ ưu tiên: Fairy (Tiên — khắc 3/6), Flying (Bay — khắc 3/6), Psychic (Tâm Linh — khắc 3/6). Xếp 3 cặp thẻ trên Máy 1 + Máy 2 tương ứng với Hiệp 1 (#1–#2) -> Hiệp 2 (#3–#4) -> Hiệp 3 (#5–#6) sao cho SPD từng thẻ vượt SPD mục tiêu đối diện để giành Thanh Xanh đánh trước!",
      "optimal_power_team": [
        {
          "code": "1-1-001",
          "name": "Mewtwo",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Psychic"
          ],
          "move_name": "Psystrike",
          "move_type": "Psychic",
          "special_mechanic": "None",
          "poke_energy": 158,
          "hp": 172,
          "speed": 140,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png",
          "assigned_target": "#1 Infernape (x2)",
          "assigned_target_spd": 104,
          "spd_diff": 36,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+36 SPD so với Infernape SPD 104)",
          "counters_targets": [
            "Infernape (x2)",
            "Kommo-o (x2)",
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            0,
            4,
            5
          ],
          "defense_note": "Kháng đòn Infernape (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Infernape)"
        },
        {
          "code": "1-3-011",
          "name": "Sceptile",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Grass"
          ],
          "move_name": "Leaf Storm",
          "move_type": "Grass",
          "special_mechanic": "Mega Evolution (Mega Sceptile)",
          "poke_energy": 128,
          "hp": 134,
          "speed": 129,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/254.png",
          "assigned_target": "#3 Groudon (x2)",
          "assigned_target_spd": 95,
          "spd_diff": 34,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+34 SPD so với Groudon SPD 95)",
          "counters_targets": [
            "Groudon (x2)",
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            2,
            5
          ],
          "defense_note": "Kháng đòn Groudon (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #3 Groudon)"
        },
        {
          "code": "1-3-020",
          "name": "Alakazam",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Psychic"
          ],
          "move_name": "Psychic",
          "move_type": "Psychic",
          "special_mechanic": "Tag Move (w/ Galarian Rapidash - Psycho Cut)",
          "poke_energy": 120,
          "hp": 119,
          "speed": 129,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/65.png",
          "assigned_target": "#5 Kommo-o (x2)",
          "assigned_target_spd": 103,
          "spd_diff": 26,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+26 SPD so với Kommo-o SPD 103)",
          "counters_targets": [
            "Infernape (x2)",
            "Kommo-o (x2)",
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            0,
            4,
            5
          ],
          "defense_note": "Kháng đòn Kommo-o (x0.5)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #5 Kommo-o)"
        }
      ],
      "optimal_partner_2v2_team": [
        {
          "code": "1-3-005",
          "name": "Greninja",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Water",
            "Dark"
          ],
          "move_name": "Dark Pulse",
          "move_type": "Dark",
          "special_mechanic": "Z-Move (Black Hole Eclipse)",
          "poke_energy": 142,
          "hp": 151,
          "speed": 146,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/658.png",
          "assigned_target": "#2 Chandelure (x2)",
          "assigned_target_spd": 91,
          "spd_diff": 55,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+55 SPD so với Chandelure SPD 91)",
          "counters_targets": [
            "Chandelure (x2)"
          ],
          "se_target_indices": [
            1
          ],
          "defense_note": "Kháng đòn Chandelure (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #2 Chandelure)"
        },
        {
          "code": "1-3-003",
          "name": "Solgaleo",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Psychic",
            "Steel"
          ],
          "move_name": "Sunsteel Strike",
          "move_type": "Steel",
          "special_mechanic": "None",
          "poke_energy": 172,
          "hp": 223,
          "speed": 115,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/791.png",
          "assigned_target": "#4 Grimmsnarl (x2)",
          "assigned_target_spd": 69,
          "spd_diff": 46,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+46 SPD so với Grimmsnarl SPD 69)",
          "counters_targets": [
            "Grimmsnarl (x2)"
          ],
          "se_target_indices": [
            3
          ],
          "defense_note": "Kháng đòn Grimmsnarl (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #4 Grimmsnarl)"
        },
        {
          "code": "1-3-006",
          "name": "Zeraora",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Electric"
          ],
          "move_name": "Plasma Fists",
          "move_type": "Electric",
          "special_mechanic": "Z-Move (Gigavolt Havoc)",
          "poke_energy": 158,
          "hp": 170,
          "speed": 170,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/807.png",
          "assigned_target": "#6 Keldeo (x2)",
          "assigned_target_spd": 134,
          "spd_diff": 36,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+36 SPD so với Keldeo SPD 134)",
          "counters_targets": [
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            5
          ],
          "defense_note": "Nhận sát thương thường từ Keldeo (x1)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #6 Keldeo)"
        }
      ],
      "optimal_low_pe_score_team": [
        {
          "code": "1-2-062",
          "name": "Alakazam",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Psychic"
          ],
          "move_name": "Psychic",
          "move_type": "Psychic",
          "special_mechanic": "None",
          "poke_energy": 88,
          "hp": 87,
          "speed": 93,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/65.png",
          "assigned_target": "#1 Infernape (x2)",
          "assigned_target_spd": 104,
          "spd_diff": -11,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Infernape + Bấm First Attack (93 vs 104)",
          "counters_targets": [
            "Infernape (x2)",
            "Kommo-o (x2)",
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            0,
            4,
            5
          ],
          "defense_note": "Kháng đòn Infernape (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Infernape)"
        },
        {
          "code": "1-3-031",
          "name": "Sceptile",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Grass"
          ],
          "move_name": "Giga Drain",
          "move_type": "Grass",
          "special_mechanic": "None",
          "poke_energy": 104,
          "hp": 110,
          "speed": 105,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/254.png",
          "assigned_target": "#3 Groudon (x2)",
          "assigned_target_spd": 95,
          "spd_diff": 10,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+10 SPD so với Groudon SPD 95)",
          "counters_targets": [
            "Groudon (x2)",
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            2,
            5
          ],
          "defense_note": "Kháng đòn Groudon (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #3 Groudon)"
        },
        {
          "code": "1-3-017",
          "name": "Pidgeot",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Normal",
            "Flying"
          ],
          "move_name": "Hurricane",
          "move_type": "Flying",
          "special_mechanic": "Tag Move (w/ Espeon - Psychic)",
          "poke_energy": 118,
          "hp": 150,
          "speed": 112,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/18.png",
          "assigned_target": "#5 Kommo-o (x2)",
          "assigned_target_spd": 103,
          "spd_diff": 9,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+9 SPD so với Kommo-o SPD 103)",
          "counters_targets": [
            "Infernape (x2)",
            "Kommo-o (x2)",
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            0,
            4,
            5
          ],
          "defense_note": "Nhận sát thương thường từ Kommo-o (x1)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #5 Kommo-o)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [
        {
          "code": "1-2-026",
          "name": "Meowscarada",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Grass",
            "Dark"
          ],
          "move_name": "Night Slash",
          "move_type": "Dark",
          "special_mechanic": "None",
          "poke_energy": 92,
          "hp": 103,
          "speed": 96,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/908.png",
          "assigned_target": "#2 Chandelure (x2)",
          "assigned_target_spd": 91,
          "spd_diff": 5,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+5 SPD so với Chandelure SPD 91)",
          "counters_targets": [
            "Chandelure (x2)"
          ],
          "se_target_indices": [
            1
          ],
          "defense_note": "Kháng đòn Chandelure (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #2 Chandelure)"
        },
        {
          "code": "1-2-040",
          "name": "Empoleon",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Water",
            "Steel"
          ],
          "move_name": "Steel Wing",
          "move_type": "Steel",
          "special_mechanic": "Z-Move (Corkscrew Crash)",
          "poke_energy": 92,
          "hp": 109,
          "speed": 49,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/395.png",
          "assigned_target": "#4 Grimmsnarl (x2)",
          "assigned_target_spd": 69,
          "spd_diff": -20,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Grimmsnarl + Bấm First Attack (49 vs 69)",
          "counters_targets": [
            "Grimmsnarl (x2)"
          ],
          "se_target_indices": [
            3
          ],
          "defense_note": "Kháng đòn Grimmsnarl (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #4 Grimmsnarl)"
        },
        {
          "code": "1-3-019",
          "name": "Pikachu",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Electric"
          ],
          "move_name": "Thunderbolt",
          "move_type": "Electric",
          "special_mechanic": "Tag Move (w/ Zekrom - Fusion Bolt)",
          "poke_energy": 108,
          "hp": 125,
          "speed": 127,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
          "assigned_target": "#6 Keldeo (x2)",
          "assigned_target_spd": 134,
          "spd_diff": -7,
          "outspeeds_target": false,
          "spd_verdict": "🟧 Kém 7 SPD vs Keldeo (134) → Bấm First Attack Chance!",
          "counters_targets": [
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            5
          ],
          "defense_note": "Nhận sát thương thường từ Keldeo (x1)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #6 Keldeo)"
        }
      ],
      "power_compliance": {
        "covered_count": 6,
        "opponent_total": 6,
        "outspeed_count": 6,
        "safe_defense_count": 6,
        "team_total": 6,
        "avg_speed": 138,
        "avg_opp_speed": 99,
        "gimmick_users": [
          "Sceptile (Mega Evolution (Mega Sceptile))",
          "Alakazam (Tag Move (w/ Galarian Rapidash - Psycho Cut))",
          "Greninja (Z-Move (Black Hole Eclipse))",
          "Zeraora (Z-Move (Gigavolt Havoc))"
        ],
        "total_pe": 878,
        "machine1_pe": 406,
        "machine2_pe": 472
      },
      "low_pe_compliance": {
        "covered_count": 6,
        "opponent_total": 6,
        "outspeed_count": 3,
        "safe_defense_count": 5,
        "team_total": 6,
        "avg_speed": 97,
        "avg_opp_speed": 99,
        "gimmick_users": [
          "Pidgeot (Tag Move (w/ Espeon - Psychic))",
          "Empoleon (Z-Move (Corkscrew Crash))",
          "Pikachu (Tag Move (w/ Zekrom - Fusion Bolt))"
        ],
        "total_pe": 602,
        "machine1_pe": 310,
        "machine2_pe": 292
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (6 thẻ 2 máy, SPD TB 138 vs địch 99): Vượt tốc đánh trước 6/6 mục tiêu (6/6 an toàn tuyệt đối), khắc hệ 6/6!\n• Chiến lược 2 — Đua Top Low-PE Handicap (Máy 1: 310 PE • Máy 2: 292 PE, SPD TB 97): Tận dụng thẻ 3★–4★ tốc độ cao + Gimmick Hiệp 3 (Pidgeot (Tag Move (w/ Espeon - Psychic)), Empoleon (Z-Move (Corkscrew Crash)), Pikachu (Tag Move (w/ Zekrom - Fusion Bolt))) để vừa cướp lượt vừa nhân hệ số điểm cao!"
    },
    {
      "battle_id": "B-08",
      "season": "Stardust Version 3",
      "mode": "Special Tag Battle (2vs2)",
      "is_2v2": true,
      "opponent_name": "Tag Battle Challenge: Star Trainer Takeru & Junior Trainer Hotaka (SV3)",
      "event_or_rank": "Giải Đôi Tag Battle Challenge ID & SG (Mốc 100.000+ điểm — 6 vs 6)",
      "reward_info": "Đạt 100.000+ điểm đôi: Thẻ Special 'Urshifu' (ID) / 'Darkrai' (SG)",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Turtwig",
          "form": "Hotaka",
          "types": [
            "Grass"
          ],
          "move_type": "Grass",
          "spd": 36,
          "role": "Hiệp 1 (Trái) • Absorb (1-2-032)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/387.png",
          "weak_4x": [],
          "weak_2x": [
            "Fire",
            "Ice",
            "Poison",
            "Flying",
            "Bug"
          ],
          "resists": [
            "Water",
            "Electric",
            "Grass",
            "Ground"
          ],
          "immunities": []
        },
        {
          "slot": 2,
          "name": "Skeledirge",
          "form": "Takeru",
          "types": [
            "Fire",
            "Ghost"
          ],
          "move_type": "Ghost",
          "spd": 53,
          "role": "Hiệp 1 (Phải) • Hex (1-2-027)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/911.png",
          "weak_4x": [],
          "weak_2x": [
            "Water",
            "Ground",
            "Rock",
            "Ghost",
            "Dark"
          ],
          "resists": [
            "Fire",
            "Grass",
            "Ice",
            "Poison",
            "Bug",
            "Steel",
            "Fairy"
          ],
          "immunities": [
            "Normal",
            "Fighting"
          ]
        },
        {
          "slot": 3,
          "name": "Grotle",
          "form": "Hotaka",
          "types": [
            "Grass"
          ],
          "move_type": "Grass",
          "spd": 42,
          "role": "Hiệp 2 (Trái) • Razor Leaf (1-2-033)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/388.png",
          "weak_4x": [],
          "weak_2x": [
            "Fire",
            "Ice",
            "Poison",
            "Flying",
            "Bug"
          ],
          "resists": [
            "Water",
            "Electric",
            "Grass",
            "Ground"
          ],
          "immunities": []
        },
        {
          "slot": 4,
          "name": "Meowscarada",
          "form": "Takeru",
          "types": [
            "Grass",
            "Dark"
          ],
          "move_type": "Dark",
          "spd": 96,
          "role": "Hiệp 2 (Phải) • Night Slash (1-2-026)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/908.png",
          "weak_4x": [
            "Bug"
          ],
          "weak_2x": [
            "Fire",
            "Ice",
            "Fighting",
            "Poison",
            "Flying",
            "Fairy"
          ],
          "resists": [
            "Water",
            "Electric",
            "Grass",
            "Ground",
            "Ghost",
            "Dark"
          ],
          "immunities": [
            "Psychic"
          ]
        },
        {
          "slot": 5,
          "name": "Pikachu",
          "form": "Hotaka Ace",
          "types": [
            "Electric"
          ],
          "move_type": "Electric",
          "spd": 127,
          "role": "Hiệp 3 (Trái) • Tag Move (1-3-019)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
          "weak_4x": [],
          "weak_2x": [
            "Ground"
          ],
          "resists": [
            "Electric",
            "Flying",
            "Steel"
          ],
          "immunities": []
        },
        {
          "slot": 6,
          "name": "Charizard",
          "form": "Mega Charizard X (Takeru)",
          "types": [
            "Fire",
            "Dragon"
          ],
          "move_type": "Fire",
          "spd": 105,
          "role": "Hiệp 3 (Phải) • 6★ Mega Ace (L-SV3-02)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10034.png",
          "weak_4x": [],
          "weak_2x": [
            "Ground",
            "Rock",
            "Dragon"
          ],
          "resists": [
            "Fire",
            "Electric",
            "Grass",
            "Bug",
            "Steel"
          ],
          "immunities": []
        }
      ],
      "opponent_analysis": "Đội hình 6 Pokémon (chỉ dùng thẻ từ Stardust Version 3 trở về trước): #1 Turtwig (Hotaka) [SPD 36 • Grass — sợ x2 Fire, Ice, Poison]; #2 Skeledirge (Takeru) [SPD 53 • Fire/Ghost — sợ x2 Water, Ground, Rock]; #3 Grotle (Hotaka) [SPD 42 • Grass — sợ x2 Fire, Ice, Poison]; #4 Meowscarada (Takeru) [SPD 96 • Grass/Dark — sợ x4 Bug]; #5 Pikachu (Hotaka Ace) [SPD 127 • Electric — sợ x2 Ground]; #6 Charizard (Mega Charizard X (Takeru)) [SPD 105 • Fire/Dragon — sợ x2 Ground, Rock, Dragon].",
      "recommended_attack_types": [
        {
          "type": "Bug",
          "type_vi": "Bọ",
          "hit_count": 3,
          "x4_count": 1,
          "blocked_count": 2,
          "avg_mult": 1.62,
          "targets_hit": [
            "Turtwig (x2)",
            "Grotle (x2)",
            "Meowscarada (x4)"
          ]
        },
        {
          "type": "Ice",
          "type_vi": "Băng",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.42,
          "targets_hit": [
            "Turtwig (x2)",
            "Grotle (x2)",
            "Meowscarada (x2)"
          ]
        },
        {
          "type": "Poison",
          "type_vi": "Độc",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.42,
          "targets_hit": [
            "Turtwig (x2)",
            "Grotle (x2)",
            "Meowscarada (x2)"
          ]
        },
        {
          "type": "Flying",
          "type_vi": "Bay",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.42,
          "targets_hit": [
            "Turtwig (x2)",
            "Grotle (x2)",
            "Meowscarada (x2)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Stardust Version 3. Hệ ưu tiên: Bug (Bọ — khắc 3/6), Ice (Băng — khắc 3/6), Poison (Độc — khắc 3/6). Xếp 3 cặp thẻ trên Máy 1 + Máy 2 tương ứng với Hiệp 1 (#1–#2) -> Hiệp 2 (#3–#4) -> Hiệp 3 (#5–#6) sao cho SPD từng thẻ vượt SPD mục tiêu đối diện để giành Thanh Xanh đánh trước!",
      "optimal_power_team": [
        {
          "code": "1-2-008",
          "name": "Reshiram",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Dragon",
            "Fire"
          ],
          "move_name": "Fusion Flare",
          "move_type": "Fire",
          "special_mechanic": "None",
          "poke_energy": 162,
          "hp": 169,
          "speed": 100,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/643.png",
          "assigned_target": "#1 Turtwig (x2)",
          "assigned_target_spd": 36,
          "spd_diff": 64,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+64 SPD so với Turtwig SPD 36)",
          "counters_targets": [
            "Turtwig (x2)",
            "Grotle (x2)",
            "Meowscarada (x2)"
          ],
          "se_target_indices": [
            0,
            2,
            3
          ],
          "defense_note": "Kháng đòn Turtwig (x0.25)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Turtwig)"
        },
        {
          "code": "1-3-002",
          "name": "Ho-Oh",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fire",
            "Flying"
          ],
          "move_name": "Sacred Fire",
          "move_type": "Fire",
          "special_mechanic": "None",
          "poke_energy": 172,
          "hp": 187,
          "speed": 107,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/250.png",
          "assigned_target": "#3 Grotle (x2)",
          "assigned_target_spd": 42,
          "spd_diff": 65,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+65 SPD so với Grotle SPD 42)",
          "counters_targets": [
            "Turtwig (x2)",
            "Grotle (x2)",
            "Meowscarada (x2)"
          ],
          "se_target_indices": [
            0,
            2,
            3
          ],
          "defense_note": "Kháng đòn Grotle (x0.25)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #3 Grotle)"
        },
        {
          "code": "1-1-020",
          "name": "Flygon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ground",
            "Dragon"
          ],
          "move_name": "Earthquake",
          "move_type": "Ground",
          "special_mechanic": "Dynamax",
          "poke_energy": 114,
          "hp": 132,
          "speed": 99,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
          "assigned_target": "#5 Pikachu (x2)",
          "assigned_target_spd": 127,
          "spd_diff": -28,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Miễn nhiễm x0 đòn của Pikachu (SPD 99 vs 127)",
          "counters_targets": [
            "Skeledirge (x2)",
            "Pikachu (x2)",
            "Charizard (x2)"
          ],
          "se_target_indices": [
            1,
            4,
            5
          ],
          "defense_note": "Miễn nhiễm đòn Pikachu (x0)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #5 Pikachu)"
        }
      ],
      "optimal_partner_2v2_team": [
        {
          "code": "1-3-010",
          "name": "Zygarde",
          "form": "Complete Forme",
          "season": "Stardust Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Dragon",
            "Ground"
          ],
          "move_name": "Land's Wrath",
          "move_type": "Ground",
          "special_mechanic": "None",
          "poke_energy": 164,
          "hp": 286,
          "speed": 103,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10120.png",
          "assigned_target": "#2 Skeledirge (x2)",
          "assigned_target_spd": 53,
          "spd_diff": 50,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+50 SPD so với Skeledirge SPD 53)",
          "counters_targets": [
            "Skeledirge (x2)",
            "Pikachu (x2)",
            "Charizard (x2)"
          ],
          "se_target_indices": [
            1,
            4,
            5
          ],
          "defense_note": "Nhận sát thương thường từ Skeledirge (x1)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #2 Skeledirge)"
        },
        {
          "code": "1-3-008",
          "name": "Keldeo",
          "form": "Resolute Form",
          "season": "Stardust Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Water",
            "Fighting"
          ],
          "move_name": "Secret Sword",
          "move_type": "Fighting",
          "special_mechanic": "Dynamax",
          "poke_energy": 158,
          "hp": 179,
          "speed": 134,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10024.png",
          "assigned_target": "#4 Meowscarada (x2)",
          "assigned_target_spd": 96,
          "spd_diff": 38,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+38 SPD so với Meowscarada SPD 96)",
          "counters_targets": [
            "Meowscarada (x2)"
          ],
          "se_target_indices": [
            3
          ],
          "defense_note": "Kháng đòn Meowscarada (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #4 Meowscarada)"
        },
        {
          "code": "1-1-005",
          "name": "Tyranitar",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Rock",
            "Dark"
          ],
          "move_name": "Stone Edge",
          "move_type": "Rock",
          "special_mechanic": "Dynamax",
          "poke_energy": 144,
          "hp": 169,
          "speed": 69,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/248.png",
          "assigned_target": "#6 Charizard (x2)",
          "assigned_target_spd": 105,
          "spd_diff": -36,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Charizard + Bấm First Attack (69 vs 105)",
          "counters_targets": [
            "Skeledirge (x2)",
            "Charizard (x2)"
          ],
          "se_target_indices": [
            1,
            5
          ],
          "defense_note": "Kháng đòn Charizard (x0.5)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #6 Charizard)"
        }
      ],
      "optimal_low_pe_score_team": [
        {
          "code": "1-1-015",
          "name": "Pidgeot",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Normal",
            "Flying"
          ],
          "move_name": "Hurricane",
          "move_type": "Flying",
          "special_mechanic": "Mega Evolution (Mega Pidgeot)",
          "poke_energy": 100,
          "hp": 127,
          "speed": 93,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/18.png",
          "assigned_target": "#1 Turtwig (x2)",
          "assigned_target_spd": 36,
          "spd_diff": 57,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+57 SPD so với Turtwig SPD 36)",
          "counters_targets": [
            "Turtwig (x2)",
            "Grotle (x2)",
            "Meowscarada (x2)"
          ],
          "se_target_indices": [
            0,
            2,
            3
          ],
          "defense_note": "Kháng đòn Turtwig (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Turtwig)"
        },
        {
          "code": "1-1-037",
          "name": "Cinderace",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Fire"
          ],
          "move_name": "Blaze Kick",
          "move_type": "Fire",
          "special_mechanic": "None",
          "poke_energy": 90,
          "hp": 103,
          "speed": 90,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/815.png",
          "assigned_target": "#3 Grotle (x2)",
          "assigned_target_spd": 42,
          "spd_diff": 48,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+48 SPD so với Grotle SPD 42)",
          "counters_targets": [
            "Turtwig (x2)",
            "Grotle (x2)",
            "Meowscarada (x2)"
          ],
          "se_target_indices": [
            0,
            2,
            3
          ],
          "defense_note": "Kháng đòn Grotle (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #3 Grotle)"
        },
        {
          "code": "1-1-020",
          "name": "Flygon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ground",
            "Dragon"
          ],
          "move_name": "Earthquake",
          "move_type": "Ground",
          "special_mechanic": "Dynamax",
          "poke_energy": 114,
          "hp": 132,
          "speed": 99,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
          "assigned_target": "#5 Pikachu (x2)",
          "assigned_target_spd": 127,
          "spd_diff": -28,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Miễn nhiễm x0 đòn của Pikachu (SPD 99 vs 127)",
          "counters_targets": [
            "Skeledirge (x2)",
            "Pikachu (x2)",
            "Charizard (x2)"
          ],
          "se_target_indices": [
            1,
            4,
            5
          ],
          "defense_note": "Miễn nhiễm đòn Pikachu (x0)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #5 Pikachu)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [
        {
          "code": "1-1-050",
          "name": "Weavile",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Dark",
            "Ice"
          ],
          "move_name": "Night Slash",
          "move_type": "Dark",
          "special_mechanic": "None",
          "poke_energy": 90,
          "hp": 98,
          "speed": 97,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/461.png",
          "assigned_target": "#2 Skeledirge (x2)",
          "assigned_target_spd": 53,
          "spd_diff": 44,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+44 SPD so với Skeledirge SPD 53)",
          "counters_targets": [
            "Skeledirge (x2)"
          ],
          "se_target_indices": [
            1
          ],
          "defense_note": "Kháng đòn Skeledirge (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #2 Skeledirge)"
        },
        {
          "code": "1-2-037",
          "name": "Infernape",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Fire",
            "Fighting"
          ],
          "move_name": "Brick Break",
          "move_type": "Fighting",
          "special_mechanic": "Z-Move (All-Out Pummeling)",
          "poke_energy": 92,
          "hp": 103,
          "speed": 84,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/392.png",
          "assigned_target": "#4 Meowscarada (x2)",
          "assigned_target_spd": 96,
          "spd_diff": -12,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Meowscarada + Bấm First Attack (84 vs 96)",
          "counters_targets": [
            "Meowscarada (x2)"
          ],
          "se_target_indices": [
            3
          ],
          "defense_note": "Kháng đòn Meowscarada (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #4 Meowscarada)"
        },
        {
          "code": "1-3-013",
          "name": "Swampert",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Water",
            "Ground"
          ],
          "move_name": "Earthquake",
          "move_type": "Ground",
          "special_mechanic": "Mega Evolution (Mega Swampert)",
          "poke_energy": 128,
          "hp": 166,
          "speed": 67,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/260.png",
          "assigned_target": "#6 Charizard (x2)",
          "assigned_target_spd": 105,
          "spd_diff": -38,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Charizard + Bấm First Attack (67 vs 105)",
          "counters_targets": [
            "Skeledirge (x2)",
            "Pikachu (x2)",
            "Charizard (x2)"
          ],
          "se_target_indices": [
            1,
            4,
            5
          ],
          "defense_note": "Kháng đòn Charizard (x0.5)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #6 Charizard)"
        }
      ],
      "power_compliance": {
        "covered_count": 6,
        "opponent_total": 6,
        "outspeed_count": 4,
        "safe_defense_count": 6,
        "team_total": 6,
        "avg_speed": 102,
        "avg_opp_speed": 76,
        "gimmick_users": [
          "Flygon (Dynamax)",
          "Keldeo (Dynamax)",
          "Tyranitar (Dynamax)"
        ],
        "total_pe": 914,
        "machine1_pe": 448,
        "machine2_pe": 466
      },
      "low_pe_compliance": {
        "covered_count": 6,
        "opponent_total": 6,
        "outspeed_count": 3,
        "safe_defense_count": 6,
        "team_total": 6,
        "avg_speed": 88,
        "avg_opp_speed": 76,
        "gimmick_users": [
          "Pidgeot (Mega Evolution (Mega Pidgeot))",
          "Flygon (Dynamax)",
          "Infernape (Z-Move (All-Out Pummeling))",
          "Swampert (Mega Evolution (Mega Swampert))"
        ],
        "total_pe": 614,
        "machine1_pe": 304,
        "machine2_pe": 310
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (6 thẻ 2 máy, SPD TB 102 vs địch 76): Vượt tốc đánh trước 4/6 mục tiêu (6/6 an toàn tuyệt đối), khắc hệ 6/6!\n• Chiến lược 2 — Đua Top Low-PE Handicap (Máy 1: 304 PE • Máy 2: 310 PE, SPD TB 88): Tận dụng thẻ 3★–4★ tốc độ cao + Gimmick Hiệp 3 (Pidgeot (Mega Evolution (Mega Pidgeot)), Flygon (Dynamax), Infernape (Z-Move (All-Out Pummeling))) để vừa cướp lượt vừa nhân hệ số điểm cao!"
    },
    {
      "battle_id": "B-09",
      "season": "Stardust Version 4",
      "mode": "Trainer Battle",
      "is_2v2": false,
      "opponent_name": "Hot Trainer Yusuke",
      "event_or_rank": "Vòng Loại Ultimate Challenge & Battle Score Cup (Tháng 2–3/2026)",
      "reward_info": "SG: Thẻ 'Mew' Silver & Gold + vé Chung kết; ID: Thẻ 'Gyarados' Silver & 'Urshifu' Gold",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Umbreon",
          "form": null,
          "types": [
            "Dark"
          ],
          "move_type": "Dark",
          "spd": 64,
          "role": "Hiệp 1 • Mở màn (1-1-013)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/197.png",
          "weak_4x": [],
          "weak_2x": [
            "Fighting",
            "Bug",
            "Fairy"
          ],
          "resists": [
            "Ghost",
            "Dark"
          ],
          "immunities": [
            "Psychic"
          ]
        },
        {
          "slot": 2,
          "name": "Obstagoon",
          "form": null,
          "types": [
            "Dark",
            "Normal"
          ],
          "move_type": "Dark",
          "spd": 103,
          "role": "Hiệp 2 • Tag Move (1-4-020)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/862.png",
          "weak_4x": [
            "Fighting"
          ],
          "weak_2x": [
            "Bug",
            "Fairy"
          ],
          "resists": [
            "Dark"
          ],
          "immunities": [
            "Psychic",
            "Ghost"
          ]
        },
        {
          "slot": 3,
          "name": "Goodra",
          "form": null,
          "types": [
            "Dragon"
          ],
          "move_type": "Dragon",
          "spd": 91,
          "role": "Hiệp 3 • Dynamax (1-4-015)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/706.png",
          "weak_4x": [],
          "weak_2x": [
            "Ice",
            "Dragon",
            "Fairy"
          ],
          "resists": [
            "Fire",
            "Water",
            "Electric",
            "Grass"
          ],
          "immunities": []
        },
        {
          "slot": 4,
          "name": "Cinderace",
          "form": null,
          "types": [
            "Fire"
          ],
          "move_type": "Fire",
          "spd": 109,
          "role": "Át chủ bài • Pyro Ball (1-1-022)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/815.png",
          "weak_4x": [],
          "weak_2x": [
            "Water",
            "Ground",
            "Rock"
          ],
          "resists": [
            "Fire",
            "Grass",
            "Ice",
            "Bug",
            "Steel",
            "Fairy"
          ],
          "immunities": []
        }
      ],
      "opponent_analysis": "Đội hình 4 Pokémon (chỉ dùng thẻ từ Stardust Version 4 trở về trước): #1 Umbreon [SPD 64 • Dark — sợ x2 Fighting, Bug, Fairy]; #2 Obstagoon [SPD 103 • Dark/Normal — sợ x4 Fighting]; #3 Goodra [SPD 91 • Dragon — sợ x2 Ice, Dragon, Fairy]; #4 Cinderace [SPD 109 • Fire — sợ x2 Water, Ground, Rock].",
      "recommended_attack_types": [
        {
          "type": "Fairy",
          "type_vi": "Tiên",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.62,
          "targets_hit": [
            "Umbreon (x2)",
            "Obstagoon (x2)",
            "Goodra (x2)"
          ]
        },
        {
          "type": "Fighting",
          "type_vi": "Giác Đấu",
          "hit_count": 2,
          "x4_count": 1,
          "blocked_count": 0,
          "avg_mult": 2.0,
          "targets_hit": [
            "Umbreon (x2)",
            "Obstagoon (x4)"
          ]
        },
        {
          "type": "Bug",
          "type_vi": "Bọ",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.38,
          "targets_hit": [
            "Umbreon (x2)",
            "Obstagoon (x2)"
          ]
        },
        {
          "type": "Ground",
          "type_vi": "Đất",
          "hit_count": 1,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.25,
          "targets_hit": [
            "Cinderace (x2)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Stardust Version 4. Hệ ưu tiên: Fairy (Tiên — khắc 3/4), Fighting (Giác Đấu — khắc 2/4), Bug (Bọ — khắc 2/4). Ghép trực tiếp 4 Slot theo từng hiệp để SPD phe ta cao hơn SPD từng Pokémon của Trainer (giành Thanh Xanh đánh trước) và luân phiên tránh Tired.",
      "optimal_power_team": [
        {
          "code": "1-4-003",
          "name": "Xerneas",
          "form": null,
          "season": "Stardust Version 4",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fairy"
          ],
          "move_name": "Moonblast",
          "move_type": "Fairy",
          "special_mechanic": "Dynamax",
          "poke_energy": 178,
          "hp": 217,
          "speed": 121,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/716.png",
          "assigned_target": "#1 Umbreon (x2)",
          "assigned_target_spd": 64,
          "spd_diff": 57,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+57 SPD so với Umbreon SPD 64)",
          "counters_targets": [
            "Umbreon (x2)",
            "Obstagoon (x2)",
            "Goodra (x2)"
          ],
          "se_target_indices": [
            0,
            1,
            2
          ],
          "defense_note": "Kháng đòn Umbreon (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Umbreon)"
        },
        {
          "code": "1-3-008",
          "name": "Keldeo",
          "form": "Resolute Form",
          "season": "Stardust Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Water",
            "Fighting"
          ],
          "move_name": "Secret Sword",
          "move_type": "Fighting",
          "special_mechanic": "Dynamax",
          "poke_energy": 158,
          "hp": 179,
          "speed": 134,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10024.png",
          "assigned_target": "#2 Obstagoon (x4)",
          "assigned_target_spd": 103,
          "spd_diff": 31,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+31 SPD so với Obstagoon SPD 103)",
          "counters_targets": [
            "Umbreon (x2)",
            "Obstagoon (x4)"
          ],
          "se_target_indices": [
            0,
            1
          ],
          "defense_note": "Kháng đòn Obstagoon (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Obstagoon)"
        },
        {
          "code": "1-1-020",
          "name": "Flygon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ground",
            "Dragon"
          ],
          "move_name": "Earthquake",
          "move_type": "Ground",
          "special_mechanic": "Dynamax",
          "poke_energy": 114,
          "hp": 132,
          "speed": 99,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
          "assigned_target": "#4 Cinderace (x2)",
          "assigned_target_spd": 109,
          "spd_diff": -10,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Cinderace + Bấm First Attack (99 vs 109)",
          "counters_targets": [
            "Cinderace (x2)"
          ],
          "se_target_indices": [
            3
          ],
          "defense_note": "Kháng đòn Cinderace (x0.5)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Cinderace)"
        },
        {
          "code": "1-4-007",
          "name": "Mimikyu",
          "form": null,
          "season": "Stardust Version 4",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Ghost",
            "Fairy"
          ],
          "move_name": "Play Rough",
          "move_type": "Fairy",
          "special_mechanic": "Z-Move (Let's Snuggle Forever)",
          "poke_energy": 142,
          "hp": 133,
          "speed": 118,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/778.png",
          "assigned_target": "#3 Goodra (x2)",
          "assigned_target_spd": 91,
          "spd_diff": 27,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+27 SPD so với Goodra SPD 91)",
          "counters_targets": [
            "Umbreon (x2)",
            "Obstagoon (x2)",
            "Goodra (x2)"
          ],
          "se_target_indices": [
            0,
            1,
            2
          ],
          "defense_note": "Miễn nhiễm đòn Goodra (x0)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Goodra)"
        }
      ],
      "optimal_partner_2v2_team": [],
      "optimal_low_pe_score_team": [
        {
          "code": "1-2-037",
          "name": "Infernape",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Fire",
            "Fighting"
          ],
          "move_name": "Brick Break",
          "move_type": "Fighting",
          "special_mechanic": "Z-Move (All-Out Pummeling)",
          "poke_energy": 92,
          "hp": 103,
          "speed": 84,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/392.png",
          "assigned_target": "#1 Umbreon (x2)",
          "assigned_target_spd": 64,
          "spd_diff": 20,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+20 SPD so với Umbreon SPD 64)",
          "counters_targets": [
            "Umbreon (x2)",
            "Obstagoon (x4)"
          ],
          "se_target_indices": [
            0,
            1
          ],
          "defense_note": "Kháng đòn Umbreon (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Umbreon)"
        },
        {
          "code": "R-1-2",
          "name": "Lucario",
          "form": null,
          "season": "Stardust Series (Regular Special)",
          "stars": null,
          "grade_category": "Regular Special",
          "types": [
            "Fighting",
            "Steel"
          ],
          "move_name": "Focus Blast",
          "move_type": "Fighting",
          "special_mechanic": "Dynamax",
          "poke_energy": 102,
          "hp": 110,
          "speed": 80,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png",
          "assigned_target": "#2 Obstagoon (x4)",
          "assigned_target_spd": 103,
          "spd_diff": -23,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Obstagoon + Bấm First Attack (80 vs 103)",
          "counters_targets": [
            "Umbreon (x2)",
            "Obstagoon (x4)"
          ],
          "se_target_indices": [
            0,
            1
          ],
          "defense_note": "Kháng đòn Obstagoon (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Obstagoon)"
        },
        {
          "code": "1-1-020",
          "name": "Flygon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ground",
            "Dragon"
          ],
          "move_name": "Earthquake",
          "move_type": "Ground",
          "special_mechanic": "Dynamax",
          "poke_energy": 114,
          "hp": 132,
          "speed": 99,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
          "assigned_target": "#4 Cinderace (x2)",
          "assigned_target_spd": 109,
          "spd_diff": -10,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Cinderace + Bấm First Attack (99 vs 109)",
          "counters_targets": [
            "Cinderace (x2)"
          ],
          "se_target_indices": [
            3
          ],
          "defense_note": "Kháng đòn Cinderace (x0.5)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Cinderace)"
        },
        {
          "code": "1-4-047",
          "name": "Alolan Ninetales",
          "form": "Alolan Form",
          "season": "Stardust Version 4",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Ice",
            "Fairy"
          ],
          "move_name": "Aurora Beam",
          "move_type": "Ice",
          "special_mechanic": "None",
          "poke_energy": 100,
          "hp": 113,
          "speed": 96,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10104.png",
          "assigned_target": "#3 Goodra (x2)",
          "assigned_target_spd": 91,
          "spd_diff": 5,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+5 SPD so với Goodra SPD 91)",
          "counters_targets": [
            "Goodra (x2)"
          ],
          "se_target_indices": [
            2
          ],
          "defense_note": "Miễn nhiễm đòn Goodra (x0)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Goodra)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [],
      "power_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 3,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 118,
        "avg_opp_speed": 92,
        "gimmick_users": [
          "Xerneas (Dynamax)",
          "Keldeo (Dynamax)",
          "Flygon (Dynamax)",
          "Mimikyu (Z-Move (Let's Snuggle Forever))"
        ],
        "total_pe": 592,
        "machine1_pe": 450,
        "machine2_pe": 0
      },
      "low_pe_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 2,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 90,
        "avg_opp_speed": 92,
        "gimmick_users": [
          "Infernape (Z-Move (All-Out Pummeling))",
          "Lucario (Dynamax)",
          "Flygon (Dynamax)"
        ],
        "total_pe": 408,
        "machine1_pe": 308,
        "machine2_pe": 0
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (4 thẻ, SPD TB 118 vs địch 92): Vượt tốc đánh trước 3/4 mục tiêu, khắc hệ 4/4 và dùng Slot #3 bật Gimmick kết liễu Ace!\n• Chiến lược 2 — Đua Top Low-PE Handicap (3 thẻ chính 308 PE, SPD TB 90): Vượt tốc 2/4 mục tiêu, giữ 0 Faint và ăn trọn thưởng Handicap PE thấp!"
    },
    {
      "battle_id": "B-10",
      "season": "Stardust Version 4",
      "mode": "Trainer Battle",
      "is_2v2": false,
      "opponent_name": "5★ Star Trainer Tarmo",
      "event_or_rank": "Chung Kết Ultimate Challenge (SG 22/03/2026 & TW 07–08/02/2026)",
      "reward_info": "SG: 'Mew' Gold/Silver + Cúp; TW: 'Zacian/Zamazenta' Gold & 'Zygarde' Đỏ Trong Suốt (Top 3)",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Pidgeot",
          "form": null,
          "types": [
            "Normal",
            "Flying"
          ],
          "move_type": "Flying",
          "spd": 112,
          "role": "Hiệp 1 • Mở màn Tốc độ (1-3-017)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/18.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Ice",
            "Rock"
          ],
          "resists": [
            "Grass",
            "Bug"
          ],
          "immunities": [
            "Ground",
            "Ghost"
          ]
        },
        {
          "slot": 2,
          "name": "Inteleon",
          "form": null,
          "types": [
            "Water"
          ],
          "move_type": "Water",
          "spd": 110,
          "role": "Hiệp 2 • Tốc độ (1-1-023)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/818.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Grass"
          ],
          "resists": [
            "Fire",
            "Water",
            "Ice",
            "Steel"
          ],
          "immunities": []
        },
        {
          "slot": 3,
          "name": "Tyranitar",
          "form": "Dynamax",
          "types": [
            "Rock",
            "Dark"
          ],
          "move_type": "Rock",
          "spd": 69,
          "role": "Hiệp 3 • Dynamax (1-1-005)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/248.png",
          "weak_4x": [
            "Fighting"
          ],
          "weak_2x": [
            "Water",
            "Grass",
            "Ground",
            "Bug",
            "Steel",
            "Fairy"
          ],
          "resists": [
            "Normal",
            "Fire",
            "Poison",
            "Flying",
            "Ghost",
            "Dark"
          ],
          "immunities": [
            "Psychic"
          ]
        },
        {
          "slot": 4,
          "name": "Keldeo",
          "form": "Dynamax",
          "types": [
            "Water",
            "Fighting"
          ],
          "move_type": "Fighting",
          "spd": 134,
          "role": "Át chủ bài • 6★ Dynamax (1-3-008)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/647.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Grass",
            "Flying",
            "Psychic",
            "Fairy"
          ],
          "resists": [
            "Fire",
            "Water",
            "Ice",
            "Bug",
            "Rock",
            "Dark",
            "Steel"
          ],
          "immunities": []
        }
      ],
      "opponent_analysis": "Đội hình 4 Pokémon (chỉ dùng thẻ từ Stardust Version 4 trở về trước): #1 Pidgeot [SPD 112 • Normal/Flying — sợ x2 Electric, Ice, Rock]; #2 Inteleon [SPD 110 • Water — sợ x2 Electric, Grass]; #3 Tyranitar (Dynamax) [SPD 69 • Rock/Dark — sợ x4 Fighting]; #4 Keldeo (Dynamax) [SPD 134 • Water/Fighting — sợ x2 Electric, Grass, Flying].",
      "recommended_attack_types": [
        {
          "type": "Electric",
          "type_vi": "Điện",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.75,
          "targets_hit": [
            "Pidgeot (x2)",
            "Inteleon (x2)",
            "Keldeo (x2)"
          ]
        },
        {
          "type": "Grass",
          "type_vi": "Cỏ",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.62,
          "targets_hit": [
            "Inteleon (x2)",
            "Tyranitar (x2)",
            "Keldeo (x2)"
          ]
        },
        {
          "type": "Fairy",
          "type_vi": "Tiên",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.5,
          "targets_hit": [
            "Tyranitar (x2)",
            "Keldeo (x2)"
          ]
        },
        {
          "type": "Fighting",
          "type_vi": "Giác Đấu",
          "hit_count": 1,
          "x4_count": 1,
          "blocked_count": 0,
          "avg_mult": 1.75,
          "targets_hit": [
            "Tyranitar (x4)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Stardust Version 4. Hệ ưu tiên: Electric (Điện — khắc 3/4), Grass (Cỏ — khắc 3/4), Fairy (Tiên — khắc 2/4). Ghép trực tiếp 4 Slot theo từng hiệp để SPD phe ta cao hơn SPD từng Pokémon của Trainer (giành Thanh Xanh đánh trước) và luân phiên tránh Tired.",
      "optimal_power_team": [
        {
          "code": "1-1-007",
          "name": "Miraidon",
          "form": "Ultimate Mode",
          "season": "Stardust Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Electric",
            "Dragon"
          ],
          "move_name": "Electro Drift",
          "move_type": "Electric",
          "special_mechanic": "None",
          "poke_energy": 162,
          "hp": 172,
          "speed": 150,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1008.png",
          "assigned_target": "#1 Pidgeot (x2)",
          "assigned_target_spd": 112,
          "spd_diff": 38,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+38 SPD so với Pidgeot SPD 112)",
          "counters_targets": [
            "Pidgeot (x2)",
            "Inteleon (x2)",
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            0,
            1,
            3
          ],
          "defense_note": "Kháng đòn Pidgeot (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Pidgeot)"
        },
        {
          "code": "1-4-009",
          "name": "Kyurem",
          "form": "Black Kyurem",
          "season": "Stardust Version 4",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Dragon",
            "Ice"
          ],
          "move_name": "Fusion Bolt",
          "move_type": "Electric",
          "special_mechanic": "None",
          "poke_energy": 180,
          "hp": 213,
          "speed": 115,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10022.png",
          "assigned_target": "#2 Inteleon (x2)",
          "assigned_target_spd": 110,
          "spd_diff": 5,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+5 SPD so với Inteleon SPD 110)",
          "counters_targets": [
            "Pidgeot (x2)",
            "Inteleon (x2)",
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            0,
            1,
            3
          ],
          "defense_note": "Kháng đòn Inteleon (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Inteleon)"
        },
        {
          "code": "1-3-006",
          "name": "Zeraora",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Electric"
          ],
          "move_name": "Plasma Fists",
          "move_type": "Electric",
          "special_mechanic": "Z-Move (Gigavolt Havoc)",
          "poke_energy": 158,
          "hp": 170,
          "speed": 170,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/807.png",
          "assigned_target": "#4 Keldeo (x2)",
          "assigned_target_spd": 134,
          "spd_diff": 36,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+36 SPD so với Keldeo SPD 134)",
          "counters_targets": [
            "Pidgeot (x2)",
            "Inteleon (x2)",
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            0,
            1,
            3
          ],
          "defense_note": "Nhận sát thương thường từ Keldeo (x1)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Keldeo)"
        },
        {
          "code": "1-3-008",
          "name": "Keldeo",
          "form": "Resolute Form",
          "season": "Stardust Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Water",
            "Fighting"
          ],
          "move_name": "Secret Sword",
          "move_type": "Fighting",
          "special_mechanic": "Dynamax",
          "poke_energy": 158,
          "hp": 179,
          "speed": 134,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10024.png",
          "assigned_target": "#3 Tyranitar (x4)",
          "assigned_target_spd": 69,
          "spd_diff": 65,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+65 SPD so với Tyranitar SPD 69)",
          "counters_targets": [
            "Tyranitar (x4)"
          ],
          "se_target_indices": [
            2
          ],
          "defense_note": "Kháng đòn Tyranitar (x0.5)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Tyranitar)"
        }
      ],
      "optimal_partner_2v2_team": [],
      "optimal_low_pe_score_team": [
        {
          "code": "1-2-004",
          "name": "Pikachu",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Electric"
          ],
          "move_name": "Thunderbolt",
          "move_type": "Electric",
          "special_mechanic": "Z-Move (Gigavolt Havoc)",
          "poke_energy": 102,
          "hp": 118,
          "speed": 120,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
          "assigned_target": "#1 Pidgeot (x2)",
          "assigned_target_spd": 112,
          "spd_diff": 8,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+8 SPD so với Pidgeot SPD 112)",
          "counters_targets": [
            "Pidgeot (x2)",
            "Inteleon (x2)",
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            0,
            1,
            3
          ],
          "defense_note": "Kháng đòn Pidgeot (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Pidgeot)"
        },
        {
          "code": "1-3-031",
          "name": "Sceptile",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Grass"
          ],
          "move_name": "Giga Drain",
          "move_type": "Grass",
          "special_mechanic": "None",
          "poke_energy": 104,
          "hp": 110,
          "speed": 105,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/254.png",
          "assigned_target": "#2 Inteleon (x2)",
          "assigned_target_spd": 110,
          "spd_diff": -5,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Inteleon + Bấm First Attack (105 vs 110)",
          "counters_targets": [
            "Inteleon (x2)",
            "Tyranitar (x2)",
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            1,
            2,
            3
          ],
          "defense_note": "Kháng đòn Inteleon (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Inteleon)"
        },
        {
          "code": "1-3-020",
          "name": "Alakazam",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Psychic"
          ],
          "move_name": "Psychic",
          "move_type": "Psychic",
          "special_mechanic": "Tag Move (w/ Galarian Rapidash - Psycho Cut)",
          "poke_energy": 120,
          "hp": 119,
          "speed": 129,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/65.png",
          "assigned_target": "#4 Keldeo (x2)",
          "assigned_target_spd": 134,
          "spd_diff": -5,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Keldeo + Bấm First Attack (129 vs 134)",
          "counters_targets": [
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            3
          ],
          "defense_note": "Kháng đòn Keldeo (x0.5)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Keldeo)"
        },
        {
          "code": "R-1-2",
          "name": "Lucario",
          "form": null,
          "season": "Stardust Series (Regular Special)",
          "stars": null,
          "grade_category": "Regular Special",
          "types": [
            "Fighting",
            "Steel"
          ],
          "move_name": "Focus Blast",
          "move_type": "Fighting",
          "special_mechanic": "Dynamax",
          "poke_energy": 102,
          "hp": 110,
          "speed": 80,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png",
          "assigned_target": "#3 Tyranitar (x4)",
          "assigned_target_spd": 69,
          "spd_diff": 11,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+11 SPD so với Tyranitar SPD 69)",
          "counters_targets": [
            "Tyranitar (x4)"
          ],
          "se_target_indices": [
            2
          ],
          "defense_note": "Kháng đòn Tyranitar (x0.25)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Tyranitar)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [],
      "power_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 4,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 142,
        "avg_opp_speed": 106,
        "gimmick_users": [
          "Zeraora (Z-Move (Gigavolt Havoc))",
          "Keldeo (Dynamax)"
        ],
        "total_pe": 658,
        "machine1_pe": 500,
        "machine2_pe": 0
      },
      "low_pe_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 2,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 108,
        "avg_opp_speed": 106,
        "gimmick_users": [
          "Pikachu (Z-Move (Gigavolt Havoc))",
          "Alakazam (Tag Move (w/ Galarian Rapidash - Psycho Cut))",
          "Lucario (Dynamax)"
        ],
        "total_pe": 428,
        "machine1_pe": 326,
        "machine2_pe": 0
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (4 thẻ, SPD TB 142 vs địch 106): Vượt tốc đánh trước 4/4 mục tiêu, khắc hệ 4/4 và dùng Slot #3 bật Gimmick kết liễu Ace!\n• Chiến lược 2 — Đua Top Low-PE Handicap (3 thẻ chính 326 PE, SPD TB 108): Vượt tốc 2/4 mục tiêu, giữ 0 Faint và ăn trọn thưởng Handicap PE thấp!"
    },
    {
      "battle_id": "B-11",
      "season": "Stardust Version 4",
      "mode": "Special Tag Battle (2vs2)",
      "is_2v2": true,
      "opponent_name": "Star Trainers Tarmo & Ishtar (Event Tag Battle SV4)",
      "event_or_rank": "Special Mode 2vs2 Trainer Tag Battle (Stardust Version 4 — 6 vs 6)",
      "reward_info": "Bonus Catch Time cho cả 2 máy & điểm sự kiện đôi",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Corviknight",
          "form": "Tarmo",
          "types": [
            "Flying",
            "Steel"
          ],
          "move_type": "Flying",
          "spd": 78,
          "role": "Hiệp 1 (Trái) • Dynamax (1-4-016)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/823.png",
          "weak_4x": [],
          "weak_2x": [
            "Fire",
            "Electric"
          ],
          "resists": [
            "Normal",
            "Grass",
            "Flying",
            "Psychic",
            "Bug",
            "Dragon",
            "Steel",
            "Fairy"
          ],
          "immunities": [
            "Poison",
            "Ground"
          ]
        },
        {
          "slot": 2,
          "name": "Orbeetle",
          "form": "Ishtar",
          "types": [
            "Bug",
            "Psychic"
          ],
          "move_type": "Psychic",
          "spd": 80,
          "role": "Hiệp 1 (Phải) • Psychic (1-3-051)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/826.png",
          "weak_4x": [],
          "weak_2x": [
            "Fire",
            "Flying",
            "Bug",
            "Rock",
            "Ghost",
            "Dark"
          ],
          "resists": [
            "Grass",
            "Fighting",
            "Ground",
            "Psychic"
          ],
          "immunities": []
        },
        {
          "slot": 3,
          "name": "Pidgeot",
          "form": "Tarmo",
          "types": [
            "Normal",
            "Flying"
          ],
          "move_type": "Flying",
          "spd": 112,
          "role": "Hiệp 2 (Trái) • Air Slash (1-3-017)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/18.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Ice",
            "Rock"
          ],
          "resists": [
            "Grass",
            "Bug"
          ],
          "immunities": [
            "Ground",
            "Ghost"
          ]
        },
        {
          "slot": 4,
          "name": "Ceruledge",
          "form": "Ishtar",
          "types": [
            "Fire",
            "Ghost"
          ],
          "move_type": "Ghost",
          "spd": 84,
          "role": "Hiệp 2 (Phải) • Shadow Claw (1-4-026)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/937.png",
          "weak_4x": [],
          "weak_2x": [
            "Water",
            "Ground",
            "Rock",
            "Ghost",
            "Dark"
          ],
          "resists": [
            "Fire",
            "Grass",
            "Ice",
            "Poison",
            "Bug",
            "Steel",
            "Fairy"
          ],
          "immunities": [
            "Normal",
            "Fighting"
          ]
        },
        {
          "slot": 5,
          "name": "Keldeo",
          "form": "Tarmo Ace",
          "types": [
            "Water",
            "Fighting"
          ],
          "move_type": "Fighting",
          "spd": 134,
          "role": "Hiệp 3 (Trái) • 6★ Dynamax Ace (1-3-008)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/647.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Grass",
            "Flying",
            "Psychic",
            "Fairy"
          ],
          "resists": [
            "Fire",
            "Water",
            "Ice",
            "Bug",
            "Rock",
            "Dark",
            "Steel"
          ],
          "immunities": []
        },
        {
          "slot": 6,
          "name": "Tyranitar",
          "form": "Ishtar Ace",
          "types": [
            "Rock",
            "Dark"
          ],
          "move_type": "Rock",
          "spd": 69,
          "role": "Hiệp 3 (Phải) • 6★ Dynamax Ace (1-1-005)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/248.png",
          "weak_4x": [
            "Fighting"
          ],
          "weak_2x": [
            "Water",
            "Grass",
            "Ground",
            "Bug",
            "Steel",
            "Fairy"
          ],
          "resists": [
            "Normal",
            "Fire",
            "Poison",
            "Flying",
            "Ghost",
            "Dark"
          ],
          "immunities": [
            "Psychic"
          ]
        }
      ],
      "opponent_analysis": "Đội hình 6 Pokémon (chỉ dùng thẻ từ Stardust Version 4 trở về trước): #1 Corviknight (Tarmo) [SPD 78 • Flying/Steel — sợ x2 Fire, Electric]; #2 Orbeetle (Ishtar) [SPD 80 • Bug/Psychic — sợ x2 Fire, Flying, Bug]; #3 Pidgeot (Tarmo) [SPD 112 • Normal/Flying — sợ x2 Electric, Ice, Rock]; #4 Ceruledge (Ishtar) [SPD 84 • Fire/Ghost — sợ x2 Water, Ground, Rock]; #5 Keldeo (Tarmo Ace) [SPD 134 • Water/Fighting — sợ x2 Electric, Grass, Flying]; #6 Tyranitar (Ishtar Ace) [SPD 69 • Rock/Dark — sợ x4 Fighting].",
      "recommended_attack_types": [
        {
          "type": "Electric",
          "type_vi": "Điện",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.5,
          "targets_hit": [
            "Corviknight (x2)",
            "Pidgeot (x2)",
            "Keldeo (x2)"
          ]
        },
        {
          "type": "Rock",
          "type_vi": "Đá",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.42,
          "targets_hit": [
            "Orbeetle (x2)",
            "Pidgeot (x2)",
            "Ceruledge (x2)"
          ]
        },
        {
          "type": "Water",
          "type_vi": "Nước",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.25,
          "targets_hit": [
            "Ceruledge (x2)",
            "Tyranitar (x2)"
          ]
        },
        {
          "type": "Flying",
          "type_vi": "Bay",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 2,
          "avg_mult": 1.17,
          "targets_hit": [
            "Orbeetle (x2)",
            "Keldeo (x2)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Stardust Version 4. Hệ ưu tiên: Electric (Điện — khắc 3/6), Rock (Đá — khắc 3/6), Water (Nước — khắc 2/6). Xếp 3 cặp thẻ trên Máy 1 + Máy 2 tương ứng với Hiệp 1 (#1–#2) -> Hiệp 2 (#3–#4) -> Hiệp 3 (#5–#6) sao cho SPD từng thẻ vượt SPD mục tiêu đối diện để giành Thanh Xanh đánh trước!",
      "optimal_power_team": [
        {
          "code": "1-3-006",
          "name": "Zeraora",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Electric"
          ],
          "move_name": "Plasma Fists",
          "move_type": "Electric",
          "special_mechanic": "Z-Move (Gigavolt Havoc)",
          "poke_energy": 158,
          "hp": 170,
          "speed": 170,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/807.png",
          "assigned_target": "#1 Corviknight (x2)",
          "assigned_target_spd": 78,
          "spd_diff": 92,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+92 SPD so với Corviknight SPD 78)",
          "counters_targets": [
            "Corviknight (x2)",
            "Pidgeot (x2)",
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            0,
            2,
            4
          ],
          "defense_note": "Kháng đòn Corviknight (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Corviknight)"
        },
        {
          "code": "1-1-007",
          "name": "Miraidon",
          "form": "Ultimate Mode",
          "season": "Stardust Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Electric",
            "Dragon"
          ],
          "move_name": "Electro Drift",
          "move_type": "Electric",
          "special_mechanic": "None",
          "poke_energy": 162,
          "hp": 172,
          "speed": 150,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1008.png",
          "assigned_target": "#3 Pidgeot (x2)",
          "assigned_target_spd": 112,
          "spd_diff": 38,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+38 SPD so với Pidgeot SPD 112)",
          "counters_targets": [
            "Corviknight (x2)",
            "Pidgeot (x2)",
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            0,
            2,
            4
          ],
          "defense_note": "Kháng đòn Pidgeot (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #3 Pidgeot)"
        },
        {
          "code": "1-4-007",
          "name": "Mimikyu",
          "form": null,
          "season": "Stardust Version 4",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Ghost",
            "Fairy"
          ],
          "move_name": "Play Rough",
          "move_type": "Fairy",
          "special_mechanic": "Z-Move (Let's Snuggle Forever)",
          "poke_energy": 142,
          "hp": 133,
          "speed": 118,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/778.png",
          "assigned_target": "#5 Keldeo (x2)",
          "assigned_target_spd": 134,
          "spd_diff": -16,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Miễn nhiễm x0 đòn của Keldeo (SPD 118 vs 134)",
          "counters_targets": [
            "Keldeo (x2)",
            "Tyranitar (x2)"
          ],
          "se_target_indices": [
            4,
            5
          ],
          "defense_note": "Miễn nhiễm đòn Keldeo (x0)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #5 Keldeo)"
        }
      ],
      "optimal_partner_2v2_team": [
        {
          "code": "1-4-004",
          "name": "Yveltal",
          "form": null,
          "season": "Stardust Version 4",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Dark",
            "Flying"
          ],
          "move_name": "Dark Pulse",
          "move_type": "Dark",
          "special_mechanic": "Dynamax",
          "poke_energy": 178,
          "hp": 217,
          "speed": 121,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/717.png",
          "assigned_target": "#2 Orbeetle (x2)",
          "assigned_target_spd": 80,
          "spd_diff": 41,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+41 SPD so với Orbeetle SPD 80)",
          "counters_targets": [
            "Orbeetle (x2)",
            "Ceruledge (x2)"
          ],
          "se_target_indices": [
            1,
            3
          ],
          "defense_note": "Miễn nhiễm đòn Orbeetle (x0)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #2 Orbeetle)"
        },
        {
          "code": "1-3-005",
          "name": "Greninja",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Water",
            "Dark"
          ],
          "move_name": "Dark Pulse",
          "move_type": "Dark",
          "special_mechanic": "Z-Move (Black Hole Eclipse)",
          "poke_energy": 142,
          "hp": 151,
          "speed": 146,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/658.png",
          "assigned_target": "#4 Ceruledge (x2)",
          "assigned_target_spd": 84,
          "spd_diff": 62,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+62 SPD so với Ceruledge SPD 84)",
          "counters_targets": [
            "Orbeetle (x2)",
            "Ceruledge (x2)"
          ],
          "se_target_indices": [
            1,
            3
          ],
          "defense_note": "Kháng đòn Ceruledge (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #4 Ceruledge)"
        },
        {
          "code": "1-3-008",
          "name": "Keldeo",
          "form": "Resolute Form",
          "season": "Stardust Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Water",
            "Fighting"
          ],
          "move_name": "Secret Sword",
          "move_type": "Fighting",
          "special_mechanic": "Dynamax",
          "poke_energy": 158,
          "hp": 179,
          "speed": 134,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10024.png",
          "assigned_target": "#6 Tyranitar (x4)",
          "assigned_target_spd": 69,
          "spd_diff": 65,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+65 SPD so với Tyranitar SPD 69)",
          "counters_targets": [
            "Tyranitar (x4)"
          ],
          "se_target_indices": [
            5
          ],
          "defense_note": "Kháng đòn Tyranitar (x0.5)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #6 Tyranitar)"
        }
      ],
      "optimal_low_pe_score_team": [
        {
          "code": "1-2-004",
          "name": "Pikachu",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Electric"
          ],
          "move_name": "Thunderbolt",
          "move_type": "Electric",
          "special_mechanic": "Z-Move (Gigavolt Havoc)",
          "poke_energy": 102,
          "hp": 118,
          "speed": 120,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
          "assigned_target": "#1 Corviknight (x2)",
          "assigned_target_spd": 78,
          "spd_diff": 42,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+42 SPD so với Corviknight SPD 78)",
          "counters_targets": [
            "Corviknight (x2)",
            "Pidgeot (x2)",
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            0,
            2,
            4
          ],
          "defense_note": "Kháng đòn Corviknight (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Corviknight)"
        },
        {
          "code": "1-1-045",
          "name": "Jolteon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Electric"
          ],
          "move_name": "Thunder",
          "move_type": "Electric",
          "special_mechanic": "None",
          "poke_energy": 90,
          "hp": 92,
          "speed": 99,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/135.png",
          "assigned_target": "#3 Pidgeot (x2)",
          "assigned_target_spd": 112,
          "spd_diff": -13,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Pidgeot + Bấm First Attack (99 vs 112)",
          "counters_targets": [
            "Corviknight (x2)",
            "Pidgeot (x2)",
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            0,
            2,
            4
          ],
          "defense_note": "Kháng đòn Pidgeot (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #3 Pidgeot)"
        },
        {
          "code": "1-3-020",
          "name": "Alakazam",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Psychic"
          ],
          "move_name": "Psychic",
          "move_type": "Psychic",
          "special_mechanic": "Tag Move (w/ Galarian Rapidash - Psycho Cut)",
          "poke_energy": 120,
          "hp": 119,
          "speed": 129,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/65.png",
          "assigned_target": "#5 Keldeo (x2)",
          "assigned_target_spd": 134,
          "spd_diff": -5,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Keldeo + Bấm First Attack (129 vs 134)",
          "counters_targets": [
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            4
          ],
          "defense_note": "Kháng đòn Keldeo (x0.5)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #5 Keldeo)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [
        {
          "code": "1-1-050",
          "name": "Weavile",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Dark",
            "Ice"
          ],
          "move_name": "Night Slash",
          "move_type": "Dark",
          "special_mechanic": "None",
          "poke_energy": 90,
          "hp": 98,
          "speed": 97,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/461.png",
          "assigned_target": "#2 Orbeetle (x2)",
          "assigned_target_spd": 80,
          "spd_diff": 17,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+17 SPD so với Orbeetle SPD 80)",
          "counters_targets": [
            "Orbeetle (x2)",
            "Ceruledge (x2)"
          ],
          "se_target_indices": [
            1,
            3
          ],
          "defense_note": "Miễn nhiễm đòn Orbeetle (x0)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #2 Orbeetle)"
        },
        {
          "code": "1-2-026",
          "name": "Meowscarada",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Grass",
            "Dark"
          ],
          "move_name": "Night Slash",
          "move_type": "Dark",
          "special_mechanic": "None",
          "poke_energy": 92,
          "hp": 103,
          "speed": 96,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/908.png",
          "assigned_target": "#4 Ceruledge (x2)",
          "assigned_target_spd": 84,
          "spd_diff": 12,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+12 SPD so với Ceruledge SPD 84)",
          "counters_targets": [
            "Orbeetle (x2)",
            "Ceruledge (x2)"
          ],
          "se_target_indices": [
            1,
            3
          ],
          "defense_note": "Kháng đòn Ceruledge (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #4 Ceruledge)"
        },
        {
          "code": "R-1-2",
          "name": "Lucario",
          "form": null,
          "season": "Stardust Series (Regular Special)",
          "stars": null,
          "grade_category": "Regular Special",
          "types": [
            "Fighting",
            "Steel"
          ],
          "move_name": "Focus Blast",
          "move_type": "Fighting",
          "special_mechanic": "Dynamax",
          "poke_energy": 102,
          "hp": 110,
          "speed": 80,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png",
          "assigned_target": "#6 Tyranitar (x4)",
          "assigned_target_spd": 69,
          "spd_diff": 11,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+11 SPD so với Tyranitar SPD 69)",
          "counters_targets": [
            "Tyranitar (x4)"
          ],
          "se_target_indices": [
            5
          ],
          "defense_note": "Kháng đòn Tyranitar (x0.25)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #6 Tyranitar)"
        }
      ],
      "power_compliance": {
        "covered_count": 6,
        "opponent_total": 6,
        "outspeed_count": 5,
        "safe_defense_count": 6,
        "team_total": 6,
        "avg_speed": 140,
        "avg_opp_speed": 93,
        "gimmick_users": [
          "Zeraora (Z-Move (Gigavolt Havoc))",
          "Mimikyu (Z-Move (Let's Snuggle Forever))",
          "Yveltal (Dynamax)",
          "Greninja (Z-Move (Black Hole Eclipse))",
          "Keldeo (Dynamax)"
        ],
        "total_pe": 940,
        "machine1_pe": 462,
        "machine2_pe": 478
      },
      "low_pe_compliance": {
        "covered_count": 6,
        "opponent_total": 6,
        "outspeed_count": 4,
        "safe_defense_count": 6,
        "team_total": 6,
        "avg_speed": 104,
        "avg_opp_speed": 93,
        "gimmick_users": [
          "Pikachu (Z-Move (Gigavolt Havoc))",
          "Alakazam (Tag Move (w/ Galarian Rapidash - Psycho Cut))",
          "Lucario (Dynamax)"
        ],
        "total_pe": 596,
        "machine1_pe": 312,
        "machine2_pe": 284
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (6 thẻ 2 máy, SPD TB 140 vs địch 93): Vượt tốc đánh trước 5/6 mục tiêu (6/6 an toàn tuyệt đối), khắc hệ 6/6!\n• Chiến lược 2 — Đua Top Low-PE Handicap (Máy 1: 312 PE • Máy 2: 284 PE, SPD TB 104): Tận dụng thẻ 3★–4★ tốc độ cao + Gimmick Hiệp 3 (Pikachu (Z-Move (Gigavolt Havoc)), Alakazam (Tag Move (w/ Galarian Rapidash - Psycho Cut)), Lucario (Dynamax)) để vừa cướp lượt vừa nhân hệ số điểm cao!"
    },
    {
      "battle_id": "B-12",
      "season": "Galaxy Version 1",
      "mode": "Trainer Battle",
      "is_2v2": false,
      "opponent_name": "Junior Trainer Izuru",
      "event_or_rank": "Battle Score Cup SG & TW (Tháng 5–6/2026) / Special Mode",
      "reward_info": "Thẻ Special 'Ice Rider Calyrex' Gold (Top 30) & Silver (tham gia)",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Pinsir",
          "form": null,
          "types": [
            "Bug"
          ],
          "move_type": "Fighting",
          "spd": 96,
          "role": "Hiệp 1 • Mega Pinsir (2-1-011)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/127.png",
          "weak_4x": [],
          "weak_2x": [
            "Fire",
            "Flying",
            "Rock"
          ],
          "resists": [
            "Grass",
            "Fighting",
            "Ground"
          ],
          "immunities": []
        },
        {
          "slot": 2,
          "name": "Heracross",
          "form": null,
          "types": [
            "Bug",
            "Fighting"
          ],
          "move_type": "Bug",
          "spd": 96,
          "role": "Hiệp 2 • Mega Heracross (2-1-012)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/214.png",
          "weak_4x": [
            "Flying"
          ],
          "weak_2x": [
            "Fire",
            "Psychic",
            "Fairy"
          ],
          "resists": [
            "Grass",
            "Fighting",
            "Ground",
            "Bug",
            "Dark"
          ],
          "immunities": []
        },
        {
          "slot": 3,
          "name": "Nidoking",
          "form": null,
          "types": [
            "Poison",
            "Ground"
          ],
          "move_type": "Ground",
          "spd": 98,
          "role": "Hiệp 3 • Dynamax (2-1-016)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/34.png",
          "weak_4x": [],
          "weak_2x": [
            "Water",
            "Ice",
            "Ground",
            "Psychic"
          ],
          "resists": [
            "Fighting",
            "Poison",
            "Bug",
            "Rock",
            "Fairy"
          ],
          "immunities": [
            "Electric"
          ]
        },
        {
          "slot": 4,
          "name": "Electabuzz",
          "form": null,
          "types": [
            "Electric"
          ],
          "move_type": "Electric",
          "spd": 82,
          "role": "Át chủ bài • Thunderbolt (1-4-044)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/125.png",
          "weak_4x": [],
          "weak_2x": [
            "Ground"
          ],
          "resists": [
            "Electric",
            "Flying",
            "Steel"
          ],
          "immunities": []
        }
      ],
      "opponent_analysis": "Đội hình 4 Pokémon (chỉ dùng thẻ từ Galaxy Version 1 trở về trước): #1 Pinsir [SPD 96 • Bug — sợ x2 Fire, Flying, Rock]; #2 Heracross [SPD 96 • Bug/Fighting — sợ x4 Flying]; #3 Nidoking [SPD 98 • Poison/Ground — sợ x2 Water, Ice, Ground]; #4 Electabuzz [SPD 82 • Electric — sợ x2 Ground].",
      "recommended_attack_types": [
        {
          "type": "Flying",
          "type_vi": "Bay",
          "hit_count": 2,
          "x4_count": 1,
          "blocked_count": 1,
          "avg_mult": 1.88,
          "targets_hit": [
            "Pinsir (x2)",
            "Heracross (x4)"
          ]
        },
        {
          "type": "Fire",
          "type_vi": "Lửa",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.5,
          "targets_hit": [
            "Pinsir (x2)",
            "Heracross (x2)"
          ]
        },
        {
          "type": "Psychic",
          "type_vi": "Tâm Linh",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.5,
          "targets_hit": [
            "Heracross (x2)",
            "Nidoking (x2)"
          ]
        },
        {
          "type": "Ground",
          "type_vi": "Đất",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 2,
          "avg_mult": 1.25,
          "targets_hit": [
            "Nidoking (x2)",
            "Electabuzz (x2)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Galaxy Version 1. Hệ ưu tiên: Flying (Bay — khắc 2/4), Fire (Lửa — khắc 2/4), Psychic (Tâm Linh — khắc 2/4). Ghép trực tiếp 4 Slot theo từng hiệp để SPD phe ta cao hơn SPD từng Pokémon của Trainer (giành Thanh Xanh đánh trước) và luân phiên tránh Tired.",
      "optimal_power_team": [
        {
          "code": "2-1-006",
          "name": "Entei",
          "form": null,
          "season": "Galaxy Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fire"
          ],
          "move_name": "Fire Blast",
          "move_type": "Fire",
          "special_mechanic": "Double Move (Iron Head [Steel])",
          "poke_energy": 170,
          "hp": 224,
          "speed": 135,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/244.png",
          "assigned_target": "#1 Pinsir (x2)",
          "assigned_target_spd": 96,
          "spd_diff": 39,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+39 SPD so với Pinsir SPD 96)",
          "counters_targets": [
            "Pinsir (x2)",
            "Heracross (x2)"
          ],
          "se_target_indices": [
            0,
            1
          ],
          "defense_note": "Nhận sát thương thường từ Pinsir (x1)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Pinsir)"
        },
        {
          "code": "2-1-002",
          "name": "Cinderace",
          "form": null,
          "season": "Galaxy Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fire"
          ],
          "move_name": "Pyro Ball",
          "move_type": "Fire",
          "special_mechanic": "Gigantamax",
          "poke_energy": 156,
          "hp": 176,
          "speed": 157,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/815.png",
          "assigned_target": "#2 Heracross (x2)",
          "assigned_target_spd": 96,
          "spd_diff": 61,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+61 SPD so với Heracross SPD 96)",
          "counters_targets": [
            "Pinsir (x2)",
            "Heracross (x2)"
          ],
          "se_target_indices": [
            0,
            1
          ],
          "defense_note": "Kháng đòn Heracross (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Heracross)"
        },
        {
          "code": "2-1-017",
          "name": "Flygon",
          "form": null,
          "season": "Galaxy Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ground",
            "Dragon"
          ],
          "move_name": "Earthquake",
          "move_type": "Ground",
          "special_mechanic": "Tag Move (w/ Coalossal - Rock Blast)",
          "poke_energy": 144,
          "hp": 166,
          "speed": 125,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
          "assigned_target": "#4 Electabuzz (x2)",
          "assigned_target_spd": 82,
          "spd_diff": 43,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+43 SPD so với Electabuzz SPD 82)",
          "counters_targets": [
            "Nidoking (x2)",
            "Electabuzz (x2)"
          ],
          "se_target_indices": [
            2,
            3
          ],
          "defense_note": "Miễn nhiễm đòn Electabuzz (x0)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Electabuzz)"
        },
        {
          "code": "2-1-008",
          "name": "Mewtwo",
          "form": null,
          "season": "Galaxy Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Psychic"
          ],
          "move_name": "Psystrike",
          "move_type": "Psychic",
          "special_mechanic": "Dynamax",
          "poke_energy": 184,
          "hp": 200,
          "speed": 163,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png",
          "assigned_target": "#3 Nidoking (x2)",
          "assigned_target_spd": 98,
          "spd_diff": 65,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+65 SPD so với Nidoking SPD 98)",
          "counters_targets": [
            "Heracross (x2)",
            "Nidoking (x2)"
          ],
          "se_target_indices": [
            1,
            2
          ],
          "defense_note": "Nhận sát thương thường từ Nidoking (x1)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Nidoking)"
        }
      ],
      "optimal_partner_2v2_team": [],
      "optimal_low_pe_score_team": [
        {
          "code": "1-4-068",
          "name": "Talonflame",
          "form": null,
          "season": "Stardust Version 4",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Fire",
            "Flying"
          ],
          "move_name": "Aerial Ace",
          "move_type": "Flying",
          "special_mechanic": "None",
          "poke_energy": 98,
          "hp": 117,
          "speed": 110,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/663.png",
          "assigned_target": "#1 Pinsir (x2)",
          "assigned_target_spd": 96,
          "spd_diff": 14,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+14 SPD so với Pinsir SPD 96)",
          "counters_targets": [
            "Pinsir (x2)",
            "Heracross (x4)"
          ],
          "se_target_indices": [
            0,
            1
          ],
          "defense_note": "Kháng đòn Pinsir (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Pinsir)"
        },
        {
          "code": "1-1-015",
          "name": "Pidgeot",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Normal",
            "Flying"
          ],
          "move_name": "Hurricane",
          "move_type": "Flying",
          "special_mechanic": "Mega Evolution (Mega Pidgeot)",
          "poke_energy": 100,
          "hp": 127,
          "speed": 93,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/18.png",
          "assigned_target": "#2 Heracross (x4)",
          "assigned_target_spd": 96,
          "spd_diff": -3,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Heracross + Bấm First Attack (93 vs 96)",
          "counters_targets": [
            "Pinsir (x2)",
            "Heracross (x4)"
          ],
          "se_target_indices": [
            0,
            1
          ],
          "defense_note": "Kháng đòn Heracross (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Heracross)"
        },
        {
          "code": "1-1-020",
          "name": "Flygon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ground",
            "Dragon"
          ],
          "move_name": "Earthquake",
          "move_type": "Ground",
          "special_mechanic": "Dynamax",
          "poke_energy": 114,
          "hp": 132,
          "speed": 99,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
          "assigned_target": "#4 Electabuzz (x2)",
          "assigned_target_spd": 82,
          "spd_diff": 17,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+17 SPD so với Electabuzz SPD 82)",
          "counters_targets": [
            "Nidoking (x2)",
            "Electabuzz (x2)"
          ],
          "se_target_indices": [
            2,
            3
          ],
          "defense_note": "Miễn nhiễm đòn Electabuzz (x0)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Electabuzz)"
        },
        {
          "code": "1-1-068",
          "name": "Cramorant",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 3,
          "grade_category": "Regular (3★)",
          "types": [
            "Flying",
            "Water"
          ],
          "move_name": "Scald",
          "move_type": "Water",
          "special_mechanic": "None",
          "poke_energy": 70,
          "hp": 82,
          "speed": 56,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/845.png",
          "assigned_target": "#3 Nidoking (x2)",
          "assigned_target_spd": 98,
          "spd_diff": -42,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Miễn nhiễm x0 đòn của Nidoking (SPD 56 vs 98)",
          "counters_targets": [
            "Nidoking (x2)"
          ],
          "se_target_indices": [
            2
          ],
          "defense_note": "Miễn nhiễm đòn Nidoking (x0)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Nidoking)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [],
      "power_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 4,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 145,
        "avg_opp_speed": 93,
        "gimmick_users": [
          "Entei (Double Move (Iron Head [Steel]))",
          "Cinderace (Gigantamax)",
          "Flygon (Tag Move (w/ Coalossal - Rock Blast))",
          "Mewtwo (Dynamax)"
        ],
        "total_pe": 654,
        "machine1_pe": 470,
        "machine2_pe": 0
      },
      "low_pe_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 2,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 90,
        "avg_opp_speed": 93,
        "gimmick_users": [
          "Pidgeot (Mega Evolution (Mega Pidgeot))",
          "Flygon (Dynamax)"
        ],
        "total_pe": 382,
        "machine1_pe": 312,
        "machine2_pe": 0
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (4 thẻ, SPD TB 145 vs địch 93): Vượt tốc đánh trước 4/4 mục tiêu, khắc hệ 4/4 và dùng Slot #3 bật Gimmick kết liễu Ace!\n• Chiến lược 2 — Đua Top Low-PE Handicap (3 thẻ chính 312 PE, SPD TB 90): Vượt tốc 2/4 mục tiêu, giữ 0 Faint và ăn trọn thưởng Handicap PE thấp!"
    },
    {
      "battle_id": "B-13",
      "season": "Galaxy Version 1",
      "mode": "Special Tag Battle (2vs2)",
      "is_2v2": true,
      "opponent_name": "Star Trainer Takeru & Junior Trainer Hotaka (Galaxy V1 — Video Boss Don)",
      "event_or_rank": "Special Mode Tag Battle & MY/TW Tag Battle Challenge (Galaxy Version 1 — 6 vs 6)",
      "reward_info": "Thẻ Special 'Calyrex' Gold (cặp điểm cao nhất) & Silver (tham gia); Bonus Catch Time",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Abomasnow",
          "form": "Mega Abomasnow",
          "types": [
            "Grass",
            "Ice"
          ],
          "move_type": "Ice",
          "spd": 71,
          "role": "Hiệp 1 (Trái) • 5★ Blizzard (2-1-025)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10060.png",
          "weak_4x": [
            "Fire"
          ],
          "weak_2x": [
            "Fighting",
            "Poison",
            "Flying",
            "Bug",
            "Rock",
            "Steel"
          ],
          "resists": [
            "Water",
            "Electric",
            "Grass",
            "Ground"
          ],
          "immunities": []
        },
        {
          "slot": 2,
          "name": "Skeledirge",
          "form": "Takeru",
          "types": [
            "Fire",
            "Ghost"
          ],
          "move_type": "Ghost",
          "spd": 53,
          "role": "Hiệp 1 (Phải) • 4★ Hex (1-2-027)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/911.png",
          "weak_4x": [],
          "weak_2x": [
            "Water",
            "Ground",
            "Rock",
            "Ghost",
            "Dark"
          ],
          "resists": [
            "Fire",
            "Grass",
            "Ice",
            "Poison",
            "Bug",
            "Steel",
            "Fairy"
          ],
          "immunities": [
            "Normal",
            "Fighting"
          ]
        },
        {
          "slot": 3,
          "name": "Meowscarada",
          "form": "Takeru",
          "types": [
            "Grass",
            "Dark"
          ],
          "move_type": "Dark",
          "spd": 96,
          "role": "Hiệp 2 (Trái) • 4★ Night Slash (1-2-026)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/908.png",
          "weak_4x": [
            "Bug"
          ],
          "weak_2x": [
            "Fire",
            "Ice",
            "Fighting",
            "Poison",
            "Flying",
            "Fairy"
          ],
          "resists": [
            "Water",
            "Electric",
            "Grass",
            "Ground",
            "Ghost",
            "Dark"
          ],
          "immunities": [
            "Psychic"
          ]
        },
        {
          "slot": 4,
          "name": "Cresselia",
          "form": "Takeru",
          "types": [
            "Psychic"
          ],
          "move_type": "Psychic",
          "spd": 95,
          "role": "Hiệp 2 (Phải) • 5★ Psycho Cut",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/488.png",
          "weak_4x": [],
          "weak_2x": [
            "Bug",
            "Ghost",
            "Dark"
          ],
          "resists": [
            "Fighting",
            "Psychic"
          ],
          "immunities": []
        },
        {
          "slot": 5,
          "name": "Rillaboom",
          "form": "Gigantamax (Hotaka Ace)",
          "types": [
            "Grass"
          ],
          "move_type": "Grass",
          "spd": 113,
          "role": "Hiệp 3 (Trái) • 6★ Gigantamax (2-1-001)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/812.png",
          "weak_4x": [],
          "weak_2x": [
            "Fire",
            "Ice",
            "Poison",
            "Flying",
            "Bug"
          ],
          "resists": [
            "Water",
            "Electric",
            "Grass",
            "Ground"
          ],
          "immunities": []
        },
        {
          "slot": 6,
          "name": "Pikachu",
          "form": "Gigantamax (Hotaka Ace)",
          "types": [
            "Electric"
          ],
          "move_type": "Electric",
          "spd": 145,
          "role": "Hiệp 3 (Phải) • 6★ Gigantamax (2-1-004)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
          "weak_4x": [],
          "weak_2x": [
            "Ground"
          ],
          "resists": [
            "Electric",
            "Flying",
            "Steel"
          ],
          "immunities": []
        }
      ],
      "opponent_analysis": "Đội hình 6 Pokémon (chỉ dùng thẻ từ Galaxy Version 1 trở về trước): #1 Abomasnow (Mega Abomasnow) [SPD 71 • Grass/Ice — sợ x4 Fire]; #2 Skeledirge (Takeru) [SPD 53 • Fire/Ghost — sợ x2 Water, Ground, Rock]; #3 Meowscarada (Takeru) [SPD 96 • Grass/Dark — sợ x4 Bug]; #4 Cresselia (Takeru) [SPD 95 • Psychic — sợ x2 Bug, Ghost, Dark]; #5 Rillaboom (Gigantamax (Hotaka Ace)) [SPD 113 • Grass — sợ x2 Fire, Ice, Poison]; #6 Pikachu (Gigantamax (Hotaka Ace)) [SPD 145 • Electric — sợ x2 Ground].",
      "recommended_attack_types": [
        {
          "type": "Bug",
          "type_vi": "Bọ",
          "hit_count": 4,
          "x4_count": 1,
          "blocked_count": 1,
          "avg_mult": 1.88,
          "targets_hit": [
            "Abomasnow (x2)",
            "Meowscarada (x4)",
            "Cresselia (x2)",
            "Rillaboom (x2)"
          ]
        },
        {
          "type": "Fire",
          "type_vi": "Lửa",
          "hit_count": 3,
          "x4_count": 1,
          "blocked_count": 1,
          "avg_mult": 1.75,
          "targets_hit": [
            "Abomasnow (x4)",
            "Meowscarada (x2)",
            "Rillaboom (x2)"
          ]
        },
        {
          "type": "Poison",
          "type_vi": "Độc",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.42,
          "targets_hit": [
            "Abomasnow (x2)",
            "Meowscarada (x2)",
            "Rillaboom (x2)"
          ]
        },
        {
          "type": "Flying",
          "type_vi": "Bay",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.42,
          "targets_hit": [
            "Abomasnow (x2)",
            "Meowscarada (x2)",
            "Rillaboom (x2)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Galaxy Version 1. Hệ ưu tiên: Bug (Bọ — khắc 4/6), Fire (Lửa — khắc 3/6), Poison (Độc — khắc 3/6). Xếp 3 cặp thẻ trên Máy 1 + Máy 2 tương ứng với Hiệp 1 (#1–#2) -> Hiệp 2 (#3–#4) -> Hiệp 3 (#5–#6) sao cho SPD từng thẻ vượt SPD mục tiêu đối diện để giành Thanh Xanh đánh trước!",
      "optimal_power_team": [
        {
          "code": "2-1-006",
          "name": "Entei",
          "form": null,
          "season": "Galaxy Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fire"
          ],
          "move_name": "Fire Blast",
          "move_type": "Fire",
          "special_mechanic": "Double Move (Iron Head [Steel])",
          "poke_energy": 170,
          "hp": 224,
          "speed": 135,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/244.png",
          "assigned_target": "#1 Abomasnow (x4)",
          "assigned_target_spd": 71,
          "spd_diff": 64,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+64 SPD so với Abomasnow SPD 71)",
          "counters_targets": [
            "Abomasnow (x4)",
            "Meowscarada (x2)",
            "Rillaboom (x2)"
          ],
          "se_target_indices": [
            0,
            2,
            4
          ],
          "defense_note": "Kháng đòn Abomasnow (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Abomasnow)"
        },
        {
          "code": "2-1-002",
          "name": "Cinderace",
          "form": null,
          "season": "Galaxy Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fire"
          ],
          "move_name": "Pyro Ball",
          "move_type": "Fire",
          "special_mechanic": "Gigantamax",
          "poke_energy": 156,
          "hp": 176,
          "speed": 157,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/815.png",
          "assigned_target": "#3 Meowscarada (x2)",
          "assigned_target_spd": 96,
          "spd_diff": 61,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+61 SPD so với Meowscarada SPD 96)",
          "counters_targets": [
            "Abomasnow (x4)",
            "Meowscarada (x2)",
            "Rillaboom (x2)"
          ],
          "se_target_indices": [
            0,
            2,
            4
          ],
          "defense_note": "Nhận sát thương thường từ Meowscarada (x1)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #3 Meowscarada)"
        },
        {
          "code": "1-2-019",
          "name": "Ninetales",
          "form": "Alolan",
          "season": "Stardust Version 2",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ice",
            "Fairy"
          ],
          "move_name": "Blizzard",
          "move_type": "Ice",
          "special_mechanic": "Z-Move (Subzero Slammer)",
          "poke_energy": 122,
          "hp": 137,
          "speed": 118,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10104.png",
          "assigned_target": "#5 Rillaboom (x2)",
          "assigned_target_spd": 113,
          "spd_diff": 5,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+5 SPD so với Rillaboom SPD 113)",
          "counters_targets": [
            "Meowscarada (x2)",
            "Rillaboom (x2)"
          ],
          "se_target_indices": [
            2,
            4
          ],
          "defense_note": "Nhận sát thương thường từ Rillaboom (x1)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #5 Rillaboom)"
        }
      ],
      "optimal_partner_2v2_team": [
        {
          "code": "1-4-004",
          "name": "Yveltal",
          "form": null,
          "season": "Stardust Version 4",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Dark",
            "Flying"
          ],
          "move_name": "Dark Pulse",
          "move_type": "Dark",
          "special_mechanic": "Dynamax",
          "poke_energy": 178,
          "hp": 217,
          "speed": 121,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/717.png",
          "assigned_target": "#2 Skeledirge (x2)",
          "assigned_target_spd": 53,
          "spd_diff": 68,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+68 SPD so với Skeledirge SPD 53)",
          "counters_targets": [
            "Skeledirge (x2)",
            "Cresselia (x2)"
          ],
          "se_target_indices": [
            1,
            3
          ],
          "defense_note": "Kháng đòn Skeledirge (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #2 Skeledirge)"
        },
        {
          "code": "2-1-014",
          "name": "Weavile",
          "form": null,
          "season": "Galaxy Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Dark",
            "Ice"
          ],
          "move_name": "Throat Chop",
          "move_type": "Dark",
          "special_mechanic": "Dynamax",
          "poke_energy": 128,
          "hp": 139,
          "speed": 140,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/461.png",
          "assigned_target": "#4 Cresselia (x2)",
          "assigned_target_spd": 95,
          "spd_diff": 45,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+45 SPD so với Cresselia SPD 95)",
          "counters_targets": [
            "Skeledirge (x2)",
            "Cresselia (x2)"
          ],
          "se_target_indices": [
            1,
            3
          ],
          "defense_note": "Miễn nhiễm đòn Cresselia (x0)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #4 Cresselia)"
        },
        {
          "code": "2-1-017",
          "name": "Flygon",
          "form": null,
          "season": "Galaxy Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ground",
            "Dragon"
          ],
          "move_name": "Earthquake",
          "move_type": "Ground",
          "special_mechanic": "Tag Move (w/ Coalossal - Rock Blast)",
          "poke_energy": 144,
          "hp": 166,
          "speed": 125,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
          "assigned_target": "#6 Pikachu (x2)",
          "assigned_target_spd": 145,
          "spd_diff": -20,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Miễn nhiễm x0 đòn của Pikachu (SPD 125 vs 145)",
          "counters_targets": [
            "Skeledirge (x2)",
            "Pikachu (x2)"
          ],
          "se_target_indices": [
            1,
            5
          ],
          "defense_note": "Miễn nhiễm đòn Pikachu (x0)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #6 Pikachu)"
        }
      ],
      "optimal_low_pe_score_team": [
        {
          "code": "1-1-037",
          "name": "Cinderace",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Fire"
          ],
          "move_name": "Blaze Kick",
          "move_type": "Fire",
          "special_mechanic": "None",
          "poke_energy": 90,
          "hp": 103,
          "speed": 90,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/815.png",
          "assigned_target": "#1 Abomasnow (x4)",
          "assigned_target_spd": 71,
          "spd_diff": 19,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+19 SPD so với Abomasnow SPD 71)",
          "counters_targets": [
            "Abomasnow (x4)",
            "Meowscarada (x2)",
            "Rillaboom (x2)"
          ],
          "se_target_indices": [
            0,
            2,
            4
          ],
          "defense_note": "Kháng đòn Abomasnow (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Abomasnow)"
        },
        {
          "code": "1-4-068",
          "name": "Talonflame",
          "form": null,
          "season": "Stardust Version 4",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Fire",
            "Flying"
          ],
          "move_name": "Aerial Ace",
          "move_type": "Flying",
          "special_mechanic": "None",
          "poke_energy": 98,
          "hp": 117,
          "speed": 110,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/663.png",
          "assigned_target": "#3 Meowscarada (x2)",
          "assigned_target_spd": 96,
          "spd_diff": 14,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+14 SPD so với Meowscarada SPD 96)",
          "counters_targets": [
            "Abomasnow (x2)",
            "Meowscarada (x2)",
            "Rillaboom (x2)"
          ],
          "se_target_indices": [
            0,
            2,
            4
          ],
          "defense_note": "Nhận sát thương thường từ Meowscarada (x1)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #3 Meowscarada)"
        },
        {
          "code": "1-2-019",
          "name": "Ninetales",
          "form": "Alolan",
          "season": "Stardust Version 2",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ice",
            "Fairy"
          ],
          "move_name": "Blizzard",
          "move_type": "Ice",
          "special_mechanic": "Z-Move (Subzero Slammer)",
          "poke_energy": 122,
          "hp": 137,
          "speed": 118,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10104.png",
          "assigned_target": "#5 Rillaboom (x2)",
          "assigned_target_spd": 113,
          "spd_diff": 5,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+5 SPD so với Rillaboom SPD 113)",
          "counters_targets": [
            "Meowscarada (x2)",
            "Rillaboom (x2)"
          ],
          "se_target_indices": [
            2,
            4
          ],
          "defense_note": "Nhận sát thương thường từ Rillaboom (x1)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #5 Rillaboom)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [
        {
          "code": "1-1-050",
          "name": "Weavile",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Dark",
            "Ice"
          ],
          "move_name": "Night Slash",
          "move_type": "Dark",
          "special_mechanic": "None",
          "poke_energy": 90,
          "hp": 98,
          "speed": 97,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/461.png",
          "assigned_target": "#2 Skeledirge (x2)",
          "assigned_target_spd": 53,
          "spd_diff": 44,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+44 SPD so với Skeledirge SPD 53)",
          "counters_targets": [
            "Skeledirge (x2)",
            "Cresselia (x2)"
          ],
          "se_target_indices": [
            1,
            3
          ],
          "defense_note": "Kháng đòn Skeledirge (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #2 Skeledirge)"
        },
        {
          "code": "1-2-026",
          "name": "Meowscarada",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Grass",
            "Dark"
          ],
          "move_name": "Night Slash",
          "move_type": "Dark",
          "special_mechanic": "None",
          "poke_energy": 92,
          "hp": 103,
          "speed": 96,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/908.png",
          "assigned_target": "#4 Cresselia (x2)",
          "assigned_target_spd": 95,
          "spd_diff": 1,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+1 SPD so với Cresselia SPD 95)",
          "counters_targets": [
            "Skeledirge (x2)",
            "Cresselia (x2)"
          ],
          "se_target_indices": [
            1,
            3
          ],
          "defense_note": "Miễn nhiễm đòn Cresselia (x0)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #4 Cresselia)"
        },
        {
          "code": "1-1-020",
          "name": "Flygon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ground",
            "Dragon"
          ],
          "move_name": "Earthquake",
          "move_type": "Ground",
          "special_mechanic": "Dynamax",
          "poke_energy": 114,
          "hp": 132,
          "speed": 99,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
          "assigned_target": "#6 Pikachu (x2)",
          "assigned_target_spd": 145,
          "spd_diff": -46,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Miễn nhiễm x0 đòn của Pikachu (SPD 99 vs 145)",
          "counters_targets": [
            "Skeledirge (x2)",
            "Pikachu (x2)"
          ],
          "se_target_indices": [
            1,
            5
          ],
          "defense_note": "Miễn nhiễm đòn Pikachu (x0)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #6 Pikachu)"
        }
      ],
      "power_compliance": {
        "covered_count": 6,
        "opponent_total": 6,
        "outspeed_count": 5,
        "safe_defense_count": 6,
        "team_total": 6,
        "avg_speed": 133,
        "avg_opp_speed": 96,
        "gimmick_users": [
          "Entei (Double Move (Iron Head [Steel]))",
          "Cinderace (Gigantamax)",
          "Ninetales (Z-Move (Subzero Slammer))",
          "Yveltal (Dynamax)",
          "Weavile (Dynamax)",
          "Flygon (Tag Move (w/ Coalossal - Rock Blast))"
        ],
        "total_pe": 898,
        "machine1_pe": 448,
        "machine2_pe": 450
      },
      "low_pe_compliance": {
        "covered_count": 6,
        "opponent_total": 6,
        "outspeed_count": 5,
        "safe_defense_count": 6,
        "team_total": 6,
        "avg_speed": 102,
        "avg_opp_speed": 96,
        "gimmick_users": [
          "Ninetales (Z-Move (Subzero Slammer))",
          "Flygon (Dynamax)"
        ],
        "total_pe": 606,
        "machine1_pe": 310,
        "machine2_pe": 296
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (6 thẻ 2 máy, SPD TB 133 vs địch 96): Vượt tốc đánh trước 5/6 mục tiêu (6/6 an toàn tuyệt đối), khắc hệ 6/6!\n• Chiến lược 2 — Đua Top Low-PE Handicap (Máy 1: 310 PE • Máy 2: 296 PE, SPD TB 102): Tận dụng thẻ 3★–4★ tốc độ cao + Gimmick Hiệp 3 (Ninetales (Z-Move (Subzero Slammer)), Flygon (Dynamax)) để vừa cướp lượt vừa nhân hệ số điểm cao!"
    },
    {
      "battle_id": "B-14",
      "season": "Galaxy Version 2",
      "mode": "Trainer Battle",
      "is_2v2": false,
      "opponent_name": "4★ Star Trainer Hasas",
      "event_or_rank": "Battle Score Cup HK / ID / TW (Tháng 9/2026) & Special Mode 4★",
      "reward_info": "HK: 'Zacian' Silver + Dynamax Band; ID/MY: 'Shadow Rider Calyrex' Gold & Silver",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Empoleon",
          "form": null,
          "types": [
            "Water",
            "Steel"
          ],
          "move_type": "Steel",
          "spd": 60,
          "role": "Hiệp 1 • Flash Cannon (1-2-018)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/395.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Fighting",
            "Ground"
          ],
          "resists": [
            "Normal",
            "Water",
            "Ice",
            "Flying",
            "Psychic",
            "Bug",
            "Rock",
            "Dragon",
            "Steel",
            "Fairy"
          ],
          "immunities": [
            "Poison"
          ]
        },
        {
          "slot": 2,
          "name": "Inteleon",
          "form": null,
          "types": [
            "Water"
          ],
          "move_type": "Water",
          "spd": 117,
          "role": "Hiệp 2 • Snipe Shot (2-1-040)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/818.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Grass"
          ],
          "resists": [
            "Fire",
            "Water",
            "Ice",
            "Steel"
          ],
          "immunities": []
        },
        {
          "slot": 3,
          "name": "Zapdos",
          "form": "Galarian Form",
          "types": [
            "Fighting",
            "Flying"
          ],
          "move_type": "Fighting",
          "spd": 105,
          "role": "Hiệp 3 • Thunderous Kick",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10170.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Ice",
            "Flying",
            "Psychic",
            "Fairy"
          ],
          "resists": [
            "Grass",
            "Fighting",
            "Bug",
            "Dark"
          ],
          "immunities": [
            "Ground"
          ]
        },
        {
          "slot": 4,
          "name": "Tyranitar",
          "form": null,
          "types": [
            "Rock",
            "Dark"
          ],
          "move_type": "Rock",
          "spd": 69,
          "role": "Át chủ bài • Stone Edge (1-1-005)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/248.png",
          "weak_4x": [
            "Fighting"
          ],
          "weak_2x": [
            "Water",
            "Grass",
            "Ground",
            "Bug",
            "Steel",
            "Fairy"
          ],
          "resists": [
            "Normal",
            "Fire",
            "Poison",
            "Flying",
            "Ghost",
            "Dark"
          ],
          "immunities": [
            "Psychic"
          ]
        }
      ],
      "opponent_analysis": "Đội hình 4 Pokémon (chỉ dùng thẻ từ Galaxy Version 2 trở về trước): #1 Empoleon [SPD 60 • Water/Steel — sợ x2 Electric, Fighting, Ground]; #2 Inteleon [SPD 117 • Water — sợ x2 Electric, Grass]; #3 Zapdos (Galarian Form) [SPD 105 • Fighting/Flying — sợ x2 Electric, Ice, Flying]; #4 Tyranitar [SPD 69 • Rock/Dark — sợ x4 Fighting].",
      "recommended_attack_types": [
        {
          "type": "Electric",
          "type_vi": "Điện",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.75,
          "targets_hit": [
            "Empoleon (x2)",
            "Inteleon (x2)",
            "Zapdos (x2)"
          ]
        },
        {
          "type": "Fighting",
          "type_vi": "Giác Đấu",
          "hit_count": 2,
          "x4_count": 1,
          "blocked_count": 1,
          "avg_mult": 1.88,
          "targets_hit": [
            "Empoleon (x2)",
            "Tyranitar (x4)"
          ]
        },
        {
          "type": "Grass",
          "type_vi": "Cỏ",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.38,
          "targets_hit": [
            "Inteleon (x2)",
            "Tyranitar (x2)"
          ]
        },
        {
          "type": "Fairy",
          "type_vi": "Tiên",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.38,
          "targets_hit": [
            "Zapdos (x2)",
            "Tyranitar (x2)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Galaxy Version 2. Hệ ưu tiên: Electric (Điện — khắc 3/4), Fighting (Giác Đấu — khắc 2/4), Grass (Cỏ — khắc 2/4). Ghép trực tiếp 4 Slot theo từng hiệp để SPD phe ta cao hơn SPD từng Pokémon của Trainer (giành Thanh Xanh đánh trước) và luân phiên tránh Tired.",
      "optimal_power_team": [
        {
          "code": "2-1-005",
          "name": "Raikou",
          "form": null,
          "season": "Galaxy Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Electric"
          ],
          "move_name": "Thunder",
          "move_type": "Electric",
          "special_mechanic": "Double Move (Crunch [Dark])",
          "poke_energy": 170,
          "hp": 192,
          "speed": 154,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/243.png",
          "assigned_target": "#1 Empoleon (x2)",
          "assigned_target_spd": 60,
          "spd_diff": 94,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+94 SPD so với Empoleon SPD 60)",
          "counters_targets": [
            "Empoleon (x2)",
            "Inteleon (x2)",
            "Zapdos (x2)"
          ],
          "se_target_indices": [
            0,
            1,
            2
          ],
          "defense_note": "Kháng đòn Empoleon (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Empoleon)"
        },
        {
          "code": "1-3-006",
          "name": "Zeraora",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Electric"
          ],
          "move_name": "Plasma Fists",
          "move_type": "Electric",
          "special_mechanic": "Z-Move (Gigavolt Havoc)",
          "poke_energy": 158,
          "hp": 170,
          "speed": 170,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/807.png",
          "assigned_target": "#2 Inteleon (x2)",
          "assigned_target_spd": 117,
          "spd_diff": 53,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+53 SPD so với Inteleon SPD 117)",
          "counters_targets": [
            "Empoleon (x2)",
            "Inteleon (x2)",
            "Zapdos (x2)"
          ],
          "se_target_indices": [
            0,
            1,
            2
          ],
          "defense_note": "Nhận sát thương thường từ Inteleon (x1)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Inteleon)"
        },
        {
          "code": "1-3-008",
          "name": "Keldeo",
          "form": "Resolute Form",
          "season": "Stardust Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Water",
            "Fighting"
          ],
          "move_name": "Secret Sword",
          "move_type": "Fighting",
          "special_mechanic": "Dynamax",
          "poke_energy": 158,
          "hp": 179,
          "speed": 134,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10024.png",
          "assigned_target": "#4 Tyranitar (x4)",
          "assigned_target_spd": 69,
          "spd_diff": 65,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+65 SPD so với Tyranitar SPD 69)",
          "counters_targets": [
            "Empoleon (x2)",
            "Tyranitar (x4)"
          ],
          "se_target_indices": [
            0,
            3
          ],
          "defense_note": "Kháng đòn Tyranitar (x0.5)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Tyranitar)"
        },
        {
          "code": "2-1-008",
          "name": "Mewtwo",
          "form": null,
          "season": "Galaxy Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Psychic"
          ],
          "move_name": "Psystrike",
          "move_type": "Psychic",
          "special_mechanic": "Dynamax",
          "poke_energy": 184,
          "hp": 200,
          "speed": 163,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png",
          "assigned_target": "#3 Zapdos (x2)",
          "assigned_target_spd": 105,
          "spd_diff": 58,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+58 SPD so với Zapdos SPD 105)",
          "counters_targets": [
            "Zapdos (x2)"
          ],
          "se_target_indices": [
            2
          ],
          "defense_note": "Kháng đòn Zapdos (x0.5)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Zapdos)"
        }
      ],
      "optimal_partner_2v2_team": [],
      "optimal_low_pe_score_team": [
        {
          "code": "1-1-019",
          "name": "Pikachu",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Electric"
          ],
          "move_name": "Thunderbolt",
          "move_type": "Electric",
          "special_mechanic": "Dynamax",
          "poke_energy": 96,
          "hp": 113,
          "speed": 114,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
          "assigned_target": "#1 Empoleon (x2)",
          "assigned_target_spd": 60,
          "spd_diff": 54,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+54 SPD so với Empoleon SPD 60)",
          "counters_targets": [
            "Empoleon (x2)",
            "Inteleon (x2)",
            "Zapdos (x2)"
          ],
          "se_target_indices": [
            0,
            1,
            2
          ],
          "defense_note": "Kháng đòn Empoleon (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Empoleon)"
        },
        {
          "code": "1-3-031",
          "name": "Sceptile",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Grass"
          ],
          "move_name": "Giga Drain",
          "move_type": "Grass",
          "special_mechanic": "None",
          "poke_energy": 104,
          "hp": 110,
          "speed": 105,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/254.png",
          "assigned_target": "#2 Inteleon (x2)",
          "assigned_target_spd": 117,
          "spd_diff": -12,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Inteleon + Bấm First Attack (105 vs 117)",
          "counters_targets": [
            "Inteleon (x2)",
            "Tyranitar (x2)"
          ],
          "se_target_indices": [
            1,
            3
          ],
          "defense_note": "Kháng đòn Inteleon (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Inteleon)"
        },
        {
          "code": "R-1-2",
          "name": "Lucario",
          "form": null,
          "season": "Stardust Series (Regular Special)",
          "stars": null,
          "grade_category": "Regular Special",
          "types": [
            "Fighting",
            "Steel"
          ],
          "move_name": "Focus Blast",
          "move_type": "Fighting",
          "special_mechanic": "Dynamax",
          "poke_energy": 102,
          "hp": 110,
          "speed": 80,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png",
          "assigned_target": "#4 Tyranitar (x4)",
          "assigned_target_spd": 69,
          "spd_diff": 11,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+11 SPD so với Tyranitar SPD 69)",
          "counters_targets": [
            "Empoleon (x2)",
            "Tyranitar (x4)"
          ],
          "se_target_indices": [
            0,
            3
          ],
          "defense_note": "Kháng đòn Tyranitar (x0.25)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Tyranitar)"
        },
        {
          "code": "1-4-068",
          "name": "Talonflame",
          "form": null,
          "season": "Stardust Version 4",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Fire",
            "Flying"
          ],
          "move_name": "Aerial Ace",
          "move_type": "Flying",
          "special_mechanic": "None",
          "poke_energy": 98,
          "hp": 117,
          "speed": 110,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/663.png",
          "assigned_target": "#3 Zapdos (x2)",
          "assigned_target_spd": 105,
          "spd_diff": 5,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+5 SPD so với Zapdos SPD 105)",
          "counters_targets": [
            "Zapdos (x2)"
          ],
          "se_target_indices": [
            2
          ],
          "defense_note": "Kháng đòn Zapdos (x0.5)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Zapdos)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [],
      "power_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 4,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 155,
        "avg_opp_speed": 88,
        "gimmick_users": [
          "Raikou (Double Move (Crunch [Dark]))",
          "Zeraora (Z-Move (Gigavolt Havoc))",
          "Keldeo (Dynamax)",
          "Mewtwo (Dynamax)"
        ],
        "total_pe": 670,
        "machine1_pe": 486,
        "machine2_pe": 0
      },
      "low_pe_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 3,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 102,
        "avg_opp_speed": 88,
        "gimmick_users": [
          "Pikachu (Dynamax)",
          "Lucario (Dynamax)"
        ],
        "total_pe": 400,
        "machine1_pe": 302,
        "machine2_pe": 0
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (4 thẻ, SPD TB 155 vs địch 88): Vượt tốc đánh trước 4/4 mục tiêu, khắc hệ 4/4 và dùng Slot #3 bật Gimmick kết liễu Ace!\n• Chiến lược 2 — Đua Top Low-PE Handicap (3 thẻ chính 302 PE, SPD TB 102): Vượt tốc 3/4 mục tiêu, giữ 0 Faint và ăn trọn thưởng Handicap PE thấp!"
    },
    {
      "battle_id": "B-15",
      "season": "Galaxy Version 2",
      "mode": "Trainer Battle",
      "is_2v2": false,
      "opponent_name": "5★ Star Trainer Yoctor",
      "event_or_rank": "Ultimate Challenge Galaxy 2 (TW & Special Mode 5★)",
      "reward_info": "Thẻ 'Reshiram / Zekrom' Gold (tham gia) & 'Eternatus' Đỏ Trong Suốt (Top đầu)",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Meganium",
          "form": null,
          "types": [
            "Grass"
          ],
          "move_type": "Grass",
          "spd": 86,
          "role": "Hiệp 1 • Z-Move (1-4-012)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/154.png",
          "weak_4x": [],
          "weak_2x": [
            "Fire",
            "Ice",
            "Poison",
            "Flying",
            "Bug"
          ],
          "resists": [
            "Water",
            "Electric",
            "Grass",
            "Ground"
          ],
          "immunities": []
        },
        {
          "slot": 2,
          "name": "Magmortar",
          "form": null,
          "types": [
            "Fire"
          ],
          "move_type": "Fire",
          "spd": 101,
          "role": "Hiệp 2 • Chain Tag (2-1-020)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/467.png",
          "weak_4x": [],
          "weak_2x": [
            "Water",
            "Ground",
            "Rock"
          ],
          "resists": [
            "Fire",
            "Grass",
            "Ice",
            "Bug",
            "Steel",
            "Fairy"
          ],
          "immunities": []
        },
        {
          "slot": 3,
          "name": "Lapras",
          "form": null,
          "types": [
            "Water",
            "Ice"
          ],
          "move_type": "Ice",
          "spd": 68,
          "role": "Hiệp 3 • Ice Beam",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/131.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Grass",
            "Fighting",
            "Rock"
          ],
          "resists": [
            "Water",
            "Ice"
          ],
          "immunities": []
        },
        {
          "slot": 4,
          "name": "Reshiram",
          "form": null,
          "types": [
            "Dragon",
            "Fire"
          ],
          "move_type": "Fire",
          "spd": 100,
          "role": "Át chủ bài • 6★ Fusion Flare (L-GV1-01)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/643.png",
          "weak_4x": [],
          "weak_2x": [
            "Ground",
            "Rock",
            "Dragon"
          ],
          "resists": [
            "Fire",
            "Electric",
            "Grass",
            "Bug",
            "Steel"
          ],
          "immunities": []
        }
      ],
      "opponent_analysis": "Đội hình 4 Pokémon (chỉ dùng thẻ từ Galaxy Version 2 trở về trước): #1 Meganium [SPD 86 • Grass — sợ x2 Fire, Ice, Poison]; #2 Magmortar [SPD 101 • Fire — sợ x2 Water, Ground, Rock]; #3 Lapras [SPD 68 • Water/Ice — sợ x2 Electric, Grass, Fighting]; #4 Reshiram [SPD 100 • Dragon/Fire — sợ x2 Ground, Rock, Dragon].",
      "recommended_attack_types": [
        {
          "type": "Rock",
          "type_vi": "Đá",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.75,
          "targets_hit": [
            "Magmortar (x2)",
            "Lapras (x2)",
            "Reshiram (x2)"
          ]
        },
        {
          "type": "Ground",
          "type_vi": "Đất",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.38,
          "targets_hit": [
            "Magmortar (x2)",
            "Reshiram (x2)"
          ]
        },
        {
          "type": "Fighting",
          "type_vi": "Giác Đấu",
          "hit_count": 1,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.25,
          "targets_hit": [
            "Lapras (x2)"
          ]
        },
        {
          "type": "Poison",
          "type_vi": "Độc",
          "hit_count": 1,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.25,
          "targets_hit": [
            "Meganium (x2)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Galaxy Version 2. Hệ ưu tiên: Rock (Đá — khắc 3/4), Ground (Đất — khắc 2/4), Fighting (Giác Đấu — khắc 1/4). Ghép trực tiếp 4 Slot theo từng hiệp để SPD phe ta cao hơn SPD từng Pokémon của Trainer (giành Thanh Xanh đánh trước) và luân phiên tránh Tired.",
      "optimal_power_team": [
        {
          "code": "2-1-006",
          "name": "Entei",
          "form": null,
          "season": "Galaxy Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fire"
          ],
          "move_name": "Fire Blast",
          "move_type": "Fire",
          "special_mechanic": "Double Move (Iron Head [Steel])",
          "poke_energy": 170,
          "hp": 224,
          "speed": 135,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/244.png",
          "assigned_target": "#1 Meganium (x2)",
          "assigned_target_spd": 86,
          "spd_diff": 49,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+49 SPD so với Meganium SPD 86)",
          "counters_targets": [
            "Meganium (x2)"
          ],
          "se_target_indices": [
            0
          ],
          "defense_note": "Kháng đòn Meganium (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Meganium)"
        },
        {
          "code": "2-1-003",
          "name": "Inteleon",
          "form": null,
          "season": "Galaxy Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Water"
          ],
          "move_name": "Snipe Shot",
          "move_type": "Water",
          "special_mechanic": "Gigantamax",
          "poke_energy": 156,
          "hp": 163,
          "speed": 158,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/818.png",
          "assigned_target": "#2 Magmortar (x2)",
          "assigned_target_spd": 101,
          "spd_diff": 57,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+57 SPD so với Magmortar SPD 101)",
          "counters_targets": [
            "Magmortar (x2)"
          ],
          "se_target_indices": [
            1
          ],
          "defense_note": "Kháng đòn Magmortar (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Magmortar)"
        },
        {
          "code": "2-1-017",
          "name": "Flygon",
          "form": null,
          "season": "Galaxy Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ground",
            "Dragon"
          ],
          "move_name": "Earthquake",
          "move_type": "Ground",
          "special_mechanic": "Tag Move (w/ Coalossal - Rock Blast)",
          "poke_energy": 144,
          "hp": 166,
          "speed": 125,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
          "assigned_target": "#4 Reshiram (x2)",
          "assigned_target_spd": 100,
          "spd_diff": 25,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+25 SPD so với Reshiram SPD 100)",
          "counters_targets": [
            "Magmortar (x2)",
            "Reshiram (x2)"
          ],
          "se_target_indices": [
            1,
            3
          ],
          "defense_note": "Kháng đòn Reshiram (x0.5)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Reshiram)"
        },
        {
          "code": "1-3-008",
          "name": "Keldeo",
          "form": "Resolute Form",
          "season": "Stardust Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Water",
            "Fighting"
          ],
          "move_name": "Secret Sword",
          "move_type": "Fighting",
          "special_mechanic": "Dynamax",
          "poke_energy": 158,
          "hp": 179,
          "speed": 134,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10024.png",
          "assigned_target": "#3 Lapras (x2)",
          "assigned_target_spd": 68,
          "spd_diff": 66,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+66 SPD so với Lapras SPD 68)",
          "counters_targets": [
            "Lapras (x2)"
          ],
          "se_target_indices": [
            2
          ],
          "defense_note": "Kháng đòn Lapras (x0.5)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Lapras)"
        }
      ],
      "optimal_partner_2v2_team": [],
      "optimal_low_pe_score_team": [
        {
          "code": "1-4-068",
          "name": "Talonflame",
          "form": null,
          "season": "Stardust Version 4",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Fire",
            "Flying"
          ],
          "move_name": "Aerial Ace",
          "move_type": "Flying",
          "special_mechanic": "None",
          "poke_energy": 98,
          "hp": 117,
          "speed": 110,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/663.png",
          "assigned_target": "#1 Meganium (x2)",
          "assigned_target_spd": 86,
          "spd_diff": 24,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+24 SPD so với Meganium SPD 86)",
          "counters_targets": [
            "Meganium (x2)"
          ],
          "se_target_indices": [
            0
          ],
          "defense_note": "Kháng đòn Meganium (x0.25)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Meganium)"
        },
        {
          "code": "1-1-040",
          "name": "Inteleon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Water"
          ],
          "move_name": "Dive",
          "move_type": "Water",
          "special_mechanic": "None",
          "poke_energy": 90,
          "hp": 96,
          "speed": 91,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/818.png",
          "assigned_target": "#2 Magmortar (x2)",
          "assigned_target_spd": 101,
          "spd_diff": -10,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Magmortar + Bấm First Attack (91 vs 101)",
          "counters_targets": [
            "Magmortar (x2)"
          ],
          "se_target_indices": [
            1
          ],
          "defense_note": "Kháng đòn Magmortar (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Magmortar)"
        },
        {
          "code": "2-2-012",
          "name": "Haxorus",
          "form": null,
          "season": "Galaxy Version 2",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Dragon"
          ],
          "move_name": "Outrage",
          "move_type": "Dragon",
          "special_mechanic": "Z-Move (Devastating Drake)",
          "poke_energy": 132,
          "hp": 143,
          "speed": 107,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/612.png",
          "assigned_target": "#4 Reshiram (x2)",
          "assigned_target_spd": 100,
          "spd_diff": 7,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+7 SPD so với Reshiram SPD 100)",
          "counters_targets": [
            "Reshiram (x2)"
          ],
          "se_target_indices": [
            3
          ],
          "defense_note": "Kháng đòn Reshiram (x0.5)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Reshiram)"
        },
        {
          "code": "1-1-019",
          "name": "Pikachu",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Electric"
          ],
          "move_name": "Thunderbolt",
          "move_type": "Electric",
          "special_mechanic": "Dynamax",
          "poke_energy": 96,
          "hp": 113,
          "speed": 114,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
          "assigned_target": "#3 Lapras (x2)",
          "assigned_target_spd": 68,
          "spd_diff": 46,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+46 SPD so với Lapras SPD 68)",
          "counters_targets": [
            "Lapras (x2)"
          ],
          "se_target_indices": [
            2
          ],
          "defense_note": "Nhận sát thương thường từ Lapras (x1)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Lapras)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [],
      "power_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 4,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 138,
        "avg_opp_speed": 89,
        "gimmick_users": [
          "Entei (Double Move (Iron Head [Steel]))",
          "Inteleon (Gigantamax)",
          "Flygon (Tag Move (w/ Coalossal - Rock Blast))",
          "Keldeo (Dynamax)"
        ],
        "total_pe": 628,
        "machine1_pe": 470,
        "machine2_pe": 0
      },
      "low_pe_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 3,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 106,
        "avg_opp_speed": 89,
        "gimmick_users": [
          "Haxorus (Z-Move (Devastating Drake))",
          "Pikachu (Dynamax)"
        ],
        "total_pe": 416,
        "machine1_pe": 320,
        "machine2_pe": 0
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (4 thẻ, SPD TB 138 vs địch 89): Vượt tốc đánh trước 4/4 mục tiêu, khắc hệ 4/4 và dùng Slot #3 bật Gimmick kết liễu Ace!\n• Chiến lược 2 — Đua Top Low-PE Handicap (3 thẻ chính 320 PE, SPD TB 106): Vượt tốc 3/4 mục tiêu, giữ 0 Faint và ăn trọn thưởng Handicap PE thấp!"
    },
    {
      "battle_id": "B-16",
      "season": "Galaxy Version 2",
      "mode": "Special Tag Battle (2vs2)",
      "is_2v2": true,
      "opponent_name": "Tag Battle Challenge MY/PH: Star Trainer Takeru & Junior Trainer Hotaka (GV2)",
      "event_or_rank": "Giải Đôi Malaysia & Philippines (Tháng 7–8/2026 — Mốc 100.000+ điểm)",
      "reward_info": "MY: Thẻ 'Zacian' Silver; PH (100.000+ điểm): Thẻ Special 'Urshifu'",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Abomasnow",
          "form": "Mega Abomasnow",
          "types": [
            "Grass",
            "Ice"
          ],
          "move_type": "Ice",
          "spd": 71,
          "role": "Hiệp 1 (Trái) • 5★ Blizzard (2-1-025)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10060.png",
          "weak_4x": [
            "Fire"
          ],
          "weak_2x": [
            "Fighting",
            "Poison",
            "Flying",
            "Bug",
            "Rock",
            "Steel"
          ],
          "resists": [
            "Water",
            "Electric",
            "Grass",
            "Ground"
          ],
          "immunities": []
        },
        {
          "slot": 2,
          "name": "Skeledirge",
          "form": "Takeru",
          "types": [
            "Fire",
            "Ghost"
          ],
          "move_type": "Fire",
          "spd": 68,
          "role": "Hiệp 1 (Phải) • 4★ Torch Song (2-2-029)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/911.png",
          "weak_4x": [],
          "weak_2x": [
            "Water",
            "Ground",
            "Rock",
            "Ghost",
            "Dark"
          ],
          "resists": [
            "Fire",
            "Grass",
            "Ice",
            "Poison",
            "Bug",
            "Steel",
            "Fairy"
          ],
          "immunities": [
            "Normal",
            "Fighting"
          ]
        },
        {
          "slot": 3,
          "name": "Meowscarada",
          "form": "Takeru",
          "types": [
            "Grass",
            "Dark"
          ],
          "move_type": "Dark",
          "spd": 123,
          "role": "Hiệp 2 (Trái) • 4★ Night Slash (2-2-027)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/908.png",
          "weak_4x": [
            "Bug"
          ],
          "weak_2x": [
            "Fire",
            "Ice",
            "Fighting",
            "Poison",
            "Flying",
            "Fairy"
          ],
          "resists": [
            "Water",
            "Electric",
            "Grass",
            "Ground",
            "Ghost",
            "Dark"
          ],
          "immunities": [
            "Psychic"
          ]
        },
        {
          "slot": 4,
          "name": "Cresselia",
          "form": "Takeru",
          "types": [
            "Psychic"
          ],
          "move_type": "Psychic",
          "spd": 95,
          "role": "Hiệp 2 (Phải) • 5★ Psycho Cut",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/488.png",
          "weak_4x": [],
          "weak_2x": [
            "Bug",
            "Ghost",
            "Dark"
          ],
          "resists": [
            "Fighting",
            "Psychic"
          ],
          "immunities": []
        },
        {
          "slot": 5,
          "name": "Rillaboom",
          "form": "Gigantamax (Hotaka Ace)",
          "types": [
            "Grass"
          ],
          "move_type": "Grass",
          "spd": 113,
          "role": "Hiệp 3 (Trái) • 6★ Gigantamax (2-1-001)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/812.png",
          "weak_4x": [],
          "weak_2x": [
            "Fire",
            "Ice",
            "Poison",
            "Flying",
            "Bug"
          ],
          "resists": [
            "Water",
            "Electric",
            "Grass",
            "Ground"
          ],
          "immunities": []
        },
        {
          "slot": 6,
          "name": "Pikachu",
          "form": "Gigantamax (Hotaka Ace)",
          "types": [
            "Electric"
          ],
          "move_type": "Electric",
          "spd": 145,
          "role": "Hiệp 3 (Phải) • 6★ Gigantamax (2-1-004)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
          "weak_4x": [],
          "weak_2x": [
            "Ground"
          ],
          "resists": [
            "Electric",
            "Flying",
            "Steel"
          ],
          "immunities": []
        }
      ],
      "opponent_analysis": "Đội hình 6 Pokémon (chỉ dùng thẻ từ Galaxy Version 2 trở về trước): #1 Abomasnow (Mega Abomasnow) [SPD 71 • Grass/Ice — sợ x4 Fire]; #2 Skeledirge (Takeru) [SPD 68 • Fire/Ghost — sợ x2 Water, Ground, Rock]; #3 Meowscarada (Takeru) [SPD 123 • Grass/Dark — sợ x4 Bug]; #4 Cresselia (Takeru) [SPD 95 • Psychic — sợ x2 Bug, Ghost, Dark]; #5 Rillaboom (Gigantamax (Hotaka Ace)) [SPD 113 • Grass — sợ x2 Fire, Ice, Poison]; #6 Pikachu (Gigantamax (Hotaka Ace)) [SPD 145 • Electric — sợ x2 Ground].",
      "recommended_attack_types": [
        {
          "type": "Bug",
          "type_vi": "Bọ",
          "hit_count": 4,
          "x4_count": 1,
          "blocked_count": 1,
          "avg_mult": 1.88,
          "targets_hit": [
            "Abomasnow (x2)",
            "Meowscarada (x4)",
            "Cresselia (x2)",
            "Rillaboom (x2)"
          ]
        },
        {
          "type": "Fire",
          "type_vi": "Lửa",
          "hit_count": 3,
          "x4_count": 1,
          "blocked_count": 1,
          "avg_mult": 1.75,
          "targets_hit": [
            "Abomasnow (x4)",
            "Meowscarada (x2)",
            "Rillaboom (x2)"
          ]
        },
        {
          "type": "Poison",
          "type_vi": "Độc",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.42,
          "targets_hit": [
            "Abomasnow (x2)",
            "Meowscarada (x2)",
            "Rillaboom (x2)"
          ]
        },
        {
          "type": "Flying",
          "type_vi": "Bay",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.42,
          "targets_hit": [
            "Abomasnow (x2)",
            "Meowscarada (x2)",
            "Rillaboom (x2)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Galaxy Version 2. Hệ ưu tiên: Bug (Bọ — khắc 4/6), Fire (Lửa — khắc 3/6), Poison (Độc — khắc 3/6). Xếp 3 cặp thẻ trên Máy 1 + Máy 2 tương ứng với Hiệp 1 (#1–#2) -> Hiệp 2 (#3–#4) -> Hiệp 3 (#5–#6) sao cho SPD từng thẻ vượt SPD mục tiêu đối diện để giành Thanh Xanh đánh trước!",
      "optimal_power_team": [
        {
          "code": "2-1-006",
          "name": "Entei",
          "form": null,
          "season": "Galaxy Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fire"
          ],
          "move_name": "Fire Blast",
          "move_type": "Fire",
          "special_mechanic": "Double Move (Iron Head [Steel])",
          "poke_energy": 170,
          "hp": 224,
          "speed": 135,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/244.png",
          "assigned_target": "#1 Abomasnow (x4)",
          "assigned_target_spd": 71,
          "spd_diff": 64,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+64 SPD so với Abomasnow SPD 71)",
          "counters_targets": [
            "Abomasnow (x4)",
            "Meowscarada (x2)",
            "Rillaboom (x2)"
          ],
          "se_target_indices": [
            0,
            2,
            4
          ],
          "defense_note": "Kháng đòn Abomasnow (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Abomasnow)"
        },
        {
          "code": "2-1-002",
          "name": "Cinderace",
          "form": null,
          "season": "Galaxy Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fire"
          ],
          "move_name": "Pyro Ball",
          "move_type": "Fire",
          "special_mechanic": "Gigantamax",
          "poke_energy": 156,
          "hp": 176,
          "speed": 157,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/815.png",
          "assigned_target": "#3 Meowscarada (x2)",
          "assigned_target_spd": 123,
          "spd_diff": 34,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+34 SPD so với Meowscarada SPD 123)",
          "counters_targets": [
            "Abomasnow (x4)",
            "Meowscarada (x2)",
            "Rillaboom (x2)"
          ],
          "se_target_indices": [
            0,
            2,
            4
          ],
          "defense_note": "Nhận sát thương thường từ Meowscarada (x1)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #3 Meowscarada)"
        },
        {
          "code": "2-2-007",
          "name": "Rayquaza",
          "form": null,
          "season": "Galaxy Version 2",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Dragon",
            "Flying"
          ],
          "move_name": "Dragon Ascent",
          "move_type": "Flying",
          "special_mechanic": "Mega Evolution (Mega Rayquaza)",
          "poke_energy": 184,
          "hp": 199,
          "speed": 120,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/384.png",
          "assigned_target": "#5 Rillaboom (x2)",
          "assigned_target_spd": 113,
          "spd_diff": 7,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+7 SPD so với Rillaboom SPD 113)",
          "counters_targets": [
            "Abomasnow (x2)",
            "Meowscarada (x2)",
            "Rillaboom (x2)"
          ],
          "se_target_indices": [
            0,
            2,
            4
          ],
          "defense_note": "Kháng đòn Rillaboom (x0.25)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #5 Rillaboom)"
        }
      ],
      "optimal_partner_2v2_team": [
        {
          "code": "1-4-006",
          "name": "Calyrex",
          "form": "Shadow Rider",
          "season": "Stardust Version 4",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Psychic",
            "Ghost"
          ],
          "move_name": "Astral Barrage",
          "move_type": "Ghost",
          "special_mechanic": "Dynamax",
          "poke_energy": 182,
          "hp": 190,
          "speed": 185,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10194.png",
          "assigned_target": "#2 Skeledirge (x2)",
          "assigned_target_spd": 68,
          "spd_diff": 117,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+117 SPD so với Skeledirge SPD 68)",
          "counters_targets": [
            "Skeledirge (x2)",
            "Cresselia (x2)"
          ],
          "se_target_indices": [
            1,
            3
          ],
          "defense_note": "Nhận sát thương thường từ Skeledirge (x1)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #2 Skeledirge)"
        },
        {
          "code": "1-4-004",
          "name": "Yveltal",
          "form": null,
          "season": "Stardust Version 4",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Dark",
            "Flying"
          ],
          "move_name": "Dark Pulse",
          "move_type": "Dark",
          "special_mechanic": "Dynamax",
          "poke_energy": 178,
          "hp": 217,
          "speed": 121,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/717.png",
          "assigned_target": "#4 Cresselia (x2)",
          "assigned_target_spd": 95,
          "spd_diff": 26,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+26 SPD so với Cresselia SPD 95)",
          "counters_targets": [
            "Skeledirge (x2)",
            "Cresselia (x2)"
          ],
          "se_target_indices": [
            1,
            3
          ],
          "defense_note": "Miễn nhiễm đòn Cresselia (x0)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #4 Cresselia)"
        },
        {
          "code": "2-1-017",
          "name": "Flygon",
          "form": null,
          "season": "Galaxy Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ground",
            "Dragon"
          ],
          "move_name": "Earthquake",
          "move_type": "Ground",
          "special_mechanic": "Tag Move (w/ Coalossal - Rock Blast)",
          "poke_energy": 144,
          "hp": 166,
          "speed": 125,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
          "assigned_target": "#6 Pikachu (x2)",
          "assigned_target_spd": 145,
          "spd_diff": -20,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Miễn nhiễm x0 đòn của Pikachu (SPD 125 vs 145)",
          "counters_targets": [
            "Skeledirge (x2)",
            "Pikachu (x2)"
          ],
          "se_target_indices": [
            1,
            5
          ],
          "defense_note": "Miễn nhiễm đòn Pikachu (x0)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #6 Pikachu)"
        }
      ],
      "optimal_low_pe_score_team": [
        {
          "code": "1-1-037",
          "name": "Cinderace",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Fire"
          ],
          "move_name": "Blaze Kick",
          "move_type": "Fire",
          "special_mechanic": "None",
          "poke_energy": 90,
          "hp": 103,
          "speed": 90,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/815.png",
          "assigned_target": "#1 Abomasnow (x4)",
          "assigned_target_spd": 71,
          "spd_diff": 19,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+19 SPD so với Abomasnow SPD 71)",
          "counters_targets": [
            "Abomasnow (x4)",
            "Meowscarada (x2)",
            "Rillaboom (x2)"
          ],
          "se_target_indices": [
            0,
            2,
            4
          ],
          "defense_note": "Kháng đòn Abomasnow (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Abomasnow)"
        },
        {
          "code": "1-2-037",
          "name": "Infernape",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Fire",
            "Fighting"
          ],
          "move_name": "Brick Break",
          "move_type": "Fighting",
          "special_mechanic": "Z-Move (All-Out Pummeling)",
          "poke_energy": 92,
          "hp": 103,
          "speed": 84,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/392.png",
          "assigned_target": "#3 Meowscarada (x2)",
          "assigned_target_spd": 123,
          "spd_diff": -39,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Meowscarada + Bấm First Attack (84 vs 123)",
          "counters_targets": [
            "Abomasnow (x2)",
            "Meowscarada (x2)"
          ],
          "se_target_indices": [
            0,
            2
          ],
          "defense_note": "Kháng đòn Meowscarada (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #3 Meowscarada)"
        },
        {
          "code": "2-2-013",
          "name": "Aerodactyl",
          "form": null,
          "season": "Galaxy Version 2",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Rock",
            "Flying"
          ],
          "move_name": "Fly",
          "move_type": "Flying",
          "special_mechanic": "Z-Move (Supersonic Skystrike)",
          "poke_energy": 128,
          "hp": 150,
          "speed": 145,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/142.png",
          "assigned_target": "#5 Rillaboom (x2)",
          "assigned_target_spd": 113,
          "spd_diff": 32,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+32 SPD so với Rillaboom SPD 113)",
          "counters_targets": [
            "Abomasnow (x2)",
            "Meowscarada (x2)",
            "Rillaboom (x2)"
          ],
          "se_target_indices": [
            0,
            2,
            4
          ],
          "defense_note": "Nhận sát thương thường từ Rillaboom (x1)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #5 Rillaboom)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [
        {
          "code": "1-1-040",
          "name": "Inteleon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Water"
          ],
          "move_name": "Dive",
          "move_type": "Water",
          "special_mechanic": "None",
          "poke_energy": 90,
          "hp": 96,
          "speed": 91,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/818.png",
          "assigned_target": "#2 Skeledirge (x2)",
          "assigned_target_spd": 68,
          "spd_diff": 23,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+23 SPD so với Skeledirge SPD 68)",
          "counters_targets": [
            "Skeledirge (x2)"
          ],
          "se_target_indices": [
            1
          ],
          "defense_note": "Kháng đòn Skeledirge (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #2 Skeledirge)"
        },
        {
          "code": "1-1-050",
          "name": "Weavile",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Dark",
            "Ice"
          ],
          "move_name": "Night Slash",
          "move_type": "Dark",
          "special_mechanic": "None",
          "poke_energy": 90,
          "hp": 98,
          "speed": 97,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/461.png",
          "assigned_target": "#4 Cresselia (x2)",
          "assigned_target_spd": 95,
          "spd_diff": 2,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+2 SPD so với Cresselia SPD 95)",
          "counters_targets": [
            "Skeledirge (x2)",
            "Cresselia (x2)"
          ],
          "se_target_indices": [
            1,
            3
          ],
          "defense_note": "Miễn nhiễm đòn Cresselia (x0)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #4 Cresselia)"
        },
        {
          "code": "1-1-020",
          "name": "Flygon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ground",
            "Dragon"
          ],
          "move_name": "Earthquake",
          "move_type": "Ground",
          "special_mechanic": "Dynamax",
          "poke_energy": 114,
          "hp": 132,
          "speed": 99,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
          "assigned_target": "#6 Pikachu (x2)",
          "assigned_target_spd": 145,
          "spd_diff": -46,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Miễn nhiễm x0 đòn của Pikachu (SPD 99 vs 145)",
          "counters_targets": [
            "Skeledirge (x2)",
            "Pikachu (x2)"
          ],
          "se_target_indices": [
            1,
            5
          ],
          "defense_note": "Miễn nhiễm đòn Pikachu (x0)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #6 Pikachu)"
        }
      ],
      "power_compliance": {
        "covered_count": 6,
        "opponent_total": 6,
        "outspeed_count": 5,
        "safe_defense_count": 6,
        "team_total": 6,
        "avg_speed": 140,
        "avg_opp_speed": 102,
        "gimmick_users": [
          "Entei (Double Move (Iron Head [Steel]))",
          "Cinderace (Gigantamax)",
          "Rayquaza (Mega Evolution (Mega Rayquaza))",
          "Calyrex (Dynamax)",
          "Yveltal (Dynamax)",
          "Flygon (Tag Move (w/ Coalossal - Rock Blast))"
        ],
        "total_pe": 1014,
        "machine1_pe": 510,
        "machine2_pe": 504
      },
      "low_pe_compliance": {
        "covered_count": 6,
        "opponent_total": 6,
        "outspeed_count": 4,
        "safe_defense_count": 6,
        "team_total": 6,
        "avg_speed": 101,
        "avg_opp_speed": 102,
        "gimmick_users": [
          "Infernape (Z-Move (All-Out Pummeling))",
          "Aerodactyl (Z-Move (Supersonic Skystrike))",
          "Flygon (Dynamax)"
        ],
        "total_pe": 604,
        "machine1_pe": 310,
        "machine2_pe": 294
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (6 thẻ 2 máy, SPD TB 140 vs địch 102): Vượt tốc đánh trước 5/6 mục tiêu (6/6 an toàn tuyệt đối), khắc hệ 6/6!\n• Chiến lược 2 — Đua Top Low-PE Handicap (Máy 1: 310 PE • Máy 2: 294 PE, SPD TB 101): Tận dụng thẻ 3★–4★ tốc độ cao + Gimmick Hiệp 3 (Infernape (Z-Move (All-Out Pummeling)), Aerodactyl (Z-Move (Supersonic Skystrike)), Flygon (Dynamax)) để vừa cướp lượt vừa nhân hệ số điểm cao!"
    },
    {
      "battle_id": "B-17",
      "season": "Galaxy Version 3",
      "mode": "Trainer Battle",
      "is_2v2": false,
      "opponent_name": "3★ Star Trainer Hiroki",
      "event_or_rank": "Special Mode 3★ Trainer Battle (Galaxy Version 3)",
      "reward_info": "Bonus Catch Time & điểm xếp hạng Trainer ID",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Great Tusk",
          "form": null,
          "types": [
            "Ground",
            "Fighting"
          ],
          "move_type": "Fighting",
          "spd": 102,
          "role": "Hiệp 1 • Paradox Cổ Đại (2-1-023)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/984.png",
          "weak_4x": [],
          "weak_2x": [
            "Water",
            "Grass",
            "Ice",
            "Flying",
            "Psychic",
            "Fairy"
          ],
          "resists": [
            "Poison",
            "Bug",
            "Rock",
            "Dark"
          ],
          "immunities": [
            "Electric"
          ]
        },
        {
          "slot": 2,
          "name": "Iron Jugulis",
          "form": null,
          "types": [
            "Dark",
            "Flying"
          ],
          "move_type": "Dark",
          "spd": 118,
          "role": "Hiệp 2 • Paradox Tương Lai",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/993.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Ice",
            "Rock",
            "Fairy"
          ],
          "resists": [
            "Grass",
            "Ghost",
            "Dark"
          ],
          "immunities": [
            "Ground",
            "Psychic"
          ]
        },
        {
          "slot": 3,
          "name": "Inteleon",
          "form": null,
          "types": [
            "Water"
          ],
          "move_type": "Water",
          "spd": 117,
          "role": "Hiệp 3 • Snipe Shot (2-1-040)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/818.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Grass"
          ],
          "resists": [
            "Fire",
            "Water",
            "Ice",
            "Steel"
          ],
          "immunities": []
        },
        {
          "slot": 4,
          "name": "Dodrio",
          "form": null,
          "types": [
            "Normal",
            "Flying"
          ],
          "move_type": "Flying",
          "spd": 84,
          "role": "Át chủ bài • Pluck (1-1-064)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/85.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Ice",
            "Rock"
          ],
          "resists": [
            "Grass",
            "Bug"
          ],
          "immunities": [
            "Ground",
            "Ghost"
          ]
        }
      ],
      "opponent_analysis": "Đội hình 4 Pokémon (chỉ dùng thẻ từ Galaxy Version 3 trở về trước): #1 Great Tusk [SPD 102 • Ground/Fighting — sợ x2 Water, Grass, Ice]; #2 Iron Jugulis [SPD 118 • Dark/Flying — sợ x2 Electric, Ice, Rock]; #3 Inteleon [SPD 117 • Water — sợ x2 Electric, Grass]; #4 Dodrio [SPD 84 • Normal/Flying — sợ x2 Electric, Ice, Rock].",
      "recommended_attack_types": [
        {
          "type": "Ice",
          "type_vi": "Băng",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.62,
          "targets_hit": [
            "Great Tusk (x2)",
            "Iron Jugulis (x2)",
            "Dodrio (x2)"
          ]
        },
        {
          "type": "Electric",
          "type_vi": "Điện",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.5,
          "targets_hit": [
            "Iron Jugulis (x2)",
            "Inteleon (x2)",
            "Dodrio (x2)"
          ]
        },
        {
          "type": "Fairy",
          "type_vi": "Tiên",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.5,
          "targets_hit": [
            "Great Tusk (x2)",
            "Iron Jugulis (x2)"
          ]
        },
        {
          "type": "Rock",
          "type_vi": "Đá",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.31,
          "targets_hit": [
            "Iron Jugulis (x2)",
            "Dodrio (x2)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Galaxy Version 3. Hệ ưu tiên: Ice (Băng — khắc 3/4), Electric (Điện — khắc 3/4), Fairy (Tiên — khắc 2/4). Ghép trực tiếp 4 Slot theo từng hiệp để SPD phe ta cao hơn SPD từng Pokémon của Trainer (giành Thanh Xanh đánh trước) và luân phiên tránh Tired.",
      "optimal_power_team": [
        {
          "code": "2-3-003",
          "name": "Xerneas",
          "form": null,
          "season": "Galaxy Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fairy"
          ],
          "move_name": "Moonblast",
          "move_type": "Fairy",
          "special_mechanic": "Double Move (Close Combat [Fighting])",
          "poke_energy": 206,
          "hp": 249,
          "speed": 139,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/716.png",
          "assigned_target": "#1 Great Tusk (x2)",
          "assigned_target_spd": 102,
          "spd_diff": 37,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+37 SPD so với Great Tusk SPD 102)",
          "counters_targets": [
            "Great Tusk (x2)",
            "Iron Jugulis (x2)"
          ],
          "se_target_indices": [
            0,
            1
          ],
          "defense_note": "Kháng đòn Great Tusk (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Great Tusk)"
        },
        {
          "code": "2-3-002",
          "name": "Miraidon",
          "form": null,
          "season": "Galaxy Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Electric",
            "Dragon"
          ],
          "move_name": "Electro Drift",
          "move_type": "Electric",
          "special_mechanic": "None",
          "poke_energy": 208,
          "hp": 220,
          "speed": 194,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1008.png",
          "assigned_target": "#2 Iron Jugulis (x2)",
          "assigned_target_spd": 118,
          "spd_diff": 76,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+76 SPD so với Iron Jugulis SPD 118)",
          "counters_targets": [
            "Iron Jugulis (x2)",
            "Inteleon (x2)",
            "Dodrio (x2)"
          ],
          "se_target_indices": [
            1,
            2,
            3
          ],
          "defense_note": "Nhận sát thương thường từ Iron Jugulis (x1)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Iron Jugulis)"
        },
        {
          "code": "2-1-005",
          "name": "Raikou",
          "form": null,
          "season": "Galaxy Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Electric"
          ],
          "move_name": "Thunder",
          "move_type": "Electric",
          "special_mechanic": "Double Move (Crunch [Dark])",
          "poke_energy": 170,
          "hp": 192,
          "speed": 154,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/243.png",
          "assigned_target": "#4 Dodrio (x2)",
          "assigned_target_spd": 84,
          "spd_diff": 70,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+70 SPD so với Dodrio SPD 84)",
          "counters_targets": [
            "Iron Jugulis (x2)",
            "Inteleon (x2)",
            "Dodrio (x2)"
          ],
          "se_target_indices": [
            1,
            2,
            3
          ],
          "defense_note": "Kháng đòn Dodrio (x0.5)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Dodrio)"
        },
        {
          "code": "1-3-006",
          "name": "Zeraora",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Electric"
          ],
          "move_name": "Plasma Fists",
          "move_type": "Electric",
          "special_mechanic": "Z-Move (Gigavolt Havoc)",
          "poke_energy": 158,
          "hp": 170,
          "speed": 170,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/807.png",
          "assigned_target": "#3 Inteleon (x2)",
          "assigned_target_spd": 117,
          "spd_diff": 53,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+53 SPD so với Inteleon SPD 117)",
          "counters_targets": [
            "Iron Jugulis (x2)",
            "Inteleon (x2)",
            "Dodrio (x2)"
          ],
          "se_target_indices": [
            1,
            2,
            3
          ],
          "defense_note": "Nhận sát thương thường từ Inteleon (x1)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Inteleon)"
        }
      ],
      "optimal_partner_2v2_team": [],
      "optimal_low_pe_score_team": [
        {
          "code": "1-4-068",
          "name": "Talonflame",
          "form": null,
          "season": "Stardust Version 4",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Fire",
            "Flying"
          ],
          "move_name": "Aerial Ace",
          "move_type": "Flying",
          "special_mechanic": "None",
          "poke_energy": 98,
          "hp": 117,
          "speed": 110,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/663.png",
          "assigned_target": "#1 Great Tusk (x2)",
          "assigned_target_spd": 102,
          "spd_diff": 8,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+8 SPD so với Great Tusk SPD 102)",
          "counters_targets": [
            "Great Tusk (x2)"
          ],
          "se_target_indices": [
            0
          ],
          "defense_note": "Kháng đòn Great Tusk (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Great Tusk)"
        },
        {
          "code": "1-4-047",
          "name": "Alolan Ninetales",
          "form": "Alolan Form",
          "season": "Stardust Version 4",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Ice",
            "Fairy"
          ],
          "move_name": "Aurora Beam",
          "move_type": "Ice",
          "special_mechanic": "None",
          "poke_energy": 100,
          "hp": 113,
          "speed": 96,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10104.png",
          "assigned_target": "#2 Iron Jugulis (x2)",
          "assigned_target_spd": 118,
          "spd_diff": -22,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Iron Jugulis + Bấm First Attack (96 vs 118)",
          "counters_targets": [
            "Great Tusk (x2)",
            "Iron Jugulis (x2)",
            "Dodrio (x2)"
          ],
          "se_target_indices": [
            0,
            1,
            3
          ],
          "defense_note": "Kháng đòn Iron Jugulis (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Iron Jugulis)"
        },
        {
          "code": "1-3-019",
          "name": "Pikachu",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Electric"
          ],
          "move_name": "Thunderbolt",
          "move_type": "Electric",
          "special_mechanic": "Tag Move (w/ Zekrom - Fusion Bolt)",
          "poke_energy": 108,
          "hp": 125,
          "speed": 127,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
          "assigned_target": "#4 Dodrio (x2)",
          "assigned_target_spd": 84,
          "spd_diff": 43,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+43 SPD so với Dodrio SPD 84)",
          "counters_targets": [
            "Iron Jugulis (x2)",
            "Inteleon (x2)",
            "Dodrio (x2)"
          ],
          "se_target_indices": [
            1,
            2,
            3
          ],
          "defense_note": "Kháng đòn Dodrio (x0.5)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Dodrio)"
        },
        {
          "code": "1-3-031",
          "name": "Sceptile",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Grass"
          ],
          "move_name": "Giga Drain",
          "move_type": "Grass",
          "special_mechanic": "None",
          "poke_energy": 104,
          "hp": 110,
          "speed": 105,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/254.png",
          "assigned_target": "#3 Inteleon (x2)",
          "assigned_target_spd": 117,
          "spd_diff": -12,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Inteleon + Bấm First Attack (105 vs 117)",
          "counters_targets": [
            "Great Tusk (x2)",
            "Inteleon (x2)"
          ],
          "se_target_indices": [
            0,
            2
          ],
          "defense_note": "Kháng đòn Inteleon (x0.5)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Inteleon)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [],
      "power_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 4,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 164,
        "avg_opp_speed": 105,
        "gimmick_users": [
          "Xerneas (Double Move (Close Combat [Fighting]))",
          "Raikou (Double Move (Crunch [Dark]))",
          "Zeraora (Z-Move (Gigavolt Havoc))"
        ],
        "total_pe": 742,
        "machine1_pe": 584,
        "machine2_pe": 0
      },
      "low_pe_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 2,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 110,
        "avg_opp_speed": 105,
        "gimmick_users": [
          "Pikachu (Tag Move (w/ Zekrom - Fusion Bolt))"
        ],
        "total_pe": 410,
        "machine1_pe": 306,
        "machine2_pe": 0
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (4 thẻ, SPD TB 164 vs địch 105): Vượt tốc đánh trước 4/4 mục tiêu, khắc hệ 4/4 và dùng Slot #3 bật Gimmick kết liễu Ace!\n• Chiến lược 2 — Đua Top Low-PE Handicap (3 thẻ chính 306 PE, SPD TB 110): Vượt tốc 2/4 mục tiêu, giữ 0 Faint và ăn trọn thưởng Handicap PE thấp!"
    },
    {
      "battle_id": "B-18",
      "season": "Galaxy Version 3",
      "mode": "Trainer Battle",
      "is_2v2": false,
      "opponent_name": "4★ Star Trainer Kinika",
      "event_or_rank": "Special Mode 4★ Trainer Battle (Galaxy Version 3)",
      "reward_info": "Bonus Catch Time & điểm xếp hạng Trainer ID",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Vaporeon",
          "form": null,
          "types": [
            "Water"
          ],
          "move_type": "Water",
          "spd": 62,
          "role": "Hiệp 1 • Mở màn (1-1-011)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/134.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Grass"
          ],
          "resists": [
            "Fire",
            "Water",
            "Ice",
            "Steel"
          ],
          "immunities": []
        },
        {
          "slot": 2,
          "name": "Lampent",
          "form": null,
          "types": [
            "Ghost",
            "Fire"
          ],
          "move_type": "Fire",
          "spd": 58,
          "role": "Hiệp 2 • Ghost/Fire",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/608.png",
          "weak_4x": [],
          "weak_2x": [
            "Water",
            "Ground",
            "Rock",
            "Ghost",
            "Dark"
          ],
          "resists": [
            "Fire",
            "Grass",
            "Ice",
            "Poison",
            "Bug",
            "Steel",
            "Fairy"
          ],
          "immunities": [
            "Normal",
            "Fighting"
          ]
        },
        {
          "slot": 3,
          "name": "Lucario",
          "form": null,
          "types": [
            "Fighting",
            "Steel"
          ],
          "move_type": "Fighting",
          "spd": 114,
          "role": "Hiệp 3 • Mega Lucario (2-2-006)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png",
          "weak_4x": [],
          "weak_2x": [
            "Fire",
            "Fighting",
            "Ground"
          ],
          "resists": [
            "Normal",
            "Grass",
            "Ice",
            "Bug",
            "Rock",
            "Dragon",
            "Dark",
            "Steel"
          ],
          "immunities": [
            "Poison"
          ]
        },
        {
          "slot": 4,
          "name": "Rillaboom",
          "form": null,
          "types": [
            "Grass"
          ],
          "move_type": "Grass",
          "spd": 113,
          "role": "Át chủ bài • Gigantamax (2-1-001)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/812.png",
          "weak_4x": [],
          "weak_2x": [
            "Fire",
            "Ice",
            "Poison",
            "Flying",
            "Bug"
          ],
          "resists": [
            "Water",
            "Electric",
            "Grass",
            "Ground"
          ],
          "immunities": []
        }
      ],
      "opponent_analysis": "Đội hình 4 Pokémon (chỉ dùng thẻ từ Galaxy Version 3 trở về trước): #1 Vaporeon [SPD 62 • Water — sợ x2 Electric, Grass]; #2 Lampent [SPD 58 • Ghost/Fire — sợ x2 Water, Ground, Rock]; #3 Lucario [SPD 114 • Fighting/Steel — sợ x2 Fire, Fighting, Ground]; #4 Rillaboom [SPD 113 • Grass — sợ x2 Fire, Ice, Poison].",
      "recommended_attack_types": [
        {
          "type": "Ground",
          "type_vi": "Đất",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.38,
          "targets_hit": [
            "Lampent (x2)",
            "Lucario (x2)"
          ]
        },
        {
          "type": "Fire",
          "type_vi": "Lửa",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 2,
          "avg_mult": 1.25,
          "targets_hit": [
            "Lucario (x2)",
            "Rillaboom (x2)"
          ]
        },
        {
          "type": "Flying",
          "type_vi": "Bay",
          "hit_count": 1,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.25,
          "targets_hit": [
            "Rillaboom (x2)"
          ]
        },
        {
          "type": "Ghost",
          "type_vi": "Ma",
          "hit_count": 1,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.25,
          "targets_hit": [
            "Lampent (x2)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Galaxy Version 3. Hệ ưu tiên: Ground (Đất — khắc 2/4), Fire (Lửa — khắc 2/4), Flying (Bay — khắc 1/4). Ghép trực tiếp 4 Slot theo từng hiệp để SPD phe ta cao hơn SPD từng Pokémon của Trainer (giành Thanh Xanh đánh trước) và luân phiên tránh Tired.",
      "optimal_power_team": [
        {
          "code": "2-3-002",
          "name": "Miraidon",
          "form": null,
          "season": "Galaxy Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Electric",
            "Dragon"
          ],
          "move_name": "Electro Drift",
          "move_type": "Electric",
          "special_mechanic": "None",
          "poke_energy": 208,
          "hp": 220,
          "speed": 194,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1008.png",
          "assigned_target": "#1 Vaporeon (x2)",
          "assigned_target_spd": 62,
          "spd_diff": 132,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+132 SPD so với Vaporeon SPD 62)",
          "counters_targets": [
            "Vaporeon (x2)"
          ],
          "se_target_indices": [
            0
          ],
          "defense_note": "Kháng đòn Vaporeon (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Vaporeon)"
        },
        {
          "code": "2-3-004",
          "name": "Yveltal",
          "form": null,
          "season": "Galaxy Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Dark",
            "Flying"
          ],
          "move_name": "Dark Pulse",
          "move_type": "Dark",
          "special_mechanic": "Double Move (Oblivion Wing [Flying])",
          "poke_energy": 206,
          "hp": 249,
          "speed": 139,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/717.png",
          "assigned_target": "#2 Lampent (x2)",
          "assigned_target_spd": 58,
          "spd_diff": 81,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+81 SPD so với Lampent SPD 58)",
          "counters_targets": [
            "Lampent (x2)"
          ],
          "se_target_indices": [
            1
          ],
          "defense_note": "Nhận sát thương thường từ Lampent (x1)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Lampent)"
        },
        {
          "code": "2-3-007",
          "name": "Lugia",
          "form": null,
          "season": "Galaxy Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Psychic",
            "Flying"
          ],
          "move_name": "Aeroblast",
          "move_type": "Flying",
          "special_mechanic": "Dynamax",
          "poke_energy": 202,
          "hp": 219,
          "speed": 152,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/249.png",
          "assigned_target": "#4 Rillaboom (x2)",
          "assigned_target_spd": 113,
          "spd_diff": 39,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+39 SPD so với Rillaboom SPD 113)",
          "counters_targets": [
            "Rillaboom (x2)"
          ],
          "se_target_indices": [
            3
          ],
          "defense_note": "Kháng đòn Rillaboom (x0.5)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Rillaboom)"
        },
        {
          "code": "2-3-008",
          "name": "Ho-Oh",
          "form": null,
          "season": "Galaxy Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fire",
            "Flying"
          ],
          "move_name": "Sacred Fire",
          "move_type": "Fire",
          "special_mechanic": "Dynamax",
          "poke_energy": 202,
          "hp": 219,
          "speed": 125,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/250.png",
          "assigned_target": "#3 Lucario (x2)",
          "assigned_target_spd": 114,
          "spd_diff": 11,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+11 SPD so với Lucario SPD 114)",
          "counters_targets": [
            "Lucario (x2)",
            "Rillaboom (x2)"
          ],
          "se_target_indices": [
            2,
            3
          ],
          "defense_note": "Kháng đòn Lucario (x0.5)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Lucario)"
        }
      ],
      "optimal_partner_2v2_team": [],
      "optimal_low_pe_score_team": [
        {
          "code": "1-1-019",
          "name": "Pikachu",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Electric"
          ],
          "move_name": "Thunderbolt",
          "move_type": "Electric",
          "special_mechanic": "Dynamax",
          "poke_energy": 96,
          "hp": 113,
          "speed": 114,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
          "assigned_target": "#1 Vaporeon (x2)",
          "assigned_target_spd": 62,
          "spd_diff": 52,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+52 SPD so với Vaporeon SPD 62)",
          "counters_targets": [
            "Vaporeon (x2)"
          ],
          "se_target_indices": [
            0
          ],
          "defense_note": "Nhận sát thương thường từ Vaporeon (x1)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Vaporeon)"
        },
        {
          "code": "1-1-040",
          "name": "Inteleon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Water"
          ],
          "move_name": "Dive",
          "move_type": "Water",
          "special_mechanic": "None",
          "poke_energy": 90,
          "hp": 96,
          "speed": 91,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/818.png",
          "assigned_target": "#2 Lampent (x2)",
          "assigned_target_spd": 58,
          "spd_diff": 33,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+33 SPD so với Lampent SPD 58)",
          "counters_targets": [
            "Lampent (x2)"
          ],
          "se_target_indices": [
            1
          ],
          "defense_note": "Kháng đòn Lampent (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Lampent)"
        },
        {
          "code": "2-2-013",
          "name": "Aerodactyl",
          "form": null,
          "season": "Galaxy Version 2",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Rock",
            "Flying"
          ],
          "move_name": "Fly",
          "move_type": "Flying",
          "special_mechanic": "Z-Move (Supersonic Skystrike)",
          "poke_energy": 128,
          "hp": 150,
          "speed": 145,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/142.png",
          "assigned_target": "#4 Rillaboom (x2)",
          "assigned_target_spd": 113,
          "spd_diff": 32,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+32 SPD so với Rillaboom SPD 113)",
          "counters_targets": [
            "Rillaboom (x2)"
          ],
          "se_target_indices": [
            3
          ],
          "defense_note": "Nhận sát thương thường từ Rillaboom (x1)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Rillaboom)"
        },
        {
          "code": "2-1-069",
          "name": "Nidorino",
          "form": null,
          "season": "Galaxy Version 1",
          "stars": 3,
          "grade_category": "Regular (3★)",
          "types": [
            "Poison"
          ],
          "move_name": "Double Kick",
          "move_type": "Fighting",
          "special_mechanic": "None",
          "poke_energy": 76,
          "hp": 103,
          "speed": 59,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/33.png",
          "assigned_target": "#3 Lucario (x2)",
          "assigned_target_spd": 114,
          "spd_diff": -55,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Lucario + Bấm First Attack (59 vs 114)",
          "counters_targets": [
            "Lucario (x2)"
          ],
          "se_target_indices": [
            2
          ],
          "defense_note": "Kháng đòn Lucario (x0.5)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Lucario)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [],
      "power_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 4,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 152,
        "avg_opp_speed": 87,
        "gimmick_users": [
          "Yveltal (Double Move (Oblivion Wing [Flying]))",
          "Lugia (Dynamax)",
          "Ho-Oh (Dynamax)"
        ],
        "total_pe": 818,
        "machine1_pe": 616,
        "machine2_pe": 0
      },
      "low_pe_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 3,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 102,
        "avg_opp_speed": 87,
        "gimmick_users": [
          "Pikachu (Dynamax)",
          "Aerodactyl (Z-Move (Supersonic Skystrike))"
        ],
        "total_pe": 390,
        "machine1_pe": 314,
        "machine2_pe": 0
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (4 thẻ, SPD TB 152 vs địch 87): Vượt tốc đánh trước 4/4 mục tiêu, khắc hệ 4/4 và dùng Slot #3 bật Gimmick kết liễu Ace!\n• Chiến lược 2 — Đua Top Low-PE Handicap (3 thẻ chính 314 PE, SPD TB 102): Vượt tốc 3/4 mục tiêu, giữ 0 Faint và ăn trọn thưởng Handicap PE thấp!"
    },
    {
      "battle_id": "B-19",
      "season": "Galaxy Version 3",
      "mode": "Trainer Battle",
      "is_2v2": false,
      "opponent_name": "5★ Star Trainer Tarmo",
      "event_or_rank": "Special Mode 5★ Trainer Battle (Galaxy Version 3)",
      "reward_info": "Bonus Catch Time & điểm xếp hạng Trainer ID",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Pidgeot",
          "form": null,
          "types": [
            "Normal",
            "Flying"
          ],
          "move_type": "Flying",
          "spd": 112,
          "role": "Hiệp 1 • Air Slash (1-3-017)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/18.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Ice",
            "Rock"
          ],
          "resists": [
            "Grass",
            "Bug"
          ],
          "immunities": [
            "Ground",
            "Ghost"
          ]
        },
        {
          "slot": 2,
          "name": "Inteleon",
          "form": null,
          "types": [
            "Water"
          ],
          "move_type": "Water",
          "spd": 117,
          "role": "Hiệp 2 • Snipe Shot (2-1-040)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/818.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Grass"
          ],
          "resists": [
            "Fire",
            "Water",
            "Ice",
            "Steel"
          ],
          "immunities": []
        },
        {
          "slot": 3,
          "name": "Tyranitar",
          "form": "Dynamax",
          "types": [
            "Rock",
            "Dark"
          ],
          "move_type": "Rock",
          "spd": 69,
          "role": "Hiệp 3 • Dynamax (1-1-005)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/248.png",
          "weak_4x": [
            "Fighting"
          ],
          "weak_2x": [
            "Water",
            "Grass",
            "Ground",
            "Bug",
            "Steel",
            "Fairy"
          ],
          "resists": [
            "Normal",
            "Fire",
            "Poison",
            "Flying",
            "Ghost",
            "Dark"
          ],
          "immunities": [
            "Psychic"
          ]
        },
        {
          "slot": 4,
          "name": "Keldeo",
          "form": "Dynamax",
          "types": [
            "Water",
            "Fighting"
          ],
          "move_type": "Fighting",
          "spd": 134,
          "role": "Át chủ bài • 6★ Dynamax (1-3-008)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/647.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Grass",
            "Flying",
            "Psychic",
            "Fairy"
          ],
          "resists": [
            "Fire",
            "Water",
            "Ice",
            "Bug",
            "Rock",
            "Dark",
            "Steel"
          ],
          "immunities": []
        }
      ],
      "opponent_analysis": "Đội hình 4 Pokémon (chỉ dùng thẻ từ Galaxy Version 3 trở về trước): #1 Pidgeot [SPD 112 • Normal/Flying — sợ x2 Electric, Ice, Rock]; #2 Inteleon [SPD 117 • Water — sợ x2 Electric, Grass]; #3 Tyranitar (Dynamax) [SPD 69 • Rock/Dark — sợ x4 Fighting]; #4 Keldeo (Dynamax) [SPD 134 • Water/Fighting — sợ x2 Electric, Grass, Flying].",
      "recommended_attack_types": [
        {
          "type": "Electric",
          "type_vi": "Điện",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.75,
          "targets_hit": [
            "Pidgeot (x2)",
            "Inteleon (x2)",
            "Keldeo (x2)"
          ]
        },
        {
          "type": "Grass",
          "type_vi": "Cỏ",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.62,
          "targets_hit": [
            "Inteleon (x2)",
            "Tyranitar (x2)",
            "Keldeo (x2)"
          ]
        },
        {
          "type": "Fairy",
          "type_vi": "Tiên",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.5,
          "targets_hit": [
            "Tyranitar (x2)",
            "Keldeo (x2)"
          ]
        },
        {
          "type": "Fighting",
          "type_vi": "Giác Đấu",
          "hit_count": 1,
          "x4_count": 1,
          "blocked_count": 0,
          "avg_mult": 1.75,
          "targets_hit": [
            "Tyranitar (x4)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Galaxy Version 3. Hệ ưu tiên: Electric (Điện — khắc 3/4), Grass (Cỏ — khắc 3/4), Fairy (Tiên — khắc 2/4). Ghép trực tiếp 4 Slot theo từng hiệp để SPD phe ta cao hơn SPD từng Pokémon của Trainer (giành Thanh Xanh đánh trước) và luân phiên tránh Tired.",
      "optimal_power_team": [
        {
          "code": "2-3-002",
          "name": "Miraidon",
          "form": null,
          "season": "Galaxy Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Electric",
            "Dragon"
          ],
          "move_name": "Electro Drift",
          "move_type": "Electric",
          "special_mechanic": "None",
          "poke_energy": 208,
          "hp": 220,
          "speed": 194,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1008.png",
          "assigned_target": "#1 Pidgeot (x2)",
          "assigned_target_spd": 112,
          "spd_diff": 82,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+82 SPD so với Pidgeot SPD 112)",
          "counters_targets": [
            "Pidgeot (x2)",
            "Inteleon (x2)",
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            0,
            1,
            3
          ],
          "defense_note": "Kháng đòn Pidgeot (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Pidgeot)"
        },
        {
          "code": "2-1-005",
          "name": "Raikou",
          "form": null,
          "season": "Galaxy Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Electric"
          ],
          "move_name": "Thunder",
          "move_type": "Electric",
          "special_mechanic": "Double Move (Crunch [Dark])",
          "poke_energy": 170,
          "hp": 192,
          "speed": 154,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/243.png",
          "assigned_target": "#2 Inteleon (x2)",
          "assigned_target_spd": 117,
          "spd_diff": 37,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+37 SPD so với Inteleon SPD 117)",
          "counters_targets": [
            "Pidgeot (x2)",
            "Inteleon (x2)",
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            0,
            1,
            3
          ],
          "defense_note": "Nhận sát thương thường từ Inteleon (x1)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Inteleon)"
        },
        {
          "code": "2-3-003",
          "name": "Xerneas",
          "form": null,
          "season": "Galaxy Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fairy"
          ],
          "move_name": "Moonblast",
          "move_type": "Fairy",
          "special_mechanic": "Double Move (Close Combat [Fighting])",
          "poke_energy": 206,
          "hp": 249,
          "speed": 139,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/716.png",
          "assigned_target": "#4 Keldeo (x2)",
          "assigned_target_spd": 134,
          "spd_diff": 5,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+5 SPD so với Keldeo SPD 134)",
          "counters_targets": [
            "Tyranitar (x2)",
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            2,
            3
          ],
          "defense_note": "Kháng đòn Keldeo (x0.5)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Keldeo)"
        },
        {
          "code": "2-3-001",
          "name": "Koraidon",
          "form": null,
          "season": "Galaxy Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fighting",
            "Dragon"
          ],
          "move_name": "Collision Course",
          "move_type": "Fighting",
          "special_mechanic": "None",
          "poke_energy": 208,
          "hp": 220,
          "speed": 194,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1007.png",
          "assigned_target": "#3 Tyranitar (x4)",
          "assigned_target_spd": 69,
          "spd_diff": 125,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+125 SPD so với Tyranitar SPD 69)",
          "counters_targets": [
            "Tyranitar (x4)"
          ],
          "se_target_indices": [
            2
          ],
          "defense_note": "Kháng đòn Tyranitar (x0.5)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Tyranitar)"
        }
      ],
      "optimal_partner_2v2_team": [],
      "optimal_low_pe_score_team": [
        {
          "code": "1-2-004",
          "name": "Pikachu",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Electric"
          ],
          "move_name": "Thunderbolt",
          "move_type": "Electric",
          "special_mechanic": "Z-Move (Gigavolt Havoc)",
          "poke_energy": 102,
          "hp": 118,
          "speed": 120,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
          "assigned_target": "#1 Pidgeot (x2)",
          "assigned_target_spd": 112,
          "spd_diff": 8,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+8 SPD so với Pidgeot SPD 112)",
          "counters_targets": [
            "Pidgeot (x2)",
            "Inteleon (x2)",
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            0,
            1,
            3
          ],
          "defense_note": "Kháng đòn Pidgeot (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Pidgeot)"
        },
        {
          "code": "1-3-031",
          "name": "Sceptile",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Grass"
          ],
          "move_name": "Giga Drain",
          "move_type": "Grass",
          "special_mechanic": "None",
          "poke_energy": 104,
          "hp": 110,
          "speed": 105,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/254.png",
          "assigned_target": "#2 Inteleon (x2)",
          "assigned_target_spd": 117,
          "spd_diff": -12,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Inteleon + Bấm First Attack (105 vs 117)",
          "counters_targets": [
            "Inteleon (x2)",
            "Tyranitar (x2)",
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            1,
            2,
            3
          ],
          "defense_note": "Kháng đòn Inteleon (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Inteleon)"
        },
        {
          "code": "2-2-016",
          "name": "Alakazam",
          "form": null,
          "season": "Galaxy Version 2",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Psychic"
          ],
          "move_name": "Psychic",
          "move_type": "Psychic",
          "special_mechanic": "Dynamax",
          "poke_energy": 128,
          "hp": 125,
          "speed": 137,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/65.png",
          "assigned_target": "#4 Keldeo (x2)",
          "assigned_target_spd": 134,
          "spd_diff": 3,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+3 SPD so với Keldeo SPD 134)",
          "counters_targets": [
            "Keldeo (x2)"
          ],
          "se_target_indices": [
            3
          ],
          "defense_note": "Kháng đòn Keldeo (x0.5)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Keldeo)"
        },
        {
          "code": "R-1-2",
          "name": "Lucario",
          "form": null,
          "season": "Stardust Series (Regular Special)",
          "stars": null,
          "grade_category": "Regular Special",
          "types": [
            "Fighting",
            "Steel"
          ],
          "move_name": "Focus Blast",
          "move_type": "Fighting",
          "special_mechanic": "Dynamax",
          "poke_energy": 102,
          "hp": 110,
          "speed": 80,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png",
          "assigned_target": "#3 Tyranitar (x4)",
          "assigned_target_spd": 69,
          "spd_diff": 11,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+11 SPD so với Tyranitar SPD 69)",
          "counters_targets": [
            "Tyranitar (x4)"
          ],
          "se_target_indices": [
            2
          ],
          "defense_note": "Kháng đòn Tyranitar (x0.25)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Tyranitar)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [],
      "power_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 4,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 170,
        "avg_opp_speed": 108,
        "gimmick_users": [
          "Raikou (Double Move (Crunch [Dark]))",
          "Xerneas (Double Move (Close Combat [Fighting]))"
        ],
        "total_pe": 792,
        "machine1_pe": 584,
        "machine2_pe": 0
      },
      "low_pe_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 3,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 110,
        "avg_opp_speed": 108,
        "gimmick_users": [
          "Pikachu (Z-Move (Gigavolt Havoc))",
          "Alakazam (Dynamax)",
          "Lucario (Dynamax)"
        ],
        "total_pe": 436,
        "machine1_pe": 334,
        "machine2_pe": 0
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (4 thẻ, SPD TB 170 vs địch 108): Vượt tốc đánh trước 4/4 mục tiêu, khắc hệ 4/4 và dùng Slot #3 bật Gimmick kết liễu Ace!\n• Chiến lược 2 — Đua Top Low-PE Handicap (3 thẻ chính 334 PE, SPD TB 110): Vượt tốc 3/4 mục tiêu, giữ 0 Faint và ăn trọn thưởng Handicap PE thấp!"
    },
    {
      "battle_id": "B-20",
      "season": "Galaxy Version 3",
      "mode": "Trainer Battle",
      "is_2v2": false,
      "opponent_name": "Star Trainer Ishta (Battle Score Cup SG/HK/ID)",
      "event_or_rank": "Battle Score Cup (Tháng 11–12/2026 — SG, HK, ID)",
      "reward_info": "Thẻ Special 'Latias' Gold (Top 25/30) & Silver (tham gia)",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Orbeetle",
          "form": null,
          "types": [
            "Bug",
            "Psychic"
          ],
          "move_type": "Psychic",
          "spd": 80,
          "role": "Hiệp 1 • Psychic (1-3-051)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/826.png",
          "weak_4x": [],
          "weak_2x": [
            "Fire",
            "Flying",
            "Bug",
            "Rock",
            "Ghost",
            "Dark"
          ],
          "resists": [
            "Grass",
            "Fighting",
            "Ground",
            "Psychic"
          ],
          "immunities": []
        },
        {
          "slot": 2,
          "name": "Articuno",
          "form": "Dynamax",
          "types": [
            "Ice",
            "Flying"
          ],
          "move_type": "Ice",
          "spd": 95,
          "role": "Hiệp 2 • Dynamax Ice",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/144.png",
          "weak_4x": [
            "Rock"
          ],
          "weak_2x": [
            "Fire",
            "Electric",
            "Steel"
          ],
          "resists": [
            "Grass",
            "Bug"
          ],
          "immunities": [
            "Ground"
          ]
        },
        {
          "slot": 3,
          "name": "Tyranitar",
          "form": null,
          "types": [
            "Rock",
            "Dark"
          ],
          "move_type": "Rock",
          "spd": 69,
          "role": "Hiệp 3 • Stone Edge (1-1-005)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/248.png",
          "weak_4x": [
            "Fighting"
          ],
          "weak_2x": [
            "Water",
            "Grass",
            "Ground",
            "Bug",
            "Steel",
            "Fairy"
          ],
          "resists": [
            "Normal",
            "Fire",
            "Poison",
            "Flying",
            "Ghost",
            "Dark"
          ],
          "immunities": [
            "Psychic"
          ]
        },
        {
          "slot": 4,
          "name": "Kommo-o",
          "form": null,
          "types": [
            "Dragon",
            "Fighting"
          ],
          "move_type": "Fighting",
          "spd": 103,
          "role": "Át chủ bài • Focus Blast (1-2-006)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/784.png",
          "weak_4x": [
            "Fairy"
          ],
          "weak_2x": [
            "Ice",
            "Flying",
            "Psychic",
            "Dragon"
          ],
          "resists": [
            "Fire",
            "Water",
            "Electric",
            "Grass",
            "Bug",
            "Rock",
            "Dark"
          ],
          "immunities": []
        }
      ],
      "opponent_analysis": "Đội hình 4 Pokémon (chỉ dùng thẻ từ Galaxy Version 3 trở về trước): #1 Orbeetle [SPD 80 • Bug/Psychic — sợ x2 Fire, Flying, Bug]; #2 Articuno (Dynamax) [SPD 95 • Ice/Flying — sợ x4 Rock]; #3 Tyranitar [SPD 69 • Rock/Dark — sợ x4 Fighting]; #4 Kommo-o [SPD 103 • Dragon/Fighting — sợ x4 Fairy].",
      "recommended_attack_types": [
        {
          "type": "Fairy",
          "type_vi": "Tiên",
          "hit_count": 2,
          "x4_count": 1,
          "blocked_count": 0,
          "avg_mult": 2.0,
          "targets_hit": [
            "Tyranitar (x2)",
            "Kommo-o (x4)"
          ]
        },
        {
          "type": "Rock",
          "type_vi": "Đá",
          "hit_count": 2,
          "x4_count": 1,
          "blocked_count": 1,
          "avg_mult": 1.88,
          "targets_hit": [
            "Orbeetle (x2)",
            "Articuno (x4)"
          ]
        },
        {
          "type": "Steel",
          "type_vi": "Thép",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.5,
          "targets_hit": [
            "Articuno (x2)",
            "Tyranitar (x2)"
          ]
        },
        {
          "type": "Flying",
          "type_vi": "Bay",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.38,
          "targets_hit": [
            "Orbeetle (x2)",
            "Kommo-o (x2)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Galaxy Version 3. Hệ ưu tiên: Fairy (Tiên — khắc 2/4), Rock (Đá — khắc 2/4), Steel (Thép — khắc 2/4). Ghép trực tiếp 4 Slot theo từng hiệp để SPD phe ta cao hơn SPD từng Pokémon của Trainer (giành Thanh Xanh đánh trước) và luân phiên tránh Tired.",
      "optimal_power_team": [
        {
          "code": "2-3-004",
          "name": "Yveltal",
          "form": null,
          "season": "Galaxy Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Dark",
            "Flying"
          ],
          "move_name": "Dark Pulse",
          "move_type": "Dark",
          "special_mechanic": "Double Move (Oblivion Wing [Flying])",
          "poke_energy": 206,
          "hp": 249,
          "speed": 139,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/717.png",
          "assigned_target": "#1 Orbeetle (x2)",
          "assigned_target_spd": 80,
          "spd_diff": 59,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+59 SPD so với Orbeetle SPD 80)",
          "counters_targets": [
            "Orbeetle (x2)"
          ],
          "se_target_indices": [
            0
          ],
          "defense_note": "Miễn nhiễm đòn Orbeetle (x0)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Orbeetle)"
        },
        {
          "code": "2-2-001",
          "name": "Zacian",
          "form": "Crowned Sword",
          "season": "Galaxy Version 2",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fairy",
            "Steel"
          ],
          "move_name": "Behemoth Blade",
          "move_type": "Steel",
          "special_mechanic": "Double Move (Moonblast [Fairy])",
          "poke_energy": 206,
          "hp": 194,
          "speed": 197,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10188.png",
          "assigned_target": "#2 Articuno (x2)",
          "assigned_target_spd": 95,
          "spd_diff": 102,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+102 SPD so với Articuno SPD 95)",
          "counters_targets": [
            "Articuno (x2)",
            "Tyranitar (x2)"
          ],
          "se_target_indices": [
            1,
            2
          ],
          "defense_note": "Kháng đòn Articuno (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Articuno)"
        },
        {
          "code": "2-3-003",
          "name": "Xerneas",
          "form": null,
          "season": "Galaxy Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fairy"
          ],
          "move_name": "Moonblast",
          "move_type": "Fairy",
          "special_mechanic": "Double Move (Close Combat [Fighting])",
          "poke_energy": 206,
          "hp": 249,
          "speed": 139,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/716.png",
          "assigned_target": "#4 Kommo-o (x4)",
          "assigned_target_spd": 103,
          "spd_diff": 36,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+36 SPD so với Kommo-o SPD 103)",
          "counters_targets": [
            "Tyranitar (x2)",
            "Kommo-o (x4)"
          ],
          "se_target_indices": [
            2,
            3
          ],
          "defense_note": "Kháng đòn Kommo-o (x0.5)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Kommo-o)"
        },
        {
          "code": "2-3-001",
          "name": "Koraidon",
          "form": null,
          "season": "Galaxy Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fighting",
            "Dragon"
          ],
          "move_name": "Collision Course",
          "move_type": "Fighting",
          "special_mechanic": "None",
          "poke_energy": 208,
          "hp": 220,
          "speed": 194,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1007.png",
          "assigned_target": "#3 Tyranitar (x4)",
          "assigned_target_spd": 69,
          "spd_diff": 125,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+125 SPD so với Tyranitar SPD 69)",
          "counters_targets": [
            "Tyranitar (x4)"
          ],
          "se_target_indices": [
            2
          ],
          "defense_note": "Kháng đòn Tyranitar (x0.5)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Tyranitar)"
        }
      ],
      "optimal_partner_2v2_team": [],
      "optimal_low_pe_score_team": [
        {
          "code": "1-2-026",
          "name": "Meowscarada",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Grass",
            "Dark"
          ],
          "move_name": "Night Slash",
          "move_type": "Dark",
          "special_mechanic": "None",
          "poke_energy": 92,
          "hp": 103,
          "speed": 96,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/908.png",
          "assigned_target": "#1 Orbeetle (x2)",
          "assigned_target_spd": 80,
          "spd_diff": 16,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+16 SPD so với Orbeetle SPD 80)",
          "counters_targets": [
            "Orbeetle (x2)"
          ],
          "se_target_indices": [
            0
          ],
          "defense_note": "Miễn nhiễm đòn Orbeetle (x0)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Orbeetle)"
        },
        {
          "code": "1-2-004",
          "name": "Pikachu",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Electric"
          ],
          "move_name": "Thunderbolt",
          "move_type": "Electric",
          "special_mechanic": "Z-Move (Gigavolt Havoc)",
          "poke_energy": 102,
          "hp": 118,
          "speed": 120,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
          "assigned_target": "#2 Articuno (x2)",
          "assigned_target_spd": 95,
          "spd_diff": 25,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+25 SPD so với Articuno SPD 95)",
          "counters_targets": [
            "Articuno (x2)"
          ],
          "se_target_indices": [
            1
          ],
          "defense_note": "Nhận sát thương thường từ Articuno (x1)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Articuno)"
        },
        {
          "code": "2-2-016",
          "name": "Alakazam",
          "form": null,
          "season": "Galaxy Version 2",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Psychic"
          ],
          "move_name": "Psychic",
          "move_type": "Psychic",
          "special_mechanic": "Dynamax",
          "poke_energy": 128,
          "hp": 125,
          "speed": 137,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/65.png",
          "assigned_target": "#4 Kommo-o (x2)",
          "assigned_target_spd": 103,
          "spd_diff": 34,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+34 SPD so với Kommo-o SPD 103)",
          "counters_targets": [
            "Kommo-o (x2)"
          ],
          "se_target_indices": [
            3
          ],
          "defense_note": "Kháng đòn Kommo-o (x0.5)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Kommo-o)"
        },
        {
          "code": "R-1-2",
          "name": "Lucario",
          "form": null,
          "season": "Stardust Series (Regular Special)",
          "stars": null,
          "grade_category": "Regular Special",
          "types": [
            "Fighting",
            "Steel"
          ],
          "move_name": "Focus Blast",
          "move_type": "Fighting",
          "special_mechanic": "Dynamax",
          "poke_energy": 102,
          "hp": 110,
          "speed": 80,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png",
          "assigned_target": "#3 Tyranitar (x4)",
          "assigned_target_spd": 69,
          "spd_diff": 11,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+11 SPD so với Tyranitar SPD 69)",
          "counters_targets": [
            "Tyranitar (x4)"
          ],
          "se_target_indices": [
            2
          ],
          "defense_note": "Kháng đòn Tyranitar (x0.25)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Tyranitar)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [],
      "power_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 4,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 167,
        "avg_opp_speed": 87,
        "gimmick_users": [
          "Yveltal (Double Move (Oblivion Wing [Flying]))",
          "Zacian (Double Move (Moonblast [Fairy]))",
          "Xerneas (Double Move (Close Combat [Fighting]))"
        ],
        "total_pe": 826,
        "machine1_pe": 618,
        "machine2_pe": 0
      },
      "low_pe_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 4,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 108,
        "avg_opp_speed": 87,
        "gimmick_users": [
          "Pikachu (Z-Move (Gigavolt Havoc))",
          "Alakazam (Dynamax)",
          "Lucario (Dynamax)"
        ],
        "total_pe": 424,
        "machine1_pe": 322,
        "machine2_pe": 0
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (4 thẻ, SPD TB 167 vs địch 87): Vượt tốc đánh trước 4/4 mục tiêu, khắc hệ 4/4 và dùng Slot #3 bật Gimmick kết liễu Ace!\n• Chiến lược 2 — Đua Top Low-PE Handicap (3 thẻ chính 322 PE, SPD TB 108): Vượt tốc 4/4 mục tiêu, giữ 0 Faint và ăn trọn thưởng Handicap PE thấp!"
    },
    {
      "battle_id": "B-21",
      "season": "Galaxy Version 3",
      "mode": "Trainer Battle",
      "is_2v2": false,
      "opponent_name": "Star Trainer Hitomi (Battle Score Cup Philippines)",
      "event_or_rank": "Battle Score Cup Philippines (Tháng 12/2026)",
      "reward_info": "Thẻ Special 'Calyrex' Gold (Top điểm cao) & Silver (tham gia)",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Absol",
          "form": null,
          "types": [
            "Dark"
          ],
          "move_type": "Dark",
          "spd": 95,
          "role": "Hiệp 1 • Night Slash (2-2-025)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/359.png",
          "weak_4x": [],
          "weak_2x": [
            "Fighting",
            "Bug",
            "Fairy"
          ],
          "resists": [
            "Ghost",
            "Dark"
          ],
          "immunities": [
            "Psychic"
          ]
        },
        {
          "slot": 2,
          "name": "Mimikyu",
          "form": null,
          "types": [
            "Ghost",
            "Fairy"
          ],
          "move_type": "Fairy",
          "spd": 118,
          "role": "Hiệp 2 • Z-Move (1-4-007)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/778.png",
          "weak_4x": [],
          "weak_2x": [
            "Ghost",
            "Steel"
          ],
          "resists": [
            "Bug"
          ],
          "immunities": [
            "Normal",
            "Fighting",
            "Dragon"
          ]
        },
        {
          "slot": 3,
          "name": "Lucario",
          "form": null,
          "types": [
            "Fighting",
            "Steel"
          ],
          "move_type": "Fighting",
          "spd": 114,
          "role": "Hiệp 3 • Aura Sphere (2-2-006)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png",
          "weak_4x": [],
          "weak_2x": [
            "Fire",
            "Fighting",
            "Ground"
          ],
          "resists": [
            "Normal",
            "Grass",
            "Ice",
            "Bug",
            "Rock",
            "Dragon",
            "Dark",
            "Steel"
          ],
          "immunities": [
            "Poison"
          ]
        },
        {
          "slot": 4,
          "name": "Xerneas",
          "form": null,
          "types": [
            "Fairy"
          ],
          "move_type": "Fairy",
          "spd": 139,
          "role": "Át chủ bài • Double Move (2-3-003)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/716.png",
          "weak_4x": [],
          "weak_2x": [
            "Poison",
            "Steel"
          ],
          "resists": [
            "Fighting",
            "Bug",
            "Dark"
          ],
          "immunities": [
            "Dragon"
          ]
        }
      ],
      "opponent_analysis": "Đội hình 4 Pokémon (chỉ dùng thẻ từ Galaxy Version 3 trở về trước): #1 Absol [SPD 95 • Dark — sợ x2 Fighting, Bug, Fairy]; #2 Mimikyu [SPD 118 • Ghost/Fairy — sợ x2 Ghost, Steel]; #3 Lucario [SPD 114 • Fighting/Steel — sợ x2 Fire, Fighting, Ground]; #4 Xerneas [SPD 139 • Fairy — sợ x2 Poison, Steel].",
      "recommended_attack_types": [
        {
          "type": "Steel",
          "type_vi": "Thép",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.38,
          "targets_hit": [
            "Mimikyu (x2)",
            "Xerneas (x2)"
          ]
        },
        {
          "type": "Fighting",
          "type_vi": "Giác Đấu",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 2,
          "avg_mult": 1.12,
          "targets_hit": [
            "Absol (x2)",
            "Lucario (x2)"
          ]
        },
        {
          "type": "Fire",
          "type_vi": "Lửa",
          "hit_count": 1,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.25,
          "targets_hit": [
            "Lucario (x2)"
          ]
        },
        {
          "type": "Ground",
          "type_vi": "Đất",
          "hit_count": 1,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.25,
          "targets_hit": [
            "Lucario (x2)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Galaxy Version 3. Hệ ưu tiên: Steel (Thép — khắc 2/4), Fighting (Giác Đấu — khắc 2/4), Fire (Lửa — khắc 1/4). Ghép trực tiếp 4 Slot theo từng hiệp để SPD phe ta cao hơn SPD từng Pokémon của Trainer (giành Thanh Xanh đánh trước) và luân phiên tránh Tired.",
      "optimal_power_team": [
        {
          "code": "2-3-003",
          "name": "Xerneas",
          "form": null,
          "season": "Galaxy Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fairy"
          ],
          "move_name": "Moonblast",
          "move_type": "Fairy",
          "special_mechanic": "Double Move (Close Combat [Fighting])",
          "poke_energy": 206,
          "hp": 249,
          "speed": 139,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/716.png",
          "assigned_target": "#1 Absol (x2)",
          "assigned_target_spd": 95,
          "spd_diff": 44,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+44 SPD so với Absol SPD 95)",
          "counters_targets": [
            "Absol (x2)"
          ],
          "se_target_indices": [
            0
          ],
          "defense_note": "Kháng đòn Absol (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Absol)"
        },
        {
          "code": "2-2-002",
          "name": "Zamazenta",
          "form": "Crowned Shield",
          "season": "Galaxy Version 2",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fighting",
            "Steel"
          ],
          "move_name": "Behemoth Bash",
          "move_type": "Steel",
          "special_mechanic": "Double Move (Close Combat [Fighting])",
          "poke_energy": 206,
          "hp": 194,
          "speed": 171,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10189.png",
          "assigned_target": "#2 Mimikyu (x2)",
          "assigned_target_spd": 118,
          "spd_diff": 53,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+53 SPD so với Mimikyu SPD 118)",
          "counters_targets": [
            "Mimikyu (x2)",
            "Xerneas (x2)"
          ],
          "se_target_indices": [
            1,
            3
          ],
          "defense_note": "Nhận sát thương thường từ Mimikyu (x1)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Mimikyu)"
        },
        {
          "code": "2-2-001",
          "name": "Zacian",
          "form": "Crowned Sword",
          "season": "Galaxy Version 2",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fairy",
            "Steel"
          ],
          "move_name": "Behemoth Blade",
          "move_type": "Steel",
          "special_mechanic": "Double Move (Moonblast [Fairy])",
          "poke_energy": 206,
          "hp": 194,
          "speed": 197,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10188.png",
          "assigned_target": "#4 Xerneas (x2)",
          "assigned_target_spd": 139,
          "spd_diff": 58,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+58 SPD so với Xerneas SPD 139)",
          "counters_targets": [
            "Mimikyu (x2)",
            "Xerneas (x2)"
          ],
          "se_target_indices": [
            1,
            3
          ],
          "defense_note": "Kháng đòn Xerneas (x0.5)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Xerneas)"
        },
        {
          "code": "2-3-008",
          "name": "Ho-Oh",
          "form": null,
          "season": "Galaxy Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fire",
            "Flying"
          ],
          "move_name": "Sacred Fire",
          "move_type": "Fire",
          "special_mechanic": "Dynamax",
          "poke_energy": 202,
          "hp": 219,
          "speed": 125,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/250.png",
          "assigned_target": "#3 Lucario (x2)",
          "assigned_target_spd": 114,
          "spd_diff": 11,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+11 SPD so với Lucario SPD 114)",
          "counters_targets": [
            "Lucario (x2)"
          ],
          "se_target_indices": [
            2
          ],
          "defense_note": "Kháng đòn Lucario (x0.5)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Lucario)"
        }
      ],
      "optimal_partner_2v2_team": [],
      "optimal_low_pe_score_team": [
        {
          "code": "1-2-037",
          "name": "Infernape",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Fire",
            "Fighting"
          ],
          "move_name": "Brick Break",
          "move_type": "Fighting",
          "special_mechanic": "Z-Move (All-Out Pummeling)",
          "poke_energy": 92,
          "hp": 103,
          "speed": 84,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/392.png",
          "assigned_target": "#1 Absol (x2)",
          "assigned_target_spd": 95,
          "spd_diff": -11,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Absol + Bấm First Attack (84 vs 95)",
          "counters_targets": [
            "Absol (x2)",
            "Lucario (x2)"
          ],
          "se_target_indices": [
            0,
            2
          ],
          "defense_note": "Kháng đòn Absol (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Absol)"
        },
        {
          "code": "1-2-040",
          "name": "Empoleon",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Water",
            "Steel"
          ],
          "move_name": "Steel Wing",
          "move_type": "Steel",
          "special_mechanic": "Z-Move (Corkscrew Crash)",
          "poke_energy": 92,
          "hp": 109,
          "speed": 49,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/395.png",
          "assigned_target": "#2 Mimikyu (x2)",
          "assigned_target_spd": 118,
          "spd_diff": -69,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Mimikyu + Bấm First Attack (49 vs 118)",
          "counters_targets": [
            "Mimikyu (x2)",
            "Xerneas (x2)"
          ],
          "se_target_indices": [
            1,
            3
          ],
          "defense_note": "Kháng đòn Mimikyu (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Mimikyu)"
        },
        {
          "code": "1-2-021",
          "name": "Metagross",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Steel",
            "Psychic"
          ],
          "move_name": "Meteor Mash",
          "move_type": "Steel",
          "special_mechanic": "Dynamax",
          "poke_energy": 132,
          "hp": 134,
          "speed": 72,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/376.png",
          "assigned_target": "#4 Xerneas (x2)",
          "assigned_target_spd": 139,
          "spd_diff": -67,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Xerneas + Bấm First Attack (72 vs 139)",
          "counters_targets": [
            "Mimikyu (x2)",
            "Xerneas (x2)"
          ],
          "se_target_indices": [
            1,
            3
          ],
          "defense_note": "Kháng đòn Xerneas (x0.5)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Xerneas)"
        },
        {
          "code": "2-1-069",
          "name": "Nidorino",
          "form": null,
          "season": "Galaxy Version 1",
          "stars": 3,
          "grade_category": "Regular (3★)",
          "types": [
            "Poison"
          ],
          "move_name": "Double Kick",
          "move_type": "Fighting",
          "special_mechanic": "None",
          "poke_energy": 76,
          "hp": 103,
          "speed": 59,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/33.png",
          "assigned_target": "#3 Lucario (x2)",
          "assigned_target_spd": 114,
          "spd_diff": -55,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Lucario + Bấm First Attack (59 vs 114)",
          "counters_targets": [
            "Absol (x2)",
            "Lucario (x2)"
          ],
          "se_target_indices": [
            0,
            2
          ],
          "defense_note": "Kháng đòn Lucario (x0.5)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Lucario)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [],
      "power_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 4,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 158,
        "avg_opp_speed": 116,
        "gimmick_users": [
          "Xerneas (Double Move (Close Combat [Fighting]))",
          "Zamazenta (Double Move (Close Combat [Fighting]))",
          "Zacian (Double Move (Moonblast [Fairy]))",
          "Ho-Oh (Dynamax)"
        ],
        "total_pe": 820,
        "machine1_pe": 618,
        "machine2_pe": 0
      },
      "low_pe_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 0,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 66,
        "avg_opp_speed": 116,
        "gimmick_users": [
          "Infernape (Z-Move (All-Out Pummeling))",
          "Empoleon (Z-Move (Corkscrew Crash))",
          "Metagross (Dynamax)"
        ],
        "total_pe": 392,
        "machine1_pe": 316,
        "machine2_pe": 0
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (4 thẻ, SPD TB 158 vs địch 116): Vượt tốc đánh trước 4/4 mục tiêu, khắc hệ 4/4 và dùng Slot #3 bật Gimmick kết liễu Ace!\n• Chiến lược 2 — Đua Top Low-PE Handicap (3 thẻ chính 316 PE, SPD TB 66): Vượt tốc 0/4 mục tiêu, giữ 0 Faint và ăn trọn thưởng Handicap PE thấp!"
    },
    {
      "battle_id": "B-22",
      "season": "Galaxy Version 3",
      "mode": "Trainer Battle",
      "is_2v2": false,
      "opponent_name": "Star Trainer Shaoro (MEZASTAR Trainer Championship)",
      "event_or_rank": "Giải Vô Địch Trainer Championship Indonesia (Tháng 10–12/2026)",
      "reward_info": "Thẻ Special 'Reshiram' Gold (Hạng 1–10) & Silver (Hạng 11–20)",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Chesnaught",
          "form": null,
          "types": [
            "Grass",
            "Fighting"
          ],
          "move_type": "Fighting",
          "spd": 83,
          "role": "Hiệp 1 • Chain Attack (2-3-019)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/652.png",
          "weak_4x": [
            "Flying"
          ],
          "weak_2x": [
            "Fire",
            "Ice",
            "Poison",
            "Psychic",
            "Fairy"
          ],
          "resists": [
            "Water",
            "Electric",
            "Grass",
            "Ground",
            "Rock",
            "Dark"
          ],
          "immunities": []
        },
        {
          "slot": 2,
          "name": "Infernape",
          "form": null,
          "types": [
            "Fire",
            "Fighting"
          ],
          "move_type": "Fire",
          "spd": 104,
          "role": "Hiệp 2 • Z-Move (1-2-017)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/392.png",
          "weak_4x": [],
          "weak_2x": [
            "Water",
            "Ground",
            "Flying",
            "Psychic"
          ],
          "resists": [
            "Fire",
            "Grass",
            "Ice",
            "Bug",
            "Dark",
            "Steel"
          ],
          "immunities": []
        },
        {
          "slot": 3,
          "name": "Dracovish",
          "form": null,
          "types": [
            "Water",
            "Dragon"
          ],
          "move_type": "Dragon",
          "spd": 93,
          "role": "Hiệp 3 • Fishious Rend (2-2-015)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/882.png",
          "weak_4x": [],
          "weak_2x": [
            "Dragon",
            "Fairy"
          ],
          "resists": [
            "Fire",
            "Water",
            "Steel"
          ],
          "immunities": []
        },
        {
          "slot": 4,
          "name": "Groudon",
          "form": "Primal Groudon",
          "types": [
            "Ground",
            "Fire"
          ],
          "move_type": "Ground",
          "spd": 95,
          "role": "Át chủ bài • Precipice Blades",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10078.png",
          "weak_4x": [
            "Water"
          ],
          "weak_2x": [
            "Ground"
          ],
          "resists": [
            "Fire",
            "Poison",
            "Bug",
            "Steel",
            "Fairy"
          ],
          "immunities": [
            "Electric"
          ]
        }
      ],
      "opponent_analysis": "Đội hình 4 Pokémon (chỉ dùng thẻ từ Galaxy Version 3 trở về trước): #1 Chesnaught [SPD 83 • Grass/Fighting — sợ x4 Flying]; #2 Infernape [SPD 104 • Fire/Fighting — sợ x2 Water, Ground, Flying]; #3 Dracovish [SPD 93 • Water/Dragon — sợ x2 Dragon, Fairy]; #4 Groudon (Primal Groudon) [SPD 95 • Ground/Fire — sợ x4 Water].",
      "recommended_attack_types": [
        {
          "type": "Flying",
          "type_vi": "Bay",
          "hit_count": 2,
          "x4_count": 1,
          "blocked_count": 0,
          "avg_mult": 2.0,
          "targets_hit": [
            "Chesnaught (x4)",
            "Infernape (x2)"
          ]
        },
        {
          "type": "Water",
          "type_vi": "Nước",
          "hit_count": 2,
          "x4_count": 1,
          "blocked_count": 2,
          "avg_mult": 1.69,
          "targets_hit": [
            "Infernape (x2)",
            "Groudon (x4)"
          ]
        },
        {
          "type": "Psychic",
          "type_vi": "Tâm Linh",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.5,
          "targets_hit": [
            "Chesnaught (x2)",
            "Infernape (x2)"
          ]
        },
        {
          "type": "Ground",
          "type_vi": "Đất",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.38,
          "targets_hit": [
            "Infernape (x2)",
            "Groudon (x2)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Galaxy Version 3. Hệ ưu tiên: Flying (Bay — khắc 2/4), Water (Nước — khắc 2/4), Psychic (Tâm Linh — khắc 2/4). Ghép trực tiếp 4 Slot theo từng hiệp để SPD phe ta cao hơn SPD từng Pokémon của Trainer (giành Thanh Xanh đánh trước) và luân phiên tránh Tired.",
      "optimal_power_team": [
        {
          "code": "2-3-007",
          "name": "Lugia",
          "form": null,
          "season": "Galaxy Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Psychic",
            "Flying"
          ],
          "move_name": "Aeroblast",
          "move_type": "Flying",
          "special_mechanic": "Dynamax",
          "poke_energy": 202,
          "hp": 219,
          "speed": 152,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/249.png",
          "assigned_target": "#1 Chesnaught (x4)",
          "assigned_target_spd": 83,
          "spd_diff": 69,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+69 SPD so với Chesnaught SPD 83)",
          "counters_targets": [
            "Chesnaught (x4)",
            "Infernape (x2)"
          ],
          "se_target_indices": [
            0,
            1
          ],
          "defense_note": "Kháng đòn Chesnaught (x0.25)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Chesnaught)"
        },
        {
          "code": "2-1-008",
          "name": "Mewtwo",
          "form": null,
          "season": "Galaxy Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Psychic"
          ],
          "move_name": "Psystrike",
          "move_type": "Psychic",
          "special_mechanic": "Dynamax",
          "poke_energy": 184,
          "hp": 200,
          "speed": 163,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png",
          "assigned_target": "#2 Infernape (x2)",
          "assigned_target_spd": 104,
          "spd_diff": 59,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+59 SPD so với Infernape SPD 104)",
          "counters_targets": [
            "Chesnaught (x2)",
            "Infernape (x2)"
          ],
          "se_target_indices": [
            0,
            1
          ],
          "defense_note": "Nhận sát thương thường từ Infernape (x1)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Infernape)"
        },
        {
          "code": "2-1-003",
          "name": "Inteleon",
          "form": null,
          "season": "Galaxy Version 1",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Water"
          ],
          "move_name": "Snipe Shot",
          "move_type": "Water",
          "special_mechanic": "Gigantamax",
          "poke_energy": 156,
          "hp": 163,
          "speed": 158,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/818.png",
          "assigned_target": "#4 Groudon (x4)",
          "assigned_target_spd": 95,
          "spd_diff": 63,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+63 SPD so với Groudon SPD 95)",
          "counters_targets": [
            "Infernape (x2)",
            "Groudon (x4)"
          ],
          "se_target_indices": [
            1,
            3
          ],
          "defense_note": "Nhận sát thương thường từ Groudon (x1)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Groudon)"
        },
        {
          "code": "2-3-003",
          "name": "Xerneas",
          "form": null,
          "season": "Galaxy Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fairy"
          ],
          "move_name": "Moonblast",
          "move_type": "Fairy",
          "special_mechanic": "Double Move (Close Combat [Fighting])",
          "poke_energy": 206,
          "hp": 249,
          "speed": 139,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/716.png",
          "assigned_target": "#3 Dracovish (x2)",
          "assigned_target_spd": 93,
          "spd_diff": 46,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+46 SPD so với Dracovish SPD 93)",
          "counters_targets": [
            "Chesnaught (x2)",
            "Dracovish (x2)"
          ],
          "se_target_indices": [
            0,
            2
          ],
          "defense_note": "Miễn nhiễm đòn Dracovish (x0)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Dracovish)"
        }
      ],
      "optimal_partner_2v2_team": [],
      "optimal_low_pe_score_team": [
        {
          "code": "1-4-068",
          "name": "Talonflame",
          "form": null,
          "season": "Stardust Version 4",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Fire",
            "Flying"
          ],
          "move_name": "Aerial Ace",
          "move_type": "Flying",
          "special_mechanic": "None",
          "poke_energy": 98,
          "hp": 117,
          "speed": 110,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/663.png",
          "assigned_target": "#1 Chesnaught (x4)",
          "assigned_target_spd": 83,
          "spd_diff": 27,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+27 SPD so với Chesnaught SPD 83)",
          "counters_targets": [
            "Chesnaught (x4)",
            "Infernape (x2)"
          ],
          "se_target_indices": [
            0,
            1
          ],
          "defense_note": "Kháng đòn Chesnaught (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Chesnaught)"
        },
        {
          "code": "1-1-040",
          "name": "Inteleon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Water"
          ],
          "move_name": "Dive",
          "move_type": "Water",
          "special_mechanic": "None",
          "poke_energy": 90,
          "hp": 96,
          "speed": 91,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/818.png",
          "assigned_target": "#2 Infernape (x2)",
          "assigned_target_spd": 104,
          "spd_diff": -13,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Infernape + Bấm First Attack (91 vs 104)",
          "counters_targets": [
            "Infernape (x2)",
            "Groudon (x4)"
          ],
          "se_target_indices": [
            1,
            3
          ],
          "defense_note": "Kháng đòn Infernape (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Vượt SPD (Đấu #2 Infernape)"
        },
        {
          "code": "1-1-020",
          "name": "Flygon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ground",
            "Dragon"
          ],
          "move_name": "Earthquake",
          "move_type": "Ground",
          "special_mechanic": "Dynamax",
          "poke_energy": 114,
          "hp": 132,
          "speed": 99,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
          "assigned_target": "#4 Groudon (x2)",
          "assigned_target_spd": 95,
          "spd_diff": 4,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+4 SPD so với Groudon SPD 95)",
          "counters_targets": [
            "Infernape (x2)",
            "Groudon (x2)"
          ],
          "se_target_indices": [
            1,
            3
          ],
          "defense_note": "Nhận sát thương thường từ Groudon (x1)",
          "slot_role": "Hiệp 3/Cuối • Chủ lực Gimmick Hạ Ace (#4 Groudon)"
        },
        {
          "code": "1-1-048",
          "name": "Sylveon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Fairy"
          ],
          "move_name": "Dazzling Gleam",
          "move_type": "Fairy",
          "special_mechanic": "None",
          "poke_energy": 96,
          "hp": 123,
          "speed": 51,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/700.png",
          "assigned_target": "#3 Dracovish (x2)",
          "assigned_target_spd": 93,
          "spd_diff": -42,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Miễn nhiễm x0 đòn của Dracovish (SPD 51 vs 93)",
          "counters_targets": [
            "Chesnaught (x2)",
            "Dracovish (x2)"
          ],
          "se_target_indices": [
            0,
            2
          ],
          "defense_note": "Miễn nhiễm đòn Dracovish (x0)",
          "slot_role": "Slot #4 • Xoay vòng Chống Tired (Đấu #3 Dracovish)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [],
      "power_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 4,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 153,
        "avg_opp_speed": 94,
        "gimmick_users": [
          "Lugia (Dynamax)",
          "Mewtwo (Dynamax)",
          "Inteleon (Gigantamax)",
          "Xerneas (Double Move (Close Combat [Fighting]))"
        ],
        "total_pe": 748,
        "machine1_pe": 542,
        "machine2_pe": 0
      },
      "low_pe_compliance": {
        "covered_count": 4,
        "opponent_total": 4,
        "outspeed_count": 2,
        "safe_defense_count": 4,
        "team_total": 4,
        "avg_speed": 88,
        "avg_opp_speed": 94,
        "gimmick_users": [
          "Flygon (Dynamax)"
        ],
        "total_pe": 398,
        "machine1_pe": 302,
        "machine2_pe": 0
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (4 thẻ, SPD TB 153 vs địch 94): Vượt tốc đánh trước 4/4 mục tiêu, khắc hệ 4/4 và dùng Slot #3 bật Gimmick kết liễu Ace!\n• Chiến lược 2 — Đua Top Low-PE Handicap (3 thẻ chính 302 PE, SPD TB 88): Vượt tốc 2/4 mục tiêu, giữ 0 Faint và ăn trọn thưởng Handicap PE thấp!"
    },
    {
      "battle_id": "B-23",
      "season": "Galaxy Version 3",
      "mode": "Special Tag Battle (2vs2)",
      "is_2v2": true,
      "opponent_name": "Star Trainers Tarmo & Ishta (2vs2 Trainer Tag Battle GV3)",
      "event_or_rank": "Special Mode 2vs2 Trainer Tag Battle (Galaxy Version 3 — 6 vs 6)",
      "reward_info": "Bonus Catch Time gặp Boss 6★ & vật phẩm trang phục Trainer ID",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Dusknoir",
          "form": "Tarmo",
          "types": [
            "Ghost"
          ],
          "move_type": "Ghost",
          "spd": 42,
          "role": "Hiệp 1 (Trái) • Shadow Punch (1-3-067)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/477.png",
          "weak_4x": [],
          "weak_2x": [
            "Ghost",
            "Dark"
          ],
          "resists": [
            "Poison",
            "Bug"
          ],
          "immunities": [
            "Normal",
            "Fighting"
          ]
        },
        {
          "slot": 2,
          "name": "Venusaur",
          "form": "Ishta",
          "types": [
            "Grass",
            "Poison"
          ],
          "move_type": "Grass",
          "spd": 85,
          "role": "Hiệp 1 (Phải) • Leaf Storm (1-1-008)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/3.png",
          "weak_4x": [],
          "weak_2x": [
            "Fire",
            "Ice",
            "Flying",
            "Psychic"
          ],
          "resists": [
            "Water",
            "Electric",
            "Grass",
            "Fighting",
            "Fairy"
          ],
          "immunities": []
        },
        {
          "slot": 3,
          "name": "Ceruledge",
          "form": "Tarmo",
          "types": [
            "Fire",
            "Ghost"
          ],
          "move_type": "Ghost",
          "spd": 84,
          "role": "Hiệp 2 (Trái) • Bitter Blade (1-4-026)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/937.png",
          "weak_4x": [],
          "weak_2x": [
            "Water",
            "Ground",
            "Rock",
            "Ghost",
            "Dark"
          ],
          "resists": [
            "Fire",
            "Grass",
            "Ice",
            "Poison",
            "Bug",
            "Steel",
            "Fairy"
          ],
          "immunities": [
            "Normal",
            "Fighting"
          ]
        },
        {
          "slot": 4,
          "name": "Absol",
          "form": "Ishta",
          "types": [
            "Dark"
          ],
          "move_type": "Dark",
          "spd": 95,
          "role": "Hiệp 2 (Phải) • Night Slash (2-2-025)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/359.png",
          "weak_4x": [],
          "weak_2x": [
            "Fighting",
            "Bug",
            "Fairy"
          ],
          "resists": [
            "Ghost",
            "Dark"
          ],
          "immunities": [
            "Psychic"
          ]
        },
        {
          "slot": 5,
          "name": "Articuno",
          "form": "Galarian (Tarmo Ace)",
          "types": [
            "Psychic",
            "Flying"
          ],
          "move_type": "Psychic",
          "spd": 102,
          "role": "Hiệp 3 (Trái) • Freezing Glare Ace",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10169.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Ice",
            "Rock",
            "Ghost",
            "Dark"
          ],
          "resists": [
            "Grass",
            "Fighting",
            "Psychic"
          ],
          "immunities": [
            "Ground"
          ]
        },
        {
          "slot": 6,
          "name": "Tyranitar",
          "form": "Ishta Ace",
          "types": [
            "Rock",
            "Dark"
          ],
          "move_type": "Rock",
          "spd": 69,
          "role": "Hiệp 3 (Phải) • Stone Edge Ace (1-1-005)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/248.png",
          "weak_4x": [
            "Fighting"
          ],
          "weak_2x": [
            "Water",
            "Grass",
            "Ground",
            "Bug",
            "Steel",
            "Fairy"
          ],
          "resists": [
            "Normal",
            "Fire",
            "Poison",
            "Flying",
            "Ghost",
            "Dark"
          ],
          "immunities": [
            "Psychic"
          ]
        }
      ],
      "opponent_analysis": "Đội hình 6 Pokémon (chỉ dùng thẻ từ Galaxy Version 3 trở về trước): #1 Dusknoir (Tarmo) [SPD 42 • Ghost — sợ x2 Ghost, Dark]; #2 Venusaur (Ishta) [SPD 85 • Grass/Poison — sợ x2 Fire, Ice, Flying]; #3 Ceruledge (Tarmo) [SPD 84 • Fire/Ghost — sợ x2 Water, Ground, Rock]; #4 Absol (Ishta) [SPD 95 • Dark — sợ x2 Fighting, Bug, Fairy]; #5 Articuno (Galarian (Tarmo Ace)) [SPD 102 • Psychic/Flying — sợ x2 Electric, Ice, Rock]; #6 Tyranitar (Ishta Ace) [SPD 69 • Rock/Dark — sợ x4 Fighting].",
      "recommended_attack_types": [
        {
          "type": "Ghost",
          "type_vi": "Ma",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 2,
          "avg_mult": 1.33,
          "targets_hit": [
            "Dusknoir (x2)",
            "Ceruledge (x2)",
            "Articuno (x2)"
          ]
        },
        {
          "type": "Dark",
          "type_vi": "Bóng Tối",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 2,
          "avg_mult": 1.33,
          "targets_hit": [
            "Dusknoir (x2)",
            "Ceruledge (x2)",
            "Articuno (x2)"
          ]
        },
        {
          "type": "Fighting",
          "type_vi": "Giác Đấu",
          "hit_count": 2,
          "x4_count": 1,
          "blocked_count": 4,
          "avg_mult": 1.12,
          "targets_hit": [
            "Absol (x2)",
            "Tyranitar (x4)"
          ]
        },
        {
          "type": "Rock",
          "type_vi": "Đá",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.33,
          "targets_hit": [
            "Ceruledge (x2)",
            "Articuno (x2)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Galaxy Version 3. Hệ ưu tiên: Ghost (Ma — khắc 3/6), Dark (Bóng Tối — khắc 3/6), Fighting (Giác Đấu — khắc 2/6). Xếp 3 cặp thẻ trên Máy 1 + Máy 2 tương ứng với Hiệp 1 (#1–#2) -> Hiệp 2 (#3–#4) -> Hiệp 3 (#5–#6) sao cho SPD từng thẻ vượt SPD mục tiêu đối diện để giành Thanh Xanh đánh trước!",
      "optimal_power_team": [
        {
          "code": "2-3-004",
          "name": "Yveltal",
          "form": null,
          "season": "Galaxy Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Dark",
            "Flying"
          ],
          "move_name": "Dark Pulse",
          "move_type": "Dark",
          "special_mechanic": "Double Move (Oblivion Wing [Flying])",
          "poke_energy": 206,
          "hp": 249,
          "speed": 139,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/717.png",
          "assigned_target": "#1 Dusknoir (x2)",
          "assigned_target_spd": 42,
          "spd_diff": 97,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+97 SPD so với Dusknoir SPD 42)",
          "counters_targets": [
            "Dusknoir (x2)",
            "Ceruledge (x2)",
            "Articuno (x2)"
          ],
          "se_target_indices": [
            0,
            2,
            4
          ],
          "defense_note": "Kháng đòn Dusknoir (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Dusknoir)"
        },
        {
          "code": "2-3-010",
          "name": "Obstagoon",
          "form": null,
          "season": "Galaxy Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Dark",
            "Normal"
          ],
          "move_name": "Throat Chop",
          "move_type": "Dark",
          "special_mechanic": "Double Move (Cross Chop [Fighting])",
          "poke_energy": 152,
          "hp": 193,
          "speed": 126,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/862.png",
          "assigned_target": "#3 Ceruledge (x2)",
          "assigned_target_spd": 84,
          "spd_diff": 42,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+42 SPD so với Ceruledge SPD 84)",
          "counters_targets": [
            "Dusknoir (x2)",
            "Ceruledge (x2)",
            "Articuno (x2)"
          ],
          "se_target_indices": [
            0,
            2,
            4
          ],
          "defense_note": "Miễn nhiễm đòn Ceruledge (x0)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #3 Ceruledge)"
        },
        {
          "code": "1-3-005",
          "name": "Greninja",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Water",
            "Dark"
          ],
          "move_name": "Dark Pulse",
          "move_type": "Dark",
          "special_mechanic": "Z-Move (Black Hole Eclipse)",
          "poke_energy": 142,
          "hp": 151,
          "speed": 146,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/658.png",
          "assigned_target": "#5 Articuno (x2)",
          "assigned_target_spd": 102,
          "spd_diff": 44,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+44 SPD so với Articuno SPD 102)",
          "counters_targets": [
            "Dusknoir (x2)",
            "Ceruledge (x2)",
            "Articuno (x2)"
          ],
          "se_target_indices": [
            0,
            2,
            4
          ],
          "defense_note": "Miễn nhiễm đòn Articuno (x0)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #5 Articuno)"
        }
      ],
      "optimal_partner_2v2_team": [
        {
          "code": "2-3-008",
          "name": "Ho-Oh",
          "form": null,
          "season": "Galaxy Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fire",
            "Flying"
          ],
          "move_name": "Sacred Fire",
          "move_type": "Fire",
          "special_mechanic": "Dynamax",
          "poke_energy": 202,
          "hp": 219,
          "speed": 125,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/250.png",
          "assigned_target": "#2 Venusaur (x2)",
          "assigned_target_spd": 85,
          "spd_diff": 40,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+40 SPD so với Venusaur SPD 85)",
          "counters_targets": [
            "Venusaur (x2)"
          ],
          "se_target_indices": [
            1
          ],
          "defense_note": "Kháng đòn Venusaur (x0.25)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #2 Venusaur)"
        },
        {
          "code": "2-3-003",
          "name": "Xerneas",
          "form": null,
          "season": "Galaxy Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fairy"
          ],
          "move_name": "Moonblast",
          "move_type": "Fairy",
          "special_mechanic": "Double Move (Close Combat [Fighting])",
          "poke_energy": 206,
          "hp": 249,
          "speed": 139,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/716.png",
          "assigned_target": "#4 Absol (x2)",
          "assigned_target_spd": 95,
          "spd_diff": 44,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+44 SPD so với Absol SPD 95)",
          "counters_targets": [
            "Absol (x2)",
            "Tyranitar (x2)"
          ],
          "se_target_indices": [
            3,
            5
          ],
          "defense_note": "Kháng đòn Absol (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #4 Absol)"
        },
        {
          "code": "1-3-008",
          "name": "Keldeo",
          "form": "Resolute Form",
          "season": "Stardust Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Water",
            "Fighting"
          ],
          "move_name": "Secret Sword",
          "move_type": "Fighting",
          "special_mechanic": "Dynamax",
          "poke_energy": 158,
          "hp": 179,
          "speed": 134,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10024.png",
          "assigned_target": "#6 Tyranitar (x4)",
          "assigned_target_spd": 69,
          "spd_diff": 65,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+65 SPD so với Tyranitar SPD 69)",
          "counters_targets": [
            "Absol (x2)",
            "Tyranitar (x4)"
          ],
          "se_target_indices": [
            3,
            5
          ],
          "defense_note": "Kháng đòn Tyranitar (x0.5)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #6 Tyranitar)"
        }
      ],
      "optimal_low_pe_score_team": [
        {
          "code": "1-1-059",
          "name": "Obstagoon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Dark",
            "Normal"
          ],
          "move_name": "Assurance",
          "move_type": "Dark",
          "special_mechanic": "None",
          "poke_energy": 90,
          "hp": 115,
          "speed": 75,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/862.png",
          "assigned_target": "#1 Dusknoir (x2)",
          "assigned_target_spd": 42,
          "spd_diff": 33,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+33 SPD so với Dusknoir SPD 42)",
          "counters_targets": [
            "Dusknoir (x2)",
            "Ceruledge (x2)",
            "Articuno (x2)"
          ],
          "se_target_indices": [
            0,
            2,
            4
          ],
          "defense_note": "Miễn nhiễm đòn Dusknoir (x0)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Dusknoir)"
        },
        {
          "code": "1-1-050",
          "name": "Weavile",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Dark",
            "Ice"
          ],
          "move_name": "Night Slash",
          "move_type": "Dark",
          "special_mechanic": "None",
          "poke_energy": 90,
          "hp": 98,
          "speed": 97,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/461.png",
          "assigned_target": "#3 Ceruledge (x2)",
          "assigned_target_spd": 84,
          "spd_diff": 13,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+13 SPD so với Ceruledge SPD 84)",
          "counters_targets": [
            "Dusknoir (x2)",
            "Ceruledge (x2)",
            "Articuno (x2)"
          ],
          "se_target_indices": [
            0,
            2,
            4
          ],
          "defense_note": "Kháng đòn Ceruledge (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #3 Ceruledge)"
        },
        {
          "code": "1-3-019",
          "name": "Pikachu",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Electric"
          ],
          "move_name": "Thunderbolt",
          "move_type": "Electric",
          "special_mechanic": "Tag Move (w/ Zekrom - Fusion Bolt)",
          "poke_energy": 108,
          "hp": 125,
          "speed": 127,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
          "assigned_target": "#5 Articuno (x2)",
          "assigned_target_spd": 102,
          "spd_diff": 25,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+25 SPD so với Articuno SPD 102)",
          "counters_targets": [
            "Articuno (x2)"
          ],
          "se_target_indices": [
            4
          ],
          "defense_note": "Nhận sát thương thường từ Articuno (x1)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #5 Articuno)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [
        {
          "code": "1-1-015",
          "name": "Pidgeot",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Normal",
            "Flying"
          ],
          "move_name": "Hurricane",
          "move_type": "Flying",
          "special_mechanic": "Mega Evolution (Mega Pidgeot)",
          "poke_energy": 100,
          "hp": 127,
          "speed": 93,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/18.png",
          "assigned_target": "#2 Venusaur (x2)",
          "assigned_target_spd": 85,
          "spd_diff": 8,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+8 SPD so với Venusaur SPD 85)",
          "counters_targets": [
            "Venusaur (x2)"
          ],
          "se_target_indices": [
            1
          ],
          "defense_note": "Kháng đòn Venusaur (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #2 Venusaur)"
        },
        {
          "code": "R-1-2",
          "name": "Lucario",
          "form": null,
          "season": "Stardust Series (Regular Special)",
          "stars": null,
          "grade_category": "Regular Special",
          "types": [
            "Fighting",
            "Steel"
          ],
          "move_name": "Focus Blast",
          "move_type": "Fighting",
          "special_mechanic": "Dynamax",
          "poke_energy": 102,
          "hp": 110,
          "speed": 80,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png",
          "assigned_target": "#4 Absol (x2)",
          "assigned_target_spd": 95,
          "spd_diff": -15,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Absol + Bấm First Attack (80 vs 95)",
          "counters_targets": [
            "Absol (x2)",
            "Tyranitar (x4)"
          ],
          "se_target_indices": [
            3,
            5
          ],
          "defense_note": "Kháng đòn Absol (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #4 Absol)"
        },
        {
          "code": "1-2-017",
          "name": "Infernape",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Fire",
            "Fighting"
          ],
          "move_name": "Close Combat",
          "move_type": "Fighting",
          "special_mechanic": "Z-Move (All-Out Pummeling)",
          "poke_energy": 114,
          "hp": 125,
          "speed": 104,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/392.png",
          "assigned_target": "#6 Tyranitar (x4)",
          "assigned_target_spd": 69,
          "spd_diff": 35,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+35 SPD so với Tyranitar SPD 69)",
          "counters_targets": [
            "Absol (x2)",
            "Tyranitar (x4)"
          ],
          "se_target_indices": [
            3,
            5
          ],
          "defense_note": "Nhận sát thương thường từ Tyranitar (x1)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #6 Tyranitar)"
        }
      ],
      "power_compliance": {
        "covered_count": 6,
        "opponent_total": 6,
        "outspeed_count": 6,
        "safe_defense_count": 6,
        "team_total": 6,
        "avg_speed": 135,
        "avg_opp_speed": 80,
        "gimmick_users": [
          "Yveltal (Double Move (Oblivion Wing [Flying]))",
          "Obstagoon (Double Move (Cross Chop [Fighting]))",
          "Greninja (Z-Move (Black Hole Eclipse))",
          "Ho-Oh (Dynamax)",
          "Xerneas (Double Move (Close Combat [Fighting]))",
          "Keldeo (Dynamax)"
        ],
        "total_pe": 1066,
        "machine1_pe": 500,
        "machine2_pe": 566
      },
      "low_pe_compliance": {
        "covered_count": 6,
        "opponent_total": 6,
        "outspeed_count": 5,
        "safe_defense_count": 6,
        "team_total": 6,
        "avg_speed": 96,
        "avg_opp_speed": 80,
        "gimmick_users": [
          "Pikachu (Tag Move (w/ Zekrom - Fusion Bolt))",
          "Pidgeot (Mega Evolution (Mega Pidgeot))",
          "Lucario (Dynamax)",
          "Infernape (Z-Move (All-Out Pummeling))"
        ],
        "total_pe": 604,
        "machine1_pe": 288,
        "machine2_pe": 316
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (6 thẻ 2 máy, SPD TB 135 vs địch 80): Vượt tốc đánh trước 6/6 mục tiêu (6/6 an toàn tuyệt đối), khắc hệ 6/6!\n• Chiến lược 2 — Đua Top Low-PE Handicap (Máy 1: 288 PE • Máy 2: 316 PE, SPD TB 96): Tận dụng thẻ 3★–4★ tốc độ cao + Gimmick Hiệp 3 (Pikachu (Tag Move (w/ Zekrom - Fusion Bolt)), Pidgeot (Mega Evolution (Mega Pidgeot)), Lucario (Dynamax)) để vừa cướp lượt vừa nhân hệ số điểm cao!"
    },
    {
      "battle_id": "B-24",
      "season": "Galaxy Version 3",
      "mode": "Special Tag Battle (2vs2)",
      "is_2v2": true,
      "opponent_name": "Galaxy 3 Event Tag Battle (Tổ Hợp Sự Kiện 2vs2)",
      "event_or_rank": "Special Mode Event Tag Battle (Galaxy Version 3 — 6 vs 6)",
      "reward_info": "Bonus Catch Time cho cả 2 máy & điểm sự kiện đôi",
      "opponent_lineup": [
        {
          "slot": 1,
          "name": "Lampent",
          "form": null,
          "types": [
            "Ghost",
            "Fire"
          ],
          "move_type": "Fire",
          "spd": 58,
          "role": "Hiệp 1 (Trái) • Ghost/Fire",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/608.png",
          "weak_4x": [],
          "weak_2x": [
            "Water",
            "Ground",
            "Rock",
            "Ghost",
            "Dark"
          ],
          "resists": [
            "Fire",
            "Grass",
            "Ice",
            "Poison",
            "Bug",
            "Steel",
            "Fairy"
          ],
          "immunities": [
            "Normal",
            "Fighting"
          ]
        },
        {
          "slot": 2,
          "name": "Snorlax",
          "form": "Gigantamax / Dynamax",
          "types": [
            "Normal"
          ],
          "move_type": "Normal",
          "spd": 39,
          "role": "Hiệp 1 (Phải) • Tanker (1-2-005)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/143.png",
          "weak_4x": [],
          "weak_2x": [
            "Fighting"
          ],
          "resists": [],
          "immunities": [
            "Ghost"
          ]
        },
        {
          "slot": 3,
          "name": "Obstagoon",
          "form": null,
          "types": [
            "Dark",
            "Normal"
          ],
          "move_type": "Dark",
          "spd": 126,
          "role": "Hiệp 2 (Trái) • Double Move (2-3-010)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/862.png",
          "weak_4x": [
            "Fighting"
          ],
          "weak_2x": [
            "Bug",
            "Fairy"
          ],
          "resists": [
            "Dark"
          ],
          "immunities": [
            "Psychic",
            "Ghost"
          ]
        },
        {
          "slot": 4,
          "name": "Kyurem",
          "form": null,
          "types": [
            "Dragon",
            "Ice"
          ],
          "move_type": "Ice",
          "spd": 115,
          "role": "Hiệp 2 (Phải) • Blizzard (1-4-008)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/646.png",
          "weak_4x": [],
          "weak_2x": [
            "Fighting",
            "Rock",
            "Dragon",
            "Steel",
            "Fairy"
          ],
          "resists": [
            "Water",
            "Electric",
            "Grass"
          ],
          "immunities": []
        },
        {
          "slot": 5,
          "name": "Pikachu",
          "form": "Gigantamax Ace",
          "types": [
            "Electric"
          ],
          "move_type": "Electric",
          "spd": 145,
          "role": "Hiệp 3 (Trái) • G-Max Volt Crash (2-1-004)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
          "weak_4x": [],
          "weak_2x": [
            "Ground"
          ],
          "resists": [
            "Electric",
            "Flying",
            "Steel"
          ],
          "immunities": []
        },
        {
          "slot": 6,
          "name": "Greninja",
          "form": "Event Ace",
          "types": [
            "Water",
            "Dark"
          ],
          "move_type": "Water",
          "spd": 153,
          "role": "Hiệp 3 (Phải) • Water Shuriken (2-3-021)",
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/658.png",
          "weak_4x": [],
          "weak_2x": [
            "Electric",
            "Grass",
            "Fighting",
            "Bug",
            "Fairy"
          ],
          "resists": [
            "Fire",
            "Water",
            "Ice",
            "Ghost",
            "Dark",
            "Steel"
          ],
          "immunities": [
            "Psychic"
          ]
        }
      ],
      "opponent_analysis": "Đội hình 6 Pokémon (chỉ dùng thẻ từ Galaxy Version 3 trở về trước): #1 Lampent [SPD 58 • Ghost/Fire — sợ x2 Water, Ground, Rock]; #2 Snorlax (Gigantamax / Dynamax) [SPD 39 • Normal — sợ x2 Fighting]; #3 Obstagoon [SPD 126 • Dark/Normal — sợ x4 Fighting]; #4 Kyurem [SPD 115 • Dragon/Ice — sợ x2 Fighting, Rock, Dragon]; #5 Pikachu (Gigantamax Ace) [SPD 145 • Electric — sợ x2 Ground]; #6 Greninja (Event Ace) [SPD 153 • Water/Dark — sợ x2 Electric, Grass, Fighting].",
      "recommended_attack_types": [
        {
          "type": "Fighting",
          "type_vi": "Giác Đấu",
          "hit_count": 4,
          "x4_count": 1,
          "blocked_count": 1,
          "avg_mult": 1.83,
          "targets_hit": [
            "Snorlax (x2)",
            "Obstagoon (x4)",
            "Kyurem (x2)",
            "Greninja (x2)"
          ]
        },
        {
          "type": "Fairy",
          "type_vi": "Tiên",
          "hit_count": 3,
          "x4_count": 0,
          "blocked_count": 1,
          "avg_mult": 1.42,
          "targets_hit": [
            "Obstagoon (x2)",
            "Kyurem (x2)",
            "Greninja (x2)"
          ]
        },
        {
          "type": "Ground",
          "type_vi": "Đất",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.33,
          "targets_hit": [
            "Lampent (x2)",
            "Pikachu (x2)"
          ]
        },
        {
          "type": "Rock",
          "type_vi": "Đá",
          "hit_count": 2,
          "x4_count": 0,
          "blocked_count": 0,
          "avg_mult": 1.33,
          "targets_hit": [
            "Lampent (x2)",
            "Kyurem (x2)"
          ]
        }
      ],
      "selection_strategy": "Kho thẻ hợp lệ: từ Stardust V1 đến Galaxy Version 3. Hệ ưu tiên: Fighting (Giác Đấu — khắc 4/6), Fairy (Tiên — khắc 3/6), Ground (Đất — khắc 2/6). Xếp 3 cặp thẻ trên Máy 1 + Máy 2 tương ứng với Hiệp 1 (#1–#2) -> Hiệp 2 (#3–#4) -> Hiệp 3 (#5–#6) sao cho SPD từng thẻ vượt SPD mục tiêu đối diện để giành Thanh Xanh đánh trước!",
      "optimal_power_team": [
        {
          "code": "2-3-004",
          "name": "Yveltal",
          "form": null,
          "season": "Galaxy Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Dark",
            "Flying"
          ],
          "move_name": "Dark Pulse",
          "move_type": "Dark",
          "special_mechanic": "Double Move (Oblivion Wing [Flying])",
          "poke_energy": 206,
          "hp": 249,
          "speed": 139,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/717.png",
          "assigned_target": "#1 Lampent (x2)",
          "assigned_target_spd": 58,
          "spd_diff": 81,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+81 SPD so với Lampent SPD 58)",
          "counters_targets": [
            "Lampent (x2)"
          ],
          "se_target_indices": [
            0
          ],
          "defense_note": "Nhận sát thương thường từ Lampent (x1)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Lampent)"
        },
        {
          "code": "2-3-001",
          "name": "Koraidon",
          "form": null,
          "season": "Galaxy Version 3",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fighting",
            "Dragon"
          ],
          "move_name": "Collision Course",
          "move_type": "Fighting",
          "special_mechanic": "None",
          "poke_energy": 208,
          "hp": 220,
          "speed": 194,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1007.png",
          "assigned_target": "#3 Obstagoon (x4)",
          "assigned_target_spd": 126,
          "spd_diff": 68,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+68 SPD so với Obstagoon SPD 126)",
          "counters_targets": [
            "Snorlax (x2)",
            "Obstagoon (x4)",
            "Kyurem (x2)",
            "Greninja (x2)"
          ],
          "se_target_indices": [
            1,
            2,
            3,
            5
          ],
          "defense_note": "Kháng đòn Obstagoon (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #3 Obstagoon)"
        },
        {
          "code": "2-1-017",
          "name": "Flygon",
          "form": null,
          "season": "Galaxy Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ground",
            "Dragon"
          ],
          "move_name": "Earthquake",
          "move_type": "Ground",
          "special_mechanic": "Tag Move (w/ Coalossal - Rock Blast)",
          "poke_energy": 144,
          "hp": 166,
          "speed": 125,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
          "assigned_target": "#5 Pikachu (x2)",
          "assigned_target_spd": 145,
          "spd_diff": -20,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Miễn nhiễm x0 đòn của Pikachu (SPD 125 vs 145)",
          "counters_targets": [
            "Lampent (x2)",
            "Pikachu (x2)"
          ],
          "se_target_indices": [
            0,
            4
          ],
          "defense_note": "Miễn nhiễm đòn Pikachu (x0)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #5 Pikachu)"
        }
      ],
      "optimal_partner_2v2_team": [
        {
          "code": "2-2-006",
          "name": "Lucario",
          "form": null,
          "season": "Galaxy Version 2",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fighting",
            "Steel"
          ],
          "move_name": "Focus Blast",
          "move_type": "Fighting",
          "special_mechanic": "Dynamax",
          "poke_energy": 146,
          "hp": 156,
          "speed": 114,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png",
          "assigned_target": "#2 Snorlax (x2)",
          "assigned_target_spd": 39,
          "spd_diff": 75,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+75 SPD so với Snorlax SPD 39)",
          "counters_targets": [
            "Snorlax (x2)",
            "Obstagoon (x4)",
            "Kyurem (x2)",
            "Greninja (x2)"
          ],
          "se_target_indices": [
            1,
            2,
            3,
            5
          ],
          "defense_note": "Kháng đòn Snorlax (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #2 Snorlax)"
        },
        {
          "code": "2-2-001",
          "name": "Zacian",
          "form": "Crowned Sword",
          "season": "Galaxy Version 2",
          "stars": 6,
          "grade_category": "Superstar (6★)",
          "types": [
            "Fairy",
            "Steel"
          ],
          "move_name": "Behemoth Blade",
          "move_type": "Steel",
          "special_mechanic": "Double Move (Moonblast [Fairy])",
          "poke_energy": 206,
          "hp": 194,
          "speed": 197,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10188.png",
          "assigned_target": "#4 Kyurem (x2)",
          "assigned_target_spd": 115,
          "spd_diff": 82,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+82 SPD so với Kyurem SPD 115)",
          "counters_targets": [
            "Kyurem (x2)"
          ],
          "se_target_indices": [
            3
          ],
          "defense_note": "Kháng đòn Kyurem (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #4 Kyurem)"
        },
        {
          "code": "2-3-014",
          "name": "Regieleki",
          "form": null,
          "season": "Galaxy Version 3",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Electric"
          ],
          "move_name": "Thunder Cage",
          "move_type": "Electric",
          "special_mechanic": "Dynamax",
          "poke_energy": 158,
          "hp": 166,
          "speed": 245,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/894.png",
          "assigned_target": "#6 Greninja (x2)",
          "assigned_target_spd": 153,
          "spd_diff": 92,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+92 SPD so với Greninja SPD 153)",
          "counters_targets": [
            "Greninja (x2)"
          ],
          "se_target_indices": [
            5
          ],
          "defense_note": "Nhận sát thương thường từ Greninja (x1)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #6 Greninja)"
        }
      ],
      "optimal_low_pe_score_team": [
        {
          "code": "1-1-040",
          "name": "Inteleon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Water"
          ],
          "move_name": "Dive",
          "move_type": "Water",
          "special_mechanic": "None",
          "poke_energy": 90,
          "hp": 96,
          "speed": 91,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/818.png",
          "assigned_target": "#1 Lampent (x2)",
          "assigned_target_spd": 58,
          "spd_diff": 33,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+33 SPD so với Lampent SPD 58)",
          "counters_targets": [
            "Lampent (x2)"
          ],
          "se_target_indices": [
            0
          ],
          "defense_note": "Kháng đòn Lampent (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #1 Lampent)"
        },
        {
          "code": "1-2-037",
          "name": "Infernape",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Fire",
            "Fighting"
          ],
          "move_name": "Brick Break",
          "move_type": "Fighting",
          "special_mechanic": "Z-Move (All-Out Pummeling)",
          "poke_energy": 92,
          "hp": 103,
          "speed": 84,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/392.png",
          "assigned_target": "#3 Obstagoon (x4)",
          "assigned_target_spd": 126,
          "spd_diff": -42,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Obstagoon + Bấm First Attack (84 vs 126)",
          "counters_targets": [
            "Snorlax (x2)",
            "Obstagoon (x4)",
            "Kyurem (x2)",
            "Greninja (x2)"
          ],
          "se_target_indices": [
            1,
            2,
            3,
            5
          ],
          "defense_note": "Kháng đòn Obstagoon (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #3 Obstagoon)"
        },
        {
          "code": "1-1-020",
          "name": "Flygon",
          "form": null,
          "season": "Stardust Version 1",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Ground",
            "Dragon"
          ],
          "move_name": "Earthquake",
          "move_type": "Ground",
          "special_mechanic": "Dynamax",
          "poke_energy": 114,
          "hp": 132,
          "speed": 99,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
          "assigned_target": "#5 Pikachu (x2)",
          "assigned_target_spd": 145,
          "spd_diff": -46,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Miễn nhiễm x0 đòn của Pikachu (SPD 99 vs 145)",
          "counters_targets": [
            "Lampent (x2)",
            "Pikachu (x2)"
          ],
          "se_target_indices": [
            0,
            4
          ],
          "defense_note": "Miễn nhiễm đòn Pikachu (x0)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #5 Pikachu)"
        }
      ],
      "optimal_low_pe_partner_2v2_team": [
        {
          "code": "R-1-2",
          "name": "Lucario",
          "form": null,
          "season": "Stardust Series (Regular Special)",
          "stars": null,
          "grade_category": "Regular Special",
          "types": [
            "Fighting",
            "Steel"
          ],
          "move_name": "Focus Blast",
          "move_type": "Fighting",
          "special_mechanic": "Dynamax",
          "poke_energy": 102,
          "hp": 110,
          "speed": 80,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png",
          "assigned_target": "#2 Snorlax (x2)",
          "assigned_target_spd": 39,
          "spd_diff": 41,
          "outspeeds_target": true,
          "spd_verdict": "🟦 ĐÁNH TRƯỚC (+41 SPD so với Snorlax SPD 39)",
          "counters_targets": [
            "Snorlax (x2)",
            "Obstagoon (x4)",
            "Kyurem (x2)",
            "Greninja (x2)"
          ],
          "se_target_indices": [
            1,
            2,
            3,
            5
          ],
          "defense_note": "Kháng đòn Snorlax (x0.5)",
          "slot_role": "Hiệp 1 • Mở màn Vượt SPD (Đấu #2 Snorlax)"
        },
        {
          "code": "1-2-028",
          "name": "Quaquaval",
          "form": null,
          "season": "Stardust Version 2",
          "stars": 4,
          "grade_category": "Regular (4★)",
          "types": [
            "Water",
            "Fighting"
          ],
          "move_name": "Low Sweep",
          "move_type": "Fighting",
          "special_mechanic": "None",
          "poke_energy": 92,
          "hp": 109,
          "speed": 67,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/914.png",
          "assigned_target": "#4 Kyurem (x2)",
          "assigned_target_spd": 115,
          "spd_diff": -48,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Kyurem + Bấm First Attack (67 vs 115)",
          "counters_targets": [
            "Snorlax (x2)",
            "Obstagoon (x4)",
            "Kyurem (x2)",
            "Greninja (x2)"
          ],
          "se_target_indices": [
            1,
            2,
            3,
            5
          ],
          "defense_note": "Kháng đòn Kyurem (x0.5)",
          "slot_role": "Hiệp 2 • Luân phiên Không Tired (Đấu #4 Kyurem)"
        },
        {
          "code": "1-3-011",
          "name": "Sceptile",
          "form": null,
          "season": "Stardust Version 3",
          "stars": 5,
          "grade_category": "Star (5★)",
          "types": [
            "Grass"
          ],
          "move_name": "Leaf Storm",
          "move_type": "Grass",
          "special_mechanic": "Mega Evolution (Mega Sceptile)",
          "poke_energy": 128,
          "hp": 134,
          "speed": 129,
          "image_url": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/254.png",
          "assigned_target": "#6 Greninja (x2)",
          "assigned_target_spd": 153,
          "spd_diff": -24,
          "outspeeds_target": false,
          "spd_verdict": "🛡️ Kháng x0.5 đòn của Greninja + Bấm First Attack (129 vs 153)",
          "counters_targets": [
            "Greninja (x2)"
          ],
          "se_target_indices": [
            5
          ],
          "defense_note": "Kháng đòn Greninja (x0.5)",
          "slot_role": "Hiệp 3 • Chủ lực Gimmick Kết liễu Ace (Đấu #6 Greninja)"
        }
      ],
      "power_compliance": {
        "covered_count": 6,
        "opponent_total": 6,
        "outspeed_count": 5,
        "safe_defense_count": 6,
        "team_total": 6,
        "avg_speed": 169,
        "avg_opp_speed": 106,
        "gimmick_users": [
          "Yveltal (Double Move (Oblivion Wing [Flying]))",
          "Flygon (Tag Move (w/ Coalossal - Rock Blast))",
          "Lucario (Dynamax)",
          "Zacian (Double Move (Moonblast [Fairy]))",
          "Regieleki (Dynamax)"
        ],
        "total_pe": 1068,
        "machine1_pe": 558,
        "machine2_pe": 510
      },
      "low_pe_compliance": {
        "covered_count": 6,
        "opponent_total": 6,
        "outspeed_count": 2,
        "safe_defense_count": 6,
        "team_total": 6,
        "avg_speed": 92,
        "avg_opp_speed": 106,
        "gimmick_users": [
          "Infernape (Z-Move (All-Out Pummeling))",
          "Flygon (Dynamax)",
          "Lucario (Dynamax)",
          "Sceptile (Mega Evolution (Mega Sceptile))"
        ],
        "total_pe": 618,
        "machine1_pe": 296,
        "machine2_pe": 322
      },
      "score_optimization_notes": "• Chiến lược 1 — Vượt SPD Thắng Chắc (6 thẻ 2 máy, SPD TB 169 vs địch 106): Vượt tốc đánh trước 5/6 mục tiêu (6/6 an toàn tuyệt đối), khắc hệ 6/6!\n• Chiến lược 2 — Đua Top Low-PE Handicap (Máy 1: 296 PE • Máy 2: 322 PE, SPD TB 92): Tận dụng thẻ 3★–4★ tốc độ cao + Gimmick Hiệp 3 (Infernape (Z-Move (All-Out Pummeling)), Flygon (Dynamax), Lucario (Dynamax)) để vừa cướp lượt vừa nhân hệ số điểm cao!"
    }
  ]
};
