A house alarm should sound when the alarm is set and either the front door or a window is opened. One engineer wires it as "(door open OR window open) AND alarm set". A second engineer, working from a different description, wires "(door open AND alarm set) OR (window open AND alarm set) OR (door open AND window open AND alarm set)". Do the two circuits behave the same? Is one of them wasteful? You could try all eight combinations of the three switches by hand, but for a circuit with twenty inputs there are over a million combinations, and the processor in your phone has billions of transistors.

The tool engineers use is **Boolean algebra**: a way of writing logic as algebra, with letters for inputs and symbols for gates, and with laws that let us rewrite an expression into a simpler one that is guaranteed to behave the same way. In [[computer-hardware/logic-gates]] you met AND, OR and NOT gates and their truth tables. This chapter turns those tables into algebra. We will learn the notation, the laws and De Morgan's laws, prove them, and use them to simplify expressions; then we will meet the **Karnaugh map**, a picture that makes simplification almost mechanical. Along the way we will check every answer with a truth table and with a short Python program, because in logic, as in programming, a claim that has not been tested is only a hope.

## Boolean expressions and their notation

In Boolean algebra every variable has one of only two values: $1$ (true, on, high voltage) or $0$ (false, off, low voltage). An input such as "the front door is open" becomes a variable $A$ that is $1$ when the door is open and $0$ when it is shut.

