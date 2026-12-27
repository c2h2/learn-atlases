A student plays C4 with F♯4, then changes the written F♯ to G♭ while keeping the same keys down. The sound is unchanged. A second student looking only at the page says a fourth has become a fifth. The two students are using different rulers, and both rulers belong in an interval name.

## Count names, then count gaps

:::definition Generic interval {#def-size}
The **number** of a written interval counts letter positions inclusively from the lower note to the upper. Count both endpoints. The same written position gives a unison, and two neighbouring letters give a second.
:::

:::definition Quality {#def-quality}
The **quality** refines the number using the chromatic distance. In the standard system, unisons, fourths, fifths and octaves take a perfect reference. Seconds, thirds, sixths and sevenths take a major or minor quality.
:::

From C to the natural notes up to the next C, the semitone counts are 0, 2, 4, 5, 7, 9, 11 and 12. They give the perfect and major reference sizes in order. Shrink a major interval by one semitone to get minor. Shrink a perfect or minor one by one semitone to get diminished. Enlarge a major or perfect one by one to get augmented.

:::example A smaller third
Name C4 to E♭4.
:::solution
C, D, E span three letters. C to E spans four semitones. The flat removes one, leaving three. The interval is a minor third, abbreviated m3.
:::
:::

:::widget interval
letter: E
alter: 0
caption: Choose F and raise it once. Next choose G and lower it once. Compare the staff positions, the row of semitone dots and the sounding pair.
:::

:::example The same six semitones
Name C4 to F♯4 and C4 to G♭4.
:::solution
F makes a fourth. Six is one more than a perfect fourth, so the result is an augmented fourth. G makes a fifth. Six is one less than a perfect fifth, giving a diminished fifth.
:::
:::

:::quiz
Which note forms a major third above D4?
- [x] F♯4
- [ ] G♭4
- [ ] F4
:::solution
The required third must use F. F natural is three semitones above D, so raise it once.
:::
:::

## Turn the interval over

:::theorem Inversion within an octave {#the-inversion}
Move the lower note up an octave. For a simple interval the old and new numbers add to nine and their semitone counts add to twelve.
:::

:::proof
The two spans together cover an octave, with eight letter positions. The middle letter belongs to both inclusive counts, so the sum becomes nine. Semitone distances count gaps and share no gap.
:::

:::example A complement
Turn C4–E4 into E4–C5. Name the new interval.
:::solution
A third leaves a sixth, since $9-3=6$. Four semitones leave eight. A major sixth is nine semitones, so this one is minor.
:::
:::

:::example Checking a perfect pair
What complements a perfect fifth?
:::solution
A fourth with $12-7=5$ semitones. The interval remains perfect. Major and minor qualities swap under inversion, as do augmented and diminished.
:::
:::

:::warning Count each endpoint once
A third has two moves between letters. It still contains three letter positions. Counting moves for both the number and the chromatic distance is a frequent source of answers one size too small.
:::

:::quiz
What is the inversion of an augmented fourth?
- [ ] Perfect fifth
- [ ] Augmented fifth
- [x] Diminished fifth
:::solution
Four leaves five. The six semitones leave six, one short of the perfect fifth.
:::
:::

:::history Two descriptions of a consonance
Zarlino’s 1558 treatise discusses interval ratios alongside counterpoint. A ratio and a staff spelling still answer different questions, especially when alternative tuning systems are compared.
:::

## Where this leads

Stack two thirds in [[harmony/triad]] or compare interval sizes in [[tuning/cents]].

:::summary
- The interval number counts letter positions inclusively.
- The semitone count measures gaps between keys.
- Spelling distinguishes an augmented fourth from a diminished fifth.
- Inversion complements numbers to nine and semitones to twelve.
:::

## Exercises

:::exercise Letter count {level=1 check="4"}
What interval number spans A3 to D4?
:::solution
A, B, C, D give four positions, a fourth.
:::
:::

:::exercise A perfect fifth {level=1 check="7"}
How many semitones are in a perfect fifth?
:::solution
C to G spans seven semitones, the reference for the perfect fifth.
:::
:::

:::exercise One smaller {level=1}
What is a major second reduced by one semitone while preserving its letters?
:::solution
Two semitones become one. The result is a minor second.
:::
:::

:::exercise A turned third {level=2 check="8"}
How many semitones does the inversion of a major third span?
:::solution
Subtract four from twelve to obtain eight semitones.
:::
:::

:::exercise A wider second {level=2}
Name C4 to D♯4.
:::solution
D is the second letter. Raising it gives three semitones, an augmented second.
:::
:::

:::exercise A fifth from B {level=2}
Which letter and accidental form a perfect fifth above B3?
:::solution
Count B, C, D, E, F. F4 is six semitones above B3, so use F♯4.
:::
:::

:::exercise A narrow seventh {level=3}
What is the quality of D♯4 to C5?
:::hint
Compare with the minor seventh above D natural.
:::
:::solution
D to C is a seventh of ten semitones. Raising the bottom removes one. Nine semitones make this a diminished seventh.
:::
:::

:::exercise One more octave {level=3}
C4 to E5 spans sixteen semitones. What is the full interval name, and what remains after removing an octave?
:::hint
An octave contributes seven new letters when the endpoints are joined.
:::
:::solution
An octave adds seven letter steps to a third, yielding a tenth. Removing twelve semitones leaves four. It is a major tenth, reducing to a major third.
:::
:::
