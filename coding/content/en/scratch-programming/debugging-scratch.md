You have built a game. You click the green flag, full of hope… and the cat walks straight through the wall, the score starts at 23, and the dragon never appears. Everyone who has ever written a program knows this moment. Professional programmers spend a large part of every working day on it. It does not mean you are bad at programming. It means you are programming.

A sprite does exactly what its blocks say, in exactly the order they say it — even when that is not what you meant. Finding the difference between what you *meant* and what you *wrote* is called **debugging**, and it is a skill you can learn, like riding a bike. In this chapter we learn a calm, step-by-step method for it, the tools Scratch gives us for looking inside a running project, the bugs that turn up again and again, and how to ask someone for help in a way that really helps.

## Bugs and debugging {#sec-bugs}

::: definition Bug and debugging {#def-bug}
A **bug** is a mistake in a program that makes it do something different from what it should. **Debugging** is finding the bug, understanding why it causes the problem, and fixing it.
:::

Bugs are not all the same. In Scratch, the blocks snap only where they fit, so you cannot make a spelling mistake in a block or leave out a bracket. Almost all Scratch bugs are about **meaning**: the blocks are fine, but they say the wrong thing. A block is in the wrong place, a number is wrong, something is never set at the start, a check happens only once.

## A method for finding bugs {#sec-method}

When something goes wrong, it is tempting to start changing blocks at random until it works. That sometimes fixes the problem by luck, and often adds two new ones. A method works better.

::: algorithm Debugging, step by step {#alg-debug}
1. **Make it happen again.** Find exactly what you do to see the bug: "click the flag, press right three times".
2. **Say what should happen.** Describe what you expected, as exactly as you can.
3. **Watch what does happen.** Run it again and look closely — slow it down, show variables (see below).
4. **Find the first moment they differ.** Read the script block by block, acting it out, until you reach the first block where what happens is not what you expected.
5. **Change one thing.** Make one change that you think will fix it — only one.
6. **Test again** from step 1. If it is fixed, check that nothing else has broken. If not, undo the change and go back to step 3.
:::

Step 5 is the hardest to stick to. If you change three things at once and the bug goes away, you do not know which change fixed it — and one of the other two may have broken something else that you will find next week.

::: warning "It doesn't work" is not yet a bug report
"My game doesn't work" does not tell you where to look. Turn it into something exact: "When the cat touches the coin, the score goes up by 10 instead of 1." Now you know which sprite, which event and which variable to look at. Step 2 of the method — saying exactly what *should* happen — is often where the bug is found, before you even open the scripts.
:::

## Looking inside a running project {#sec-tools}

You cannot see a variable or a decision; you can only see what the sprites do. Scratch gives you some ways to look inside.

- **Monitors.** Tick the box next to a variable or list in the block palette, and its value appears on the stage, changing as the project runs. Watch it while you play.
- **A temporary `say`.** Put `say (x position)` or `say (join "speed " (speed))` into a script to make a sprite tell you a value at an exact moment. Remove it when you have finished.
- **Slow it down.** Add `wait 1 seconds` inside a loop to make each time round slow enough to follow. Take it out again afterwards.
- **Click a block.** Clicking a single block runs just that block; clicking a reporter such as `(x position)` or a condition such as `<touching edge?>` shows its value in a bubble.
- **Watch the glow.** A script that is running has a yellow glow around it. If a script you expected to run is not glowing, it never started; if one is still glowing when it should have finished, it is stuck in a loop.
- **Explain it out loud.** Read the script, block by block, to a friend, a grown-up or even a toy. Many programmers find bugs halfway through explaining, because they have to say each step. (This is often called **rubber duck debugging**, after programmers who explain their code to a rubber duck on the desk.)

::: example The score that starts at 23 {#ex-score}
Every time Ella clicks the green flag, her apple game starts with the score she ended with last time. Here is the apple's script. Use the method to find the bug.

```text
when green flag clicked
forever
  if <touching Cat?> then
    change score by 1
    go to x: (pick random -200 to 200) y: (pick random -150 to 150)
```

::: solution
1. **Make it happen again:** play, collect 3 apples, stop, click the flag. The score monitor shows 3, not 0.
2. **Should:** the score is 0 at the start of every game.
3. **Does:** the score keeps its old value.
4. **First difference:** at the very start. Reading the blocks: nothing sets the score when the flag is clicked. Variables keep their value when the project is stopped.
5. **Change one thing:** add `set score to 0` just under `when green flag clicked`, before the `forever`.
6. **Test:** play, collect 3, stop, click the flag: the score shows 0. Fixed.

Forgetting to set a variable at the start is one of the most common bugs in Scratch.
:::
:::

::: example Why is it not glowing? {#ex-glow}
Sam's dog should bark when the cat broadcasts `hello`. The cat's script glows and finishes, but the dog's script never glows. What could be wrong? List the things to check, most likely first.

::: solution
The dog's script never starts, so the problem is with how it starts, not with the blocks inside. Things to check:

1. Is the dog's hat block `when I receive hello` — the **same message** the cat sends? With several messages it is easy to pick the wrong one from the menu.
2. Does the cat's script really reach the `broadcast` block? Put a temporary `say Sending! for 1 seconds` just before it.
3. Is the dog script really on the **dog**? Select the dog in the sprite pane and look.
4. Is the script actually joined to the hat? A block dropped a little too far away sits loose under the hat and will not run.

Checking the start of a script first saves time: there is no point studying blocks that never run.
:::
:::

## Bugs that turn up again and again {#sec-common}

Most Scratch bugs belong to a few families. Knowing them helps you guess where to look.

| what you see | likely cause | see |
|---|---|---|
| a script does nothing at all | no hat block, wrong hat, wrong message, or on the wrong sprite | [[scratch-programming/events-and-scripts]] |
| a value from last time is still there | a variable or list is not set at the start | [[scratch-programming/variables]] |
| a sprite jumps instead of moving smoothly, or an animation flashes | no `wait` inside the loop | [[scratch-programming/loops]] |
| a check never happens | an `if` that is not inside `forever`, so it is checked only once | [[scratch-programming/if-then-else]] |
| the score goes up by lots instead of 1 | the touching check stays true for many times round the loop | [[scratch-programming/variables]] |
| the project never stops (a script keeps glowing) | a `repeat until` whose condition can never be true | [[scratch-programming/loops]] |
| sprites talk over each other | `broadcast` where `broadcast … and wait` was needed, or counting seconds | [[scratch-programming/broadcasts]] |
| the first item of a list is skipped, or an empty item is said | a counter starting at 0 instead of 1 | [[scratch-programming/lists-in-scratch]] |
| new clones stop appearing | clones never deleted, so the limit of 300 is reached | [[scratch-programming/clones]] |

::: example The countdown that never ends {#ex-never-ends}
Leo's countdown should count down from 9 in twos and stop when it reaches 0. It never stops. Step through the flowchart to see why, then fix it.

```text
set t to 9
repeat until <(t) = 0>
  change t by -2
say Lift off!
```

::: solution
t goes 9, 7, 5, 3, 1, −1, −3, … It jumps from 1 to −1 and never lands on 0, so `t = 0` is never true. Fixes (choose one):

- stop when t is less than 1: `repeat until <(t) < 1>`; or
- start at 10, which does land on 0: 10, 8, 6, 4, 2, 0.

Which fix is right depends on what Leo wanted: if he wanted "9, 7, 5, 3, 1, lift off", the first fix is the one.
:::
:::

::: widget flowchart
nodes: s,start,Start; a,process,t = 9; d,decision,t == 0?; c,process,t = t - 2; o,io,Output "Lift off!"; e,stop,Stop
edges: s>a>d; d>c,No; c>d; d>o,Yes; o>e
maxsteps: 30
caption: Leo's countdown as a flowchart. Run it and watch t: the run is stopped after 30 boxes because it would go on for ever. At which value of t does it skip past 0?
:::

::: example Two scripts in a race {#ex-race}
Mia's stage has two scripts. Sometimes the game ends straight away with "Game over", sometimes it works. Why?

```text
when green flag clicked
set lives to 3
```

```text
when green flag clicked
if <(lives) = 0> then
  switch backdrop to Game Over
```

::: solution
Both scripts start at the same moment when the flag is clicked. If the second one happens to check `lives` before the first one has set it to 3, it sees the value left over from the last game — 0 — and ends the game. The two scripts are in a **race**, and the result depends on which goes first. Don't rely on the order of scripts with the same hat.

Fix: put things that must happen in order into **one** script.

```text
when green flag clicked
set lives to 3
switch backdrop to Playing
forever
  if <(lives) = 0> then
    switch backdrop to Game Over
    stop all
```

Now `set lives to 3` always runs before the check. (Mia's second script had another bug too: its `if` was not in a `forever`, so it checked only once.) Another fix is to set up everything in one green-flag script and then `broadcast start` to begin the rest of the game.
:::
:::

The robot in the figure has a bug in its route. Use the method: run it, see where it first goes wrong, change one command, run again.

::: widget gridrobot
cols: 5
rows: 4
start: 1, 4, E
goal: 5, 1
walls: 3,3; 3,4
program: forward; right; forward 3; right; forward 3
editor: true
caption: The robot should reach the flag, going up the left-hand side of the wall. Step through: which command is the first one that does something different from what you expect? Change only that one command and run again.
:::

::: quiz
Your cat should move 10 steps each time the space key is pressed, but it does not move at all. What should you check first?
- [ ] the costume
- [x] whether the script has a `when space key pressed` hat and belongs to the cat
- [ ] the backdrop
- [ ] whether the number 10 is too small
::: solution
If nothing at all happens, the script probably never starts. Check the start first: the hat block, which key it is set to, and which sprite the script is on. If the script glows when you press space, then look at the blocks inside.
:::
:::

## Asking for help well {#sec-help}

Sometimes you are stuck. Asking for help is a normal part of programming, and asking well makes it much more likely that someone can help you quickly.

::: theorem What a good question includes {#thm-question}
1. **What you were trying to do**: "I want the apple to fall and the cat to catch it."
2. **What you expected**: "The score should go up by 1."
3. **What happened instead**: "It goes up by about 10."
4. **What you have tried already**: "I watched the score monitor; it jumps while the cat is touching the apple."
5. **The smallest part that shows the problem**: the one script, not the whole project.
:::

Often, writing the question down this carefully shows you the answer before you send it. If you share your project online to get help, check it first with a grown-up: the project, its title and your username must not include your real name, school, address or photos of you.

::: history
Engineers called mistakes in machines "bugs" long before computers existed. A famous story comes from 1947: the team working on the Harvard Mark II computer, which included Grace Hopper, found a real moth trapped in one of the machine's switches. They taped it into the logbook with the note "First actual case of bug being found." The logbook page, moth and all, is kept at the Smithsonian museum in Washington. Hopper loved telling the story, and she went on to write one of the first compilers — a program that translates human-friendly code into machine instructions.
:::

## Try it yourself

**Bug hunt.** Ask a friend or grown-up to take one of your working Scratch projects and secretly add **one** bug: change a number, move a block, remove a `set`, switch a message. Then use the method in [[#alg-debug]] to find it, saying each step out loud. Swap round and plant a bug for them. Keep a "bug diary": for each bug, write what you saw, what the cause was and how you found it. After a few weeks, you will notice that the same causes come back — and you will find them faster.

## Where this leads

Debugging never stops being useful; it is the same in every language. In Python ([[python-1/finding-errors]]) you will meet a new kind of bug, the **syntax error**, that blocks prevent: a missing bracket or a misspelt word. You will also use trace tables and temporary `print` lines exactly as we used monitors and temporary `say` blocks here. [[animations-and-games/playtesting]] is about the next step after debugging: watching real players to find what is confusing or boring, not only what is broken.

::: summary
- A **bug** is a mistake that makes a program do something it should not. **Debugging** is finding, understanding and fixing it. Every programmer does it, every day.
- Use a method: make the bug happen again; say what should happen; watch what does happen; find the **first** block where they differ; **change one thing**; test again.
- Look inside the project with **monitors**, temporary `say` blocks, `wait` to slow things down, clicking blocks to see their values, and the **yellow glow** of running scripts.
- Common Scratch bugs: wrong or missing hat, variables not set at the start, missing `wait`, `if` not in `forever`, loops that can never end, scripts racing each other, counters starting at 0 instead of 1, clones never deleted.
- When you ask for help, say what you wanted, what you expected, what happened, what you tried, and show the smallest part with the problem. Keep personal information out of shared projects.
:::

## Exercises

::: exercise Nothing happens {level=1}
A script does nothing at all when you click the green flag. Name two things to check first.

::: solution
Any two of: does the script have a `when green flag clicked` hat block on top, joined to the blocks below; is it on the sprite you think it is on (select the sprite and look); is the script glowing when the flag is clicked. If it is not glowing, it never started, so the problem is the hat or the sprite, not the blocks inside.
:::
:::

::: exercise Too fast to see {level=1}
This script should make the cat wave its paw 5 times, but the player sees almost nothing. What is missing?

```text
when green flag clicked
repeat 10
  next costume
```

::: solution
A `wait` block inside the loop, for example `wait 0.3 seconds` after `next costume`. Without it, ten costume changes happen in about a third of a second, too fast to follow.
:::
:::

::: exercise Which step? {level=1}
Tom changed four things in his script at once, and now his bug is gone but the music has stopped playing. Which step of the debugging method did he skip, and what should he do now?

::: solution
He skipped "change **one** thing" (step 5). He should undo all four changes, then make them one at a time, testing after each, to find which one fixed the bug and which one stopped the music.
:::
:::

::: exercise The skipped item {level=2 check="2"}
The list `names` holds Ana, Ben, Cy. This script should say all three names:

```text
set i to 0
repeat (length of names)
  say (item (i) of names) for 1 seconds
  change i by 1
```

How many of the three names does it actually say? (Enter the number.) Find the bug and fix it.

::: solution
i takes the values 0, 1, 2. `item 0` does not exist, so the first time the sprite says nothing (an empty bubble); then it says Ana (i = 1) and Ben (i = 2). The loop ends before i reaches 3, so Cy is never said. It says **2** names. Fix: `set i to 1`, because list positions in Scratch start at 1.
:::
:::

::: exercise Debug the robot {level=2}
In the robot figure of this chapter, the program is `forward; right; forward 3; right; forward 3`. The robot starts in the bottom-left square facing right (east), and the flag is in the top-right corner. Which command is wrong, what should it be, and how do you know it is the first thing that goes wrong?

::: solution
After `forward` the robot is in the second square of the bottom row, facing right. `right` turns it to face **down**, and then `forward 3` tries to go off the bottom of the grid — that is the first moment that differs from the plan of going up. Change the first `right` to `left`: the robot faces up, goes up 3 squares to the top row, turns right and goes 3 squares to the flag. The second `right` was correct all along, which is why we change only the first one.
:::
:::

::: exercise The endless countdown {level=2}
In [[#ex-never-ends]], what are the first six values that `t` takes? Write a version of the loop that counts 9, 7, 5, 3, 1 and then says "Lift off!".

::: solution
9, 7, 5, 3, 1, −1. A fixed version:

```text
set t to 9
repeat until <(t) < 1>
  say (t) for 1 seconds
  change t by -2
say Lift off! for 2 seconds
```

It says 9, 7, 5, 3 and 1; then t becomes −1, which is less than 1, so the loop stops and the sprite says "Lift off!".
:::
:::

::: exercise A race {level=3}
A cat has these two scripts. Sometimes the cat starts at the right place, sometimes not. Explain why and fix it.

```text
when green flag clicked
set start x to -150
```

```text
when green flag clicked
go to x: (start x) y: 0
```

::: solution
Both scripts start at the same moment. If the second runs before the first has set `start x`, it uses the old value of `start x` from last time (or 0 in a new project), so the cat goes to the wrong place. The two scripts are racing. Fix: put both blocks in **one** script, in the right order:

```text
when green flag clicked
set start x to -150
go to x: (start x) y: 0
```
:::
:::

::: exercise Write a good question {level=3}
Your bat sprite should flap its wings while it flies, but it only flies — the costume never changes. The bat has one script: `when green flag clicked`, then `forever` with `move 5 steps` and `if on edge, bounce` inside, then `next costume` under the forever loop. Write a help question using the five parts of [[#thm-question]]. Then find the bug yourself.

::: solution
A good question:

1. *Trying to do:* "I want my bat to fly back and forth across the stage flapping its wings."
2. *Expected:* "The bat should change costume while it flies."
3. *Happened:* "It flies and bounces, but the costume never changes."
4. *Tried:* "I clicked `next costume` on its own and it works, so the costumes are fine."
5. *Smallest part:* the one script.

The bug: `next costume` is under the `forever` loop, and a `forever` loop never finishes, so no block after it ever runs. (In fact Scratch will not even let a block snap under `forever`, so the block was probably lying loose nearby, not joined to anything.) Fix: move `next costume` **inside** the loop, with a short `wait 0.1 seconds`, or give the bat a second green-flag script with its own `forever` loop for flapping.
:::
:::