::: definition Boolean operations {#def-boolean-ops}
For Boolean variables $A$ and $B$:

- **NOT** $A$, written $\overline{A}$ (or $\lnot A$), is $1$ when $A = 0$ and $0$ when $A = 1$.
- $A$ **AND** $B$, written $A \cdot B$ (or $A \land B$, or just $AB$), is $1$ only when both $A = 1$ and $B = 1$.
- $A$ **OR** $B$, written $A + B$ (or $A \lor B$), is $1$ when at least one of $A$, $B$ is $1$.
- $A$ **XOR** $B$ (exclusive OR), written $A \oplus B$, is $1$ when exactly one of $A$, $B$ is $1$.

A **Boolean expression** is built from variables, the constants $0$ and $1$, these operations and brackets. Without brackets, NOT is applied first, then AND, then OR — just as multiplication comes before addition in ordinary arithmetic.
:::

The table below shows all four operations for every combination of two inputs.

| $A$ | $B$ | $\overline{A}$ | $A \cdot B$ | $A + B$ | $A \oplus B$ |
|---|---|---|---|---|---|
| 0 | 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 | 1 | 0 |

Two notations are common in exam papers. The AQA specification writes $\overline{A}$, $A \cdot B$, $A + B$ and $A \oplus B$, the notation used in this chapter. OCR and many logic books write $\lnot A$, $A \land B$, $A \lor B$ and $A \veebar B$. They mean the same thing; use whichever your course uses, and do not mix them in one answer.

The "$+$" and "$\cdot$" are deliberate: AND behaves very like multiplication of $0$s and $1$s ($1 \cdot 1 = 1$, anything times $0$ is $0$). OR is *nearly* like addition, except that $1 + 1 = 1$ — there is no "2" in Boolean algebra. Keep that one difference in mind and much of the algebra will feel familiar.

An overbar can cover a whole expression: $\overline{A \cdot B}$ means NOT $(A \cdot B)$, which is not the same as $\overline{A} \cdot \overline{B}$. The length of the bar acts as brackets.

::: widget gates
gate: xor
caption: One gate with two switches. Use the gate buttons to try AND, OR, NOT, XOR, NAND, NOR and XNOR, and click the rows of the truth table to set the switches. Notice that XOR differs from OR in exactly one row (both inputs on), and that each "N" gate is the one before it with every output flipped.
:::

### Truth tables

::: definition Truth table {#def-truth-table}
The **truth table** of a Boolean expression lists every combination of values of its variables, one per row, with the value of the expression in each row. An expression with $n$ variables has $2^n$ rows. Rows are written in binary counting order: $000$, $001$, $010$, … , $111$ for three variables.
:::

Two expressions are **equivalent**, written with $=$, when they have the same value in every row of the truth table. Equivalent expressions describe circuits that behave identically, even if they are built from different gates.

::: example The alarm as a truth table {#ex-alarm}
Let $A$ = "door open", $B$ = "alarm set", $C$ = "window open". Write the alarm condition as a Boolean expression and give its truth table. In how many of the rows does the alarm sound?
::: solution
"Door open or window open, and alarm set" is

$$
Q = (A + C) \cdot B .
$$

The brackets matter: without them, $A + C \cdot B$ would mean $A + (C \cdot B)$, an alarm that sounds whenever the door opens, set or not. Working out $A + C$ first and then ANDing with $B$:

| $A$ | $B$ | $C$ | $A + C$ | $Q = (A+C) \cdot B$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 1 |

The alarm sounds in $3$ of the $8$ rows: $B = 1$ with at least one of $A$, $C$ equal to $1$. A Python program produces the same table, which is a useful check when the table is long:

```python
from itertools import product

def table(f, names):
    print(*names, "Q")
    for row in product([0, 1], repeat=len(names)):
        print(*row, int(f(*row)))

# alarm: A = door open, B = alarm set, C = window open
table(lambda A, B, C: (A or C) and B, ["A", "B", "C"])
```

Output:

```text
A B C Q
0 0 0 0
0 0 1 0
0 1 0 0
0 1 1 1
1 0 0 0
1 0 1 0
1 1 0 1
1 1 1 1
```

`itertools.product([0, 1], repeat=3)` produces the eight rows in binary counting order, and `int(...)` turns Python's result (which may be `0`, `1`, `True` or `False`) into a digit.
:::
:::

## The laws of Boolean algebra

Ordinary algebra has laws such as $x \cdot 1 = x$ and $x(y + z) = xy + xz$ that let us rewrite expressions. Boolean algebra has its own laws. Most look familiar; a few are new and are where the power lies.

::: theorem Laws of Boolean algebra {#thm-laws}
For all Boolean variables $A$, $B$, $C$:

| law | AND form | OR form |
|---|---|---|
| identity | $A \cdot 1 = A$ | $A + 0 = A$ |
| null (annulment) | $A \cdot 0 = 0$ | $A + 1 = 1$ |
| idempotent | $A \cdot A = A$ | $A + A = A$ |
| complement | $A \cdot \overline{A} = 0$ | $A + \overline{A} = 1$ |
| double negation | $\overline{\overline{A}} = A$ | |
| commutative | $A \cdot B = B \cdot A$ | $A + B = B + A$ |
| associative | $(A \cdot B) \cdot C = A \cdot (B \cdot C)$ | $(A + B) + C = A + (B + C)$ |
| distributive | $A \cdot (B + C) = A \cdot B + A \cdot C$ | $A + B \cdot C = (A + B) \cdot (A + C)$ |
| absorption | $A \cdot (A + B) = A$ | $A + A \cdot B = A$ |
:::

::: proof
Each law involves at most three variables, so it can be proved by **perfect induction**: checking every row of the truth table, of which there are at most eight. For example, the second distributive law, which has no counterpart in ordinary arithmetic:

| $A$ | $B$ | $C$ | $B \cdot C$ | $A + B \cdot C$ | $A + B$ | $A + C$ | $(A+B)\cdot(A+C)$ |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 | 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 1 | 1 | 1 | 1 |
| 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| 1 | 1 | 0 | 0 | 1 | 1 | 1 | 1 |
| 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

The fifth and last columns agree in all eight rows. The other laws are checked the same way; the one-variable laws need only the two rows $A = 0$ and $A = 1$ (for instance, $A + \overline{A}$ is $0 + 1 = 1$ or $1 + 0 = 1$). The absorption laws also follow from the others: $A + A \cdot B = A \cdot 1 + A \cdot B = A \cdot (1 + B) = A \cdot 1 = A$, using identity, distributivity and null.
:::

Notice that the laws come in pairs. Swap every $\cdot$ with $+$ and every $0$ with $1$ in one law and you get the other law of the pair. This is the **principle of duality**, and it halves the number of laws you need to remember.

::: warning Ordinary algebra habits that break
Three steps that are right in ordinary algebra are wrong here, and three that look wrong are right.

- $A + A$ is $A$, not $2A$; $A \cdot A$ is $A$, not $A^2$. There are no coefficients or powers in Boolean algebra.
- You cannot "cancel": $A \cdot B = A \cdot C$ does **not** imply $B = C$ (take $A = 0$). Likewise $A + B = A + C$ does not imply $B = C$.
- $A + B \cdot C = (A + B) \cdot (A + C)$ **is** true, although the same step with numbers is false ($1 + 2 \cdot 3 = 7$ but $(1+2)(1+3) = 12$).

When in doubt, test a step on the truth table — or with the short program in [[#ex-python-check]].
:::

### Simplifying with the laws

Simplifying means rewriting an expression into an equivalent one with fewer operations, so that its circuit needs fewer gates. Each step must use one of the laws, and it is good practice to name the law, as in a maths proof.

::: example Three terms become one gate {#ex-simplify-or}
Simplify $Q = A \cdot B + A \cdot \overline{B} + \overline{A} \cdot B$.
::: solution
$$
\begin{aligned}
Q &= A \cdot (B + \overline{B}) + \overline{A} \cdot B && \text{distributive (taking out } A\text{)}\\
  &= A \cdot 1 + \overline{A} \cdot B && \text{complement}\\
  &= A + \overline{A} \cdot B && \text{identity}\\
  &= (A + \overline{A}) \cdot (A + B) && \text{distributive, OR form}\\
  &= 1 \cdot (A + B) && \text{complement}\\
  &= A + B && \text{identity.}
\end{aligned}
$$

Three AND gates, an OR gate and two NOT gates become a single OR gate. A truth table confirms it: the original is $1$ in the rows $01$, $10$ and $11$ — exactly the rows where $A + B$ is $1$.

The step from $A + \overline{A} \cdot B$ to $A + B$ is used so often that it is worth remembering on its own: *if $A$ is false, then $\overline{A}$ is true and adds nothing to the condition.*
:::
:::

::: example Absorption in a condition {#ex-absorb}
A program contains the test `if logged_in or (logged_in and is_admin):`. Simplify the condition.
::: solution
Writing $L$ for `logged_in` and $D$ for `is_admin`, the condition is $L + L \cdot D$, which by absorption equals $L$. The test is simply `if logged_in:`. If the programmer meant something else — such as allowing admins in even when not logged in — the bug is now visible. Simplifying a condition is often the quickest way to find out what it really says.
:::
:::

## De Morgan's laws

The most useful laws of all tell us how NOT interacts with AND and OR.

::: theorem De Morgan's laws {#thm-de-morgan}
For all Boolean variables $A$ and $B$,

$$
\overline{A \cdot B} = \overline{A} + \overline{B}, \qquad \overline{A + B} = \overline{A} \cdot \overline{B}.
$$ {#eq-de-morgan}

More generally, $\overline{A_1 \cdot A_2 \cdots A_n} = \overline{A_1} + \overline{A_2} + \cdots + \overline{A_n}$ and $\overline{A_1 + A_2 + \cdots + A_n} = \overline{A_1} \cdot \overline{A_2} \cdots \overline{A_n}$.
:::

::: proof
For the first law, compare the two sides on all four rows:

| $A$ | $B$ | $A \cdot B$ | $\overline{A \cdot B}$ | $\overline{A}$ | $\overline{B}$ | $\overline{A} + \overline{B}$ |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 1 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 0 | 0 | 0 | 0 |

The fourth and last columns agree. The second law is the dual of the first. In words: "not both" means "at least one is not", and "neither" means "this is not and that is not". The general form follows by applying the two-variable law repeatedly, using associativity: $\overline{A \cdot B \cdot C} = \overline{A \cdot (B \cdot C)} = \overline{A} + \overline{B \cdot C} = \overline{A} + \overline{B} + \overline{C}$.
:::

A handy way to apply them: to push a NOT inside a bracket, **break the bar and change the sign** — negate each part and swap $\cdot$ with $+$.

::: widget truthtable
formula: ~(A & B)
compare: ~A | ~B
caption: De Morgan's first law: the two formulas agree on all four rows. Now change the second formula to `~A & ~B` — the most common mistake when negating by hand, which forgets to change the sign — and look for the two rows where it differs from the first.
:::

::: example NAND and OR make XOR {#ex-xor-nand}
Show that $\overline{A \cdot B} \cdot (A + B) = A \oplus B$.
::: solution
$$
\begin{aligned}
\overline{A \cdot B} \cdot (A + B) &= (\overline{A} + \overline{B}) \cdot (A + B) && \text{De Morgan}\\
&= \overline{A} \cdot A + \overline{A} \cdot B + \overline{B} \cdot A + \overline{B} \cdot B && \text{distributive (multiplying out)}\\
&= 0 + \overline{A} \cdot B + A \cdot \overline{B} + 0 && \text{complement, commutative}\\
&= A \cdot \overline{B} + \overline{A} \cdot B && \text{identity.}
\end{aligned}
$$

The last expression is $1$ exactly when one of $A$, $B$ is $1$ and the other $0$ — the definition of $A \oplus B$. In words: "not both, but at least one" is "exactly one". This identity, $A \oplus B = A \cdot \overline{B} + \overline{A} \cdot B$, is how XOR is written with AND, OR and NOT, and we will use it in [[computer-architecture/adders-and-flip-flops]].
:::
:::

::: quiz
Which expressions are equivalent to $\overline{A + \overline{B}}$?
- [x] $\overline{A} \cdot B$
- [ ] $\overline{A} + B$
- [ ] $\overline{A} \cdot \overline{B}$
- [x] $\overline{A + \overline{B}} \cdot B$
::: solution
By De Morgan, $\overline{A + \overline{B}} = \overline{A} \cdot \overline{\overline{B}} = \overline{A} \cdot B$ (double negation). The last option is $\overline{A} \cdot B \cdot B = \overline{A} \cdot B$ by the idempotent law, so it is equivalent too. $\overline{A} + B$ forgets to change the sign, and $\overline{A} \cdot \overline{B}$ forgets that the bar on $B$ cancels.
:::
:::

### Checking a simplification by computer

Every algebraic simplification can be checked by brute force: evaluate both expressions in every row. With $n$ variables there are $2^n$ rows, which is nothing for a computer when $n$ is below about 25.

::: example A brute-force equivalence checker {#ex-python-check}
Write a Python function that decides whether two Boolean functions of $n$ inputs are equivalent, and use it to test De Morgan's first law and the common mistake $\overline{A \cdot B} = \overline{A} \cdot \overline{B}$.
::: solution
```python
from itertools import product

def equivalent(f, g, n):
    """Return True if f and g agree on every combination of n inputs."""
    for row in product([False, True], repeat=n):
        if f(*row) != g(*row):
            print("differ at", [int(v) for v in row])
            return False
    return True

# De Morgan's laws
print(equivalent(lambda a, b: not (a and b), lambda a, b: (not a) or (not b), 2))
print(equivalent(lambda a, b: not (a or b), lambda a, b: (not a) and (not b), 2))
# the common mistake
print(equivalent(lambda a, b: not (a and b), lambda a, b: (not a) and (not b), 2))
```

Output:

```text
True
True
differ at [0, 1]
False
```

The checker stops at the first row where the functions disagree and reports it — a **counterexample**. For $A = 0$, $B = 1$, the expression $\overline{A \cdot B}$ is $1$ but $\overline{A} \cdot \overline{B} = 1 \cdot 0 = 0$. One counterexample is enough to show that two expressions are *not* equivalent; to show that they *are* equivalent, every row must be checked (or a chain of laws given).
:::
:::

## From a truth table to an expression

Often we start not from an expression but from a description of what a circuit must do, which we can write as a truth table. How do we get an expression from the table?

::: definition Minterm and sum of products {#def-sop}
A **minterm** of the variables $A, B, C, \dots$ is an AND of every variable, each either plain or NOTed, such as $\overline{A} \cdot B \cdot C$. It is $1$ in exactly one row of the truth table: the row where each plain variable is $1$ and each NOTed variable is $0$. A **sum of products** (SOP) is an OR of AND terms. Numbering the rows from $0$ in binary counting order, minterm $m_i$ is the minterm that is $1$ in row $i$, and a function is often given as a list of its $1$ rows, such as $Q = \sum m(3, 5, 6, 7)$.
:::

::: algorithm Sum of products from a truth table {#alg-sop}
```text
1. For each row of the truth table in which the output is 1:
       write the minterm for that row: AND together every input,
       with a bar over each input that is 0 in that row
2. OR all these minterms together
3. Simplify the result (with the laws, or with a Karnaugh map)
```
:::

The result of step 2 is correct by construction: each minterm is $1$ in its own row and $0$ everywhere else, so the OR of the minterms is $1$ in exactly the chosen rows. It also proves a remarkable fact: **every** truth table, however complicated, can be built from AND, OR and NOT alone.

::: example The majority function {#ex-majority}
Three judges each press a button ($A$, $B$, $C$). A light $Q$ shows "pass" when at least two of them press. Find a sum of products for $Q$ and simplify it.
::: solution
The output is $1$ in rows $011$, $101$, $110$ and $111$ (rows 3, 5, 6, 7), so

$$
Q = \overline{A} \cdot B \cdot C + A \cdot \overline{B} \cdot C + A \cdot B \cdot \overline{C} + A \cdot B \cdot C .
$$

To simplify, we use the idempotent law to copy $A \cdot B \cdot C$ twice more ($X = X + X + X$) and pair it with each of the other three terms:

$$
\begin{aligned}
Q &= (\overline{A} B C + A B C) + (A \overline{B} C + A B C) + (A B \overline{C} + A B C)\\
  &= (\overline{A} + A) B C + A (\overline{B} + B) C + A B (\overline{C} + C)\\
  &= B \cdot C + A \cdot C + A \cdot B .
\end{aligned}
$$

"At least two of the three" is "some pair is both on": $Q = A \cdot B + A \cdot C + B \cdot C$. The trick of reusing a term is not easy to spot by algebra alone; the Karnaugh map below makes it obvious.
:::
:::

## Karnaugh maps

Algebra can simplify any expression, but choosing which law to apply next takes experience, and it is easy to miss a simplification. A **Karnaugh map** (K-map) rearranges the truth table as a grid so that the simplifications become visible as rectangles.

::: definition Karnaugh map {#def-kmap}
A **Karnaugh map** of a function of 2, 3 or 4 variables is its truth table drawn as a grid, one cell per row of the table. The variables are split between the rows and the columns, and each is labelled in **Gray code** order — $00$, $01$, $11$, $10$ — so that neighbouring cells differ in exactly one variable. The left and right edges count as neighbours, and so do the top and bottom edges: the map wraps around.
:::

The Gray-code order is the whole point. In ordinary counting order, $01$ is followed by $10$, which changes two bits at once; in Gray code, $01$ is followed by $11$. Because neighbouring cells differ in one variable, two neighbouring $1$s are like $X \cdot B + X \cdot \overline{B}$, which simplifies to $X$: the variable that changes drops out.

::: algorithm Simplifying with a Karnaugh map {#alg-kmap}
```text
1. Draw the map with Gray-code labels and copy the 1s from the truth table
2. Cover every 1 with rectangles ("groups") such that
       each group contains only 1s
       each group has 1, 2, 4, 8 or 16 cells (a power of two)
       each group is as large as possible (groups may overlap and wrap round edges)
       there are as few groups as possible
3. For each group, write the AND of the variables that keep the same value
       across the whole group (plain if always 1, barred if always 0);
       variables that change inside the group drop out
4. OR the group terms together
```
:::

A group of $2^k$ cells removes $k$ variables. In a 3-variable map, a pair gives a term of 2 variables and a group of four gives a single variable.

::: example A Karnaugh map for the majority function {#ex-kmap-majority}
Simplify the majority function $Q = \sum m(3, 5, 6, 7)$ of [[#ex-majority]] with a Karnaugh map.
::: solution
Put $A$ on the rows and $BC$ on the columns, in Gray-code order:

| | $BC = 00$ | $01$ | $11$ | $10$ |
|---|---|---|---|---|
| $A = 0$ | 0 | 0 | **1** | 0 |
| $A = 1$ | 0 | **1** | **1** | **1** |

There are three pairs, all containing the cell $A = 1, BC = 11$:

- the vertical pair in column $BC = 11$: $B = 1$ and $C = 1$ throughout, $A$ changes, so the term is $B \cdot C$;
- the pair $A = 1$, $BC = 01$ and $11$: $A = 1$, $C = 1$, $B$ changes, giving $A \cdot C$;
- the pair $A = 1$, $BC = 11$ and $10$: $A = 1$, $B = 1$, $C$ changes, giving $A \cdot B$.

So $Q = A \cdot B + A \cdot C + B \cdot C$, as found by algebra — but now we can *see* that the cell $ABC = 111$ has to be shared by all three groups, which is exactly the reuse trick from before. No group of four is possible, so this is as simple as a sum of products can be.
:::
:::

::: example A four-variable map with wrap-around {#ex-kmap-4}
Simplify $F(A, B, C, D) = \sum m(0, 2, 5, 7, 8, 10, 13, 15)$.
::: solution
Rows are $AB$, columns $CD$, both in Gray-code order. The minterm number of a cell is the 4-bit number $ABCD$; for example the cell $AB = 01$, $CD = 11$ is $0111_2 = 7$.

| | $CD = 00$ | $01$ | $11$ | $10$ |
|---|---|---|---|---|
| $AB = 00$ | **1** | 0 | 0 | **1** |
| $AB = 01$ | 0 | **1** | **1** | 0 |
| $AB = 11$ | 0 | **1** | **1** | 0 |
| $AB = 10$ | **1** | 0 | 0 | **1** |

- The four middle cells form a $2 \times 2$ square. Across it, $B = 1$ and $D = 1$ always, while $A$ and $C$ both change: the term is $B \cdot D$.
- The four **corners** are also a group, because the map wraps around in both directions: the left and right columns are neighbours ($CD = 00$ and $10$ differ only in $C$), and so are the top and bottom rows. Across the corners, $B = 0$ and $D = 0$: the term is $\overline{B} \cdot \overline{D}$.

So $F = B \cdot D + \overline{B} \cdot \overline{D}$. Eight minterms of four variables each have become two terms of two variables. (In fact $F$ is $1$ exactly when $B = D$, so it is $\overline{B \oplus D}$.)
:::
:::

::: warning Groups must be rectangles of 1, 2, 4, 8 or 16
A group of three cells, an L-shape, or a diagonal pair is never allowed: only rectangles whose size is a power of two correspond to terms. And the labels must be in Gray-code order ($00$, $01$, $11$, $10$), not counting order ($00$, $01$, $10$, $11$) — with counting order, neighbouring cells can differ in two variables and the groups give wrong answers. Finally, do not forget the wrap-around: the corners and the edges are neighbours, and missing them leaves terms that could have been larger.
:::

::: quiz
In a 4-variable Karnaugh map, a group of four cells fills the whole column $CD = 01$. What is its term?
- [ ] $C \cdot D$
- [x] $\overline{C} \cdot D$
- [ ] $\overline{A} \cdot \overline{B}$
- [ ] $D$
::: solution
Down the column, $A$ and $B$ take all four combinations, so both drop out. $C = 0$ and $D = 1$ throughout, so the term is $\overline{C} \cdot D$. A group of four cells in a 4-variable map always leaves $4 - 2 = 2$ variables.
:::
:::

::: widget truthtable
formula: (A & B) | (A & C) | (B & C)
compare: (~A & B & C) | (A & ~B & C) | (A & B & ~C) | (A & B & C)
caption: The simplified majority function against its full sum of four minterms. The two columns agree on all eight rows, so the Karnaugh map did not change the behaviour. Try deleting one of the three pairs from the first formula, say `(B & C)`, and find the row the shorter formula gets wrong.
:::

::: history
George Boole's *An Investigation of the Laws of Thought* (1854) treated logical reasoning as algebra on symbols with values $0$ and $1$. De Morgan's laws are named after Augustus De Morgan, Boole's friend and correspondent, who stated them in his *Formal Logic* of 1847. For eighty years Boolean algebra was a branch of philosophy and mathematics. Then, in 1938, Claude Shannon's paper "A Symbolic Analysis of Relay and Switching Circuits", from his master's thesis at MIT, showed that circuits of switches obey exactly Boole's laws, so that circuits could be designed and simplified on paper. Edward Veitch (1952) and Maurice Karnaugh (1953, at Bell Labs) then turned the algebra into the maps used in this chapter.
:::

## Where this leads

Boolean algebra is the language of the next three chapters. In [[computer-architecture/logic-circuits]] every expression becomes a drawing of gates, and we show that NAND gates alone can build anything. In [[computer-architecture/adders-and-flip-flops]] the identity $A \oplus B = A \cdot \overline{B} + \overline{A} \cdot B$ and the majority function of [[#ex-majority]] reappear as the sum and carry of a full adder. The same laws, written with `and`, `or` and `not`, simplify conditions in programs; and the general study of logic continues in [Maths Atlas: propositional logic](/a/maths/lesson.php?c=proofs&l=propositional-logic).

::: summary
- Boolean variables take the values $0$ and $1$; NOT ($\overline{A}$) comes before AND ($A \cdot B$), which comes before OR ($A + B$); XOR ($A \oplus B$) is $1$ when exactly one input is $1$.
- Two expressions are equivalent when they agree in all $2^n$ rows of the truth table; a single disagreeing row is a counterexample.
- The laws of [[#thm-laws]] — identity, null, idempotent, complement, double negation, commutative, associative, distributive and absorption — come in dual pairs; two of them, $A + A = A$ and $A + B \cdot C = (A + B)(A + C)$, differ from ordinary arithmetic.
- De Morgan's laws: $\overline{A \cdot B} = \overline{A} + \overline{B}$ and $\overline{A + B} = \overline{A} \cdot \overline{B}$ — break the bar and change the sign.
- Any truth table can be written as a sum of products: one minterm for each row whose output is $1$.
- A Karnaugh map labels rows and columns in Gray code; covering the $1$s with the fewest, largest rectangles of $1, 2, 4, 8$ cells (wrapping round the edges) gives a simplest sum of products.
:::

## Exercises

::: exercise Counting rows {level=1 check="5"}
Write out the truth table of $Q = \overline{A} + B \cdot C$. In how many of its rows is $Q = 1$? (Enter the number.)
::: solution
| $A$ | $B$ | $C$ | $\overline{A}$ | $B \cdot C$ | $Q$ |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 0 | 1 |
| 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 0 | 0 |
| 1 | 1 | 0 | 0 | 0 | 0 |
| 1 | 1 | 1 | 0 | 1 | 1 |

$Q = 1$ in $5$ rows: all four rows with $A = 0$, and the row $111$. Remember that AND is done before OR, so the expression means $\overline{A} + (B \cdot C)$.
:::
:::

::: exercise Bigger tables {level=1 check="32"}
A circuit has five inputs. How many rows does its truth table have? (Enter the number.)
::: solution
Each input can be $0$ or $1$ independently, so there are $2^5 = 32$ rows. Every extra input doubles the length of the table, which is why truth tables become impractical by hand beyond four or five inputs, and why algebra and computers are used instead.
:::
:::

::: exercise Applying De Morgan {level=1}
Use De Morgan's laws to remove the long bars: (a) $\overline{A \cdot \overline{B} \cdot C}$; (b) $\overline{\overline{A} + B}$.
::: solution
(a) Break the bar and change the sign: $\overline{A} + \overline{\overline{B}} + \overline{C} = \overline{A} + B + \overline{C}$ (double negation on $B$).

(b) $\overline{\overline{A}} \cdot \overline{B} = A \cdot \overline{B}$.

Check (b) on one row: $A = 1$, $B = 0$ gives $\overline{\overline{1} + 0} = \overline{0 + 0} = 1$ and $1 \cdot \overline{0} = 1$. They agree, as they must on every row.
:::
:::

::: exercise Simplify with laws {level=2}
Simplify, naming the law used at each step: (a) $A \cdot (\overline{A} + B)$; (b) $(A + B) \cdot (A + \overline{B})$.
::: solution
(a)
$$
\begin{aligned}
A \cdot (\overline{A} + B) &= A \cdot \overline{A} + A \cdot B && \text{distributive}\\
&= 0 + A \cdot B && \text{complement}\\
&= A \cdot B && \text{identity.}
\end{aligned}
$$

(b)
$$
\begin{aligned}
(A + B) \cdot (A + \overline{B}) &= A + B \cdot \overline{B} && \text{distributive, OR form (read right to left)}\\
&= A + 0 && \text{complement}\\
&= A && \text{identity.}
\end{aligned}
$$

(b) is the dual of $A \cdot B + A \cdot \overline{B} = A$: swapping $\cdot$ and $+$ in a correct simplification gives another correct one.
:::
:::

::: exercise A three-variable map {level=2}
Use a Karnaugh map to simplify $F(A, B, C) = \sum m(0, 1, 2, 5)$, and check your answer by listing the rows where it is $1$.
::: solution
| | $BC = 00$ | $01$ | $11$ | $10$ |
|---|---|---|---|---|
| $A = 0$ | **1** | **1** | 0 | **1** |
| $A = 1$ | 0 | **1** | 0 | 0 |

- Cells $m_0$ ($000$) and $m_2$ ($010$) are neighbours **by wrap-around** (columns $00$ and $10$). Across them $A = 0$ and $C = 0$: term $\overline{A} \cdot \overline{C}$.
- Cells $m_1$ ($001$) and $m_5$ ($101$) form a vertical pair in column $01$: $B = 0$, $C = 1$, giving $\overline{B} \cdot C$.

These two groups cover all four $1$s, so $F = \overline{A} \cdot \overline{C} + \overline{B} \cdot C$. Check: $\overline{A} \cdot \overline{C}$ is $1$ for $ABC = 000, 010$, and $\overline{B} \cdot C$ for $001, 101$: rows $0, 2, 1, 5$, as required. (The pair $m_0$, $m_1$ is also a valid group, but it is not needed: both its cells are already covered.)
:::
:::

::: exercise Find the bug {level=2}
A student simplifies the condition "not (raining or cold)" to `not raining or not cold` in a program that decides whether to go for a walk. Find a situation in which the program gives the wrong answer, and correct it.
::: solution
The student applied De Morgan without changing the sign. By [[#eq-de-morgan]], $\overline{R + C} = \overline{R} \cdot \overline{C}$, so the correct condition is `not raining and not cold`. The two differ whenever exactly one of the conditions holds: for example, raining but warm ($R = 1$, $C = 0$). The intended condition "not (raining or cold)" is false — it is raining — but the student's `not raining or not cold` is `False or True`, which is true, so the program sends you out into the rain.
:::
:::

::: exercise The consensus theorem {level=3}
Prove, using the laws of Boolean algebra, that $A \cdot B + \overline{A} \cdot C + B \cdot C = A \cdot B + \overline{A} \cdot C$. (Hint: multiply the last term by $A + \overline{A}$.)
::: solution
$$
\begin{aligned}
A B + \overline{A} C + B C &= A B + \overline{A} C + (A + \overline{A}) B C && \text{complement, identity}\\
&= A B + \overline{A} C + A B C + \overline{A} B C && \text{distributive}\\
&= (A B + A B C) + (\overline{A} C + \overline{A} C B) && \text{commutative, associative}\\
&= A B + \overline{A} C && \text{absorption, twice.}
\end{aligned}
$$

The term $B \cdot C$ is redundant: if $B$ and $C$ are both $1$, then whichever value $A$ has, one of $A \cdot B$ and $\overline{A} \cdot C$ is already $1$. In a Karnaugh map the redundant term is a group whose cells are all covered by other groups. A brute-force check with the program of [[#ex-python-check]] confirms that both sides are $1$ in rows $1, 3, 6, 7$ and nowhere else.
:::
:::

::: exercise A map with groups of eight {level=3}
Simplify $F(A, B, C, D) = \sum m(0, 1, 2, 3, 4, 6, 8, 9, 10, 11, 12, 14)$ with a Karnaugh map. How many gates does your answer need, counting each NOT as a gate?
::: solution
| | $CD = 00$ | $01$ | $11$ | $10$ |
|---|---|---|---|---|
| $AB = 00$ | **1** | **1** | **1** | **1** |
| $AB = 01$ | **1** | 0 | 0 | **1** |
| $AB = 11$ | **1** | 0 | 0 | **1** |
| $AB = 10$ | **1** | **1** | **1** | **1** |

- The top and bottom rows ($AB = 00$ and $10$) are neighbours by wrap-around and are full: a group of eight in which $B = 0$ throughout. Term: $\overline{B}$.
- The left and right columns ($CD = 00$ and $10$) are neighbours by wrap-around and are full: a group of eight in which $D = 0$. Term: $\overline{D}$.

So $F = \overline{B} + \overline{D}$, which needs three gates (two NOTs and an OR). By De Morgan it is also $\overline{B \cdot D}$ — a single NAND gate. Twelve minterms of four variables have become one gate: $F$ is $0$ only when $B = D = 1$, which is the four cells left blank in the middle of the map.
:::
:::

::: exercise Is it a tautology? {level=3}
Simplify $Q = \overline{A + \overline{B}} + \overline{\overline{A} \cdot B}$, and say what you notice. Then write a Python one-line check, using `itertools.product`, that confirms your answer.
::: solution
By De Morgan, $\overline{A + \overline{B}} = \overline{A} \cdot B$ and $\overline{\overline{A} \cdot B} = A + \overline{B}$. So

$$
Q = \overline{A} \cdot B + A + \overline{B} = (A + \overline{A} \cdot B) + \overline{B} = A + B + \overline{B} = A + 1 = 1,
$$

using $A + \overline{A} \cdot B = A + B$ (from [[#ex-simplify-or]]), complement and null. $Q$ is $1$ whatever the inputs: it is a **tautology**, and its circuit could be replaced by a wire to "on". That is no surprise once we notice that the two terms are NOTs of each other: $\overline{A} \cdot B$ and $\overline{\overline{A} \cdot B}$, so $Q = X + \overline{X}$.

```python
from itertools import product
print(all((not (a or not b)) or (not ((not a) and b)) for a, b in product([False, True], repeat=2)))
```

Output:

```text
True
```
:::
:::
