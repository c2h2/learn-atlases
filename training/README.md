# LLM Training Atlas · 大语言模型训练图谱

[Start in English](index.php?lang=en) · [中文版](index.php?lang=zh) · [Train the model](workshop.php?lang=en) · [动手训练](workshop.php?lang=zh)

Follow a batch of text from an initial data decision to the evidence that would justify keeping a trained checkpoint. Each language has **15 courses, 75 chapters, 75 interactive experiments, 300 worked examples and 600 exercises with solutions**. Each chapter also has a quiz and an executable Python example. Six study paths share the same chapters.

## Try an experiment

Use [Harbour reports](workshop.php) to train a causal Transformer with 3,136 parameters in a browser worker. The input is a set of 576 synthetic reports. A flag colour at position two recurs at position ten, immediately after `flag`. A model can improve at this prediction while getting worse at other parts of the report.

1. Train with 384 reports. Pause, inspect an earlier update, then advance by ten. Training continues from the latest weights. The slider replays measurements.
2. At updates 80 and 240 compare the loss averaged over all targets with row 7, which predicts the post number, and row 9, which predicts the flag. Record which results depend on the route split.
3. At update 240 change the colour. Disable one or both attention heads in the prediction comparison. Which input changes still affect the output? Save the measurements as JSON.
4. Select 12 reports. This starts with the same initial weights. Repeat the measurements and explain why a lower training loss can come with a higher validation loss. Read the [reporting chapter](lesson.php?c=project&l=report) before drawing a conclusion.

The browser computes the forward pass, gradients, updates and validation results locally. The [Python kit](harbour/harbour.zip) includes the model, generator, saved observations and unit tests. Its [bilingual instructions](harbour/README.md) cover restart and final testing. The reserved test routes consist of new combinations of familiar words. Success on the repeated flag measures one small skill in a finite language.

## Choose a route

| Aim | Start here | Try to produce |
|---|---|---|
| Prepare a corpus | [Data records](lesson.php?c=corpus&l=ledger), [tokenisation](course.php?c=tokens), [batches](course.php?c=batches) | A split manifest, token counts and a check that unrelated documents cannot attend to one another |
| Implement a decoder | [Attention](course.php?c=decoder), [loss](course.php?c=loss), [optimisation](course.php?c=optim), [precision](course.php?c=precision) | One traced forward pass and a [gradient check](lab.php?w=gradcheck) |
| Plan a larger run | [Resources](course.php?c=compute), [parallelism](course.php?c=parallel), [restarts](course.php?c=resume) | A memory estimate, a throughput measurement and a recovery test |
| Adapt a model | [Fine-tuning](course.php?c=adapt), [preferences](course.php?c=prefer), [evaluation](course.php?c=evaluate) | A paired comparison, slice breakdown and explicit decision criterion |
| Run a laptop experiment | [Project guide](course.php?c=project), [remove a head](lesson.php?c=project&l=ablate) | Two reproducible learning curves and a controlled intervention |
| Study the whole cycle | [Training target](lesson.php?c=start&l=target), [course map](map.php) | A training report with a budget, baseline, evidence and limitations |

In a lesson, predict the result of the Python example before opening **Sample output**. The sample shows a recorded run. You can copy the code or wrap long lines without changing the source. To try your own inputs, extract [75 Python scripts and two notebooks](harbour/examples.zip) together. Run `python 01-1-start-target.py` in `training-examples/`, or open `training-en.ipynb` or `training-zh.ipynb` with a Python kernel. Use Python 3.10 or later and NumPy. The files include the model and inputs needed by the examples.

## Maintain the edition

The authored material lives in `content/en/` and `content/zh/`. Keep chapter slugs, example code, answer keys and numerical settings in sync. [The specification](../tools/atlas-specs/training.json) defines the course map, and [the subject module](assets/js/widgets/training.js) implements the individual experiments. The readings in the five project lessons are derived from the saved run. The [worker](assets/js/harbour-worker.js) performs the live run independently.

From the repository root, run these checks after editing the material.

```sh
python3 training/tools/package-examples.py
python3 training/tools/check-examples.py
python3 tools/mkatlas.py tools/atlas-specs/training.json
(cd training && bash tools/build.sh && php tools/check.php --strict)
python3 tools/zhquality.py training
python3 tools/zhstray.py training
(cd training/harbour && python3 -m unittest -v)
node training/tools/check-harbour.js
```

The example checker matches the code against both editions, then runs each script in its own process and all notebook cells in order. Add `--jupyter` to repeat the runs in live Python kernels with `nbformat`, `nbclient` and `ipykernel` installed. After reviewing an intentional change, run `python3 training/tools/check-examples.py --record` to refresh [the published results](data/example-runs.json). Each lesson hides the saved output if the source has changed.

After changing the model or data generator, run `(cd training/harbour && python3 record.py)`. This refreshes `session.json` and `measurements.json`. Update the independent worker implementation if needed, run `node training/tools/check-harbour.js`, then `python3 training/tools/package-harbour.py` before rebuilding both the examples and atlas. Review the numbers quoted in the project chapters and the workshop against the new record.

With the [local server and browser dependencies](../README.md#test-the-ten-interactive-collections) running, exercise both languages and both training sizes.

```sh
export ATLAS_BASE=http://localhost:8000/
node tools/check-atlases.js training
node training/tools/workshopcheck.js
```

