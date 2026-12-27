# Computer Vision & Image Processing Atlas · 计算机视觉与图像处理图谱

The atlas contains 15 courses at four levels across seven areas. All 75 chapters have matching English and Simplified Chinese editions. Each chapter includes an experiment, a derivation, four worked examples, a short quiz and eight solved exercises. The [map](map.php) shows prerequisites and the [timeline](timeline.php) connects historical developments to the courses. Every course provides a reading list.

## Experiments to start with

- [Count the parts](workshop.php) Build a detector on a synthetic tray. Inspect an error pixel, trace it back to a threshold and test the same detector on a second tray.
- [Where is the pixel?](lesson.php?c=pixels&l=raster) Locate a sample in a colour raster and work out its byte offset. Follow this with [mixing two greys](lab.php?w=linear). The arithmetic depends on what the sample represents.
- [Sampling a grating](lab.php?w=aliasing) Look for two frequencies with identical samples. Change the sampling rate while holding the grating fixed.
- [Touching objects](lesson.php?c=shapes&l=watershed) Explore how peak locations in a distance map can guide the separation of two discs.
- [Measuring depth](lesson.php?c=stereo&l=disparity) Triangulate a point and compare near and distant examples in the [uncertainty lab](lab.php?w=uncertainty).
- [What affects a score?](course.php?c=evaluation) Choose the independent unit for a train/test split, compare results under distribution shift and resample pairs of observations.

Use **Compare** to keep one result on screen while changing an input. **Reset** restores the starting controls.

## Workshop · 数清盘中的零件

Open [Count the parts](workshop.php?lang=en) or [数清盘中的零件](workshop.php?lang=zh). Start with seed 42. The camera produces one 384 × 240 colour frame. The initial mask scores 99.6% pixel precision, yet it counts 16 regions for 12 parts. Open **Explain the count** and locate four extra fragments. Change **Threshold** to Otsu. Which of the three pixel scores improves most?

1. Select **Errors**, then **Compare**. Move the divider between the original camera image and the current stage. Select a pixel or a legend entry for a magnified 13 × 13 patch. Arrow keys move the probe when the image has focus.
2. Hold the seed fixed. Increase the lighting falloff and compare manual, Otsu and local cutoffs. The histogram uses square-root heights. The local marker refers to the selected pixel.
3. Try the two-tray challenge. Reach the true count and at least 92% pixel IoU on each tray, with one detector. Only the first run on B can serve as an unseen check. After the reveal there is a worked solution and further checks are practice. Open B in a new tab to inspect or export its images while preserving A.
4. Download the camera image, final mask, ground truth and error map as PNGs, plus a settings JSON. Both masks are opaque with 255 for metal and 0 for background. The JSON includes unrounded scores, error colours, the second-tray result if tested and a rerun link. In local mode the global cutoff is null. Use the stored margin with the per-pixel mean. A shared link restores the view, split and pixel probe.

工作坊的默认种子为 42。精确率达到 99.6%，为什么 12 个零件却数出 16 个区域？打开「分解检测数量」，再点「漏检」查看一处断边。选择「误差图」和「对照原图」，拖动分界线。保持种子不变，加大右端光照衰减，比较全局阈值和局部阈值。挑战中先在 A 盘调参，再用同一套参数测试 B 盘。两盘都要数对，且各自的交并比都要达到 92%。揭晓后再测只算练习。下载的两张掩膜都用白色表示金属，设置文件中的链接可以复现实验。

## Scope

The diagrams, synthetic images, small learning examples and numerical calculations run in the browser. No image upload, remote model, training service or external asset is required. External reading links need a network connection. Randomised illustration uses repeatable draws so readers can isolate one change. A synthetic score describes a particular example and gives no estimate of performance on a new dataset.

Lab assumptions vary with the task. Some examples isolate a single row of pixels or a single feature channel. The rectified stereo model assumes known calibration. The motion chapters use idealised image variation and the attention examples use small constructed arrays. The lessons describe what additional information a real application would require.

## Regenerate and validate

The canonical subject files are [the specification](../tools/atlas-specs/vision.json), [the bilingual content](content/), [the figure catalogue](data/widgets-local.json) and [the vision renderer](assets/js/widgets/vision.js). The [workshop](workshop.php), [image pipeline](assets/js/tray.js), [interface](assets/js/workshop.js), [styles](assets/css/workshop.css) and [workshop regression tests](tools/workshop-check.js) are subject-owned. After editing the specification or the figure catalogue, or updating the shared engine, run this from the repository root.

```sh
python3 tools/mkatlas.py tools/atlas-specs/vision.json
```

For content changes start here. The build requires PHP with mbstring and Node.js. It typesets formulas locally and refreshes cached pages.

```sh
cd vision
bash tools/build.sh
php tools/check.php --strict
php tools/i18n_keys.php --missing
node tools/build.js
node tools/workshop-check.js
```

Use `bash tools/check.sh stereo` to check a single course as you write. See the [authoring guide](tools/CONTENT_GUIDE.md) for conventions, numerical checks and figure design.

## Browser tests

Serve the atlas through PHP. The checker uses the local atlas virtual host by default. To use another server, set `MATHS_BASE` to the atlas URL ending in a slash. The checker expects `puppeteer-core` under `~/.cache/maths-tools/node_modules` and a local Playwright Chromium headless shell. Set `MATHS_TOOLS` to override the package parent directory and `CHROME` to specify the browser executable.

```sh
node tools/labcheck.js
node tools/labcheck.js --dark --zh
node tools/labcheck.js --lessons
node tools/labcheck.js --lessons --dark --zh
node tools/workshop-check.js --browser
```

To test one standalone figure, append its type, such as `disparity`. With `--lessons`, append a course such as `stereo`. The workshop test without `--browser` uses Node alone. The optional browser test checks four viewport, language and theme combinations, the challenge, same-tab rerun links, language changes and lossless PNG and JSON exports. Downloads stay in memory.
