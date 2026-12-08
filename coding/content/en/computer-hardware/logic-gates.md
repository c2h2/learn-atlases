A burglar alarm in a shed should ring if the alarm has been switched on **and** the door **or** the window is opened. A car should beep if the engine is running **and** the seat belt is **not** fastened. A lift should move only if the doors are closed **and** a button has been pressed. Each of these is a decision built from the words AND, OR and NOT — the same words you used in [[logic-and-decisions/and-or-not]] and in Python `if` statements.

Inside a computer, decisions like these are not made by a program at all, but by tiny electronic circuits called **logic gates**. Each gate takes one or two signals that are either on or off and produces an output that is on or off. Gates are made from transistors, the switches we met in [[computer-hardware/the-cpu]], and billions of them, wired together, make up the CPU's arithmetic logic unit, its control unit and its memory. In this chapter we meet the three basic gates — NOT, AND and OR — and their truth tables; then we combine gates into circuits, work out what a circuit does, design circuits from a description in words, and check our answers with Python. At the end we see how two gates can add binary numbers.

## Bits as signals {#sec-signals}

A wire inside a computer carries an electrical voltage. Circuits are designed so that only two levels matter: a **high** voltage, which stands for **1** (on, true), and a **low** voltage, which stands for **0** (off, false). Every bit inside the computer — in a register, on its way to memory, coming out of the ALU — is one of these signals.

