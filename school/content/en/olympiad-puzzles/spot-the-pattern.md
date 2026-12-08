Puzzle time! What comes next?

$$
2,\ 4,\ 6,\ 8,\ ?
$$

You probably said 10. But *why*? Because each number is 2 more than the one before. You found the **rule**. A puzzle solver does not just guess what comes next: they find the rule and check that it works all the way along.

## Number patterns and rules {#sec-rules}

::: definition Number pattern {#def-number-pattern}
A **number pattern** is a list of numbers that follow a **rule**. The rule tells you how to get from one number to the next.
:::

In $2, 4, 6, 8$ the rule is "add 2". In $20, 18, 16, 14$ the rule is "take away 2". To find the rule, look at the **jump** from each number to the next one.

::: widget numberline
range: 0, 16
points: 2; 5; 8; 11; 14
start: 2
jumps: +3; +3; +3; +3
stepwise: true
caption: The pattern 2, 5, 8, 11, 14. Press Next hop. Every hop is the same size. How big is each hop? What number comes after 14?
:::

::: theorem Same jump every time {#thm-same-jump}
If a pattern adds the same number each time, then every jump between neighbours is the same size. To find the next number, add that jump to the last number.
:::

::: proof
The rule says "add the same number" to go from one number to the next. So every hop on the number line is that same size. The next number is one more hop after the last one.
:::

::: example Count in threes {#ex-threes}
What comes next: $3, 6, 9, 12, ?$
::: solution
The jumps are $3 \to 6$ (add 3), $6 \to 9$ (add 3), $9 \to 12$ (add 3). Every jump is 3.

The next number is $12 + 3 = 15$.
:::
:::

::: example Going down {#ex-down}
What comes next: $20, 17, 14, 11, ?$
::: solution
Each number is 3 **less** than the one before: $20 - 3 = 17$, $17 - 3 = 14$, $14 - 3 = 11$.

The rule is "take away 3". The next number is $11 - 3 = 8$.
:::
:::

::: quiz
What comes next: $5, 10, 15, 20, ?$
- [ ] 21
- [x] 25
- [ ] 30
::: solution
The rule is "add 5". $20 + 5 = 25$.
:::
:::

## Jumps that grow {#sec-growing-jumps}

Not every pattern has equal jumps. Look at this one:

$$
1,\ 2,\ 4,\ 7,\ 11,\ ?
$$

The jumps are 1, 2, 3, 4. The jumps themselves make a pattern!

::: theorem Patterns in the jumps {#thm-jumps}
If the jumps are not all the same, write the jumps underneath. Often the jumps make a simpler pattern. Find the next jump, then add it to the last number.
:::

::: proof
Every number in the list is the number before it plus a jump. So if we know the next jump, we know the next number: it is the last number plus that jump.
:::

::: example Growing jumps {#ex-growing}
What comes next: $1, 2, 4, 7, 11, ?$
::: solution
Write the jumps: $1 \to 2$ is $+1$, $2 \to 4$ is $+2$, $4 \to 7$ is $+3$, $7 \to 11$ is $+4$.

The jumps go up by 1 each time, so the next jump is $+5$. The next number is $11 + 5 = 16$.
:::
:::

::: example Dot triangles {#ex-triangles}
Dots are stacked into triangles. The first triangle has 1 dot. The second has 1 dot on top of a row of 2: 3 dots. The third has rows of 1, 2 and 3: 6 dots. Then 10 dots. How many dots are in the next triangle?
::: solution
Each new triangle gets one new row at the bottom, and that row is 1 dot longer than the last one.

The jumps are $+2$, $+3$, $+4$, so the next jump is $+5$. The next triangle has $10 + 5 = 15$ dots.

Check: rows of 1, 2, 3, 4 and 5 dots. $1 + 2 + 3 + 4 + 5 = 15$.
:::
:::

::: warning A few numbers can fool you
$1, 2, 4, ?$ could be "double each time": $1, 2, 4, 8$. Or it could be "the jumps grow by 1": $1, 2, 4, 7$. With only three numbers, both rules fit! Always say which rule you used. If more numbers are given, check that your rule works for **all** of them.
:::

## Shape patterns that grow {#sec-shape-patterns}

Patterns can also be pictures that grow step by step. Turn the picture into numbers, then find the rule.

::: example Squares of matchsticks {#ex-matchsticks}
One square needs 4 matchsticks. Two squares side by side need 7. Three squares in a row need 10. How many matchsticks do 4 squares in a row need?
::: solution
The numbers are $4, 7, 10$. The rule is "add 3".

Why 3? Each new square shares one side with the square next to it. So it only needs 3 new sticks: the top, the bottom and the far side.

4 squares need $10 + 3 = 13$ matchsticks.
:::
:::

::: widget array
rows: 2
cols: 2
caption: Square patterns of dots: 1, 4, 9, 16, … Press + on rows and on columns together to make the next square. How many dots are in a square with 4 rows?
:::

::: theorem Explain the rule with the picture {#thm-explain}
In a growing picture pattern, the jump is the number of new pieces added at each step. If the same number of new pieces is added every time, the jump is always the same.
:::

::: proof
The next picture is the old picture with some new pieces added. Counting the pieces, the old ones give the old number, and the new ones give the jump. So the jump is exactly the number of new pieces.
:::

::: quiz
Towers are built from cubes: 2 cubes, then 4, then 6, then 8. How many cubes does the next tower have?
- [x] 10
- [ ] 9
- [ ] 16
::: solution
Each tower has 2 more cubes than the one before. $8 + 2 = 10$.
:::
:::

::: history Fibonacci's rabbits
About 800 years ago, Leonardo of Pisa, called **Fibonacci**, wrote a puzzle about rabbit families growing month by month. The numbers of pairs make the pattern $1, 1, 2, 3, 5, 8, 13, \dots$ Here the rule is new: each number is the two numbers before it added together. You can find these numbers in the spirals of pine cones and sunflowers.
:::

::: note For parents and teachers
Say a pattern out loud and ask "what comes next, and why?" The "why" matters most: ask the child to say the rule in words. Build growing patterns with blocks or matchsticks and count the new pieces each time. Expect children to guess from the last two numbers only; ask them to check their rule against every number. Patterns of colours and shapes are in [[shapes/patterns]], and number patterns go further in [[early-algebra/number-patterns]].
:::

::: summary
- A **number pattern** follows a **rule** that takes you from one number to the next.
- Look at the jumps between neighbours. If they are all the same, add that jump again.
- If the jumps change, write them down: they often make a simpler pattern.
- In a growing picture, the jump is the number of new pieces added each time.
- Check your rule against every number, and say which rule you used.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-tens level=1 check="40"}
What comes next: $10, 20, 30, ?$
::: solution
The rule is "add 10". $30 + 10 = 40$.
:::
:::

::: exercise {#exr-odd level=1 check="9"}
What comes next: $1, 3, 5, 7, ?$
::: solution
The rule is "add 2". $7 + 2 = 9$.
:::
:::

::: exercise {#exr-fives-down level=2 check="10"}
What comes next: $25, 20, 15, ?$
::: solution
The rule is "take away 5". $15 - 5 = 10$.
:::
:::

::: exercise {#exr-double level=2 check="32"}
Each number is double the one before: $2, 4, 8, 16, ?$ What comes next?
::: solution
Double 16 means $16 + 16 = 32$. The next number is **32**.
:::
:::

::: exercise {#exr-gaps-of-3 level=2 check="6"}
The pattern $3, 7, 11, 15, \dots$ goes on. In which place is the number 23?
::: solution
The rule is "add 4". Keep going: $15 + 4 = 19$, $19 + 4 = 23$.

The list is 3, 7, 11, 15, 19, 23. So 23 is in place **6**.
:::
:::

::: exercise {#exr-five-squares level=3 check="16"}
Squares of matchsticks stand in a row: 1 square needs 4 sticks, 2 squares need 7, 3 squares need 10. How many sticks do 5 squares in a row need?
::: hint
How many new sticks does each new square need?
:::
::: solution
Each new square shares a side with the one before, so it adds 3 sticks. 4 squares need $10 + 3 = 13$, and 5 squares need $13 + 3 = 16$ sticks.
:::
:::

::: exercise {#exr-seventh level=3 check="22"}
The pattern $1, 2, 4, 7, 11, \dots$ goes on in the same way. What is the 7th number?
::: hint
Write the jumps underneath.
:::
::: solution
The jumps are $+1, +2, +3, +4$, growing by 1 each time. The next jumps are $+5$ and $+6$.

$11 + 5 = 16$ is the 6th number and $16 + 6 = 22$ is the 7th number.
:::
:::

::: exercise {#exr-fibonacci level=3 check="13"}
In the pattern $1, 1, 2, 3, 5, 8, ?$ each number is made from the two numbers before it. What comes next?
::: hint
Look at $2, 3, 5$. How is 5 made from 2 and 3?
:::
::: solution
Each number is the two before it added: $1 + 1 = 2$, $1 + 2 = 3$, $2 + 3 = 5$, $3 + 5 = 8$. So the next number is $5 + 8 = 13$.
:::
:::

::: exercise {#exr-odd-or-not level=3}
Is the number 30 in the pattern $3, 7, 11, 15, \dots$? Explain why.
::: hint
Are the numbers odd or even?
:::
::: solution
**No.** The pattern starts at the odd number 3 and adds 4 each time. Adding 4 to an odd number always gives an odd number. So every number in the pattern is odd, and 30 is even.

You can also check by counting on: $\dots, 23, 27, 31$. The pattern jumps from 27 to 31 and misses 30.
:::
:::
