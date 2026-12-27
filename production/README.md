# Digital Music Creation Atlas · 数字音乐制作图谱

Learn a digital audio workstation by making a short production from your own sounds. Start with one recorded attack or a MIDI note. Shape the timing and tone, build an arrangement, mix it, then deliver a master and aligned stems another person can reopen.

The atlas has **15 courses and 75 chapters in each of English and Simplified Chinese**. Every chapter includes an interactive lab, a studio task, four worked examples, a self-test and eight solved exercises. The map offers five routes through seven subject areas. The 46 course milestones and 58 further readings connect the production techniques to their history and documentation.

| Route | Suggested order |
| --- | --- |
| Build a first session | First session → Rhythm programming → MIDI performance → Synthesis → Arrangement → The mixer |
| Record your own sounds | First session → Recording → Audio editing → Sampling |
| Design an instrument | First session → Rhythm programming → MIDI performance → Synthesis → Sound design |
| From tracks to a mix | First session → The mixer → Equalisation → Dynamics → Depth and space |
| Finish and share | First session → The mixer → Equalisation → Dynamics → Mastering → Export and delivery |

The [Music Theory & Acoustics Atlas](../music/) covers notation, harmony and the physics of sound. The production lessons focus on controls, measurements and decisions in a working session.

## Local use

From the repository root, run `php -S 127.0.0.1:8822 -t production`. Open [the atlas](http://127.0.0.1:8822/) or [中文版](http://127.0.0.1:8822/?lang=zh). Try the [signal path](http://127.0.0.1:8822/lab.php?w=signal), [envelope](http://127.0.0.1:8822/lab.php?w=contour), [mono average](http://127.0.0.1:8822/lab.php?w=mono) and [delivery planner](http://127.0.0.1:8822/lab.php?w=handoff) to sample the course.

- Every lab works silently. **Compare** keeps a snapshot of the current settings and readouts. **Reset** restores the starting values and clears the comparison.
- Forty-five labs have optional listening tests, with 64 listening buttons across those labs. Start at low device volume. A click generates a brief test signal locally using Web Audio. **Stop**, Escape, changing a parameter, switching examples, hiding the tab or leaving the page ends playback.
- Listening tests use isolated tones, noise, taps and synthetic component mixtures. They require neither microphone access nor external recordings. There is no automatic playback. A complete mono cancellation or null test can intentionally produce silence.
- The site uses local PHP, JavaScript, SVG and KaTeX assets. External links lead to further reading. For the studio tasks, use your own DAW and source material.

## Signal chain workshop · 信号链工作坊

Open [Shape a test tone](http://127.0.0.1:8822/workshop.php) or [塑造一个测试音](http://127.0.0.1:8822/workshop.php?lang=zh). The workshop combines skills from seven chapters in a single instrument. It is separate from the 75 chapter labs.

1. Start with **A**, a centred test tone with eight harmonics. Type values or drag the sliders to shape **B**. The fundamental affects both signals. The filter, amplitude envelope, pan and output gain affect B.
2. Compare the waveform over the full 1.50 seconds, then inspect two cycles at 700 ms. Select any harmonic bar or numbered button. The readout shows how much that component changed relative to the fundamental. The sample peaks and stereo RMS show the change in absolute level.
3. Try to meet the four targets at once. After Reset, set the cutoff to 500 Hz, attack to 100 ms, release to 350 ms, pan to 30 and gain to −2 dB. The eighth harmonic drops by 9.8 dB, the right peak exceeds the left by 4.3 dB and reaches −15.5 dBFS. Double the fundamental, check which target fails and try doubling the cutoff too.
4. **Save settings** writes a small JSON file for **Load settings**. The address fragment also carries the eight committed values when switching languages or sharing the link. **Export B as WAV** writes 72,000 stereo frames of 16-bit PCM at 48 kHz. Import the 288,044-byte file into a 48 kHz DAW project, disable normalisation and stretching, and compare the channel sample peaks before processing.

**Preview is optional and 20 dB below file level.** Lower the device volume before auditioning the WAV. Only the A and B play buttons start sound. Stop, Escape, changing a setting, hiding the page and switching away end the audition. The workshop runs locally without uploading files or requesting microphone access. All measurements and downloads work with Web Audio unavailable.

在[信号链工作坊](http://127.0.0.1:8822/workshop.php?lang=zh)中，可拖动滑块或输入数值，观察原音 A 和处理后 B 的波形、峰值与谐波。点击第八谐波，试着同时满足起音与释音、明亮度、声像和电平余量四项目标。保存 JSON 后可以在中英文页面间恢复设置。导出的立体声 WAV 比试听高 20 dB，播放文件前请调低音量。

## Scope

The diagrams make assumptions explicit. Some use ideal filter magnitudes, simplified dynamics detectors, fixed sample data or known phase relationships. The auditions preserve the relative changes in each pair with conservative playback gain. Device volume and frequency response affect what you hear. The loudness and true-peak experiments illustrate measurements. Check actual delivery files with an appropriate meter and the recipient’s brief.

The final project plans a 4/4 miniature and a folder of verified audio exports. The planner counts packed stereo PCM bytes at 48 kHz and 24 bits. File headers, project media, plug-ins, extra mixes and notes require additional space.

## Maintaining the atlas

See the [lesson guide](tools/CONTENT_GUIDE.md), [figure guide](tools/WIDGET_GUIDE.md) and [中文写作说明](tools/TRANSLATION_GUIDE_ZH.md). Edit paired lessons and course records in `content/`. The [specification](../tools/atlas-specs/production.json) supplies the course map, labels, routes and lab groups. Figure definitions live in `data/widgets-local.json` and the local renderers live in `assets/js/widgets/production.js`. The generator refreshes shared engine files and the merged catalogue while preserving subject content, documentation, renderers and the existing `MA_SKELETON` flag. Keep the flag false for this completed atlas.

Run the following from the repository root after changing the spec, shared engine or catalogue.

```sh
python3 tools/mkatlas.py tools/atlas-specs/production.json
cd production
bash tools/build.sh
php tools/check.php --strict
node tools/build.js
php tools/i18n_keys.php --missing
```

For a focused edit, run `bash tools/check.sh tone control` from `production/` with the relevant course slugs. A full build refreshes the caches in both languages.

## Browser checks

With the site running locally in a separate terminal, use these commands from `production/`. They require `puppeteer-core` under `~/.cache/maths-tools/node_modules` and a Chromium executable. Override the installation directory with `MATHS_TOOLS` and the browser executable with `CHROME`.

```sh
export MATHS_BASE=http://127.0.0.1:8822/
node tools/labcheck.js
node tools/labcheck.js --dark --zh
node tools/labcheck.js --lessons
node tools/labcheck.js --lessons --dark --zh
node tools/interactioncheck.js
node tools/workshopcheck.js
```

The interaction check uses narrow phone viewports, sweeps each slider and combinations of endpoints, checks SVG label bounds and overlap, exercises Compare and Reset, and starts and stops the available sound controls. For a focused check use `node tools/interactioncheck.js pan mono stems`. A browser check verifies interface behaviour. Verify the intended sound and teaching result separately using the figure guide.

Run `node tools/workshopcheck.js --dsp` for the signal, file and challenge checks with Node alone. The full workshop check adds mobile and desktop layouts in both languages and themes, direct numeric entry, the language switch, silent fallback, muted Web Audio playback, and local settings and WAV round trips. Test downloads are removed at the end of the run.
