There are $20$ counters on the table. Two players take turns; on your turn you take $1$, $2$ or $3$ counters. Whoever takes the last counter wins. Would you rather go first or second?

Play a few games and something strange happens: one of the players seems to win every time, as long as they play carefully. That is no accident. In games like this — two players, no luck, no hidden cards, and the game always ends — one of the two players has a **winning strategy**: a way of playing that wins whatever the opponent does. Mathematics can often find it. In this game the second player wins: whenever the first player takes $k$ counters, the second takes $4 - k$, so after every pair of turns $4$ counters have gone. The pile goes $20, 16, 12, 8, 4, 0$, and the second player takes the last counter.

How do you discover a strategy like that? This chapter gives the two great methods — **working backwards** from the end of the game, and **symmetry** — and a surprising third one, **strategy stealing**, which proves who wins without saying how.

## Winning and losing positions

All the games in this chapter are of the same kind: two players move in turn; both know everything about the position; there is no luck; the game must end after a limited number of moves; and the player who cannot move (or who has made the last move, depending on the rules) is told who has won.

::: definition Winning and losing positions {#def-positions}
A position is a **winning position** if the player whose turn it is to move can force a win, however the opponent plays. It is a **losing position** if the player to move will lose against best play — that is, whatever they do, the opponent can force a win.
:::

In the counter game, a pile of $0$ is a losing position for the player to move (the opponent has just taken the last counter and won). Piles of $1$, $2$ and $3$ are winning positions: take them all.

::: theorem How positions are decided {#thm-positions}
In a game of the kind above, where a player who cannot move has lost:

- a position is **losing** if every move from it leads to a winning position (in particular, if there is no move at all);
- a position is **winning** if at least one move from it leads to a losing position.

Every position is exactly one of the two.
:::

::: proof
If some move leads to a losing position, the player to move makes it; now the opponent is to move in a losing position, so whatever they do the first player can force a win. So the position is winning.

If every move leads to a winning position (for the opponent, who will be the one to move there), then whatever the player does, the opponent can force a win; so the position is losing. If there is no move, the player to move has lost.

Since the game always ends, we can label all positions by working backwards: first the end positions, then the positions one move from the end, and so on. Each position gets exactly one label by the two rules above, because "every move leads to a winning position" and "some move leads to a losing position" are exact opposites.
:::

This gives the method of **working backwards**: label the end positions, then use [[#thm-positions]] to label positions further and further from the end, and look for a pattern.

::: example Take 1, 2 or 3 {#ex-take3}
In the game from the introduction, with a pile of $n$ counters, which positions are losing? Who wins with $20$ counters, and who wins with $21$?
::: solution
**Idea:** work backwards from $0$, using [[#thm-positions]], and look for a pattern.

| pile | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ |
|---|---|---|---|---|---|---|---|---|---|---|
| position | L | W | W | W | L | W | W | W | L | W |

$0$ is losing. $1, 2, 3$ are winning: they have a move to $0$. $4$ is losing: its moves go to $3, 2, 1$, all winning. $5, 6, 7$ are winning: they can move to $4$. $8$ is losing, and the pattern repeats.

**Claim:** the losing positions are exactly the multiples of $4$. *Proof:* from a multiple of $4$, taking $1$, $2$ or $3$ never leaves a multiple of $4$; from any other number, taking the remainder on division by $4$ (which is $1$, $2$ or $3$) leaves a multiple of $4$. By [[#thm-positions]] this proves the claim.

With $20$ counters the first player faces a losing position, so the **second** player wins (by always taking $4 - k$ after the first player takes $k$). With $21$ the **first** player wins by taking $1$, leaving $20$, and then playing that same reply.
:::
:::

::: widget graph
nodes: 6; 5; 4; 3; 2; 1; 0
edges: 6>5; 6>4; 5>4; 5>3; 4>3; 4>2; 3>2; 3>1; 2>1; 2>0; 1>0
algorithm: none
caption: The game "take $1$ or $2$ counters" drawn as a map of moves: each arrow is a move from a pile to a smaller pile. Work backwards: $0$ is losing; $1$ and $2$ are winning (an arrow to $0$); $3$ is losing (both arrows go to winning piles). Which piles up to $6$ are losing? You should find the multiples of $3$.
:::

::: example The race to 100 {#ex-race}
Two players take turns to say a number. The first player says a number from $1$ to $10$; after that, each player says a number that is $1$ to $10$ more than the last number said. Whoever says $100$ wins. Who wins, and how?
::: solution
**Idea:** work backwards to find the "key numbers" that a player wants to say.

If you say $89$, your opponent must say something from $90$ to $99$, and then you can say $100$. So $89$ is a key number. In the same way, if you say $78$, your opponent says something from $79$ to $88$, and you reply with $89$. The key numbers go down in steps of $11$:

$$
100,\ 89,\ 78,\ 67,\ 56,\ 45,\ 34,\ 23,\ 12,\ 1.
$$

These are the numbers that leave remainder $1$ on division by $11$. The first player says $1$, and then always replies to the opponent's number $m$ by saying the next key number, which is $1$ to $10$ more than $m$ because the key numbers are $11$ apart. So the first player wins.
:::
:::

::: quiz
In "take $1$, $2$ or $3$; whoever takes the last counter wins", it is your turn with $15$ counters. How many should you take?
- [ ] $1$
- [ ] $2$
- [x] $3$
- [ ] It makes no difference: you lose
::: solution
Leave a multiple of $4$: $15 - 3 = 12$. Then answer each move of $k$ counters with $4 - k$.
:::
:::

::: warning Read the winning rule carefully
Changing "whoever takes the last counter **wins**" into "whoever takes the last counter **loses**" changes the strategy. In the second game, a pile of $1$ is losing for the player to move (they must take it), and working backwards the losing positions become $1, 5, 9, 13, \dots$ — numbers one more than a multiple of $4$. Always work out the end of the game from the rules as they are stated; do not assume it is the same as in a game you know.
:::

## Symmetry strategies

Working backwards needs a game with small, simple positions. For games with complicated positions there is another idea: **copy your opponent** — answer each move with a "mirror image" move, so that after each of your turns the position is symmetric. Then whenever your opponent can move, you can move too, and so you are never the one who gets stuck.

::: theorem Two equal piles {#thm-two-piles}
Two piles of counters are on the table. A move is to take any number of counters (at least one) from one pile. The player who takes the last counter wins. If the two piles are equal, the second player wins; if they are unequal, the first player wins.
:::

::: proof
*Equal piles:* whenever the first player takes some counters from one pile, the second player takes the same number from the other pile. This is always possible, because the piles were equal before the first player's move. So after each of the second player's moves the piles are equal again. The game must end (counters keep disappearing), and after every move of the first player at least one counter is left (the piles were equal and not both empty, and only one pile was reduced), so the first player never takes the last counter. The second player does.

*Unequal piles:* the first player takes counters from the larger pile to make the piles equal, and then uses the strategy above as the "second" player.
:::

::: quiz
In the game of [[#thm-two-piles]], the piles have $9$ and $4$ counters and it is your turn. Which move wins?
- [ ] Take all $4$ counters of the small pile
- [x] Take $5$ counters from the large pile
- [ ] Take $4$ counters from the large pile
- [ ] There is no winning move
::: solution
Make the piles equal: $9 - 5 = 4$, leaving $4$ and $4$. Then copy every move of your opponent in the other pile. (Taking the whole small pile leaves one pile of $9$, which your opponent takes at once.)
:::
:::

::: example Coins on a round table {#ex-table}
Two players take turns placing identical round coins on a round table. Coins may not overlap and may not hang over the edge. The player who cannot place a coin loses. Who wins?
::: solution
**Idea:** the first player creates a symmetric position, then copies through the centre.

The first player places the first coin exactly in the centre of the table. After that, whenever the second player places a coin, the first player places a coin in the opposite position — the reflection of that coin through the centre of the table.

Why is the copied position always free? Before the second player's move, the coins on the table form a symmetric pattern (the centre coin is its own reflection, and the others come in opposite pairs). The second player's new coin fits, so its reflection does not overlap any of the coins already there (those are symmetric, and the new coin overlaps none of them). Could the new coin overlap its own reflection? Only if it covered the centre of the table — but the centre is already taken. So the first player can always move after the second player, and the second player is the one who runs out of room. The first player wins.
:::
:::

::: example Coins in a circle {#ex-circle}
$n \ge 3$ coins are laid in a circle. Two players take turns removing either one coin or two coins that are **next to each other**. Whoever takes the last coin wins. Who wins?
::: solution
**Idea:** the second player splits what is left into two equal rows and then copies.

After the first player's move the circle is broken, and the remaining coins form a single row of $n - 1$ or $n - 2$ coins. If this row has an odd number of coins, the second player removes the middle coin; if it has an even number, the two middle coins. Either way (as long as at least one coin remains), what is left is **two equal rows** of coins.

From now on, whenever the first player takes one or two neighbouring coins from one row, the second player takes the matching coins from the same place in the other row. The two rows stay equal copies, so the second player can always answer, and eventually takes the last coin. The second player wins. (If the first player's move leaves only $1$ or $2$ coins, the second player takes them all at once and wins immediately.)
:::
:::

::: intuition What symmetry buys
A symmetry strategy turns the game into "whatever you can do, I can do too". The danger is the *centre*: a move that is its own mirror image cannot be copied. That is why in [[#ex-table]] the first player must take the centre at once, and in [[#ex-circle]] the second player breaks the line in the middle. When you try a symmetry strategy, always check that the copied move is legal.
:::

## Strategy stealing

Sometimes we can prove that the first player wins without being able to say how.

::: theorem Chomp {#thm-chomp}
A chocolate bar is a rectangle of $m \times n$ squares, with $mn > 1$, and the bottom-left square is poisoned. Players take turns choosing a remaining square and eating it together with all the squares above it and to its right. The player who has to eat the poisoned square loses. Then the first player has a winning strategy.
:::

::: proof
Suppose, for a contradiction, that the second player has a winning strategy. Let the first player begin by eating only the top-right square. The second player's strategy now tells them some winning reply: eating at some square $S$, after which the second player can force a win.

But the first player could have chosen the square $S$ at the start! Eating at $S$ also removes the top-right square, because the top-right square is above and to the right of every square. So eating at $S$ at the very start leaves exactly the same position as "top-right square, then $S$". In that position it is the second player's turn, and by the assumption it is a position from which the player who has just moved can force a win. So the first player could win by starting at $S$ — and then the second player does not have a winning strategy after all. This contradiction shows that the second player has no winning strategy. Since every position is winning or losing ([[#thm-positions]]), the first player has one.
:::

The first player "steals" the second player's strategy. The argument tells us that a winning first move exists, but not what it is — and for most rectangles nobody knows a simple rule for finding it. (For a square bar there is one: see the exercises.)

::: application Computers and games
Working backwards is exactly how computers solve games. For noughts and crosses a computer can label every one of the few thousand positions as winning, losing or drawn, and it finds that with best play the game is a draw. For draughts (checkers) this needed years of computing, and was completed in 2007: again a draw with best play. For chess the number of positions is far too large, and nobody knows whether White can force a win.
:::

::: history
Charles Bouton, a mathematician at Harvard, published a complete theory of the game of Nim in 1901: several piles of counters, and a move takes any number of counters from one pile. He showed how to decide in a moment whether any position is winning or losing, using the numbers of counters written in binary. In the 1930s Roland Sprague and Patrick Grundy showed, independently, that every game of this kind behaves like a Nim pile, which turned the study of such games into a branch of mathematics. The great book *Winning Ways for Your Mathematical Plays* (1982) by Elwyn Berlekamp, John Conway and Richard Guy developed the theory much further.
:::

## Where this leads

Nim with many piles and the Sprague–Grundy theory belong to the subject called combinatorial game theory; [[olympiad-combinatorics-2/monovariants]] uses related ideas to show that processes must stop, and [[olympiad-combinatorics-2/combinatorics-problem-solving]] includes harder games. The idea of a quantity that the winning player keeps "safe" — a multiple of $4$, two equal piles — is a cousin of the invariants of [[olympiad-combinatorics-1/invariants]].

::: summary
- In a game with no luck and no hidden information that always ends, every position is **winning** or **losing** for the player to move ([[#def-positions]]).
- A position is losing if every move leads to a winning position, and winning if some move leads to a losing one ([[#thm-positions]]).
- **Work backwards** from the end positions, look for a pattern, then prove it. In "take $1$ to $k$", the losing positions are the multiples of $k + 1$.
- **Symmetry**: copy the opponent's moves so the position stays symmetric; first make it symmetric if necessary, and check that the copied move is always legal.
- **Strategy stealing** ([[#thm-chomp]]) can prove that the first player wins without finding the winning move.
- Always read the winning rule: "last move wins" and "last move loses" give different strategies.
:::

## Exercises

::: exercise Take 1 to 4 {level=1 check="2"}
There are $32$ counters. Players take turns to remove $1$, $2$, $3$ or $4$ counters, and whoever takes the last counter wins. You go first. How many counters should you take?
::: solution
**Idea:** as in [[#ex-take3]], the losing positions are the multiples of $5$. Take $2$, leaving $30$; afterwards answer each move of $k$ counters with $5 - k$.
:::
:::

::: exercise Race to 50 {level=1 check="2"}
Players take turns to say a number; the first says a number from $1$ to $5$, and after that each says a number $1$ to $5$ more than the last. Whoever says $50$ wins. What number should the first player say?
::: solution
**Idea:** the key numbers go down from $50$ in steps of $6$: $50, 44, 38, \dots, 8, 2$. The first player says $2$ and then always says the next key number.
:::
:::

::: exercise Last one loses {level=2 check="1"}
There are $30$ counters. Players take turns to remove $1$, $2$ or $3$ counters, and whoever takes the **last** counter **loses**. You go first. How many should you take?
::: solution
**Idea:** work backwards: a pile of $1$ is losing for the player to move, and as in [[#ex-take3]] the losing positions are $1, 5, 9, 13, \dots$, the numbers one more than a multiple of $4$ (from any of these, every move leaves a number that is not of this form; from any other number, a move reaches one).

From $30$, take $1$ to leave $29 = 4 \times 7 + 1$. Then answer each move of $k$ with $4 - k$; eventually the opponent faces $1$ counter and must take it.
:::
:::

::: exercise Two piles {level=2 check="3"}
There are two piles of $7$ and $10$ counters. A move takes any number of counters from one pile, and whoever takes the last counter wins. You go first. How many counters should you take from the pile of $10$?
::: solution
**Idea:** make the piles equal and then copy, as in [[#thm-two-piles]]. Take $3$ from the pile of $10$, leaving $7$ and $7$.
:::
:::

::: exercise Breaking a bar {level=2}
A $6 \times 8$ bar of chocolate (with no poisoned square) is broken by two players in turn: a move takes one piece and breaks it into two along a line between the squares. The player who cannot move (because every piece is a single square) loses. Who wins?
::: hint
How does one break change the number of pieces?
:::
::: solution
**Idea:** this "game" has no strategy at all — an invariant decides it.

Every break increases the number of pieces by exactly $1$. The game starts with $1$ piece and ends with $48$ single squares, so it always lasts exactly $47$ breaks, however the players play. The first player makes breaks number $1, 3, 5, \dots, 47$, so the first player makes the last break, and the second player is the one who cannot move. The first player wins — whatever either player does.
:::
:::

::: exercise Take 1, 3 or 4 {level=3 check="4"}
There are $20$ counters. Players take turns to remove $1$, $3$ or $4$ counters, and whoever takes the last counter wins. You go first. How many should you take to be sure of winning?
::: hint
Work backwards from $0$ and write W or L under each pile size. The pattern repeats every $7$.
:::
::: solution
**Idea:** work backwards with [[#thm-positions]].

$0$: L. $1$: W (to $0$). $2$: L (only move is to $1$, W). $3$: W (to $0$). $4$: W (to $0$). $5$: W (take $3$, to $2$). $6$: W (take $4$, to $2$). $7$: L (moves go to $6$, $4$, $3$, all W). $8$: W (to $7$). $9$: L (moves to $8$, $6$, $5$, all W). From here the pattern repeats every $7$: the losing positions are the numbers leaving remainder $0$ or $2$ on division by $7$, namely $0, 2, 7, 9, 14, 16, 21, \dots$. (Check the repeat: from a pile with remainder $0$ or $2$, the moves reach remainders $6, 4, 3$ or $1, 6, 5$, never $0$ or $2$; from any other remainder there is a move to remainder $0$ or $2$.)

$20$ leaves remainder $6$, so it is winning. The moves reach $19$, $17$ and $16$; only $16$ is losing. So take $4$.
:::
:::

::: exercise Dominoes on a chessboard {level=3}
Two players take turns placing dominoes on an $8 \times 8$ chessboard, each domino covering two neighbouring empty squares. The player who cannot place a domino loses. Show that the second player can always win.
::: hint
Copy the opponent's move by a half turn about the centre of the board.
:::
::: solution
**Idea:** a symmetry strategy through the centre; we must check that a domino can never overlap its own copy.

Number the rows and columns $1$ to $8$. The half turn about the centre sends the square in row $i$, column $j$ to the square in row $9 - i$, column $9 - j$. The second player answers every domino with its image under this half turn. After each of the second player's moves the covered squares form a symmetric pattern, so if the first player's domino fits, its image covers squares whose images — the first player's squares — were empty before that move; so the image squares were empty too.

The only danger is a domino that overlaps its own image. That would need two neighbouring squares $(i, j)$ and $(9 - i, 9 - j)$ that are images of each other. But neighbouring squares differ by $1$ in one coordinate and by $0$ in the other, while $(i, j)$ and $(9 - i, 9 - j)$ differ by $\lvert 9 - 2i\rvert$ and $\lvert 9 - 2j\rvert$, which are both **odd**, so neither can be $0$. So the copy is always legal, the second player can always move after the first, and the first player is the one who gets stuck.
:::
:::

::: exercise Square Chomp {level=3}
Show that in Chomp ([[#thm-chomp]]) on a square $n \times n$ bar with $n \ge 2$, the first player can win by first eating at the square diagonally next to the poisoned one, and say how to continue.
::: solution
**Idea:** make the position symmetric, then copy by reflection in the diagonal.

Number the squares so that the poisoned square is in column $1$, row $1$. The first player eats at the square in column $2$, row $2$, which removes everything except column $1$ and row $1$. What remains is an L shape: the poisoned square with two equal arms of $n - 1$ squares, one going up and one going right.

From now on, whenever the second player eats some squares from one arm (eating at a square of an arm removes that square and all the squares beyond it on that arm), the first player eats the same number from the other arm. The two arms stay equal. Eventually the second player faces just the poisoned square, with both arms gone, and must eat it. (If the second player eats the poisoned square earlier, they lose at once.) So the first player wins.
:::
:::
