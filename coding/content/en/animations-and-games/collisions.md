In a game of dodgeball, everything depends on one question: did the ball touch you? If it did, you are out. If it missed, you are still in. A referee watches closely, because a game where nobody notices the touches is not a game at all.

Our Apple Catcher from [[animations-and-games/the-game-loop]] has this problem right now. The basket moves, the apple falls… and the apple falls straight through the basket, as if it were a ghost. The game needs a referee: a script that notices when two things touch and decides what happens next. Games call this **collision detection**. In this chapter we make sprites notice each other, the edge of the stage and colours on the backdrop, and we make them collect, block, bounce and explode.

## What is a collision? {#sec-collision}

::: definition Collision {#def-collision}
A **collision** happens when two things in a game touch or overlap on the screen: two sprites, a sprite and the edge of the stage, or a sprite and a coloured part of the backdrop. **Collision detection** means checking for collisions; **collision response** means what the game does when one happens.
:::

Scratch has pointed sensing blocks that answer true or false ([[scratch-programming/sensing-and-input]]):

| block | true when… |
|---|---|
| `<touching Basket?>` | this sprite is touching the sprite called Basket (choose any sprite from the menu) |
| `<touching edge?>` | this sprite is touching the edge of the stage |
| `<touching mouse-pointer?>` | the mouse pointer is over this sprite |
| `<touching color green?>` | this sprite is touching that colour, on the backdrop or on another sprite |
| `<color red is touching green?>` | the red parts of this sprite are touching something green |

In the colour blocks you do not type a colour's name. You click the colour square and pick the colour, often with the dropper, which copies a colour straight from the stage. We write the colour's name in this course so that you know which one to pick.

Scratch is careful about touching. It looks at the real drawn shape of each costume, not at a box around it. The see-through parts of a costume don't count. So a long thin snake only "touches" something when the snake itself touches it, not the empty space round it.

## Collect: the apple meets the basket {#sec-collect}

A sensing block is a question. Questions need asking at the right time: every frame, after things have moved. So the check goes inside the game loop.

::: theorem Check for collisions every time round {#thm-check}
Put collision checks **inside** the game loop, **after** the blocks that move things. Then every frame, the sprite moves and at once looks at where it has ended up. A check that is outside the loop is asked only once, at the start, and never again.
:::

::: example The apple is caught {#ex-catch}
Add two checks to the apple's game loop: if it touches the basket, it makes a "pop" sound and goes back to the top; if it touches the green grass at the bottom, it goes back to the top without a sound.

::: solution
```text
when green flag clicked
go to x: 0 y: 170
forever
  change y by -5
  if <touching Basket?> then
    start sound Pop
    go to x: 0 y: 170
  if <touching color green?> then
    go to x: 0 y: 170
```

Each frame, the apple moves 5 steps down, then asks two questions. If it is touching the basket, we hear a pop and it jumps back to the top. If it is touching the grass, it jumps back to the top quietly. Usually, both answers are "no", and the loop just goes round again.

This is the **check** step of [[animations-and-games/the-game-loop#alg-game-loop]]. Notice that `go to x: 0 y: 170` *is* the collision response: moving the apple away from the basket means it is no longer touching, so it cannot be caught twice. In [[animations-and-games/scores-and-lives]] the pop also adds 1 to the score, and the grass takes away a life.
:::
:::

::: quiz
In the apple's script, the basket check comes before the grass check. Imagine an apple touching the basket and the grass at the very same moment. What happens?
- [x] It counts as caught: the pop plays and it goes to the top, so the grass check is then false.
- [ ] It counts as lost, because the grass is checked last.
- [ ] Both: it pops and is also lost.
- [ ] Nothing: Scratch cannot handle two collisions.
::: solution
The checks run in order. The basket check is true, so the apple pops and jumps to the top. When the grass check runs a moment later, the apple is at the top, far from the grass, so that check is false. Putting the check for the thing that helps the player first is a kind design choice: when it is a close call, the player wins.
:::
:::

## Block: walls that stop you {#sec-walls}

In [[scratch-programming/sensing-and-input]] we made maze walls solid with "walls that push back": move, check whether the sprite is now touching the wall colour, and if it is, move straight back. The redraw comes at the end of the loop, so the player never sees the sprite inside the wall. In a game, two more questions come up. What happens when the player pushes **diagonally** into a wall? And can a sprite ever get **through** a wall?

Try holding the right and up arrows together while the player is against a wall on its right. In a good game, the player slides up along the wall: the wall stops the right-hand move but not the upward one. Whether that happens depends on *where* you put the checks.

::: algorithm Walls you can slide along {#alg-slide}
Inside the game loop, deal with one direction at a time:

1. If the left or right key is held, **move in x** and **check** the wall at once. If the sprite is touching the wall, **undo the x move** only.
2. Then, if the up or down key is held, **move in y** and **check** again. If it is touching, **undo the y move** only.

A blocked direction is undone on its own, so the other direction still works.
:::

::: example Sliding or sticking? {#ex-slide}
A mouse is at (100, 0) with a black wall just to its right: it touches the wall whenever its x is more than 100. The player holds the right **and** up arrows. Compare the two scripts below for one frame. Where does the mouse end up with each?

Script A checks after each move:

```text
if <key right arrow pressed?> then
  change x by 5
  if <touching color black?> then
    change x by -5
if <key up arrow pressed?> then
  change y by 5
  if <touching color black?> then
    change y by -5
```

Script B makes both moves and then checks once:

```text
if <key right arrow pressed?> then
  change x by 5
if <key up arrow pressed?> then
  change y by 5
if <touching color black?> then
  if <key right arrow pressed?> then
    change x by -5
  if <key up arrow pressed?> then
    change y by -5
```

::: solution
**Script A.** Right: x becomes 105, touching, so x goes back to 100. Up: y becomes 5; x is 100, so not touching, and the move stays. The mouse ends at **(100, 5)**. Holding both keys for 10 frames takes it to (100, 50): it slides up the wall.

**Script B.** Both moves first: (105, 5). The one check finds the mouse touching the wall, and undoes *both* moves: back to **(100, 0)**. Every frame is the same, so the mouse is stuck to the wall like glue for as long as the right arrow is held, even though nothing is in the way upwards.

Script B is shorter, but it cannot tell *which* move caused the touch, so it throws both away. Checking straight after each move, as in [[#alg-slide]], always knows which move to undo.
:::
:::

The flowchart runs one frame of script A for the mouse at (98, 0), moving 6 steps at a time, with the wall again at x > 100.

::: widget flowchart
nodes: s,start,Start; a,process,x = x + 6; d,decision,x > 100?; u,process,x = x - 6; b,process,y = y + 6; f,decision,x > 100?; v,process,y = y - 6; o,io,Output x; p,io,Output y; e,stop,Stop
edges: s>a>d; d>u,Yes; d>b,No; u>b; b>f; f>v,Yes; f>o,No; v>o; o>p>e
vars: x = 98; y = 0
caption: One frame of "move in x, check; move in y, check", with right and up both held. Step through: the x move is undone (104 is past the wall) but the y move stays, so the output is x = 98, y = 6. Change the starting x to 90 in your head: which moves stay now?
:::

::: warning Walls that are too thin
If the player moves 20 steps a frame and a wall is only 10 steps thick, the player can jump **right over** the wall between one frame and the next. It is never seen touching it, so it never bounces back. Keep walls thicker than the largest step any sprite takes, or make the steps smaller. Fast bullets in big games have the same problem, and game programmers have special tricks for it.
:::

## Bounce {#sec-bounce}

A ball should bounce off the edges of the stage and off a bat. Scratch has a block for the edges: `if on edge, bounce`. It turns the sprite so it moves away from the edge, like a snooker ball off a cushion.

For a bat, we need to change the ball's direction ourselves. Recall that in Scratch, direction 0 is up, 90 is right, 180 is down and −90 is left ([[scratch-programming/the-scratch-stage]]). A ball falling down to the right has a direction between 90 and 180.

::: theorem Bouncing off a flat bat {#thm-bounce}
When a ball moving in direction $d$ bounces off a **flat, level** surface (a bat at the bottom, or a ceiling), its new direction is $180 - d$. When it bounces off an **upright** wall (the left or right side), its new direction is $0 - d$.
:::

::: proof
Bouncing off something level keeps the ball's left–right movement the same and turns its up–down movement round. Direction $d$ and direction $180 - d$ lean the same way left or right by the same amount, but one points as far down as the other points up. For example, 135 (down and to the right) and 45 (up and to the right) are both halfway between up-or-down and right. Bouncing off an upright wall swaps left and right instead, which is what $0 - d$ does: 45 (up-right) becomes −45 (up-left).
:::

::: example A bat-and-ball game {#ex-pong}
A ball moves 6 steps a frame and starts in direction 150. Write its game loop so that it bounces off the edges and off a sprite called Paddle. What is its direction just after it hits the paddle the first time (if it has not hit an edge before)? And if instead it was moving in direction −135?

::: solution
```text
when green flag clicked
go to x: 0 y: 100
point in direction 150
forever
  move 6 steps
  if on edge, bounce
  if <touching Paddle?> then
    point in direction ((180) - (direction))
```

`(direction)` is the round Motion block that reports the ball's direction now. When the ball touches the paddle, its new direction is $180 - 150 = $ **30**: it was going down and slightly to the right, and now goes up and slightly to the right.

For a ball moving in direction −135 (down and to the left), the new direction is $180 - (-135) = 315$. Scratch keeps directions between −179 and 180, so it shows 315 as $315 - 360 = $ **−45**, which is up and to the left. Both answers make sense: the ball keeps going the same way sideways and turns from down to up.
:::
:::

::: example The ball that gets stuck {#ex-stuck}
Sometimes the ball in the last example gets stuck in the paddle and shudders. Here is one way it happens: the player slides the paddle under the ball, so that the ball is already partly inside the paddle. The ball is 20 steps tall, and the top of the paddle is at y = −130, so the ball touches the paddle whenever its middle is at y = −120 or lower. The ball is moving straight down (direction 180) at 6 steps a frame and is at y = −122. Follow it for four frames.

::: solution
| frame | after `move 6 steps`, y | touching? | new direction |
|---|---|---|---|
| 1 | −128 | yes | 180 − 180 = 0 (up) |
| 2 | −122 | yes, still | 180 − 0 = 180 (down) |
| 3 | −128 | yes | 0 (up) |
| 4 | −122 | yes | 180 (down) |

After it bounces, one move of 6 steps is not enough to get the ball out of the paddle, so the next check is true *again*, and the ball turns back down. It flips every frame for ever.

Two ways to fix it:

1. **Move it out**: just after `point in direction`, add `change y by 10`, so the ball is lifted clear of the paddle before the next check.
2. **Only bounce when going down**: change the check to `if <<touching Paddle?> and <<(direction) > 90> or <(direction) < -90>>> then`. A ball that is already going up (between −90 and 90) is left alone, so it climbs out of the paddle by itself.

With fix 2, frame 2 is "touching, but moving up, so no bounce", and the ball is free at y = −116 in frame 3.
:::
:::

The figure shows the bug as two states, Down and Up. "touch" means the ball is touching the paddle at a check; "free" means it is not.

::: widget fsm
states: Down; Up
start: Down
transitions: Down,touch,Up; Up,touch,Down; Down,free,Down; Up,free,Up
input: touch touch touch touch free
caption: The stuck ball from the example. Step through the input: every "touch" flips the direction, so four touches in a row leave the ball going down again, still inside the paddle. With fix 2, the arrow from Up on touch would go back to Up. Which state would the ball end in then?
:::

## Explode, sparkle and splash {#sec-response}

The collision response is where a game shows its personality. The same "touching" check can collect, block, bounce or explode, depending on what you put inside the `if`.

::: example A rock that cracks {#ex-rock}
In version 2 of Apple Catcher, rocks fall as well. If a rock lands in the basket, it should show a "cracked" costume for half a second, play a crunch, and then start again from the top. Write the rock's script.

::: solution
```text
when green flag clicked
switch costume to rock
go to x: 100 y: 170
forever
  change y by -4
  if <touching Basket?> then
    switch costume to cracked
    start sound Crunch
    wait 0.5 seconds
    switch costume to rock
    go to x: 100 y: 170
  if <touching color green?> then
    go to x: 100 y: 170
```

The `wait 0.5 seconds` holds up the rock's loop, but that is what we want: the rock stays still for half a second so that the player sees the crack. It does not hold up the **basket**, because the basket has its own game loop. (A wait in the *player's* loop would freeze the controls; a wait in an enemy's loop just pauses that enemy.)
:::
:::

::: warning The invisible box round your costume
If you draw a costume in the paint editor with a white rectangle behind the picture, the white rectangle is part of the costume. Scratch counts it when checking `touching`, so your sprite collides with things that are nowhere near the picture. On a white backdrop you can't even see why. Draw on the see-through checkerboard background instead, and erase any white you don't need.
:::

::: history
One of the first games made for an electronic screen was **Tennis for Two**, built by William Higinbotham in 1958 for visitors to the Brookhaven National Laboratory in the United States. It showed a tennis court from the side on a small round screen called an oscilloscope. A dot of light was the ball. The machine worked out where the ball was many times a second and noticed when it hit the ground, so it bounced, or the net, so it stopped. Players turned a knob to choose an angle and pressed a button to hit the ball back. Every collision in a game today, from a ball in Scratch to a car in a racing game, is checked in the same spirit: work out where things are, then see whether they touch.
:::

## Try it yourself

**Coin collector.** Draw a maze on a backdrop with thick black walls. Make a player sprite that moves with the arrow keys and cannot go through the walls, and can slide along them ([[#alg-slide]]). Add a coin sprite that goes to a new place in the maze when the player touches it, and a ghost that glides slowly between two points. If the ghost touches the player, the player goes back to the start of the maze.

Test the walls carefully: hold two arrow keys at once and push into a corner. Can the player squeeze through? If so, make the steps smaller or the walls thicker.

## Where this leads

Collisions are where the rules of a game come alive. In [[animations-and-games/scores-and-lives]] each catch adds to a score and each miss costs a life. In [[animations-and-games/randomness-in-games]] the coins and apples appear in new places, and we must make sure they never appear inside a wall. Bounce angles are reflections, which you will meet again in maths, and big game engines use whole "physics engines" to handle collisions between thousands of objects.

::: summary
- A **collision** is two things touching on the screen. **Detection** is noticing it; **response** is what the game does about it.
- Scratch's sensing blocks `touching …?`, `touching color …?` and `color … is touching …?` look at the real shape of costumes; see-through parts don't count.
- Put collision checks **inside** the game loop, **after** the moves, so they are asked every frame.
- The order of the checks matters. Moving a sprite away after a collision stops it being counted twice.
- Walls: move, check, and **undo the move** if the sprite is now in a wall. Check after **each** direction, so the player can slide along a wall. Keep walls thicker than the biggest step.
- Bounces: `if on edge, bounce` for the edges; off a level bat, the new direction is $180 - d$; off an upright wall, $0 - d$. Make sure a bounced sprite gets clear, or it may get stuck.
:::

## Exercises

::: exercise Which block? {level=1}
Which sensing block would you use for each check?

1. A bee is stung by a sprite called Wasp.
2. A car drives onto the blue water painted on the backdrop.
3. A balloon reaches the edge of the stage.
4. The player points the mouse at a button sprite.

::: solution
1. `<touching Wasp?>`
2. `<touching color blue?>` (pick the water's colour with the dropper)
3. `<touching edge?>`
4. `<touching mouse-pointer?>` (in the button's own script)
:::
:::

::: exercise Bounce off the bat {level=1 check="60"}
A ball moving in direction 120 hits a flat bat at the bottom of the stage. What is its direction after `point in direction ((180) - (direction))`? (Enter the direction.)

::: solution
$180 - 120 = 60$. It was moving down and to the right; now it moves up and to the right.
:::
:::

::: exercise The check that runs once {level=1}
Tom's star never notices the player. What is wrong?

```text
when green flag clicked
if <touching Player?> then
  start sound Chime
  go to random position
forever
  turn ↻ 5 degrees
```

::: solution
The `if` is **outside** the loop. It is checked once, the moment the green flag is clicked — when the player is nowhere near — and never again. Move the `if` block inside the `forever` loop, under `turn ↻ 5 degrees`, so it is checked every frame.
:::
:::

::: exercise Stopped by the wall {level=2 check="40"}
A player at x = 40 is right next to a black wall on its right. The player's loop has:

```text
if <key right arrow pressed?> then
  change x by 6
  if <touching color black?> then
    change x by -6
```

The right arrow is held for 10 frames. What is the player's x at the end? (Enter x.)

::: solution
In every frame, the player moves to 46, touches the wall and moves back to 40. After 10 frames it is still at x = **40**.
:::
:::

::: exercise Off the side wall {level=2 check="-30"}
A ball is moving in direction 30 (up and a little to the right) and hits the right-hand edge of the stage. `if on edge, bounce` turns it as an upright wall would. What is its new direction? (Enter the direction.)

::: solution
Off an upright wall, the new direction is $0 - 30 = -30$: up and a little to the **left**. It keeps going up and swaps right for left.
:::
:::

::: exercise A coin to collect {level=2}
Write a script for a Coin sprite: when the green flag is clicked it goes to a random position, and then, for as long as the game runs, it spins slowly (turning 3 degrees each frame). Whenever it touches the sprite called Player, it plays a sound and jumps to a new random position.

::: solution
```text
when green flag clicked
go to random position
forever
  turn ↻ 3 degrees
  if <touching Player?> then
    start sound Coin
    go to random position
```

The `if` is inside the loop, after the move, so it is checked every frame. `go to random position` is the collision response: it moves the coin away, so the player cannot collect the same coin twice. (Any sound will do; the Coin sound has to be added from the sound library first.)
:::
:::

::: exercise Fix the stuck ball {level=3}
In [[#ex-stuck]], suppose we use fix 1: just after `point in direction ((180) - (direction))` we add `change y by 10`. Start again with the ball at y = −122, moving down at 6 steps a frame, touching the paddle whenever its middle is at y = −120 or lower. Make a table for the first three frames, and say whether the ball escapes.

::: solution
| frame | after `move 6 steps`, y | touching? | what happens |
|---|---|---|---|
| 1 | −128 | yes | direction becomes 0 (up), then `change y by 10`: y = −118 |
| 2 | −112 | no | nothing |
| 3 | −106 | no | nothing |

In frame 1 the bounce lifts the ball to −118, which is above −120, so it is no longer touching. From then on it moves up 6 steps a frame. The ball **escapes** after one bounce.
:::
:::

::: exercise The ghost box {level=3}
Ella draws a cloud sprite for her game. She draws a white cloud on a white rectangle, so that it looks neat on the white backdrop. Now her plane crashes into the cloud when it is still quite far away from it. Explain why, and how to fix it. Why might she not notice the problem by just looking at the game?

::: solution
Scratch checks `touching` using everything that is drawn in the costume, and the white rectangle is drawn, even though it is the same colour as the backdrop. So the cloud's "shape" for collisions is the whole rectangle, and the plane collides with the rectangle's corners, far from the cloud itself.

She cannot see the problem because white on white is invisible. To fix it, open the costume and erase the white rectangle (or redraw the cloud on the see-through checkerboard background), so that only the cloud is left. A good test is to switch to a dark backdrop for a moment: the rectangle shows up at once.
:::
:::
