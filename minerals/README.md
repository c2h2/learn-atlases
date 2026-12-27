# Minerals, Rocks & Gemstones Atlas · 矿物、岩石与宝石图谱

The atlas follows a specimen from its first description to a museum label. A full route and five shorter paths cover mineral identification, crystallography, mineral chemistry, petrology, gemmology and field records. Each path points to existing chapters so a change to a lesson appears everywhere it is taught.

The English and Simplified Chinese editions each contain 15 courses, 75 illustrated lessons, 300 worked examples, 600 solved exercises, 75 quizzes, 243 indexed definitions and principles, 50 dated events and 86 course reading entries. Every lesson includes an adjustable SVG experiment. The 75 experiments use local code, with no images or data downloaded to run them.

## Start locally

With PHP and Node installed, run these commands from the repository root.

```sh
cd minerals
bash tools/build.sh
php -S 127.0.0.1:8813
```

Open [English](http://127.0.0.1:8813/?lang=en) or [简体中文](http://127.0.0.1:8813/?lang=zh). To try an experiment, open [the museum diffraction case](http://127.0.0.1:8813/lesson.php?c=museum&l=curator&lang=en). Choose slip 3, window 1 and a tolerance of 6. A single line matches both candidate phases. Use Compare to save that reading, then widen the window to 3. Seven lines are now visible. Four match each candidate, including one shared line. The preceding catalogue lesson explains why the provenance of this slip remains uncertain.

## Make a museum label

Open [the specimen desk](http://127.0.0.1:8813/workshop.php?lang=en) from the atlas home page or any lesson in the museum course. Its six virtual objects cover crystal faces, optical doubling, a mineral point count, extinction in a thin section, an assembled gemstone and an incomplete diffraction archive.

1. Choose an object. Move the slider and use **Pin this view to label** to keep an illustration. Further slider changes leave the pinned view untouched.
2. Cite at least two records tied to this object. Choose a name or leave it open. Select a statement and write a note about the limits of the evidence.
3. Choose **Check my label**. The comparison shows where each record supports, contradicts or fails to distinguish candidates. A detached record can be useful background even when it cannot support the label. Revise the choices and check again.
4. Print one label or download an HTML label or catalogue. The catalogue includes both drafts and checked labels. Open the file offline to see its diagrams, citations and notes. External reading links need a connection. The downloads are snapshots. The editable copy remains in this browser when local storage is available.

Try [A-706](http://127.0.0.1:8813/workshop.php?lang=en&case=A-706). Change the tolerance from 6 to 4 and pin that trial. Return to 6 to compare the record with the illustration. Which spacing stopped fitting at 4? Can the old archive justify this narrower interval? The check covers the citations, name and statement. It leaves free text and the trial illustration ungraded. The comparison symbols are qualitative.

Selections follow the language switch. Notes remain in their original language and appear in downloaded files. Keep private information out of shared copies. Each specimen saves separately. Two tabs in the same browser profile can work on different objects, and the catalogue picks up both sets of changes. If both tabs edit the same object, the last save for that object wins. **Reset this case** asks for confirmation and clears the current draft across those tabs.

Opening a case reads its draft without saving. If storage is blocked or full, changes stay in the current tab. Download the label or catalogue before navigating away, switching language or reloading. A reset under these conditions also applies only to that tab.

## Scope

The experiments use virtual specimens, synthetic records and explicitly labelled idealisations. Reference properties and selected measured spacings have sources in the lesson or the associated course readings. Colours are illustrative. A match to a simplified property table cannot certify a mineral, identify a treatment, establish an origin, value a gemstone or determine whether an object is safe to handle. Exercises can be completed entirely on screen. Leave the assessment, handling and care of real objects to qualified staff.

## Editing

- The atlas settings, site wording, routes, course order and list of widget types are in `../tools/atlas-specs/minerals.json`.
- Course metadata lives in `content/en/<course>/course.json`. Its Chinese counterpart provides translated titles, descriptions, outcomes, time lines and readings in the same order. Keep both aligned with the spec because a generator refresh preserves existing course files.
- Lessons are in `content/{en,zh}/<course>/<chapter>.md`. Use the same chapter key, example and exercise order, numeric checks, quiz key, cross-links and widget parameter values in both versions. The cross-link form is `[[course/chapter]]`.
- Each lesson needs at least two definitions and a principle with reasoning, a worked series of four examples, an experiment with a prediction, a sourced history sidebar, a quiz with feedback, an explicit limitation, a four-point summary and eight solved exercises. Supply hints on the two most advanced exercises. Give the expected unit and rounding rule when an exercise accepts a numeric answer.
- The original diagrams are editable in `assets/js/widgets/minerals.js`. Each renderer reads controls and writes metrics using the shared SVG drawing helpers. `data/widgets-local.json` holds the editable bilingual keys, group, units, slider limits, starting values and examples. Keep the renderer key identical to the lesson slug. The generator creates `data/widgets.json` from the selected definitions.
- The optional `workshop` entry in the spec adds links to `workshop.php`. The six case files, source links, slider prompts and evidence rules live in `assets/js/specimen-cases.js`. In each entry the three positions in `fit` correspond to the proposed names. The symbols `+`, `-`, `.` and `x` mean consistent, conflicting, inconclusive and unlinked. Each string in `routes` names a sufficient combination of records, subject to the two-record minimum and exclusion of unlinked records. Only the supported statement omits a corrective explanation. Keep candidate order and accession numbers stable for saved drafts.
- Edit workshop illustrations in `assets/js/specimen-views.js`. The desk layout is in `assets/css/workshop.css`. `assets/js/workshop.js` owns the comparison table, local drafts, export and shared print style. Each draft uses `minerals-specimen-desk-v2:<accession>`. An untouched case can still read its entry in the older `minerals-specimen-desk-v1` catalogue. A reset writes a blank record for that accession so the older draft stays superseded. Bump the storage version if the meaning of a saved selection changes. To extend the collection add a browser fixture for both sufficient and insufficient evidence.
- When adding evidence, link a public museum, geological survey, laboratory, reference entry or paper. Label simulated measurements clearly. For a historical date, distinguish the event, description and publication. Keep all physical tasks virtual.

## Regenerate and validate

Run from the repository root after updating shared engine settings, the catalogue or the atlas spec. The generator refreshes templates and shared assets. Authored Markdown, existing course metadata, the local catalogue and the subject renderer are retained.

```sh
python3 tools/mkatlas.py tools/atlas-specs/minerals.json
cd minerals
node --check assets/js/widgets/minerals.js
bash tools/check.sh field museum
bash tools/build.sh
php tools/check.php --strict
php tools/i18n_keys.php --missing
```

To test the browser with Puppeteer Core and Chromium, start the local server in a separate shell. See `tools/labcheck.js` for the browser and package paths. From this directory run the following checks.

```sh
export MATHS_BASE=http://127.0.0.1:8813/
node tools/labcheck.js
node tools/labcheck.js --zh --dark
node tools/labcheck.js --lessons
node tools/labcheck.js --lessons --zh --dark
node tools/check-specimens.js
```

The desk check exercises every slider position in English on desktop and in Chinese on a narrow dark screen. It checks alternative evidence, invalidated drafts, language changes, printing and offline downloads. Two tabs verify independent saves, catalogue updates, delayed storage notifications, legacy drafts and reset. Separate tests cover blocked storage and a full quota. Temporary files are created in a private test directory and removed on exit.

On narrow screens check labels at both ends of each slider, save a comparison and reset to the starting state. For a split-axis test use [the bed thickness experiment](http://127.0.0.1:8813/lab.php?w=width&lang=en). A 100 m level traverse at 60° from strike and 30° true dip should give a width of about 86.60 m and a thickness near 43.30 m. Swap the angles. Only the width should change.

## 中文维护提示

从图谱首页或博物馆课程的任一课可进入[标本工作台](http://127.0.0.1:8813/workshop.php?lang=zh)。六件虚拟藏品分别展示晶面条纹、双像、矿物点计数、薄片消光、宝石拼合和衍射档案。调好滑块后可把当前视图附在展签上，再继续探索。请至少引用两条编号可核实的记录，选择名称和证据所能支持的表述。也可以暂不定名。核对后，逐项比较各条记录与候选名称的关系。符号表示定性判断，附图和自由笔记不参与评分。

试试[A-706](http://127.0.0.1:8813/workshop.php?lang=zh&case=A-706)。把允差从6调到4，附图后再恢复为6。比较试设区间与存档允差，想想旧记录是否支持更窄的区间。可打印展签，或下载含草稿、已核对展签和笔记的图文目录。HTML文件可离线浏览，外部参考资料需联网打开。可编辑的记录保存在本机浏览器里，切换语言时笔记保留原文。

各件标本的草稿分别保存。打开案例只读取已有记录。同一浏览器配置下，可在不同标签页编辑不同标本，下载的目录会汇总各页的更改。若同时编辑同一件标本，以最后保存的版本为准。重置须确认，且会同步清空其他标签页中该件标本的草稿。若浏览器禁止本地存储或存储空间已满，更改和重置只在当前标签页临时有效。离开、切换语言或刷新前请先下载。

每课都有中英两版。请保持章节标识符、例题和习题顺序、答案、交叉链接、图示参数与单位一致。中文尽量使用通行的矿物学、岩石学和宝石学术语，区分观察结果、模型假定和鉴定意见。虚拟标本及模拟记录用于屏幕练习，不能据此决定实物的操作安全性、真伪、产地或价值。

修改图示时请同时核对浅色和深色主题，逐项改变滑块，试用对比、重置和从课程进入实验室的链接。更新课程阅读材料时，请保留原作者与直接链接，并在两版中说明读者可以查证的内容。
