Nisha's mum has a rule: "You can go to the park if you have done your homework **and** it is **not** raining." Nisha wants to check what the rule means, so she thinks of some days. "Homework done, sunny: park. Homework not done, sunny: no park. Homework done, raining: no park." She is pleased. But she has forgotten one kind of day: homework not done **and** raining. This one is quick to answer (no park), but in a bigger rule a forgotten case is exactly where mistakes hide.

How can we be **sure** we have thought of every case? We list them all in a table, in a fixed order, so that none can be missed. That table is called a **truth table**. In this chapter we learn to write the rows of a truth table, fill in tables for AND, OR and NOT and for bigger rules, and use tables to check whether two rules say the same thing.

## Every combination {#sec-combinations}

A condition such as "it is raining" can only be true or false. With **one** condition, there are two cases. With **two** conditions, each can be true or false, so there are four cases:

| homework done | raining |
|---|---|
| T | T |
| T | F |
| F | T |
| F | F |

We write **T** for true and **F** for false to keep the table small. Some books, and the logic gates in [[computer-hardware/logic-gates]], use **1** and **0** instead.

::: definition Truth table {#def-truth-table}
A **truth table** lists **every combination** of true and false for some conditions, one combination per row. Extra columns show whether a rule is true or false in each row.
:::

With a third condition, each of the four rows splits into two: one with the new condition true and one with it false. So three conditions give 8 rows. This is the same doubling we saw in [[logic-and-decisions/decision-trees#thm-doubling]].

::: theorem Each condition doubles the rows {#thm-rows}
A truth table for 1 condition has 2 rows, for 2 conditions 4 rows, for 3 conditions 8 rows, for 4 conditions 16 rows. Every extra condition **doubles** the number of rows.
:::

To be sure no row is missing and none is repeated, always write the rows in the same pattern. In the **last** column, T and F take turns: T, F, T, F, … In the column before it, they go in pairs: T, T, F, F, … In the column before that, in fours. The first row is all T and the last row is all F.

::: example The rows for three conditions {#ex-eight-rows}
Write all the rows of a truth table for three conditions A, B and C.

::: solution
Column C takes turns (T F T F …), column B goes in pairs (T T F F …) and column A goes in fours (T T T T F F F F).

| A | B | C |
|---|---|---|
| T | T | T |
| T | T | F |
| T | F | T |
| T | F | F |
| F | T | T |
| F | T | F |
| F | F | T |
| F | F | F |

There are **8** rows, as the doubling rule says: 2 × 2 × 2 = 8. Each row is different, and every possible combination appears exactly once.
:::
:::

## Tables for AND, OR and NOT {#sec-basic}

The meanings of AND, OR and NOT from [[logic-and-decisions/and-or-not]] fit into small truth tables.

| A | NOT A |
|---|---|
| T | F |
| F | T |

| A | B | A AND B | A OR B |
|---|---|---|---|
| T | T | T | T |
| T | F | F | T |
| F | T | F | T |
| F | F | F | F |

Look down the columns. A AND B is true in only **one** row, the row where both are true. A OR B is false in only **one** row, the row where both are false.

The figure below builds truth tables for you. Type a rule in the box, using words such as `and`, `or` and `not`, and it lists every row.

::: widget truthtable
formula: A and B
caption: The truth table of A AND B; the T answers are in bold. Change the rule to "A or B", then to "not A". Then try "A and not A": is it ever true? Hover over a cell to see which cells it was worked out from. (The figure writes AND as ∧, OR as ∨ and NOT as ¬; the button "1 / 0" changes T and F to 1 and 0.)
:::

## A truth table for a rule {#sec-building}

To find out exactly what a rule means, we give it a column of its own and work it out in every row.

::: algorithm Making a truth table for a rule {#alg-truth-table}
1. Find the small conditions in the rule. Give each one a column.
2. Write every combination of T and F, in the fixed pattern.
3. Add a column for each part of the rule: first every NOT, then anything in brackets, then the whole rule.
4. Fill in the table **one row at a time**, from left to right.
5. Read the last column: the rule is true in exactly the rows marked T.
:::

::: example The park rule {#ex-park}
Make a truth table for Nisha's rule "homework done AND NOT raining". In which rows can she go to the park?

::: solution
Two conditions, so 4 rows. We add a column for NOT raining first, then one for the whole rule.

| homework | raining | NOT raining | homework AND NOT raining |
|---|---|---|---|
| T | T | F | F |
| T | F | T | **T** |
| F | T | F | F |
| F | F | T | F |

Nisha can go to the park in **one** row only: homework done and not raining. Row 3 is the case she forgot: homework not done and raining. The table shows it straight away: no park. Row 4, homework not done on a dry day, gives no park too, because the homework is not done.

::: widget truthtable
formula: homework and not raining
caption: The park rule. The figure puts the conditions in alphabetical order (homework, then raining), the same order as our table. Check that its last column matches ours. Then change the rule to "homework or not raining": in how many rows is that rule true?
:::
:::
:::

::: example The shed alarm {#ex-alarm}
A shed has an alarm with a rule: "Ring the bell if the alarm is switched on AND (the door is open OR the window is open)." Make a truth table. In how many rows does the bell ring?

::: solution
Three conditions, so 8 rows. We work out the bracket first.

| alarm on | door open | window open | door OR window | bell rings |
|---|---|---|---|---|
| T | T | T | T | **T** |
| T | T | F | T | **T** |
| T | F | T | T | **T** |
| T | F | F | F | F |
| F | T | T | T | F |
| F | T | F | T | F |
| F | F | T | T | F |
| F | F | F | F | F |

The bell rings in **3** rows: whenever the alarm is on and at least one of the door and the window is open. When the alarm is switched off (the bottom four rows), the bell never rings, whatever is open. That is how it should be: you can open the shed yourself after switching the alarm off.

Here is the same rule built from gates. Try each row of the table with the switches.

::: widget gates
circuit: X = D OR W; Q = A AND X
inputs: A; D; W
outputs: Q
labels: A=Alarm on; D=Door open; W=Window open; X=Door or window; Q=Bell
caption: The shed alarm as a circuit: an OR gate for "door or window" and an AND gate for "alarm on". 1 means true and 0 means false, and the table under the circuit starts with all 0s, so its rows are in the opposite order to ours. Tap a row to set the switches, and check that the lamp agrees with our truth table.
:::
:::
:::

::: warning Checking a few cases is not enough
Nisha tried three cases and they all looked right. That is not a check, it is a guess. A rule can be right in every case you try and wrong in the one case you forgot. The fixed pattern of rows (T F T F in the last column, pairs, then fours, …) makes sure you test **every** case. For two conditions that means 4 rows, for three conditions 8 rows: count your rows before you start filling them in.
:::

::: quiz
How many rows does a truth table for 4 conditions have?
- [ ] 4
- [ ] 8
- [x] 16
- [ ] 32
::: solution
Every condition doubles the rows: 2, 4, 8, **16**.
:::
:::

## Do two rules say the same thing? {#sec-compare}

Sometimes two rules look different but always give the same answer. Here are two rules for a picnic:

- Rule 1: "Have a picnic if it is NOT (raining OR cold)."
- Rule 2: "Have a picnic if it is NOT raining AND NOT cold."

Do they mean the same? We could argue about it all afternoon. Or we can make a truth table with both rules in it.

::: theorem Same table, same rule {#thm-same}
Two rules made from the same conditions **mean the same** if their columns in the truth table are the same in **every** row. If they are different in even one row, they do not mean the same, and that row shows a case where they disagree.
:::

::: example Two picnic rules {#ex-picnic}
Compare Rule 1 and Rule 2 with a truth table.

::: solution
| cold | raining | cold OR raining | Rule 1: NOT (cold OR raining) | NOT cold | NOT raining | Rule 2: NOT cold AND NOT raining |
|---|---|---|---|---|---|---|
| T | T | T | F | F | F | F |
| T | F | T | F | F | T | F |
| F | T | T | F | T | F | F |
| F | F | F | **T** | T | T | **T** |

The two rule columns are the same in all four rows: each is true only on a day that is neither cold nor raining. So the two rules **mean the same**.
:::
:::

::: widget truthtable
formula: not (cold or raining)
compare: not cold and not raining
caption: The two picnic rules side by side. The ✓ in each row means the two rules agree in that row. Now change the second rule to "not cold or not raining" and look for the rows marked ✗. On what kind of day do the two rules disagree?
:::

::: example A rule that is not the same {#ex-not-same}
Leo says: "NOT (cold AND raining) means the same as NOT cold AND NOT raining." Is he right?

::: solution
| cold | raining | cold AND raining | NOT (cold AND raining) | NOT cold AND NOT raining |
|---|---|---|---|---|
| T | T | T | F | F |
| T | F | F | **T** | F |
| F | T | F | **T** | F |
| F | F | F | T | T |

The columns are different in rows 2 and 3, so Leo is **wrong**. Row 2 is a cold, dry day. It is not both cold and raining, so NOT (cold AND raining) is true. But NOT cold is false, so Leo's rule is false. One row where they disagree is enough to show the rules are different.

(What NOT (cold AND raining) does match is "NOT cold OR NOT raining", with OR. Putting NOT in front of brackets swaps AND for OR. You can check this in the figure above.)
:::
:::

::: quiz
In which row is "A OR B" true but "A AND B" false?
- [ ] only the row A = T, B = T
- [x] the rows A = T, B = F and A = F, B = T
- [ ] only the row A = F, B = F
- [ ] no rows: they always agree
::: solution
Both are true when A and B are both true, and both are false when A and B are both false. They disagree in the two middle rows, where exactly one of A and B is true: OR says T and AND says F.
:::
:::

::: history
Truth tables were first used in their modern form in **1921**, by two people working separately: the American mathematician **Emil Post**, in a paper about the rules of logic, and the Austrian philosopher **Ludwig Wittgenstein**, in a short and famous book written partly while he was a soldier in the First World War. Both saw that listing every combination of true and false settles exactly what a rule means.

Sixteen years later, Claude Shannon showed that electrical circuits follow the same tables, and ever since, engineers have used truth tables to design the circuits inside every computer chip.
:::

## Try it yourself

**Rule-maker cards.** Make four cards: T T, T F, F T and F F. Take turns to invent a rule with two conditions, such as "I wear wellies if it is raining AND we are going to the woods". Lay out the four cards as the rows of a truth table, and put a counter on each row where the rule says yes. Then make up a **different-sounding** rule that puts the counters on exactly the same rows.

**House rules.** Pick a rule from home or school that uses "and", "or" or "not", for example "You may use the tablet if your homework is done and it is before 7 o'clock". Make its truth table. Are there rows where the rule gives an answer that surprises you?

## Where this leads

Truth tables are the main tool for checking logic. In [[logic-and-decisions/logic-puzzles]] we use them to solve puzzles by listing every possibility. In [[computer-hardware/logic-gates]] the same tables describe the gates that computers are built from, written with 1 and 0, and in [[python-1/decisions-with-if]] you can check a table by running a program. The fact that NOT in front of brackets swaps AND and OR is known as **De Morgan's laws**; you will meet them again in [[computer-architecture/boolean-algebra]].

::: summary
- A **truth table** lists every combination of true (T) and false (F), one per row, with a column for each part of a rule.
- Each extra condition **doubles** the rows: 2, 4, 8, 16, …
- Write the rows in a fixed pattern (last column T F T F, then pairs, then fours) so that none is missed or repeated.
- A AND B is true in one row only; A OR B is false in one row only; NOT swaps T and F.
- Work out a rule column by column: NOTs, then brackets, then the whole rule.
- Two rules **mean the same** if their columns agree in every row. One row where they differ shows that they are not the same.
- Checking a few cases is a guess; a full truth table is a check.
:::

## Exercises

::: exercise How many rows? {level=1 check="8"}
How many rows does a truth table for three conditions have? (Enter the number.)

::: solution
2 × 2 × 2 = **8** rows.
:::
:::

::: exercise Fill in OR {level=1}
Copy and complete the table.

| A | B | A OR B |
|---|---|---|
| T | T | ? |
| T | F | ? |
| F | T | ? |
| F | F | ? |

::: solution
T, T, T, F. A OR B is false only when both A and B are false.
:::
:::

::: exercise Read the table {level=1}
Use the shed alarm table in [[#ex-alarm]]. Does the bell ring when the alarm is on, the door is shut and the window is open?

::: solution
That is row 3 (T, F, T). Door OR window is true because the window is open, and the alarm is on, so **yes, the bell rings**.
:::
:::

::: exercise A AND NOT B {level=2 check="1"}
Make a truth table for "A AND NOT B". In how many rows is it true? (Enter the number.)

::: solution
| A | B | NOT B | A AND NOT B |
|---|---|---|---|
| T | T | F | F |
| T | F | T | **T** |
| F | T | F | F |
| F | F | T | F |

It is true in **1** row: A true and B false.
:::
:::

::: exercise One but not both {level=2 check="2"}
Make a truth table for "(A OR B) AND NOT (A AND B)". In how many rows is it true? (Enter the number.) Which everyday kind of "or" does this rule describe?

::: solution
| A | B | A OR B | A AND B | NOT (A AND B) | rule |
|---|---|---|---|---|---|
| T | T | T | T | F | F |
| T | F | T | F | T | **T** |
| F | T | T | F | T | **T** |
| F | F | F | F | T | F |

It is true in **2** rows, when exactly one of A and B is true. This is the "one but not both" or of "cake or ice cream" from [[logic-and-decisions/and-or-not]], the **exclusive or** (XOR).
:::
:::

::: exercise Five conditions {level=2 check="32"}
A burglar alarm has five sensors, each either on or off. How many rows does a truth table for all five need? (Enter the number.)

::: solution
2, 4, 8, 16, **32**. Five doublings: 2 × 2 × 2 × 2 × 2 = 32.
:::
:::

::: exercise Two chore rules {level=3}
Two rules for earning pocket money:

- Rule 1: "homework AND (tidy OR walk the dog)"
- Rule 2: "(homework AND tidy) OR (homework AND walk the dog)"

Use a truth table with 8 rows to decide whether they mean the same.

::: solution
Write H for homework, T for tidy and W for walk the dog.

| H | T | W | T OR W | Rule 1 | H AND T | H AND W | Rule 2 |
|---|---|---|---|---|---|---|---|
| T | T | T | T | T | T | T | T |
| T | T | F | T | T | T | F | T |
| T | F | T | T | T | F | T | T |
| T | F | F | F | F | F | F | F |
| F | T | T | T | F | F | F | F |
| F | T | F | T | F | F | F | F |
| F | F | T | T | F | F | F | F |
| F | F | F | F | F | F | F | F |

The Rule 1 and Rule 2 columns agree in all 8 rows, so the rules **mean the same**. Both say: you must do your homework, and also at least one of the two chores.
:::
:::

::: exercise Find the rule {level=3}
A rule with two conditions, A and B, has this truth table. Write a rule using AND and NOT that matches it.

| A | B | rule |
|---|---|---|
| T | T | F |
| T | F | F |
| F | T | T |
| F | F | F |

::: solution
The rule is true in only one row, where A is false and B is true. "A is false" is NOT A, so the rule is **NOT A AND B**.

Check every row: T,T gives F AND T = F; T,F gives F AND F = F; F,T gives T AND T = T; F,F gives T AND F = F. That matches the table.
:::
:::
