At one sampling instant the measured amplitude is 0.30 of full scale. A recorder with only three bits available must describe that value using one of eight labels. Where do the boundaries lie, and what number should the decoder return when it reads the chosen label?

## Build a staircase

:::definition Uniform quantisation {#def-quantiser}
A **quantiser** assigns each measured value to one of a finite set of outputs. With $B$ bits we have $N=2^B$ binary codes. In this lab the input range from −1 to 1 is divided into $N$ equal cells of width $\Delta=2/N$. Each cell returns its midpoint.
:::

Number the cells from zero. Add 1 to the input $x$ so the lower edge becomes zero, then divide by the step and round down. The resulting index is $i=\lfloor(x+1)/\Delta\rfloor$. At the upper endpoint 1, cap it at $N-1$. A value on an internal boundary goes into the cell on the right.

:::example Encode a sample
Encode 0.30 with three bits. Find the code and the reconstructed value.
:::solution
There are eight cells of width 0.25. The quotient $1.30/0.25=5.2$ gives index 5, written 101 in binary. Its cell runs from 0.25 up to 0.50 and returns 0.375.
:::
:::

:::widget bits
bits: 3
value: 0.3
caption: Keep three bits and move the input from 0.30 towards 0.50. Watch the signed error pass through zero, then jump at the next boundary. Increase the bit count while holding the input fixed. Read the step size after each change.
:::

:::definition Signed error {#def-error}
The reconstructed output is $y=-1+(i+1/2)\Delta$. Here the **quantisation error** is $e=y-x$. A positive value means the output lies above the input, as it does by 0.075 in the preceding example.
:::

:::example A negative input
At two bits, what happens to an input of −0.60?
:::solution
The step is 0.50. The first cell spans −1 to −0.50. Its index 0 is written 00, and its midpoint is −0.75. The error is $-0.75-(-0.60)=-0.15$.
:::
:::

:::quiz
Which code does this three-bit model give to exactly zero?
- [ ] 000
- [ ] 011
- [x] 100
:::solution
Zero lies on the boundary between indices 3 and 4. The rule chooses index 4, so the output is +0.125.
:::
:::

## What each extra bit buys

:::theorem Worst-case error in range {#the-bound}
For inputs within the chosen range, $\lvert e\rvert\leq\Delta/2=2^{-B}$. One extra bit halves this bound at fixed full scale.
:::

:::proof
The midpoint is at most half a cell from either end. Adding one binary digit permits twice as many labels, so every cell has half the original width and its midpoint is twice as close to its edges.
:::

:::example A larger error at one value
At three bits, input 0.375 is reconstructed exactly. What does a fourth bit do to that particular value?
:::solution
The new step is 0.125. The old midpoint sits on a new edge. The right-hand cell returns 0.4375, producing error 0.0625. A tighter worst-case bound can coexist with a larger error at a single input.
:::
:::

:::warning Choose a coding convention
This is a midpoint or mid-rise model with unsigned cell indices. Many audio formats use signed integers and represent digital zero exactly. Their code meanings differ. Inputs beyond the allowed range may clip to a limiting value. Clipping can exceed the half-step error bound by a large margin.
:::

## Budget for a recording

Uncompressed pulse-code modulation, or PCM, stores a code for each sample of each channel. For a duration $t$ seconds with $C$ channels, a sample rate $f_s$ per channel and $B$ bits per sample, tightly packed data require $tf_sCB$ bits. Divide by eight for bytes. File headers, padding and compression can change a stored file’s size.

:::example Ten seconds in stereo
Find the raw size of ten seconds of two-channel 16-bit PCM at 48000 samples per second per channel.
:::solution
Multiply $10\times48000\times2\times16=15360000$ bits. This is 1920000 bytes, or 1.92 decimal megabytes.
:::
:::

:::quiz
Which change doubles the number of possible codes per sample?
- [x] Add one bit
- [ ] Double the sample rate
- [ ] Record a second channel
:::solution
A new bit can take two values for every old bit pattern.
:::
:::

:::history Two decisions in one converter
Shannon’s 1949 work discusses pulse-code modulation in communication. Treating [sampling and quantisation](https://dspguide.com/ch3.htm) separately helps identify which errors follow from timing and which follow from the amplitude code.
:::

## Where this leads

Inspect the frequencies in a finite sequence of samples in [[digital/spectrum]].

:::summary
- Each extra bit doubles the available code count.
- Our decoder returns a cell midpoint and our error is output minus input.
- The half-step error limit assumes an input within range.
- Raw PCM size depends on duration, rate, channels and stored bits per sample.
:::

## Exercises

:::exercise Code count {level=1 check="32"}
How many codes can five bits represent?
:::solution
Compute $2^5=32$.
:::
:::

:::exercise Cell width {level=1 check="0.125"}
Find the step for four bits over the lab range.
:::solution
Divide 2 by 16 to get 0.125.
:::
:::

:::exercise Highest index {level=1 check="7"}
Which decimal index represents input 1 in the three-bit lab?
:::solution
Eight indices run from 0 through 7. Cap the endpoint at 7.
:::
:::

:::exercise Decode 011 {level=2 check="-0.125"}
Find the midpoint for code 011 at three bits.
:::solution
Index 3 gives $-1+3.5\times0.25=-0.125$.
:::
:::

:::exercise An error bound {level=2 check="0.0625"}
What is the largest absolute error in range for four bits?
:::solution
Take half of the step 0.125 to get 0.0625.
:::
:::

:::exercise Mono file {level=2 check="96000"}
Find the raw byte count of 3 s of 16-bit mono PCM at 16000 samples per second.
:::solution
Two bytes per sample give $3\times16000\times2=96000$ bytes.
:::
:::

:::exercise A tolerance {level=3}
How many bits are needed to guarantee absolute error at most 0.01 over the input range?
:::hint
Compare successive powers of two with 100.
:::
:::solution
Six bits allow $1/64\approx0.0156$, whereas seven allow $1/128\approx0.00781$. Seven bits suffice and are minimal.
:::
:::

:::exercise A different storage rule {level=3}
A format stores each 24-bit sample in a 32-bit slot. For one second of stereo at 48000 samples per second, how much more space is used than tightly packed data?
:::hint
Find the additional bytes per sample first.
:::
:::solution
Each sample takes one extra byte. There are $2\times48000=96000$ channel samples, hence 96000 extra bytes.
:::
:::
