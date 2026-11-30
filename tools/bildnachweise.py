# Erzeugt data/bildnachweise.js aus data/bildnachweise.json (Wikimedia-Commons-Lizenzangaben)
import json
d = json.load(open("data/bildnachweise.json", encoding="utf-8"))
open("data/bildnachweise.js", "w", encoding="utf-8").write("/* automatisch erzeugt aus bildnachweise.json */\nwindow.BILDER = " + json.dumps(d, ensure_ascii=False, indent=1) + ";\n")
print(len(d), "Bildnachweise")
