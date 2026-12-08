In a game of football, someone has to keep the score. Each time a goal goes in, the score changes: 0, then 1, then 2. At half time it is still 2; nobody has to work it out again, because it was remembered. At the start of the next match it goes back to 0.

A game in Scratch needs to remember things in the same way: the score, the number of lives left, how many seconds are on the clock, the player's name. The last chapter ended with a problem: `(answer)` forgets the first reply as soon as a second question is asked. The solution to both is a **variable**: a named place where the program keeps a value and can change it. In this chapter we make variables, set and change them, show them on the stage, and use them for scores, timers and counters.

## A box with a name {#sec-what}

::: definition Variable {#def-variable}
A **variable** is a named place where a program keeps one value, such as a number or a word. The program can look at the value, and it can replace it with a new value. The name stays the same; the value can change while the program runs (it *varies*, which is where the word comes from).
:::

You can picture a variable as a box with a label on the front. The label says `score`. Inside is one number, say 3. When the program looks inside, it finds 3. When it puts in a new number, the old one is gone.

To make a variable in Scratch, go to the dark orange **Variables** group and click **Make a Variable**. Type a name, such as `score`, and choose:

- **For all sprites**: every sprite and the stage can use it. Use this for things the whole game shares, such as the score or the time.
- **For this sprite only**: only this sprite can use it. Use this for something that belongs to one sprite, such as its own speed.

Click **OK**. Scratch makes the variable and a set of blocks for it. It also ticks the checkbox next to it, which shows a little display on the stage called a **monitor**, with the variable's name and its value. You can untick it to hide the monitor, or right-click the monitor on the stage to change how it looks.

Choose names that say what the variable means: `score`, `lives`, `time left`, `player name`. A name such as `my variable` or `x2` tells you nothing when you come back to the project a week later.

## Set and change {#sec-set-change}

Two blocks do almost all the work.

::: theorem Set and change {#thm-set-change}
- `set score to 0` puts a new value in the variable. Whatever was there before is **replaced**.
- `change score by 1` **adds** to the value that is already there. `change score by -1` takes 1 away.
- The round block `(score)` gives the value that is in the variable right now. It can go into any space that takes a number or a word.
:::

::: example Following the score {#ex-trace}
What is the value of `score` after each block?

```text
set score to 0
change score by 10
change score by 10
change score by -5
set score to 2
change score by 1
```

::: solution
| block | score |
|---|---|
| `set score to 0` | 0 |
| `change score by 10` | 10 |
| `change score by 10` | 20 |
| `change score by -5` | 15 |
| `set score to 2` | 2 |
| `change score by 1` | 3 |

The score ends at **3**. `change` builds on the value already there; `set` throws the old value away, so after `set score to 2` it does not matter that the score had been 15. A table like this, with one row per block and one column per variable, is called a **trace table**. It is the best way to check what a script does to its variables.
:::
:::

::: warning Always set at the start
If a game never uses `set score to 0`, the score from the last game is still in the variable when the flag is clicked again: a new game starts with 17 points. Every variable needs a starting value, set under `when green flag clicked` before anything else uses it. This is the same habit of **initialising** that we used for positions and costumes in [[scratch-programming/the-scratch-stage]].
:::

## Keeping score {#sec-score}

Now we can make a real game: a cat that collects apples.

::: example Catching apples {#ex-apples}
The cat is steered with the smooth-movement loop from [[scratch-programming/sensing-and-input]]. The apple has the script below. Explain what it does, and why the apple jumps away after being caught.

```text
when green flag clicked
set score to 0
go to x: (pick random -200 to 200) y: (pick random -150 to 150)
forever
  if <touching Cat?> then
    change score by 1
    start sound Chomp
    go to x: (pick random -200 to 200) y: (pick random -150 to 150)
```

::: solution
At the start the score is set to 0 and the apple appears in a random place (`pick random` gives a different number each time). The `forever` loop keeps asking whether the apple is touching the cat. When it is, the score goes up by 1, a sound plays, and the apple jumps to a new random place. The monitor on the stage shows the score going up: 1, 2, 3, …

The jump is important. Suppose we left it out. The loop goes round about 30 times a second, and the cat stays touching the apple for a good part of a second, so `change score by 1` would run again and again: one apple might add 15 points. Moving the apple away straight after scoring makes sure each catch counts once.
:::
:::

Variables can be used anywhere a number fits. Drop `(score)` into a `say` block to show it, or into a comparison to make a decision:

```text
if <(score) = 10> then
  say You win! for 2 seconds
  stop all
```

::: quiz
`lives` is 3. Which block makes it 2?
- [ ] `set lives to -1`
- [x] `change lives by -1`
- [ ] `change lives by 2`
- [ ] `set lives to (lives)`
::: solution
`change lives by -1` takes 1 away from 3, giving 2. `set lives to -1` would make it −1, `change lives by 2` would make it 5, and `set lives to (lives)` puts the same value back, leaving 3. (`set lives to 2` would also work, but only when you know it was 3 before.)
:::
:::

## Timers and counters {#sec-timers}

A variable that goes down by 1 every second is a countdown timer.

::: example A ten-second countdown {#ex-countdown}
This script is on a clock sprite. What happens, and how long does it take?

```text
when green flag clicked
set time left to 10
repeat until <(time left) = 0>
  wait 1 seconds
  change time left by -1
say Time's up!
```

::: solution
The monitor shows 10. Each time round the loop, the script waits a second and takes 1 away: 9, 8, 7, … The loop checks before each time round, and stops when `time left` is 0. It goes round once for each of 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, so **10 times**, taking 10 seconds.

Only sprites can `say` things. If you put the countdown on the stage instead, end it with something the stage can do, such as `switch backdrop to Game Over`.
:::
:::

Step through the countdown as a flowchart and watch `time left` in the variables panel.

::: widget flowchart
nodes: s,start,Start; a,process,time_left = 10; d,decision,time_left == 0?; w,process,time_left = time_left - 1; o,io,Output "Time's up!"; e,stop,Stop
edges: s>a>d; d>w,No; w>d; d>o,Yes; o>e
caption: In a flowchart a variable name cannot have a space, so time left is written time_left. Each time round, the variable goes down by 1 (the 1-second wait is left out). Count how many times the "time_left = time_left - 1" box is visited before the output.
:::

Scratch also has a ready-made stopwatch: the round block `(timer)` in the Sensing group counts the seconds since the green flag was clicked (or since `reset timer` last ran). It goes up in tiny steps such as 3.27, so for whole seconds use `round` from the Operators group.

A **counter** is a variable that counts how many times something happened: how many jumps, how many wrong answers, how many times round a loop. It starts at 0 and goes up by 1 each time.

::: example Counting tries {#ex-tries}
Change the quiz loop from [[scratch-programming/sensing-and-input]] so that it tells the player how many tries they needed. What does it say if the player types 54, then 65, then 56?

::: solution
```text
when green flag clicked
set tries to 1
ask What is 7 × 8? and wait
repeat until <(answer) = 56>
  change tries by 1
  ask What is 7 × 8? and wait
say (join "Correct! Tries: " (tries)) for 2 seconds
```

| moment | answer | tries |
|---|---|---|
| after first ask | 54 | 1 |
| check 54 = 56: no; change, ask | 65 | 2 |
| check 65 = 56: no; change, ask | 56 | 3 |
| check 56 = 56: yes; stop | 56 | 3 |

It says **Correct! Tries: 3**. `tries` starts at 1, not 0, because the first question is asked before the loop.
:::
:::

## Variables that make things move {#sec-moving}

Variables can hold a sprite's speed. Changing the speed while it moves makes it speed up or slow down.

::: example A car that speeds up {#ex-speed}
How far does the car move altogether?

```text
when green flag clicked
go to x: -200 y: 0
point in direction 90
set speed to 1
repeat 5
  move (speed) steps
  change speed by 1
```

::: solution
| time round | speed (used in move) | total distance | speed afterwards |
|---|---|---|---|
| 1 | 1 | 1 | 2 |
| 2 | 2 | 3 | 3 |
| 3 | 3 | 6 | 4 |
| 4 | 4 | 10 | 5 |
| 5 | 5 | 15 | 6 |

The car moves 1 + 2 + 3 + 4 + 5 = **15** steps, ending at x = −185, and each move is bigger than the last, so it is getting faster. Notice that `speed` is 6 at the end, but the car never moved 6 steps: the last change happened after the last move. With `repeat 30` and `wait 0.05 seconds` in the loop, you can see the car really accelerate.
:::
:::

The flowchart below runs the car script with a third variable, `total`, that adds up the distance. `n` counts the times round, playing the part of `repeat 5`.

::: widget flowchart
nodes: s,start,Start; a,process,speed = 1; b,process,total = 0; c,process,n = 0; d,decision,n < 5?; m,process,total = total + speed; f,process,speed = speed + 1; g,process,n = n + 1; o,io,Output total; e,stop,Stop
edges: s>a>b>c>d; d>m,Yes; m>f>g; g>d; d>o,No; o>e
caption: Step through and fill in your own trace table with columns speed, total and n. Check that total ends at 15 and speed at 6. Which box would you change to make the car start faster?
:::

::: quiz
In the car script, what would the total distance be with `set speed to 3` instead of `set speed to 1`?
- [ ] 15
- [ ] 18
- [x] 25
- [ ] 35
::: solution
The moves are now 3, 4, 5, 6 and 7 steps: 3 + 4 + 5 + 6 + 7 = 25. Every one of the five moves is 2 steps longer than before, so the total is 15 + 5 × 2 = 25.
:::
:::

::: algorithm Using a variable {#alg-variable}
1. **Name it**: decide what it remembers and give it a name that says so.
2. **Choose who uses it**: "for all sprites" if several sprites need it, "for this sprite only" if just one.
3. **Set it** to a starting value under `when green flag clicked`.
4. **Change it** (or set it) at the moments when the thing it remembers changes.
5. **Use it** with the round block: in `say`, in `move`, in a condition.
6. **Watch it**: keep the monitor on while you test, and check it matches what you expect.
:::

::: example Remembering the name {#ex-remember}
Fix the problem from the end of the last chapter: the cat asks for the player's name and age and then greets them by name.

::: solution
Save the first answer in a variable before the second question replaces it.

```text
when green flag clicked
ask What's your name? and wait
set player name to (answer)
ask How old are you? and wait
say (join (join "Hello, " (player name)) (join ". You are " (answer))) for 3 seconds
```

If the player types Mia and 9, the cat says "Hello, Mia. You are 9". The `join` blocks are put inside each other to stick four pieces together. A variable can hold words just as well as numbers.
:::
:::

::: history
The idea of a variable is as old as programs themselves. In 1843 Ada Lovelace published a table showing how Charles Babbage's planned Analytical Engine would work out a series of numbers. The table had columns for named stores, V1, V2, V3 and so on, and showed how the number in each store changed at every step — a trace table, more than 180 years ago. The engine was never finished in Babbage's lifetime, but the idea of named places whose values change step by step is in every programming language today.
:::

## Try it yourself

**Apple catcher, full version.** Build the apple game from [[#ex-apples]], then add:

1. a `lives` variable that starts at 3, and a rotten apple that takes a life away when the cat touches it (and then jumps somewhere else);
2. a `time left` variable that counts down from 30 on a sprite, using the countdown script;
3. a check in the cat's loop: if `lives` is 0, say "Game over" and `stop all`.

Test it with the monitors showing. Does the score always start at 0? Does each apple count only once? Then make a `high score` variable (see the last exercise) and keep beating it.

## Where this leads

Variables appear in almost every program. In [[scratch-programming/broadcasts]] a variable can say which scene a story is on; in [[scratch-programming/lists-in-scratch]] we meet lists, which hold many values under one name; and in [[scratch-programming/clones]] every clone can have its own copy of a "for this sprite only" variable. [[animations-and-games/scores-and-lives]] builds score, lives and timers into a full game. In Python a variable is made by writing `score = 0` ([[python-1/variables-and-values]]).

::: summary
- A **variable** is a named place that holds one value, a number or a word. Make it in the Variables group and give it a name that says what it means.
- `set … to` **replaces** the value; `change … by` **adds** to it (a negative number takes away). The round block gives the current value.
- **Set every variable at the start** under `when green flag clicked`, or the last game's value is still there.
- A score goes up when something happens; make sure the thing that scores cannot be counted many times (move it away or hide it).
- A **countdown timer** takes 1 away each second until it reaches 0; a **counter** starts at 0 and adds 1 each time something happens.
- A **trace table** — one row per step, one column per variable — is the way to check what a script does.
:::

## Exercises

::: exercise Trace the score {level=1 check="7"}
What is the value of `score` at the end? (Enter the number.)

```text
set score to 0
change score by 5
change score by 5
change score by -3
```

::: solution
0 → 5 → 10 → 7. The score is **7**.
:::
:::

::: exercise Set or change? {level=1}
`lives` is 3. What is it after `set lives to 2`? What would it be after `change lives by 2` instead?

::: solution
`set lives to 2` replaces the value: **2**. `change lives by 2` adds 2 to 3: **5**.
:::
:::

::: exercise Where does it go? {level=1}
A game has a `score` variable. Under which hat block should `set score to 0` go, and why?

::: solution
Under `when green flag clicked`, before the game starts, so that every new game starts from 0 whatever the score was at the end of the last game.
:::
:::

::: exercise How long is the countdown? {level=2 check="10"}
In the countdown script of [[#ex-countdown]], how many times does `change time left by -1` run? (Enter the number.)

::: solution
`time left` goes 10, 9, …, 1, and each of those values leads to one more time round the loop; at 0 the loop stops. That is **10** times.
:::
:::

::: exercise Faster and faster {level=2 check="26"}
How many steps does the sprite move altogether? (Enter the number.)

```text
set speed to 2
repeat 4
  move (speed) steps
  change speed by 3
```

::: solution
| time round | speed used | total |
|---|---|---|
| 1 | 2 | 2 |
| 2 | 5 | 7 |
| 3 | 8 | 15 |
| 4 | 11 | 26 |

The sprite moves **26** steps. (At the end `speed` is 14, but that value is never used for a move.)
:::
:::

::: exercise Too many points {level=2}
Kai's coin should be worth 1 point, but each time the cat touches it the score jumps by about 10. Here is the coin's script. Why does this happen, and how can he fix it?

```text
when green flag clicked
set score to 0
forever
  if <touching Cat?> then
    change score by 1
```

::: solution
The loop goes round about 30 times a second. While the cat is touching the coin, the condition is true every time round, so the score goes up every time — about 10 times in the third of a second the cat takes to walk past. Fix: make the coin stop touching the cat as soon as it scores. Either move it away (`go to x: (pick random -200 to 200) y: (pick random -150 to 150)`) or `hide` it, straight after `change score by 1`. (If it hides, add `show` at the start, and note that a hidden sprite does not count as touching.)
:::
:::

::: exercise High score {level=3 check="12"}
At the end of each game, this script runs:

```text
if <(score) > (high score)> then
  set high score to (score)
```

`high score` starts at 0 and is **not** reset when the flag is clicked. Three games end with scores 5, 12 and 8. What is `high score` after the third game? (Enter the number.)

::: solution
| game | score | score > high score? | high score after |
|---|---|---|---|
| 1 | 5 | 5 > 0: yes | 5 |
| 2 | 12 | 12 > 5: yes | 12 |
| 3 | 8 | 8 > 12: no | 12 |

The high score is **12**. This is one of the rare variables we must *not* set back to 0 at the start of each game — otherwise it would forget the best score.
:::
:::

::: exercise Adding up {level=3 check="55"}
What is `total` at the end? Make a trace table for the first three times round, then find the pattern. (Enter the final total.)

```text
set total to 0
set count to 1
repeat 10
  change total by (count)
  change count by 1
```

::: solution
| time round | count used | total after | count after |
|---|---|---|---|
| 1 | 1 | 1 | 2 |
| 2 | 2 | 3 | 3 |
| 3 | 3 | 6 | 4 |

Each time round adds the next whole number: the script works out 1 + 2 + 3 + … + 10. The total is **55**. Put `say (total)` after the loop to check in Scratch. Change `repeat 10` to `repeat 100` and Scratch works out 1 + 2 + … + 100 = 5050 in a moment.
:::
:::
