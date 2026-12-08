Listen, and join in when you can:

*clap, clap, stamp, clap, clap, stamp, clap, clap, stamp …*

What comes next? You probably joined in before the end. You knew it would be *clap, clap, stamp* again, because those three sounds came again and again. You found a **pattern**, and you worked out its **rule**.

Patterns are everywhere: on a zebra, on a stripy jumper, in the tiles of a floor, in a song with a chorus, in the days of the week. Computers are very good at spotting patterns and following rules, and so are you. In this lesson we continue patterns, find the part that repeats and say the rule in words.

## Patterns that repeat {#sec-repeat}

::: definition Repeating pattern {#def-pattern}
A **repeating pattern** is a line of things (colours, shapes, sounds or moves) in which the same few things come again and again, always in the same order.
:::

::: definition Repeating part {#def-unit}
The **repeating part** of a pattern is the smallest group of things that comes again and again. In *clap, clap, stamp, clap, clap, stamp* the repeating part is *clap, clap, stamp*.
:::

::: example What comes next? {#ex-next}
Here is a line of beads: red, blue, red, blue, red, blue, red, … What is the next bead?

::: solution
The repeating part is **red, blue**: two beads. It comes again and again. The line ends with red, the first bead of a repeat, so the next one is the second bead of the repeat: **blue**.
:::
:::

::: example Finding the repeating part {#ex-find}
Here are some shapes: circle, square, square, circle, square, square, circle, square, square. What is the repeating part? How many shapes are in it?

::: solution
Let's go along the line and look for the place where the start comes back.

- circle, square, square, and then a **circle** again: the start is back!
- So we try the repeating part *circle, square, square* and check it against the rest of the line: circle, square, square, circle, square, square. It fits every time.

The repeating part is **circle, square, square**, and it has **3** shapes.
:::
:::

When we say what the repeating part is and that it comes again and again, we are saying the **rule** of the pattern.

::: definition Rule of a pattern {#def-rule}
The **rule** of a pattern says in words how to make it. For example: "one circle, then two squares, and do that again and again."
:::

Once you know the rule, you can carry on the pattern for as long as you like, without ever stopping to think. That is what a computer does: it follows the rule.

::: algorithm Continuing a pattern {#alg-continue}
1. Find the repeating part and say it out loud.
2. Look at the last thing in the line. Where is it in the repeating part?
3. The next thing is the one after it in the repeating part.
4. If the last thing was at the end of the repeating part, start again from the beginning of the repeating part.
:::

## Counting along a pattern {#sec-count}

Here is a question that sounds hard. In the bead pattern *red, blue, blue, red, blue, blue …*, what colour is the **10th** bead? We could draw all ten beads. But the rule helps us more.

::: theorem Every repeat is the same {#thm-same}
In a repeating pattern, things in the **same place** in each repeat are always the same. If the repeating part has 3 things, then the 1st, 4th, 7th, 10th … things are all the same, and the 3rd, 6th, 9th, 12th … things are all the same.
:::

::: proof
Each repeat is a copy of the repeating part. So the first thing of every copy is the first thing of the repeating part, the second thing of every copy is the second thing, and so on. Copies of 3 things start at places 1, 4, 7, 10 …, counting on by 3 each time.
:::

::: example The 10th bead {#ex-tenth}
The pattern is red, blue, blue, red, blue, blue, … What colour is the 10th bead?

::: solution
The repeating part has 3 beads, so we count in jumps of 3: each jump is one whole repeat.

| beads | colours |
|---|---|
| 1, 2, 3 | red, blue, blue |
| 4, 5, 6 | red, blue, blue |
| 7, 8, 9 | red, blue, blue |
| 10 | red |

After three whole repeats we have used 9 beads, and bead 10 starts a new repeat. The first bead of every repeat is red, so the 10th bead is **red**.
:::
:::

::: example Spot the mistake {#ex-mistake}
Someone made a pattern of stars and circles, but there is a mistake. Find it.

★ ● ★ ● ● ★ ● ★

::: solution
The pattern starts *star, circle, star, circle*, so the rule seems to be "star, circle, again and again". Let's check each place, one by one.

| place | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| should be | ★ | ● | ★ | ● | ★ | ● | ★ | ● |
| is | ★ | ● | ★ | ● | ● | ★ | ● | ★ |

The first difference is at place **5**: there are two circles in a row. Take out that extra circle and the rest fits the rule: ★ ● ★ ● ★ ● ★. In a computer, a mistake like this is called a **bug**, and we find it exactly like this: check each step against the rule.
:::
:::

::: widget pixels
width: 12
height: 3
palette: white; red; blue; yellow
image: 122122122000; 331331000000; 121212112121
view: none
caption: Three patterns made of squares. Choose a colour and click a white square to paint it. Finish the top pattern: what are the next three squares? Finish the middle one too. The bottom pattern has a mistake: can you find it and paint it the right colour?
:::

::: warning Do not decide too soon
Look at this start: *red, blue, …*. Is the pattern red, blue, red, blue? Or red, blue, blue, red, blue, blue? Or red, blue, yellow? We cannot tell yet!

Before you say what the rule is, wait until you have seen the repeating part come **at least twice**. Then check it against every thing in the line, not only the first few.
:::

::: quiz
The pattern is: hop, hop, jump, hop, hop, jump, hop, hop, … What comes next?
- [ ] hop
- [x] jump
- [ ] clap
::: solution
The repeating part is *hop, hop, jump*. The line ends with *hop, hop*, the first two moves of a repeat, so the next move is the third one: **jump**.
:::
:::

## The same pattern in different things {#sec-same}

Here are three patterns. Can you see what they have in common?

- red, blue, blue, red, blue, blue …
- clap, stamp, stamp, clap, stamp, stamp …
- cat, dog, dog, cat, dog, dog …

They are all made of different things, but they have the **same shape**: one thing, then two of another, again and again. We can write that shape with letters: **A B B**. A is the first thing and B is the second thing.

::: example From colours to sounds {#ex-sounds}
Turn the bead pattern yellow, yellow, green, yellow, yellow, green into a pattern of sounds.

::: solution
First we write its shape with letters. Yellow is A and green is B, so the repeating part is **A A B**.

Now we choose a sound for each letter. Say A is *clap* and B is *click your fingers*. The pattern becomes:

*clap, clap, click, clap, clap, click.*

Different things, same rule: two of one, then one of the other.
:::
:::

This is a big idea in computing. A computer does not care whether the pattern is beads, sounds or dance moves. It only needs the rule.

## Growing patterns {#sec-growing}

Not every pattern repeats. Some patterns **grow**.

::: definition Growing pattern {#def-growing}
In a **growing pattern**, each step is a bit bigger than the one before, by the same rule each time.
:::

::: example Towers of bricks {#ex-towers}
Here are towers of bricks: the first has 1 brick, the second has 2 bricks, the third has 3 bricks. What is the rule? How many bricks are in the 5th tower?

::: solution
Each tower has **one more brick** than the one before. That is the rule.

| tower | 1st | 2nd | 3rd | 4th | 5th |
|---|---|---|---|---|---|
| bricks | 1 | 2 | 3 | 4 | 5 |

The 5th tower has **5** bricks.
:::
:::

::: widget pixels
width: 7
height: 4
palette: white; green
image: 0000000; 0000100; 0010100; 1010100
view: none
caption: Three towers that grow by one square each time. Click the white squares to build the 4th tower in the last column. How tall must it be? Then count all the green squares in all four towers.
:::

::: intuition For the grown-up
Finding a pattern and writing its rule is one of the core skills of computational thinking. A repeating part is what programmers write once inside a **loop** ("repeat 3 times: clap, clap, stamp"), as children see in [[first-algorithms/repeating-patterns]]. Counting along by the length of the repeating part ([[#ex-tenth]]) is the idea behind the remainder after division, which children meet much later. Encourage your child to *say* the rule in words, not only to continue the pattern; saying it is the first step towards programming it.
:::

::: history
In **1804** the French weaver **Joseph Marie Jacquard** showed a loom that wove patterns into cloth by itself. The pattern was stored on a long chain of cards with holes punched in them, one card for each row of the weave. To weave a different pattern, you changed the cards. Years later, the people who built the first computers used the same idea: instructions stored as holes in cards.
:::

## Try it yourself

**Pattern necklace.** Thread beads, pasta tubes or buttons on a string in a repeating pattern. Ask a grown-up to say the rule. Then make a pattern for them to continue.

**Body patterns.** Make up a pattern of moves, such as *touch head, touch shoulders, touch shoulders*. Say it as letters (A B B). Can you play the same pattern with sounds instead?

**Pattern hunt.** Look for patterns around the house or on a walk: fences, tiles, bricks in a wall, stripes on clothes. For each one, what is the repeating part?

## Where this leads

Pictures made from a grid of coloured squares are next, in [[patterns-and-pictures/pictures-made-of-squares]]; many of them are full of patterns. Writing a repeating part once and saying how many times to do it is a **loop**: see [[first-algorithms/repeating-patterns]], and later [[floor-robots/shortcuts-with-repeat]].

::: summary
- A **repeating pattern** has a part that comes again and again in the same order.
- The **repeating part** is the smallest group that repeats; find it before you continue.
- The **rule** says how to make the pattern, in words.
- Things in the same place in each repeat are the same, so you can count along in jumps.
- Wait until the repeating part has come at least twice before you decide the rule.
- The same pattern can be made of colours, sounds or moves: A B B is A B B.
- In a **growing pattern**, each step grows by the same rule.
:::

## Exercises

::: exercise Next bead {level=1}
Yellow, green, yellow, green, yellow, green, … What comes next?

::: solution
The repeating part is *yellow, green*. The line ends with green, the end of a repeat, so we start again: **yellow**.
:::
:::

::: exercise How long is the repeat? {level=1 check="3"}
*clap, stamp, stamp, clap, stamp, stamp, clap, stamp, stamp.* How many sounds are in the repeating part? (Enter the number.)

::: solution
The repeating part is *clap, stamp, stamp*: **3** sounds. It comes three times.
:::
:::

::: exercise Counting in twos {level=1 check="10"}
2, 4, 6, 8, … What number comes next? (Enter the number.)

::: solution
Each number is 2 more than the one before, so after 8 comes **10**. This is a growing pattern with the rule "add 2".
:::
:::

::: exercise The 12th bead {level=2}
The pattern is red, blue, blue, red, blue, blue, … What colour is the 12th bead?

::: solution
The repeating part has 3 beads. Count in jumps of 3: 3, 6, 9, 12. So the 12th bead is the **last** bead of the 4th repeat. The last bead of every repeat is **blue**. (You can check by drawing all twelve beads.)
:::
:::

::: exercise Find the bug {level=2}
The rule is "square, triangle, triangle, again and again". Which place has the mistake?

■ ▲ ▲ ■ ▲ ■ ▲ ▲

::: solution
| place | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| should be | ■ | ▲ | ▲ | ■ | ▲ | ▲ | ■ | ▲ |
| is | ■ | ▲ | ▲ | ■ | ▲ | ■ | ▲ | ▲ |

The first mistake is at place **6**: it should be a triangle, but it is a square. One triangle is missing from the second repeat.
:::
:::

::: exercise Odd towers {level=2 check="9"}
Towers grow like this: 1 brick, 3 bricks, 5 bricks, 7 bricks, … How many bricks are in the 5th tower? (Enter the number.)

::: solution
The rule is "add 2 bricks each time". After 7 comes $7 + 2 = 9$, so the 5th tower has **9** bricks.
:::
:::

::: exercise How many red? {level=3 check="4"}
A necklace has 12 beads in the pattern red, blue, blue, red, blue, blue, … How many red beads are there? (Enter the number.)

::: solution
The repeating part has 3 beads, so 12 beads make $12 \div 3 = 4$ whole repeats. Each repeat has one red bead, so there are **4** red beads (and 8 blue ones). They are beads 1, 4, 7 and 10.
:::
:::

::: exercise Same shape, new pattern {level=3}
Away from the screen. The pattern *red, red, blue, red, red, blue* has the shape A A B. Make the same shape with **moves**, then with **sounds**. Then make a pattern with the shape A B C and play it.

::: solution
For the grown-up: any choice works, as long as A, A, B is kept. For example: *jump, jump, sit* or *knock, knock, whistle*. An A B C pattern has three different things: *red, yellow, blue* or *clap, stamp, click*. Ask your child to say the rule in words ("one of each, in the same order, again and again") and to point to where each repeat starts.
:::
:::
