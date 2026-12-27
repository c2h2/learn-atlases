# Film & Animation Production Atlas · 影视与动画制作图谱

[Start in English](index.php?lang=en) · [中文版](index.php?lang=zh) · [Edit the short](workshop.php?lang=en) · [剪辑短片](workshop.php?lang=zh)

Learn how a production moves from an idea for a shot through staging, timing, compositing, edit and delivery. Each language has **15 courses, 75 chapters, 75 interactive experiments, 300 worked examples and 600 exercises with solutions**. Every chapter includes a quiz. The [course map](map.php) offers five routes for directors, camera teams, animators, editors and producers.

## Make two cuts of a silent short

In *The Last Lamp*, a small cart can bring a harbour beacon back to life by giving up its own light. The editor draws six original shots at 24 frames per second. [Watch the 1080p master](assets/video/last-lamp.mp4) or [open the live editor](workshop.php). For offline use, extract the [project kit](assets/video/last-lamp-kit.zip) and open `index.html` or `zh.html`.

1. Read the [brief](lesson.php?c=studio&l=brief). Watch once without stopping. Write down how you knew what the cart was going to do and when you realised it.
2. Check the [layouts](lesson.php?c=studio&l=layouts) and enable the guides. Step through the [handover](lesson.php?c=studio&l=transfer) at frames 383–384 and 419–420. At the cut from E to F the sweeping light starts from zero. Check frames 455–456 for the lit core.
3. Trim the hesitation in D to 48 frames and lengthen F to 168. The running time stays at 24 seconds. The editor scales the action to each new shot length. Find the new release, save the edit list and load it again.
4. Use a [review sheet](lesson.php?c=studio&l=review) with a fresh viewer. Compare when they understood the choice. Follow the [delivery checks](lesson.php?c=studio&l=master) before approving a cut.

| Shot | First frame | Out point excluded | Frames | Review question |
|---|---:|---:|---:|---|
| A | 0 | 96 | 96 | Where are the cart and the beacon? |
| B | 96 | 168 | 72 | What makes the cart light distinctive? |
| C | 168 | 264 | 96 | How does the empty socket connect to the cart? |
| D | 264 | 360 | 96 | Can the viewer see the decision? |
| E | 360 | 456 | 96 | Is the core visible through the transfer? |
| F | 456 | 576 | 120 | How does the opening image change? |

The editor supports shot selection, looping, scrubbing, frame stepping, guides, retiming and JSON import and export. To change the artwork, work on a copy of [the drawing source](assets/js/last-lamp.js). The [bilingual project guide](tools/LAMP.md) explains offline editing and optional MP4 rendering. Playback can skip frames on slower devices. Step through a paused shot for frame-accurate review.

## Follow a production decision

- For **story and planning**, try the [reveal](lab.php?w=reveal), vary the [animatic](lab.php?w=animatic) and compare the [schedule](lab.php?w=schedule) with the dependency order.
- For **camera and staging**, use [perspective](lesson.php?c=camera&l=perspective), [a visible source](lesson.php?c=lighting&l=practical) and [camera motion](lab.php?w=track) to plan what stays in frame.
- To refine a **performance**, compare [spacing](lab.php?w=spacing), [drawn poses](lab.php?w=poses) and [inverse kinematics](lab.php?w=ik). Check a contact both before and after interpolation.
- During **post-production**, align [the slate](lab.php?w=slate), test a [sound lead](lab.php?w=jcut), review [compositing](course.php?c=composite) and [colour](course.php?c=colour), and work through [quality control](lesson.php?c=finish&l=qc).

A chapter experiment changes its own diagram. Edit durations in the project workshop to see a change in the film. Production sound and mixing use timing and metering models. The project master is silent.

## Maintain the edition

[The specification](../tools/atlas-specs/film.json) declares the course map and lab groups. The paired course records and Markdown are in `content/en/` and `content/zh/`. Diagram code lives in [the subject module](assets/js/widgets/film.js). The web editor and offline kit use the same drawing code and edit list format.

From the repository root, use these commands to refresh the engine, validate the material and rebuild the kit.

```sh
python3 tools/mkatlas.py tools/atlas-specs/film.json
(cd film && bash tools/build.sh && php tools/check.php --strict)
python3 tools/zhquality.py film
python3 tools/zhstray.py film
python3 film/tools/package-lamp.py
```

For the [local browser checks](../README.md#test-the-ten-interactive-collections), have `unzip` available and run the following in a second terminal.

```sh
export ATLAS_BASE=http://localhost:8000/
node tools/check-atlases.js film
node film/tools/workshopcheck.js
```

The workshop check extracts a fresh copy of the kit, checks its scripts against the web editor and exercises all four language and delivery combinations. It also tests the lit core at the cut, keyboard retiming, frame boundaries and a saved edit list.

After an artwork change, render to a fresh output path with `node film/tools/render-lamp.js review.mp4` and inspect the result before replacing the master. Recheck shot boundaries, dimensions, colour metadata, file size and rate examples in both editions. The editor kit and the rendered master are distributed separately.

