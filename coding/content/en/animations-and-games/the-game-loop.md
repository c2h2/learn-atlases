Watch a goalkeeper during a football match. Where is the ball? Move a little to the left. Where is it now? Step forward. Is someone about to shoot? Get ready to dive. A goalkeeper does not decide once and then stand still. They look, move and check, again and again, many times every second, for the whole match.

A computer game works in exactly the same way, only faster. Many times a second it looks at the keys, moves everything on the screen a tiny bit, and checks what has happened: has the ball hit the bat? Has the apple reached the ground? Then it does it all again. This repeating cycle is called the **game loop**, and it is the heart of almost every game ever made. In this chapter we build one in Scratch, and use it to make the basket and the apple of our Apple Catcher game from [[animations-and-games/planning-a-game]] move.

## From steering to a game loop {#sec-steering}

You already know the most important trick. In [[scratch-programming/sensing-and-input]] we stopped steering with `when right arrow key pressed` hats, which stutter because a held key repeats slowly at first, and used a `forever` loop that keeps asking `<key right arrow pressed?>` instead. That loop is the seed of a game loop. In a game, the same loop does more than steer: it also moves the things the player does not control, and it checks what has happened as a result. In this chapter we give that loop a shape, work out how fast things move in it, and see what can freeze it.

## The game loop {#sec-game-loop}

