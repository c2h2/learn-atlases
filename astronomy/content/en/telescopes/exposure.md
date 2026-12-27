You have two minutes left before a target crosses the roofline. Four 30-second exposures and one 120-second exposure collect the same expected number of photons. Why might the single frame reveal a fainter star?

## What fluctuates after sky subtraction?

:::definition Shot noise
For independent arrivals at a steady rate, a **Poisson count** with mean $N$ has variance $N$ and standard deviation $\sqrt N$. In a linear detector we count photoelectrons. The sky and the source each contribute their own fluctuations.
:::

:::definition Read noise
**Read noise** is uncertainty added when charge is measured. Let $R$ denote the root-mean-square noise of a single read summed over the chosen set of source pixels. Use the same aperture in each frame.
:::

Suppose the mean sky level is known from a very large background region. Subtracting the mean removes the expected unwanted signal, while the actual sky photons that landed inside the aperture still vary from exposure to exposure. That randomness remains in the measurement.

:::theorem Signal-to-noise ratio of a sum
For source and sky rates $s,b$ in electrons per second, total integration $t$ in seconds and $n$ independent reads, the ratio is $\mathrm{S/N}=st/\sqrt{(s+b)t+nR^2}$. Assume unchanged conditions, negligible dark current and a precise sky estimate.
:::

:::proof
Adding the frames gives expected source count $st$. Independent variances add, so source and sky supply $st+bt$ and the reads add $nR^2$. Take one square root of the total variance. Adding the noise amplitudes directly would assume that every error reinforces the others.
:::

:::example A star alone
An ideal detector collects 400 electrons from one source with no background. Estimate its S/N.
:::solution
Shot noise has standard deviation 20 electrons. Dividing 400 by 20 gives a ratio of 20, or a 5% relative uncertainty.
:::
:::

:::example Add the sky
The same aperture also records 1200 sky electrons. How much precision remains after accurate sky subtraction?
:::solution
The mean source count stays at 400. The noise rises to $\sqrt{400+1200}=40$, so S/N falls to 10.
:::
:::

:::widget exposure
title: Exposure calculator
rate: 4
sky: 12
time: 120
frames: 4
caption: The aperture has a fixed 10-electron read noise per frame. Compare one and four frames at 120 seconds. Raise the sky rate and see how much the gap between the two curves changes.
:::

## Splitting the run

:::example Two minutes
Use a source rate of 4 and a sky rate of 12 electrons per second. What do four reads cost over 120 seconds?
:::solution
The signal is 480 electrons. Photon variance is 1920. One read gives $480/\sqrt{2020}=10.68$, while four give $480/\sqrt{2320}=9.97$. More reads cost about 7% in S/N.
:::
:::

:::example A bad frame
Suppose one of those four frames contains a trail and is rejected. Estimate the new ratio.
:::solution
Retaining 90 seconds and three reads gives $360/\sqrt{1440+300}=8.63$. A single exposure spoiled throughout could leave no useful measurement.
:::
:::

:::warning Where the estimate breaks
A saturated pixel no longer records incident light proportionally. Readout overheads reduce usable time, and calibration errors shared between frames can survive averaging. Check these effects before trusting a prediction made from random noise alone.
:::

:::quiz
When photon noise dominates and the rates stay fixed, what doubles S/N?
- [ ] Double exposure time
- [x] Quadruple exposure time
- [ ] Split the same time into four reads
:::solution
Signal grows in proportion to time and the noise grows as its square root.
:::
:::

:::history A repair in orbit (1993)
During the first servicing mission, astronauts installed corrective optics and a new camera that compensated for the mirror error. Sharper point images can also improve a faint-star measurement because a smaller aperture may admit less background at the same collected fraction of starlight.
:::

## Where this leads

Compare measurements across stars in [[light/magnitudes]].

:::summary
- Subtracting the mean sky leaves sky noise.
- Independent variances add.
- Each additional read adds $R^2$ to variance.
- Frame length also affects saturation and rejection losses.
:::

## Exercises

:::exercise {level=1 check="30"}
Find the Poisson standard deviation for a mean of 900 electrons.
:::solution
Take the square root of 900 to obtain 30 electrons.
:::
:::

:::exercise {level=1 check="500"}
A source yields 5 electrons per second for 100 seconds. What is its expected count?
:::solution
Multiply rate by time to obtain 500 electrons.
:::
:::

:::exercise {level=1}
What happens to sky shot noise if the average background is known exactly?
:::solution
It remains because the photons entering the source aperture fluctuate independently of the estimate.
:::
:::

:::exercise {level=2 check="20"}
Four independent reads each have 10 electrons of noise. Give the combined read noise in electrons.
:::solution
The variance is $4\times10^2=400$. Its square root is 20.
:::
:::

:::exercise {level=2}
Calculate S/N for 100 source electrons, 200 sky electrons and a single 10-electron read noise.
:::solution
The total variance is $100+200+100=400$. Divide 100 by 20 to get 5.
:::
:::

:::exercise {level=2}
With negligible read noise, how long does a source rate of 2 with a sky rate of 6 need for S/N of 10? Use electrons per second.
:::solution
Solve $2t/\sqrt{8t}=10$. Squaring gives $t/2=100$, so 200 seconds suffice.
:::
:::

:::exercise {level=3}
When do read variance and photon variance match if $s+b=20$ electrons per second and $R=10$ electrons per frame? Give the required duration of each equal frame.
:::hint
Equate variances in a single frame.
:::
:::solution
Per frame, solve $20t_f=100$. Each frame needs 5 seconds. Both variances then scale equally with the number of frames.
:::
:::

:::exercise {level=3}
Why can summing and averaging the same independent frames produce identical S/N?
:::hint
Consider the units of the standard deviation.
:::
:::solution
A mean divides the sum by the number of frames. That division rescales the standard deviation by exactly the same factor as the signal, so their ratio survives.
:::
:::
