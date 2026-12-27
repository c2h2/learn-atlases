Look at two points on a patterned ceramic tile. One is brighter than the other. After a modest change in illumination, that ordering may remain reliable even when neither grey value is close to its original reading. A binary patch descriptor repeats this experiment at many chosen pairs of positions and keeps a list of yes-or-no answers. To understand what it can reveal, we will use just eight tests and inspect every decision.

## One bit per comparison

:::definition Ordered pair test
Select two offsets $p_i,q_i$ in a patch. Define $b_i=1$ when $I(p_i)<I(q_i)$ and zero otherwise. The order matters. Ties produce zero under this strict rule. A **binary descriptor** concatenates these decisions in a fixed order that must be shared by both patches.
:::

A test compares positions relative to a common patch origin. Flattening a seven-by-seven patch in row order turns column $x$, row $y$ into index $7y+x$. To reconstruct a test recorded as indices, divide each index by seven. The quotient gives the row and the remainder gives the column. Working backwards this way makes a hidden coordinate convention visible.

:::example Reading the selected arrow
The fourth test in the lab uses indices 15 and 16. The clean patch obeys $I=34+9x+13y$ for columns below three. Which bit does this test produce?
:::solution
The positions are $(1,2)$ and $(2,2)$ with values 69 and 78. The arrow points from the first to the second. Its signed difference, destination minus source, is nine. Since this is positive, the bit is one. The selector numbers tests starting at zero, so this is test 3.
:::
:::

:::definition Hamming distance
For two equal-length bit vectors, their **Hamming distance** is the number of positions where their decisions disagree. Equivalently add the absolute differences between corresponding zero-or-one entries. All tests contribute the same cost unless a separate weighting rule is introduced.
:::

:::example Comparing two short strings
A reference is $11010010$ and a second patch gives $11000011$. Compute the distance and the fraction of changed bits.
:::solution
Counting from zero, positions 3 and 7 differ. The distance is two and the changed fraction is $2/8=0.25$. The magnitude of each original intensity difference has been discarded, so a large reversal counts as much as a small one.
:::
:::

## How stable is a bit?

:::theorem A sufficient margin against bounded error
Suppose each observed intensity can change independently by at most $\epsilon$ in absolute value. A test with clean difference $\Delta=I(q)-I(p)$ cannot change its bit when $\lvert\Delta\rvert>2\epsilon$.
:::

:::proof
Write the new difference as $\Delta+e_q-e_p$. The triangle inequality gives $\lvert e_q-e_p\rvert\le\lvert e_q\rvert+\lvert e_p\rvert\le2\epsilon$. Under the strict margin condition the difference keeps its original sign and cannot become zero. This establishes a guarantee for every permitted error pattern. Weaker margins may also survive a particular draw.
:::

:::widget comparisons
title: Pairwise intensity tests
noise: 12
offset: 0
pair: 3
caption: The left patch is clean. The right adds a common offset and a fixed pattern of perturbations scaled by the noise control. The arrow starts at the white dot. At test 3 set noise to zero and then to 12. Save the result, vary only the offset and inspect the complete bit strings. Try 30 and 60 units of noise.
:::

:::example A changed vote at the default setting
The selected test’s clean difference is nine and its perturbed difference is about −6.81. Should a bound of twelve units per site have prevented this?
:::solution
The difference can change by up to 24. The observed change of about −15.81 is inside that range. The fourth bit changes to zero. None of the other seven tests flips in this particular default draw, leaving distance one.
:::
:::

:::example A strictly increasing tone edit
Every grey is mapped through the same strictly increasing curve. What happens to the descriptor? Consider also a curve with a flat clipped interval.
:::solution
Strict increase preserves every strict order and every equality, so all bits remain fixed. On a flat interval two distinct inputs can collapse to the same output. A test that formerly returned one can then become zero even without noise.
:::
:::

A patch with many near ties can yield a fragile descriptor. Smoothing before comparison reduces sensitivity to isolated pixel errors, but it also blurs narrow details. A single displaced corner can move one sample across a true edge. Designers therefore choose pairs across several parts of a patch, control the smoothing scale and check whether the selected tests repeat each other unnecessarily.

:::warning The displayed greys are rounded
The lab evaluates tests on floating-point samples and clips only the preview. Two apparently equal squares may therefore have different test values. It also fixes the locations of the eight tests. A rotated or resized patch needs a compatible coordinate frame before these locations refer to the same structure. The eight bits illustrate a principle and have little capacity to distinguish a large collection of similar tiles.
:::

:::history A binary patch descriptor (2010)
The BRIEF authors showed how a set of simple intensity comparisons could encode a patch compactly. A full descriptor can use many more tests and compare smoothed samples over several neighbourhoods.
:::

:::quiz
Which modification always preserves these strict comparisons before clipping?
- [x] Add the same number to all greys
- [ ] Reverse the order of each pair
- [ ] Round every grey to the nearest ten
:::solution
Subtracting two values cancels the common offset.
:::
:::

## Where this leads

Assess the competition between possible matches in [[matches/ratio]].

:::summary
- Fix the order of pairs and the rule for equality.
- Hamming distance counts differing decisions.
- Large pairwise margins tolerate stronger bounded perturbations.
:::

## Exercises

:::exercise {level=1 check="3"}
Find the Hamming distance between $0101$ and $1011$.
:::solution
The first three positions differ while the last agrees, giving three.
:::
:::

:::exercise {level=1 check="8"}
How many bits do eight pair tests produce?
:::solution
Each produces one decision, giving eight bits.
:::
:::

:::exercise {level=1 check="24"}
Find the flat index of column 3, row 3 in a seven-column patch.
:::solution
Compute $7(3)+3=24$.
:::
:::

:::exercise {level=2}
Under the lab rule, what is the bit for two equal samples?
:::solution
Strict inequality fails, so the bit is zero.
:::
:::

:::exercise {level=2}
Can a clean positive difference of 19 flip under errors bounded by nine per sample?
:::solution
The largest adverse difference change is 18. At least one unit of positive margin remains.
:::
:::

:::exercise {level=2}
What can happen when the clean difference is exactly twice the error bound?
:::solution
One endpoint can rise by the bound and the other fall by the bound. A tie results and the original positive test becomes zero.
:::
:::

:::exercise {level=3}
Suppose each of eight comparison decisions has independent probability 0.1 of flipping. Find the expected Hamming distance and probability of an exact match.
:::hint
Express one flip with a zero-or-one indicator.
:::
:::solution
The distance is a sum of eight indicators, with expectation $8(0.1)=0.8$. No flips occur with probability $0.9^8\approx0.4305$. Shared samples in real tests can violate independence.
:::
:::

:::exercise {level=3}
Two tests use the same first sample $p$ and different second samples. Show how a single error can change both bits.
:::hint
Choose nearby destination values above the shared one.
:::
:::solution
Take $I(p)=40$ and destination values 42 and 45. Both bits are initially one. Raise the shared sample to 46 with the others fixed. It now exceeds both destinations, changing both bits to zero.
:::
:::
