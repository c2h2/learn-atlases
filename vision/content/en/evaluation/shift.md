A vision model reads the printed shapes on tiles. In the workshop most tiles are photographed beside a bright window, while the evening display is lit by a dim lamp. The system correctly labels 95 percent of bright scenes and 60 percent of dim scenes in both places. Someone reports a large loss of accuracy at the evening display and blames the camera. Could the change arise entirely from the proportion of each type of scene that was photographed?

## Decompose the observed accuracy

:::definition Group-conditional accuracy
Let $a$ be the probability of a correct prediction given a bright scene, and $b$ the corresponding probability for a dim scene. Both are conditional quantities. To estimate them from data, divide the number of correct decisions in each group by the number of evaluated examples in that same group. Keep the denominator with each rate to reveal how much information supports it.
:::

:::definition Mixture shift
A **mixture shift** changes the group proportions in the population being evaluated. In the lab $q$ is the share of bright scenes and $1-q$ the share of dim scenes. The groups are assumed mutually exclusive and exhaustive. We can hold the two conditional accuracies fixed while changing their weights. A real distribution change can also affect the contents of each group.
:::

:::theorem Accuracy under a new scene mix
For fixed $a,b$ the aggregate accuracy is $A(q)=qa+(1-q)b$. This is a line with intercept $b$ and slope $a-b$. Changing the bright fraction from $q_0$ to $q_1$ changes accuracy by $(q_1-q_0)(a-b)$.
:::

:::proof
Every correct prediction belongs to exactly one group. Its probability can be written as the sum of the probabilities of a correct bright prediction and a correct dim prediction. The multiplication rule gives $qa$ and $(1-q)b$ for these joint events. Expanding and subtracting two mixtures cancels the constant $b$, leaving the difference formula.
:::

:::example A hundred is too small for this exact count
Construct an exact batch of 200 cases at the initial settings of 70 percent bright, 95 percent correct in bright scenes and 60 percent correct in dim scenes.
:::solution
There are 140 bright scenes, of which 133 are correct. Sixty dim scenes give 36 correct predictions. The total is 169 out of 200, or 84.5 percent. At a batch of one hundred the corresponding expected correct count would be 84.5, which cannot be a literal number of observations.
:::
:::

:::widget shift
title: Performance by scene
fraction: 70
bright: 95
dim: 60
caption: In the mosaic, width represents group frequency and the filled fraction of each column represents its conditional accuracy. The filled areas together give aggregate accuracy. Sweep the bright fraction from 70 to 20 percent while keeping both accuracies fixed. Watch the equal-mix figure. Then make both groups 80 percent accurate and repeat the sweep.
:::

:::example The evening display
Bright scenes fall from 70 percent to 20 percent with the same group accuracies. Find the change in percentage points.
:::solution
The group gap is $0.95-0.60=0.35$. Multiplying by the change in bright fraction gives $(-0.50)(0.35)=-0.175$. The new aggregate is $0.20(0.95)+0.80(0.60)=0.67$, a drop of 17.5 percentage points. The two group-specific accuracies did not change.
:::
:::

## Compare two models on common terms

:::example When the preferred model changes
Model A has bright and dim accuracies 0.95 and 0.60. Model B has 0.85 and 0.80. For what mixture are their overall accuracies equal?
:::solution
Model A scores $0.60+0.35q$. Model B scores $0.80+0.05q$. Equating these gives $0.30q=0.20$ and $q=2/3$. Above that fraction A has higher accuracy. Below it B leads. With a common mixture, the model choice can reflect the intended operating environment.
:::
:::

:::example Improvement in both groups, decline overall
An earlier evaluation was 90 percent bright with accuracies 0.90 and 0.50. A later one is 20 percent bright with accuracies 0.95 and 0.60. Compare raw and equal-mix performance.
:::solution
Earlier raw accuracy is $0.9(0.9)+0.1(0.5)=0.86$. Later it is 0.67. At equal group weights the figures are 0.70 and 0.775. Both conditional rates improved, yet the raw comparison shifted more weight to the harder group. The two reports answer different questions.
:::
:::

