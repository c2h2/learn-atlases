Take an old notebook and draw a stick figure in the bottom corner of the last page. On the page before, draw it again, with one arm a little higher. Keep going for twenty pages, moving the arm a little each time. Now hold the pages and let them flick past your thumb. The stick figure waves!

Nothing in that notebook moves. Every page is a still picture. But when still pictures that are only a little different follow each other quickly, our eyes and brain join them into movement. This trick is behind every cartoon, every film and every moving character in a game. In this chapter we use it in Scratch: we learn how costumes become **frames**, how fast to show them, and how to make a sprite walk, fly, jump and glide smoothly.

## Frames and costumes {#sec-frames}

::: definition Frame and animation {#def-frame}
A **frame** is one still picture in a sequence. An **animation** is a sequence of frames shown one after another, quickly enough that we see movement instead of separate pictures.
:::

In Scratch, the frames of a sprite are its **costumes** ([[scratch-programming/the-scratch-stage]]). The Scratch cat has two: costume1 and costume2. They show the cat with its legs in two different positions. Swap between them and the cat looks as if it is walking. Many sprites in the Scratch library have several costumes made for animating, such as wings up and wings down, or a few steps of a run. Open the **Costumes** tab to see them in order.

Here are two frames of a bird, drawn on squared paper. Each square is one **pixel**, one dot of colour on the screen.

::: widget pixels
palette: white; black; orange
image: 10000000001; 01000000010; 00100000100; 00011111000; 00001112200; 00000000000; 00000000000
view: none
caption: Frame 1 of a flapping bird: wings up, with an orange beak on the right. Click squares to change them. Compare it with frame 2 below, and look for the squares that are different.
:::

::: widget pixels
palette: white; black; orange
image: 00000000000; 00000000000; 00000000000; 00011111000; 00101112200; 01000000010; 10000000001
view: none
caption: Frame 2: wings down. The body and beak are in the same place in both frames; only the wings have changed. Try drawing a frame 3 in between, with the wings straight out to the sides. Three frames (up, middle, down) make a much smoother flap than two.
:::

The bird's body stays still in both frames. That matters. If the body jumped about from frame to frame, the bird would look as if it were shaking, not flying. A good animation changes **only what should move**, and by small amounts.

::: example A flapping bird {#ex-flap}
A bird sprite has two costumes, wings up and wings down. Write a script that makes it flap for as long as the project runs, and say what you see.

::: solution
```text
when green flag clicked
forever
  next costume
  wait 0.2 seconds
```

`next costume` shows the next frame; `wait 0.2 seconds` keeps it on the screen long enough to see. The bird shows wings up, then wings down, then wings up again, five frames every second, forever. It flaps on the spot: we have not told it to move anywhere yet.
:::
:::

## How fast? Frames per second {#sec-fps}

The `wait` in the loop decides the speed of the animation. Animators measure speed in **frames per second**: how many different pictures are shown in one second.

::: theorem Wait time and frame speed {#thm-fps}
If an animation loop shows one new frame and then waits $w$ seconds, it shows about $1 \div w$ frames per second.

| wait | frames per second |
|---|---|
| 0.5 seconds | 2 |
| 0.25 seconds | 4 |
| 0.2 seconds | 5 |
| 0.1 seconds | 10 |
:::

So `wait 0.1 seconds` gives about 10 frames per second, because ten waits of a tenth of a second fill one second. (Each time round the loop also takes a tiny bit of time, so the real speed is a little less.) Cinema films show 24 frames every second. Scratch redraws the stage about **30** times a second, so 30 frames per second is the fastest a Scratch animation can go.

Which speed is right? It depends on the animation. A slow, sleepy flap might be 2 or 3 frames per second. A walk usually looks good at about 5 to 10. Try a few values and choose with your eyes.

::: example How long does one flap take? {#ex-cycle}
A butterfly sprite has 4 costumes that show one whole flap of its wings. The script is:

```text
when green flag clicked
forever
  next costume
  wait 0.25 seconds
```

How many frames per second is this? How long does one whole flap take, and how many flaps happen in 10 seconds?

::: solution
The wait is 0.25 seconds, so the speed is $1 \div 0.25 = 4$ frames per second. One whole flap uses all 4 costumes, so it takes $4 \times 0.25 = 1$ second. In 10 seconds the butterfly flaps **10** times.

To make it flap twice as fast, halve the wait to 0.125 seconds (or 0.1, which is close enough).
:::
:::

::: warning An animation loop with no wait
If you leave out the `wait`, the loop runs as fast as Scratch can draw: about 30 frames per second. For a sprite with only two costumes, that means the legs swap 30 times a second, and you see a blur or a flicker, not a walk. If you used two `next costume` blocks in a row with nothing between them, the screen would not even be redrawn in between, and you would never see the second costume at all. When a sprite's animation looks wrong, look first at the `wait`.
:::

## Costumes go round in a circle {#sec-cycle}

What happens when the sprite is on its last costume and `next costume` runs? It goes back to the first. The costumes form a circle.

::: theorem next costume wraps round {#thm-wrap}
`next costume` changes to the costume after the current one. After the **last** costume, it goes back to the **first**. `switch costume to …` jumps straight to the costume you name, wherever the sprite was.
:::

::: widget fsm
states: c1=costume1; c2=costume2; c3=costume3; c4=costume4
start: c1
transitions: c1,next,c2; c2,next,c3; c3,next,c4; c4,next,c1; c1,reset,c1; c2,reset,c1; c3,reset,c1; c4,reset,c1
caption: A sprite with four costumes. "next" is the next costume block; "reset" is switch costume to costume1. Press next six times: which costume are you on? Now press reset and then next once. Every costume has exactly one next arrow, so the sprite always knows which frame comes next.
:::

::: example Which costume? {#ex-which-costume}
A dancer has 4 costumes. This script runs:

```text
when green flag clicked
switch costume to costume1
repeat 10
  next costume
  wait 0.2 seconds
```

Which costume is showing at the end?

::: solution
`switch costume to costume1` starts the dancer on costume 1. Now count the 10 `next costume` blocks round the circle: 2, 3, 4, 1, 2, 3, 4, 1, 2, **3**. The dancer ends on **costume3**.

A short cut: every 4 steps bring the dancer back to where it started, so 8 steps end on costume 1, and 2 more steps go to costume 3.

The first block matters. Without `switch costume to costume1`, the dancer would start on whichever costume it was showing when the project stopped last time, and it could end on any costume. Starting every animation from a known costume makes it the same every time.
:::
:::

::: quiz
The cat has two costumes and is showing costume1. Which costume is it showing after `next costume` has run 5 times?
- [ ] costume1
- [x] costume2
- [ ] costume5
- [ ] it shows an error
::: solution
The costumes go 2, 1, 2, 1, 2. With two costumes, an odd number of changes always ends on the other costume, and an even number ends where it started. There is no costume5, so Scratch never shows an error: it just keeps going round.
:::
:::

## Walking: moving and animating together {#sec-walk}

A real walk has two parts: the legs move (the frames change), and the body goes somewhere (the sprite moves). We put both in the same loop.

::: example The cat walks across the stage {#ex-walk-across}
The cat is facing right. Where does it end, and how long does the walk take?

```text
when green flag clicked
go to x: -200 y: -100
switch costume to costume1
repeat 20
  move 10 steps
  next costume
  wait 0.1 seconds
```

::: solution
Each time round the loop, the cat moves 10 steps and changes its legs. 20 times round: $20 \times 10 = 200$ steps to the right, from x = −200 to x = **0**. It ends in the middle of the stage, at (0, −100). The 20 waits of 0.1 seconds make the walk last about **2 seconds**.

The cat shows a new frame each time it moves, so its legs and its body stay in step.
:::
:::

If the steps are too big for the frame speed, the cat seems to skate or slide. If they are too small, its legs run madly while it hardly gets anywhere, like a cartoon character on ice. Change the number of steps and the wait until the walk looks right. Animators call this matching the movement to the frames, and they spend a long time on it.

::: example A jump {#ex-jump}
A frog sits at y = −100. Write a script that makes it jump up 100 steps and land again when the space key is pressed, and say where it lands.

::: solution
```text
when space key pressed
repeat 10
  change y by 10
repeat 10
  change y by -10
```

The first loop lifts the frog 10 steps at a time, ten times: up to y = 0. The second brings it down 10 at a time to y = **−100**, exactly where it started. Each `change y` is drawn as a separate frame, so the jump takes 20 frames, about two thirds of a second.

To make it look more like a jump, switch to a "legs out" costume before the first loop and back to the "sitting" costume after the second. Real jumps also slow down at the top; a later challenge is to make the steps 10, 9, 8, … on the way up.
:::
:::

## Gliding and other kinds of movement {#sec-glide}

Not every animation needs costumes. A sprite also looks alive when it slides, grows, shrinks or changes colour smoothly.

::: definition Smooth movement {#def-smooth}
A sprite moves **smoothly** when it changes its position (or size, or colour) by a small amount in every frame, instead of jumping all at once. Many small changes look like one continuous movement.
:::

The `glide 1 secs to x: 0 y: 0` block does this for you: Scratch works out where the sprite should be in each frame of that second and moves it a little each time. Compare these three ways of moving 200 steps to the right:

| script | what you see |
|---|---|
| `change x by 200` | the sprite jumps; it is in its new place at once |
| `repeat 40` / `  change x by 5` | smooth movement, 40 small steps, about 1⅓ seconds |
| `glide 2 secs to x: 200 y: 0` (from (0, 0)) | smooth movement, taking 2 seconds |

::: warning glide holds up the script
`glide` takes time, and the next block does not run until the glide has finished (see [[scratch-programming/events-and-scripts]]). If you put `next costume` and `glide 2 secs to …` in the same loop, the legs change only once every 2 seconds. To flap *while* gliding, give the sprite two scripts that start together: one loop for the costumes, one for the gliding.
:::

::: example A bird that flies about {#ex-bird-flies}
Make the bird from the start of the chapter flap its wings and fly smoothly to a new place every 2 seconds, for as long as the project runs.

::: solution
Two scripts, both started by the green flag:

```text
when green flag clicked
forever
  next costume
  wait 0.2 seconds
```

```text
when green flag clicked
forever
  glide 2 secs to random position
```

The first script flaps the wings five times a second. The second makes the bird glide to a new random spot on the stage, taking 2 seconds each time. Because they are separate scripts, they run at the same time, and the glide never holds up the flapping.
:::
:::

Size and effects animate too. A heart that beats:

```text
when green flag clicked
set size to 100 %
forever
  repeat 5
    change size by 4
  repeat 5
    change size by -4
```

The heart grows from 100% to 120% in five small steps, shrinks back to 100% in five more, and repeats. `change color effect by 25` in a loop makes a sprite shimmer through the colours, and `change ghost effect by 10` makes it fade (see [[scratch-programming/loops]]).

::: history
Animation is much older than computers. In 1834 the English mathematician William Horner described a spinning drum with slits in its side, later called the **zoetrope**. Inside was a strip of drawings, each a little different from the last. As the drum spun, you looked through the slits and saw only one picture at a time, so the drawings seemed to move. In 1878 the photographer Eadweard Muybridge set up a row of cameras along a racetrack and took pictures of a galloping horse, one frame after another. The photos showed how a horse's legs really move, and people played them back in spinning machines. A Scratch costume loop is the same idea: a strip of frames, shown one at a time.
:::

## Try it yourself

**Make a flip book, then a sprite.** First draw a four-frame animation on paper: a ball bouncing, a flower opening, a face winking. Keep everything the same in each frame except the part that moves. Then open Scratch, choose **Paint** to make a new sprite, and draw frame 1. Right-click the costume and choose **duplicate**, change the copy a little to make frame 2, and do the same for frames 3 and 4. Animate it with a `forever` loop, `next costume` and a `wait`. Try waits of 0.5, 0.2 and 0.05 seconds: which looks best?

## Where this leads

Costume loops and smooth movement are in every game in this course. In [[animations-and-games/the-game-loop]] the sprite's movement is controlled by the player, and the animation must keep up. In [[animations-and-games/collisions]] a costume change shows what happened (a splash, a sparkle, a broken shield). Drawing pictures pixel by pixel is the subject of [[patterns-and-pictures]], and how a computer stores those pixels as numbers is in [[binary-and-data]].

::: summary
- A **frame** is one still picture. An **animation** shows frames one after another fast enough to look like movement. In Scratch, the frames are a sprite's **costumes**.
- A good animation changes only what should move, a little at a time.
- `next costume` plus `wait w seconds` in a loop shows about $1 \div w$ frames per second. Scratch draws at most about 30 frames per second; films use 24.
- `next costume` goes round in a circle: after the last costume comes the first. Start an animation with `switch costume to …` so that it always begins the same way.
- To walk, move and change costume in the same loop, and match the step size to the frame speed.
- Many small changes look smooth: `glide`, or small `change x`, `change size` or effect steps in a loop. `glide` holds up its script, so animate costumes in a second script.
:::

## Exercises

::: exercise Frame speed {level=1 check="5"}
A loop has `next costume` and `wait 0.2 seconds` inside it. About how many frames per second does it show? (Enter the number.)

::: solution
$1 \div 0.2 = 5$. About **5** frames per second.
:::
:::

::: exercise Too fast to see {level=1}
Sam's cat is meant to walk across the stage, but its legs are just a blur and it whizzes off the edge. His script is:

```text
when green flag clicked
forever
  move 10 steps
  next costume
```

What is missing? Fix the script.

::: solution
There is no `wait`, so the loop runs about 30 times a second: the legs change 30 times a second and the cat moves $30 \times 10 = 300$ steps every second. Add a wait inside the loop:

```text
when green flag clicked
forever
  move 10 steps
  next costume
  wait 0.1 seconds
```

Now it shows about 10 frames per second and moves about 100 steps per second. Adding `if on edge, bounce` inside the loop keeps it on the stage.
:::
:::

::: exercise Round the circle {level=1}
A sprite has 3 costumes and is showing costume2. Which costume is it showing after `next costume` has run 7 times?

::: solution
Count from costume 2: 3, 1, 2, 3, 1, 2, **3**. It ends on **costume3**. (Short cut: every 3 changes bring it back to costume 2. After 6 it is on costume 2; one more gives costume 3.)
:::
:::

::: exercise Where does it stop? {level=2 check="0"}
The cat starts at x = −150, facing right. What is its x position at the end? (Enter x.)

```text
repeat 15
  move 10 steps
  next costume
  wait 0.1 seconds
```

::: solution
$15 \times 10 = 150$ steps to the right: $-150 + 150 = 0$. The cat ends at x = **0**, after about 1.5 seconds.
:::
:::

::: exercise A four-frame dance {level=2 check="3"}
A dancer has 4 costumes. This runs:

```text
switch costume to costume1
repeat 10
  next costume
  wait 0.2 seconds
```

Which costume number is showing at the end? (Enter the number.)

::: solution
From costume 1, ten changes go 2, 3, 4, 1, 2, 3, 4, 1, 2, 3. The dancer shows costume **3**. The loop takes about $10 \times 0.2 = 2$ seconds.
:::
:::

::: exercise A double jump {level=2}
Write a script so that when the up arrow is pressed, a sprite jumps up 60 steps and lands again, **twice**, using a `repeat 2` loop around the jump. Where is it at the end, if it started at y = −120?

::: solution
```text
when up arrow key pressed
repeat 2
  repeat 6
    change y by 10
  repeat 6
    change y by -10
```

Each jump goes up $6 \times 10 = 60$ steps and down 60 steps, so the sprite lands where it started. After two jumps it is back at y = **−120**. (Any numbers that multiply to 60 work: `repeat 12` with `change y by 5` is smoother.)
:::
:::

::: exercise The cat that won't walk {level=3}
Ana wants her cat to walk on the spot. She builds these two scripts, both for the cat. When she clicks the green flag, the cat's legs hardly ever seem to move. Explain why, and fix it.

```text
when green flag clicked
forever
  next costume
  wait 0.2 seconds
```

```text
when green flag clicked
forever
  next costume
  wait 0.2 seconds
```

::: solution
Both scripts start at the same moment and wait the same time, so they run in step. Every 0.2 seconds, *both* do `next costume` before the stage is redrawn. The cat has two costumes, so two changes take it from costume 1 to costume 2 and straight back to costume 1. On the screen it seems to stand still (perhaps with the odd flicker when the two scripts get slightly out of step).

Fix: delete one of the two scripts. One costume loop per sprite is enough. If you meant the second script to do something else, such as moving, put the movement blocks there instead of `next costume`.
:::
:::

::: exercise Fly while you glide {level=3}
A dragon has two costumes (wings up, wings down). Lily writes one script:

```text
when green flag clicked
forever
  next costume
  wait 0.2 seconds
  glide 3 secs to random position
```

Describe what the player sees. Then rewrite it so the dragon flaps five times a second *all the time* while it glides to a new random place every 3 seconds.

::: solution
The blocks in one script run in order. The dragon changes costume once, waits 0.2 seconds, then glides for 3 whole seconds without flapping, then changes costume once more, and so on. It flaps only once every 3.2 seconds, so it looks like a stiff paper dragon sliding about.

Split it into two scripts that run at the same time:

```text
when green flag clicked
forever
  next costume
  wait 0.2 seconds
```

```text
when green flag clicked
forever
  glide 3 secs to random position
```

The first script changes costume every 0.2 seconds (5 frames per second); the second keeps gliding. Neither holds the other up.
:::
:::
