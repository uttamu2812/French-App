#!/usr/bin/env python3
"""Generate the self-contained Claude candidate from the modular static app.

No dependencies beyond Python 3. Run --check to detect stale generated files.
The order of modules is deliberate: the bundle flattens selected modules into
one ES module, so new imports/exports or top-level names may need adjustments.
"""
from pathlib import Path
import argparse
import json
import re

ROOT = Path(__file__).resolve().parents[1]
MODULES = [
    "modules/everyday-qa-data.js", "modules/question-audio.js",
    "modules/sentence-lab.js", "modules/weak.js", "modules/adaptive.js",
    "modules/cognate-data.js", "modules/homophone-data.js", "modules/similar-sound-data.js", "modules/expression-data.js", "modules/important-vocabulary.js", "modules/vocabulary-lab.js", "modules/mastery.js", "studio.js", "modules/dictionary.js",
    "modules/foundations-data.js", "modules/foundations.js", "modules/quick-guide.js",
    "modules/partner-voice.js", "modules/partner.js", "modules/level-path.js", "modules/guided.js", "modules/reading.js", "modules/exam-speaking-data.js", "modules/exam-speaking.js", "modules/basics-expansion.js", "modules/basics-replies.js", "modules/basics-data.js", "modules/basics-question-styles.js", "modules/basics.js", "modules/question-data.js", "modules/question-conversation-data.js", "modules/ai-questions.js", "modules/question-formation-data.js", "modules/question-formation.js", "modules/questions.js", "modules/academy-data.js", "modules/academy.js",
]

def read(path):
    return (ROOT / path).read_text(encoding="utf-8")

def replace_once(text, old, new):
    if text.count(old) != 1:
        raise ValueError(f"Expected one occurrence of {old[:70]!r}; update the build script.")
    return text.replace(old, new, 1)

def sub_once(pattern, replacement, text):
    result, count = re.subn(pattern, lambda _: replacement, text, flags=re.S)
    if count != 1:
        raise ValueError(f"Expected one match for {pattern!r}, got {count}; update the build script.")
    return result

def strip_imports(text):
    return re.sub(r"^import .*?;\s*", "", text, flags=re.M)

def flatten(text):
    return (strip_imports(text).replace("export async function ", "async function ")
            .replace("export function ", "function ").replace("export const ", "const "))

def build():
    shell = read("index.html")
    style = read("styles.css")
    html = replace_once(shell, '<link rel="stylesheet" href="styles.css">', "<style>\n"+style+"\n</style>")
    html = replace_once(html, '<link rel="manifest" href="manifest.webmanifest">', "")
    workbook = replace_once(read("saison-practice.html"), '<link rel="stylesheet" href="styles.css">', "<style>"+style+"</style>")
    workbook = replace_once(workbook, '<script src="modules/workbook.js"></script>', '<script>\n'+read("modules/workbook.js")+'\n</script>')
    workbook = sub_once(r'<script type="module">\s*if\(parent===window\).*?</script>', "", workbook)
    data = {
        "content": json.loads(read("data/content.json")),
        "exercises": json.loads(read("data/a1plus_exercises.json")),
        "dictionary": json.loads(read("data/dictionary.json")),
        "reading": json.loads(read("data/reading.json")),
        "workbook": workbook,
    }
    payloads = []
    for key, value in data.items():
        payload = json.dumps(value, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
        payloads.append(f'<script type="application/json" id="bundle-{key}">\n{payload}\n</script>')
    # Keep the Basics reply focus in sync with the canonical vocabulary, offline.
    reply_fields = ("id", "fr", "en", "replyHint", "replyNote", "replyAliases", "replyOrder")
    replies = [{k: v[k] for k in reply_fields if k in v}
               for v in data["content"]["vocabulary"] if v.get("everydayReply")]
    replies.sort(key=lambda v: v["replyOrder"])
    reply_path = "modules/basics-replies.js"
    reply_module = "// Generated from data/content.json by scripts/build_artifact.py; do not edit.\nexport const BASIC_REPLY_ROWS = " + json.dumps(replies, ensure_ascii=False, indent=2) + ";\n"
    js = "\n".join(flatten(reply_module if name == reply_path else read(name)) for name in MODULES)
    app = strip_imports(read("app.js"))
    app = sub_once(r'const response=await fetch\("data/content.json"\);.*?CONTENT=await response.json\(\);', 'CONTENT=JSON.parse(document.getElementById("bundle-content").textContent);', app)
    app = sub_once(r'const exerciseResponse=await fetch\("data/a1plus_exercises.json"\);\s*if\(exerciseResponse.ok\)EX=await exerciseResponse.json\(\);', 'EX=JSON.parse(document.getElementById("bundle-exercises").textContent);', app)
    app = replace_once(app, 'const r=await fetch("data/dictionary.json");if(r.ok)CONTENT.dictionary=await r.json()', 'CONTENT.dictionary=JSON.parse(document.getElementById("bundle-dictionary").textContent)')
    app = replace_once(app, 'let READING_DATA=null;try{const readingResponse=await fetch("data/reading.json");if(readingResponse.ok)READING_DATA=await readingResponse.json()}catch{}', 'const READING_DATA=JSON.parse(document.getElementById("bundle-reading").textContent);')
    app = replace_once(app, 'practiceFrame.src="saison-practice.html"', 'practiceFrame.srcdoc=JSON.parse(document.getElementById("bundle-workbook").textContent)')
    app = sub_once(r'if\("serviceWorker" in navigator.*?;\n', "", app)
    js = js + "\n" + app
    if re.search(r"^\s*(?:import\s|export\s)", js, re.M):
        raise ValueError("Unsupported module syntax in standalone bundle. Update flattening.")
    html = replace_once(html, '<script type="module" src="app.js"></script>', "\n".join(payloads) + '\n<script type="module">\n' + js + "\n</script>")
    return {reply_path: reply_module, "parlons.html": shell, "Parlons_Claude_Artifact.html": html}

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Check generated output without modifying files.")
    args = parser.parse_args()
    outputs = build()
    stale = []
    for name, value in outputs.items():
        path = ROOT / name
        if args.check:
            if not path.exists() or path.read_bytes() != value.encode("utf-8"):
                stale.append(name)
        else:
            path.write_bytes(value.encode("utf-8"))
            print(f"Generated {name}")
    if stale:
        raise SystemExit("Generated files are stale: " + ", ".join(stale) + ". Run python3 scripts/build_artifact.py.")
    if args.check:
        print("Generated HTML matches canonical source.")
