The last seconds of a quiet fade contain values much smaller than a single step in a low-resolution export. Rounding each value to the nearest available code can turn a smooth fade into a repeating pattern and eventually a run of zeros. A small, carefully chosen noise added before rounding changes the character of that error. This experiment magnifies the process so you can inspect it one sample at a time.

## Measure the grid in amplitude

:::definition Least significant bit {#def-lsb}
For signed integer PCM normalised so the negative endpoint is −1, one **least significant bit** or LSB corresponds to the spacing between adjacent representable values. With $b$ bits the step is $\Delta=2^{1-b}$. The positive endpoint is one step below +1. Our low-level test stays well away from both limits.
:::

:::definition Triangular dither {#def-dither}
**Dither** adds a small noise signal before a reduction in precision. The triangular probability density function, abbreviated TPDF, can be obtained by subtracting two independent uniform random values, each spanning one step. The resulting dither spans approximately −1 to +1 LSB, with values around zero more common than values near either extreme.
:::

:::example How coarse is eight bits?
Calculate the step for an eight-bit illustration. What happens if the signal peak is −60 dBFS?
:::solution
There are 256 codes across a nominal span of two, giving a step of $1/128=0.0078125$. A −60 dBFS sine reaches amplitude 0.001, or 0.128 LSB. Every sample is closer to zero than to either neighbouring code. Without dither the rounded result is entirely zero.
:::
:::

:::theorem Separate signal, dither and error {#the-error}
For input $x$ and dither $u$ measured in LSB, the output code is $q=\operatorname{round}(x/\Delta+u)$. The plotted error relative to the original is $e=q-x/\Delta$ LSB. With dither disabled, $u=0$ and the error magnitude is at most half an LSB away from overload.
:::

:::proof
Divide the original amplitude by the step to express it on the integer grid. Add the noise in grid units and choose the nearest integer. Subtract the original unrounded value to include both the added noise and the final rounding in the error. With noise present this total can exceed half a step.
:::

:::widget wordlength
title: Reduce bit depth and inspect dither
bits: 8
level: -48
noise: 1
caption: At eight bits and −48 dBFS, save the dithered case. Turn Dither to zero and inspect the repeating error across three cycles. Lower the signal to −60 dBFS and toggle dither again. Raise precision to twelve bits at −48 dBFS. Compare the step as well as the error in step units.
:::

:::example Near the rounding boundary
At eight bits and −48 dBFS, does the undithered sine vanish completely?
:::solution
The amplitude is about 0.003981. Divide by 0.0078125 to obtain roughly 0.510 LSB. A few samples near the crests can round to a neighbouring code. The repeating pattern of those decisions can be strongly related to the source waveform.
:::
:::

## Interpret the error pattern

:::example A larger error reading
The default short example shows about 0.359 LSB RMS error without dither and 0.489 with it. Why might the latter still be useful?
:::solution
The undithered error repeats with the waveform. Dither can exchange signal-related distortion for a steadier noise floor and preserve low-level information statistically. A single RMS number omits that distinction. Listen to the final fade in an actual delivery copy at a sensible monitoring level.
:::
:::

:::example Four more bits
What changes if you move from eight to twelve bits while keeping the same source level?
:::solution
Each bit halves the step. Four more bits reduce it by a factor of sixteen, to about 0.00048828. The same −48 dBFS peak spans about 8.15 LSB. An RMS error near half a step now corresponds to a much smaller absolute signal.
:::
:::

:::intuition Document the last precision change
Keep a high-precision master of your own project. Make a delivery copy at the requested integer word length. Complete any gain, sample-rate conversion and fade operations before the final dither and quantisation step. Check whether the export dialog or a final plug-in supplies dither and choose one intended source for that conversion. Save an additional comparison copy with dither disabled. Examine the same quiet fade and record the settings with both file names. Return to the high-precision master for any later changes.
:::

:::quiz
Where does the triangular noise enter this experiment?
- [ ] After the final integer file has been written
- [ ] In the transport clock
- [x] Immediately before rounding
:::solution
The noise influences which integer code is selected for each sample.
:::
:::

:::warning A short deterministic illustration
The lab uses a repeatable pseudo-random sequence and only 96 samples. It illustrates error patterns and cannot characterise long-term noise statistics or certify a dither algorithm. Its intentionally low bit depths make small effects visible. Delivery precision follows the brief.
:::

:::history Dither in a mastering workflow
[iZotope’s introduction to dither](https://izotope.com/community/blog/what-is-dithering-in-audio) discusses the last reduction in bit depth. Note the difference between changing the word length of stored samples and changing how often samples are taken.
:::

## Where this leads

Investigate what remains after subtracting a reconstructed mix in [[print/stems]].

:::summary
- One LSB measures the spacing of adjacent codes.
- Nearest rounding can produce signal-related error.
- Dither changes the distribution and pattern of error.
- Keep an earlier high-precision version for revisions.
:::

## Exercises

:::exercise Code count {level=1 check="256"}
How many codes fit in eight bits?
:::solution
Two to the eighth power gives 256.
:::
:::

:::exercise Rounding limit {level=1 check="0.5"}
Away from overload, find maximum nearest-rounding error in LSB with dither off.
:::solution
The midpoint lies half a step from either code.
:::
:::

:::exercise One bit {level=1 check="2"}
Adding one bit divides the step by what factor?
:::solution
Two times as many codes halve the step.
:::
:::

:::exercise Four bits {level=2 check="16"}
How many times smaller is a twelve-bit step than an eight-bit step?
:::solution
Four halvings give a factor of sixteen.
:::
:::

:::exercise Very quiet sample {level=2 check="0"}
Without dither, which integer does +0.128 LSB round to?
:::solution
The nearest integer is zero.
:::
:::

:::exercise A different decision {level=2 check="1"}
Input is 0.4 LSB and dither adds 0.3 LSB. Which output code is selected?
:::solution
The sum 0.7 rounds to one.
:::
:::

:::exercise Compare in absolute units {level=3}
Two tests each report 0.5 LSB RMS error, one at eight bits and one at twelve. Compare their absolute RMS errors.
:::hint
Multiply the reading by the step.
:::
:::solution
At eight bits the error is 0.00390625. At twelve it is about 0.00024414, sixteen times smaller. Equal LSB counts refer to different grid sizes.
:::
:::

:::exercise A fade requested after export {level=3}
A delivered integer file needs a new fade. The high-precision master is available. Where should the change happen?
:::hint
Choose the least altered source.
:::
:::solution
Edit the high-precision master, then make a new delivery conversion with the intended final dither. This avoids repeated processing and precision reduction of an already quantised copy.
:::
:::
