# School Coding Atlas

Programming and computing from Year 1 to the end of school (ages 5–18), in English and Simplified
Chinese: 36 courses and 281 chapters in four stages (ages 5–7, 7–11, 11–14, 14–18) and seven
areas — algorithms and logic, programming (floor robots, blocks, Scratch, turtle graphics, Python,
object-oriented programming), data and information, computers and networks, making things (games,
gadgets, web pages, projects), artificial intelligence, and digital citizenship.

It is generated from the Maths Atlas engine by `tools/mkatlas.py` with `tools/atlas-specs/coding.json`.
Status: skeleton — the curriculum is mapped out and the lessons are being written.

```sh
cd coding
php -S localhost:8000
bash tools/check.sh            # or: php tools/check.php --lang=en
```

Guides: [tools/CONTENT_GUIDE.md](tools/CONTENT_GUIDE.md) (lessons),
[tools/TRANSLATION_GUIDE_ZH.md](tools/TRANSLATION_GUIDE_ZH.md) (Chinese),
[tools/WIDGET_GUIDE.md](tools/WIDGET_GUIDE.md) (figures for this atlas).
