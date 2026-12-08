Imagine getting dressed like this: first your shoes, then your socks. You would have socks flapping over the tops of your shoes! Or think of making toast: first you butter the bread, then you put it in the toaster. Buttery smoke everywhere!

The steps were all the right steps. They were just in the wrong **order**. In this lesson we find out why the order of the steps is so important, and when it does not matter at all.

## One step after another {#sec-sequence}

::: definition Sequence {#def-sequence}
A **sequence** is a list of steps done in order, one after another. The **order** tells us which step comes first, which comes next and which comes last.
:::

Every algorithm in [[first-algorithms/algorithms-everywhere]] was a sequence. We start at the top and do one step at a time until we reach the bottom. We never skip ahead, and we never go back.

Words that help us talk about order: **first**, **next**, **then**, **after that**, **last**. Try telling your grown-up how you got ready this morning, using those words: "First I woke up. Next I …"

::: example Socks and shoes {#ex-socks}
Here are two orders for the same two steps. Which one works?

Order A:

```text
put on your socks
put on your shoes
```

Order B:

```text
put on your shoes
put on your socks
```

::: solution
Order A works. Order B does not: once your shoes are on, the socks cannot get underneath them. You would end up with socks over your shoes.

The socks have to go on **before** the shoes, because the shoes go on top of the socks. When one step needs another step to be done first, it must come after it.
:::
:::

::: theorem Order changes what happens {#thm-order}
If two steps swap places, the result can be different. When one step needs another step to be done first, that step must come later in the list.
:::

::: proof
A step works on whatever is there when we do it. The shoes go on over whatever is already on your feet: bare feet in order B, socks in order A. So the same step can have a different result, depending on which steps came before it.
:::

## Putting steps in order {#sec-cards}

A good way to practise is with **picture cards**. Each card shows one step. The cards get mixed up, and you put them back in order.

::: algorithm Putting cards in order {#alg-cards}
1. Lay all the cards out where you can see them.
2. Find the card that has to happen first. Put it on the left.
3. Look at the cards that are left. Ask: "What happens next?" Put that card next in the line.
4. Do step 3 again until no cards are left.
5. Check: tell the story from left to right. Does it make sense?
:::

::: example Making toast {#ex-toast}
These cards are mixed up. Put them in order.

- A: eat the toast
- B: put the bread in the toaster
- C: spread butter on the toast
- D: take the toast out of the toaster

::: solution
We follow the algorithm.

1. What happens first? The bread goes into the toaster: **B**.
2. What happens next? It cannot be eaten or buttered while it is inside the toaster, so the next card is taking it out: **D**.
3. Then we butter it: **C**.
4. Last, we eat it: **A**.

The order is **B, D, C, A**. Check by telling the story: "First I put the bread in the toaster. Next I take the toast out. Then I spread butter on it. Last, I eat it." Yum!
:::
:::

::: quiz
You are making a fried egg. Which step comes first?
- [x] Crack the egg into the pan.
- [ ] Put the egg on your plate.
- [ ] Eat the egg.
::: solution
The egg has to be cooked before it goes on the plate, and it has to be on the plate before you eat it. So cracking it into the pan comes first.
:::
:::

## When order does not matter {#sec-free}

Sometimes two steps can swap places and nothing changes. On a cold day you put on a hat and a scarf. Hat first, then scarf? Or scarf first, then hat? Both work. The hat does not go on top of the scarf, and the scarf does not go on top of the hat.

::: example Does the order matter? {#ex-matter}
For each pair of steps, does the order matter?

1. Put toothpaste on your brush; brush your teeth.
2. Feed the cat; feed the dog.
3. Open the door; walk through the door.

::: solution
1. **Yes.** The toothpaste must be on the brush before you brush.
2. **No.** The cat and the dog both get fed either way.
3. **Yes.** If you walk first, you bump into a closed door!

A good question to ask: "Does one step need the other to be done first?" If yes, the order matters.
:::
:::

::: intuition For the grown-up
Sequence is the first of three building blocks from which every algorithm is made; the other two, repetition and choosing, come in later lessons. The useful question for children is the one in [[#ex-matter]]: does one step depend on another? Steps that depend on each other must stay in order; steps that do not can be done in any order. Programmers use exactly this idea when they decide which jobs a computer can do at the same time.
:::

## Order for a robot {#sec-robot}

Order matters a lot for a robot. Here are three robot instructions: `forward 2`, `turn left` and `forward 1`. The flag is in the third column, one square up from the bottom.

::: widget gridrobot
cols: 4
rows: 3
start: 1, 3, E
goal: 3, 2
program: forward 2; left; forward 1
caption: Press play. The robot goes 2 squares along, turns to face up, then goes 1 square up, onto the flag.
:::

Now the same three instructions, in a different order:

::: widget gridrobot
cols: 4
rows: 3
start: 1, 3, E
goal: 3, 2
program: forward 1; left; forward 2
editor: true
caption: Same instructions, different order. Press play: where does the robot stop this time? Then press Clear and use the buttons to put the instructions back in the order that works.
:::

::: example Same steps, different squares {#ex-robot}
Why does the second robot miss the flag?

::: solution
Let us follow it with a finger. `forward 1` takes it one square along, to the second column. `turn left` makes it face up. `forward 2` takes it two squares up, to the top row. It stops in the **second column of the top row**, not on the flag.

Both robots did one turn, one short move and one longer move. But the first robot moved 2 squares **before** it turned, so the 2 squares went along. The second robot turned first, so the 2 squares went up.
:::
:::

::: warning Turning and moving do not swap
"`forward 2`, then `turn left`" is not the same as "`turn left`, then `forward 2`". A turn changes the way the robot faces, and every move after the turn goes in the new direction. Before you swap a turn with a move, follow both orders with your finger.
:::

::: history
People have been writing steps in order for a very long time. Nearly **4,000 years ago**, cooks in ancient Mesopotamia (where Iraq is today) pressed recipes into clay tablets. The recipes list what to do first, next and last, just like a recipe book today.
:::

## Try it yourself

**Mixed-up morning.** With a grown-up, draw four or five pictures of your morning on separate pieces of paper (waking up, getting dressed, breakfast, brushing teeth, putting on your coat). Mix them up. Can your grown-up put them in order? Then you mix them up and you put them in order.

**Silly order.** Choose a job you know well, such as making a drink of squash. Say the steps in a silly order ("Drink it. Pour the water. Get a cup.") and act it out. Which swaps are silly, and which ones make no difference?

## Where this leads

In [[first-algorithms/finding-and-fixing-bugs]] we hunt for steps in the wrong order, and other mistakes. You will put robot steps in order all through [[floor-robots/planning-a-route]].

::: summary
- A **sequence** is a list of steps done in order, one after another.
- Use the words first, next, then, after that and last to talk about order.
- If two steps swap places, the result can change.
- When one step needs another to be done first, it must come later in the list.
- Some steps do not depend on each other, and they can go in either order.
- For a robot, turning first or moving first makes a big difference.
:::

## Exercises

::: exercise Through the door {level=1}
Put these steps in order: *close the door*, *open the door*, *walk through the door*.

::: solution
Open the door, walk through the door, close the door. You cannot walk through until it is open, and you close it after you are through.
:::
:::

::: exercise A wet table {level=1}
Sam's algorithm says: "Pour the milk. Put a cup on the table." What goes wrong? Fix it.

::: solution
The milk is poured before there is a cup, so it goes all over the table! Swap the steps: "Put a cup on the table. Pour the milk into the cup."
:::
:::

::: exercise Does it matter? {level=1}
Does the order matter?

1. Put on your gloves; put on your hat.
2. Put on your pants; put on your trousers.

::: solution
1. **No.** Gloves and hat do not go on top of each other.
2. **Yes.** The pants go on first, under the trousers.
:::
:::

::: exercise Growing a flower {level=2}
Put these cards in order:

- A: a flower opens
- B: water the seed
- C: plant the seed
- D: a little green shoot appears

::: solution
**C, B, D, A**: plant the seed, water it, a shoot appears, the flower opens. The seed must be planted before it can be watered, and a shoot comes before a flower.
:::
:::

::: exercise Which one reaches the flag? {level=2}
A grid has 4 columns and 3 rows. The robot starts in the **top** left square, facing right. The flag is in the top row, third column. Which order reaches the flag?

1. `turn right`, then `forward 2`
2. `forward 2`, then `turn right`

::: solution
Number **2**. `forward 2` takes the robot along the top row to the third column, onto the flag; then it turns right, but turning does not move it off the square. In number 1, the robot turns right first, so it faces down, and `forward 2` takes it down to the bottom left corner.
:::
:::

::: exercise Hat, scarf and gloves {level=2 check="6"}
You put on a hat (H), a scarf (S) and gloves (G), one at a time. The order does not matter. One order is H, S, G. How many different orders are there? (Enter the number.)

::: solution
There are **6**:

```text
H S G     H G S
S H G     S G H
G H S     G S H
```

A tidy way to find them all: choose what goes first (3 choices), and for each one there are 2 ways to order the other two. $3 \times 2 = 6$.
:::
:::

::: exercise Three robot cards {level=3}
A grid has 4 columns and 4 rows. The robot starts in the bottom left square, facing right. You have three cards: `forward 1`, `forward 2` and `turn left`. You must use each card once. The flag is in the second column, two squares above the bottom row. Which order reaches the flag?

::: hint
The flag is 1 square along and 2 squares up. Which card should come before the turn?
:::

::: solution
`forward 1`, `turn left`, `forward 2`. The robot goes 1 square along to the second column, turns to face up, and goes 2 squares up onto the flag.

We can check the other five orders too. `forward 2`, `turn left`, `forward 1` stops in the third column, one square up. Both orders that start with `turn left` stop in the top left corner. The two orders with the turn last stop in the bottom right corner (and face up). Only one order of the six works.
:::
:::

::: exercise Story in the wrong order {level=3}
Away from the screen. Ask a grown-up to tell a story you know well (for example *Goldilocks and the Three Bears*) with two parts swapped. Can you spot which parts are in the wrong order, and say why the story does not make sense?

::: solution
For the grown-up: swap two events that depend on each other, such as Goldilocks finding the broken chair *before* she sits on it, or the bears coming home *before* she arrives. Ask your child which part must come first and why ("She has to sit on the chair before it can break"). This is the same question as in [[#ex-matter]]: does one step need the other to happen first?
:::
:::