::: definition Logic gate {#def-gate}
A **logic gate** is an electronic circuit with one or more inputs and one output, each carrying a bit (0 or 1). The output depends only on the inputs, following a fixed rule such as AND, OR or NOT. Gates are built from transistors, which act as switches.
:::

To describe exactly what a gate does, we list every possible combination of inputs and the output for each one.

::: definition Truth table {#def-truth-table}
A **truth table** lists every possible combination of input values of a gate or circuit, one combination per row, with the output for each row. With one input there are 2 rows; with two inputs, 4 rows; with three inputs, 8 rows. In general, $n$ inputs give $2^n$ rows, for the same reason that $n$ bits give $2^n$ addresses ([[computer-hardware/memory#thm-addresses]]).
:::

It helps to write the rows in a fixed order: count in binary. For two inputs A and B the rows are 00, 01, 10, 11; for three inputs, 000, 001, 010, … , 111. Then you can be sure you have not missed or repeated a row.

## The three basic gates {#sec-three}

### NOT

::: definition NOT gate {#def-not}
A **NOT gate** has one input and one output. The output is the opposite of the input: 1 becomes 0 and 0 becomes 1. A NOT gate is also called an **inverter**. Its symbol is a triangle pointing towards the output, with a small circle at its tip.

| A | NOT A |
|---|---|
| 0 | 1 |
| 1 | 0 |
:::

A NOT gate is useful whenever a condition is about something *not* happening: a light that comes on when it is **not** daylight, a warning when the seat belt is **not** fastened.

### AND

::: definition AND gate {#def-and}
An **AND gate** has two inputs, A and B. Its output is 1 only when **both** A **and** B are 1; otherwise it is 0. Its symbol is shaped like a capital D: a flat back, where the inputs go in, and a round front.

| A | B | A AND B |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |
:::

Think of two switches **in a line** (in series) controlling one lamp: the lamp lights only if the first switch *and* the second are closed. A safety guillotine for paper that cuts only when the user holds down two buttons, one for each hand, uses AND so that both hands are safely out of the way.

### OR

::: definition OR gate {#def-or}
An **OR gate** has two inputs, A and B. Its output is 1 when A is 1, **or** B is 1, **or both** are 1; it is 0 only when both inputs are 0. Its symbol has a curved back and a pointed front, like the head of an arrow.

| A | B | A OR B |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |
:::

Now think of two switches **side by side** (in parallel): the lamp lights if either one is closed, or both. A car's inside light comes on if the driver's door **or** the passenger's door is open.

These two definitions give a quick way to remember the tables.

::: theorem Reading AND and OR quickly {#thm-quick}
- An AND gate outputs **0** as soon as **any** input is 0; it outputs 1 only in the one row where every input is 1.
- An OR gate outputs **1** as soon as **any** input is 1; it outputs 0 only in the one row where every input is 0.
:::

::: proof
For AND, the output is 1 exactly when both inputs are 1, so a single 0 input is enough to make the output 0. For OR, the output is 0 exactly when neither input is 1, so a single 1 input is enough to make it 1. In each truth table, therefore, exactly one row of four is different from the other three.
:::

::: widget gates
gate: and
caption: One gate with switches A and B and a lamp. Click the switches, or click a row of the truth table to set both at once. Use the gate buttons to change to OR and to NOT. For AND, find the only row that lights the lamp; for OR, find the only row that leaves it dark. (The other gates on the buttons, such as XOR, NAND and NOR, are built from these three; you will meet them properly at stage 4.)
:::

::: warning Logical OR includes "both"
In everyday English, "or" often means "one or the other, but not both": "you can have cake or ice cream". In logic and in computing, **OR includes the case where both are true**: A OR B is 1 when A is 1, when B is 1, and when both are 1. If you mean "one or the other but not both", that is a different gate, **XOR** ("exclusive or"), which we build at the end of this chapter. When a question in words uses "or", always ask which meaning it intends.
:::

::: quiz
An AND gate has inputs A = 1 and B = 0. An OR gate has the same inputs. What are their outputs?
- [ ] AND 1, OR 1
- [x] AND 0, OR 1
- [ ] AND 0, OR 0
- [ ] AND 1, OR 0
::: solution
AND needs both inputs to be 1, and B is 0, so AND gives 0. OR needs at least one input to be 1, and A is 1, so OR gives 1.
:::
:::

## Combining gates {#sec-combining}

Real decisions need more than one gate. In a **logic circuit**, the output of one gate is wired to the input of another. We can describe a circuit in three ways: as a **diagram** of gates and wires, as a **logic expression** written with the words AND, OR and NOT and brackets, or as a **truth table**. They all say the same thing, and we need to be able to turn any one into the others.

Brackets in an expression work as they do in arithmetic: the part in brackets is worked out first, and its result goes into the next gate. In `(A AND B) OR C`, an AND gate combines A and B, and its output goes into an OR gate together with C.

To work out a circuit's truth table, give a name to the output of every gate inside the circuit, and work out one column at a time.

::: algorithm Completing the truth table of a circuit {#alg-truth-table}
```text
1  list the inputs; with n inputs, make 2^n rows and fill the input
   columns by counting in binary (000, 001, 010, ...)
2  give a name (P, Q, ...) to the output of each gate, and add a
   column for each, starting with the gates nearest the inputs
3  fill each column, row by row, using the gate's own truth table
   and the columns it takes its inputs from
4  the last column is the output of the whole circuit
```
:::

::: example A two-gate circuit {#ex-two-gate}
Complete the truth table for the circuit $Q = (\text{NOT } A) \text{ AND } B$. For which inputs is the output 1?
::: solution
There are two inputs, so 4 rows. Let $P = \text{NOT } A$, the output of the NOT gate; then $Q = P \text{ AND } B$.

| A | B | P = NOT A | Q = P AND B |
|---|---|---|---|
| 0 | 0 | 1 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 |
| 1 | 1 | 0 | 0 |

The output is 1 only when A = 0 and B = 1. In words: "B is on and A is not". The P column is not part of the answer, but writing it down makes each step a look-up in one gate's table, and stops mistakes.
:::
:::

::: example A burglar alarm {#ex-alarm}
A shed alarm has three inputs: **Armed** (1 when the alarm is switched on), **Door** (1 when the door is open) and **Window** (1 when the window is open). The alarm should ring when it is armed and the door or the window is open. Write the logic expression, describe the circuit, and complete the truth table.
::: solution
The expression is

```text
Alarm = Armed AND (Door OR Window)
```

The brackets matter: the OR is worked out first. So the circuit is an OR gate with inputs Door and Window, whose output P goes, together with Armed, into an AND gate, whose output is Alarm.

| Armed | Door | Window | P = Door OR Window | Alarm = Armed AND P |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 1 |

The alarm rings in the last three rows: armed, with the door, the window or both open. In the top four rows it is silent, because it is not armed — the owner can open the door to go in.

Without the brackets, `Armed AND Door OR Window` would usually be read as `(Armed AND Door) OR Window`, which rings whenever the window is opened, armed or not. That is a different circuit with a different truth table; always use brackets to show which gate comes first.
:::
:::

::: widget gates
circuit: P = D OR W; Q = A AND P
inputs: A; D; W
outputs: Q
labels: A=Armed; D=Door; W=Window; P=Door or window; Q=Alarm
caption: The shed alarm of the example. Switch on Armed, then open the door, the window, or both, and watch the signal pass through the OR gate into the AND gate. Click rows of the truth table to check each row of the example. Which single switch silences the alarm whatever the door and window do?
:::

### Checking a circuit with Python

Python has the same three operations, written `and`, `or` and `not`, working on `True` and `False`. Nested `for` loops can run through every row of a truth table for us; `int(True)` is 1 and `int(False)` is 0.

::: example A truth table by program {#ex-python-table}
Use Python to print the truth table of $Q = (A \text{ AND } B) \text{ OR NOT } C$.
::: solution
```python
print("A B C | Q")
for a in [False, True]:
    for b in [False, True]:
        for c in [False, True]:
            q = (a and b) or not c
            print(int(a), int(b), int(c), "|", int(q))
```

Output:

```text
A B C | Q
0 0 0 | 1
0 0 1 | 0
0 1 0 | 1
0 1 1 | 0
1 0 0 | 1
1 0 1 | 0
1 1 0 | 1
1 1 1 | 1
```

Three nested loops give $2 \times 2 \times 2 = 8$ rows, in binary counting order, because the innermost loop (for `c`) changes fastest. The output is 1 whenever C is 0 (the NOT C part), and also in the last row, where A AND B is 1. In Python, `not` is applied before `and`, and `and` before `or`, so `(a and b) or not c` means exactly what it says; but writing the brackets makes it clear to a human reader too.
:::
:::

::: quiz
For the circuit $Q = (A \text{ OR } B) \text{ AND NOT } C$, how many of the 8 rows of the truth table have Q = 1?
- [ ] 1
- [x] 3
- [ ] 4
- [ ] 6
::: solution
Q is 1 when C = 0 **and** at least one of A, B is 1. With C = 0 there are four rows (AB = 00, 01, 10, 11), and in three of them A OR B is 1. When C = 1, NOT C is 0, so Q is 0. That leaves 3 rows: (A, B, C) = (0, 1, 0), (1, 0, 0) and (1, 1, 0).
:::
:::

## From words to circuits {#sec-design}

Designing a circuit means going the other way: from a description in words to an expression and a diagram. Look for the key words **and**, **or**, **not**, **unless** (which usually means "and not"), and **both**, **either** and **neither**; then decide which parts belong together and put them in brackets.

::: example A seat-belt warning {#ex-seatbelt}
A car should sound a warning when the engine is running and the driver's seat belt is not fastened. Use inputs E (engine running) and S (seat belt fastened). Design the circuit and give its truth table.
::: solution
"Running **and** belt **not** fastened" gives

```text
W = E AND (NOT S)
```

S goes through a NOT gate, whose output, together with E, goes into an AND gate.

| E | S | NOT S | W |
|---|---|---|---|
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 0 |

Check against the words, row by row: engine off — no warning, whatever the belt does; engine on and belt fastened — no warning; engine on and belt not fastened — warning. That last check, reading each row back as a sentence, catches most design mistakes.
:::
:::

## Gates that add {#sec-adding}

Here is the surprise: logic gates can do arithmetic. Adding two single bits A and B gives an answer of 0, 1 or 2, which in binary is a 2-bit number: a **sum** bit and a **carry** bit.

| A | B | A + B | carry | sum |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 2 = $10_2$ | 1 | 0 |

The carry column is exactly the truth table of AND. The sum column is 1 when one input is 1 but not both — the "exclusive or", **XOR**. XOR can be built from the three basic gates: "A or B, but not both A and B".

::: example Building XOR {#ex-xor}
Check with Python that `(a or b) and not (a and b)` has the truth table of the sum column.
::: solution
```python
print("A B | XOR")
for a in [False, True]:
    for b in [False, True]:
        x = (a or b) and not (a and b)
        print(int(a), int(b), "|", int(x))
```

Output:

```text
A B | XOR
0 0 | 0
0 1 | 1
1 0 | 1
1 1 | 0
```

It matches: 0, 1, 1, 0. The circuit needs four basic gates — an OR, two ANDs and a NOT — but it is used so often that it has its own symbol and is made as a single gate.
:::
:::

An XOR gate for the sum and an AND gate for the carry together make a **half adder**, a circuit that adds two bits. Chain enough adders together and you can add whole bytes: that is what the ALU does when your program says `total = total + price`.

::: widget gates
circuit: halfadder
labels: S=Sum; C=Carry
caption: A half adder: an XOR gate gives the sum bit and an AND gate the carry bit. Turn on both switches and read the lamps as a binary number, carry first: $1 + 1 = 10_2$, which is 2. Check every row of the table against the addition table above.
:::

::: history
In 1854 the English mathematician **George Boole** published *An Investigation of the Laws of Thought*, which treated logic as a kind of algebra in which statements are either true or false and are combined with AND, OR and NOT. For more than eighty years this "Boolean algebra" seemed to be pure mathematics. Then in 1938 **Claude Shannon**, a student at the Massachusetts Institute of Technology, published his master's thesis showing that circuits of electrical switches and relays obey exactly Boole's laws, so that circuits could be designed with algebra on paper. Every logic gate in every processor rests on Shannon's idea, and Python's `True` and `False` belong to a type called `bool` in Boole's honour.
:::

## Where this leads

The Computer Architecture course takes gates much further. [[computer-architecture/boolean-algebra]] writes circuits as algebra and simplifies them; [[computer-architecture/logic-circuits]] introduces the NAND and NOR gates and designs circuits from truth tables; and [[computer-architecture/adders-and-flip-flops]] builds full adders that add whole bytes and **flip-flops**, circuits of gates that remember a bit, from which registers and memory are made. In [[computer-hardware/embedded-systems]] you will see decisions like the seat-belt warning made by tiny computers.

:::summary
- A **logic gate** takes bits (0 = low voltage, 1 = high voltage) as inputs and produces one output bit. Gates are made of transistors.
- **NOT** flips its input. **AND** gives 1 only if both inputs are 1. **OR** gives 1 if at least one input is 1 — including when both are.
- A **truth table** lists every combination of inputs: $2^n$ rows for $n$ inputs, best written in binary counting order.
- A circuit can be written as a **diagram**, a **logic expression** with brackets, or a **truth table**. To fill in the table, name each gate's output and work out one column at a time.
- To design a circuit from words, look for *and*, *or*, *not*, *unless*, and use brackets to show what is worked out first. Check every row by reading it back as a sentence.
- Python's `and`, `or` and `not` with nested loops can print a truth table to check your work.
- Gates can do arithmetic: XOR gives the sum bit and AND the carry bit of a **half adder**.
:::

## Exercises

::: exercise Reading gates {level=1}
Give the output of each gate: (a) AND with inputs 1, 1; (b) OR with inputs 0, 0; (c) NOT with input 1; (d) OR with inputs 1, 1; (e) AND with inputs 0, 1.
::: solution
(a) 1; (b) 0; (c) 0; (d) 1 (OR includes "both"); (e) 0.
:::
:::

::: exercise Which gate? {level=1}
Say which gate — AND, OR or NOT — fits each situation: (a) a hall light that can be switched on from upstairs or downstairs and stays on if both switches are on; (b) a microwave that runs only if the door is shut and the start button has been pressed; (c) a night light that comes on when it is not light outside.
::: solution
(a) OR; (b) AND; (c) NOT (with the light sensor as its input). Note that a real two-way staircase switch behaves differently — flipping either switch changes the light — which is XOR, not OR.
:::
:::

::: exercise Rows for five inputs {level=1 check="32"}
How many rows does the truth table of a circuit with 5 inputs have? (Enter the number.)
::: solution
$2^5 = 2 \times 2 \times 2 \times 2 \times 2 = 32$ rows.
:::
:::

::: exercise NOT after AND {level=2 check="3"}
Complete the truth table of $Q = \text{NOT } (A \text{ AND } B)$. In how many of the rows is Q = 1? (Enter the number.)
::: solution
| A | B | A AND B | Q |
|---|---|---|---|
| 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 |

Q = 1 in **3** rows: every row except the one where both inputs are 1. This combination is so useful that it is made as a single gate, the **NAND** gate (NOT AND).
:::
:::

::: exercise Name that circuit {level=2}
A circuit has inputs A and B and this truth table. Write an expression for it using the basic gates.

| A | B | Q |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 0 |
::: solution
Q is 1 only when both inputs are 0, and this is exactly the opposite of OR (which is 0 only when both inputs are 0). So $Q = \text{NOT } (A \text{ OR } B)$: an OR gate followed by a NOT gate. Another correct answer is $(\text{NOT } A) \text{ AND } (\text{NOT } B)$ — "neither A nor B" — which has the same table. The combination is made as a single gate called **NOR**.
:::
:::

::: exercise A greenhouse fan {level=2}
A greenhouse fan should run when the temperature is too high, or when the air is too damp, but never when the greenhouse door is open (so that it does not blow plants about while someone is working). Using inputs T (too hot), D (too damp) and O (door open), write the expression, and give the rows of the truth table where the fan runs.
::: solution
"(Too hot **or** too damp) **and not** door open":

```text
Fan = (T OR D) AND (NOT O)
```

The fan runs in exactly three rows: (T, D, O) = (0, 1, 0), (1, 0, 0) and (1, 1, 0). In every row with O = 1, NOT O is 0, so the AND gate outputs 0. (This is the same shape of circuit as the quiz in [[#sec-combining]].)
:::
:::

::: exercise Find the bug {level=3}
This program should print `Beep!` only when the engine is running and the seat belt is not fastened ([[#ex-seatbelt]]). Testing it with a parked car (`engine = False`, `belt = False`), it prints `Beep!`. Find the bug, fix it, and give the truth table of the buggy condition to show every row where it goes wrong.

```python
engine = False
belt = False
if engine or not belt:
    print("Beep!")
else:
    print("Quiet")
```
::: solution
The condition uses `or` where the design needs `and`. The fix is

```python
if engine and not belt:
```

which prints `Quiet` for the parked car. Truth table of the buggy condition `engine or not belt` compared with the correct one:

| engine | belt | buggy: `engine or not belt` | correct: `engine and not belt` |
|---|---|---|---|
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 0 |

The buggy version is wrong in two rows: it beeps at a parked car with no belt on, and it beeps when the engine is on and the belt *is* fastened. Testing only the "engine on, belt off" row would not have found the bug — testing every row of the truth table does.
:::
:::

::: exercise Majority vote {level=3 check="4"}
Three judges each press a button (A, B, C) to vote yes (1) or no (0). A lamp should light when at least two judges vote yes. Design a circuit from AND and OR gates, and check it with a Python program that prints its truth table. In how many rows does the lamp light? (Enter the number.)
::: solution
"At least two yes votes" means A and B both yes, or A and C, or B and C:

```text
Lamp = (A AND B) OR (A AND C) OR (B AND C)
```

That is three AND gates whose outputs go into OR gates (two two-input OR gates, one after the other).

```python
print("A B C | Lamp")
for a in [False, True]:
    for b in [False, True]:
        for c in [False, True]:
            lamp = (a and b) or (a and c) or (b and c)
            print(int(a), int(b), int(c), "|", int(lamp))
```

Output:

```text
A B C | Lamp
0 0 0 | 0
0 0 1 | 0
0 1 0 | 0
0 1 1 | 1
1 0 0 | 0
1 0 1 | 1
1 1 0 | 1
1 1 1 | 1
```

The lamp lights in **4** rows: the three rows with exactly two yes votes, and the row where all three vote yes.
:::
:::
