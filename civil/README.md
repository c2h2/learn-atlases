# Civil Engineering & Architecture Atlas · 土木工程与建筑学图谱

A bilingual introduction to reading, analysing and adapting the built environment. The full route begins with a copied plan and ends with a one-page proposal for converting a fictional market hall. Shorter paths focus on architecture and light, structural load paths, or urban water and transport.

The seven areas span four stages and ten courses. Each language has 30 chapters, 30 interactive drawings, 120 worked examples, 240 solved exercises, 30 quick checks and 30 dated events. Drawing, equilibrium and measurement lead into a studio where students compare floor area, emissions and an opening date.

## Start locally

From the repository root, serve the atlas with PHP and build the local KaTeX and page caches using Node and PHP.

```sh
cd civil
bash tools/build.sh
php -S 127.0.0.1:8813
```

Open [English](http://127.0.0.1:8813/?lang=en) or [简体中文](http://127.0.0.1:8813/?lang=zh). Try the [market plan](http://127.0.0.1:8813/lesson.php?c=reuse&l=mass) with a wing 8 m wide and two storeys. Change the width to 4 m and the height to four storeys. The same total floor area now occupies less ground. Sketch a stair and a usable room to see why the area comparison leaves an important question open.

## Authored files

- `content/en/<course>/course.json` contains prerequisites, chapter keys, outcomes, a short history and reading links. The matching `content/zh/<course>/course.json` supplies Chinese text in the same order.
- `content/{en,zh}/<course>/<chapter>.md` contains the paired lessons. Keep the same chapter identifiers, exercise order, answers and widget settings in both languages.
- `assets/js/widgets/civil.js` draws the original figures. `data/widgets-local.json` defines the bilingual Lab catalogue. Source changes go here before regenerating `data/widgets.json`.
- `../tools/atlas-specs/civil.json` controls site prose, navigation, paths, level names, terminology and the selected figure keys. The generator preserves existing course files, so keep course metadata and the spec in sync.

Use [the writing guide](tools/CONTENT_GUIDE.md) and [the figure guide](tools/WIDGET_GUIDE.md) for chapter conventions and test cases. The [Chinese notes](tools/TRANSLATION_GUIDE_ZH.md) cover terminology and paired content.

## Regenerate and check

Run these from the repository root after changes to the spec, Lab catalogue or shared engine. Direct changes to generated templates can be replaced on the next refresh.

```sh
python3 tools/mkatlas.py tools/atlas-specs/civil.json
cd civil
bash tools/check.sh rain reuse
bash tools/build.sh
php tools/check.php --strict
php tools/i18n_keys.php --missing
```

For the browser check, start a local server in a separate shell. The checker expects Puppeteer Core and Chromium as described in `tools/labcheck.js`. A local installation of the main site can use the checker's default URL. For the standalone server above, set the base explicitly.

```sh
export MATHS_BASE=http://127.0.0.1:8813/
node tools/labcheck.js
node tools/labcheck.js --zh --dark
node tools/labcheck.js --lessons
node tools/labcheck.js --lessons --zh --dark
```

## Scope

The examples use ideal models and hypothetical inputs. Historical references identify actual buildings and publications. Sketch dimensions and classroom factors are independent of those historical records unless expressly sourced. A model result cannot establish structural adequacy, accessibility, drainage capacity, compliance, environmental performance or permission to open a building. Real projects require local evidence, qualified review and applicable regulations.

本图谱用于教学。历史实例有据可查，练习中的尺寸、荷载和排放因子等除明确注明出处外均为假设值。模型结果不能用于判定实际工程的安全性或合规性。
