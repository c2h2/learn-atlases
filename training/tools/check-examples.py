#!/usr/bin/env python3
"""Run the reviewed local chapter examples individually and as two notebooks.

Run package-examples.py first. By default the check leaves the repository alone.
After reviewing changes, use --record to refresh the published sample output.
"""
import argparse
import contextlib
import io
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parents[1]
ARCHIVE = ROOT / "harbour/examples.zip"
RESULTS = ROOT / "data/example-runs.json"
LANGS = ("en", "zh")
FENCE = re.compile(r"^\x60{3}python\n(.+?)^\x60{3}\n", re.M | re.S)


def validate_sources(path):
    """Only execute code that matches the reviewed local lessons and model."""
    for f in ("harbour.py", "measurements.json"):
        if (path / f).read_bytes() != (ROOT / "harbour" / f).read_bytes():
            raise ValueError("Outdated project dependency: " + f)
    programs = {}
    for file in sorted(path.glob("[0-9][0-9]-*.py")):
        _, _, course, slug = file.stem.split("-", 3)
        source = file.read_text(encoding="utf-8")
        for lang in LANGS:
            chapter = ROOT / "content" / lang / course / (slug + ".md")
            if FENCE.findall(chapter.read_text(encoding="utf-8")) != [source]:
                raise ValueError(f"Code differs from {chapter}")
        programs[course + "/" + slug] = dict(file=file.name, source=source)
    if len(programs) != 75:
        raise ValueError(f"Expected 75 programs, found {len(programs)}")
    return programs


def execute(path, programs, jupyter):
    os.chdir(path)
    os.environ["OPENBLAS_NUM_THREADS"] = "1"
    sys.path.insert(0, str(path))
    sys.dont_write_bytecode = True
    for row in programs.values():
        result = subprocess.run([sys.executable, "-B", row["file"]], capture_output=True,
                                encoding="utf-8", timeout=90, check=True)
        if not result.stdout.strip():
            raise ValueError("Example gave no output: " + row["file"])
        row["output"] = result.stdout.rstrip()
    print(f"{len(programs)} scripts ran in individual Python processes")
    for lang in LANGS:
        file = path / f"training-{lang}.ipynb"
        book = json.loads(file.read_text(encoding="utf-8"))
        code = [cell for cell in book["cells"] if cell["cell_type"] == "code"]
        env = {"__name__": "__main__"}
        for row, cell in zip(programs.values(), code, strict=True):
            if "".join(cell["source"]) != row["source"]:
                raise ValueError(f"{file} differs from {row['file']}")
            stream = io.StringIO()
            with contextlib.redirect_stdout(stream):
                exec(compile(row["source"], row["file"], "exec"), env)
            if stream.getvalue().rstrip() != row["output"]:
                raise ValueError(f"Cell output depends on earlier cells: {row['file']}")
        print(file.name, "matched all individual results")
        if jupyter:
            import nbclient
            import nbformat
            doc = nbformat.read(file, as_version=4)
            nbformat.validate(doc)
            run = nbclient.NotebookClient(doc, timeout=90, kernel_name="python3").execute(cwd=str(path))
            executed = [c for c in run.cells if c.cell_type == "code"]
            for row, cell in zip(programs.values(), executed, strict=True):
                output = "".join(o.text for o in cell.outputs if o.output_type == "stream" and o.name == "stdout")
                if output.rstrip() != row["output"]:
                    raise ValueError("Jupyter output differs for " + row["file"])
            print(file.name, "also matched in a live Jupyter kernel")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--record", action="store_true", help="Publish the measured output beside the code")
    parser.add_argument("--jupyter", action="store_true", help="Also run both notebooks with nbclient and ipykernel")
    args = parser.parse_args()
    if not __debug__:
        parser.error("Enable Python assertions for these examples.")
    original = Path.cwd()
    with tempfile.TemporaryDirectory(prefix="training-check-") as temp:
        folder = Path(temp) / "training-examples"
        with zipfile.ZipFile(ARCHIVE) as archive:
            archive.extractall(temp)
        programs = validate_sources(folder)
        try:
            execute(folder, programs, args.jupyter)
        finally:
            os.chdir(original)
    if args.record:
        tmp = RESULTS.with_suffix(".tmp")
        tmp.write_text(json.dumps(programs, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        tmp.replace(RESULTS)
        print("Updated", RESULTS)
    else:
        if not RESULTS.is_file():
            raise ValueError("Missing sample output. Review the examples and run with --record.")
        published = json.loads(RESULTS.read_text(encoding="utf-8"))
        changed = [key for key in sorted(published.keys() | programs.keys())
                   if published.get(key) != programs.get(key)]
        if changed:
            raise ValueError("Published example or output differs for " + ", ".join(changed) +
                             ". Review the differences before updating with --record.")
        print("All filenames, sources and measured outputs match the published edition")


if __name__ == "__main__":
    main()

