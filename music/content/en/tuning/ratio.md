A string player wants to tune a fifth above a steady 220 Hz tone. Adding 110 Hz gives a satisfying match at 330 Hz. Should the player keep adding 110 Hz for higher fifths? One look at how many vibrations fit into the same span explains why a ratio travels better than a difference.

## Two clocks at different speeds

:::definition Frequency ratio {#def-ratio}
An ascending interval has **frequency ratio** $r=f_{\rm high}/f_{\rm low}$. For a pure fifth $r=3/2$. For a pure fourth $r=4/3$. For an octave $r=2$.
:::

:::definition Joint return {#def-return}
A **joint return** occurs when both oscillators again have their respective initial phases. A pair of sine waves then begins the same combined motion again. The waves need not start with the same phase as each other.
:::

:::theorem Whole cycles and reduced fractions {#the-integers}
Write the ratio as $p/q$ in lowest terms. The earliest positive joint return takes $q$ low cycles and $p$ high cycles, lasting $T=q/f_{\rm low}=p/f_{\rm high}$.
:::

:::proof
After $k$ low cycles the high oscillator has made $kp/q$ turns. That is an integer only when $k$ is a multiple of $q$, since $p$ and $q$ have no common factor larger than one. The smallest positive choice is $q$.
:::

:::widget ratio
ratio: 3:2
caption: Count the blue cycles on the lower row and the purple ones above. Try 3:2, then 5:4. Each trace runs only to the first joint return, so watch the time printed at the top.
:::

:::example The first fifth
Find the upper frequency and shared period for a pure fifth above 220 Hz.
:::solution
Multiply by $3/2$ to obtain 330 Hz. Two lower cycles take $2/220$ seconds, about 9.091 ms. In the same time the high tone completes three cycles.
:::
:::

:::example A second fifth
Find a pure fifth above 330 Hz. Compare it with adding 110 Hz.
:::solution
Multiplying by 1.5 gives 495 Hz. Adding 110 gives 440 Hz, whose ratio to 330 is $4/3$. The fixed difference produced a fourth this time.
:::
:::

:::quiz
Which pair gives a pure octave?
- [ ] 200 and 300 Hz
- [ ] 400 and 500 Hz
- [x] 300 and 600 Hz
:::solution
The upper frequency must be twice the lower, regardless of the gap in hertz.
:::
:::

## Adding intervals multiplies ratios

Write the three frequencies of two successive intervals as $a,b,c$. The first ratio is $b/a$ and the second is $c/b$. Their product cancels the intermediate frequency, leaving $c/a$. The rule works whether or not any one interval is a simple fraction.

:::example Two thirds
Stack a pure minor third of ratio $6/5$ above a pure major third of $5/4$. What is the outside interval?
:::solution
The product is $(5/4)(6/5)=3/2$. The outer notes give a pure fifth. Above 220 Hz the intermediate and final frequencies are 275 and 330 Hz.
:::
:::

:::example Complete the octave
What frequency ratio complements a pure fifth to an octave?
:::solution
Divide the target ratio by the known one. The result $2/(3/2)=4/3$ is a pure fourth. Simple subtraction would treat a ratio as a linear distance.
:::
:::

:::warning A common period is not an aesthetic verdict
A small integer ratio gives a short repeat and, for suitable complex tones, matching upper components. Consonance judgements also depend on register, spectrum, loudness and musical experience. A sustained interval on two sine oscillators tests only one part of that question.
:::

:::quiz
For the ratio 10:8, how many low cycles are needed for the first joint return?
- [ ] Eight
- [x] Four
- [ ] Five
:::solution
Reduce to 5:4 before reading the denominator.
:::
:::

:::history A ruler for strings
Mersenne’s seventeenth-century work on vibrating strings linked lengths, tensions and frequencies. With the same tension and mass per unit length, a string reduced to two thirds of its original vibrating length rises by a fifth in the ideal model.
:::

## Where this leads

Turn ratios into additive units in [[tuning/cents]]. To see why the length ratio runs in the opposite direction, open [[instruments/string]].

:::summary
- The ratio of two frequencies specifies the interval in this model.
- Reduce the fraction before reading the two cycle counts.
- Successive interval ratios multiply.
- The octave complement of ratio $r$ has ratio $2/r$.
:::

## Exercises

:::exercise A simple fifth {level=1 check="300"}
Find the upper frequency in Hz a pure fifth above 200 Hz.
:::solution
Multiply 200 by 1.5 to obtain 300 Hz.
:::
:::

:::exercise Count the lower cycles {level=1 check="2"}
At ratio 3:2 how many lower cycles occur before the first joint return?
:::solution
The reduced denominator is 2. The lower tone completes two cycles.
:::
:::

:::exercise A major third {level=1 check="250"}
Find the frequency in Hz a 5:4 third above 200 Hz.
:::solution
One quarter of 200 is 50, so five quarters give 250 Hz.
:::
:::

:::exercise Measure the joint return {level=2 check="16"}
The lower frequency is 250 Hz, with ratio 5:4. Find the return time in ms.
:::solution
Four cycles take $4/250$ seconds, or 16 ms.
:::
:::

:::exercise Complete a third {level=2}
Find the octave complement of $5/4$.
:::solution
The ratio is $2/(5/4)=8/5$. Check that multiplying the two gives 2.
:::
:::

:::exercise Two pure fifths {level=2 check="9"}
Stack two 3:2 fifths above 4 Hz as a mathematical example. What frequency results in Hz?
:::solution
The first step gives 6 Hz and the second gives 9 Hz.
:::
:::

:::exercise Match harmonics {level=3}
At a 5:4 major third, which lowest harmonic of each tone has a common frequency?
:::hint
Find integers making the two frequencies equal after multiplication.
:::
:::solution
If the lower tone is $f$, the upper is $5f/4$. Its fourth harmonic is $5f$, the fifth harmonic of the lower. No smaller positive pair works because the fraction is reduced.
:::
:::

:::exercise A surprising return {level=3}
Find the earliest shared return for 440 and 442 Hz. Compare it with the period of either tone.
:::hint
Divide both frequencies by two before counting.
:::
:::solution
The ratio reduces to $221/220$. The lower wave takes $220/440=0.5$ seconds for its 220 cycles. Each individual period is only about 2.3 ms, so a long joint period can coexist with rapid individual motion.
:::
:::
