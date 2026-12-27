#!/usr/bin/env python3
"""Package the offline source and assign only relevant measurements to each Lab.

After changing the model, rerun record.py and the cross-check first. Run
mkatlas.py with the training specification afterwards to publish the Lab data.
"""
import json
from pathlib import Path
import zipfile

root = Path(__file__).resolve().parents[1]
folder = root / "harbour"
source = root / "data/widgets-local.json"
widgets = json.loads(source.read_text(encoding="utf-8"))
measurements = json.loads((folder / "measurements.json").read_text(encoding="utf-8"))

for key, entries in {"forward": ["attention"], "overfit": ["full", "small"],
                     "ablate": ["probabilities"], "report": ["test"]}.items():
    results = {k: measurements[k] for k in entries}
    if key == "overfit":
        # The Lab uses aggregate values. The workshop computes its own row losses.
        for curve in results.values():
            for observation in curve:
                for split in ("train", "valid"):
                    observation[split].pop("position", None)
    widgets["types"][key]["results"] = results
source.write_text(json.dumps(widgets, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

# A fixed file list prevents bundling local caches, logs, or extra checkpoints.
with zipfile.ZipFile(folder / "harbour.zip", "w") as archive:
    for name in ("README.md", "harbour.py", "record.py", "test_harbour.py", "measurements.json"):
        info = zipfile.ZipInfo("harbour/" + name, (2026, 1, 1, 0, 0, 0))
        info.external_attr = 0o100644 << 16
        archive.writestr(info, (folder / name).read_bytes(), compress_type=zipfile.ZIP_DEFLATED)
