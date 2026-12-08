Look in a toy box. There are cars, teddies, balls and blocks, all mixed up. Some are red. Some are blue. Some are big and some are small. How can we tidy them? We can put them into **groups**. In this lesson we learn to sort things, and to draw pictures that show how we sorted them.

## Putting things into groups {#sec-groups}

::: definition Sorting {#def-sort}
To **sort** things means to put them into **groups**, so that things in the same group are alike in some way.
:::

We need a **rule** to sort. The rule says which group each thing goes in. "Animals with 4 legs go here. Animals with 2 legs go there."

::: example Sorting animals by legs {#ex-legs}
Sort these animals by the number of legs: a dog, a hen, a cat, a duck, a horse, an owl.
::: solution
Look at each animal, one at a time.

- **4 legs:** the dog, the cat and the horse. That is 3 animals.
- **2 legs:** the hen, the duck and the owl. That is 3 animals.

Check: $3 + 3 = 6$ animals. All 6 are in a group.
:::
:::

::: example Buttons by colour {#ex-buttons-colour}
Mia has 9 buttons: 4 red, 2 yellow and 3 green. She sorts them by colour. How many groups does she make?
::: solution
There is one group for each colour: red, yellow and green. She makes **3 groups**.

The groups have 4, 2 and 3 buttons. $4 + 2 + 3 = 9$, so no button is lost.
:::
:::

Here are Mia's buttons, with one block for each button:

::: widget chart
data: red=4; yellow=2; green=3
type: block
xlabel: Colour
ylabel: Buttons
caption: Mia's buttons sorted by colour. Count the blocks in each column. Which colour has the most buttons? Press the other buttons to see the same groups drawn in other ways.
:::

## One thing, one group {#sec-one-group}

When the rule is a question with the answer **yes** or **no**, we get two groups: the "yes" group and the "no" group.

::: theorem Every thing goes in one group {#thm-one-group}
With a yes-or-no rule, every thing goes in **exactly one** group. So if we add the two groups, we get all the things.
:::

::: proof
Take one thing and ask the question. "Is this button red?" The answer is yes or no. It cannot be both. If yes, the button goes in the "yes" group. If no, it goes in the "no" group. So each button is in one group, and none is left over.
:::

::: example Can it fly? {#ex-fly}
Sort by the question "Can it fly?": a robin, a fish, a bee, a rabbit, a pigeon.
::: solution
- **Yes:** the robin, the bee and the pigeon. That is 3.
- **No:** the fish and the rabbit. That is 2.

$3 + 2 = 5$. All 5 animals are sorted.
:::
:::

::: quiz
There are 7 toys. 4 of them are cars. Sort by "Is it a car?". How many toys are in the "no" group?
- [ ] 2
- [x] 3
- [ ] 4
::: solution
Every toy goes in one group. $7 - 4 = 3$, so 3 toys are in the "no" group.
:::
:::

::: warning Use the same rule for every thing
Sometimes a child starts sorting by colour, then puts the next thing in a group because of its size. Then the groups get muddled. Choose one rule, and ask the same question about every thing.
:::

## Sorting by two rules: Carroll diagrams {#sec-carroll}

We can ask two questions at once. "Is it red?" and "Is it big?" A table with 2 rows and 2 columns gives 4 boxes.

::: definition Carroll diagram {#def-carroll}
A **Carroll diagram** is a table for sorting with two questions. The rows give the answers to one question. The columns give the answers to the other. Each thing goes in the box where its row and its column meet.
:::

Here are some fruits sorted in a Carroll diagram:

| | **red** | **not red** |
|---|---|---|
| **round** | apple, cherry, red grape | orange, lime |
| **not round** | strawberry | banana, pear, pineapple |

::: example Reading a Carroll diagram {#ex-carroll}
Use the Carroll diagram of fruit. How many fruits are red? How many are round and not red?
::: solution
**Red:** look down the "red" column. Apple, cherry, red grape and strawberry. $3 + 1 = 4$ red fruits.

**Round and not red:** find the box in the "round" row and the "not red" column. It holds the orange and the lime. That is **2** fruits.
:::
:::

::: theorem The boxes add up to all the things {#thm-boxes}
In a Carroll diagram every thing is in exactly one box. So the numbers in the 4 boxes add up to the number of things.
:::

::: proof
Each thing gets a yes or a no for the first question: that picks its row. It also gets a yes or a no for the second question: that picks its column. A row and a column meet in just one box. So each thing is counted once, in one box.
:::

In the fruit diagram the boxes hold 3, 2, 1 and 3 fruits. $3 + 2 + 1 + 3 = 9$, and there are 9 fruits.

## Venn diagrams {#sec-venn}

::: definition Venn diagram {#def-venn}
A **Venn diagram** sorts things with circles. Each circle is a group. Things that belong to **both** groups go where the circles **overlap**. Things that belong to neither group go **outside** the circles.
:::

::: widget venn
sets: 2
labels: Red; Big
expr: Red & Big
caption: One circle holds the red toys, the other holds the big toys. The shaded part, where the circles overlap, is for toys that are red and big. Click other parts to shade them. Where does a small blue toy go?
:::

::: example Toys in a Venn diagram {#ex-venn-toys}
Put these toys in the Venn diagram above: a big red bus, a small red car, a big blue ball, a small green block.
::: solution
Ask both questions about each toy.

- Big red bus: red, yes; big, yes. It goes in the **overlap**.
- Small red car: red, yes; big, no. It goes in the red circle, **not** in the overlap.
- Big blue ball: red, no; big, yes. It goes in the big circle, not in the overlap.
- Small green block: red, no; big, no. It goes **outside** both circles.
:::
:::

::: quiz
In a Venn diagram, one circle is "has stripes" and the other is "has 4 legs". Where does a zebra go?
- [ ] In the "has stripes" circle only
- [ ] Outside both circles
- [x] In the overlap
::: solution
A zebra has stripes **and** 4 legs, so it belongs to both groups. It goes where the circles overlap.
:::
:::

::: intuition A Venn diagram and a Carroll diagram tell the same story
The overlap of the Venn diagram is the "yes, yes" box of the Carroll diagram. The part of a circle outside the overlap is a "yes, no" box. The space outside both circles is the "no, no" box. So both pictures have 4 places for things to go.
:::

::: history Two men who drew sorting pictures
About 150 years ago, two English writers drew pictures for sorting. **John Venn** drew overlapping circles: we call them Venn diagrams. **Lewis Carroll**, who wrote *Alice's Adventures in Wonderland*, drew a square cut into boxes in his book *The Game of Logic*: we call these Carroll diagrams.
:::

::: note For parents and teachers
Sorting is the first step of handling data. Use a tray of buttons, socks, toy animals or shopping, and take turns: one person sorts, the other guesses the rule. Two hula hoops on the floor make a good Venn diagram, and overlapping them shows where "both" things go. Expect children to forget the overlap at first, or to leave out things that fit neither circle. Next we count the groups quickly with tally marks in [[sorting/tally-charts]]. Sorting shapes by their sides and corners is in [[shapes/sorting-shapes]].
:::

::: summary
- To **sort** is to put things into groups by a rule.
- The same things can be sorted in different ways: by colour, size, shape, legs …
- With a yes-or-no rule, every thing goes in exactly one group, so the groups add up to all the things.
- A **Carroll diagram** is a table with 4 boxes for two yes-or-no questions.
- A **Venn diagram** uses circles. Things in both groups go in the overlap; things in neither go outside.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-wheels level=1 check="3"}
Sort these by "Has it got wheels?": a bike, a boat, a car, a kite, a bus. How many go in the "yes" group?
::: solution
The bike, the car and the bus have wheels. That is **3**.
:::
:::

::: exercise {#exr-colours level=1 check="4"}
Sam sorts his socks by colour. He has blue, white, black and grey socks. How many groups does he make?
::: solution
One group for each colour: blue, white, black and grey. That is **4** groups.
:::
:::

::: exercise {#exr-no-group level=1 check="5"}
There are 8 birds on a fence. 3 of them are black. Sort them by "Is it black?". How many are in the "no" group?
::: solution
$8 - 3 = 5$. There are **5** birds in the "no" group.
:::
:::

::: exercise {#exr-carroll-total level=2 check="9"}
Use the fruit Carroll diagram in [[#sec-carroll]]. How many fruits are there altogether?
::: solution
The boxes hold 3, 2, 1 and 3 fruits. $3 + 2 = 5$, $5 + 1 = 6$, $6 + 3 = 9$. There are **9** fruits.
:::
:::

::: exercise {#exr-not-round level=2 check="4"}
Use the fruit Carroll diagram. How many fruits are **not round**?
::: solution
Look along the "not round" row: strawberry, then banana, pear and pineapple. $1 + 3 = 4$ fruits.
:::
:::

::: exercise {#exr-outside level=2}
A Venn diagram has a circle for "lives in water" and a circle for "has feathers". Where do a fish, a duck, a parrot and a dog go?
::: solution
- Fish: lives in water, no feathers. In the "lives in water" circle only.
- Duck: lives on water and has feathers. In the **overlap**.
- Parrot: feathers, does not live in water. In the "has feathers" circle only.
- Dog: neither. **Outside** both circles.
:::
:::

::: exercise {#exr-guess-rule level=3}
Group 1: apple, grass, frog, leaf. Group 2: sun, banana, lemon. What was the sorting rule?
::: hint
Think about the colour of each thing.
:::
::: solution
Group 1 is **green** things. Group 2 is **yellow** things. The rule was "sort by colour".
:::
:::

::: exercise {#exr-venn-count level=3 check="10"}
In a Venn diagram, 4 children are in the "likes apples" circle only, 3 are in the "likes bananas" circle only, 2 are in the overlap and 1 is outside. How many children are there?
::: hint
Every child is in exactly one part. Add the parts.
:::
::: solution
$4 + 3 + 2 + 1 = 10$. There are **10** children.
:::
:::

::: exercise {#exr-venn-apples level=3 check="6"}
Use the same Venn diagram. How many children like apples?
::: hint
Children in the overlap like apples too.
:::
::: solution
The "likes apples" circle holds the 4 children in the apples-only part and the 2 in the overlap. $4 + 2 = 6$ children like apples.
:::
:::