When the deployment mix is uncertain, replace a single guessed fraction with a plausible interval. The aggregate is linear in $q$, so the extreme values occur at the interval endpoints. For instance, with the lab's original accuracies and a bright fraction between 0.3 and 0.6, overall accuracy lies between $0.60+0.35(0.3)=0.705$ and $0.60+0.35(0.6)=0.81$. This range describes uncertainty about the mix alone. Finite samples also make the conditional accuracies uncertain.

A workshop evaluating two versions of the model can photograph the same tiles under paired lighting conditions and run both versions on the same files. Record accuracy within each condition, the two sets of errors on each tile and a weighted summary for the planned display. If the dim group contains only one kind of tile, lighting and tile style are confounded. Collecting shots of multiple styles in both conditions provides a better basis for understanding the gap.

:::warning Reweighting cannot create missing evidence
If a group has no observations, its accuracy cannot be learned from that evaluation. The lab can still display a hypothetical equal mix because its conditional rates are supplied as controls. In real data, changes in blur, colour processing or the objects themselves can alter within-group accuracy. A weighted average based on older rates then becomes a scenario calculation that needs checking on fresh examples.
:::

:::history Re-evaluating a benchmark
Recht and colleagues' 2019 study [Do ImageNet Classifiers Generalize to ImageNet?](https://proceedings.mlr.press/v97/recht19a.html) tested existing classifiers on a newly collected test set. Such studies motivate checking which properties of an evaluation population have changed.
:::

:::quiz
At fixed group rates, which lab summary is independent of scene frequency?
- [ ] The observed mixture accuracy
- [x] The equal-mix accuracy
- [ ] The bright contribution to total accuracy
:::solution
The equal-mix summary always assigns one half to each group.
:::
:::

## Where this leads

Measure sampling uncertainty in paired comparisons in [[evaluation/bootstrap]].

:::summary
- Report performance separately by meaningful scene groups.
- Use the intended population mix for a weighted summary.
- A change in aggregate accuracy can arise from a change in group frequency.
:::

## Exercises

:::exercise {level=1 check="35"}
Find the gap in percentage points between 95 and 60 percent.
:::solution
Subtract sixty from 95 to obtain 35.
:::
:::

:::exercise {level=1 check="77.5"}
Find the equal-mix percentage for the initial group accuracies.
:::solution
The mean is $(95+60)/2=77.5$.
:::
:::

:::exercise {level=1 check="67"}
At a 20 percent bright share, find the overall percentage for the initial group accuracies.
:::solution
Compute $0.2(95)+0.8(60)=67$.
:::
:::

:::exercise {level=2}
What happens if both group accuracies equal 0.8?
:::solution
The slope $a-b$ vanishes. Every mixture has aggregate accuracy 0.8.
:::
:::

:::exercise {level=2}
Can the aggregate exceed both group accuracies?
:::solution
No. It is a convex combination of the two values, bounded by their minimum and maximum.
:::
:::

:::exercise {level=2}
Bright scenes represent 60 percent and have accuracy 0.9. What fraction of all cases is bright and wrong?
:::solution
Multiply $0.6(1-0.9)=0.06$, or six percent.
:::
:::

:::exercise {level=3}
An aggregate of 0.81 is observed with $a=0.95,b=0.60$. Infer $q$ and explain when this inference fails.
:::hint
Isolate $q$ in the linear formula.
:::
:::solution
Solve $q=(0.81-0.60)/(0.95-0.60)=0.6$. When $a=b$, every mixture has the same score and accuracy alone contains no information about $q$.
:::
:::

:::exercise {level=3}
Separate a change in group rates and mixture into two terms by first changing the mixture and then changing the rates.
:::hint
Add and subtract one intermediate weighted average.
:::
:::solution
Insert the intermediate accuracy $q_1a_0+(1-q_1)b_0$. The first change is $(q_1-q_0)(a_0-b_0)$. The remaining change is $q_1(a_1-a_0)+(1-q_1)(b_1-b_0)$. Together they give the exact total change.
:::
:::
