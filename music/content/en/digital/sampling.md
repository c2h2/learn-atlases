Imagine a recorder that writes one pressure value every millisecond. A colleague hands you a list beginning at a maximum. You find a 300 Hz cosine that matches every entry. Can you rule out a 700 Hz cosine? Drawing both waves through the same dots exposes what the clock has lost.

## From time to an index

:::definition Uniform sampling {#def-rate}
At **sample rate** $f_s$ samples per second, the interval between measurements is $T_s=1/f_s$. A continuous signal $x(t)$ becomes a sequence $x[n]=x(n/f_s)$, with integer index $n$. The sampled values can still have arbitrarily fine amplitude precision in this model.
:::

:::example Mark the sample times
At 1000 samples per second, when are samples 0 and 8 taken? How many dots include both ends?
:::solution
The spacing is 1 ms. Sample 0 occurs at time zero and sample 8 at 8 ms. The inclusive list 0 through 8 has nine values and eight gaps.
:::
:::

:::definition Alias {#def-alias}
An **alias** is an alternative frequency consistent with the same sample sequence. For a zero-phase cosine, subtract the nearest integer multiple of the sample rate and take the absolute value to obtain a frequency between zero and $f_s/2$. This upper edge is the **Nyquist frequency**.
:::

:::widget sampling
hz: 700
rate: 1000
caption: Keep the rate at 1000 Hz and compare the solid 700 Hz curve with the dashed curve at every dot. Change the input to 300 Hz. Then restore 700 Hz and raise the rate to 1600 Hz. Which information has changed?
:::

:::theorem An exact match {#the-fold}
At sample rate $f_s$, zero-phase cosines with frequencies $f$ and $f_s-f$ produce identical samples for every integer $n$.
:::

:::proof
The second cosine is sampled at angle $2\pi n-2\pi fn/f_s$. Remove the whole turns $2\pi n$. The remaining angle is the negative of the first one, and cosine is even. Adding further whole turns gives more matches.
:::

:::example A common sample
Compare 700 and 300 Hz at the first millisecond.
:::solution
One has completed 0.7 cycles and the other 0.3. Their angles are 252° and 108°. Both cosines are about −0.309. Between samples the two waves can differ considerably.
:::
:::

:::example Fold more than once
A 1300 Hz cosine is sampled at 600 Hz. Which frequency in the lowest band agrees with it?
:::solution
The nearest multiple of 600 is 1200 Hz. The difference is 100 Hz. Subtracting only one sample rate would have left 700 Hz, still above half the rate.
:::
:::

:::quiz
Which is the upper edge of the base band at 48000 samples per second?
- [ ] 12000 Hz
- [x] 24000 Hz
- [ ] 48000 Hz
:::solution
The Nyquist frequency is one half of the sample rate.
:::
:::

## Make reconstruction possible

A sufficient ideal condition for unique reconstruction of a low-pass signal is that all its frequency content lie strictly below half the sample rate in magnitude. This assumes exact values, uniform timing and a complete sequence. With this prior restriction, every admissible frequency has its own place. Reconstruction uses the surrounding samples together, going beyond straight lines between adjacent dots.

:::warning At exactly half the rate
Consider a sine at $f_s/2$ with zero initial phase. Its samples are $\sin(\pi n)=0$ for every integer. An entire oscillation can hide in the zero sequence. A cosine at that same frequency alternates signs. This dependence on phase makes the exact boundary unsuitable as a general guarantee.
:::

:::example Leave a transition band
A recorder must retain frequencies through 8000 Hz. With 20000 samples per second, how much room is there for a filter to roll off before the half-rate boundary?
:::solution
Half the rate is 10000 Hz, leaving 2000 Hz. An anti-aliasing filter reduces unwanted high frequencies before sampling. Its actual attenuation determines how much unwanted content still folds into the recording.
:::
:::

:::quiz
Can a later filter distinguish a genuine 300 Hz component from a 700 Hz cosine that has already folded to 300 Hz at a 1000 Hz rate?
- [ ] Yes, with more bits
- [ ] Yes, with more identical samples
- [x] No, the sample sequences can be identical
:::solution
Removing one would also remove the other. Suppression before sampling protects the information.
:::
:::

:::history From transmission to sampling
Nyquist studied transmission through a limited band in 1928. Shannon’s 1949 [communication paper](https://fab.cba.mit.edu/classes/S62.12/docs/Shannon_noise.pdf) gave a reconstruction argument. The [sampling diagrams](https://www.dspguide.com/ch03/2.htm) in Steven W. Smith’s guide offer further examples.
:::

## Where this leads

Once a measurement time has been chosen, decide which amplitudes can be stored in [[digital/bits]].

:::summary
- The sample interval is the reciprocal of the rate.
- Different frequencies can pass through exactly the same sample values.
- A strict band limit below half the rate avoids the boundary ambiguity.
- Attenuate unwanted high frequencies before they alias into the desired band.
:::

## Exercises

:::exercise A new clock {level=1 check="0.5"}
At 2000 samples per second, find the spacing in milliseconds.
:::solution
Divide 1000 ms by 2000 to get 0.5 ms.
:::
:::

:::exercise Half rate {level=1 check="4000"}
Find the Nyquist frequency in Hz for an 8000 Hz sample rate.
:::solution
Half of 8000 is 4000 Hz.
:::
:::

:::exercise A reflected frequency {level=1 check="200"}
Fold 800 Hz at a 1000 Hz rate. Give the result in hertz.
:::solution
The distance from 800 to 1000 is 200 Hz.
:::
:::

:::exercise A distant input {level=2 check="250"}
Fold a 4250 Hz cosine at a rate of 2000 Hz. Give hertz.
:::solution
The nearest multiple is 4000, leaving 250 Hz.
:::
:::

:::exercise An apparent constant {level=2 check="0"}
A zero-phase cosine completes exactly two cycles per sample interval. What frequency in Hz appears in the base band?
:::solution
Each sample equals one, so the sequence is constant at 0 Hz.
:::
:::

:::exercise Transition space {level=2 check="1500"}
A recorder retains through 6500 Hz and samples at 16000 Hz. Find the gap in Hz between that band edge and half the sample rate.
:::solution
Subtract 6500 from 8000 to get 1500 Hz.
:::
:::

:::exercise A failed boundary test {level=3}
A colleague demonstrates a visible cosine at exactly half rate and concludes all signals at that frequency are recoverable. Give a counterexample.
:::hint
Shift the phase by a quarter cycle.
:::
:::solution
A zero-phase sine at that frequency samples to all zeros, the same samples as silence. Its amplitude cannot be inferred.
:::
:::

:::exercise Choose another clock {level=3}
A source is known to be either 300 or 700 Hz. Select a second sample rate that separates them and give the two resulting base-band frequencies.
:::hint
Put both candidates below half the new rate.
:::
:::solution
Use 1600 Hz. Its half rate is 800 Hz, so both components remain at 300 and 700 Hz respectively. The new samples come from the original source.
:::
:::
