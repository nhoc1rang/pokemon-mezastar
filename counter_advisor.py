#!/usr/bin/env python3
"""
Pokémon Mezastar (English) — Boss Counter & Team Builder CLI
Usage examples:
  python counter_advisor.py
  python counter_advisor.py "Rayquaza"
  python counter_advisor.py "2-2-001" --season "Galaxy Version 2"
  python counter_advisor.py --types Dragon Flying --boss-move-type Flying
"""
import argparse
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ALL_TAGS_PATH = os.path.join(HERE, "mezastar_en_all.json")
TYPE_CHART_PATH = os.path.join(HERE, "type_chart.json")


def load_data():
    with open(ALL_TAGS_PATH, encoding="utf-8") as f:
        tags = json.load(f)["tags"]
    with open(TYPE_CHART_PATH, encoding="utf-8") as f:
        tc = json.load(f)
    return tags, tc["matrix"], tc["types"], tc["type_names_vi"]


def calc_mult(matrix, atk_type, def_types):
    if not atk_type or atk_type not in matrix:
        return 1.0
    m = 1.0
    for dt in def_types:
        if dt in matrix[atk_type]:
            m *= matrix[atk_type][dt]
    return m


def gimmick_bonus(g):
    if not g or g == "None":
        return 0
    gl = g.lower()
    if any(k in gl for k in ["gigantamax", "dynamax", "mega evolution", "z-move", "double move"]):
        return 18
    if any(k in gl for k in ["tag move", "chain"]):
        return 12
    return 5


def recommend_counters(tags, matrix, boss_types, boss_move_type=None, exclude_code=None, season_filter=None, top_n=10):
    results = []
    for cand in tags:
        if exclude_code and cand["code"] == exclude_code:
            continue
        if season_filter and season_filter.lower() not in cand["season"].lower():
            continue
        off_m = calc_mult(matrix, cand["move_type"], boss_types)
        if off_m < 2.0:
            continue
        def_m = calc_mult(matrix, boss_move_type, cand["types"]) if boss_move_type else 1.0

        s = cand["stats"]
        pe = s["poke_energy"] or 100
        atk_stat = max(s["atk"] or 0, s["sp_atk"] or 0)
        bulk_stat = (s["hp"] or 0) + ((s["def"] or 0) + (s["sp_def"] or 0)) * 0.5
        spd_stat = s["speed"] or 0

        off_score = 180 if off_m >= 4.0 else 100
        if def_m == 0.0:
            def_score = 55
        elif def_m <= 0.25:
            def_score = 45
        elif def_m <= 0.5:
            def_score = 30
        elif def_m == 1.0:
            def_score = 0
        elif def_m == 2.0:
            def_score = -45
        else:
            def_score = -80

        score = round(
            off_score
            + def_score
            + pe * 0.65
            + atk_stat * 0.25
            + bulk_stat * 0.10
            + spd_stat * 0.08
            + gimmick_bonus(cand["special_mechanic"]),
            1,
        )
        results.append((score, off_m, def_m, cand))

    results.sort(key=lambda x: (-x[0], 0 if not x[3]["code"].startswith(("L-", "P-")) else 1, -(x[3]["stats"]["poke_energy"] or 0)))
    deduped = []
    seen = set()
    for score, off_m, def_m, cand in results:
        sig = (cand["name"], cand["move_name"], cand["stats"]["poke_energy"])
        if sig in seen:
            continue
        seen.add(sig)
        deduped.append((score, off_m, def_m, cand))
        if len(deduped) >= top_n:
            break
    return deduped


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")

    parser = argparse.ArgumentParser(description="Pokémon Mezastar (English) Boss Counter Advisor")
    parser.add_argument("query", nargs="?", default="2-3-001", help="Boss tag code (e.g. 2-3-001) or Pokémon name (e.g. Rayquaza)")
    parser.add_argument("--season", default=None, help="Filter counter tags by season name (e.g. 'Galaxy Version 3')")
    parser.add_argument("--types", nargs="+", default=None, help="Custom defending types (e.g. --types Dragon Flying)")
    parser.add_argument("--boss-move-type", default=None, help="Custom boss move type (e.g. Flying)")
    parser.add_argument("--top", type=int, default=6, help="Number of recommended counters to display")
    args = parser.parse_args()

    tags, matrix, all_types, vi_names = load_data()

    if args.types:
        boss_types = [t.title() for t in args.types]
        boss_move_type = args.boss_move_type.title() if args.boss_move_type else None
        boss_label = f"Custom Boss ({' / '.join(boss_types)})"
        exclude_code = None
    else:
        q = args.query.strip().lower()
        matches = [t for t in tags if t["code"].lower() == q]
        if not matches:
            matches = [t for t in tags if q in t["name"].lower()]
            # Prefer 6★ Superstar tags if searching by name
            matches.sort(key=lambda t: (-(t["stars"] or 0), -(t["stats"]["poke_energy"] or 0)))
        if not matches:
            print(f"Không tìm thấy thẻ nào khớp với '{args.query}'.")
            sys.exit(1)
        boss = matches[0]
        boss_types = boss["types"]
        boss_move_type = boss["move_type"]
        form_str = f" ({boss['form']})" if boss["form"] else ""
        boss_label = f"[{boss['code']}] {boss['name']}{form_str} — {boss['grade_category']} ({boss['season']})"
        exclude_code = boss["code"]
        print(f"=== BOSS MỤC TIÊU: {boss_label} ===")
        print(f"Hệ phòng thủ : {' / '.join(f'{t} ({vi_names[t]})' for t in boss_types)}")
        print(f"Chiêu của Boss: {boss['move_name']} [{boss_move_type}] | PE: {boss['stats']['poke_energy']}")

    w4 = [t for t in all_types if calc_mult(matrix, t, boss_types) == 4.0]
    w2 = [t for t in all_types if calc_mult(matrix, t, boss_types) == 2.0]
    im = [t for t in all_types if calc_mult(matrix, t, boss_types) == 0.0]
    print(f"Điểm yếu x4  : {', '.join(w4) if w4 else 'Không có'}")
    print(f"Điểm yếu x2  : {', '.join(w2) if w2 else 'Không có'}")
    if im:
        print(f"Miễn nhiễm x0: {', '.join(im)}")
    print("-" * 78)

    recs = recommend_counters(
        tags, matrix, boss_types,
        boss_move_type=boss_move_type,
        exclude_code=exclude_code,
        season_filter=args.season,
        top_n=args.top,
    )
    print(f"TOP {len(recs)} THẺ KHẮC CHẾ KHUYÊN DÙNG" + (f" (Lọc mùa: {args.season})" if args.season else "") + ":")
    for idx, (score, off_m, def_m, c) in enumerate(recs, start=1):
        s = c["stats"]
        def_note = f"Boss đánh vào x{def_m:g}"
        print(
            f"  #{idx}. [{c['code']}] {c['name']} ({c['grade_category']}, {c['season']})\n"
            f"      Hệ: {'/'.join(c['types'])} | Chiêu: {c['move_name']} [{c['move_type']} -> x{off_m:g}] | {def_note}\n"
            f"      PE: {s['poke_energy']} | HP {s['hp']} / ATK {s['atk']} / SP.A {s['sp_atk']} / SPD {s['speed']} | Cơ chế: {c['special_mechanic']} | Điểm: {score}"
        )


if __name__ == "__main__":
    main()
