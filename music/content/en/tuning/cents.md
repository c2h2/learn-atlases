A tuner reads seven cents sharp. On one note that calls for about a hertz of correction. On a higher note it can take several hertz. The mark on the tuner measures an interval. To use it, turn an equal movement on the display into the appropriate frequency ratio.

## Divide the octave equally

:::definition Twelve-tone equal temperament {#def-equal}
In **twelve-tone equal temperament** each consecutive semitone has the same frequency ratio $s$. Twelve steps double frequency, so $s^{12}=2$ and $s=2^{1/12}$, about 1.059463.
:::

Apply that ratio repeatedly. Starting at $f_0$, a signed step count $n$ gives $f_n=f_0 2^{n/12}$. A negative count goes down. The repeated multiplication explains why the same keyboard spacing covers larger gaps in hertz higher up the instrument.

:::example The key next to A4
Find the next higher equal-tempered key above 440 Hz.
:::solution
Multiply by $2^{1/12}$ to get approximately 466.164 Hz. The gap is about 26.164 Hz. Starting at 220 Hz halves that gap to about 13.082 Hz.
:::
:::

:::definition Cent {#def-cent}
A **cent** is one hundredth of an equal-tempered semitone. An octave contains 1200 cents. The signed size of a frequency ratio $r$ is $c=1200\log_2 r$.
:::

:::theorem An additive ruler {#the-logarithm}
To combine intervals, add their cent values. To turn an interval of $c$ cents back into a ratio, use $r=2^{c/1200}$.
:::

:::proof
The frequency ratios of successive steps multiply. Taking a base-two logarithm changes that product into a sum. The factor 1200 assigns an octave exactly 1200 units. Exponentiation reverses these operations.
:::

:::quiz
How many cents are in an equal-tempered major third?
- [ ] 300
- [ ] 386
- [x] 400
:::solution
It spans four equal semitones of 100 cents each.
:::
:::

## Compare a pure ratio with the keyboard

:::widget cents
steps: 7
offset: 0.0
caption: Choose M3. Slide the blue marker to the purple one and note the sign of the correction. Repeat at P5. The purple marker is the target’s deviation from equal temperament.
:::

:::example A narrow major third
Find the difference between a pure 5:4 third and its equal-tempered version.
:::solution
The pure size is $1200\log_2(5/4)\approx386.314$ cents. Subtract 400 to get −13.686 cents. Lower the upper note by about 13.7 cents if the bass stays fixed.
:::
:::

:::example A slightly wider fifth
Find the equivalent correction for a pure fifth.
:::solution
The pure ratio $3/2$ spans about 701.955 cents. The equal-tempered fifth is 700 cents. The upper tone goes up by about 1.955 cents. The opposite sign matters when using a tuner.
:::
:::

:::warning Name the reference first
The sign of a correction depends on the direction of comparison. An equal-tempered major third is about 13.7 cents wider than a pure one. A pure major third is about 13.7 cents narrower than an equal-tempered one. Always name the target before moving the pitch.
:::

:::example Changing the reference pitch
A group tunes A4 to 442 Hz instead of 440 Hz. What is the change in cents?
:::solution
The ratio is $442/440$. Its signed distance is about 7.85 cents. If every pitch moves by the same ratio, the equality of the semitone steps survives the change of reference.
:::
:::

:::quiz
What happens to a ten-cent offset in hertz if both pitches double?
- [ ] It stays constant
- [x] It doubles
- [ ] It halves
:::solution
The ratio remains fixed. The difference between twice each frequency is twice the old difference.
:::
:::

:::history A unit for comparison
In 1885 Alexander J. Ellis used cents to compare intervals in [scales from different traditions](https://books.google.com/books/about/On_the_Musical_Scales_of_Various_Nations.html?id=sNtDAAAAYAAJ). The unit can describe a measured interval without assuming that the musicians themselves use equal temperament.
:::

## Where this leads

Repeat the fifth twelve times in [[tuning/fifths]]. Use [[sound/beats]] to compare the frequencies of nearby upper harmonics.

:::summary
- An equal-tempered semitone has ratio $2^{1/12}$.
- One octave equals 1200 cents.
- Add cents when multiplying ratios.
- A pure major third is narrower and a pure fifth wider than its equal-tempered counterpart.
:::

## Exercises

:::exercise Seven steps {level=1 check="700"}
How many cents are in an equal-tempered fifth?
:::solution
Seven semitones of 100 cents give 700 cents.
:::
:::

:::exercise Return to ratios {level=1 check="2"}
What frequency ratio corresponds to 1200 cents?
:::solution
The exponent is one, so the ratio is two.
:::
:::

:::exercise Downward {level=1 check="-300"}
Give the signed cent value of three equal semitones down.
:::solution
Three steps give 300 cents. The downward direction gives −300.
:::
:::

:::exercise A pure fifth {level=2 check="660"}
Find the exact frequency in Hz a pure fifth above 440 Hz.
:::solution
Use $440\times3/2=660$ Hz.
:::
:::

:::exercise Which adjustment? {level=2}
A 220 Hz bass supports an equal-tempered major third. Find its frequency and the pure target.
:::solution
Equal temperament gives $220\cdot2^{4/12}\approx277.18$ Hz. The pure target is $220\times5/4=275$ Hz, so lower the upper tone.
:::
:::

:::exercise Inverse moves {level=2 check="0"}
An adjustment of +17 cents is followed by −17 cents. Find the net change in cents.
:::solution
Add the two signed values. Their sum is zero.
:::
:::

:::exercise The halfway pitch {level=3}
What frequency lies halfway in cents from 220 Hz to 440 Hz? Compare it with 330 Hz.
:::hint
Use the geometric mean.
:::
:::solution
Half an octave is 600 cents, a ratio of $\sqrt{2}$. The result is about 311.13 Hz. The arithmetic midpoint 330 Hz instead forms a pure fifth with 220 Hz.
:::
:::

:::exercise Two tuning instructions {level=3}
A pure fifth above 440 Hz is reported as two cents sharp on a tuner using equal temperament. Is a mistuning necessarily present?
:::hint
Compare both measurements in cents above 440 Hz.
:::
:::solution
No. A pure fifth exceeds the equal-tempered target by about 1.955 cents. Rounding to whole cents gives the observed display. The intended tuning determines the correction.
:::
:::
