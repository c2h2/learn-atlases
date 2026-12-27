A workshop has photographed ten arrangements of building blocks from four nearby viewpoints each. A model trained on thirty of the photographs performs remarkably well on the remaining ten. Before trusting that result, ask whether it has already seen the same blocks in the same arrangement under the same lamp. A test photograph can be a new file while still conveying much the same information as a training photograph. The split must reflect what will actually be new when the model is used.

## Choose what one independent unit means

:::definition Grouped observations
A **group** is a collection of observations sharing a source of dependence relevant to evaluation. Different views of one arrangement form a group if the intended test concerns unfamiliar arrangements. Other possible groups include all crops of one source image, consecutive frames of one clip or repeated readings of one manufactured item. Assign group identifiers before creating augmented copies.
:::

:::definition Training, validation and test roles
The **training set** determines model parameters and fitted preprocessing. A **validation set** guides choices such as architecture, thresholds or stopping time. A **test set** provides an independent assessment after those choices are frozen. Repeatedly changing a model in response to test results gives those results a role in model selection, weakening their interpretation as a final independent estimate.
:::

:::example Two questions, two splits
A model will first be used to interpolate new views of ten known layouts and later to recognise entirely new layouts. Should both evaluations use the same grouping rule?
:::solution
For known layouts, holding out designated views within each layout can answer the stated interpolation question, assuming capture differences are representative. For unfamiliar layouts, withhold entire layouts and their derived views. A single aggregate score would mix distinct generalisation tasks and conceal what was actually held out.
:::
:::

## Calculate how often scenes are shared

:::theorem Sharing probability under independent image assignment
If each of $m\ge1$ views independently enters the test set with probability $q$ and otherwise joins training, the probability that one scene appears on both sides is $1-q^m-(1-q)^m$.
:::

:::proof
A scene is absent from one side exactly when all its views go to the other side. All test has probability $q^m$ by independence and all train has probability $(1-q)^m$. These events cannot both occur for a nonempty group. Subtract their combined probability from one to get the shared case. A split constrained to an exact sample count uses a different probability model.
:::

:::widget splits
title: Splitting related views
views: 4
fraction: 30
seed: 4
caption: Each column represents one scene and rows show its views. Blue cells belong to training and orange cells to test. The left grid assigns each view independently. The right grid makes one decision per scene. At test probability 30 percent compare two, four and eight views. Vary the seed to distinguish an individual observed count from a theoretical probability.
:::

:::example Four photographs of each layout
For $m=4,q=0.3$ predict the expected number of shared scenes out of ten. Compare the displayed seed four.
:::solution
All test has probability 0.0081 and all train 0.2401. The sharing probability is $1-0.0081-0.2401=0.7518$. Ten such scenes yield an expected count of 7.518. The lab happens to show six shared scenes by image and zero by group. Expectation need not equal the outcome of one split.
:::
:::

:::example Conditional on one test view
Select a particular view and condition on its being in the test set. With three other views of that scene, what is the probability that at least one enters training?
:::solution
By independence the other three are still assigned at rate 0.3 to test. They all avoid training with probability $0.3^3=0.027$. Therefore the selected test view has a related training view with probability 0.973. This conditional question differs from asking whether an arbitrary scene is shared.
:::
:::

:::example The price of grouping
At four views per scene, what test sizes are possible under grouped assignment? Why might a nominal 30 percent test fraction differ from the realised fraction?
:::solution
The number of test scenes can be any integer from zero to ten, so the test view count is a multiple of four between zero and forty. The expectation is twelve. A particular seed can produce very few groups or even an empty side. A practical design checks group counts and can choose an exact number of held-out scenes before training.
:::
:::

A split audit should follow the transformations that produced the images. Keep a table linking every crop, resized copy and extracted frame to its parent source and capture session. Verify that no evaluation group occurs in the training table, inspect the nearest visually similar cross-split pairs for missed duplicates and count the number of independent scenes in each category. A balanced image count can hide a test category represented by a single scene seen many times.

Fit image normalisation statistics, learned colour corrections and dimensionality reduction on the training portion. Apply the frozen transformations to validation and test images. A preprocessing step that uses the full collection can leak information even if the classifier never accesses a test label. Save the group list with the evaluation report so future model comparisons can reuse the same independent units.

:::warning A clean split can still ask the wrong question
Grouping by scene cannot guarantee coverage of new camera types, lighting or production periods. State which sources of variation the test represents. The lab uses equal group sizes and no validation stage to isolate the probability calculation. More photographs of the same ten scenes cannot replace new independent scenes when estimating performance on unfamiliar arrangements.
:::

:::history Near duplicates in a benchmark
Barz and Denzler's [study of near duplicates in CIFAR](https://arxiv.org/abs/1902.00423) examined images shared in closely related form across benchmark splits and evaluated classifiers after replacing test duplicates.
:::

:::quiz
Which split directly tests performance on new scenes?
- [ ] Randomly split all crops
- [ ] Use odd frames for training and even frames for test
- [x] Hold out complete scenes and all their views
:::solution
All views of a held-out scene stay away from training.
:::
:::

## Where this leads

Make threshold choices on validation data using [[evaluation/confusion]].

:::summary
- Define the intended generalisation task first.
- Group related observations before generating variants.
- Report independent group counts alongside image counts.
:::

## Exercises

:::exercise {level=1 check="40"}
Ten scenes have four views each. How many images are present?
:::solution
Multiply ten by four to obtain forty.
:::
:::

:::exercise {level=1 check="0"}
Under a correct scene split, how many scenes are shared?
:::solution
Each scene belongs to one side, giving zero shared scenes.
:::
:::

:::exercise {level=1 check="0.5"}
Find sharing probability for two independent views at $q=0.5$.
:::solution
Compute $1-0.25-0.25=0.5$.
:::
:::

:::exercise {level=2}
At $q=0.3$, how many of forty independently assigned images are expected in test?
:::solution
By linearity of expectation the count is $40(0.3)=12$.
:::
:::

:::exercise {level=2}
Why is it risky to augment first and split the results independently?
:::solution
Two variants of the same source may land on opposite sides, weakening the test of generalisation to new source images.
:::
:::

:::exercise {level=2}
What should determine the brightness normalisation statistics for a standard independent test?
:::solution
Estimate them from the training subset, then carry the fixed values to later subsets.
:::
:::

:::exercise {level=3}
Derive the variance of test view count for ten independent groups of four views with group probability $q$. Compare independent image assignment.
:::hint
Represent test size as a sum of Bernoulli indicators.
:::
:::solution
The test scene count has variance $10q(1-q)$. Multiplying the count by four multiplies variance by sixteen, yielding $160q(1-q)$. Independent image assignment gives $40q(1-q)$, one quarter as much.
:::
:::

:::exercise {level=3}
Show that the chance a scene is shared increases with every added independent view when $0<q<1$.
:::hint
Compare the two complementary all-on-one-side probabilities.
:::
:::solution
Subtract the formula at $m$ from that at $m+1$. The difference is $q^m(1-q)+(1-q)^m q$, strictly positive. As both powers tend to zero the sharing probability approaches one.
:::
:::
