A greenhouse needs a fan that switches on when it is hot, or when it is humid and the door is shut. A games console needs a circuit that decides which of two 2-bit scores is bigger. A chip designer needs every one of a million such decisions to be built out of a single kind of gate, because the factory makes that kind best. All three are problems of **logic circuit** design: turning a description of what should happen into wires and gates, and checking that the result is right.

In [[computer-architecture/boolean-algebra]] we wrote logic as algebra. This chapter connects the algebra to hardware in both directions. We will draw a circuit for an expression, read an expression and a truth table off a circuit, design a circuit from a truth table, and show that NAND gates on their own — or NOR gates on their own — can build every circuit there is. Every circuit in the chapter can be switched on and off in an interactive figure, and checked with a short Python program.

## Gates and circuits

::: definition Logic gate and logic circuit {#def-circuit}
A **logic gate** is an electronic component that computes one Boolean operation: its output is a fixed function of its inputs, each a $0$ (low voltage) or a $1$ (high voltage). The common gates are NOT (one input), and AND, OR, XOR, NAND, NOR and XNOR (two or more inputs). A **logic circuit** is a set of gates joined by wires, in which each gate input is connected to a circuit input or to the output of another gate. In a **combinational circuit** there are no loops — no gate's output feeds back, directly or through other gates, into its own inputs — so the outputs depend only on the current inputs.
:::

The last sentence matters: circuits with feedback loops can *remember*, and they are the subject of [[computer-architecture/adders-and-flip-flops]]. Everything in this chapter is combinational.

Each gate has a standard symbol. AND has a flat back and a round front, like a letter D. OR has a curved back and a pointed front, like a shield. XOR is an OR with an extra curved line across its inputs. NOT is a triangle with a small circle — a **bubble** — at its tip. The bubble means "invert": NAND is an AND with a bubble at its output, NOR an OR with a bubble, XNOR an XOR with a bubble. In circuit diagrams, inputs are on the left, outputs on the right, and signals flow from left to right. Where a wire splits to feed several gates, a dot marks the join; wires that cross without a dot are not connected.

| gate | expression | output is 1 when … |
|---|---|---|
| NOT | $\overline{A}$ | $A$ is 0 |
| AND | $A \cdot B$ | both inputs are 1 |
| OR | $A + B$ | at least one input is 1 |
| XOR | $A \oplus B$ | exactly one input is 1 |
| NAND | $\overline{A \cdot B}$ | not both inputs are 1 |
| NOR | $\overline{A + B}$ | neither input is 1 |
| XNOR | $\overline{A \oplus B}$ | the inputs are equal |

## From expression to circuit

An expression tells us exactly which gates to use and how to wire them, as long as we respect the order of operations.

::: algorithm Drawing the circuit for an expression {#alg-expr-to-circuit}
```text
1. Find the operation that is done LAST (the "main" operation):
       outside all brackets, an OR if there is one, otherwise an AND;
       a bar over the whole expression is done after everything under it
2. Draw its gate at the right-hand side, with the output Q
3. Each input of that gate is a smaller expression:
       if it is a single variable, wire it to that input
       otherwise, repeat from step 1 for the smaller expression and
       connect its output to this input
4. Inputs used more than once are drawn once and split with a dot
```
:::

This is the same as building an expression tree and drawing each node of the tree as a gate.

::: example The greenhouse fan {#ex-greenhouse}
The fan should run when it is hot ($H$), or when it is humid ($U$) and the door is not open ($D$ is "door open"). Write the expression and describe the circuit. How many gates does it use?
::: solution
"Hot, or (humid and not door open)":

$$
F = H + U \cdot \overline{D}.
$$

The main operation is the OR, because AND is done before OR. So the OR gate goes at the output. One input of the OR is $H$ directly; the other is $U \cdot \overline{D}$, an AND gate whose inputs are $U$ and the output of a NOT gate fed by $D$. In total: one NOT, one AND and one OR — **three gates**, and the longest path from an input to the output passes through three of them ($D$ → NOT → AND → OR).
:::
:::

The number of gates is a measure of the **cost** of a circuit (chip area and power). The number of gates on the longest path from an input to an output is a measure of its **delay**: every gate takes a tiny time to respond to a change in its inputs, and the output is not reliable until the change has passed along the longest path. Simplifying with Boolean algebra reduces both.

## From circuit to truth table

Going the other way — finding what a given circuit does — is a matter of tracing. Give a name to the output of every gate, write an expression for each in turn from left to right, and build a truth table with a column for each named wire.

::: example Tracing a three-gate circuit {#ex-trace}
In a circuit, $A$ and $B$ go into an AND gate whose output is $P$; $C$ goes into a NOT gate whose output is $R$; $P$ and $R$ go into an OR gate whose output is $Q$. Give the expression and truth table for $Q$.
::: solution
$P = A \cdot B$, $R = \overline{C}$ and $Q = P + R = A \cdot B + \overline{C}$.

| $A$ | $B$ | $C$ | $P = A \cdot B$ | $R = \overline{C}$ | $Q = P + R$ |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 |
| 0 | 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 0 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 0 | 0 |
| 1 | 0 | 0 | 0 | 1 | 1 |
| 1 | 0 | 1 | 0 | 0 | 0 |
| 1 | 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 | 1 |

The intermediate columns $P$ and $R$ are not required, but they make each step a one-gate calculation and make mistakes much easier to find. A program can do the same tracing. Below, a circuit is a list of gates, each with its output wire, its operation and its input wires; the program works through the list in order and keeps the value of every wire in a dictionary.

```python
from itertools import product

OPS = {"AND": lambda a, b: a & b, "OR": lambda a, b: a | b,
       "NAND": lambda a, b: 1 - (a & b), "NOT": lambda a: 1 - a}

# each gate: (output wire, operation, input wires), in an order where
# every wire is computed before it is used
circuit = [("P", "AND", "A", "B"),
           ("R", "NOT", "C"),
           ("Q", "OR", "P", "R")]

print("A B C | P R | Q")
for a, b, c in product([0, 1], repeat=3):
    wire = {"A": a, "B": b, "C": c}
    for out, op, *ins in circuit:
        wire[out] = OPS[op](*[wire[w] for w in ins])
    print(a, b, c, "|", wire["P"], wire["R"], "|", wire["Q"])
```

Output:

```text
A B C | P R | Q
0 0 0 | 0 1 | 1
0 0 1 | 0 0 | 0
0 1 0 | 0 1 | 1
0 1 1 | 0 0 | 0
1 0 0 | 0 1 | 1
1 0 1 | 0 0 | 0
1 1 0 | 1 1 | 1
1 1 1 | 1 0 | 1
```

A list of gates and wires like `circuit` is called a **netlist**; real chip-design tools store circuits in essentially this form. The requirement that every wire is computed before it is used is possible precisely because a combinational circuit has no loops.
:::
:::

::: widget gates
circuit: P = A AND B; R = NOT C; Q = P OR R
inputs: A; B; C
caption: The circuit of the example. Flip the switches and watch the wires light up as each gate passes on its result; click a row of the truth table to set all three switches at once. Find the only setting with $C = 1$ that turns the lamp on, and explain it from the expression $A \cdot B + \overline{C}$.
:::

::: quiz
A and B go into a NOR gate; its output and C go into an AND gate, whose output is Q. For which inputs is Q = 1?
- [ ] whenever C = 1
- [x] only A = 0, B = 0, C = 1
- [ ] whenever A = 0 or B = 0
- [ ] never
::: solution
$Q = \overline{A + B} \cdot C$. The NOR is $1$ only when $A = B = 0$, and the AND then also needs $C = 1$. So exactly one of the eight rows, $001$, gives $Q = 1$.
:::
:::

## Designing a circuit from a truth table

Real design problems usually start with a description in words. The method combines everything from the previous chapter.

::: algorithm Designing a combinational circuit {#alg-design}
```text
1. Name the inputs and outputs, and say what 0 and 1 mean for each
2. Write the truth table: one row per combination of inputs
3. For each output, write a sum of products (one minterm per 1 in its column)
4. Simplify each sum of products with a Karnaugh map or Boolean algebra
5. Draw the circuit for each simplified expression
6. Check: trace the circuit (by hand or by program) and compare with the truth table
```
:::

::: example A 2-bit "greater than" comparator {#ex-comparator}
Two players' scores are 2-bit numbers $A = A_1A_0$ and $B = B_1B_0$ (from $0$ to $3$). Design a circuit whose output $G$ is $1$ exactly when $A > B$.
::: solution
**Truth table.** There are four inputs, so $16$ rows. Rather than list them all, note which give $G = 1$: $A = 1, B = 0$; $A = 2, B = 0$ or $1$; $A = 3, B = 0, 1$ or $2$. That is six rows; as 4-bit numbers $A_1A_0B_1B_0$ they are $0100, 1000, 1001, 1100, 1101, 1110$, the minterms $4, 8, 9, 12, 13, 14$.

**Karnaugh map**, with $A_1A_0$ on the rows and $B_1B_0$ on the columns:

| | $B_1B_0 = 00$ | $01$ | $11$ | $10$ |
|---|---|---|---|---|
| $A_1A_0 = 00$ | 0 | 0 | 0 | 0 |
| $01$ | **1** | 0 | 0 | 0 |
| $11$ | **1** | **1** | 0 | **1** |
| $10$ | **1** | **1** | 0 | 0 |

Groups:

- the square of four in rows $11, 10$ and columns $00, 01$: $A_1 = 1$, $B_1 = 0$, giving $A_1 \cdot \overline{B_1}$;
- the vertical pair in column $00$, rows $01, 11$: $A_0 = 1$, $B_1 = 0$, $B_0 = 0$, giving $A_0 \cdot \overline{B_1} \cdot \overline{B_0}$;
- the pair in row $11$, columns $00$ and $10$ (neighbours by wrap-around): $A_1 = A_0 = 1$, $B_0 = 0$, giving $A_1 \cdot A_0 \cdot \overline{B_0}$.

$$
G = A_1 \cdot \overline{B_1} + A_0 \cdot \overline{B_1} \cdot \overline{B_0} + A_1 \cdot A_0 \cdot \overline{B_0}.
$$

**Does it make sense?** The first term says "$A$'s high bit is 1 and $B$'s is 0" — then $A \ge 2 > 1 \ge B$. The second: "$B = 0$ and $A$ is odd", so $A \ge 1 > 0$. The third: "$A = 3$ and $B$ is even", so $B \le 2 < 3$. Every case where $A > B$ is covered by at least one of these. With two-input gates, the circuit needs two NOT gates, five AND gates (a three-input AND is two two-input ANDs) and two OR gates: nine gates. A brute-force check of all sixteen rows in Python confirms that the expression is $1$ exactly in rows $4, 8, 9, 12, 13, 14$.

**Delay.** Built from two-input gates, the longest path runs through five gates — for example $B_1$ → NOT → AND ($A_0 \cdot \overline{B_1}$) → AND (with $\overline{B_0}$) → OR → OR. If three-input AND and OR gates are available, every sum of products has only three levels: the NOTs, one layer of ANDs and one OR. This is one reason sums of products are popular in hardware: however complicated the truth table, the signal passes through at most three gates.
:::
:::

::: warning Check the design, not only the algebra
The most common errors in circuit design are not in the algebra but in the first two steps: a row of the truth table copied wrongly, a Karnaugh map with its labels in counting order instead of Gray code, or a misread requirement ("hot *or* humid" when "hot *and* humid" was meant). Step 6 of [[#alg-design]] — tracing the finished circuit against the *original description*, not against your own truth table — is the only thing that catches these. Check the edge cases deliberately: for the comparator, equal scores such as $A = B = 3$ must give $G = 0$.
:::

## Two circuits every processor uses

Two small combinational circuits appear again and again inside a processor, and both come straight out of the design method.

::: definition Multiplexer and decoder {#def-mux}
A **multiplexer** (or data selector) has several data inputs, some **select** inputs and one output; the select inputs, read as a binary number, choose which data input is copied to the output. A **decoder** has $n$ inputs and $2^n$ outputs; exactly one output is $1$, the one whose number is given by the inputs.
:::

A processor uses multiplexers whenever it must choose where a value comes from — for instance, whether the second number given to the arithmetic circuit comes from a register or from the instruction itself. It uses decoders to turn a binary number into "switch on this one thing": a memory address into the one row of memory to read, or an instruction code into the one operation to perform.

::: example A 2-to-1 multiplexer {#ex-mux}
Design a circuit with data inputs $A$ and $B$ and a select input $S$, whose output $Q$ is $A$ when $S = 0$ and $B$ when $S = 1$.
::: solution
The output is $1$ in the rows where $S = 0$ and $A = 1$, or $S = 1$ and $B = 1$. Writing the rows in the order $S, A, B$:

| $S$ | $A$ | $B$ | $Q$ |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 |

A Karnaugh map (or the description itself) gives

$$
Q = \overline{S} \cdot A + S \cdot B .
$$

Read it as two "gates" in the everyday sense: the term $\overline{S} \cdot A$ lets $A$ through only when $S = 0$, and $S \cdot B$ lets $B$ through only when $S = 1$; the OR combines whichever is open. Four logic gates: one NOT, two AND, one OR. To select one of four inputs, use two select bits and four AND terms, one for each value of the select bits — and the four products $\overline{S_1}\,\overline{S_0}$, $\overline{S_1}\,S_0$, $S_1\,\overline{S_0}$, $S_1\,S_0$ that choose them are exactly the four outputs of a 2-to-4 decoder.
:::
:::

::: widget gates
circuit: N = NOT S; P = N AND A; R = S AND B; Q = P OR R
inputs: S; A; B
outputs: Q
labels: S=Select; Q=Out
caption: A 2-to-1 multiplexer. Set A on and B off, then flip Select: the lamp follows A when Select is off and B when Select is on. Notice that whatever B does while Select is off, the wire from R stays dark — the unselected input is simply blocked.
:::

## Universal gates: NAND and NOR

Every truth table can be built from AND, OR and NOT, because every truth table has a sum of products. Remarkably, we do not even need three kinds of gate.

::: theorem NAND is universal {#thm-nand-universal}
NOT, AND and OR can each be built from NAND gates alone:

$$
\overline{A} = \overline{A \cdot A}, \qquad
A \cdot B = \overline{\overline{A \cdot B} \cdot \overline{A \cdot B}}, \qquad
A + B = \overline{\overline{A \cdot A} \cdot \overline{B \cdot B}}.
$$

Hence every combinational circuit can be built from NAND gates alone. The same is true of NOR gates: $\overline{A} = \overline{A + A}$, $A + B = \overline{\overline{A + B} + \overline{A + B}}$ and $A \cdot B = \overline{\overline{A + A} + \overline{B + B}}$.
:::

::: proof
**NOT:** a NAND gate with both inputs joined computes $\overline{A \cdot A} = \overline{A}$, by the idempotent law.

**AND:** a NAND gate followed by a NAND used as a NOT computes $\overline{\overline{A \cdot B}} = A \cdot B$ (double negation). That is two NAND gates.

**OR:** feed $\overline{A}$ and $\overline{B}$ (each made by one NAND) into a third NAND. Its output is $\overline{\overline{A} \cdot \overline{B}} = \overline{\overline{A}} + \overline{\overline{B}} = A + B$, by De Morgan and double negation. That is three NAND gates.

Since every truth table has a sum of products, which uses only NOT, AND and OR, replacing each of those gates by its NAND version gives a NAND-only circuit for any truth table. The NOR formulas are the duals, proved the same way.
:::

Why should anyone care? Because of how gates are made. In the CMOS technology used in almost every chip today, a gate is built from transistors, and the natural, cheapest gates are the *inverting* ones: a two-input NAND needs four transistors, while a two-input AND is a NAND followed by a NOT, six transistors. Designers therefore think in NANDs and NORs, and a factory that makes one kind of gate superbly can make anything.

::: example XOR from four NANDs {#ex-xor-nand4}
Check that the following circuit computes $A \oplus B$: $P = \overline{A \cdot B}$, $Q = \overline{A \cdot P}$, $R = \overline{B \cdot P}$ and $X = \overline{Q \cdot R}$.
::: solution
Trace all four rows:

| $A$ | $B$ | $P = \overline{AB}$ | $Q = \overline{AP}$ | $R = \overline{BP}$ | $X = \overline{QR}$ |
|---|---|---|---|---|---|
| 0 | 0 | 1 | 1 | 1 | 0 |
| 0 | 1 | 1 | 1 | 0 | 1 |
| 1 | 0 | 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 | 1 | 0 |

$X$ is $1$ exactly when the inputs differ: it is XOR. Algebraically, $X = \overline{Q \cdot R} = \overline{Q} + \overline{R} = A \cdot P + B \cdot P = (A + B) \cdot \overline{A \cdot B}$, which is the expression shown equal to $A \oplus B$ in [[computer-architecture/boolean-algebra#ex-xor-nand]]. The straightforward translation of $A \cdot \overline{B} + \overline{A} \cdot B$ into NANDs would need five gates (two NOTs and three for the AND–OR); sharing the gate $P$ saves one.
:::
:::

::: widget gates
circuit: P = A NAND B; Q = A NAND P; R = B NAND P; X = Q NAND R
inputs: A; B
outputs: X
caption: XOR built from four NAND gates. Step through the four rows of the truth table and follow the lit wires: the gate P is shared by Q and R, which is how four gates do the job of five. Which wire is 0 when both inputs are on?
:::

### Converting a sum of products to NAND–NAND

There is a neat shortcut for turning any sum of products into NAND gates. Take $Q = A \cdot B + C \cdot D$. Apply double negation to the whole expression, then De Morgan to the inner bar:

$$
Q = \overline{\overline{A \cdot B + C \cdot D}} = \overline{\overline{A \cdot B} \cdot \overline{C \cdot D}}.
$$

This says: put a NAND where each AND was, and a NAND where the OR was. A two-level AND–OR circuit becomes a two-level NAND–NAND circuit with the same number of gates and the same wiring. (Single-variable terms need inverting, as in [[#exr-light]].)

::: example The majority function in NAND gates {#ex-majority-nand}
Convert the majority function $Q = A \cdot B + A \cdot C + B \cdot C$ of [[computer-architecture/boolean-algebra#ex-majority]] to NAND gates.
::: solution
By the shortcut,

$$
Q = \overline{\overline{A \cdot B} \cdot \overline{A \cdot C} \cdot \overline{B \cdot C}}.
$$

Three NAND gates produce $P = \overline{A \cdot B}$, $R = \overline{A \cdot C}$, $S = \overline{B \cdot C}$, and a three-input NAND combines them. With only two-input gates, a three-input NAND is built as $\overline{(P \cdot R) \cdot S}$, where $P \cdot R$ is a NAND followed by a NAND-as-NOT: in total $3 + 2 + 1 = 6$ two-input NAND gates. A program that simulates the six gates gives the output $1$ in rows $3, 5, 6, 7$ — the majority function, as required.
:::
:::

::: quiz
How many two-input NAND gates are needed to make a two-input OR gate, using the construction of [[#thm-nand-universal]]?
- [ ] 1
- [ ] 2
- [x] 3
- [ ] 4
::: solution
One NAND to make $\overline{A}$, one to make $\overline{B}$, and one to combine them: $\overline{\overline{A} \cdot \overline{B}} = A + B$. Three in total.
:::
:::

::: history
That a single operation can express all the others was noticed by Charles Sanders Peirce around 1880, for the operation we now call NOR, though he did not publish it. Henry Sheffer published the result for NAND in 1913, and NAND is still sometimes called the **Sheffer stroke**. Engineers took the idea to heart: the Apollo Guidance Computer, which steered the Apollo spacecraft to the Moon from 1968, was built from integrated circuits that each contained two three-input NOR gates and nothing else — thousands of identical chips, wired together to form a complete computer.
:::

## Where this leads

Circuits that compute become, in [[computer-architecture/adders-and-flip-flops]], circuits that add binary numbers; adding a feedback loop gives circuits that remember. Together with the multiplexers and decoders of [[#def-mux]], these build the arithmetic logic unit, registers and control unit of [[computer-architecture/processor-architecture]]. If you want to go further into the electronics — transistors, voltages and timing — see the [Digital Electronics Atlas](/a/ee/).

::: summary
- A logic circuit is gates joined by wires; in a combinational circuit there are no loops, and each output depends only on the current inputs.
- To draw an expression, put the last operation at the output and work inwards; to analyse a circuit, name every gate's output and build a truth table one gate at a time.
- The number of gates measures cost; the number of gates on the longest path measures delay.
- Design: description → truth table → sum of products → Karnaugh map → circuit → check against the description.
- A multiplexer uses select inputs to choose which data input reaches the output; a decoder turns an $n$-bit number into one active output out of $2^n$.
- NAND gates alone (and NOR gates alone) can build any circuit; a sum of products converts directly into a NAND–NAND circuit by double negation and De Morgan.
:::

## Exercises

::: exercise Expression to circuit {level=1}
Describe the circuit for $Q = \overline{A \cdot B} + C$ gate by gate. Which gate is at the output, and how many gates are there if you use a NAND gate where you can?
::: solution
The main operation is the OR, so an OR gate is at the output. Its inputs are $C$ and $\overline{A \cdot B}$. The second can be an AND gate followed by a NOT gate, but a single NAND gate computes exactly $\overline{A \cdot B}$. So: a NAND gate with inputs $A$, $B$, whose output goes with $C$ into an OR gate — **two** gates.
:::
:::

::: exercise Reading a circuit {level=1 check="1"}
$A$ and $B$ go into a NOR gate; its output and $C$ go into an AND gate whose output is $Q$. Write the expression for $Q$, and give the number of rows of its truth table in which $Q = 1$. (Enter the number of rows.)
::: solution
$Q = \overline{A + B} \cdot C$. The NOR gives $1$ only for $A = B = 0$, and then the AND needs $C = 1$: only the row $001$. One row. By De Morgan, $Q = \overline{A} \cdot \overline{B} \cdot C$, which is a single minterm.
:::
:::

::: exercise NOT from NOR {level=1}
Show how to make a NOT gate from one NOR gate, and explain why it works with a truth table.
::: solution
Join both inputs of the NOR gate to $A$. The output is $\overline{A + A} = \overline{A}$ (idempotent law).

| $A$ | $A + A$ | $\overline{A + A}$ |
|---|---|---|
| 0 | 0 | 1 |
| 1 | 1 | 0 |

(Feeding $A$ and a constant $0$ into the NOR works too: $\overline{A + 0} = \overline{A}$.)
:::
:::

::: exercise A security light in NAND gates {level=2 check="3" #exr-light}
A light $Q$ should come on when it is dark ($D$) and movement is detected ($M$), or whenever a manual switch $S$ is on: $Q = D \cdot M + S$. Convert this to a circuit using only two-input NAND gates. What is the smallest number of NAND gates you need? (Enter the number.)
::: solution
Double negation and De Morgan give

$$
Q = \overline{\overline{D \cdot M + S}} = \overline{\overline{D \cdot M} \cdot \overline{S}}.
$$

So: one NAND makes $\overline{D \cdot M}$; one NAND with both inputs joined to $S$ makes $\overline{S}$; a third NAND combines them. **Three** gates. Note that the single-variable term $S$ needs a NAND-as-NOT, unlike the product term $D \cdot M$. Check on two rows: with $D = M = 1$, $S = 0$ we get $\overline{0 \cdot 1} = 1$; with all inputs $0$ we get $\overline{1 \cdot 1} = 0$. Both correct.
:::
:::

::: exercise OR from NAND {level=2 check="3"}
Using only two-input NAND gates, build an OR gate, and write out the truth table of your circuit with a column for each gate. How many NAND gates does it use? (Enter the number.)
::: solution
$P = \overline{A \cdot A} = \overline{A}$, $R = \overline{B \cdot B} = \overline{B}$, $Q = \overline{P \cdot R}$:

| $A$ | $B$ | $P$ | $R$ | $Q$ |
|---|---|---|---|---|
| 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 1 | 0 | 0 | 1 |

$Q$ is $A + B$, using **3** gates.
:::
:::

::: exercise Find the bug {level=2}
A student wants XOR and builds: $P = A + B$ (OR), $R = A \cdot B$ (AND), $Q = P \cdot R$ (AND). Trace the circuit, say what it actually computes, and fix it by changing one gate.
::: solution
| $A$ | $B$ | $P = A + B$ | $R = A \cdot B$ | $Q = P \cdot R$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 0 |
| 1 | 0 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 | 1 |

The circuit computes $A \cdot B$ (indeed $(A + B) \cdot A \cdot B = A \cdot B$ by absorption). XOR is "at least one, but not both", so $R$ must be "not both": change the AND gate that makes $R$ into a **NAND**. Then $Q = (A + B) \cdot \overline{A \cdot B} = A \oplus B$.
:::
:::

::: exercise A prime detector {level=3}
A 3-bit number $ABC$ (from $0$ to $7$, $A$ the most significant bit) is fed to a circuit whose output is $1$ when the number is prime. Design the circuit: truth table, Karnaugh map, simplified expression, and a NAND-only version. How many two-input NAND gates does the NAND-only version need?
::: solution
The primes below $8$ are $2, 3, 5, 7$, so $Q = \sum m(2, 3, 5, 7)$.

| | $BC = 00$ | $01$ | $11$ | $10$ |
|---|---|---|---|---|
| $A = 0$ | 0 | 0 | **1** | **1** |
| $A = 1$ | 0 | **1** | **1** | 0 |

Groups: row $A = 0$, columns $11, 10$ gives $\overline{A} \cdot B$ (numbers $2$ and $3$); row $A = 1$, columns $01, 11$ gives $A \cdot C$ (numbers $5$ and $7$). So

$$
Q = \overline{A} \cdot B + A \cdot C = \overline{\overline{\overline{A} \cdot B} \cdot \overline{A \cdot C}}.
$$

NAND-only: $N = \overline{A \cdot A}$ (that is $\overline{A}$), $P = \overline{N \cdot B}$, $R = \overline{A \cdot C}$, $Q = \overline{P \cdot R}$ — **four** NAND gates. A simulation of these four gates gives $1$ exactly for the inputs $2, 3, 5, 7$.
:::
:::

::: exercise An equality comparator {level=3 check="4"}
Design a circuit with output $E = 1$ exactly when two 2-bit numbers $A_1A_0$ and $B_1B_0$ are equal, using as few gates as you can (any two-input gates allowed). In how many of the 16 rows of its truth table is $E = 1$? (Enter the number.)
::: solution
Two numbers are equal when their high bits are equal *and* their low bits are equal. An XNOR gate outputs $1$ when its inputs are equal, so

$$
E = \overline{A_1 \oplus B_1} \cdot \overline{A_0 \oplus B_0},
$$

three gates: two XNORs and an AND. $E = 1$ when $A = B$, which happens for $A = B = 0, 1, 2, 3$: **4** rows. A sum of products straight from the truth table would have four minterms of four variables each, and a Karnaugh map cannot simplify it, because no two of the four $1$s are neighbours — a good example of a function that is much cheaper with XOR gates than with AND–OR logic. The same idea, one XNOR per bit and a big AND, compares numbers of any width.
:::
:::

::: exercise NOR is universal {level=3}
Show how to build an AND gate from NOR gates only, prove that it works with Boolean algebra, and count the gates.
::: solution
Make $\overline{A} = \overline{A + A}$ and $\overline{B} = \overline{B + B}$ with two NOR gates, then NOR them together:

$$
\overline{\overline{A} + \overline{B}} = \overline{\overline{A}} \cdot \overline{\overline{B}} = A \cdot B
$$

by De Morgan and double negation. Three NOR gates. This is the dual of the NAND construction of OR — exchange AND with OR and NAND with NOR throughout and every NAND result becomes a NOR result.
:::
:::
