A scanner introduces a faint repeating stripe into an otherwise uniform field. You suspect that a particular oscillation repeats three times along each row. Count peaks and the answer may depend on where the row begins and how much noise is present. A more direct test multiplies the samples by a wave of the proposed frequency and adds the results. It takes two such comparisons to cover every possible alignment of the stripes.

## Measuring against a pair of waves

:::definition Discrete Fourier transform
For a row $a_0,\ldots,a_{N-1}$, its **discrete Fourier transform** or DFT is $F_k=\sum_{j=0}^{N-1} a_j e^{-2\pi i jk/N}$, with $i^2=-1$ and $k=0,\ldots,N-1$. The real part is the dot product with a cosine. The imaginary part is the negative dot product with a sine.
:::

Picture the complex exponential as an arrow of unit length. At bin $k$ its angle decreases by $2\pi k/N$ for each successive sample. Scale that arrow by the sample and add it to the running vector. A pattern aligned with the rotating weights builds a large resultant. Unrelated contributions can largely cancel over a whole number of periods.

:::definition Magnitude and phase
For $F_k=u+iv$, its **magnitude** is $\sqrt{u^2+v^2}$ and its **phase** is the angle of $(u,v)$ measured from the positive real axis. Use the two-argument arctangent to retain the quadrant. A zero coefficient has no defined phase. The experiment divides each coefficient by $N$ for display.
:::

:::example Four samples, one turn
At bin one, transform the row $(2,1,0,1)$. Give the unnormalised coefficient and the displayed magnitude.
:::solution
The four arrows are $1,-i,-1,i$. Their weighted sum is $2-i+0+i=2$. Its magnitude divided by four is 0.5. At bin zero every arrow equals one and the normalised sum gives the row mean of one.
:::
:::

## Why the other frequencies cancel

:::theorem Orthogonality on a complete row
For integer frequencies $r$ and $k$, the average of $e^{2\pi i(r-k)j/N}$ over the $N$ sample positions is one when $r-k$ is a multiple of $N$, and zero otherwise.
:::

:::proof
Let $z=e^{2\pi i(r-k)/N}$. If $z=1$, every term equals one. Otherwise multiply the sum $1+z+\cdots+z^{N-1}$ by $1-z$. The interior powers cancel and leave $1-z^N=0$ because $r-k$ is an integer. Division by the nonzero factor proves that the original sum vanishes.
:::

The same identity explains reconstruction. Multiply each coefficient by the corresponding positive-angle wave, add over frequency and divide by $N$. Substitute the defining sum for each coefficient. The inner sum over frequency cancels every original sample except the one at the requested position. Keeping every complex coefficient therefore preserves the complete finite row.

$$
a_j=\frac1N\sum_{k=0}^{N-1} F_k e^{2\pi i jk/N}.
$$

:::example Predicting the laboratory peak
A unit cosine has three cycles in a row of 32 samples and phase 30 degrees. What is $F_3/32$?
:::solution
Write the cosine as half the sum of two conjugate exponentials. At bin three only the positive-frequency term survives, giving $e^{i\pi/6}/2\approx0.433+0.250i$. The other half appears at bin $32-3=29$.
:::
:::

:::widget spectrum
title: Fourier coefficients
freq: 3
bin: 3
phase: 30
caption: Move the selected bin one step away from three. Inspect the phase reading as well as magnitude. Return to three, save the values and move phase from 30 to 90 degrees. The grey reference above is the cosine basis for the selected bin. Explain how its dot product can vanish while the measured wave remains strong.
:::

:::example A pure sine
Find the normalised bin-one coefficient for $(0,1,0,-1)$.
:::solution
The two nonzero contributions are $-i$ and $-i$. Divide their sum by four to obtain $-i/2$. The magnitude is 0.5 and phase is −90 degrees. Comparing only the real part would miss this pattern entirely.
:::
:::

:::example A special end bin
Transform $(1,-1,1,-1)$ at bin two. Why is the normalised magnitude one?
:::solution
The basis at the Nyquist frequency alternates exactly like the row. All four products are one. Positive and negative bin two coincide modulo four, so there is only one coefficient carrying this oscillation.
:::
:::

In a scanner test, repeat the projection on many blank rows and compare the phase as well as the amplitude. A stripe tied to the same sensor columns should give similar phases. If the phases drift from row to row, averaging complex coefficients can make the pattern disappear even when the individual magnitudes stay large. Average magnitudes to ask about typical strength, or retain complex values to ask about a pattern locked to one position.

:::warning Finite windows can spread a peak
The experiment contains an integer number of periods. A 3.4-cycle cosine has no exact matching bin on the same row. Its energy spreads across bins, especially when extending the row periodically creates a jump at the join. Report the window and its length when comparing spectra. Treat phases of nearly zero coefficients with caution.
:::

:::history A fast Fourier algorithm (1965)
Cooley and Tukey published a factorisation that made discrete Fourier transforms economical to compute on digital machines. An FFT evaluates the same set of coefficients as the direct sums shown here.
:::

:::quiz
A constant of 7 is added to every sample. What changes in the normalised DFT?
- [ ] Every magnitude gains 7
- [x] The real zero-frequency coefficient gains 7
- [ ] Every phase rotates by 7 degrees
:::solution
A constant projects only onto the zero-frequency basis.
:::
:::

## Where this leads

Extend the calculation from a row to a full grid in [[frequency/phase]].

:::summary
- Fix the sign convention and normalisation before comparing spectra.
- Two quadrature projections reveal both phase and magnitude.
- The inverse sum reconstructs every sample when all coefficients are retained.
:::

## Exercises

:::exercise {level=1 check="16"}
A four-pixel constant row has value 4. Give the unnormalised DC coefficient.
:::solution
At zero frequency the four values add to 16.
:::
:::

:::exercise {level=1 check="5"}
Find the magnitude of $3-4i$.
:::solution
The magnitude is $\sqrt{9+16}=5$.
:::
:::

:::exercise {level=1 check="27"}
In a real row of length 32, which bin partners bin five?
:::solution
The partner index is $32-5=27$.
:::
:::

:::exercise {level=2}
Find the normalised DC coefficient of $(3,2,1,6)$.
:::solution
Its mean is $12/4=3$.
:::
:::

:::exercise {level=2}
Transform a row containing one unit at index zero and zeros elsewhere.
:::solution
The only contributing factor is the exponential at zero angle, so every unnormalised coefficient equals one.
:::
:::

:::exercise {level=2}
How many nonredundant bins does the lab display for 32 real samples, including DC and Nyquist?
:::solution
Indices 0 through 16 inclusive give 17. Bins 1 through 15 have conjugates on the omitted side.
:::
:::

:::exercise {level=3}
Prove conjugate symmetry for the DFT of a real row.
:::hint
Separate one complete turn per sample.
:::
:::solution
Replacing $k$ by $N-k$ changes the exponential to $e^{-2\pi i j}e^{2\pi i jk/N}$. The first factor is one. Real sample values are unchanged by conjugation, so the entire sum is the conjugate of $F_k$.
:::
:::

:::exercise {level=3}
A length-eight row has only two nonzero unnormalised coefficients, $F_1=4i$ and $F_7=-4i$. Reconstruct sample 2.
:::hint
Use the positive-angle inverse formula.
:::
:::solution
At index two the inverse basis factors are $i$ and $-i$. The sum is $4i(i)-4i(-i)=-8$. Divide by eight to obtain −1.
:::
:::
