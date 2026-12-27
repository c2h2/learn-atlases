#!/usr/bin/env python3
"""Extract identical Python blocks from both editions and publish offline notebooks.

This builds the archive without executing chapter code. Check the archive with
the test procedure in the atlas README after reviewing the extracted sources.
"""
import argparse
import json
from pathlib import Path
import re
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
HOME = "https://f.g77k.com/a/training/"
LANGS = ["en", "zh"]
FORMAT = re.compile(
    r"^::: application (?P<heading>[^\n]+)\n"
    r"(?P<prompt>[^\n]+)\n:::\n\n"
    r"^\x60{3}python\n(?P<code>.+?)^\x60{3}\n\n"
    r"(?P<after>[^\n]+)\n", flags=re.M | re.S,
)
INTRO = dict(
    en="""# LLM Training Atlas · Python laboratory

Use Python 3.10 or later with NumPy. Extract the entire folder and start the notebook there. The small experiments run on your CPU. Each cell imports its own dependencies. Some use the included Harbour report model and measurements. All inputs are synthetic or specified in the lesson. Run once with the original values to check the assertions before trying a variation.

Each lesson title links to its full worked examples, interactive experiment and exercises. The code and instructions work offline.""",
    zh="""# 大语言模型训练图谱 · Python 实验集

使用 Python 3.10 或更新版本与 NumPy。完整解压目录后在其中启动笔记本。所有小实验均在 CPU 上运行，各单元格自行导入依赖。部分实验使用附带的港口简报模型与测量值。输入均为模拟数据或课程给定的数值。改变参数之前，请先按原值运行一次，检查断言。

每章标题都链接到含例题、交互实验与习题的完整课程。代码和说明可离线使用。""",
)


def get_course(lang, course):
    return json.loads((ROOT / "content" / lang / course / "course.json").read_text(encoding="utf-8"))


def cells_for(lang, index, course, position, key):
    topic = get_course(lang, course)
    chapter = topic["chapters"][position]
    path = ROOT / "content" / lang / course / (key + ".md")
    if chapter.get("slug", key) != key:
        raise ValueError(f"Mismatched chapter in {path}")
    text = path.read_text(encoding="utf-8")
    pieces = list(FORMAT.finditer(text))
    if len(pieces) != 1 or text.count("\x60\x60\x60python\n") != 1:
        raise ValueError(f"Need one application, Python block and explanation in {path}")
    source = pieces[0].groupdict()
    code = source["code"]
    compile(code, str(path), "exec")
    url = f"{HOME}lesson.php?c={course}&l={key}&lang={lang}"
    lead = f"## {index:02} · {topic['title']}\n\n" if position == 0 else ""
    lead += f"### [{index:02}.{position + 1} {chapter['title']}]({url})\n\n"
    lead += f"{chapter['summary']}\n\n**{source['heading']}**\n\n{source['prompt']}"
    return [
        markdown(key + "-prompt", lead),
        dict(cell_type="code", id=key, metadata={}, execution_count=None,
             outputs=[], source=code.splitlines(keepends=True)),
        markdown(key + "-after", source["after"]),
    ]


def markdown(key, body):
    return dict(cell_type="markdown", id=key, metadata={}, source=body.splitlines(keepends=True))


def make_book(lang):
    return dict(nbformat=4, nbformat_minor=5, cells=[markdown("overview", INTRO[lang])],
                metadata=dict(kernelspec=dict(name="python3", display_name="Python 3", language="python"),
                              language_info=dict(name="python", file_extension=".py")))


def package(dest, partial):
    books = {lang: make_book(lang) for lang in LANGS}
    files = {}
    courses = sorted((json.loads(p.read_text(encoding="utf-8"))
                      for p in (ROOT / "content/en").glob("*/course.json")), key=lambda c: c["order"])
    for index, topic in enumerate(courses, 1):
        course = topic["slug"]
        for position, chapter in enumerate(topic["chapters"]):
            key = chapter["slug"]
            if partial and not (ROOT / "content/en" / course / (key + ".md")).is_file():
                continue
            code = {}
            for lang, book in books.items():
                additions = cells_for(lang, index, course, position, key)
                book["cells"].extend(additions)
                code[lang] = "".join(additions[1]["source"])
            if code["en"] != code["zh"]:
                raise ValueError(f"Different code in the two editions of {course}/{key}")
            name = f"{index:02d}-{position + 1}-{course}-{key}.py"
            files[name] = code["en"].encode("utf-8")
    count = len(files)
    if not partial and count != 75:
        raise ValueError(f"Expected 75 examples, found {count}")
    for lang, book in books.items():
        identifiers = [c["id"] for c in book["cells"]]
        if len(identifiers) != len(set(identifiers)):
            raise ValueError("Notebook cell IDs must be unique")
        files[f"training-{lang}.ipynb"] = (json.dumps(book, indent=1, ensure_ascii=False) + "\n").encode()
    for name in ["harbour.py", "measurements.json"]:
        files[name] = (ROOT / "harbour" / name).read_bytes()
    files["README.md"] = (INTRO["en"] + """

Open training-en.ipynb or training-zh.ipynb with a Jupyter Python kernel. Without Jupyter, run the numbered Python files individually, for example:

    python 01-1-start-target.py

Run the scripts from this folder. Use a normal Python session with assertions enabled. NumPy is the only external library used in the examples. The [companion kit](https://f.g77k.com/a/training/harbour/harbour.zip) includes the training script, data recorder and unit tests.

""" + INTRO["zh"] + """

使用 Jupyter 的 Python 内核打开 training-zh.ipynb 或 training-en.ipynb。如未使用 Jupyter，可在此目录单独运行带编号的 Python 文件，例如

    python 01-1-start-target.py

请使用默认开启断言的 Python 环境。示例只用到 NumPy 这一种外部库。[配套实验包](https://f.g77k.com/a/training/harbour/harbour.zip)还提供训练脚本、数据记录程序与单元测试。
""").encode()
    with ZipFile(dest, "w") as archive:
        for name, data in sorted(files.items()):
            info = ZipInfo("training-examples/" + name, (2026, 1, 1, 0, 0, 0))
            info.external_attr = 0o100644 << 16
            archive.writestr(info, data, compress_type=ZIP_DEFLATED)
    print(f"{count} examples · {len(books)} notebooks · {dest}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--preview", type=Path, help="Test already written chapters in a separate ZIP file")
    options = parser.parse_args()
    dest = ROOT / "harbour/examples.zip"
    if options.preview and options.preview.resolve() == dest:
        parser.error("choose a separate file for an incomplete preview")
    package(options.preview or dest, options.preview is not None)
