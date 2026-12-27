You know the source was a single 100 Hz cosine. A short spectrum shows a tall line at 104 Hz and a slightly shorter one at 96 Hz, with several smaller neighbours. Before looking for a second source, ask which frequencies the measurement actually tested.

## Choose the frequency grid

:::definition Fourier bin {#def-bin}
The **discrete Fourier transform** (DFT) compares $N$ samples with sinusoids that fit whole numbers of cycles into an $N$-sample period. **Bin** $k$ tests $k$ cycles in that period. At sample rate $f_s$, the corresponding frequency is $f_k=kf_s/N$.
:::

For each bin, multiply the samples by a cosine and sum. Repeat with a sine a quarter cycle away. The two sums are coordinates of one response. Their combined length detects a component regardless of its initial phase when the wave lies on the grid away from zero and the half-rate boundary.

:::theorem Grid spacing and observation time {#the-spacing}
A transform of $N$ recorded samples spans a period $T=N/f_s$. Adjacent test frequencies differ by $\Delta f=f_s/N=1/T$.
:::

:::proof
Adding one cycle to the same observation period adds $1/T$ cycles per second. The interval from the first sample to the last is only $(N-1)/f_s$. The DFT period includes the final step from the last sample to the first of the next repeated block.
:::

:::example Test the grid
With 128 samples at 1024 Hz, which two bins surround a 100 Hz tone?
:::solution
The period is 0.125 s and the step is 8 Hz. Bin 12 lies at 96 Hz and bin 13 at 104 Hz. The input completes 12.5 cycles per block.
:::
:::

:::widget spectrum
hz: 100.0
samples: 128
window: rect
caption: At 100 Hz and 128 samples, compare the blue lines with the dashed input marker. Change the input to 104 Hz and switch between the two windows. Return to 100 Hz with a rectangular window and increase the length to 256 samples. Predict the tallest line before checking.
:::

:::example One more block
How does a 256-sample record change the 100 Hz result?
:::solution
The step shrinks to 4 Hz. The 100 Hz wave completes 25 cycles. With a rectangular window all of the positive-frequency amplitude appears at bin 25 in this ideal case.
:::
:::

:::quiz
What is the frequency spacing for 512 samples at 1024 Hz?
- [x] 2 Hz
- [ ] 4 Hz
- [ ] 512 Hz
:::solution
The block spans half a second. One additional cycle per block means two cycles per second.
:::
:::

## Choose how to end a record

:::definition Window and leakage {#def-window}
A **window** multiplies the samples by chosen weights before the transform. Rectangular weighting keeps each sample unchanged. **Spectral leakage** spreads a component’s response across bins as a consequence of observing it for finite time. A fractional cycle at the boundary can produce strong leakage under rectangular weighting.
:::

The lab’s periodic Hann window uses $w[n]=0.5-0.5\cos(2\pi n/N)$. It reduces the contribution of the ends, lowering distant sidelobes at the price of a wider central lobe. The lab displays only 0 through 224 Hz. Each nonzero line shown is twice the length of its weighted sine and cosine sums divided by the sum of the window weights. Zero frequency uses no doubling.

:::example Three lines for one tone
Use the periodic Hann window with 104 Hz and 128 samples. What are the two neighbours of the unit central peak?
:::solution
The neighbours at 96 and 112 Hz each have amplitude 0.5. Multiplying the tone by the cosine part of the window creates responses one bin to either side. The source still contains just one tone.
:::
:::

:::example Check the tallest bin
At the original 100 Hz with 128 samples and a rectangular window, how far is the tallest bin from the known frequency?
:::solution
The calculated peak is near amplitude 0.648 at 104 Hz. A largest-bin estimate is 4 Hz high. The 96 Hz line is almost as tall. This small difference between neighbours depends on the finite data.
:::
:::

:::warning A denser plot can still miss a pair
Appending zeros before a longer transform gives more points on the spectrum of the same short record. It helps locate a peak but supplies no further observations. To distinguish close steady components, recording a longer interval can narrow the main lobe in hertz. Fast changes during that interval may then be harder to locate in time.
:::

:::quiz
Which feature of a Hann window can help reveal a weak component far from a strong one?
- [ ] A faster sample clock
- [x] Lower distant sidelobes
- [ ] Additional recorded seconds
:::solution
Lower sidelobes let less of the strong response spread into the distant region.
:::
:::

:::history Computing the same transform faster
Cooley and Tukey’s [1965 paper](https://web.stanford.edu/class/cme324/classics/cooley-tukey.pdf) described an efficient factorisation of the DFT. An FFT computes the same frequency grid. The lab uses direct sums for clarity. Compare the [Hann window examples](https://www.dsprelated.com/freebooks/mDFT/Hann_Window_Spectrum_Analysis.html) for another view.
:::

## Where this leads

Return to [[timbre/partials]] and ask how long a recording should be to separate the partials. Connect very close frequencies with the slow amplitude changes in [[sound/beats]].

:::summary
- A DFT tests discrete frequencies fixed by rate and length.
- A single tone can leave several visible lines.
- Window choice trades central width against leakage farther away.
- Longer observations and zero padding have different effects.
:::

## Exercises

:::exercise A short grid {level=1 check="16"}
Find the bin spacing in hertz for 64 samples at 1024 Hz.
:::solution
Divide 1024 by 64 to get 16 Hz.
:::
:::

:::exercise Block time {level=1 check="250"}
How many milliseconds does a 256-sample DFT period span at 1024 Hz?
:::solution
The period is 0.25 seconds or 250 ms.
:::
:::

:::exercise A labelled bin {level=1 check="96"}
Bin 6 is measured with a spacing of 16 Hz. Find its frequency in hertz.
:::solution
The index starts at zero, so $6\times16=96$ Hz.
:::
:::

:::exercise Locate a tone {level=2 check="14"}
With 128 samples at 1024 Hz, which bin index corresponds to 112 Hz?
:::solution
The step is 8 Hz and $112/8=14$.
:::
:::

:::exercise Cycles per block {level=2 check="12.5"}
How many cycles of a 100 Hz wave fit in 128 samples at 1024 Hz, counting a full DFT period?
:::solution
Multiply 100 Hz by 0.125 s to get 12.5 cycles.
:::
:::

:::exercise Set the spacing {level=2 check="512"}
How many measured samples give a 2 Hz bin spacing at 1024 Hz without zero padding?
:::solution
Solve $N=1024/2=512$.
:::
:::

:::exercise Find an alignment {level=3}
Choose the shortest available block that puts 102 Hz exactly on the lab grid. Explain how you know.
:::hint
Check which grid spacings divide the frequency.
:::
:::solution
The possible spacings are 16, 8, 4 and 2 Hz. Only 2 divides 102 exactly, so select 512 samples. The tone falls on bin 51.
:::
:::

:::exercise Audit a measurement {level=3}
Two analysts present 512-point spectra at the same sample rate. One recorded 512 values, the other recorded 128 and appended zeros. What can you conclude?
:::hint
Separate measured duration from transform size.
:::
:::solution
Both show the same spacing between displayed frequencies. The first observes four times as long. For the same window family on the measured samples it has a narrower main lobe in hertz and can better distinguish close steady components.
:::
:::
