A player sees a dotted quarter in two rehearsal parts. Both carry the number 60 above the staff. One lasts a second and the other lasts a second and a half. Look for the small note printed beside the tempo number. It tells you which clock the conductor is using.

## Keep two clocks

:::definition Note value {#def-duration}
A **note value** gives a duration relative to a whole note. A half is one half of a whole, a quarter is one quarter, and an eighth is one eighth. A rest reserves its value as silence in that part.
:::

:::definition Metronome marking {#def-tempo}
A **tempo marking** in beats per minute specifies a count and a unit. If $B$ units fit in one minute, one unit lasts $60/B$ seconds.
:::

:::example A fast quarter
A quarter is the beat and the marking is 120. How long is an eighth?
:::solution
A quarter lasts $60/120=0.5$ seconds. Halve this to obtain 0.25 seconds for an eighth.
:::
:::

A note has a written duration even when an instrument cannot sustain a sound for the whole time. A mallet strike may decay quickly. The next attack can still arrive exactly two beats later. Keep a silent count between the attacks.

:::widget duration
value: 4
dots: 1
bpm: 90
caption: Choose a quarter and set the tempo to 60 quarters per minute. Remove both dots, then add the first and the second in turn. Compare the upper coloured lengths with the equal quarter units below.
:::

## Dots and ties

:::theorem Each dot adds half of the last addition {#the-dots}
One augmentation dot multiplies the original value by $3/2$. Two dots multiply it by $7/4$.
:::

:::proof
The first dot adds half of the original value. The second adds half of that first addition, another quarter of the original. Adding $1+1/2+1/4$ gives $7/4$.
:::

:::example Two dots on a half
How many quarters fit into a double-dotted half?
:::solution
Start with two quarters. Add one quarter and then half a quarter. The total is three and a half quarters.
:::
:::

:::quiz
Which note equals three eighths in duration?
- [ ] A dotted eighth
- [x] A dotted quarter
- [ ] A half
:::solution
A quarter contributes two eighths and the dot supplies one more.
:::
:::

A **tie** joins two notes of the same pitch into a single sustained event. Add their durations and attack only the first. This is useful across a barline, or when splitting a long note helps the reader see where a beat falls.

:::example Over a barline
A quarter is tied to an eighth in the following bar. At 90 quarters per minute, how long is the whole event?
:::solution
The tie gives 1.5 quarters. Each quarter takes $60/90$ seconds, giving exactly one second in total. There is only one attack.
:::
:::

:::warning A dot beside or above?
A dot to the right of the notehead can lengthen its written value. A staccato dot above or below the notehead marks detached articulation. A staccato quarter still occupies its place in the count.
:::

:::example Two different sixties
Return to the opening question. Compare 60 quarters per minute with 60 dotted quarters per minute.
:::solution
In the first case one quarter lasts one second, so a dotted quarter lasts 1.5 seconds. In the second, one whole dotted quarter is already the unit that lasts one second.
:::
:::

:::quiz
If the tempo doubles while the beat unit stays fixed, what happens to the same written rest?
- [x] It halves
- [ ] It doubles
- [ ] It stays fixed in seconds
:::solution
The number of seconds per unit halves. Rests and notes share the same clock.
:::
:::

:::history Reading durations from shapes
Around 1280 Franco of Cologne described [measured notation](https://polskabibliotekamuzyczna.pl/encyklopedia/franco-z-kolonii/?lang=en) in which note shapes carried information about duration. The rules of that system differed from modern note values.
:::

## Where this leads

In [[time/metre]], keep the duration of the eighth fixed and decide which larger unit feels like a beat.

:::summary
- Note values are fractions of a whole note.
- A tempo number needs a named unit.
- The first dot adds one half and the second adds one quarter of the original value.
- A tie combines durations into one attack.
:::

## Exercises

:::exercise A whole {level=1 check="4"}
How many quarters make one whole note?
:::solution
Four units of one quarter sum to one.
:::
:::

:::exercise Moderate pace {level=1 check="0.75"}
Find the seconds per quarter at 80 quarters per minute.
:::solution
Divide 60 by 80 to get 0.75 seconds.
:::
:::

:::exercise Dotted half {level=1 check="3"}
How many quarters equal one dotted half?
:::solution
Two quarters plus half of two give three.
:::
:::

:::exercise Two dots {level=2 check="7"}
How many sixteenths make a double-dotted quarter?
:::solution
Four sixteenths plus two plus one give seven.
:::
:::

:::exercise A held note {level=2 check="1.5"}
At 100 quarters per minute, a half is tied to an eighth. Give the total seconds.
:::solution
Multiply 2.5 quarters by 0.6 seconds per quarter to get 1.5 seconds.
:::
:::

:::exercise A quiet gap {level=2}
Does an eighth rest delay the following note by less than a sounded eighth of the same tempo?
:::solution
No. Both occupy one eighth of a whole. The difference is whether that part sounds during the interval.
:::
:::

:::exercise Keep the small pulse {level=3 check="90"}
A quarter is 135 per minute. Change to a dotted-quarter beat while keeping eighths equally long. What is the new count per minute?
:::hint
Express both units in eighths.
:::
:::solution
There are 270 eighths per minute. Group them in threes to obtain 90 dotted quarters.
:::
:::

:::exercise Recover the tempo {level=3 check="80"}
Eight dotted quarters take nine seconds. Find the tempo in quarters per minute.
:::hint
Count the quarters in the whole span first.
:::
:::solution
Eight dotted quarters contain twelve quarters. The rate is $12\times60/9=80$ quarters per minute.
:::
:::
