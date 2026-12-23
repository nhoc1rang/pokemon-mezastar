"""Syncs JSON datasets into offline-safe JS data files under js/data/.

Usage:
    python sync_data_js.py

Note: This script ONLY updates js/data/*.js so that index.html, css/styles.css,
and all application logic modules in js/*.js can be edited directly without
ever being overwritten.
"""
import json
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_JS_DIR = os.path.join(BASE_DIR, "js", "data")
os.makedirs(DATA_JS_DIR, exist_ok=True)


def write_js_global(json_filename, prop_name, out_js_filename, extract_key=None):
    src_path = os.path.join(BASE_DIR, json_filename)
    with open(src_path, encoding="utf-8") as f:
        payload = json.load(f)
    if extract_key is not None:
        payload = payload[extract_key]

    out_path = os.path.join(DATA_JS_DIR, out_js_filename)
    header = (
        f"// Auto-synced from {json_filename} — safe to load offline via file:/// without CORS\n"
        f"window.MEZASTAR_DATA = window.MEZASTAR_DATA || {{}};\n"
        f"window.MEZASTAR_DATA.{prop_name} = "
    )
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(header)
        json.dump(payload, f, ensure_ascii=False, indent=2)
        f.write(";\n")
    print(f"Wrote {out_path} ({os.path.getsize(out_path):,} bytes)")


def main():
    write_js_global("mezastar_en_all.json", "TAGS", "tags-data.js", extract_key="tags")
    write_js_global("type_chart.json", "TYPE_CHART", "type-chart-data.js")
    write_js_global("trainer_and_tag_battles.json", "BATTLES", "battles-data.js")


if __name__ == "__main__":
    main()