::: definition Game loop {#def-game-loop}
A **game loop** is a `forever` loop that, each time round, **reads** the controls, **moves** things, and **checks** what has happened. In Scratch, each time round the loop usually takes one frame, so it runs about 30 times a second.
:::

Here is the basket for Apple Catcher, with a game loop:

```text
when green flag clicked
go to x: 0 y: -140
forever
  if <key left arrow pressed?> then
    change x by -8
  if <key right arrow pressed?> then
    change x by 8
```

The `go to` block runs once and puts the basket in its starting place, at the bottom in the middle. Then the `forever` loop asks two questions, about 30 times every second. If the left arrow is held down, the basket moves 8 steps left. If the right arrow is held down, it moves 8 steps right. If neither is held, neither `if` does anything and the basket stays still. There is no waiting and no stutter: the moment you press a key, the next time round the loop notices.

::: widget flowchart
nodes: s,start,Green flag clicked; g,process,Go to x 0 y -140; k,decision,Left arrow pressed?; l,process,Change x by -8; r,decision,Right arrow pressed?; m,process,Change x by 8
edges: s>g>k; k>l,Yes; k>r,No; l>r; r>m,Yes; r>k,No; m>k
caption: The basket's game loop as a flowchart. Follow the arrows with your finger. The first two boxes happen once; after that, the arrows go round and round for ever. Each time round, both questions are asked, one after the other. Where does the arrow go if you are holding the left arrow but not the right one?
:::

::: algorithm The game loop {#alg-game-loop}
1. **Set up** (before the loop, once): put each sprite in its starting place, direction and costume.
2. **Read** the controls: is a key pressed? Where is the mouse?
3. **Move**: change the positions of the player and of everything else that moves.
4. **Check**: is something touching something else? Has something reached the edge? Has the score changed? Do what the rules say.
5. Go back to step 2. In Scratch, this is the `forever` block, and Scratch redraws the stage before the next time round.
:::

Step 4, checking, is the subject of the next chapter, [[animations-and-games/collisions]]. In this chapter we concentrate on reading and moving.

::: example Speed in a game loop {#ex-speed}
How fast does the basket move when the right arrow is held? How long does it take to cross the whole stage?

::: solution
Each time round the loop, the basket moves 8 steps. The loop goes round about 30 times a second, so the basket moves about $8 \times 30 = 240$ steps every second. The stage is 480 steps wide, so crossing all of it takes about $480 \div 240 = 2$ seconds.

If that feels too slow, change both 8s to 10; if it is too fast to control, try 6. One small number decides how the whole game feels, so it is worth trying a few.
:::
:::

::: theorem Speed in a game loop {#thm-speed}
If a sprite moves $s$ steps each time round a game loop, it moves about $s \times 30$ steps per second, because Scratch goes round the loop about 30 times a second. To make it faster or slower, change $s$, not the loop.
:::

::: quiz
A spaceship's game loop has `change x by 5` inside `if <key right arrow pressed?> then`. About how far does the spaceship move if the right arrow is held for 2 seconds?
- [ ] 10 steps
- [ ] 150 steps
- [x] 300 steps
- [ ] 5 steps
::: solution
About 30 times round the loop each second, 5 steps each time: $5 \times 30 = 150$ steps per second. In 2 seconds that is $150 \times 2 = 300$ steps.
:::
:::

## Things that move by themselves {#sec-falling}

The basket only moves when the player says so. The apple moves all the time: it falls. It needs a game loop of its own, with no keys in it.

::: example The falling apple {#ex-apple}
Here is the apple's script. Describe what it does, and work out how long one fall takes.

```text
when green flag clicked
go to x: 0 y: 170
forever
  change y by -5
  if <(y position) < -160> then
    go to x: 0 y: 170
```

::: solution
The apple starts at the top, at (0, 170). Each time round the loop, it moves 5 steps down. Then it checks: is my y position below −160 (near the bottom of the stage)? If yes, it jumps back to the top and falls again. If no, the loop just goes round.

y goes 170, 165, 160, … , −155, −160, and then −165. −160 is not *less than* −160, so the apple keeps going for one more step: at −165 the check is true and it goes back to the top. That is $(170 - (-165)) \div 5 = 67$ times round the loop, about $67 \div 30 \approx 2.2$ seconds per fall.

Right now every apple falls from the same place, x = 0, and the game is very dull: you just leave the basket in the middle. In [[animations-and-games/randomness-in-games]] we use `pick random` to make each apple start somewhere different.
:::
:::

Here is the same loop as a flowchart, with bigger jumps of 50 steps so that you can follow it to the end.

::: widget flowchart
nodes: s,start,Start; a,process,y = 170; d,decision,y < -160?; m,process,y = y - 50; o,io,Output "back to the top"; e,stop,Stop
edges: s>a>d; d>m,No; m>d; d>o,Yes; o>e
run: true
caption: One fall of the apple, moving 50 steps at a time. Step through it and watch y. How many times does the apple move before it goes back to the top, and what is y at that moment? (Seven moves, and y is −180.) In the real game, after "back to the top" the loop carries on for ever.
:::

## Many loops at the same time {#sec-many-loops}

Our game now has two game loops: one in the basket and one in the apple. Both start when the green flag is clicked, and they run **at the same time** ([[scratch-programming/events-and-scripts]]). In each frame, Scratch lets every loop go round once: the basket reads the keys and moves, the apple falls a little, and then the stage is redrawn. To the player, everything seems to move together.

::: example Frame by frame {#ex-frames}
The basket starts at x = 0 and the apple at y = 170. The player holds the right arrow down for the first 3 frames and then lets go. Using the scripts above, write down the basket's x and the apple's y after each of the first 5 frames.

::: solution
In every frame, the basket's loop and the apple's loop each go round once.

| frame | right arrow held? | basket x | apple y |
|---|---|---|---|
| start | | 0 | 170 |
| 1 | yes | 8 | 165 |
| 2 | yes | 16 | 160 |
| 3 | yes | 24 | 155 |
| 4 | no | 24 | 150 |
| 5 | no | 24 | 145 |

The apple keeps falling whatever the player does. The basket moves only while the key is held, and stops at once when it is let go.
:::
:::

Keeping each sprite's behaviour in its own loop makes a game much quicker to build and to fix. If the apple misbehaves, you look in the apple's script; you do not have to search the basket's.

::: warning Never make the game loop wait
Blocks that take time — `wait 1 seconds`, `say Yum! for 2 seconds`, `glide 1 secs to …`, `play sound … until done` — **hold up** the loop. While the basket's loop is waiting, it is not reading the keys, so the basket freezes and the player's key presses are ignored. If you want the basket to say "Yum!", use `say Yum!` (which does not wait) or put the slow blocks in a different script. Use `start sound` instead of `play sound … until done` inside a game loop.
:::

::: example Keeping the basket on the stage {#ex-limits}
Scratch stops a sprite before it leaves the stage completely, but the basket can still slide half off the edge, where it catches apples that the player cannot even see. Add blocks to the basket's game loop so that its x position always stays between −200 and 200. The basket is at x = 196 and the right arrow is held: where is it after one frame? After two?

::: solution
Two more checks go at the end of the loop, after the moves:

```text
when green flag clicked
go to x: 0 y: -140
forever
  if <key left arrow pressed?> then
    change x by -8
  if <key right arrow pressed?> then
    change x by 8
  if <(x position) > 200> then
    set x to 200
  if <(x position) < -200> then
    set x to -200
```

Frame 1: the basket moves from 196 to 204. The check finds 204 > 200 and puts it back at **200**. Frame 2: it moves to 208 and is put back at **200** again. The redraw comes at the end of the loop, so the player only ever sees x = 200: the basket stops neatly at its fence.

This follows the order of [[#alg-game-loop]]: read the keys, move, then check. If the checks came *before* the moves, the basket could be at 204 when the stage is drawn.
:::
:::

::: quiz
Which of these blocks is safe to put inside the basket's game loop without making the basket freeze?
- [ ] `wait 0.5 seconds`
- [ ] `say Ouch! for 1 seconds`
- [x] `start sound Pop`
- [ ] `play sound Pop until done`
::: solution
`start sound` starts the sound and moves on straight away, so the loop keeps going. The other three blocks all make the script wait until they have finished, and while it waits the basket cannot read the keys.
:::
:::

## Following the mouse {#sec-mouse}

Keys are not the only controls. In [[scratch-programming/sensing-and-input]] a fish followed the mouse using `(mouse x)` and `(mouse y)`, which say where the pointer is. In a game, the question is how *closely* the player's sprite should follow.

```text
when green flag clicked
go to x: 0 y: -140
forever
  set x to (mouse x)
```

Each time round, the basket jumps to the same x as the mouse pointer, and its y stays at −140. The basket now follows the mouse left and right along the bottom. This works on a tablet as well, where the "mouse" is your finger.

It is so quick that it can take the challenge out of the game: the basket can teleport across the stage in one frame. A gentler version moves only part of the way each time:

```text
forever
  change x by (((mouse x) - (x position)) / 5)
```

`(mouse x) - (x position)` is how far the basket is from the mouse. Each frame, the basket moves a fifth of that distance. When the mouse is far away, it moves quickly; as it gets close, it slows down and glides smoothly into place. Game designers call this **easing**.

::: history
In 1962 Steve Russell and a group of friends at MIT wrote **Spacewar!** on a PDP-1, a computer as big as a few fridges. Two players each flew a spaceship round a star whose gravity pulled the ships in, and tried to hit each other with torpedoes. To make it work, the program did what every game loop still does: over and over, it read the players' switches, moved the ships and torpedoes, checked for hits and drew everything again on the round screen. Copies of Spacewar! spread to computers at other universities, and it became one of the first computer games that many people played.
:::

## Try it yourself

**A racing snail.** Make a snail sprite and give it a game loop: the right arrow moves it 3 steps forward, and nothing else. Draw a finish line on the backdrop on the right. Now add a second snail controlled by the D key, and race a friend on the same keyboard. Then try:

- What number makes the race last about 10 seconds? (The stage is 480 steps wide, and the loop goes round about 30 times a second.)
- Add a costume loop in a second script for each snail so that it wiggles as it goes ([[animations-and-games/animation-frames]]). Does the wiggle need to be in the game loop?

## Where this leads

The game loop is the frame on which everything else hangs. The **check** step is next: in [[animations-and-games/collisions]] the apple notices the basket, and in [[animations-and-games/scores-and-lives]] those checks change the score. [[animations-and-games/levels-and-difficulty]] changes the numbers in the loop to make the game harder. Professional game engines, and the games you might write later in Python with a library such as pygame, are built round the same read–move–check–draw loop.

::: summary
- `when … key pressed` hats are fine for one-off actions, but feel jerky for movement, because the keyboard waits before repeating a held key.
- A **game loop** is a `forever` loop that **reads** the controls, **moves** things and **checks** what happened, about 30 times a second.
- `if <key … pressed?> then` asks whether a key is held down *right now*, so movement is smooth and several keys can work at once.
- Moving $s$ steps per time round means about $s \times 30$ steps per second. Change $s$ to change the speed.
- Each sprite can have its own game loop; they all go round once per frame, at the same time.
- Never put waiting blocks (`wait`, `say … for … seconds`, `glide`, `play sound … until done`) in a game loop: they freeze it.
- The mouse is a control too: `set x to (mouse x)` makes a sprite follow the pointer.
:::

## Exercises

::: exercise How fast? {level=1 check="120"}
A loop has `change x by 4` inside it and goes round about 30 times a second. About how many steps does the sprite move in one second? (Enter the number of steps.)

::: solution
$4 \times 30 = 120$ steps per second.
:::
:::

::: exercise In or out of the loop? {level=1}
These blocks belong to a car's game-loop script. Which should go **before** the `forever` block, and which **inside** it?

`go to x: -200 y: -100`, `if <key up arrow pressed?> then move 5 steps`, `point in direction 90`, `if <key left arrow pressed?> then turn ↺ 5 degrees`, `switch costume to red car`

::: solution
Before the loop, run once: `go to x: -200 y: -100`, `point in direction 90`, `switch costume to red car`. These set up the starting position, direction and costume.

Inside the loop, checked every time round: the two `if` blocks that read the keys. If `go to x: -200 y: -100` were inside the loop, the car would be sent back to the start 30 times a second and could never get anywhere.
:::
:::

::: exercise Put the steps in order {level=1}
Put the steps of one time round a game loop in order: *check whether things are touching*, *read the keys*, *redraw the stage*, *move the sprites*.

::: solution
Read the keys → move the sprites → check whether things are touching → redraw the stage. (In Scratch, the redraw happens by itself at the end of each time round the `forever` loop.)
:::
:::

::: exercise A longer fall {level=2 check="56"}
An apple starts at y = 180 and its game loop is:

```text
forever
  change y by -6
  if <(y position) < -150> then
    go to x: 0 y: 180
```

How many times does `change y by -6` run before the apple first goes back to the top? (Enter the number.)

::: solution
y goes 180, 174, 168, … After $n$ moves, y is $180 - 6n$. We need the first $n$ with $180 - 6n < -150$, so $6n > 330$, so $n > 55$. After 55 moves y is exactly $-150$, which is not *less than* $-150$; after **56** moves y is $-156$, and the apple goes back to the top.
:::
:::

::: exercise A dragon that flies up and down {level=2}
Write a game loop for a dragon on the left of the stage that moves up with the up arrow and down with the down arrow, 7 steps at a time, and never moves left or right. It should start at (−180, 0).

::: solution
```text
when green flag clicked
go to x: -180 y: 0
forever
  if <key up arrow pressed?> then
    change y by 7
  if <key down arrow pressed?> then
    change y by -7
```

There are no blocks that change x, so the dragon stays at x = −180. (Scratch keeps sprites on the stage, so it stops when it reaches the top or bottom edge.)
:::
:::

::: exercise The basket that runs away {level=2}
Kai writes this game loop for his basket. When he clicks the green flag, the basket slides off to the right on its own, even though he is not pressing anything. Why? Fix it.

```text
when green flag clicked
go to x: 0 y: -140
forever
  if <key left arrow pressed?> then
    change x by -8
  else
    change x by 8
```

::: solution
`if … then … else` always does one of its two parts. When the left arrow is *not* pressed, the `else` part runs, and the basket moves 8 steps right. So with no keys pressed, it moves right 30 times a second.

The right arrow needs its own question. Replace the `if … then … else` with two separate `if … then` blocks:

```text
forever
  if <key left arrow pressed?> then
    change x by -8
  if <key right arrow pressed?> then
    change x by 8
```

Now, with no keys pressed, neither `if` is true and the basket stays still.
:::
:::

::: exercise The frozen basket {level=3}
Priya wants her basket to say "Go!" at the start of every second. She adds two blocks to the game loop:

```text
forever
  if <key left arrow pressed?> then
    change x by -8
  if <key right arrow pressed?> then
    change x by 8
  say Go! for 0.5 seconds
  wait 0.5 seconds
```

Now the basket hardly moves, even when she holds an arrow key. Explain exactly how far it moves in one second when the right arrow is held, and how to get both the movement and the "Go!".

::: solution
Each time round, the loop moves the basket 8 steps, and then spends 0.5 + 0.5 = 1 second saying "Go!" and waiting. So the loop goes round only **once a second** instead of 30 times, and the basket moves just 8 steps per second instead of 240 — and in jumps, not smoothly.

Fix: take the two slow blocks out of the game loop and put them in a script of their own, which runs at the same time:

```text
when green flag clicked
forever
  say Go! for 0.5 seconds
  wait 0.5 seconds
```

The game loop goes back to its two `if` blocks and runs 30 times a second again.
:::
:::

::: exercise Can it be caught? {level=3}
In Apple Catcher, the basket moves 8 steps per frame and sits at y = −140. An apple starts at (220, 170) and falls 5 steps per frame. The basket is at x = −220 at that moment. If the player starts holding the right arrow straight away, can the basket get under the apple before the apple comes down to the basket's height? Show your working in frames.

::: solution
The basket must travel from x = −220 to x = 220, which is 440 steps. At 8 steps per frame that takes $440 \div 8 = 55$ frames.

The apple must fall from y = 170 to y = −140, which is 310 steps. At 5 steps per frame that takes $310 \div 5 = 62$ frames.

55 is less than 62, so **yes**: the basket arrives with 7 frames (about a quarter of a second) to spare. But only if the player reacts at once. Real players need some time to see the apple and press a key, so this apple would be very hard to catch. When we make apples start in random places, we will want to check that the worst case is still fair; see [[animations-and-games/randomness-in-games]].
:::
:::
