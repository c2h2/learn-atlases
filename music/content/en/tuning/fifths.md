Tune a chain of twelve pure fifths above C. The final letter is B♯, normally played on a C key. Now tune seven pure octaves from the same starting C. The second route leads to a slightly lower pitch. Which of the two perfectly reasonable instructions has to give way on a keyboard?

## Count in two units

:::definition A chain of fifths {#def-stack}
A **chain of fifths** applies the same ascending fifth repeatedly. For comparing pitch classes, a result can be brought back into one octave by dividing its frequency by a suitable power of two.
:::

First use equal temperament. Twelve fifths of seven semitones give $12\times7=84$ semitones. Seven octaves of twelve semitones also give 84. A keyboard with twelve pitch classes per octave can therefore close a circle of equal-tempered fifths exactly.

:::example Bring the second fifth home
Starting at 200 Hz, take two pure fifths. Where does the result fall in the octave from 200 to 400 Hz?
:::solution
The first fifth reaches 300 Hz and the second 450 Hz. Divide by two for 225 Hz. The reduced interval has ratio $225/200=9/8$, a whole tone in this tuning.
:::
:::

:::definition Pythagorean comma {#def-comma}
The **Pythagorean comma** is the ratio of twelve pure fifths to seven pure octaves, $(3/2)^{12}/2^7=531441/524288$. It measures about 23.460 cents.
:::

:::theorem A chain cannot close in pure octaves {#the-mismatch}
No positive number of exact 3:2 fifths equals a whole number of exact octaves.
:::

:::proof
If $n$ fifths equalled $m$ octaves, multiplying $(3/2)^n=2^m$ by $2^n$ would give $3^n=2^{m+n}$. For positive $n$ and nonnegative $m$ the left side is odd and the right side even. They cannot coincide.
:::

:::widget fifths
count: 12
caption: Set the count to zero and add fifths. The circle marks equal-tempered positions. The dots at the right show the accumulating excess of pure fifths in cents. Stop at 4, then 12.
:::

:::example Distribute the difference
How much must every fifth narrow if the comma is distributed equally over twelve fifths?
:::solution
Divide 23.460 cents by 12 to get 1.955 cents. Subtract this from the pure 701.955 cents. The result is the 700-cent fifth of equal temperament.
:::
:::

:::quiz
What happens if one pure fifth is replaced by its equal-tempered version?
- [x] The chain shortens by about 1.955 cents
- [ ] It shortens by about 23.46 cents
- [ ] It grows by a semitone
:::solution
The full comma is shared among twelve equal corrections. Replacing one fifth applies just one share.
:::
:::

## A different mismatch at the third

:::example Four fifths and two octaves
What major third emerges after four pure fifths above C are reduced by two octaves?
:::solution
The letters reach E by way of G, D and A. The ratio is $(3/2)^4/4=81/64$. Its size is about 407.82 cents, wider than the 400-cent keyboard third.
:::
:::

:::example A comma with another cause
Compare that 81:64 third with a 5:4 pure third.
:::solution
Divide $81/64$ by $5/4$. The result $81/80$ is the **syntonic comma**, about 21.506 cents. It compares two versions of the same third, using a different pair of routes from the twelve-fifth calculation.
:::
:::

:::warning Well tempered has a broader meaning
A temperament can permit music in many keys while keeping unequal fifths. A historical claim about a specific instrument needs evidence about its tuning. The fact that a piece uses many keys cannot by itself establish twelve equal steps.
:::

:::quiz
Which comparison gives the ratio 81:80?
- [ ] Twelve pure fifths and seven octaves
- [x] A third built from fifths and a 5:4 third
- [ ] Two equal semitones
:::solution
The four-fifth third reduces to 81:64, and the pure third can be written 80:64.
:::
:::

:::history Many solutions to the keyboard problem
In 1584 Zhu Zaiyu described equal division through a constant ratio in his Lüxue xinshuo. Werckmeister’s 1691 Musicalische Temperatur illustrates another line of work, distributing adjustments unequally among intervals.
:::

## Where this leads

Compare the first five pitch classes of the chain, rearranged into one octave, with [[scales/pentatonic]]. Inspect the matching upper components of pure intervals in [[timbre/partials]].

:::summary
- A pure fifth exceeds an equal-tempered fifth by about 1.955 cents.
- Twelve pure fifths exceed seven octaves by the Pythagorean comma.
- Four pure fifths reduced by two octaves give an 81:64 third.
- The 81:80 syntonic comma compares two major thirds.
:::

## Exercises

:::exercise Semitones in a circle {level=1 check="84"}
How many semitones do twelve equal-tempered fifths span?
:::solution
Each spans seven. Multiplying by twelve gives 84.
:::
:::

:::exercise Count octaves {level=1 check="7"}
How many octaves equal 8400 cents?
:::solution
Divide by 1200 to obtain seven octaves.
:::
:::

:::exercise The fourth link {level=1}
Which letter is reached four ascending fifths from C?
:::solution
The four arrivals are G, D, A and E. The fourth is E.
:::
:::

:::exercise Fold an octave {level=2 check="225"}
Starting at 200 Hz, take two pure fifths and drop an octave. Find the resulting frequency in Hz.
:::solution
The net ratio is $9/8$, giving 225 Hz.
:::
:::

:::exercise One narrow fifth {level=2}
Eleven fifths are pure. The last must close seven octaves. Estimate its size in cents.
:::solution
The last absorbs the whole mismatch. Subtract 23.460 from 701.955 to obtain about 678.495 cents.
:::
:::

:::exercise Four equal fifths {level=2 check="400"}
Four equal-tempered fifths minus two octaves give how many cents?
:::solution
Compute $4\times700-2400=400$ cents.
:::
:::

:::exercise Recover five notes {level=3}
From C take four successive fifths. Reorder the five pitch classes and compare them with a C-gong collection.
:::hint
Remove octave differences before sorting.
:::
:::solution
The chain C, G, D, A, E reorders as C, D, E, G, A. The letters agree. Exact ratios can differ when one tuning uses pure fifths and another uses equal steps.
:::
:::

:::exercise Three pure thirds {level=3}
Could three pure 5:4 thirds close an octave? Give the ratio to the target.
:::hint
Multiply the three ratios before comparing.
:::
:::solution
Their product is $125/64$. Divide by 2 to obtain $125/128$, less than one. The chain falls short of an octave.
:::
:::
