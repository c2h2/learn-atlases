Imagine a football match with no scoreboard and no referee's whistle at the end. The players run about, the ball goes in the net now and then, and after a while… they just keep going. Nobody knows who is winning, and nobody knows when it is over. It would not feel like a game for long.

Our Apple Catcher is like that right now. The apple falls, the basket catches it with a satisfying pop ([[animations-and-games/collisions]]), and the apple falls again — for ever. In this chapter we give the game a memory. It will count the apples you catch, count the lives you have left, end the game when they run out, show a game-over screen, and remember the best score anyone has got. All of this is done with **variables** and **broadcasts**, which you met in [[scratch-programming/variables]] and [[scratch-programming/broadcasts]].

## Keeping score {#sec-score}

In [[scratch-programming/variables]] a cat collected apples and a variable counted them. Now the counting has to fit into a whole game: several sprites change the same variables, one script decides when the game is over, and a new game must start cleanly every time.

::: definition Score, lives and game variables {#def-game-vars}
A **game variable** holds a number that the game needs to remember while it is being played. The **score** counts how well the player is doing. **Lives** count how many more mistakes the player may make before the game ends. A **timer** counts the time that is left (or that has passed).
:::

Make each game variable **For all sprites**, so that every sprite and the stage can read and change it, and tick it to show its monitor on the stage.

::: theorem One script sets up the game {#thm-reset}
Set every game variable to its starting value (score 0, lives 3, …) in **one** `when green flag clicked` script, and put any check on those variables (such as "are the lives used up?") **in the same script, after the resets**. Scratch remembers the values from the end of the last game, so a check that runs before the reset sees old values.
:::

Why one script? Scripts with the same hat all start together, and you cannot rely on which goes first. In [[scratch-programming/debugging-scratch]] a game sometimes ended the moment it started, because one script checked `lives` before another had set it back to 3. Putting the resets and the check in one script, one under the other, makes the order certain. In Apple Catcher, the stage will be that script: it starts the game, and later it will end it.

::: example Counting catches and misses {#ex-score}
Make `score` and `lives` for all sprites. Write a stage script that sets them up, and change the apple's script from [[animations-and-games/collisions#ex-catch]] so that a catch adds 1 to the score and an apple on the grass takes away a life. The player catches 3 apples and misses 1. What do the two monitors show?

::: solution
The stage sets up the game:

```text
when green flag clicked
switch backdrop to orchard
set score to 0
set lives to 3
```

The apple only *changes* the variables:

```text
when green flag clicked
show
go to x: 0 y: 170
forever
  change y by -5
  if <touching Basket?> then
    start sound Pop
    change score by 1
    go to x: 0 y: 170
  if <touching color green?> then
    start sound Thud
    change lives by -1
    go to x: 0 y: 170
```

Three catches: score 0 → 1 → 2 → 3. One miss: lives 3 → 2. The monitors show **score 3** and **lives 2**. (The `show` is there because, later in this chapter, the apple hides when the game ends.)

Nothing happens yet when the lives reach 0: the apples keep falling, and the lives go on to −1, −2, … We need a game-over rule.
:::
:::

::: warning A variable "for this sprite only"
If you make `score` with **For this sprite only** while the apple is selected, it belongs to the apple. The stage cannot see it, and if you then make another `score` for the basket, the game has two different scores that never agree. Make shared game variables **For all sprites**. Keep "for this sprite only" for things that really belong to one sprite (or to each clone), such as its own speed.
:::

Here is the whole scoring rule as a flowchart. Each "Input caught" is one apple: 1 if it was caught, 0 if it was missed.

::: widget flowchart
nodes: s,start,Start; a,process,score = 0; b,process,lives = 3; i,io,Input caught; d,decision,caught == 1?; c,process,score = score + 1; m,process,lives = lives - 1; l,decision,lives == 0?; o,io,Output score; e,stop,Stop
edges: s>a>b>i>d; d>c,Yes; d>m,No; c>i; m>l; l>o,Yes; l>i,No; o>e
inputs: 1; 1; 0; 1; 0; 1; 0
caption: Seven apples: caught, caught, missed, caught, missed, caught, missed. Step through and watch score and lives. When do the lives reach 0, and what score is shown at the end? (The score is 4.) Notice that the "lives == 0?" question is only asked after a life is lost — the only time the answer can change.
:::

## Game over {#sec-game-over}

When the last life is lost, several things must happen at once: the apples stop falling, the basket stops moving, a "Game over" screen appears and the final score is shown. Many sprites are involved, so this is a job for a **broadcast**: one sprite (or the stage) sends a message, and every script that is waiting for it starts.

::: algorithm Ending a game {#alg-game-over}
1. In one place (the stage is a good choice), wait until the game should end: `wait until <(lives) < 1>`.
2. `broadcast game over`.
3. Each sprite has a `when I receive game over` script that does its own part: the apple hides, the basket says the score, the stage switches to the game-over backdrop.
4. To stop all the game loops at the end, use `stop all` as the very last block.
:::

::: example The stage runs the game {#ex-stage}
Finish the stage's scripts for Apple Catcher: at the start it shows the orchard, sets up the variables and waits until the lives have run out; then it broadcasts **game over**, shows a game-over backdrop with the score for 3 seconds, and stops everything.

::: solution
```text
when green flag clicked
switch backdrop to orchard
set score to 0
set lives to 3
wait until <(lives) < 1>
broadcast game over
```

```text
when I receive game over
switch backdrop to game over
```

For the apple, which must stop falling and disappear:

```text
when I receive game over
stop other scripts in sprite
hide
```

And for the basket:

```text
when I receive game over
say (join [Final score: ] (score)) for 3 seconds
stop all
```

`wait until` sits and checks its condition until it becomes true, so the broadcast is sent exactly **once**, at the moment the last life is lost. `join` (in the green Operators group) sticks two pieces of text together, so if the score is 12 the basket says "Final score: 12". (The square brackets show text typed into a white space of a block.) The apple's `stop other scripts in sprite` stops its own game loop at once, so no more apples fall. The basket waits 3 seconds while it speaks, and then `stop all` stops every script that is still running. Because the apple hides at the end of a game, its green-flag script needs a `show` block near the top, or it stays invisible in the next game.

This is the setup script from [[#ex-score]] with two more blocks. The resets come first and the check comes after them, in the same script ([[#thm-reset]]), so the check can never see the 0 lives left over from the last game.
:::
:::

::: warning Check with < 1, not = 0
`wait until <(lives) = 0>` works only if lives go down exactly one at a time. If a falling rock takes **two** lives, lives can jump from 1 to −1 and never be exactly 0, so the game never ends. `<(lives) < 1>` is true for 0, −1, −2 and so on, so it always catches the end.
:::

The game moves through its states as lives are lost. This is the same kind of drawing as the screens in [[animations-and-games/planning-a-game]].

::: widget fsm
states: L3=3 lives; L2=2 lives; L1=1 life; L0=Game over
start: L3
accept: L0
transitions: L3,miss,L2; L2,miss,L1; L1,miss,L0; L3,catch,L3; L2,catch,L2; L1,catch,L1
input: catch miss catch catch miss miss
caption: Each "miss" moves one circle to the right; each "catch" keeps the lives the same. Step through the input. Then press reset and try your own: what is the smallest number of misses that ends the game? Notice that nothing leaves Game over — in Scratch, stop all ends everything there.
:::

::: quiz
A game starts with 3 lives. A script contains `wait until <(lives) < 1>` and then `broadcast game over`. A rock hits the basket and takes 2 lives, and then an apple is missed. What happens?
- [x] Lives go 3 → 1 → 0, and the game ends after the apple is missed.
- [ ] Lives go 3 → 1, and the game ends at once.
- [ ] The game never ends.
- [ ] Lives go 3 → 2 → 1, and the game goes on.
::: solution
The rock takes 2: 3 − 2 = 1. That is not less than 1, so the game goes on. The missed apple takes 1 more: 1 − 1 = 0, which is less than 1, so `wait until` finishes and **game over** is broadcast.
:::
:::

## Against the clock {#sec-timer}

Some games end when time runs out instead of when lives run out. A timer is a variable that counts down once every second.

::: example A round with bonus time {#ex-timer}
You built a countdown in [[scratch-programming/variables]]. In a game, other sprites can change the clock while it runs. Here the player has 30 seconds, and a clock sprite that falls now and then gives **5 extra seconds** when it is caught (its catch check runs `change time by 5`). The player catches two clocks. How long does the round last, and how many times does `change time by -1` run?

```text
when green flag clicked
set time to 30
repeat until <(time) < 1>
  wait 1 seconds
  change time by -1
broadcast game over
```

::: solution
The loop takes 1 away each second, and each clock adds 5. Altogether the time has $30 + 5 + 5 = 40$ seconds in it, and every second of the round takes exactly one away, so the round lasts about **40 seconds** and `change time by -1` runs **40** times. On the monitor the player sees the countdown jump up by 5 each time they catch a clock.

The check is `< 1` rather than `= 0`. With only steps of −1 and +5 the time does land on 0, but if you later add a "lose 3 seconds" penalty for catching a rock, it could jump from 2 to −1 and `= 0` would never be true. (Scratch also has a ready-made `timer` block in the Sensing group that counts seconds upward since the project started or since `reset timer`.)
:::
:::

## The high score {#sec-high-score}

A score tells you how well you did this time. A **high score** tells you the best anyone has ever done, and gives everyone something to beat. It is a variable with one important difference: it must **not** be reset at the start of each game.

::: theorem Keeping a high score {#thm-high-score}
Keep the best score in a variable, `high score`, that is **never** set back to 0 when a game starts. At the end of every game: if `score` is greater than `high score`, set `high score` to `score`. Otherwise leave it alone.
:::

```text
when I receive game over
if <(score) > (high score)> then
  set high score to (score)
  say New high score! for 2 seconds
```

::: example Five games {#ex-five-games}
The high score starts at 0. Four games end with scores of 7, 12, 9 and 15. What is the high score after each game?

::: solution
| game | score | is score > high score? | high score afterwards |
|---|---|---|---|
| 1 | 7 | 7 > 0, yes | 7 |
| 2 | 12 | 12 > 7, yes | 12 |
| 3 | 9 | 9 > 12, no | 12 |
| 4 | 15 | 15 > 12, yes | 15 |

The high score only ever goes up. Game 3 was a good game, but not a record, so the high score stays at 12.
:::
:::

Where is the high score kept? While the Scratch editor is open, a variable keeps its value between games. When you **save** the project, the current values of its variables are saved with it, so the high score is still there next time. If you share the project on the Scratch website, each player who opens it starts with the high score you saved. (Scratch also has **cloud variables**, marked ☁, which are stored on the Scratch server and shared by everyone playing a project online. They hold only numbers and need a Scratch account.)

::: history
In 1978 the Japanese company Taito released **Space Invaders**, designed by Tomohiro Nishikado. Rows of aliens marched down the screen while the player fired at them from a cannon at the bottom, with a few lives to lose. It was one of the first arcade games to show a **high score** on the screen, next to the player's own score. Suddenly players were not only playing against the machine, but against everyone else who had played it, and they came back again and again to beat the record. A single variable, kept from game to game, changed how people played.
:::

## Try it yourself

**Finish version 1 of Apple Catcher.** Put together the basket's game loop ([[animations-and-games/the-game-loop]]), the apple's script with score and lives from this chapter, and the stage's game-over scripts. Add a game-over backdrop with big letters. Then add a high score. Play three games and check: does the score start at 0 each time? Does the high score stay? Does the game end on the third miss, not the second or fourth?

For an extra challenge, give the player a **bonus life** each time the score reaches a multiple of 10 — but read the last exercise first.

## Where this leads

With a score and an ending, our game is a real game. In [[animations-and-games/levels-and-difficulty]] the score decides when the game gets harder. In [[animations-and-games/playtesting]] we watch people play it and find out whether 3 lives is too many or too few. Keeping and comparing values is also how programs track the best result in [[python-1]], where a variable such as `best = 0` and an `if score > best:` do the same job as our high score.

::: summary
- Games remember things in **variables**: the score, lives, a timer, a high score. Make them **for all sprites** and show their monitors.
- `set` gives a variable a value; `change … by` adds to it (a negative number takes away).
- **Reset** every game variable in **one** green-flag script, and check them in that same script after the resets, or a new game can see the old values.
- End the game in one place: `wait until <(lives) < 1>`, then `broadcast game over`; each sprite does its part `when I receive game over`. Check with `< 1` rather than `= 0`.
- A countdown timer is a loop: `wait 1 seconds`, `change time by -1`.
- The **high score** is never reset; at the end of each game, if the score beats it, it becomes the new high score.
:::

## Exercises

::: exercise Double points {level=1 check="14"}
Golden apples are worth 2 points each. The score starts at 0, and the player catches 7 golden apples. What is the score? (Enter the score.)

::: solution
Each catch runs `change score by 2`: $7 \times 2 = 14$.
:::
:::

::: exercise Game over at once {level=1}
Zara's game works the first time. The second time she clicks the green flag, it sometimes shows "Game over" straight away. Her basket has `when green flag clicked`, `set lives to 3`; her stage has `when green flag clicked`, `wait until <(lives) < 1>`, `broadcast game over`. What is going wrong, and how should she fix it?

::: solution
At the end of the first game, lives is 0, and Scratch remembers it. When the flag is clicked, both scripts start together. If the stage's `wait until` checks first, it sees the old 0 and ends the game before the basket has set lives back to 3. Fix: move `set lives to 3` into the stage's script, **above** `wait until`, so the reset always comes before the check ([[#thm-reset]]).
:::
:::

::: exercise Count the lives {level=1 check="1"}
A player starts with 3 lives. A miss costs one life; a catch changes nothing. The player misses, catches, catches, misses and catches. How many lives are left? (Enter the number.)

::: solution
Two misses: $3 - 2 = 1$ life left. Catches do not change the lives.
:::
:::

::: exercise A shorter round {level=2 check="20"}
A stage script is:

```text
set time to 20
repeat until <(time) = 0>
  wait 1 seconds
  change time by -1
broadcast game over
```

How many times does `change time by -1` run before **game over** is broadcast? (Enter the number.)

::: solution
Time goes 20, 19, … , 1, 0: it goes down by 1, twenty times. **20**, which takes about 20 seconds.
:::
:::

::: exercise Track the record {level=2 check="11"}
The high score starts at 0. Five games end with scores 5, 9, 4, 9 and 11, and after each game the script from [[#thm-high-score]] runs. What is the high score at the end? After which games did the basket say "New high score!"? (Enter the final high score.)

::: solution
| game | score | high score afterwards | new high score? |
|---|---|---|---|
| 1 | 5 | 5 | yes (5 > 0) |
| 2 | 9 | 9 | yes |
| 3 | 4 | 9 | no |
| 4 | 9 | 9 | **no**: 9 is not greater than 9 |
| 5 | 11 | 11 | yes |

The final high score is **11**. "New high score!" appears after games 1, 2 and 5. Equalling the record is not beating it, because the check is `>`.
:::
:::

::: exercise Say the score {level=2}
Write the blocks for a sprite that, when it receives **game over**, says "You caught 12 apples!" (with the real score in the middle) for 3 seconds. Use two `join` blocks.

::: solution
```text
when I receive game over
say (join [You caught ] (join (score) [ apples!])) for 3 seconds
```

The inner `join` makes "12 apples!", and the outer one puts "You caught " in front. Leave a space at the end of "You caught " and at the start of " apples!", or the words run into the number: "You caught12apples!".
:::
:::

::: exercise The game that never ends {level=3}
In Max's game, a rock costs 2 lives and an apple costs 1. His stage script is:

```text
when green flag clicked
set lives to 3
wait until <(lives) = 0>
broadcast game over
```

Usually the game ends properly, but sometimes it goes on for ever, and the lives monitor shows −1. Explain exactly which order of misses causes this, and fix it.

::: solution
Lives start at 3. If the player misses one apple (3 → 2) and then a rock hits the basket (2 → 0), lives land on 0 and the game ends. But if a rock comes first (3 → 1) and then **another rock** hits (1 → −1), lives jump straight past 0. `lives = 0` is never true, so `wait until` waits for ever. The same happens with apple, apple, rock: 3 → 2 → 1 → −1.

Fix: use `wait until <(lives) < 1>`, which is true for 0 and for every negative number.
:::
:::

::: exercise Too many bonus lives {level=3}
Ruby wants a bonus life whenever the score reaches 10. She adds a script to the basket:

```text
when green flag clicked
forever
  if <(score) = 10> then
    change lives by 1
```

When she catches her tenth apple, her lives shoot up to 40, 50, 60… Explain why, and give a better way.

::: solution
The `forever` loop checks `score = 10` about 30 times a second. Once the score is 10, it **stays** 10 until the next apple is caught, perhaps two seconds later. During those two seconds the check is true about 60 times, and each time `change lives by 1` runs.

Better: give the bonus at the moment the score changes, inside the catch check in the apple's script, so it can happen only once per catch:

```text
if <touching Basket?> then
  start sound Pop
  change score by 1
  if <(score) = 10> then
    change lives by 1
  go to x: 0 y: 170
```

Now the bonus check runs once, straight after the score goes up, and only the catch that makes the score 10 gives a life. (To get a bonus at 10, 20, 30 and so on, use `if <((score) mod (10)) = 0> then`, where `mod` is in the Operators group and gives the remainder after dividing.)
:::
:::
