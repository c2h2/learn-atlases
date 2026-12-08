You know a lot about the world around you without thinking. Your eyes see where the door is, your ears hear the doorbell, your fingers feel when something is hot. These are your **senses**, and you use them all the time to decide what to do next.

A Scratch sprite has senses too. It can find out which keys are pressed, where the mouse is, whether it is touching another sprite or a colour, and how far away something is. It can even ask the player a question and listen to the answer. In this chapter we put these **sensing** blocks to work with the loops and decisions from the last two chapters, to make sprites that you can steer smoothly, sprites that follow the mouse, mazes with walls, and a quiz that checks your answers.

## What sensing blocks do {#sec-sensing}

::: definition Sensing block {#def-sensing}
A **sensing block** (light blue, in the Sensing group) finds something out about the world of the project at the moment it runs: which key is pressed, where the mouse is, what a sprite is touching, how far away something is. A pointed sensing block answers true or false; a round sensing block gives a number or a word.
:::

| block | kind | what it tells you |
|---|---|---|
| `<key space pressed?>` | pointed | is that key held down right now? |
| `<mouse down?>` | pointed | is the mouse button held down right now? |
| `<touching Cat?>` | pointed | is this sprite touching the cat (or the edge, or the mouse-pointer)? |
| `<touching color ?>` | pointed | is this sprite touching that colour? |
| `(mouse x)`, `(mouse y)` | round | where the mouse-pointer is |
| `(distance to Cat)` | round | how many steps it is from this sprite to the cat |
| `(answer)` | round | what the player typed in reply to the last question |

A sensing block answers for **one moment** only. Like an `if`, it must be asked again and again if we want to keep up with what is happening, so most of the scripts in this chapter use `forever`.

## Smooth steering with keys {#sec-keys}

In [[scratch-programming/events-and-scripts]] we steered a sprite with `when right arrow key pressed` scripts. If you hold the key down, the sprite moves once, pauses, and then moves in jerks. That is because the hat block waits for your computer to send "key pressed" messages, and a held key sends them slowly at first.

There is a smoother way: a `forever` loop that keeps asking "is the key pressed right now?".

::: example Smooth movement {#ex-smooth}
What does this script do, and why is it smoother than four hat blocks?

```text
when green flag clicked
go to x: 0 y: 0
forever
  if <key right arrow pressed?> then
    change x by 5
  if <key left arrow pressed?> then
    change x by -5
  if <key up arrow pressed?> then
    change y by 5
  if <key down arrow pressed?> then
    change y by -5
```

::: solution
About 30 times a second, the loop asks about each arrow key in turn. Each key that is held down at that moment moves the sprite 5 steps. Holding the right arrow moves the sprite 5 steps every time round the loop, which is about 150 steps a second, without any pause at the start.

The four `if` blocks are separate (not inside each other's `else`), so two keys can work at once: holding right and up together makes the sprite move diagonally.
:::
:::

::: example How far does it go? {#ex-how-far}
The sprite starts at (−100, 0) and the player holds down only the right arrow while the loop goes round 40 times. Where is the sprite then?

::: solution
Each time round, only the first `if` is true, so x goes up by 5 and y stays the same. 40 times 5 is 200 steps, so x = −100 + 200 = 100. The sprite is at **(100, 0)**.
:::
:::

## Following the mouse {#sec-mouse}

The mouse gives us two numbers, `(mouse x)` and `(mouse y)`, and a question, `<mouse down?>`. The Motion group also has blocks that use the mouse directly: `go to mouse-pointer`, `point towards mouse-pointer` and `glide 1 secs to mouse-pointer`.

::: example A fish that follows the mouse {#ex-follow}
What does this fish do?

```text
when green flag clicked
forever
  point towards mouse-pointer
  move 3 steps
```

::: solution
About 30 times a second the fish turns to face the mouse-pointer and swims 3 steps towards it. If you move the mouse, the fish turns and chases it, quite slowly. When the fish reaches the mouse, it overshoots a little each time and turns round, so it wobbles on the spot. A bigger number in `move` makes a faster fish.

To stop the wobble, use the `distance to` block: only move when the fish is more than 5 steps away.

```text
when green flag clicked
forever
  point towards mouse-pointer
  if <(distance to mouse-pointer) > 5> then
    move 3 steps
```
:::
:::

::: example Drawing with the mouse {#ex-draw}
With the Pen extension added, what does this script do?

```text
when green flag clicked
erase all
forever
  go to mouse-pointer
  if <mouse down?> then
    pen down
  else
    pen up
```

::: solution
The sprite sticks to the mouse-pointer. While the mouse button is held down, the pen is down, so the sprite leaves a line as you move: you are drawing. When you let go of the button, the pen goes up and the sprite moves without drawing. `erase all` at the start clears the last drawing. This is a whole drawing program in six blocks.
:::
:::

::: quiz
Which block makes a sprite jump to the mouse-pointer in one go?
- [ ] `point towards mouse-pointer`
- [x] `go to mouse-pointer`
- [ ] `move 10 steps`
- [ ] `(distance to mouse-pointer)`
::: solution
`go to mouse-pointer` moves the sprite to the pointer in one jump. `point towards mouse-pointer` only turns the sprite to face it, `move 10 steps` moves the way the sprite is already facing, and `(distance to mouse-pointer)` only measures how far away it is. To make the jump happen when the player clicks, a sprite can use `wait until <mouse down?>` (Control group) followed by `go to mouse-pointer`.
:::
:::

## Touching sprites and colours {#sec-touching}

In [[scratch-programming/if-then-else]] we used `<touching Cat?>` to collect a star. Touching can also check **colours**. In `<touching color ?>`, click the coloured circle and choose a colour, or use the dropper at the bottom of the colour menu to pick up a colour from the stage. The block is true when any part of the sprite is touching that exact colour.

This is how many Scratch mazes work: the walls are drawn on the backdrop in one colour, and the player's sprite checks whether it is touching that colour.

::: algorithm Walls that push back {#alg-walls}
1. Draw the maze walls on the backdrop in a colour that is used nowhere else (for example, dark blue).
2. In the player's `forever` loop, move the sprite a few steps in the direction of the key that is pressed.
3. Straight after the move, check `<touching color dark blue?>`.
4. If it is touching the wall, move back by the same number of steps in the opposite direction, so it ends where it was before the move.
:::

::: example Not through the wall {#ex-maze}
Write the part of the player's loop that deals with the right arrow, following the algorithm.

::: solution
```text
if <key right arrow pressed?> then
  change x by 3
  if <touching color dark blue?> then
    change x by -3
```

The sprite steps 3 to the right. If that step put it into the wall, it steps straight back, before the stage is redrawn, so the player never sees it inside the wall. The left, up and down arrows each get their own copy with their own change. The order matters: if you check for the wall *before* moving, the sprite is never touching the wall at the moment of the check, so the check does nothing and the sprite walks into the wall.
:::
:::

Try steering through a maze yourself in the figure. The robot cannot go through the wall squares; in Scratch, the touching-colour check is what makes a wall solid.

::: widget gridrobot
cols: 6
rows: 5
start: 1, 5, E
goal: 6, 1
walls: 2,4; 2,5; 4,1; 4,2; 4,3; 5,5
editor: true
caption: Use the buttons to build a route to the flag, then press run. A route that walks into a wall is stopped there, just like a Scratch sprite that checks for the wall colour after every step. The shortest route needs 11 moves forward. Can you find it? Why is there no route of 9 moves, even though the flag is only 5 squares across and 4 squares up?
:::

::: warning Touching a colour means that exact colour
`<touching color ?>` is fussy. A wall drawn with a slightly different shade of blue, or a blurry edge with many in-between colours, may not count. Draw maze walls with one solid colour and no fuzzy edges, and use the dropper in the colour menu to pick exactly that colour from the stage. If a wall does not stop your sprite, the colour is the first thing to check.
:::

## Asking questions {#sec-ask}

So far the player could only press keys and click. With `ask … and wait`, a sprite can ask a question and the player can type a reply.

::: definition Ask and answer {#def-ask}
`ask What's your name? and wait` shows the question (in the sprite's speech bubble) and a box at the bottom of the stage where the player types. The script **waits** until the player presses Enter or clicks the tick. Then the round block `(answer)` holds what was typed, until the next question replaces it.
:::

To use the answer, drop `(answer)` into another block. The green `join` block (Operators) sticks two pieces of text together: `join apple banana` gives `applebanana`. In the script below, the quotation marks show where the typed text begins and ends, including the space after the comma; you do not type the quotation marks into the block.

::: example A friendly greeting {#ex-greeting}
What happens when the player types **Sam**?

```text
when green flag clicked
ask What's your name? and wait
say (join "Hello, " (answer)) for 2 seconds
```

::: solution
The cat asks "What's your name?" and the script waits. The player types Sam and presses Enter. `(answer)` is now Sam, and `join "Hello, " (answer)` sticks "Hello, " and "Sam" together, so the cat says **Hello, Sam** for 2 seconds.

Without the space after the comma, the cat would say "Hello,Sam". `join` adds nothing in between; any space must be typed into one of the pieces.
:::
:::

Questions and decisions go well together. We compare `(answer)` with the right answer using `=`.

::: example A one-question quiz {#ex-quiz}
What does this script do if the player types 56? If the player types 54?

```text
when green flag clicked
ask What is 7 × 8? and wait
if <(answer) = 56> then
  say Correct! for 2 seconds
else
  say (join "Sorry, it is " 56) for 2 seconds
```

::: solution
Typing 56 makes `answer = 56` true, so the cat says **Correct!**. Typing 54 makes it false, so the `else` part runs and the cat says **Sorry, it is 56**.

Scratch compares numbers as numbers, so typing 56.0 would also count as correct, but typing "fifty-six" would not.
:::
:::

::: theorem How Scratch compares words {#thm-compare}
When `=` compares two pieces of text, Scratch **ignores capital letters**: `<(answer) = Paris>` is true whether the player types Paris, paris or PARIS. Everything else must match exactly: a spelling mistake makes it false.
:::

Python, which you will learn later, is stricter: there, "paris" and "Paris" are different.

A question can also be repeated until the player gets it right. The flowchart shows a `repeat until` loop around `ask`:

```text
when green flag clicked
ask What is 7 × 8? and wait
repeat until <(answer) = 56>
  say Try again! for 1 seconds
  ask What is 7 × 8? and wait
say Correct! for 2 seconds
```

::: widget flowchart
nodes: s,start,Start; a,io,Input answer; d,decision,answer = 56?; t,io,Output "Try again!"; c,io,Output "Correct!"; e,stop,Stop
edges: s>a>d; d>t,No; t>a; d>c,Yes; c>e
inputs: 54; 65; 56
caption: Step through the quiz loop. The player's three replies are 54, 65 and 56. Each wrong answer goes round the loop and asks again; the right one leaves the loop. How many times is the question asked? How many times does it say "Try again!"?
:::

::: quiz
The player answers the question "What is the capital of France?" by typing **paris**. The script checks `<(answer) = Paris>`. Is the condition true?
- [x] yes
- [ ] no, because of the small p
- [ ] no, because answer is not a number
::: solution
Scratch's `=` ignores capital letters when it compares words, so "paris" = "Paris" is true. Only the letters themselves have to match.
:::
:::

::: history
The first video games reacted to their players through knobs and buttons. In 1958 the physicist William Higinbotham built *Tennis for Two* at the Brookhaven National Laboratory in the United States: two players turned knobs and pressed buttons to hit a ball shown on a small round screen. In 1962 students at MIT wrote *Spacewar!*, in which two players steered spaceships with switches. Every game since has needed the same thing that our `forever` loops do: check the controls many times a second, and decide what to do.
:::

## Try it yourself

**A maze game.** Paint a new backdrop with the paintbrush: draw maze walls in one solid colour and a green square for the finish. Make a small sprite for the player (shrink it with the size box under the stage until it fits through the corridors). Give it:

1. a `when green flag clicked` script that puts it at the start, asks the player's name and says "Good luck, …";
2. a `forever` loop with four arrow-key `if` blocks, each with the wall check from [[#alg-walls]];
3. an `if <touching color green?> then` inside the loop that says "You did it!" and then uses `stop all`.

Test each wall. Do any let the sprite through?

## Where this leads

Sensing is how a program finds out what is happening; deciding is what it does next. In [[scratch-programming/variables]] we store answers and scores so that the program can remember them. In [[animations-and-games/collisions]] the touching blocks make sprites bounce, collect and explode, and [[animations-and-games/the-game-loop]] builds a whole game around the smooth-steering loop. In Python, `ask … and wait` becomes `input()` ([[python-1/input-and-output]]).

::: summary
- **Sensing blocks** find things out at the moment they run: keys, the mouse, touching, distance, and the player's answer.
- For smooth control, put `if <key … pressed?> then` blocks inside `forever`; separate `if` blocks let several keys work at once.
- `(mouse x)`, `(mouse y)`, `<mouse down?>`, `go to mouse-pointer` and `point towards mouse-pointer` let sprites follow or react to the mouse.
- `<touching color ?>` makes walls: move, check the colour, and move back if it is touching. The colour must match exactly.
- `ask … and wait` waits for the player to type; `(answer)` holds the reply until the next question. `join` sticks pieces of text together.
- `=` compares numbers as numbers, and ignores capital letters when it compares words.
:::

## Exercises

::: exercise Which sensing block? {level=1}
Which sensing block helps with each job?

1. A firework goes off while the mouse button is held down.
2. A dog barks when the cat comes near.
3. A frog jumps while the space bar is held down.

::: solution
1. `<mouse down?>`
2. `(distance to Cat)`, for example in `if <(distance to Cat) < 80> then`. (`<touching Cat?>` also works if "near" means actually touching.)
3. `<key space pressed?>`, inside `forever` and `if`.
:::
:::

::: exercise Capital letters {level=1}
A script asks "What colour is the sky?" and checks `<(answer) = blue>`. Which of these replies are counted as correct: **Blue**, **BLUE**, **bleu**, **blue**?

::: solution
**Blue**, **BLUE** and **blue** are correct, because Scratch ignores capital letters when comparing words. **bleu** is wrong: the letters are in a different order, so it is a different word.
:::
:::

::: exercise Join {level=1}
What does the sprite say?

```text
say (join sun flower) for 2 seconds
```

::: solution
**sunflower**. `join` sticks the two pieces together with nothing in between.
:::
:::

::: exercise Holding the key {level=2 check="100"}
A sprite has the smooth-movement script from [[#ex-smooth]], but it starts at (−100, 0). The player holds down only the right arrow while the loop goes round 40 times. What is the sprite's x position? (Enter x.)

::: solution
Each time round, x goes up by 5: 40 × 5 = 200. −100 + 200 = **100**.
:::
:::

::: exercise The leaky wall {level=2}
Ali's sprite walks through the maze walls. Here is the part of his loop for the right arrow. What is wrong? Fix it.

```text
if <key right arrow pressed?> then
  if <touching color dark blue?> then
    change x by -3
  change x by 3
```

::: solution
He checks the wall **before** moving. At that moment the sprite is not inside the wall, so the check is false and nothing happens; then `change x by 3` moves it into the wall anyway. Next time round, the sprite is touching the wall, so it moves back 3 and then forward 3 again, staying in the wall. Move first, then check:

```text
if <key right arrow pressed?> then
  change x by 3
  if <touching color dark blue?> then
    change x by -3
```
:::
:::

::: exercise Two questions {level=2}
What does the cat say at the end if the player answers **Mia** and then **9**?

```text
when green flag clicked
ask What's your name? and wait
ask How old are you? and wait
say (join "Hello, " (answer)) for 2 seconds
```

::: solution
The cat says **Hello, 9**. `(answer)` holds only the latest reply: the second question replaced "Mia" with "9". To use both, the name must be saved somewhere before the second question — that is exactly what variables are for, in [[scratch-programming/variables]].
:::
:::

::: exercise How far is the cat? {level=3 check="100"}
The cat is at (0, 0) and the dog is at (60, 80). The dog has this script:

```text
when green flag clicked
forever
  if <(distance to Cat) < 100> then
    say Woof!
  else
    say
```

How many steps apart are they? (Enter the distance.) Does the dog say "Woof!"? What happens if the dog moves to (60, 70)?

::: solution
The distance from (0, 0) to (60, 80) is **100** steps (60 across and 80 up make a right-angled triangle whose long side is 100; you can check it by putting `say (distance to Cat)` in the dog's script). 100 < 100 is false, so the dog says nothing (an empty `say` clears the bubble). At (60, 70) the distance is about 92, which is less than 100, so the dog says "Woof!".
:::
:::

::: exercise Times-table trainer {level=3}
Write a script that asks "What is 6 × 7?", keeps asking until the player types the right answer (saying "Not quite, try again" after each wrong answer), and then says "Brilliant!". Then trace it for the replies 36, 48 and 42: how many times is the question asked?

::: solution
```text
when green flag clicked
ask What is 6 × 7? and wait
repeat until <(answer) = 42>
  say Not quite, try again for 1 seconds
  ask What is 6 × 7? and wait
say Brilliant! for 2 seconds
```

Trace: the first `ask` gets 36. The loop checks 36 = 42: false, so it says "Not quite" and asks again (48). The loop checks 48 = 42: false, so "Not quite" and ask again (42). The loop checks 42 = 42: true, so it stops and the cat says "Brilliant!". The question is asked **3** times and "Not quite, try again" is said 2 times.
:::
:::
