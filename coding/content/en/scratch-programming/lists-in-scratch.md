Suppose you want a sprite that tells jokes — a different one each time you click it. With variables you could make `joke 1`, `joke 2`, `joke 3` and so on. But what about fifty jokes? Fifty variables, fifty `set` blocks, and a huge `if` to choose between them. And what if a friend wants to add one more?

When you go shopping, you do not write each item on its own piece of paper. You write one **list**: milk, bread, apples, cheese. You can add to the bottom, cross things off, count how many are left, and read it from top to bottom. Scratch has lists too. In this chapter we make lists, add and remove items, pick an item at random, and go through a list item by item with a loop — so that one sprite can hold fifty jokes, a whole class's scores or every answer a player has typed.

## One name, many items {#sec-lists}

::: definition List {#def-list}
A **list** is a named collection of items, kept in order. Each **item** is a number or a word (or a whole sentence). Each item has a **position**, counted from 1 at the top. The **length** of the list is how many items it has.
:::

To make a list, go to the **Variables** group and click **Make a List**. Give it a name such as `shopping` and choose "For all sprites" or "For this sprite only", as with variables. A **list monitor** appears on the stage: a box with the list's name, its items with their position numbers, and "length" at the bottom. A new list is empty, with length 0.

The list blocks appear under the variable blocks. Here are the main ones:

| block | what it does |
|---|---|
| `add thing to shopping` | puts a new item at the **end** of the list |
| `delete 1 of shopping` | removes the item at position 1; the items after it move up |
| `delete all of shopping` | empties the list |
| `insert thing at 1 of shopping` | puts a new item at position 1; the items from there on move down |
| `replace item 1 of shopping with thing` | changes the item at position 1 |
| `(item 1 of shopping)` | gives the item at position 1 |
| `(item # of thing in shopping)` | gives the position of that item (0 if it is not there) |
| `(length of shopping)` | gives how many items there are |
| `<shopping contains thing?>` | true if the item is somewhere in the list |

::: theorem How positions work {#thm-positions}
- The first item is at position **1**, the last at position **length**.
- `add` puts an item at the end, so the length goes up by 1.
- When an item is deleted or inserted, the items **after** it move up or down one place, so their positions change.
:::

::: example Watching a list change {#ex-trace}
The list `shopping` starts empty. Show the list after each block, with positions.

```text
delete all of shopping
add apple to shopping
add bread to shopping
add cheese to shopping
insert milk at 1 of shopping
delete 2 of shopping
replace item 2 of shopping with butter
```

::: solution
| block | 1 | 2 | 3 | 4 | length |
|---|---|---|---|---|---|
| `delete all of shopping` | | | | | 0 |
| `add apple to shopping` | apple | | | | 1 |
| `add bread to shopping` | apple | bread | | | 2 |
| `add cheese to shopping` | apple | bread | cheese | | 3 |
| `insert milk at 1 of shopping` | milk | apple | bread | cheese | 4 |
| `delete 2 of shopping` | milk | bread | cheese | | 3 |
| `replace item 2 of shopping with butter` | milk | butter | cheese | | 3 |

At the end the list is milk, butter, cheese. Look at what happened to bread: it was at position 2, moved to 3 when milk was inserted, then back to 2 when apple was deleted, and was finally replaced. Positions are not fixed labels; they are just "where the item is now".
:::
:::

::: warning Lists remember everything — even after the project stops
A variable keeps its value when you press the stop sign, and so does a list. A list even keeps its items when the project is saved. If your script adds items but never clears the list, every run adds more: after five tries, the list has the same items five times. Start any script that builds a list with `delete all of …` under `when green flag clicked`, just as you set variables at the start.
:::

## Picking an item {#sec-picking}

`(item 1 of jokes)` gives the first item. Any round block can go into the number space, which is what makes lists so useful. Put `pick random` in it, and you get a random item.

::: example A joke machine {#ex-jokes}
A list called `jokes` holds 20 jokes, typed into the list monitor (click the **+** at the bottom left of the monitor to add an item). Write a script that tells a random joke each time the sprite is clicked, and keeps working even if more jokes are added.

::: solution
```text
when this sprite clicked
say (item (pick random 1 to (length of jokes)) of jokes) for 4 seconds
```

`(length of jokes)` is 20, so `pick random 1 to 20` chooses a whole number from 1 to 20, and `item … of jokes` gives the joke at that position. If you add five more jokes, `length of jokes` becomes 25 and the new jokes can be picked too, without changing the script. If we had typed `pick random 1 to 20`, the five new jokes would never appear.
:::
:::

::: quiz
The list `colours` is red, orange, yellow, green. What is `(item 3 of colours)`?
- [ ] orange
- [x] yellow
- [ ] green
- [ ] nothing, because there are only 4 items
::: solution
Positions start at 1: red is 1, orange is 2, yellow is 3. So item 3 is yellow. (Asking for item 7 of a 4-item list gives an empty answer — no error, just nothing.)
:::
:::

## Building a list as the program runs {#sec-building}

A program can add items while it runs, for example from the player's answers.

::: example Collecting a shopping list {#ex-collect}
What does this script do? What does the list hold if the player types eggs, rice, eggs, done?

```text
when green flag clicked
delete all of shopping
ask What do we need? (type done to finish) and wait
repeat until <(answer) = done>
  add (answer) to shopping
  ask What else? and wait
say (join "Items: " (length of shopping)) for 2 seconds
```

::: solution
The list is emptied first. Then the loop adds each answer to the end of the list and asks again, until the player types done. The word done is never added, because the loop checks before adding.

| answer | added? | shopping |
|---|---|---|
| eggs | yes | eggs |
| rice | yes | eggs, rice |
| eggs | yes | eggs, rice, eggs |
| done | no — loop stops | eggs, rice, eggs |

The list holds **eggs, rice, eggs**, and the sprite says "Items: 3". A list can hold the same item twice. To stop that, the loop could add an answer only `if <not <shopping contains (answer)?>> then`.
:::
:::

A list where you add at the end and take from the front is like a queue at a shop: the first to arrive is the first to be served. The figure shows this: `add … to` puts an item at the back, `delete 1 of` takes the one at the front.

::: widget stackqueue
kind: queue
capacity: 6
ops: enqueue Ann; enqueue Bo; enqueue Cy; dequeue; enqueue Dev; dequeue
caption: A list used as a queue for a ride. "enqueue" is like add (name) to queue; "dequeue" is like delete 1 of queue, after reading item 1 to see who is next. Step through: who is at the front at the end? (Cy, followed by Dev.)
:::

## Going through a list item by item {#sec-loop}

The most powerful thing to do with a list is to visit every item in turn: say each one, add them all up, or look for the biggest. We use a counter variable for the position, just like the counters in [[scratch-programming/variables]].

::: algorithm Going through a list {#alg-each}
1. Set a variable, say `i`, to **1** (the first position).
2. `repeat (length of the list)`, so the loop goes round once for each item.
3. Inside the loop, use `(item (i) of the list)` to get the current item and do something with it.
4. At the end of the inside, `change i by 1` to move to the next position.
:::

::: example Adding up scores {#ex-total}
The list `scores` holds 7, 3, 9, 5. What does the sprite say at the end?

```text
set total to 0
set i to 1
repeat (length of scores)
  change total by (item (i) of scores)
  change i by 1
say (total)
```

::: solution
`length of scores` is 4, so the loop goes round 4 times.

| time round | i | item i | total after |
|---|---|---|---|
| 1 | 1 | 7 | 7 |
| 2 | 2 | 3 | 10 |
| 3 | 3 | 9 | 19 |
| 4 | 4 | 5 | 24 |

The sprite says **24**. At the end `i` is 5, one past the last position, but it is never used there because the loop has finished. Add another score to the list and the script still works, because the loop uses `length of scores` instead of a fixed number.
:::
:::

::: example Saying every item {#ex-say-all}
Write a script that makes the sprite say each item of `shopping` for 1 second, in order.

::: solution
```text
set i to 1
repeat (length of shopping)
  say (item (i) of shopping) for 1 seconds
  change i by 1
```

With the list milk, butter, cheese, the sprite says "milk", then "butter", then "cheese". If you forget `change i by 1`, it says "milk" three times; if you forget `set i to 1`, it starts from wherever `i` was left last time, which may be past the end of the list, and says nothing at all.
:::
:::

## Finding things in a list {#sec-finding}

`<shopping contains eggs?>` tells you whether an item is there, and `(item # of eggs in shopping)` tells you where. Both look through the list from the top, one item at a time, until they find it — just like you would look down a paper list. Like `=`, they ignore capital letters.

::: widget searcher
list: milk; bread; eggs; rice; tea; jam; soup; pasta
target: tea
method: linear
caption: This is how item # of tea in shopping finds its answer: check item 1, then item 2, … until it finds tea. Count the checks (5), and the answer is 5, the position where tea was found. Try a word that is not in the list: every item is checked, and Scratch's answer would be 0.
:::

::: example Is it on the list? {#ex-contains}
A party list `guests` holds Ana, Ben, Cara. A door sprite asks "What is your name?". Write the check that lets guests in, and say what happens when someone types ben.

::: solution
```text
ask What is your name? and wait
if <guests contains (answer)?> then
  say (join "Welcome, " (answer)) for 2 seconds
else
  say Sorry, you are not on the list. for 2 seconds
```

Typing ben: `contains` ignores capital letters, so "ben" matches Ben and the door says "Welcome, ben". To find where Ben is on the list, `(item # of (answer) in guests)` gives 2.
:::
:::

::: history
Keeping many values in one ordered collection is one of the oldest ideas in programming. In 1958 John McCarthy, in the United States, designed a language called **Lisp**, whose name is short for "list processing": in Lisp, almost everything — data and even programs themselves — is a list. Lisp is still used today, and nearly every language since has lists or something like them. Python's lists, which you will meet in [[python-1/lists]], do the same jobs as Scratch's, with one difference: Python counts positions from 0.
:::

## Try it yourself

**A fortune teller.** Make a list called `fortunes` and type in at least ten silly fortunes ("You will meet a dancing penguin"). Make a sprite that asks "What is your name?", then says your name joined to a random fortune. Then:

1. add a second list, `told`, and after each fortune add it to `told`;
2. if a fortune is already in `told`, pick again (use `repeat until <not <told contains (fortune)?>>` with a `fortune` variable);
3. when `length of told` equals `length of fortunes`, say "I have no more fortunes!" and `delete all of told`.

## Where this leads

Lists let one name hold many values, and loops let one script deal with all of them. In [[scratch-programming/clones]] each clone can take its own item from a list. [[everyday-algorithms]] and [[algorithms-1]] look at searching and sorting lists properly, and Python's lists are in [[python-1/lists]]. Big programs keep enormous lists: every song in a music app, every pupil in a school, every post on a website.

::: summary
- A **list** holds many items, in order, under one name. Positions start at **1**; `(length of …)` says how many items there are.
- `add … to` puts an item at the end; `insert … at` and `delete … of` move the later items down or up; `replace item … with` changes one item; `delete all of` empties the list.
- `(item … of …)` gets an item. `item (pick random 1 to (length of list)) of list` picks a random one.
- To visit every item, use a counter `i`: set it to 1, `repeat (length of list)`, use `item (i)`, then `change i by 1`.
- `contains` and `item # of` look through the list from the top; they ignore capital letters, and `item #` gives 0 if the item is missing.
- Lists keep their items when the project stops: clear them at the start with `delete all of`.
:::

## Exercises

::: exercise Which item? {level=1}
The list `pets` is cat, dog, fish, rabbit. What are `(item 2 of pets)`, `(length of pets)` and `(item # of fish in pets)`?

::: solution
`item 2` is **dog**; the length is **4**; fish is at position **3**.
:::
:::

::: exercise Add at the end {level=1}
The list `pets` is cat, dog. After `add hamster to pets`, what is the list and what is its length?

::: solution
cat, dog, hamster. `add` puts the new item at the end, so the length is now **3**.
:::
:::

::: exercise Contains {level=1}
The list `fruit` is Apple, Pear, Plum. Is `<fruit contains pear?>` true or false? Is `<fruit contains grape?>`?

::: solution
`<fruit contains pear?>` is **true**: Scratch ignores the difference between pear and Pear. `<fruit contains grape?>` is **false**: grape is not in the list.
:::
:::

::: exercise Four changes {level=2 check="4"}
The list `colours` is red, green, blue. These blocks run in order:

```text
add pink to colours
delete 1 of colours
insert gold at 2 of colours
```

Write down the list at the end. What is its length? (Enter the length.)

::: solution
After `add pink`: red, green, blue, pink. After `delete 1`: green, blue, pink. After `insert gold at 2`: green, gold, blue, pink. The length is **4**.
:::
:::

::: exercise Random pick {level=2}
Ella's joke script is `say (item (pick random 1 to 10) of jokes) for 4 seconds`. Her list has 15 jokes. What is the problem? Fix it.

::: solution
`pick random 1 to 10` never picks a number above 10, so jokes 11 to 15 are never told. Use the length of the list instead of a fixed number: `say (item (pick random 1 to (length of jokes)) of jokes) for 4 seconds`.
:::
:::

::: exercise Add them up {level=2 check="24"}
Use the script of [[#ex-total]] on the list 7, 3, 9, 5. What is `total` after the loop? (Enter the number.)

::: solution
7 + 3 + 9 + 5 = **24**. The trace table in the example shows the total after each time round: 7, 10, 19, 24.
:::
:::

::: exercise Count the big ones {level=3 check="3"}
The list `scores` holds 2, 8, 5, 9, 6, 1. Write a script that counts how many scores are more than 5, using a counter `big`. What number does it find? (Enter the number.)

::: solution
```text
set big to 0
set i to 1
repeat (length of scores)
  if <(item (i) of scores) > 5> then
    change big by 1
  change i by 1
say (big)
```

The scores more than 5 are 8, 9 and 6, so `big` is **3**. Note that 5 itself is not counted, because 5 > 5 is false. Note also that `change i by 1` is outside the `if`: it must run every time round, whether the score was big or not.
:::
:::

::: exercise The biggest {level=3 check="11"}
The list `scores` holds 4, 11, 6, 11, 2, 8. Write a script that finds the largest score, using a variable `biggest`. What does it find? (Enter the number.) Why does it start with `biggest` set to the first item rather than to 0?

::: solution
```text
set biggest to (item 1 of scores)
set i to 2
repeat ((length of scores) - 1)
  if <(item (i) of scores) > (biggest)> then
    set biggest to (item (i) of scores)
  change i by 1
say (biggest)
```

| i | item i | biggest after |
|---|---|---|
| (start) | — | 4 |
| 2 | 11 | 11 |
| 3 | 6 | 11 |
| 4 | 11 | 11 (11 > 11 is false) |
| 5 | 2 | 11 |
| 6 | 8 | 11 |

The largest score is **11**. Starting with the first item means `biggest` is always a real score from the list. If we started at 0 and every score were negative (say, temperatures in winter: −3, −7, −1), the answer would wrongly be 0, which is not in the list at all.
:::
:::
