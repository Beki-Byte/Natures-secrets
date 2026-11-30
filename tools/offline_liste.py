# Schreibt die Liste aller Dateien für den Offline-Speicher in sw.js (Abschnitt zwischen den Markierungen)
# und erhöht die Cache-Version, sobald sich eine Datei geändert hat.
import hashlib, json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
dateien = ["./", "index.html", "manifest.webmanifest"]
for ordner in ["css", "js", "data", "img"]:
    for wurzel, _, namen in os.walk(ordner):
        for n in sorted(namen):
            if n.endswith((".json", ".LICENSE")) and ordner == "data" or n.endswith(".LICENSE"):
                continue
            dateien.append(os.path.join(wurzel, n).replace(os.sep, "/"))
h = hashlib.sha1()
for d in dateien[1:]:
    with open(d, "rb") as f:
        h.update(d.encode()); h.update(f.read())
version = h.hexdigest()[:10]
sw = open("sw.js", encoding="utf-8").read()
sw = re.sub(r"/\*DATEIEN\*/.*?/\*ENDE\*/", "/*DATEIEN*/" + json.dumps(dateien, ensure_ascii=False) + "/*ENDE*/", sw, flags=re.S)
sw = re.sub(r'const VERSION = "[^"]*";', f'const VERSION = "{version}";', sw)
open("sw.js", "w", encoding="utf-8").write(sw)
print(len(dateien), "Dateien, Version", version)
