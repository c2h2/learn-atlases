A doorbell does nothing at all, for hours, until someone presses the button. Then it rings. A torch stays dark until you click its switch. A game character stands still until you press an arrow key. All of these are waiting for something to happen, and then they do their job.

Scratch programs work like this too. The scripts sit in the code area, waiting. When you click the green flag, press a key or click a sprite, the scripts that were waiting for *that* thing start to run. In this chapter we meet the **events** that start scripts, write scripts that react to the keyboard and the mouse, and find out what happens when several scripts start at the same moment.

## Events and hat blocks {#sec-events}

::: definition Event {#def-event}
An **event** is something that happens while a program is running, such as the green flag being clicked, a key being pressed or a sprite being clicked. A program can be told to do something **when** an event happens.
:::

In Scratch, the blocks that wait for events are in the yellow **Events** group. They have a rounded top, like a hat, so they are called **hat blocks**. Nothing can snap on top of a hat block; it always goes at the top of a script.

::: definition Script {#def-script}
A **script** is a stack of blocks snapped together. A script that starts with a hat block runs from top to bottom each time its event happens. Each sprite, and the stage, can have as many scripts as you like.
:::

Here are the hat blocks we use most:

| hat block | the script starts when… |
|---|---|
| `when green flag clicked` | the green flag above the stage is clicked |
| `when space key pressed` | that key is pressed (the menu lets you choose any letter, number, arrow key or the space bar) |
| `when this sprite clicked` | someone clicks on this sprite on the stage |
| `when backdrop switches to backdrop1` | the stage changes to that backdrop |
| `when loudness > 10` | the computer's microphone hears a sound louder than 10 |
| `when stage clicked` | someone clicks on the stage where there is no sprite (only on the stage's own scripts) |

There is one more, `when I receive message1`, which lets sprites send each other messages. It has a whole chapter of its own: [[scratch-programming/broadcasts]].

::: example A cat that says hello {#ex-hello}
What happens with this script when you click the green flag? What happens when you click the cat?

```text
when this sprite clicked
say Hello! for 2 seconds
```

::: solution
Clicking the green flag does **nothing** for this script, because it is not waiting for the green flag. Clicking on the cat on the stage makes the cat say "Hello!" in a speech bubble for 2 seconds. Click it again later and it says it again: the script runs every time its event happens, not just once.
:::
:::

The red stop sign stops every script that is running. It is always safe to press. The project does not disappear; the sprites stay where they are, and you can start again with the green flag.

## Using the keyboard {#sec-keys}

The `when … key pressed` block makes a sprite react to the keyboard. With four of these scripts, one for each arrow key, we can steer a sprite around the stage like a game character.

::: example Steering with the arrow keys {#ex-arrows}
Build these four scripts for one sprite. The sprite starts at (0, 0). Where is it after you press the right arrow three times and then the up arrow twice?

```text
when right arrow key pressed
change x by 10
```

```text
when left arrow key pressed
change x by -10
```

```text
when up arrow key pressed
change y by 10
```

```text
when down arrow key pressed
change y by -10
```

::: solution
Each press of the right arrow starts the first script once, which adds 10 to x. Three presses: x goes 0 → 10 → 20 → 30. Each press of the up arrow starts the third script, which adds 10 to y: y goes 0 → 10 → 20. The sprite ends at **(30, 20)**.

Notice that the scripts do not need to know about each other. Each one does a single small job when its own key is pressed. If you hold a key down, your computer repeats it after a short pause, and the sprite keeps moving; but it is a little jerky. In [[scratch-programming/sensing-and-input]] we will learn a smoother way.
:::
:::

::: warning A script without a hat does not run by itself
Blocks that are just lying in the code area, with no hat block on top, never start when the green flag is clicked or a key is pressed. They run only if you click on them. If a script "does nothing", look at the top: is there a hat block, and is it the right one? Then check that the script belongs to the right sprite — select each sprite in the sprite pane to see its own scripts.
:::

::: quiz
You want a balloon sprite to pop when the player clicks on it. Which block should go at the top of the popping script?
- [ ] `when green flag clicked`
- [x] `when this sprite clicked`
- [ ] `when stage clicked`
- [ ] `when space key pressed`
::: solution
The event is "the player clicks the balloon", and `when this sprite clicked` waits for exactly that. It must be on the balloon's own scripts, because it reacts to clicks on the sprite it belongs to. `when stage clicked` reacts to clicks on the empty background instead.
:::
:::

## One step after another {#sec-order}

Inside one script, blocks run **in order**, from the top down. Some blocks take time: `say Hello! for 2 seconds` takes 2 seconds, `glide 1 secs to x: 0 y: 0` takes 1 second, and `wait 1 seconds` does nothing for 1 second. The next block does not start until the one before has finished.

::: theorem Blocks in a script run in order {#thm-order}
The blocks in one script run one at a time, from top to bottom. Each block finishes before the next block starts, so a block that takes time holds up all the blocks below it.
:::

Compare two blocks from the Looks group. `say Hello! for 2 seconds` shows the bubble, waits 2 seconds, takes the bubble away and only then lets the next block run. `say Hello!` (with no time) shows the bubble and moves on at once, leaving the bubble there until the sprite says something else.

::: example Talking, then walking {#ex-say-then-move}
The cat starts at (−150, 0) facing right. What does the player see with script A? With script B?

```text
when green flag clicked
go to x: -150 y: 0
say Off I go! for 2 seconds
glide 2 secs to x: 150 y: 0
```

```text
when green flag clicked
go to x: -150 y: 0
say Off I go!
glide 2 secs to x: 150 y: 0
```

::: solution
**Script A**: the cat says "Off I go!" for 2 seconds, standing still. The bubble disappears, and then the cat glides across the stage for 2 seconds. The whole script takes 4 seconds.

**Script B**: `say Off I go!` shows the bubble and moves straight on, so the cat starts gliding at once, carrying its speech bubble with it across the stage. The bubble stays there after it arrives. The script takes 2 seconds.

Neither is wrong; they do different things. Choose the block that matches what you want to see.
:::
:::

## Several scripts at the same time {#sec-parallel}

What if we want the cat to talk *and* walk, but the talking should stop after a while? Or to walk while its legs move? We can give one sprite **two scripts with the same hat block**.

::: theorem Every matching script starts {#thm-parallel}
When an event happens, Scratch starts **every** script that has that hat block: in every sprite and in the stage. Those scripts then run **at the same time**, side by side, each one going through its own blocks in order.
:::

::: example Walking with moving legs {#ex-two-scripts}
The cat has two scripts. What does the player see when the green flag is clicked?

```text
when green flag clicked
go to x: -200 y: 0
glide 3 secs to x: 200 y: 0
```

```text
when green flag clicked
next costume
wait 0.5 seconds
next costume
wait 0.5 seconds
next costume
wait 0.5 seconds
next costume
wait 0.5 seconds
next costume
wait 0.5 seconds
next costume
```

::: solution
Both scripts start the moment the flag is clicked. The first moves the cat smoothly from the left side of the stage to the right side in 3 seconds. **At the same time**, the second script swaps the costume every half second: six changes, with five waits of 0.5 seconds between them, which is 2.5 seconds of changing. The cat's legs move while it slides, so it looks as if it is walking.

Writing the costume script out like this is long and repetitive. In [[scratch-programming/loops]] we will shrink it to three blocks.
:::
:::

Running at the same time is very useful when several sprites must act together: a dog can bark while the cat jumps; the stage can play music while the sprites dance. Each sprite has its own scripts, and the green flag starts them all.

::: example Two sprites, one flag {#ex-two-sprites}
A project has a cat and a dog. What happens, second by second, when the flag is clicked?

Cat:

```text
when green flag clicked
say Who's there? for 2 seconds
```

Dog:

```text
when green flag clicked
wait 2 seconds
say Woof! It's me! for 2 seconds
```

::: solution
Both scripts start at time 0.

- From 0 to 2 seconds the cat says "Who's there?". The dog's script is waiting.
- At 2 seconds the cat's bubble disappears and the cat's script ends. At the same moment the dog's wait ends and the dog says "Woof! It's me!".
- At 4 seconds the dog's bubble disappears. Everything has finished.

The `wait 2 seconds` block makes the dog take its turn after the cat. This is the simplest way to make sprites take turns; it works as long as you count the seconds carefully. In [[scratch-programming/broadcasts]] we will meet a better way that does not need any counting.
:::
:::

The figure below shows a lamp sprite with two costumes, **off** and **on**, from the outside. It has two scripts: `when green flag clicked` → `switch costume to off`, and `when this sprite clicked` → `next costume`. Press the event buttons and watch which costume the lamp shows.

::: widget fsm
states: off; on
start: off
transitions: off,click,on; on,click,off; off,flag,off; on,flag,off
caption: Each circle is a costume and each arrow is an event. Press "click" a few times: the lamp swaps between off and on. Now press "flag" from either costume: it always goes to off, because that script uses switch costume to off. Which costume is showing after flag, click, click, click?
:::

This picture shows an important idea about events: the program is **waiting most of the time**, and every event moves it on. Programs that work like this are called **event-driven**. Almost every app on a phone or a computer is event-driven: it waits for taps, clicks, keys and messages, and reacts to each one.

::: example A remote control for the backdrop {#ex-remote}
The stage has three backdrops: **Beach**, **Forest** and **Space**, in that order. It has these scripts. Which backdrop is showing after the flag is clicked and then the keys n, n, b, n are pressed in turn?

```text
when green flag clicked
switch backdrop to Beach
```

```text
when n key pressed
next backdrop
```

```text
when b key pressed
switch backdrop to Beach
```

::: solution
| event | backdrop |
|---|---|
| green flag | Beach |
| n | Forest |
| n | Space |
| b | Beach |
| n | Forest |

The answer is **Forest**. `next backdrop` goes on to the next backdrop in the list, and after the last one it comes back round to the first, so pressing n from Space would give Beach. `switch backdrop to Beach` always gives Beach, whatever was showing before.
:::
:::

::: widget fsm
states: Beach; Forest; Space
start: Beach
transitions: Beach,n,Forest; Forest,n,Space; Space,n,Beach; Beach,b,Beach; Forest,b,Beach; Space,b,Beach
caption: The backdrop remote control as circles and arrows. Press n and b in any order and check your answer to the example. Notice that from every backdrop there is one arrow for n and one for b, so the stage always knows what to do next.
:::

::: quiz
A project has a cat with two `when green flag clicked` scripts and one `when this sprite clicked` script, and a stage with one `when green flag clicked` script. How many scripts start when the green flag is clicked?
- [ ] 1
- [ ] 2
- [x] 3
- [ ] 4
::: solution
Every script with the `when green flag clicked` hat starts: the cat's two and the stage's one, so 3. The `when this sprite clicked` script waits for a different event, so it does not start.
:::
:::

## Planning an event-driven project {#sec-plan}

When a project has many sprites and scripts, it helps to plan before you build. Here is a way to do it.

::: algorithm Planning the scripts for a project {#alg-plan}
1. Write down each **event** the project should react to: the green flag, each key, clicks on each sprite.
2. For each event, write down **what should happen**, and to which sprite.
3. Give each sprite **one script for each event** it reacts to, starting with the right hat block.
4. Under `when green flag clicked`, put each sprite in its **starting position, direction and costume**.
5. **Test one event at a time**: click the flag, then press each key, then click each sprite, and check that each does what your plan says.
:::

::: example Planning a tiny drum kit {#ex-drums}
Plan the scripts for a project with two sprites, a **Drum** and a **Cymbal**. Clicking the drum, or pressing d, plays a drum sound. Clicking the cymbal, or pressing c, plays a cymbal sound. The green flag puts both instruments in place.

::: solution
Steps 1 and 2 of the plan give this table:

| event | what happens |
|---|---|
| green flag | Drum goes to (−100, −50), Cymbal goes to (100, −50) |
| click on Drum, or d key | Drum plays its sound |
| click on Cymbal, or c key | Cymbal plays its sound |

Step 3 gives three scripts for each sprite. For the Drum:

```text
when green flag clicked
go to x: -100 y: -50
```

```text
when this sprite clicked
start sound Drum
```

```text
when d key pressed
start sound Drum
```

The Cymbal has the same three scripts with its own position, key and sound. `start sound` (in the pink Sound group) begins the sound and moves on at once, so you can hit the drum quickly again. Test: flag, click each, press each key. If the c key plays the drum, a script is on the wrong sprite or has the wrong key chosen.
:::
:::

::: history
The very first computers did not wait for events at all: you gave them a whole job, on punched cards, and came back later for the answer. Programs that react straight away to a person began with machines such as the one Douglas Engelbart showed to an audience in San Francisco in December 1968. He pointed and clicked with a new invention, the **mouse**, and the computer responded at once. Today almost every program you use is event-driven: your tablet is waiting for a tap, a game is waiting for a key, a website is waiting for a click. Scratch's yellow hat blocks are the same idea, made visible as blocks.
:::

## Try it yourself

**A talking picture.** Choose a backdrop with a few things in it — a farm, a zoo, a street. Add three or four sprites. Give each sprite a `when this sprite clicked` script that makes it say something about itself or play a sound. Give the stage a `when green flag clicked` script that switches to your backdrop, and give each sprite a `when green flag clicked` script that puts it in its place. Then add two keys: one that makes every sprite say "Hello!" at the same time (each sprite needs its own script for that key), and one that changes the backdrop.

Plan it on paper first with the table from [[#alg-plan]]. When it works, let someone else try it without telling them what to click. Did they find everything?

## Where this leads

Events start scripts; now we want those scripts to do more. In [[scratch-programming/loops]] we make blocks repeat, so that a cat can walk all the way across the stage with moving legs and keep a game running for as long as you play. In [[scratch-programming/sensing-and-input]] sprites react to keys and the mouse *while* a script runs, and in [[scratch-programming/broadcasts]] sprites send their own events to each other. The planning table in [[#alg-plan]] is used again in [[animations-and-games/planning-a-game]].

::: summary
- An **event** is something that happens, such as a click or a key press. Yellow **hat blocks** wait for events and start the script below them.
- The main hat blocks are `when green flag clicked`, `when … key pressed`, `when this sprite clicked`, `when backdrop switches to …` and `when stage clicked`.
- A **script** runs from top to bottom each time its event happens. Each block finishes before the next one starts, so `say … for 2 seconds` holds up the blocks below it, while `say …` does not.
- When an event happens, **every** script with that hat starts, in every sprite and the stage, and they run **at the same time**.
- Blocks with no hat block never start by themselves. If a script does nothing, check its hat and which sprite it belongs to.
- Plan a project as a table of events and what each one does, then build and test one event at a time.
:::

## Exercises

::: exercise Pick the hat {level=1}
Which hat block would you use for each of these?

1. The game starts when the player clicks the green flag.
2. A frog jumps when the player presses the space bar.
3. A button sprite changes colour when the player clicks it.

::: solution
1. `when green flag clicked`
2. `when space key pressed` (on the frog's scripts)
3. `when this sprite clicked` (on the button's scripts)
:::
:::

::: exercise The lonely blocks {level=1}
Nia has these two blocks in her cat's code area, with nothing above them. She clicks the green flag. What happens?

```text
move 10 steps
say I moved!
```

::: solution
Nothing happens. There is no hat block on top, so the blocks are not waiting for the green flag (or anything else). They will run only if she clicks on them. Adding `when green flag clicked` on top fixes it.
:::
:::

::: exercise Arrow keys {level=1 check="30"}
A sprite has the four arrow-key scripts from [[#ex-arrows]] and starts at (0, 0). The player presses the right arrow 5 times and then the left arrow 2 times. What is the sprite's x position? (Enter x.)

::: solution
Five right presses add 10 each: x = 50. Two left presses take away 10 each: 50 − 20 = **30**. The sprite is at (30, 0).
:::
:::

::: exercise Bubble or no bubble {level=2}
What is the difference between what these two scripts show? (The cat starts at (0, 0) facing right.)

```text
when green flag clicked
say Hi! for 2 seconds
move 100 steps
```

```text
when green flag clicked
say Hi!
move 100 steps
```

::: solution
In the first script the cat says "Hi!" for 2 seconds; the bubble disappears, and then the cat jumps 100 steps to (100, 0). In the second, `say Hi!` does not wait, so the cat jumps to (100, 0) straight away and keeps saying "Hi!" there, with the bubble staying up until it says something else. Both cats end at (100, 0); the difference is the timing and whether the bubble stays.
:::
:::

::: exercise How many start? {level=2 check="4"}
In a project, the cat has two `when green flag clicked` scripts. The dog has one `when green flag clicked` script and one `when this sprite clicked` script. The stage has one `when green flag clicked` script and one `when stage clicked` script. How many scripts start when the green flag is clicked? (Enter the number.)

::: solution
Only the scripts with the green-flag hat start: 2 for the cat, 1 for the dog and 1 for the stage. That is 2 + 1 + 1 = **4**.
:::
:::

::: exercise Who talks when? {level=2}
The cat and the dog have these scripts. Make a timeline: what is each sprite doing at 1 second, at 2.5 seconds and at 3.5 seconds after the flag is clicked?

Cat:

```text
when green flag clicked
go to x: -150 y: 0
say Race you! for 2 seconds
glide 1 secs to x: 0 y: 0
```

Dog:

```text
when green flag clicked
wait 2 seconds
say You're on! for 2 seconds
```

::: solution
Both scripts start at 0 seconds. The cat jumps to (−150, 0) at once.

| time | cat | dog |
|---|---|---|
| 1 second | saying "Race you!" | waiting (no bubble) |
| 2.5 seconds | gliding towards (0, 0) (it started at 2 s) | saying "You're on!" |
| 3.5 seconds | standing at (0, 0); its script finished at 3 s | still saying "You're on!" (until 4 s) |

The cat's glide and the dog's speech happen at the same time, because they are in different scripts.
:::
:::

::: exercise A mini piano {level=3}
Plan, then write, the scripts for a mini piano with three key sprites, **C**, **D** and **E**. Clicking a key sprite or pressing its letter on the keyboard plays its note (use `start sound` with a sound of your choice, or the Music extension). When the green flag is clicked, the three keys line up in a row near the bottom of the stage. Write the plan table and the scripts for the **D** key.

::: solution
Plan:

| event | what happens |
|---|---|
| green flag | C goes to (−100, −120), D to (0, −120), E to (100, −120) |
| click on C, or c key | C plays its note |
| click on D, or d key | D plays its note |
| click on E, or e key | E plays its note |

Scripts for the D key:

```text
when green flag clicked
go to x: 0 y: -120
```

```text
when this sprite clicked
start sound D Piano
```

```text
when d key pressed
start sound D Piano
```

(`D Piano` stands for whichever sound you chose.) C and E have the same scripts with their own x position, key and sound. Many answers are correct: the important parts are one script per event, the right hat block on each, and a green-flag script that puts each key in place.
:::
:::

::: exercise Switching on and off {level=3}
A lamp sprite has two costumes, **off** and **on**, and these scripts. The player clicks the green flag and then clicks the lamp 7 times. Which costume is showing? Explain how you can tell without counting every click.

```text
when green flag clicked
switch costume to off
```

```text
when this sprite clicked
next costume
```

::: solution
After the flag the lamp is **off**. Each click swaps the costume: 1 click → on, 2 → off, 3 → on, … After an even number of clicks it is back to off; after an odd number it is on. 7 is odd, so the lamp shows **on**. This is the same as the circles and arrows in the first figure of this chapter: every click moves to the other circle, so only whether the number of clicks is even or odd matters.
:::
:::
