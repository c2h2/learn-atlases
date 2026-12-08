"Once upon a time, a little kitten lost her mum…" Every good story has a **beginning**, where we meet the characters; a **middle**, where something happens; and an **end**, where everything is sorted out. Think of a story you love. Can you say its beginning, middle and end in one sentence each?

Now we can make our own stories move and talk on the screen. We know how to move characters, make them speak and make sounds, and have several characters act at once. In this lesson we put it all together. But we do not start with the tablet. We start with a pencil, because the most important part of making a story is the **plan**.

## Plan it first {#sec-plan}

A big job is easier when we break it into small parts, as in [[first-algorithms/breaking-it-down]]. A story breaks into parts very well: beginning, middle and end.

::: definition Storyboard {#def-storyboard}
A **storyboard** is a plan of a story drawn as a row of boxes, like a comic. Each box shows one part of the story, with a few words about what happens.
:::

People who make cartoons and films draw a storyboard before they make anything. It is much quicker to rub out a drawing than to rebuild a project.

::: example The lost kitten {#ex-kitten}
Make a three-box storyboard for a story about a kitten who loses her mum.

::: solution
We think of a beginning, a middle and an end, and draw one box for each.

| box | picture | what happens |
|---|---|---|
| 1. Beginning | a house and a kitten | The kitten says "Where is Mum?" and walks out of the door. |
| 2. Middle | a park with a pond and a duck | The kitten asks the duck. The duck says "She is by the big tree!" |
| 3. End | a big tree, the kitten and Mum | The kitten finds Mum. They both hop for joy. |

Now we know which characters we need (kitten, duck, Mum), which places (house, park, tree) and what each character does.
:::
:::

::: algorithm Making a story project {#alg-story}
1. Say your story out loud: beginning, middle, end.
2. Draw a storyboard, one box for each part.
3. For each box, list the characters, the background and what each character does.
4. Build the first part: add the background and characters, then the scripts.
5. Test it with the green flag. Fix anything that is not right.
6. Build the next part, and test again. Go on until the end.
:::

## Scenes, pages and backgrounds {#sec-scenes}

::: definition Scene {#def-scene}
A **scene** is one part of a story that happens in one place, like one box of the storyboard. In ScratchJr each scene is a **page**, and a project can have up to 4 pages.
:::

::: definition Background {#def-background}
A **background** is the picture behind the characters, which shows where the scene happens: a beach, a forest, outer space.
:::

To move from one scene to the next, many apps have a block that changes the page. In ScratchJr it is a red block that goes at the **end** of a script, with a little picture of the page to go to:

```text
go to page 2
```

When the story moves to a new page, the scripts on that page that start with the green flag begin by themselves. So each scene can start with `when green flag tapped`, just like the first.

Here is the kitten story as a picture of scenes. Each circle is a page, and each arrow is a `go to page` block.

::: widget fsm
states: P1=House; P2=Park; P3=Big tree
start: P1
accept: P3
transitions: P1,next page,P2; P2,next page,P3
caption: Press the "next page" button to move the story on, one scene at a time. The double ring marks the last page, where the story ends. What happens if you press "next page" on the last page? There is no arrow, so the story has nowhere to go.
:::

## From storyboard to scripts {#sec-build}

Each sentence in the storyboard becomes a few blocks. Look for the action words: *walks*, *says*, *hops*, *flies*, *sings*.

::: example Scene 1 in blocks {#ex-scene1}
Turn the first box of the storyboard into a script: the kitten says "Where is Mum?", then walks 6 squares to the door, then the story moves to page 2.

::: solution
One block for each action, in the order they happen, with a wait so we can read the bubble:

```text
when green flag tapped
say "Where is Mum?"
wait 2 seconds
move right 6
go to page 2
```

This script belongs to the kitten on page 1. The `go to page 2` block is last, so the page changes only after the kitten has walked to the door.
:::
:::

::: example Scene 2: two characters {#ex-scene2}
On page 2, the kitten walks up to the duck and asks for help, and the duck answers. Write a script for each so that they take turns.

::: solution
We use a message, as in [[block-coding/many-characters]], so the duck answers only when the kitten has asked.

The kitten:

```text
when green flag tapped
move right 4
say "Have you seen my mum?"
wait 2 seconds
send orange message
```

The duck:

```text
when orange message received
say "She is by the big tree!"
wait 2 seconds
go to page 3
```

The duck's script ends with `go to page 3`, because the scene is over only when the duck has finished talking.
:::
:::

::: example Sentence to blocks {#ex-sentence}
In another story, the storyboard says: "The bird flies up to the top of the tree and sings." The tree top is 4 squares above the bird. Which blocks do we need?

::: solution
Two action words, *flies up* and *sings*, so two blocks:

```text
move up 4
play sound "tweet"
```

The sound could be one you record yourself, whistling like a bird. If the bird should also sing in a bubble, add `say "Tweet tweet!"`.
:::
:::

::: quiz
Where does the `go to page` block go in a script?
- [ ] At the beginning, before the start block
- [ ] Anywhere in the middle
- [x] At the end, after everything in that scene has happened
::: solution
At the **end**. The page changes as soon as the block runs, so everything that should happen in this scene must come before it.
:::
:::

::: warning Building before planning
It is very tempting to open the app and start adding characters and blocks straight away. Soon there are ten characters, three half-finished scripts and no story. Then it is hard to know what to do next. A storyboard of three boxes takes five minutes and saves a lot of muddle. If you are stuck in the middle of a project, go back to your storyboard: which box are you building?
:::

## Your own characters {#sec-draw}

Block apps come with ready-made characters and backgrounds, but you can also **draw your own**, or change the colours of one that is there. In ScratchJr the paint editor even lets you put a photo of your own face on a character, with a grown-up's help. (Keep photos of real faces for projects you do not share.)

Screen pictures are made of tiny squares of colour called pixels. Try designing a character's face below.

::: widget pixels
image: 11000011; 11100111; 11111111; 12111121; 11111111; 11122111; 11111111; 01111110
palette: white; orange; black
view: none
caption: This is a cat face made of 64 squares. Click a square to change its colour: white, orange or black. Can you give the cat a mouth, or turn it into a fox or a tiger?
:::

::: intuition For the grown-up
This lesson brings every earlier idea together, and adds the most important one for real projects: **decomposition and planning**. A three-box storyboard splits the project into scenes, and each scene into characters and actions; that is exactly how programmers break a big program into parts. Keep stories short: three scenes with two characters each is plenty. Your child will want to make it bigger; agree that the first version is small, and that the next lesson is about improving it. If a page change cuts off a character's speech, that is a timing bug to fix together.
:::

::: history
In **1995** a film called **Toy Story** came out. It was the first full-length film in which every picture was made by computers. Like every cartoon film, it was planned first, scene by scene, with storyboards drawn by hand. Then the makers built the characters inside computers and told them, with programs, how to move. Your story is much shorter, but you are doing the same things: plan, build the characters, program the movement.
:::

## Try it yourself

**Fold a storyboard.** Fold a sheet of paper into three parts. Draw the beginning, middle and end of a story you make up, with one sentence under each picture. Then tell it to a grown-up, pointing at each box.

**Build one scene.** In a block app, build the first box of your storyboard: one background, one or two characters, and their scripts. Test it with the green flag. When it works, add a second page for the middle.

## Where this leads

In [[block-coding/fix-and-improve]] we test our stories, find what is wrong, fix it and make the story better with a friend's ideas. In Scratch, stories use broadcasts and backdrop changes: see [[scratch-programming/broadcasts]]. Older children make games and animations in [[animations-and-games]].

::: summary
- A story has a **beginning**, a **middle** and an **end**.
- A **storyboard** plans a story as a row of boxes, before we build anything.
- A **scene** is one part of the story in one place; in ScratchJr each scene is a page.
- A **background** shows where a scene happens.
- `go to page` goes at the end of a script and moves the story to the next scene.
- Each action word in the storyboard becomes one or two blocks.
- Build one scene at a time, and test each one before the next.
:::

## Exercises

::: exercise What is a storyboard? {level=1}
What is a storyboard, and why do we draw one first?

::: solution
A storyboard is a plan of a story as a row of pictures, one for each part. We draw it first so we know which characters, backgrounds and actions we need before we start building, which saves time and muddle.
:::
:::

::: exercise Beginning, middle, end {level=1}
Put these in order: "The dragon finds its egg and smiles." "A dragon wakes up and its egg is gone." "The dragon flies over the mountains, looking for its egg."

::: solution
Beginning: "A dragon wakes up and its egg is gone." Middle: "The dragon flies over the mountains, looking for its egg." End: "The dragon finds its egg and smiles."
:::
:::

::: exercise Action words {level=1}
"The frog jumps onto the lily pad and croaks." Which two action words become blocks? Which blocks?

::: solution
*Jumps* and *croaks*. Jumping could be `hop` (or `move right` to reach the lily pad, then `hop`), and croaking could be `play sound "croak"` or `say "Croak!"`.
:::
:::

::: exercise Page blocks {level=2 check="2"}
A story has 3 pages: beginning, middle and end. Each of the first two pages ends with a `go to page` block. How many `go to page` blocks does the story need? (Enter the number.)

::: solution
**2**: one on page 1 (`go to page 2`) and one on page 2 (`go to page 3`). The last page is the end, so it does not need one.
:::
:::

::: exercise The story that stops {level=2}
Lily's story has 3 pages. When she taps the green flag, page 1 plays, and then nothing else happens. What is the bug likely to be?

::: solution
Page 1 has no `go to page 2` block at the end of its scripts (or it is not snapped on). Without it, the story never moves to page 2. Lily should add `go to page 2` at the end of the last script that runs on page 1.
:::
:::

::: exercise Away from the screen: act it out {level=2}
Make a three-box storyboard with a grown-up. Then act the story out together, one box at a time, saying "go to page 2!" when you move to the next part. Did you need to change anything in the plan?

::: solution
Every story is different. What matters is that the story has a clear beginning, middle and end, that each box says who is there and what they do, and that you moved from box to box in order. Changing the plan after acting it out is a good thing: it is testing!
:::
:::

::: exercise The cut-off owl {level=3}
On page 2, the hedgehog's script is `when green flag tapped`, `say "Hello, Owl!"`, `wait 1 second`, `go to page 3`. The owl's script is `when green flag tapped`, `wait 3 seconds`, `say "Hello, Hedgehog!"`. The owl never speaks. Why? Fix it.

::: solution
Both scripts start at the same time. After 1 second the hedgehog's script goes to page 3, but the owl is still waiting (it waits 3 seconds), so the page changes before the owl can speak.

Fix: take `go to page 3` off the hedgehog's script and put it at the end of the owl's script, after a wait so we can read the bubble:

```text
when green flag tapped
wait 3 seconds
say "Hello, Hedgehog!"
wait 2 seconds
go to page 3
```

Now the scene ends only after the owl has finished. (Using a message from the hedgehog to the owl, as in [[#ex-scene2]], works too.)
:::
:::

::: exercise Plan a scene {level=3}
Plan the last scene of the kitten story: the kitten walks 3 squares to Mum, then Mum says "There you are!", and then they both hop. Write a script for the kitten and a script for Mum.

::: solution
One good answer uses a message so Mum speaks when the kitten arrives:

The kitten:

```text
when green flag tapped
move right 3
send orange message
wait 2 seconds
hop
```

Mum:

```text
when orange message received
say "There you are!"
wait 2 seconds
hop
```

The kitten sends the message when it arrives. Mum speaks, and about 2 seconds later both hop, at about the same time, because both scripts wait 2 seconds after the message. Using waits instead of a message can work too, if the times are chosen carefully.
:::
:::
