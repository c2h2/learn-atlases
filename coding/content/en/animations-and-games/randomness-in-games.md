Play a board game twice with the dice taken away, and everyone moving the same number of squares each turn. The second game would be exactly like the first. Nobody would play it a third time. The dice are what make each game a little different: sometimes you are lucky, sometimes you are not, and you never know quite what will happen next.

Apple Catcher has the same problem. If every apple falls from the middle, the player learns to leave the basket in the middle, and the game is over as a challenge. In [[scratch-programming/variables]] and [[scratch-programming/clones]] you already used `pick random` to put an apple or a raindrop somewhere new. In this chapter we use chance on purpose, as a game designer: random places, random timings and random choices, with clones that appear when the player does not expect them. And we learn the most important part, which is keeping a random game **fair**.

## Random numbers in Scratch {#sec-pick-random}

::: definition Random number {#def-random}
A **random number** is a number picked by chance, so that you cannot know in advance which one you will get. In Scratch, `(pick random 1 to 10)` (in the green Operators group) gives a different number from 1 to 10 each time it runs, and every number in that range is **equally likely**.
:::

Each time the block runs, it picks again. Put it inside `say` and click it a few times: 7, 2, 2, 10, 5… The same number can come twice in a row; that is part of being random.

::: theorem Whole numbers or decimals {#thm-whole}
If both numbers in `pick random` are whole numbers, the result is a **whole number**: `pick random 1 to 3` gives only 1, 2 or 3. If either number has a decimal point, the result can be **any** decimal in between: `pick random 1.0 to 3` can give 1.0, 1.72, 2.4 and so on. Both ends of the range can be picked.
:::

The figure shows what "equally likely" means for `pick random 1 to 10`: each of the ten bars has the same height.

::: widget distribution
dist: discreteuniform
params: a=1, b=10
caption: The chances for pick random 1 to 10. Each number has a chance of 1 in 10 (0.1), and the ten chances add up to 1, which means "certain". Move a and b to see other ranges: pick random 1 to 6 is a dice, with six bars of height 1 in 6. What happens to the bars when the range gets wider?
:::

## Random places {#sec-places}

The most common use of randomness is "appear somewhere new". The trick is to choose the range carefully.

::: example Where should apples start? {#ex-range}
In [[animations-and-games/the-game-loop#ex-limits]] the basket was kept between x = −200 and x = 200. Write the block that sends an apple to a random place at the top of the stage. Why is `pick random -240 to 240` a bad choice for x?

::: solution
```text
go to x: (pick random -200 to 200) y: 170
```

The apple can start anywhere the basket can reach, and nowhere else. With −240 to 240, some apples would start at x = 230, beyond the fence at 200. The basket could never get under them, so the player would lose a life without being able to do anything about it. A random range should cover **only places that make sense** for the game.
:::
:::

::: example An enemy that never lands on you {#ex-not-on-player}
In a game, a bat appears at a random place on the stage every few seconds. If it touches the player, the player loses a life. Sometimes a bat appears right on top of the player, and a life is lost before the player has even seen it. Fix the bat's script so that it always appears at least 150 steps from the player.

::: solution
```text
go to random position
repeat until <(distance to Player) > 150>
  go to random position
show
```

`(distance to Player)` is a Sensing block that gives the distance between the two sprites. The bat first jumps to a random position. If it is too close, the loop picks again, and again, until it lands somewhere more than 150 steps away. Only then does it `show`, so the player never sees the bad tries. (The loop is fast: on most of the stage, a random spot is far enough away, so it rarely needs more than one or two goes.)
:::
:::

## Random timing with clones {#sec-timing}

So far one apple falls at a time, and a new one starts the moment the last one is caught. Real orchards are less tidy: sometimes two apples fall close together, sometimes there is a pause. Clones and a random `wait` give us that. This is the "rain" recipe from [[scratch-programming/clones]], with game rules added.

::: example Apples at random times {#ex-clone-apples}
Rewrite the apple so that the original stays hidden and makes a new clone after a random wait of 0.5 to 2.5 seconds. Each clone starts at a random place at the top, falls at `speed`, and is caught or lost.

::: solution
```text
when green flag clicked
hide
forever
  wait (pick random 0.5 to 2.5) seconds
  create clone of myself
```

```text
when I start as a clone
go to x: (pick random -200 to 200) y: 170
show
forever
  change y by ((0) - (speed))
  if <touching Basket?> then
    start sound Pop
    change score by 1
    delete this clone
  if <touching color green?> then
    change lives by -1
    delete this clone
```

```text
when I receive game over
delete this clone
```

The wait uses 0.5 (a decimal), so it can be any time from half a second to two and a half seconds ([[#thm-whole]]); on average a new apple comes about every 1.5 seconds. Each clone deletes itself when it is caught or lost, so finished apples never pile up. When **game over** is broadcast, every clone hears it and deletes itself, which clears the screen. (The original also hears it, but `delete this clone` does nothing to an original. The level-up check from [[animations-and-games/levels-and-difficulty]] goes in the catch, as before.)
:::
:::

::: quiz
A script has `wait (pick random 1 to 3) seconds` in a loop. Which of these waits can it make?
- [ ] 1.5 seconds
- [x] 2 seconds
- [ ] 0 seconds
- [ ] 2.25 seconds
::: solution
1 and 3 are both whole numbers, so `pick random 1 to 3` gives only 1, 2 or 3. For in-between waits such as 1.5, write `pick random 1.0 to 3`.
:::
:::

## Random choices and chance {#sec-chance}

Randomness can also decide **what** appears. Suppose one apple in ten should be a golden apple worth 5 points. We pick a number from 1 to 10 and make the apple golden when we get one particular number.

::: theorem A chance of 1 in n {#thm-chance}
`if <(pick random 1 to n) = 1> then` is true with a chance of **1 in n**. Over many tries it is true about once in every $n$ tries, but not exactly: in a short run you may get it more often, less often, or several times in a row.
:::

::: example Golden apples {#ex-golden}
Add to the clone script so that 1 apple in 10 (on average) is golden and worth 5 points. In a game with 50 apples, how many golden apples do you expect? Will it always be that many?

::: solution
Make a variable `value` **for this sprite only**, so that each clone has its own copy ([[scratch-programming/clones]]). At the start of the clone script:

```text
when I start as a clone
switch costume to red apple
set value to 1
if <(pick random 1 to 10) = 1> then
  switch costume to golden apple
  set value to 5
go to x: (pick random -200 to 200) y: 170
show
```

and in the catch, `change score by (value)` instead of `change score by 1`.

With a chance of 1 in 10, 50 apples give about $50 \div 10 = 5$ golden ones **on average**. But not always 5. Working out all the possibilities (or running the game thousands of times on a computer) gives roughly:

| golden apples in 50 | how often (about) |
|---|---|
| 0 or 1 | 3 games in 100 |
| 2 to 8 | 91 games in 100 |
| 9 or more | 6 games in 100 |

Most games have between 2 and 8. A few have none at all, and a few have 10 or more. That is what chance looks like.
:::
:::

::: widget distribution
dist: binomial
params: n=50, p=0.1
a: 2
b: 8
caption: How many golden apples a game of 50 apples gives, when each apple is golden with a chance of 1 in 10. The tallest bars are at 4 and 5; the shaded part, 2 to 8, covers about 91 games in every 100. Change p to 0.2 (a chance of 1 in 5) and see the bars move to the right. Change n to 10 (a short game): now 0 golden apples happens quite often.
:::

::: warning pick random gives a new number every time
Max wants each fruit to be an apple, a pear or a plum, each with the same chance. He writes:

```text
if <(pick random 1 to 3) = 1> then
  switch costume to apple
else
  if <(pick random 1 to 3) = 2> then
    switch costume to pear
  else
    switch costume to plum
```

The second `pick random` picks a **new** number. Apples come 1 time in 3, but only 2 in 3 of the rest reach the second question, and only 1 in 3 of those pick 2: pears come 2 times in 9, and plums 4 times in 9. Plums are twice as common as pears! Pick **once** and keep the number: `set fruit to (pick random 1 to 3)`, then compare `(fruit)` each time. Or, for a costume, use `switch costume to (pick random 1 to 3)` directly, which picks costume number 1, 2 or 3 equally.
:::

## Keeping a random game fair {#sec-fair}

Chance makes a game exciting, but too much chance makes it unfair: players feel that the game, not their own skill, decided whether they won. Designers keep chance on a lead.

::: algorithm Checking that randomness is fair {#alg-fair}
For each random thing in your game, ask:

1. **Is every result possible to deal with?** Every apple can be reached; no enemy appears on top of the player. If not, change the range or pick again.
2. **Is the worst luck survivable?** Think about the unluckiest run: three rocks in a row, two apples at opposite edges at once. Can a good player still survive it? If not, limit it (for example, never more than two rocks in a row).
3. **Does skill still matter most?** A good player should win more often than a poor one, even with bad luck. If luck decides most games, use less of it.
4. **Test it many times.** One game tells you very little about chance. Play ten games, or more, before you decide.
:::

::: example How often is the player unlucky? {#ex-streak}
In a dodging game, each falling object is a rock with a chance of 1 in 3, and an apple otherwise. One game has 30 objects. How likely is it that three rocks come in a row at some point? Is that a problem?

::: solution
For any three objects in a row, the chance that all three are rocks is $\frac13 \times \frac13 \times \frac13 = \frac{1}{27}$: about 1 time in 27. That sounds rare, but a game of 30 objects has 28 places where a run of three could start. Working it out carefully (or simulating thousands of games) shows that about **54 games in 100** have at least one run of three rocks, and about 21 in 100 have a run of four.

So "three rocks in a row" is not bad luck at all — it happens in about half of all games. If three rocks in a row would be impossible to dodge, the game is unfair half the time. Either make sure three rocks can be dodged (slower rocks, a bigger gap) or add a rule: a variable `rocks in a row` counts rocks, and when it reaches 2, the next object is always an apple.
:::
:::

::: quiz
A designer tests a random game once and wins by a mile. What should they do?
- [ ] Decide the game is too gentle and make it harder.
- [x] Play many more games, because one game says little about chance.
- [ ] Remove all the randomness.
- [ ] Nothing: one test is enough.
::: solution
With chance in the game, one result may be good or bad luck. Only many games show what usually happens. After ten or twenty games, the designer can decide whether to change anything.
:::
:::

::: history
In 1980 the Japanese company Namco released **Pac-Man**, designed by Toru Iwatani. Four ghosts chase Pac-Man round a maze, and to players they seemed to move by chance. In fact, most of the time each ghost followed its own fixed rule for choosing where to go: one chased Pac-Man directly, others tried to get ahead of him or cut him off. Because the rules were fixed, players discovered that the same moves always led to the same game, and they learned routes, called **patterns**, that cleared a level safely every time. Iwatani's ghosts felt like characters with personalities precisely because they were *not* random. Game designers still mix the two: rules that a player can learn, and a little chance to keep each game fresh.
:::

## Try it yourself

**Make Apple Catcher random.** Turn the apple into clones that appear at random times ([[#ex-clone-apples]]), add golden apples worth 5 points ([[#ex-golden]]), and add rocks that fall with a chance of 1 in 4 instead of an apple. Then test it with [[#alg-fair]]:

- Play ten games and write down each score. How different are they?
- Are there ever two apples at opposite edges at the same time? Could you catch both? If not, should the game allow it?

**A dice for a board game.** Make a dice sprite with six costumes (one to six dots). When it is clicked, it changes costume quickly ten times (`switch costume to (pick random 1 to 6)` with a short wait) and then stops on a final random face. Roll it 30 times and count how often each number comes up.

## Where this leads

Random numbers turn up everywhere in computing: in games, in simulations of weather and traffic, in the way some computers pick passwords and keys, and in AI. In [[python-2/modules-and-random]] you will meet Python's `random` module, where `random.randint(1, 10)` does the same job as `pick random 1 to 10`. Chances like "1 in 10" and "on average 5 out of 50" are probability, which you can learn more about in mathematics. The next chapter, [[animations-and-games/playtesting]], is where we find out whether our random game really feels fair to the people who play it.

::: summary
- `pick random a to b` picks a number by chance; every number in the range is equally likely. Whole-number ends give whole numbers; a decimal end gives decimals.
- Choose random **ranges** that make sense: only places the player can reach, never on top of the player (pick again until it is far enough away).
- Clones plus `wait (pick random …) seconds` make things appear at unpredictable times. Delete each clone when it is finished.
- `if <(pick random 1 to n) = 1>` has a chance of **1 in n**: about once every n tries **on average**, with streaks and gaps.
- Each `pick random` picks again. To use one random choice in several places, store it in a variable.
- Keep chance fair: every result possible to deal with, the worst luck survivable, skill mattering most, and test many times.
:::

## Exercises

::: exercise What can it give? {level=1}
List every number that `pick random 2 to 5` can give. Can it give 5? Can it give 3.5?

::: solution
2, 3, 4 and 5. Yes, both ends can be picked, so 5 is possible. No, 3.5 is not possible, because both ends are whole numbers, so only whole numbers come out. (`pick random 2.0 to 5` could give 3.5.)
:::
:::

::: exercise About how many? {level=1 check="10"}
Each enemy in a game is a fast one if `pick random 1 to 4` gives 1. About how many fast enemies would you expect among 40 enemies? (Enter the number.)

::: solution
A chance of 1 in 4: about $40 \div 4 = 10$. In a real game the number will often be a little more or a little less than 10.
:::
:::

::: exercise Stars across the top {level=1}
Write a block that sends a star sprite to a random place along the top of the stage, with x anywhere from −180 to 180 and y always 160.

::: solution
```text
go to x: (pick random -180 to 180) y: 160
```

Only x is random; y is a fixed number.
:::
:::

::: exercise Apples per minute {level=2 check="30"}
The original apple's loop is `wait (pick random 1 to 3) seconds`, then `create clone of myself`. The waits are 1, 2 or 3 seconds, equally likely. About how many apples appear in 60 seconds? (Enter the number.)

::: solution
The average wait is $(1 + 2 + 3) \div 3 = 2$ seconds, so about one apple every 2 seconds: $60 \div 2 = 30$ apples in a minute. In one particular minute it might be 26 or 33; 30 is what you would get on average.
:::
:::

::: exercise Fix the fruit {level=2}
Rewrite Max's fruit script from the warning so that apples, pears and plums each come 1 time in 3. Use a variable called `fruit`.

::: solution
```text
set fruit to (pick random 1 to 3)
if <(fruit) = 1> then
  switch costume to apple
if <(fruit) = 2> then
  switch costume to pear
if <(fruit) = 3> then
  switch costume to plum
```

The number is picked **once** and stored. All three `if` blocks look at the same number, so exactly one of them is true, and each fruit has a chance of 1 in 3. (If the costumes are numbers 1, 2 and 3 in the Costumes tab, `switch costume to (pick random 1 to 3)` does the same in one block.)
:::
:::

::: exercise Rare and precious {level=2}
A game should drop a shield power-up with a chance of 1 in 20 each time an enemy is defeated. Write the `if` block. If a player defeats 60 enemies in a game, about how many shields do they get? Could they get none?

::: solution
```text
if <(pick random 1 to 20) = 1> then
  create clone of Shield
```

(`create clone of Shield` makes a copy of another sprite; any block that makes a shield appear is fine.) On average $60 \div 20 = 3$ shields. Yes, they could get none: each time, there is a 19 in 20 chance of no shield, and that can happen 60 times in a row. It is unlikely (it happens in about 5 games in 100), but a player who gets no shields will feel unlucky, so the designer might decide to guarantee one shield after, say, 30 enemies without one.
:::
:::

::: exercise Not on top of the player {level=3}
A coin should appear at a random position, but not within 100 steps of the player (a free point) and not touching the black walls of the maze (impossible to collect). Write the blocks that place it. Explain why the loop must check *both* things in the same condition.

::: solution
```text
go to random position
repeat until <<(distance to Player) > 100> and <not <touching color black?>>>
  go to random position
show
```

The loop keeps picking new positions until **both** are true: far enough from the player and not in a wall. If you used two separate loops — first "until far from the player", then "until not in a wall" — the second loop's new position might be close to the player again, and nothing would check it. One loop with `and` makes sure the final position passes both tests at once.
:::
:::

::: exercise A run of bad luck {level=3 check="27"}
In a game, each object that falls is a rock with a chance of 1 in 3. What is the chance that the next **three** objects are all rocks? Give your answer as "1 in how many". (Enter that number.) Then explain why, in a game of 30 objects, a run of three rocks is not rare at all.

::: solution
Each object is a rock 1 time in 3, and the three are picked separately: $\frac13 \times \frac13 \times \frac13 = \frac{1}{27}$. The chance is **1 in 27**.

In a game of 30 objects there are 28 places where a run of three can start (objects 1–3, 2–4, … 28–30). Each of them has a 1 in 27 chance, so over the whole game a run of three is quite likely: careful counting shows it happens in about 54 games in 100. Something that is rare for *one* group of three is common when there are many groups. That is why a designer must make sure the game is still fair when the unlucky thing happens.
:::
:::
