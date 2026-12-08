The numbers $1, 2, 3, \dots, 10$ are written on a board. A move is: rub out any two numbers and write down their difference (the larger minus the smaller). After $9$ moves only one number is left. Can it be $0$?

You could play the game many times and never get $0$, but that proves nothing — perhaps you just have not found the right moves. There are far too many ways to play to try them all. Here is an argument that settles the question for every possible game at once. Look at the **sum** of the numbers on the board. At the start it is $1 + 2 + \dots + 10 = 55$, an odd number. When $a$ and $b$ (with $a \ge b$) are replaced by $a - b$, the sum goes down by $a + b - (a - b) = 2b$, an even number. Subtracting an even number does not change whether a number is odd or even. So the sum is odd at the start, after every move, and at the end — when the "sum" is just the last number. The last number is odd, so it is never $0$.

The sum's oddness is an **invariant**: something that never changes, whatever moves are made. Invariants are the standard way to prove that something is **impossible**. This chapter shows the three most common kinds — parity, colourings and remainders — and how to find them.

## What is an invariant?

::: definition Invariant {#def-invariant}
In a problem where some position is changed step by step by allowed moves, an **invariant** is a quantity or property of the position that is the same before and after every allowed move.
:::

::: theorem The invariant principle {#thm-invariant}
If a quantity is an invariant, and it has a different value in the starting position and in a target position, then the target position can never be reached from the start.
:::

::: proof
Follow any sequence of allowed moves from the start. Before the first move the quantity has its starting value, and each move leaves it unchanged, so after any number of moves it still has its starting value. The target has a different value, so no position along the way is the target.
:::

The method, then, has three steps:

1. Find a quantity that does not change under the moves. (This is the creative part.)
2. Prove that each allowed move leaves it unchanged.
3. Compare its value at the start and at the target.

::: warning An invariant can only say "no"
If the invariant has the *same* value at the start and at the target, that proves nothing: the target might still be unreachable for some other reason. In the board game, an odd last number is allowed by the invariant, but the invariant alone does not tell us that every odd number between $1$ and $10$ can actually be reached. To show that something **can** be done, you must show how to do it.
:::

## Parity

The simplest invariant is **parity** — whether a number is odd or even. It works whenever every move changes a quantity by an even amount.

::: example Turning cups {#ex-cups}
Seven cups stand upside down on a table. A move turns over exactly four cups (any four). Can you make all the cups stand the right way up?
::: solution
**Idea:** watch the parity of the number of upside-down cups.

Suppose $u$ of the four cups turned in a move were upside down. They become upright, and the other $4 - u$ become upside down, so the number of upside-down cups changes by $(4 - u) - u = 4 - 2u$, which is even. So the parity of the number of upside-down cups is an invariant. It is $7$, odd, at the start, and it would be $0$, even, if all cups were upright. By [[#thm-invariant]] this is impossible.

(If a move turned over exactly *three* cups, it would be possible: three moves are enough. Can you find them?)
:::
:::

::: quiz
The numbers $1, 2, \dots, 6$ are on a board. A move rubs out two numbers and writes their **sum**. What is the last number left?
- [ ] It depends on the moves
- [ ] $20$
- [x] $21$
- [ ] $36$
::: solution
The sum of all the numbers on the board never changes ($a + b$ is replaced by $a + b$). It starts at $1 + 2 + \dots + 6 = 21$, so the last number is always $21$.
:::
:::

A beautiful parity fact concerns handshakes at a party, or any network of dots joined by lines.

::: theorem The handshake rule {#thm-handshake}
At a party, some pairs of people shake hands (each pair at most once). Add up, over all the people, the number of hands each person shook. The total is twice the number of handshakes, so it is even. Consequently, the number of people who shook an **odd** number of hands is even.
:::

::: proof
Every handshake involves exactly two people, so it is counted exactly twice in the total — once for each of the two people. So the total is $2 \times (\text{number of handshakes})$, which is even.

Now split the total into two parts: the people who shook an even number of hands, and those who shook an odd number. The first part is a sum of even numbers, so it is even. The whole total is even, so the second part is even too. But a sum of odd numbers is even only if there is an even number of them. So an even number of people shook an odd number of hands.
:::

Here the "moves" are adding handshakes one at a time: each new handshake adds $2$ to the total, so the parity of the total is an invariant, and it starts at $0$.

::: widget graph
nodes: A; B; C; D; E; F
edges: A-B; A-C; B-C; C-D; D-E; E-F; D-F; B-E
algorithm: none
caption: People are dots and handshakes are lines. Count how many lines meet at each dot and add up: you get $16$, twice the number of lines, $8$. Here B, C, D and E shook $3$ hands each — four people with an odd number, an even count, as [[#thm-handshake]] says. Drag the dots to untangle the picture.
:::

::: example Seven phones {#ex-phones}
Is it possible to connect $7$ phones with wires so that each phone is connected to exactly $3$ others?
::: solution
**Idea:** use the handshake rule, with wires in place of handshakes.

If it were possible, the total number of wire ends would be $7 \times 3 = 21$. But each wire has two ends, so the total must be even, and $21$ is odd. So it is impossible. (With $8$ phones it is possible: arrange them as the corners of a cube and use its $12$ edges.)
:::
:::

## Colouring

Some impossibility problems are about tiling a board with pieces. The invariant is often hidden in a **colouring** of the board.

::: example The damaged chessboard {#ex-chessboard}
Two opposite corner squares are cut off an $8 \times 8$ chessboard, leaving $62$ squares. Can the remaining board be covered exactly by $31$ dominoes, each covering two neighbouring squares?
::: solution
**Idea:** colour the board as usual, black and white, and count.

Every domino covers two neighbouring squares, and neighbouring squares on a chessboard have different colours, so **every domino covers one black and one white square**. Therefore $31$ dominoes cover $31$ black and $31$ white squares.

Opposite corners of a chessboard have the same colour: they lie on the same diagonal, and all the squares of a diagonal share a colour. So the damaged board has $32$ squares of one colour and only $30$ of the other. It cannot be covered by dominoes.
:::
:::

In the language of invariants: place the dominoes one at a time and watch the difference "black squares covered $-$ white squares covered". Each domino leaves it unchanged, so it stays $0$; but covering the damaged board would make it $2$.

::: theorem Colouring argument for dominoes {#thm-dominoes}
On a board coloured like a chessboard, any region that can be covered exactly by dominoes has as many black squares as white squares.
:::

::: proof
Each domino covers one black and one white square, because neighbouring squares have different colours. If $d$ dominoes cover the region exactly, the region has $d$ black and $d$ white squares.
:::

For other tiles, invent a different colouring — one in which each tile covers the same pattern of colours wherever it is placed. For straight tiles of length $4$, colour the board with $4$ colours in diagonal stripes; see the exercises.

::: intuition Why colourings work
A colouring is a way to count with a few labels instead of many squares. We choose the colours so that every tile, wherever it is placed and however it is turned, covers the same mixture of colours. Then the number of tiles fixes how many squares of each colour can be covered — and if the board has the wrong mixture, no tiling exists, without our having to try a single one.
:::

## Remainders

Sometimes parity is not enough, but remainders on division by $3$, $4$ or another number are.

::: example Chameleons {#ex-chameleons}
On an island live $13$ red, $15$ green and $17$ blue chameleons. When two chameleons of **different** colours meet, both change to the third colour (for example, a red and a green both turn blue). Nothing else ever changes colour. Can all the chameleons end up the same colour?
::: solution
**Idea:** look at the differences between the numbers of each colour, on division by $3$.

Let the numbers be $R$, $G$, $B$. A meeting of a red and a green changes $(R, G, B)$ to $(R - 1, G - 1, B + 2)$. The difference $R - G$ does not change, and $G - B$ and $R - B$ each change by $-3$. The other two kinds of meeting work the same way. So the **remainders of $R - G$, $G - B$ and $R - B$ on division by $3$** are invariants.

If all $45$ chameleons were one colour, two of the numbers would be $0$, and their difference would be $0$ — divisible by $3$. At the start the differences are $G - R = 2$, $B - G = 2$ and $B - R = 4$; none is divisible by $3$. By [[#thm-invariant]] the chameleons can never all be one colour.
:::
:::

::: remark Finding an invariant
There is no single recipe, but here are good things to try. Look at the **sum**, the **product** or the **parity** of the numbers involved. Look at **differences** and at **remainders** on division by a small number — especially the numbers that appear in the rules of the problem (in [[#ex-chameleons]], a meeting changes the counts by $1$, $1$ and $2$, and these all agree on division by $3$). For boards, try **colourings**. And play the game a few times, writing down what happens: a quantity that keeps the same value in all your trials is a candidate invariant — then prove it.
:::

::: quiz
On a board are the numbers $1, 2, \dots, 9$. A move rubs out two numbers $a$ and $b$ and writes $a + b + 1$. What is the last number left?
- [ ] $45$
- [x] $53$
- [ ] $54$
- [ ] It depends on the moves
::: solution
Each move increases the sum of the numbers by $1$ and there are $8$ moves (from $9$ numbers to $1$). The sum starts at $45$, so the last number is $45 + 8 = 53$. Here "sum minus number of moves made" is the invariant.
:::
:::

::: history
The handshake rule goes back to Leonhard Euler's paper of 1736 on the seven bridges of Königsberg, which asked whether a walk could cross each bridge exactly once. Euler noted that counting the bridge-ends at each part of the town gives twice the number of bridges, and showed that the walk is impossible because too many parts of the town have an odd number of bridges — a parity argument, and the start of graph theory. Puzzles like the damaged chessboard became popular in the twentieth century in books and columns of recreational mathematics, and invariants are now a standard topic in mathematics circles and olympiad training.
:::

## Where this leads

Invariants are the key to many games in [[olympiad-combinatorics-1/games]]: a winning strategy often keeps some quantity at a "safe" value. A close relative is a **monovariant**, a quantity that always increases (or always decreases) — it proves that a process must stop; see [[olympiad-combinatorics-2/monovariants]]. Remainders are studied systematically in [[olympiad-number-theory-2/modular-arithmetic]], and dots and lines, with Euler's bridges, in [[olympiad-combinatorics-2/graph-theory]].

::: summary
- An **invariant** is a quantity that no allowed move changes ([[#def-invariant]]). If it differs between the start and the target, the target can never be reached ([[#thm-invariant]]).
- An invariant can only prove impossibility; to show something is possible, show how.
- **Parity**: if every move changes a quantity by an even amount, its oddness or evenness is invariant.
- **Handshake rule** ([[#thm-handshake]]): the sum of the numbers of handshakes is twice the number of handshakes, so an even number of people shook an odd number of hands.
- **Colourings**: choose colours so that each tile covers the same mixture of colours; a board with the wrong mixture cannot be tiled.
- **Remainders**: look at sums and differences on division by the numbers in the rules.
:::

## Exercises

::: exercise Summing on the board {level=1 check="210"}
The numbers $1, 2, \dots, 20$ are on a board. A move rubs out two numbers and writes their sum. What number is left at the end?
::: solution
**Idea:** the sum of the numbers on the board is invariant. It is $1 + 2 + \dots + 20 = \frac{20 \times 21}{2} = 210$ at the start, so the last number is $210$.
:::
:::

::: exercise An odd board {level=1}
Can a $5 \times 5$ board be covered exactly by dominoes?
::: solution
**Idea:** parity of the number of squares. Each domino covers $2$ squares, so any number of dominoes covers an even number of squares. The board has $25$ squares, which is odd. So it cannot be done.
:::
:::

::: exercise Sum minus one {level=2 check="46"}
The numbers $1, 2, \dots, 10$ are on a board. A move rubs out two numbers $a$ and $b$ and writes $a + b - 1$. What number is left after $9$ moves?
::: solution
**Idea:** each move lowers the sum by exactly $1$, whatever numbers are chosen.

The sum starts at $55$, and $9$ moves lower it by $9$, so the last number is $55 - 9 = 46$.
:::
:::

::: exercise A product in disguise {level=2 check="39916799"}
The numbers $1, 2, \dots, 10$ are on a board. A move rubs out two numbers $a$ and $b$ and writes $ab + a + b$. What number is left at the end?
::: hint
$ab + a + b + 1 = (a + 1)(b + 1)$.
:::
::: solution
**Idea:** add $1$ to every number on the board and multiply: the product is invariant.

Since $ab + a + b + 1 = (a + 1)(b + 1)$, replacing $a$ and $b$ by $c = ab + a + b$ replaces the factors $(a + 1)(b + 1)$ by the single factor $c + 1$, which is equal to it. So the product of all the numbers "plus one" never changes. At the start it is $2 \times 3 \times \dots \times 11 = 11!$. At the end it is $x + 1$, where $x$ is the last number. So $x = 11! - 1 = 39\,916\,799$.
:::
:::

::: exercise A knight's tour {level=2}
A knight starts in the bottom-left corner of a chessboard and wants to reach the top-right corner. Can it do so in an **odd** number of moves?
::: solution
**Idea:** colour the chessboard; a knight's move always changes the colour.

A knight moves $2$ squares in one direction and $1$ in the other, $3$ squares in all, so it always lands on a square of the other colour. After an odd number of moves it is on the opposite colour to its start, after an even number on the same colour. The bottom-left and top-right corners lie on the same long diagonal, so they have the same colour. So the knight can only get there in an even number of moves — never an odd number.
:::
:::

::: exercise Long tiles {level=3}
Prove that a $10 \times 10$ board cannot be covered exactly by $25$ tiles of size $1 \times 4$.
::: hint
Number the rows and columns $0$ to $9$ and give the square in row $i$ and column $j$ the colour $(i + j)$ mod $4$ — four colours in diagonal stripes. How many squares of each colour does one tile cover? How many squares of colour $1$ does the board have?
:::
::: solution
**Idea:** a colouring with four colours in which every $1 \times 4$ tile covers one square of each colour.

Colour the square in row $i$, column $j$ with the remainder of $i + j$ on division by $4$. Along a row or a column the colours go $\dots, 0, 1, 2, 3, 0, 1, \dots$ in turn, so any four squares in a line — which is what a tile covers — have the four different colours. So $25$ tiles would cover exactly $25$ squares of each colour.

Now count the squares of colour $1$: the sum $i + j$ (from $0$ to $18$) must be $1, 5, 9, 13$ or $17$. The numbers of squares with these sums are $2, 6, 10, 6, 2$ (for $s \le 9$ there are $s + 1$ squares with $i + j = s$, and for $s \ge 9$ there are $19 - s$). That makes $26$ squares of colour $1$, not $25$. So no tiling exists.
:::
:::

::: exercise More chameleons {level=3}
On another island there are $7$ red, $9$ green and $11$ blue chameleons, with the same rule as in [[#ex-chameleons]]. Can they all become the same colour?
::: solution
**Idea:** the same invariants: the differences of the counts, on division by $3$.

As shown in [[#ex-chameleons]], every meeting leaves the remainders of $R - G$, $G - B$ and $R - B$ on division by $3$ unchanged. If all became one colour, two counts would be $0$, so one of these differences would be $0$. At the start $G - R = 2$, $B - G = 2$ and $B - R = 4$, and none of these is divisible by $3$, so none of the differences can ever become $0$. The answer is no.
:::
:::

::: exercise Six sectors {level=3}
A circle is divided into $6$ sectors. Going round, they contain the numbers $1, 0, 1, 0, 0, 0$. A move adds $1$ to the numbers in two neighbouring sectors. Can all six numbers be made equal?
::: hint
Colour the sectors alternately black and white. What happens to "sum of black sectors $-$ sum of white sectors"?
:::
::: solution
**Idea:** an alternating sum is invariant.

Call the numbers $a_1, \dots, a_6$ going round, and consider $D = a_1 - a_2 + a_3 - a_4 + a_5 - a_6$. Two neighbouring sectors always consist of one with a plus sign and one with a minus sign (this is true for the pair $a_6, a_1$ as well, because $6$ is even). So a move adds $1$ and subtracts $1$ in $D$: $D$ is invariant. At the start $D = 1 - 0 + 1 - 0 + 0 - 0 = 2$. If all six numbers were equal, say to $x$, then $D = x - x + x - x + x - x = 0$. Since $2 \ne 0$, it is impossible.
:::
:::
