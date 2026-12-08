Two boxes hold $50$ marbles altogether. The red box has $12$ more marbles than the blue box. How many marbles are in each box?

You could guess: $25$ and $25$? No, they must differ by $12$. $30$ and $20$? They differ by $10$, not $12$. Guessing works in the end, but there is a much better way. A simple drawing of two strips solves this puzzle, and every puzzle like it, in two steps. Puzzles of this kind are called **sum and difference problems**, and they are the first classic word problem in this course.

## Numbers as bars {#sec-bars}

::: definition Bar model {#def-bar}
A **bar model** shows each number in a problem as a strip (a bar). Bigger numbers get longer bars. Bars for the same thing are drawn one under the other, lined up on the left, so we can compare their lengths.
:::

For the marbles, draw the blue box as a bar. The red box has the same amount **and** $12$ more, so its bar is as long as the blue one with an extra piece of $12$ on the end. A brace round both bars shows the total, $50$.

```
red:   [ ......... blue ......... ][ 12 ]
blue:  [ ......... blue ......... ]        together: 50
```

::: definition Sum and difference {#def-sum-diff}
The **sum** of two numbers is what you get when you add them. Their **difference** is the bigger number take away the smaller one. A **sum and difference problem** gives the sum and the difference of two numbers and asks for the numbers themselves.
:::

Look again at the picture. If we cut off the extra piece of $12$, the two bars are the same length. What is left is $50 - 12 = 38$, shared equally between two bars: $38 \div 2 = 19$. So the blue box has $19$ marbles, and the red box has $19 + 12 = 31$.

Check: $19 + 31 = 50$ ✓ and $31 - 19 = 12$ ✓.

::: widget numberline
range: 0, 50
step: 5
start: 0
jumps: +19; +19; +12
stepwise: true
points: 38; 50
caption: The marbles as hops. Press Next hop: the first hop is the blue box ($19$), the second is the red box without its extra piece ($19$), the third is the extra $12$. Together they reach $50$. Without the extra piece they reach $38$, which is two equal hops.
:::

## The sum and difference rule {#sec-rule}

The same two steps work for any sum and any difference.

::: theorem The sum and difference rule {#thm-sum-diff}
If two numbers have sum $S$ and difference $D$, then

$$
\text{smaller} = (S - D) \div 2, \qquad \text{bigger} = (S + D) \div 2.
$$ {#eq-sum-diff}
:::

::: proof
Draw the bar model: the bigger bar is the smaller bar with an extra piece $D$. **Take away** the extra piece: the two bars are now equal, and together they make $S - D$. So each one, which is the smaller number, is $(S - D) \div 2$.

Or **add** a piece $D$ to the smaller bar instead: now both bars are as long as the bigger one, and together they make $S + D$. So the bigger number is $(S + D) \div 2$.
:::

You only need one of the two halves of the rule. Once you know the smaller number, add the difference to get the bigger one; once you know the bigger one, take the difference away.

::: example Two ribbons {#ex-ribbons}
Two ribbons are $85$ cm long altogether. The yellow ribbon is $15$ cm longer than the green one. How long is each ribbon?
::: solution
The sum is $85$ and the difference is $15$.

- Green (the shorter one): $(85 - 15) \div 2 = 70 \div 2 = 35$ cm.
- Yellow: $35 + 15 = 50$ cm.

Or use the other half of the rule: yellow $= (85 + 15) \div 2 = 100 \div 2 = 50$ cm. Both ways agree.

Check: $35 + 50 = 85$ ✓ and $50 - 35 = 15$ ✓.
:::
:::

::: quiz
Two numbers add up to $30$ and their difference is $8$. What is the bigger number?
- [ ] $11$
- [ ] $15$
- [x] $19$
- [ ] $22$
::: solution
Bigger $= (30 + 8) \div 2 = 38 \div 2 = 19$. The smaller number is $19 - 8 = 11$. Check: $19 + 11 = 30$ ✓.
:::
:::

::: warning Do not forget to halve
A common slip is to answer $50 - 12 = 38$ for the marbles. But $38$ is **two** equal bars together, not one. After you take away (or add on) the difference, always share what you have between the two bars.
:::

::: remark Even and odd
The sum and the difference of two whole numbers are both even or both odd, because $S - D$ is twice the smaller number. So if a puzzle says two whole numbers add up to $20$ and differ by $5$, something is wrong: $20 - 5 = 15$ cannot be shared into two equal whole numbers. (With halves allowed the numbers would be $7\tfrac12$ and $12\tfrac12$.)
:::

## Hidden sums and differences {#sec-hidden}

In harder problems the sum or the difference is not given directly. It hides in the story, and the first job is to find it.

::: theorem Moving makes the difference change twice {#thm-move}
If one pile gives $k$ things to another pile, the difference between the piles changes by $2k$. So if moving $k$ things makes two piles equal, the piles differed by $2k$ to begin with.
:::

::: proof
Think of the bar model. The giving pile gets $k$ shorter, and the receiving pile gets $k$ longer. The gap between them closes by $k$ from one end **and** by $k$ from the other, so it closes by $k + k = 2k$. If after the move the gap is $0$, it was $2k$ before.
:::

::: example Two baskets {#ex-baskets}
Two baskets hold $60$ apples altogether. If $6$ apples are moved from basket A to basket B, the baskets hold the same number. How many apples were in each basket?
::: solution
**Idea:** the difference is hidden. Moving $6$ apples makes the baskets equal, so by [[#thm-move]] they differed by $2 \times 6 = 12$, not $6$.

Now it is a sum and difference problem with sum $60$ and difference $12$:

- B (the smaller): $(60 - 12) \div 2 = 24$ apples.
- A: $24 + 12 = 36$ apples.

Check: $36 + 24 = 60$ ✓. After the move A has $36 - 6 = 30$ and B has $24 + 6 = 30$ ✓.
:::
:::

::: example A rectangle {#ex-rectangle}
A rectangle has a perimeter of $36$ cm. Its length is $4$ cm more than its width. What is its area?
::: solution
**Idea:** the perimeter is two lengths and two widths, so half the perimeter is one length plus one width. That is the hidden sum.

- Length $+$ width $= 36 \div 2 = 18$ cm, and length $-$ width $= 4$ cm.
- Width $= (18 - 4) \div 2 = 7$ cm; length $= 7 + 4 = 11$ cm.
- Area $= 11 \times 7 = 77$ cm².

Check: perimeter $= 11 + 7 + 11 + 7 = 36$ cm ✓.
:::
:::

## Three numbers in pairs {#sec-pairs}

Here is a favourite competition idea: you are told the sums of the numbers two at a time.

::: theorem Adding all the pair sums {#thm-pairs}
For three numbers $A$, $B$ and $C$, the three pair sums $A + B$, $B + C$ and $A + C$ add up to **twice** the total $A + B + C$. Each number is the total take away the pair sum that does not contain it.
:::

::: proof
In the three pair sums each number appears exactly twice: $A$ is in $A + B$ and $A + C$, $B$ is in $A + B$ and $B + C$, $C$ is in $B + C$ and $A + C$. So adding the pair sums gives two of each number: twice the total. And the total $A + B + C$ take away $B + C$ leaves $A$, and so on.
:::

::: example Three friends weigh their bags {#ex-bags}
Ali's and Bea's bags weigh $30$ kg together. Bea's and Cara's weigh $36$ kg together. Ali's and Cara's weigh $34$ kg together. How heavy is each bag?
::: solution
**Idea:** add all three facts. Every bag is counted twice.

- $30 + 36 + 34 = 100$ kg is two of each bag, so the three bags together weigh $100 \div 2 = 50$ kg.
- Ali $= 50 - 36 = 14$ kg (take away Bea and Cara).
- Bea $= 50 - 34 = 16$ kg (take away Ali and Cara).
- Cara $= 50 - 30 = 20$ kg (take away Ali and Bea).

Check: $14 + 16 = 30$ ✓, $16 + 20 = 36$ ✓, $14 + 20 = 34$ ✓.
:::
:::

::: quiz
Two piles of books hold $40$ books. If $5$ books move from the big pile to the small pile, the piles are equal. How many books were in the big pile?
- [ ] $20$
- [ ] $22\tfrac12$
- [x] $25$
- [ ] $30$
::: solution
Moving $5$ books makes the piles equal, so they differed by $10$. The big pile had $(40 + 10) \div 2 = 25$ books, and the small one $15$. After the move: $20$ and $20$ ✓.
:::
:::

::: history Diophantus splits a number
About $1{,}800$ years ago, Diophantus of Alexandria wrote a book of number problems called the *Arithmetica*. Its very first problem is a sum and difference problem: split a given number into two numbers with a given difference. His example splits $100$ into two numbers that differ by $40$; the answer is $70$ and $30$. Check it with the rule: $(100 - 40) \div 2 = 30$.
:::

::: note For parents and teachers
Draw the bars every time, even when the child can see the answer: the bar model is the tool for the whole course, and it is much easier to learn on these friendly problems. Act it out with two towers of cubes: make the towers, cover the extra part of the taller one, and see the two equal towers left. Expect two mistakes: forgetting to halve, and reading "move $6$ to make them equal" as a difference of $6$. Ask the child to check every answer against both facts in the story.
:::

## Where this leads {#sec-leads}

The next chapter, [[olympiad-word-problems/sum-and-multiple]], uses the same bars when one number is a number of times the other. Age problems ([[olympiad-word-problems/age-problems]]) and journeys ([[olympiad-word-problems/journeys]]) often turn into sum and difference problems. In algebra, the rule is what you get by adding and subtracting two equations, $x + y = S$ and $x - y = D$ (see [[early-algebra/two-unknowns]] and, much later, [[quadratics/simultaneous-equations]]).

::: summary
- A **bar model** shows numbers as strips lined up for comparison.
- Two numbers with sum $S$ and difference $D$: smaller $= (S - D) \div 2$, bigger $= (S + D) \div 2$.
- Take the extra piece away (or add it on), then **halve**.
- Moving $k$ from one pile to another changes the difference by $2k$.
- Half the perimeter of a rectangle is length $+$ width: a hidden sum.
- Adding the three pair sums of three numbers gives twice their total.
- Always check the answer against **both** facts.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-40-10 level=1 check="25"}
Two numbers add up to $40$. Their difference is $10$. What is the bigger number?
::: solution
**Idea:** add the difference on to the smaller bar, then halve. Bigger $= (40 + 10) \div 2 = 25$. The smaller is $25 - 10 = 15$. Check: $25 + 15 = 40$ ✓.
:::
:::

::: exercise {#exr-classes level=1 check="27"}
Two classes have $58$ children altogether. One class has $4$ more children than the other. How many children are in the smaller class?
::: solution
**Idea:** take the extra $4$ away, then halve. Smaller class $= (58 - 4) \div 2 = 54 \div 2 = 27$. The other class has $31$. Check: $27 + 31 = 58$ ✓.
:::
:::

::: exercise {#exr-pence level=2 check="53"}
Tom and Ann have $90$p altogether. Tom has $16$p more than Ann. How many pence does Tom have?
::: solution
**Idea:** this is a sum and difference problem with $S = 90$, $D = 16$. Tom $= (90 + 16) \div 2 = 106 \div 2 = 53$p, Ann $= 37$p. Check: $53 + 37 = 90$ ✓, $53 - 37 = 16$ ✓.
:::
:::

::: exercise {#exr-shelves level=2 check="39"}
Two shelves hold $64$ books. If $7$ books are moved from the top shelf to the bottom shelf, the two shelves hold the same number. How many books were on the top shelf at first?
::: solution
**Idea:** the difference is hidden. Moving $7$ makes them equal, so they differed by $14$ ([[#thm-move]]). Top shelf $= (64 + 14) \div 2 = 39$, bottom shelf $= 25$. Check: after the move, $39 - 7 = 32$ and $25 + 7 = 32$ ✓.
:::
:::

::: exercise {#exr-perimeter level=2 check="144"}
A rectangle has a perimeter of $50$ cm, and its length is $7$ cm more than its width. Find its area in cm².
::: solution
**Idea:** half the perimeter is the sum of length and width. Length $+$ width $= 25$, length $-$ width $= 7$. Width $= (25 - 7) \div 2 = 9$ cm, length $= 16$ cm. Area $= 16 \times 9 = 144$ cm².
:::
:::

::: exercise {#exr-three-pairs level=3 check="20"}
$A + B = 27$, $B + C = 35$ and $A + C = 32$. What is $C$?
::: hint
Add all three facts. How many times is each letter counted?
:::
::: solution
**Idea:** adding the pair sums counts every number twice ([[#thm-pairs]]). $27 + 35 + 32 = 94$, so $A + B + C = 47$. Then $C = 47 - (A + B) = 47 - 27 = 20$. (Also $A = 12$ and $B = 15$; check: $12 + 15 = 27$ ✓, $15 + 20 = 35$ ✓, $12 + 20 = 32$ ✓.)
:::
:::

::: exercise {#exr-swap-eight level=3 check="61"}
Two numbers add up to $96$. If you add $8$ to the smaller number and take $8$ from the bigger number, the bigger one is still $10$ more than the smaller one. What is the bigger number?
::: hint
Moving $8$ from one number to the other changes the difference by how much?
:::
::: solution
**Idea:** moving $8$ from the bigger to the smaller closes the gap by $2 \times 8 = 16$. After the move the gap is $10$, so at first it was $10 + 16 = 26$. Bigger $= (96 + 26) \div 2 = 61$, smaller $= 35$. Check: $61 - 8 = 53$ and $35 + 8 = 43$, and $53 - 43 = 10$ ✓.
:::
:::

::: exercise {#exr-three-steps level=3 check="15"}
Ann, Ben and Cal have $45$ marbles altogether. Ann has $3$ more than Ben, and Ben has $3$ more than Cal. How many marbles does Ben have?
::: hint
Draw three bars. Can you move marbles so that all three bars are the same length?
:::
::: solution
**Idea:** make the bars equal. Ann has $3$ more than Ben, and Cal has $3$ fewer. If Ann gives $3$ marbles to Cal, all three have as many as Ben, and the total is still $45$. So Ben has $45 \div 3 = 15$. Then Ann has $18$ and Cal has $12$. Check: $18 + 15 + 12 = 45$ ✓.
:::
:::
