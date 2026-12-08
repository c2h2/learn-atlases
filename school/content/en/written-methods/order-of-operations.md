Ask two friends to work out $2 + 3 \times 4$. One says: "$2 + 3 = 5$, and $5 \times 4 = 20$." The other says: "$3 \times 4 = 12$, and $2 + 12 = 14$." They cannot both be right! A calculation should have only one answer, so mathematicians everywhere have agreed on the **order** in which the parts of a calculation are done. In this lesson we learn that order, and why it makes sense.

## Operations {#sec-operations}

::: definition Operation {#def-operation}
An **operation** is a way of combining numbers to get a new number. The four operations of arithmetic are adding ($+$), subtracting ($-$), multiplying ($\times$) and dividing ($\div$).
:::

When a calculation has only one operation, or only adding, there is no problem. But when there are several different operations, the order matters, as $2 + 3 \times 4$ shows.

## Multiplying and dividing before adding and subtracting {#sec-times-first}

::: theorem Multiply and divide first {#thm-times-first}
In a calculation without brackets, do all the multiplying and dividing **before** the adding and subtracting. So
$$
2 + 3 \times 4 = 2 + 12 = 14.
$$
:::

::: proof
This is an agreement, but a sensible one. Multiplying is a short way of writing repeated adding: $3 \times 4$ means $4 + 4 + 4$, one single amount, $12$. So $2 + 3 \times 4$ means "$2$, and three fours", which is $2 + 4 + 4 + 4 = 14$. Think of shopping: "a 2p sticker and 3 rulers at 4p" costs $2 + 3 \times 4 = 14$p. Nobody would pay $20$p.
:::

::: example Multiply first {#ex-times-first}
Work out $20 - 8 \div 2$.
::: solution
Divide first: $8 \div 2 = 4$.

Then subtract: $20 - 4 = 16$.

So $20 - 8 \div 2 = 16$. (Working left to right would give $12 \div 2 = 6$, which is wrong.)
:::
:::

::: example Two multiplications {#ex-two-products}
Work out $3 \times 5 + 4 \times 2$.
::: solution
Do both multiplications first: $3 \times 5 = 15$ and $4 \times 2 = 8$.

Then add: $15 + 8 = 23$.
:::
:::

::: quiz
What is $10 - 2 \times 3$?
- [ ] $24$
- [x] $4$
- [ ] $6$
::: solution
Multiply first: $2 \times 3 = 6$. Then $10 - 6 = 4$. The answer $24$ comes from subtracting first, $8 \times 3$, which breaks the rule.
:::
:::

## Brackets first {#sec-brackets}

What if we really do want to add $2$ and $3$ first? Then we use **brackets**.

::: definition Brackets {#def-brackets}
**Brackets** $(\;)$ around part of a calculation mean "work this part out first". For example $(2 + 3) \times 4$ means: add $2$ and $3$, then multiply by $4$.
:::

::: theorem Brackets come first {#thm-brackets}
Work out anything inside brackets before everything else. So
$$
(2 + 3) \times 4 = 5 \times 4 = 20.
$$
:::

::: proof
Brackets are how we show which part belongs together. $(2 + 3) \times 4$ means "$4$ lots of $(2 + 3)$". Make an array with $2 + 3 = 5$ rows of $4$ dots: it has $20$ dots. Without brackets, $2 + 3 \times 4$ would only mean $2$ single dots and $3$ rows of $4$.
:::

::: widget array
rows: 5
cols: 4
max: 10
split: 3
rotate: false
caption: The whole array is $(3 + 2) \times 4 = 5 \times 4 = 20$ dots. The split shows $3 \times 4 + 2 \times 4 = 12 + 8 = 20$ too. But $3 + 2 \times 4$ is only $3 + 8 = 11$: just the bottom part and 3 single dots. Brackets make a big difference!
:::

::: example Brackets change the answer {#ex-brackets}
Work out $3 \times (4 + 5) - 6 \div 2$.
::: solution
**Brackets first:** $4 + 5 = 9$. Now we have $3 \times 9 - 6 \div 2$.

**Then multiply and divide:** $3 \times 9 = 27$ and $6 \div 2 = 3$. Now we have $27 - 3$.

**Then subtract:** $27 - 3 = 24$.
:::
:::

## Left to right {#sec-left-right}

What about a calculation with only $\times$ and $\div$, or only $+$ and $-$?

::: theorem Same rank: left to right {#thm-left-right}
Multiplying and dividing have the **same rank**: when both appear, work from **left to right**. Adding and subtracting also have the same rank: work from left to right.
:::

::: proof
Subtracting $6$ and then $2$ from $18$ means taking away both, which is taking away $8$: $18 - 6 - 2 = 12 - 2 = 10$. If we did $6 - 2$ first we would take away only $4$ and get $14$, which is not what the calculation says. In the same way, $24 \div 4 \times 2$ means "split $24$ into $4$ equal parts, then double one part": $6 \times 2 = 12$.
:::

::: example Left to right {#ex-left-right}
Work out (a) $24 \div 4 \times 2$ and (b) $18 - 6 + 3$.
::: solution
(a) Left to right: $24 \div 4 = 6$, then $6 \times 2 = 12$. (Not $24 \div 8 = 3$.)

(b) Left to right: $18 - 6 = 12$, then $12 + 3 = 15$. (Not $18 - 9 = 9$.)
:::
:::

::: warning "Multiply before divide" is not the rule
Some people remember the order as BIDMAS and think that division (D) always comes before multiplication (M), or addition (A) before subtraction (S). That is not so: $\times$ and $\div$ are equal partners, and so are $+$ and $-$. Between equal partners, the one on the **left** goes first.
:::

## The whole order {#sec-whole}

Putting the rules together:

1. **B**rackets first.
2. Then **I**ndices (powers such as $3^2$, which come later in school).
3. Then **D**ivision and **M**ultiplication, from left to right.
4. Then **A**ddition and **S**ubtraction, from left to right.

The first letters spell **BIDMAS**. Some people say BODMAS, where O stands for "orders", another name for powers. Both mean the same.

::: example A story {#ex-story}
Ravi buys $2$ books at £6 each and $1$ book for £4. He pays with a £20 note. Write one calculation for his change, and work it out.
::: solution
The books cost $2 \times 6 + 4$, and the change is $20$ minus that. The cost must be worked out first, so it goes in brackets:
$$
20 - (2 \times 6 + 4).
$$
Brackets first: inside them, multiply first, $2 \times 6 = 12$, then add, $12 + 4 = 16$.

Then $20 - 16 = 4$. His change is £4.

Without brackets, $20 - 2 \times 6 + 4 = 20 - 12 + 4 = 12$, which is not his change.
:::
:::

::: example Spot the mistake {#ex-mistake}
Tom writes $6 + 4 \times 5 = 50$. What did he do wrong, and what is the right answer? Where could he put brackets so that $50$ is right?
::: solution
Tom worked from left to right: $6 + 4 = 10$, then $10 \times 5 = 50$. But multiplying comes before adding, so the right working is $4 \times 5 = 20$, then $6 + 20 = 26$.

If Tom really meant to add first, he should write brackets: $(6 + 4) \times 5 = 10 \times 5 = 50$.
:::
:::

::: quiz
What is $(8 - 2) \times (1 + 4)$?
- [x] $30$
- [ ] $14$
- [ ] $40$
::: solution
Both brackets first: $8 - 2 = 6$ and $1 + 4 = 5$. Then $6 \times 5 = 30$.
:::
:::

::: remark Calculators
A scientific calculator follows the order of operations: type $2 + 3 \times 4$ and it shows $14$. Some simple calculators work out each step as soon as you press the next key, and show $20$. If you are not sure how a calculator works, test it with $2 + 3 \times 4$, or use brackets.
:::

::: history Signs and agreements
The signs we use were invented over hundreds of years. Robert Recorde, a Welsh doctor and mathematician, introduced the equals sign $=$ in 1557 in his book *The Whetstone of Witte*, because "no two things can be more equal" than two parallel lines. William Oughtred used $\times$ for multiplying in 1631, and Johann Rahn used $\div$ in 1659. The order of operations was not invented by one person: it grew as mathematicians found it convenient to write products without brackets, and it is now the same all over the world.
:::

::: note For parents and teachers
The rule "multiply before adding" sticks better if the child sees why: $3 \times 4$ is one amount, three fours. Story problems ("2 pens and 3 packs of 4 stickers") help. The commonest mistake is simply working left to right; the second is taking BIDMAS too literally (division always before multiplication). Encourage writing each step on a new line, doing only one stage at a time, and using brackets whenever it makes the meaning clearer. This chapter is the doorway to algebra, where expressions like $2 + 3x$ follow exactly the same rules.
:::

## Where this leads {#sec-leads}

The order of operations is used every time you work with a formula, in [[early-algebra/formulas-in-words]] and later in all of algebra. It also matters with negative numbers ([[integers-and-powers/negative-number-arithmetic]]) and with powers ([[integers-and-powers/powers-and-roots]]).

::: summary
- An **operation** is $+$, $-$, $\times$ or $\div$.
- **Brackets** first.
- Then multiply and divide, from left to right.
- Then add and subtract, from left to right.
- BIDMAS (or BODMAS) helps you remember, but $\times$ and $\div$ are equal partners, and so are $+$ and $-$.
- $2 + 3 \times 4 = 14$, because $3 \times 4$ is three fours; $(2 + 3) \times 4 = 20$.
- Use brackets to show which part must be done first.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-five-plus level=1 check="11"}
Work out $5 + 2 \times 3$.
::: solution
Multiply first: $2 \times 3 = 6$. Then $5 + 6 = 11$.
:::
:::

::: exercise {#exr-bracket level=1 check="21"}
Work out $(5 + 2) \times 3$.
::: solution
Brackets first: $5 + 2 = 7$. Then $7 \times 3 = 21$.
:::
:::

::: exercise {#exr-divide level=1 check="17"}
Work out $20 - 12 \div 4$.
::: solution
Divide first: $12 \div 4 = 3$. Then $20 - 3 = 17$.
:::
:::

::: exercise {#exr-left-right level=2 check="12"}
Work out $36 \div 6 \times 2$.
::: solution
$\div$ and $\times$ have the same rank, so go from left to right: $36 \div 6 = 6$, then $6 \times 2 = 12$.
:::
:::

::: exercise {#exr-mixed level=2 check="30"}
Work out $4 \times (10 - 3) + 2$.
::: solution
Brackets: $10 - 3 = 7$. Multiply: $4 \times 7 = 28$. Add: $28 + 2 = 30$.
:::
:::

::: exercise {#exr-fifty level=2 check="8"}
Work out $50 - (3 + 4) \times 6$.
::: solution
Brackets: $3 + 4 = 7$. Multiply: $7 \times 6 = 42$. Subtract: $50 - 42 = 8$.
:::
:::

::: exercise {#exr-largest level=3 check="19"}
Put one pair of brackets into $2 + 3 \times 4 - 1$ to make the answer as large as possible. What is the largest answer?
::: hint
Try putting brackets around each pair of neighbouring numbers, and around three numbers.
:::
::: solution
Try each place:

$(2 + 3) \times 4 - 1 = 20 - 1 = 19$.

$2 + (3 \times 4) - 1 = 13$ (the same as with no brackets).

$2 + 3 \times (4 - 1) = 2 + 9 = 11$.

$(2 + 3 \times 4) - 1 = 14 - 1 = 13$.

$2 + (3 \times 4 - 1) = 2 + 11 = 13$.

The largest is $19$, from $(2 + 3) \times 4 - 1$.
:::
:::

::: exercise {#exr-fours level=3 check="19"}
Work out $4 + 4 \times 4 - 4 \div 4$.
::: hint
Find the multiplication and the division first.
:::
::: solution
Multiply and divide first: $4 \times 4 = 16$ and $4 \div 4 = 1$. Now we have $4 + 16 - 1$.

Left to right: $4 + 16 = 20$, then $20 - 1 = 19$.
:::
:::

::: exercise {#exr-story level=3 check="17"}
Mia has $3$ packs of $4$ pens and $5$ loose pens. Write one calculation for the number of her pens, then work it out.
::: solution
The packs hold $3 \times 4$ pens, and there are $5$ more: $3 \times 4 + 5$.

Multiply first: $3 \times 4 = 12$. Then $12 + 5 = 17$ pens.

No brackets are needed, because multiplying is done before adding anyway.
:::
:::
