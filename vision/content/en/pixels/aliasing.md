A woven screen has eleven dark stripes across its width. In a reduced photograph you count five. A second photograph taken a fraction of a stripe to the right appears to move the pattern left. Counting more carefully on the reduced image will never settle how many stripes the screen had. A different screen can give exactly the same recorded values at every sampled location.

## Sampling a periodic row

:::definition Spatial frequency
A **spatial frequency** counts cycles per unit distance. On a strip of unit width a cosine $g(t)=\cos(2\pi ft+\phi)$ has $f$ cycles across the strip for positive integer $f$. The phase $\phi$ sets the alignment of peaks with the sampling grid. A negative frequency reverses progression through the phase.
:::

Take $N$ samples at $t_j=j/N$ for $j=0,\ldots,N-1$. The position 1 would start the next period of the strip. We leave it out. To display a cosine as grey, add a constant and multiply by a scale factor. These operations leave equality between two sample sequences intact.

:::definition Alias and Nyquist limit
Two different continuous patterns that give identical measurements on a grid are **aliases** on that grid. Half the sampling frequency is the **Nyquist frequency**. Here it is $N/2$ cycles across the strip. Frequencies strictly below this boundary in magnitude have an important role in reconstruction.
:::

:::theorem Folding a sinusoid
For any integer $m$, frequencies $f$ and $f-mN$ produce the same samples with the same phase.
:::

:::proof
At sample $j$ the change in angle is $-2\pi mN(j/N)=-2\pi mj$. This is an integer number of complete turns. Both sine and cosine return to their original values. Choose $m$ closest to $f/N$ to obtain a frequency with magnitude at most $N/2$.
:::

:::example The five stripes
Sample eleven cycles at sixteen equally spaced positions. Which lower frequency agrees?
:::solution
Subtract sixteen to obtain −5. At phase zero the cosine is even, so the visible pattern has five cycles. At a general phase the equivalent positive-frequency expression is $\cos(2\pi 5t-\phi)$. This phase sign matters when the screen moves.
:::
:::

:::example A second fold
At six samples per strip, which alias of fourteen cycles has the smallest magnitude?
:::solution
Subtracting six once leaves eight, still above three. Subtracting twelve leaves two. The angular step between samples differs from that of two cycles by two whole turns.
:::
:::

:::widget aliasing
title: Sampling a grating
cycles: 11
samples: 16
phase: 0
caption: The strips show the original, samples held across each cell and the folded wave. The dots below are the measured samples. At eleven cycles and sixteen samples, change phase from 0 to 90 degrees while watching the direction of a peak. Then try eight cycles at phases 0 and 90.
:::

## Why the boundary is special

:::example Missing a full-contrast pattern
With $N=16$ and $f=8$, what sequence do you get at phase $\pi/2$?
:::solution
Each sample is $\cos(\pi j+\pi/2)=0$. All sixteen lie at crossings of the mean grey. At phase zero the samples alternate between 1 and −1. The same physical contrast gives radically different evidence at the boundary.
:::
:::

Sample recovery requires an assumption about the signal between measured positions. For an ideal band-limited signal on an infinite regular grid, a sampling rate strictly greater than twice the highest frequency permits exact reconstruction with the appropriate interpolation. A finite photograph has boundaries, uncertain bandwidth and noise. Any interpolation at its edge implicitly chooses how to extend the data.

:::example Reducing an image width
A row of 96 pixels contains a 20-cycle component. Will retaining every third pixel preserve it?
:::solution
Only 32 samples remain. The new limit is 16 cycles. Twenty folds to −12. Before discarding samples, use a low-pass filter that strongly attenuates the 20-cycle component while preserving useful lower frequencies.
:::
:::

A useful field test is to repeat the capture at a slightly different sampling density, comparing the same physical region in both images. A genuine broad stripe tends to keep its physical spacing. An alias can change spacing abruptly as the grid changes. This is a diagnostic clue. To establish the actual high-frequency pattern, make a new capture with enough spatial resolution.

:::warning Filtering after the fact
After a fold, a real low-frequency stripe and an alias at that same frequency occupy the same measurements. Blurring the reduced photograph removes both together. Plan the filter for the destination grid before taking the smaller set of samples.
:::

:::history Samples of a continuous signal (1949)
Shannon’s paper on communication in the presence of noise described reconstructing a band-limited signal from regularly spaced samples. A proof of exact reconstruction needs stronger hypotheses than the short identity used here to demonstrate ambiguity.
:::

:::quiz
Which change raises the Nyquist frequency over a fixed field of view?
- [x] Sample twice as many positions
- [ ] Double the bit depth
- [ ] Brighten every sample
:::solution
A denser spatial grid increases the sampling rate per unit length.
:::
:::

## Where this leads

Inspect individual frequency components in [[frequency/spectrum]] or see how randomness perturbs a fixed sample in [[pixels/sensor]].

:::summary
- Specify the field width when counting cycles.
- Frequencies separated by a whole sampling rate agree on the grid.
- Suppress frequencies above the destination limit before shrinking an image.
:::

## Exercises

:::exercise {level=1 check="12"}
Find the Nyquist limit in cycles across a row with 24 samples.
:::solution
Half the sample count is $24/2=12$.
:::
:::

:::exercise {level=1 check="-3"}
Fold 17 cycles into the signed principal interval for 20 samples.
:::solution
Subtract one sampling rate to get $17-20=-3$.
:::
:::

:::exercise {level=1 check="21"}
What is the smallest integer number of samples strictly exceeding twice a ten-cycle bandwidth?
:::solution
The first integer above 20 is 21.
:::
:::

:::exercise {level=2}
Which positive frequency below 12, if any, aliases to zero with 12 samples at zero phase?
:::solution
A zero-frequency alias requires $f=m(12)$. There is no such positive frequency strictly below 12.
:::
:::

:::exercise {level=2}
Why do 16 samples of a sine at eight cycles vanish when phase is zero?
:::solution
Every sampled angle is $\pi j$. The sine is zero at every integer multiple of $\pi$.
:::
:::

:::exercise {level=2}
Reduce a 60-pixel strip containing 11 cycles to 20 pixels. Give the signed folded frequency.
:::solution
The new rate is 20 samples per width. Subtracting 20 gives −9 cycles.
:::
:::

:::exercise {level=3}
The grid moves to $(j+1/2)/N$. What phase should the folded wave $f-N$ use to match frequency $f$ at phase zero?
:::hint
Evaluate the change in angle at one shifted sample.
:::
:::solution
The change of frequency subtracts $2\pi j+\pi$ from every angle. Adding $\pi$ to the folded phase leaves only full turns of difference.
:::
:::

:::exercise {level=3}
A grating has frequency vector $(11,3)$ on a $16\times16$ grid. Find an alias and explain the apparent tilt.
:::hint
Hold the vertical frequency fixed and fold horizontally.
:::
:::solution
Subtract 16 from the first component to obtain $(-5,3)$. The angular difference at sample $(i,j)$ is a multiple of $2\pi i$. Lines of constant phase have slope $-11/3$ originally and $5/3$ after folding.
:::
:::
