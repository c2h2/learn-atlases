Every morning you make small decisions without even noticing. **If** it is raining, **then** take an umbrella. **If** the bus is late, **then** walk, **else** wait at the stop. Each decision starts with a question that has a yes-or-no answer, and what you do depends on the answer.

So far, our scripts have done the same thing every time they ran. A sprite walked across the stage, said its line and stopped. Real programs need to choose: a game must check whether the player has touched a coin, whether the ball has hit the wall, whether the answer is right. In this chapter we meet **conditions**, questions whose answer is true or false, and the two Scratch blocks that use them to decide: `if … then` and `if … then … else`.

## Questions with a yes-or-no answer {#sec-conditions}

::: definition Condition {#def-condition}
A **condition** is a question whose answer is either **true** (yes) or **false** (no). In Scratch, conditions are the blocks with **pointed ends**, like a stretched diamond. They fit into the pointed spaces of other blocks.
:::

You will find pointed blocks in two groups:

- **Sensing** (light blue): `<touching mouse-pointer?>`, `<touching edge?>`, `<key space pressed?>`, `<mouse down?>`, `<touching color ?>`.
- **Operators** (green): comparisons such as `<(x position) > 100>`, `<(x position) < 100>` and `<(x position) = 100>`, and the joining blocks `and`, `or` and `not`.

A comparison has two spaces. You can type a number into a space or drop a round block into it, such as `(x position)` or `(y position)` from the Motion group. Then Scratch compares the two values.

::: example True or false? {#ex-true-false}
A sprite is at (50, −20). Is each condition true or false?

1. `<(x position) > 40>`
2. `<(x position) < 50>`
3. `<(x position) = 50>`
4. `<(y position) > 0>`

::: solution
1. 50 is more than 40: **true**.
2. 50 is not less than 50 (they are equal): **false**.
3. 50 equals 50: **true**.
4. −20 is less than 0, not more: **false**. The sprite is below the centre.

You can check any condition yourself: click on a pointed block in the code area and Scratch shows **true** or **false** in a little bubble.
:::
:::

Scratch has `>`, `<` and `=` but no "more than or equal to". For whole numbers, "x is 10 or more" is the same as `<(x position) > 9>`. Another way is `not <(x position) < 10>`, which we will meet below.

## If–then {#sec-if}

::: definition If–then block {#def-if}
`if <condition> then` is a C-shaped block in the Control group. When the script reaches it, Scratch checks the condition **once**. If it is true, the blocks inside run. If it is false, they are skipped. Either way, the script then carries on with the block underneath.
:::

::: example Too far right {#ex-too-far}
The sprite is at x = 220. What does this script do? What if the sprite were at x = 0?

```text
when green flag clicked
if <(x position) > 200> then
  say Too far! for 2 seconds
  set x to 0
say Ready! for 1 seconds
```

::: solution
At x = 220 the condition `220 > 200` is true, so the two blocks inside run: the sprite says "Too far!", then jumps back to x = 0. After that the script carries on with the block under the `if`, so it says "Ready!".

At x = 0 the condition `0 > 200` is false. The two blocks inside are skipped, so there is no "Too far!" and no jump. The script goes straight on to "Ready!".

The block under the `if` (not indented) runs in both cases. Only the blocks *inside* depend on the answer.
:::
:::

::: warning An if checks only once
This is the most common decision bug in Scratch. Zara writes:

```text
when green flag clicked
if <touching mouse-pointer?> then
  say Ouch!
```

She clicks the flag, moves the mouse over the cat, and nothing happens. Why? The `if` checks the condition **once**, at the moment the flag is clicked. At that moment the mouse was over the green flag, not the cat, so the answer was false. The script is then finished, and nobody asks the question again. To keep checking, put the `if` inside a `forever` loop:

```text
when green flag clicked
forever
  if <touching mouse-pointer?> then
    say Ouch!
```

Now the question is asked about 30 times every second, and the cat reacts as soon as the mouse arrives.
:::

The pattern **forever + if** is one of the most useful in Scratch. It is how a game keeps checking whether the player has touched a coin, an enemy or the finish line.

::: example Collecting a star {#ex-star}
A star sprite has this script. What happens during the game?

```text
when green flag clicked
show
go to x: 150 y: 100
forever
  if <touching Cat?> then
    start sound Collect
    hide
```

::: solution
When the flag is clicked, the star appears at (150, 100). The `forever` loop then keeps asking "Am I touching the cat?". As long as the player keeps the cat away, the answer is false and nothing happens. When the cat touches the star, the star plays a sound and hides.

The first block, `show`, matters: without it, the star would still be hidden from the last game when the flag is clicked again. The `touching` menu lists every sprite in the project, as well as the mouse-pointer and the edge.
:::
:::

::: quiz
A sprite is at x = 100. What does it say?

```text
if <(x position) < 50> then
  say Small
say Done
```

- [ ] "Small", then "Done"
- [x] only "Done"
- [ ] only "Small"
- [ ] nothing
::: solution
100 < 50 is false, so `say Small` (inside the `if`) is skipped. `say Done` is under the `if`, not inside it, so it runs whatever the answer was.
:::
:::

## If–then–else {#sec-if-else}

Often we want to do one thing if the answer is yes, and **something else** if the answer is no.

::: definition If–then–else block {#def-if-else}
`if <condition> then … else …` has two mouths. If the condition is true, the blocks in the top mouth run. If it is false, the blocks in the bottom mouth (after `else`) run. **Exactly one** of the two groups runs, never both and never neither.
:::

In our written scripts, the word `else` lines up with `if`, and the blocks of each mouth are indented under it.

::: example Left side or right side? {#ex-sides}
What does this script make the cat do?

```text
when green flag clicked
forever
  if <(x position) > 0> then
    say I'm on the right!
  else
    say I'm on the left!
```

::: solution
The `forever` loop keeps asking whether x is more than 0. When the cat is on the right half of the stage, it is true, so the cat says "I'm on the right!". Otherwise, the `else` part runs and the cat says "I'm on the left!". Drag the cat across the stage while the script runs and the speech bubble changes as it crosses the middle line.

At exactly x = 0, `0 > 0` is false, so the cat says it is on the left. Every position gives exactly one of the two answers.
:::
:::

The figure below is the same decision as a flowchart. A diamond holds the question; one arrow leaves it for "yes" and another for "no".

::: widget flowchart
nodes: s,start,Start; a,io,Input x; d,decision,x > 0?; r,io,Output "on the right"; l,io,Output "on the left"; e,stop,Stop
edges: s>a>d; d>r,Yes; d>l,No; r>e; l>e
inputs: -120
caption: Step through the flowchart. The input is x = −120. At the diamond, the answer to "x > 0?" decides which way to go, and only one of the two output boxes is visited. Follow it by hand for x = 0 and x = 75 as well.
:::

::: example Hover buttons {#ex-hover}
A button sprite has two costumes: **normal** and **glowing**. Write a script that makes the button glow while the mouse-pointer is over it, and go back to normal when the mouse leaves.

::: solution
```text
when green flag clicked
forever
  if <touching mouse-pointer?> then
    switch costume to glowing
  else
    switch costume to normal
```

With only an `if … then` (no else), the button would start glowing when the mouse arrived but never stop: nothing would ever switch it back. The `else` part takes care of "every other moment". Whenever you write a decision, ask yourself: "and what should happen if the answer is no?"
:::
:::

## And, or, not {#sec-and-or-not}

Sometimes one question is not enough. A door should open if the player is touching it **and** has the key. A game should end if the time runs out **or** the player has no lives left. The green Operators group has three blocks for joining conditions.

::: theorem And, or and not {#thm-and-or-not}
- `<<A> and <B>>` is true only when **both** A and B are true.
- `<<A> or <B>>` is true when **at least one** of A and B is true (or both).
- `<not <A>>` is true when A is false, and false when A is true.
:::

In the figure, the two switches are the two conditions and the lamp is the result. Switch them on and off and watch when the lamp lights.

::: widget gates
circuit: Q = A AND B
labels: A=touching Door; B=key space pressed; Q=door opens
table: true
caption: The door opens only when A and B are both on: the player must be touching the door and pressing space at the same moment. Now imagine OR instead of AND: which rows of the table would change?
:::

::: example In the middle {#ex-middle}
For which of these x positions does the sprite say "Middle!"? −60, −50, 0, 49, 50, 120.

```text
if <<(x position) > -50> and <(x position) < 50>> then
  say Middle!
```

::: solution
Both comparisons must be true.

| x | x > −50? | x < 50? | both? |
|---|---|---|---|
| −60 | false | true | no |
| −50 | false | true | no |
| 0 | true | true | **yes** |
| 49 | true | true | **yes** |
| 50 | true | false | no |
| 120 | true | false | no |

Only **0** and **49** give "Middle!". Notice the edges: −50 and 50 themselves are not "in the middle", because `>` and `<` do not include the number itself.
:::
:::

::: quiz
Which condition is true when the sprite is touching the edge **or** is below y = −150?
- [ ] `<<touching edge?> and <(y position) < -150>>`
- [x] `<<touching edge?> or <(y position) < -150>>`
- [ ] `<not <touching edge?>>`
- [ ] `<(y position) > -150>`
::: solution
"Or" means at least one is enough, so the answer is the `or` block. The `and` block would need both at once, which is much rarer.
:::
:::

## More than two choices {#sec-nested}

`if … then … else` chooses between two things. For three or more, we put another `if … then … else` inside the `else` part.

::: algorithm Choosing between several options {#alg-several}
1. Write the options in order, each with its question: "Is it more than 100? Is it more than 0? …"
2. Ask the first question with `if … then … else`. Put the first option in the top mouth.
3. In the `else` mouth, put another `if … then … else` for the next question.
4. Keep going. The last option, for "none of the above", goes in the last `else`, with no question.
5. Test with a value for each option, and with values exactly on the boundaries.
:::

::: example Three zones {#ex-zones}
The stage is split into three zones. Write a script that makes the cat say "Left", "Middle" or "Right" depending on its x position: left is x less than −80, right is x more than 80, and everything else is the middle. Then say what the cat says at x = −100, −80, 30, 80 and 81.

::: solution
```text
when green flag clicked
forever
  if <(x position) < -80> then
    say Left
  else
    if <(x position) > 80> then
      say Right
    else
      say Middle
```

The second `if … then … else` is inside the `else` of the first, so it is only asked when the cat is not on the left.

| x | x < −80? | x > 80? | says |
|---|---|---|---|
| −100 | true | (not asked) | Left |
| −80 | false | false | Middle |
| 30 | false | false | Middle |
| 80 | false | false | Middle |
| 81 | false | true | Right |

The boundary values, −80 and 80, count as the middle. When you test a decision, always try the boundaries: they are where bugs hide.
:::
:::

::: history
The idea of a program choosing what to do next goes back to Charles Babbage's design for the Analytical Engine in the 1830s, which could jump to a different part of its instructions depending on a result. Ada Lovelace's notes of 1843 describe this. In the 1950s, early programming languages could only say "if this number is negative, jump to that line". The neat form we use today, **if … then … else**, with the two choices written out in full, became popular with a language called ALGOL 60, designed by an international committee in 1960. Scratch, Python and nearly every other language follow it.
:::

## Try it yourself

**A tidy room game.** Choose a bedroom backdrop. Add a cat sprite and three "mess" sprites, such as a ball, a sock and a book, in different places. Give the cat four `when … arrow key pressed` scripts from [[scratch-programming/events-and-scripts]], so that you can steer it. Give each mess sprite a script with `forever` and `if <touching Cat?> then`, which plays a sound and hides. Remember `show` at the start!

Then add a decision to the cat: inside a `forever` loop, if it is touching the edge, say "Ouch!", else say nothing (`say` with the space left empty). Finally, ask a friend to play. Can they tidy the whole room?

## Where this leads

Decisions and loops together let sprites react to the world. In [[scratch-programming/sensing-and-input]] we meet more sensing conditions — keys, colours, the mouse and distances — and ask the player questions. In [[scratch-programming/variables]] conditions such as `<(score) > 9>` decide when a game is won. Python writes the same decisions with `if`, `elif` and `else` ([[python-1/decisions-with-if]]), and [[logic-and-decisions]] explores and, or and not in more depth.

::: summary
- A **condition** is a question with the answer **true** or **false**. In Scratch it is a pointed block: sensing questions such as `<touching edge?>` and comparisons such as `<(x position) > 100>`.
- `if <condition> then` runs the blocks inside **only when** the condition is true, and then carries on underneath.
- `if <condition> then … else …` runs **exactly one** of its two groups: the top one if true, the `else` one if false.
- An `if` checks its condition **once**. To keep checking, put it inside `forever`.
- `and` needs both conditions to be true; `or` needs at least one; `not` turns true into false and false into true.
- For more than two choices, put an `if … then … else` inside the `else`. Test each option and the boundary values.
:::

## Exercises

::: exercise True or false {level=1}
A sprite is at (−30, 90). Is each condition true or false?

1. `<(x position) < 0>`
2. `<(y position) > 100>`
3. `<(y position) = 90>`

::: solution
1. −30 is less than 0: **true**.
2. 90 is not more than 100: **false**.
3. 90 equals 90: **true**.
:::
:::

::: exercise What does it say? {level=1}
The sprite is at x = −30. What does it say?

```text
if <(x position) > 0> then
  say Right side
else
  say Left side
```

::: solution
−30 > 0 is false, so the `else` part runs: the sprite says **"Left side"**.
:::
:::

::: exercise If or if–else? {level=1}
For each job, would you use `if … then` or `if … then … else`?

1. A balloon pops (hides) when touched by a pin; otherwise nothing happens.
2. A traffic light is green when the space key is pressed, red at all other times.

::: solution
1. `if … then` — there is nothing to do when the answer is no.
2. `if … then … else` — there is something to do in both cases: green in the top mouth, red in the `else`.
:::
:::

::: exercise The cat that never reacts {level=2}
Ben's cat should say "Boo!" when the space key is pressed during the game. His script is below. He clicks the flag and then presses space, but nothing happens. Find the bug and fix it.

```text
when green flag clicked
if <key space pressed?> then
  say Boo! for 1 seconds
```

::: solution
The `if` asks its question only once, the moment the flag is clicked. Ben was not pressing space at that moment, so the answer was false and the script finished. Fix: put the `if` inside `forever`:

```text
when green flag clicked
forever
  if <key space pressed?> then
    say Boo! for 1 seconds
```

(Another fix is to use a different hat block, `when space key pressed`, with `say Boo! for 1 seconds` under it and no `if` at all.)
:::
:::

::: exercise How many are in the middle? {level=2 check="3"}
For how many of these x positions is the condition true? −50, −49, 0, 30, 60, 100. (Enter the number.)

```text
<<(x position) > -50> and <(x position) < 50>>
```

::: solution
Both parts must be true. −50: not more than −50, no. −49: yes. 0: yes. 30: yes. 60: not less than 50, no. 100: no. That makes **3**: −49, 0 and 30.
:::
:::

::: exercise Or {level=2}
A game should end when the player touches a red lava block **or** falls below y = −170. Write the condition using an `or` block. Then say whether the game ends for: (a) touching lava at y = 0; (b) not touching lava at y = −175; (c) not touching lava at y = −100.

::: solution
`<<touching color red?> or <(y position) < -170>>` (the colour is chosen with the colour picker in the `touching color` block).

(a) The first part is true, so the whole condition is true: the game ends. (b) −175 < −170 is true, so the condition is true: the game ends. (c) Both parts are false, so the condition is false: the game goes on.
:::
:::

::: exercise Hot and cold {level=3}
Write a script for a sprite that keeps saying "Hot!" when the mouse x is more than 100, "Cold!" when the mouse x is less than −100, and "Warm" otherwise. (`(mouse x)` is a round block in the Sensing group.) What does the sprite say when the mouse is at x = 100? At x = −101?

::: solution
```text
when green flag clicked
forever
  if <(mouse x) > 100> then
    say Hot!
  else
    if <(mouse x) < -100> then
      say Cold!
    else
      say Warm
```

At x = 100, `100 > 100` is false and `100 < -100` is false, so it says **"Warm"**. At x = −101, the first question is false and the second is true, so it says **"Cold!"**.
:::
:::

::: exercise Not {level=3}
Scratch has no "more than or equal to" block. Explain why `<not <(x position) < 10>>` is true exactly when x is 10 or more. Then use it in a script that says "Far enough" when the sprite's x is 10 or more and "Keep going" otherwise, and check it for x = 9, 10 and 11.

::: solution
`<(x position) < 10>` is true when x is less than 10. `not` turns it round, so the whole condition is true when x is **not** less than 10 — which means x is 10 or more.

```text
if <not <(x position) < 10>> then
  say Far enough
else
  say Keep going
```

x = 9: 9 < 10 is true, `not` makes it false: "Keep going". x = 10: 10 < 10 is false, `not` makes it true: "Far enough". x = 11: also "Far enough". Unlike `<(x position) > 9>`, this also works for positions such as 9.5, which is not 10 or more.
:::
:::
