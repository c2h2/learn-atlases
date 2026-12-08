When you add $1011_2$ and $0110_2$ on paper, you work from the right, one column at a time. In each column you add two bits and perhaps a carry from the column before, write down one bit of the answer and perhaps carry one to the next column. That small job — three bits in, two bits out — is the same in every column, and it is simple enough to be done by a handful of logic gates. Copy the circuit once per column, connect the carries, and you have a machine that adds.

A computer must also *remember*: the numbers it is adding, the result, the address of the next instruction. The circuits of [[computer-architecture/logic-circuits]] cannot do this, because their outputs depend only on their present inputs; when the inputs change, the old answer is gone. Memory needs a new idea — a loop in the circuit, so that its output helps to hold itself in place — and a clock, so that all the memory in the machine changes at the same moment.

This chapter builds both halves of a computer's data path: **adders**, from the half adder to a circuit that adds and subtracts whole bytes, and **flip-flops**, from a simple latch to the D-type flip-flop and the registers made from it. You will need binary addition, overflow and two's complement from [[data-representation/binary-arithmetic]] and [[data-representation/negative-numbers]].

## The half adder

Start with the rightmost column, where there is no carry coming in. We add two bits $A$ and $B$, and the result is a number from $0$ to $2$, which needs two bits: a **sum** bit $S$ (the answer's bit in this column) and a **carry** bit $C$ (to be passed to the next column).

| $A$ | $B$ | $A + B$ | $C$ | $S$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 2 = $10_2$ | 1 | 0 |

The $S$ column is $1$ when exactly one input is $1$: it is XOR. The $C$ column is $1$ only when both are $1$: it is AND.

::: definition Half adder {#def-half-adder}
A **half adder** adds two bits $A$ and $B$. Its outputs are the sum bit and the carry bit

$$
S = A \oplus B, \qquad C = A \cdot B,
$$

so that $A + B = 2C + S$. It is built from one XOR gate and one AND gate.
:::

::: widget gates
circuit: halfadder
labels: S=Sum; C=Carry
caption: A half adder: one XOR gate for the sum, one AND gate for the carry. Turn on both switches and read the two lamps as a 2-bit binary number, Carry then Sum: $1 + 1 = 10_2$. In every row of the table, check that $2 \times \text{Carry} + \text{Sum}$ equals the number of switches that are on.
:::

It is called a *half* adder because it does only half the job needed in a general column: it cannot accept a carry from the column to its right.

## The full adder

In every column except the rightmost there are three bits to add: $A$, $B$ and the carry in, $C_{in}$. Their total is between $0$ and $3$, which still fits in two bits — a sum bit $S$ and a carry out $C_{out}$.

::: definition Full adder {#def-full-adder}
A **full adder** adds three bits $A$, $B$ and $C_{in}$, giving a sum bit $S$ and a carry out $C_{out}$ with $A + B + C_{in} = 2\,C_{out} + S$. Its truth table is

| $A$ | $B$ | $C_{in}$ | $C_{out}$ | $S$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 1 |
:::

::: theorem Full adder equations {#thm-full-adder}
A full adder is given by

$$
S = A \oplus B \oplus C_{in}, \qquad C_{out} = A \cdot B + (A \oplus B) \cdot C_{in},
$$ {#eq-full-adder}

and can be built from two half adders and an OR gate.
:::

::: proof
**Sum.** $S$ is $1$ when the total $A + B + C_{in}$ is odd, that is, when an odd number of the three inputs are $1$. XOR of two bits is $1$ when an odd number (one) of them is $1$; XOR of three bits, $(A \oplus B) \oplus C_{in}$, flips the result of $A \oplus B$ when $C_{in} = 1$, so it is $1$ exactly when an odd number of the three are $1$.

**Carry.** $C_{out}$ is $1$ when at least two inputs are $1$ — the majority function of [[computer-architecture/boolean-algebra#ex-majority]]. Split by cases on $A$ and $B$. If $A = B = 1$, then $C_{out} = 1$ whatever $C_{in}$ is, and the term $A \cdot B$ is $1$. If exactly one of $A$, $B$ is $1$, then $A \oplus B = 1$ and $C_{out} = C_{in}$, which is what the term $(A \oplus B) \cdot C_{in}$ gives. If $A = B = 0$, both terms are $0$, and so is $C_{out}$. So the formula is right in every case.

**Two half adders.** The first half adder adds $A$ and $B$, giving $X = A \oplus B$ and $Y = A \cdot B$. The second adds $X$ and $C_{in}$, giving $S = X \oplus C_{in}$ and $Z = X \cdot C_{in}$. Then $C_{out} = Y + Z$, one OR gate. (The two carries $Y$ and $Z$ can never both be $1$: $Y = 1$ needs $A = B = 1$, which makes $X = 0$ and hence $Z = 0$. So an XOR gate would work in place of the OR as well.)
:::

The carry formula looks different from the majority function $A \cdot B + A \cdot C_{in} + B \cdot C_{in}$ found by the Karnaugh map, but the two are equivalent; this one is preferred because it reuses the XOR gate $X$ already built for the sum. A full adder made this way has five gates: two XOR, two AND and one OR.

::: widget gates
circuit: fulladder
labels: S=Sum; Cout=Carry out; Cin=Carry in
caption: A full adder made of two half adders (X, S and Y, Z) and an OR gate. Set all three switches on: Carry out and Sum both light, $1 + 1 + 1 = 11_2$. Find the rows where Y is lit and the rows where Z is lit — are they ever lit together?
:::

::: example Checking a full adder row {#ex-fa-row}
Work out the outputs of the full adder, and the value of every internal wire, for $A = 1$, $B = 0$, $C_{in} = 1$.
::: solution
$X = A \oplus B = 1 \oplus 0 = 1$; $Y = A \cdot B = 0$; $S = X \oplus C_{in} = 1 \oplus 1 = 0$; $Z = X \cdot C_{in} = 1$; $C_{out} = Y + Z = 1$.

So $S = 0$ and $C_{out} = 1$, the 2-bit number $10_2 = 2$, which is indeed $1 + 0 + 1$. The carry came from the second half adder ($Z$), because the first one had only one $1$ to add.
:::
:::

## Adding whole numbers: the ripple-carry adder

To add two $n$-bit numbers, use one full adder per column and connect the carry out of each to the carry in of the next column to the left. The rightmost column's carry in is set to $0$ (or that column can use a half adder).

::: algorithm Ripple-carry addition {#alg-ripple}
```text
inputs: bits A[n-1] … A[0] and B[n-1] … B[0]   (A[0] the least significant)
carry ← 0
for i from 0 to n-1:                     (right to left)
    S[i], carry ← FULLADDER(A[i], B[i], carry)
output: S[n-1] … S[0], and the final carry
```
:::

In hardware there is no loop: all $n$ full adders exist side by side and work at the same time. But each one's carry in depends on the carry out of its neighbour, so the correct carry **ripples** from right to left through the chain, one adder after another — hence the name.

::: example Adding two 4-bit numbers {#ex-ripple}
Add $A = 1011_2$ and $B = 0110_2$ with a 4-bit ripple-carry adder, showing the inputs and outputs of each full adder. What happens to the answer?
::: solution
Working from column 0 (the right):

| column | $A_i$ | $B_i$ | carry in | sum $S_i$ | carry out |
|---|---|---|---|---|---|
| 0 | 1 | 0 | 0 | 1 | 0 |
| 1 | 1 | 1 | 0 | 0 | 1 |
| 2 | 0 | 1 | 1 | 0 | 1 |
| 3 | 1 | 0 | 1 | 0 | 1 |

Reading the sum bits from column 3 down to column 0 gives $0001_2$, with a final carry out of $1$. In denary, $1011_2 = 11$ and $0110_2 = 6$, so the true sum is $17 = 10001_2$, which needs five bits. A 4-bit register keeps only $0001_2 = 1$: this is **overflow**, and the carry out of the last adder is the signal that it has happened. Processors copy that carry into a **carry flag**, which a program can test.

The same calculation in Python, with the full adder written as a function of bits:

```python
def full_adder(a, b, cin):
    x = a ^ b
    s = x ^ cin
    cout = (a & b) | (x & cin)
    return s, cout

def ripple_add(a_bits, b_bits):
    """Add two lists of bits, most significant bit first."""
    carry = 0
    result = []
    for a, b in zip(reversed(a_bits), reversed(b_bits)):
        s, carry = full_adder(a, b, carry)
        result.insert(0, s)
    return result, carry

for a, b in [("1011", "0110"), ("0101", "0011")]:
    bits, carry = ripple_add([int(c) for c in a], [int(c) for c in b])
    total = "".join(str(d) for d in bits)
    print(a, "+", b, "=", total, "carry out", carry)
```

Output:

```text
1011 + 0110 = 0001 carry out 1
0101 + 0011 = 1000 carry out 0
```

In Python, `^`, `&` and `|` are the bitwise XOR, AND and OR operators; on the values $0$ and $1$ they behave exactly like the gates. `reversed` makes the loop run from the least significant bit, as the carry requires, and `insert(0, s)` puts each new sum bit at the front of the result.
:::
:::

::: widget tracer
code: a = [1, 0, 1, 1] | b = [0, 1, 1, 0] | s = [0, 0, 0, 0] | carry = 0 | for i in range(3, -1, -1): |     total = a[i] + b[i] + carry |     s[i] = total % 2 |     carry = total // 2 | print(s, carry)
vars: i; total; carry; s
caption: The ripple-carry adder as a loop, with the bits stored most significant first so that index 3 is column 0. Here each full adder is replaced by arithmetic: `total % 2` is the sum bit and `total // 2` the carry out. Step through and compare each row of the trace table with the table in the example; watch the carry become 1 in column 1 and ripple all the way out of the top.
:::

### How fast is it?

Each full adder must wait for its carry in before its own carry out is correct. In the five-gate design, once $X = A \oplus B$ is ready (which happens in all columns at once), a carry passes through one AND and one OR to reach the next column: two **gate delays** per column. A 64-bit ripple-carry adder therefore needs about $2 \times 64 = 128$ gate delays before its top bit can be trusted — far too slow for a processor that adds billions of times per second. Real processors use **carry-lookahead** adders, which compute all the carries at once from the inputs with extra gates (each carry is a sum of products of the inputs, like any other output), trading more gates for much less delay. The ripple-carry adder is still the clearest way to understand what any adder computes.

### Subtracting with the same adder

From [[data-representation/negative-numbers]], in two's complement $A - B = A + (-B)$, and $-B$ is found by inverting every bit of $B$ and adding $1$. An adder can do both: XOR gates invert the bits, and the "add 1" goes in through the carry in of column 0, which was otherwise unused.

::: example An adder–subtractor {#ex-subtract}
Put an XOR gate on each $B$ input, with its other input connected to a control line $M$, and connect $M$ to the carry in of column 0 as well. Explain why the circuit computes $A + B$ when $M = 0$ and $A - B$ when $M = 1$, and use it to work out $0101_2 - 0011_2$ in 4 bits.
::: solution
$B_i \oplus 0 = B_i$ and $B_i \oplus 1 = \overline{B_i}$: an XOR gate is a **controlled inverter**. When $M = 0$, the adder receives $B$ unchanged and a carry in of $0$, so it computes $A + B$. When $M = 1$, it receives every bit of $B$ inverted and a carry in of $1$, so it computes $A + \overline{B} + 1 = A + (-B) = A - B$.

For $5 - 3$: $\overline{0011} = 1100$, and

$$
0101 + 1100 + 1 = 10010_2 .
$$

The adder keeps the low four bits, $0010_2 = 2$, and the carry out of $1$ is discarded, as it always is in two's-complement subtraction. One circuit, four XOR gates and one control line, gives both addition and subtraction — which is exactly how the arithmetic logic unit of a processor does it.
:::
:::

::: quiz
A 4-bit ripple-carry adder adds $0111_2$ and $0001_2$. Which statements are true?
- [x] The carry ripples through three columns before stopping.
- [ ] The final carry out is 1.
- [x] The sum bits are $1000_2$.
- [ ] Column 0 produces a carry out of 0.
::: solution
Column 0: $1 + 1 = 10_2$, sum $0$, carry $1$. Column 1: $1 + 0 + 1$, sum $0$, carry $1$. Column 2: $1 + 0 + 1$, sum $0$, carry $1$. Column 3: $0 + 0 + 1$, sum $1$, carry $0$. So the result is $1000_2 = 8$ with no carry out, and carries were produced by columns $0$, $1$ and $2$. (In two's complement, $7 + 1$ giving $1000_2 = -8$ *is* an overflow, even though the carry out is $0$ — for signed numbers, overflow is detected differently.)
:::
:::

## Circuits that remember

Every circuit so far has been combinational: change the inputs and the old output is lost. To store a bit, a circuit must keep producing it after the input that set it has gone. The trick is **feedback**: connect a gate's output back to an input, so that the circuit's own output holds it in place.

::: definition SR latch {#def-sr-latch}
An **SR latch** is made of two NOR gates, each with one input from outside — $S$ (set) and $R$ (reset) — and the other input taken from the output of the other gate. The outputs are $Q$ and $\overline{Q}$:

$$
Q = \overline{R + \overline{Q}}, \qquad \overline{Q} = \overline{S + Q}.
$$

Its behaviour is:

| $S$ | $R$ | $Q$ afterwards | meaning |
|---|---|---|---|
| 0 | 0 | unchanged | hold (remember) |
| 1 | 0 | 1 | set |
| 0 | 1 | 0 | reset |
| 1 | 1 | not allowed | both outputs 0 |
:::

Why does it remember? Suppose $Q = 1$ and $S = R = 0$. Then the lower gate computes $\overline{0 + 1} = 0$, so $\overline{Q} = 0$, and the upper gate computes $\overline{0 + 0} = 1$, so $Q = 1$ — the two gates hold each other in place. The same argument works with $Q = 0$. With $S = R = 0$ the latch has two stable states, and it stays in whichever one it was put in. Pulsing $S$ to $1$ forces $\overline{Q}$ to $0$ and hence $Q$ to $1$; pulsing $R$ forces $Q$ to $0$. Setting $S = R = 1$ forces both outputs to $0$, so they are no longer opposites, and when both inputs return to $0$ the outcome depends on which gate is faster — designs avoid this input.

(The gates figure in this course draws only circuits without loops, so latches are described here in tables.)

## Clocks and the D-type flip-flop

A processor contains thousands of stored bits, and the combinational circuits between them take different times to settle. If every stored bit could change whenever its inputs changed, half-finished results would leak into memory. The cure is a **clock**: a signal that switches steadily between $0$ and $1$, billions of times a second in a modern processor. Stored bits are allowed to change only at a **rising edge** of the clock, the instant it goes from $0$ to $1$. Between edges, the combinational logic has time to settle; at the edge, every register takes in its new value at once. A $3$ GHz clock has $3 \times 10^9$ rising edges per second, one every third of a nanosecond.

::: definition D-type flip-flop {#def-d-flip-flop}
A **D-type flip-flop** has a data input $D$, a clock input and an output $Q$. At each rising edge of the clock, $Q$ takes the value that $D$ has at that instant; at all other times $Q$ keeps its value, whatever $D$ does. It stores one bit, and it changes only on a clock edge — it is **edge-triggered**.
:::

A D-type flip-flop can be built from two latches in a row (a "master" and a "slave") with extra gates, so that the first latch follows $D$ while the clock is $0$ and the second copies the first while the clock is $1$; the result changes only at the rising edge. You do not need the details of that circuit, but you do need to be able to trace a flip-flop's behaviour.

::: example A D-type flip-flop over time {#ex-dff-timing}
A D-type flip-flop starts with $Q = 0$. Between rising edges its input $D$ changes as shown. Give $Q$ after each edge.

| time | before edge 1 | edge 1 | between | edge 2 | between | edge 3 | between | edge 4 |
|---|---|---|---|---|---|---|---|---|
| $D$ | 1 | 1 | 1 → 0 → 1 | 1 | 1 → 0 | 0 | 0 | 0 |

::: solution
$Q$ only looks at $D$ at the instant of each rising edge:

| edge | $D$ at the edge | $Q$ after the edge |
|---|---|---|
| (start) | — | 0 |
| 1 | 1 | 1 |
| 2 | 1 | 1 |
| 3 | 0 | 0 |
| 4 | 0 | 0 |

Between edges 1 and 2, $D$ briefly dropped to $0$ and came back to $1$, but there was no edge while it was $0$, so $Q$ never saw it. This is the point of edge-triggering: glitches between edges, such as an adder's outputs flickering while the carry ripples, are ignored.
:::
:::

::: widget fsm
states: Q0=Q is 0; Q1=Q is 1
start: Q0
transitions: Q0,0,Q0; Q0,1,Q1; Q1,0,Q0; Q1,1,Q1
input: 1100101
caption: A D-type flip-flop seen as a two-state machine. Each symbol is one rising clock edge, and the symbol is the value of D at that edge. Step through the input and notice that the state after each edge is simply the symbol just read: the flip-flop remembers the last value of D it saw at an edge, and nothing else.
:::

::: warning Latch or flip-flop?
A **latch** is level-sensitive: while it is enabled, its output follows its input, glitches and all. A **flip-flop** is edge-triggered: its output changes only at the clock edge. Exam questions about D-type flip-flops expect edge-triggered behaviour — $Q$ copies $D$ only at the rising edge. A common error in timing tables is to change $Q$ as soon as $D$ changes; another is to forget that $Q$ *keeps* its value between edges even when $D$ changes.
:::

### Registers

::: definition Register {#def-register}
An **$n$-bit register** is $n$ D-type flip-flops sharing one clock. At each rising edge, all $n$ bits are loaded together from the $n$ data inputs; between edges the register holds its contents. (Real registers add a "load" control: when it is $0$, a multiplexer feeds each flip-flop its own output, so the register keeps its value even at a clock edge.)
:::

Registers are the processor's working memory: the program counter, the accumulator and the general-purpose registers of [[computer-architecture/processor-architecture]] are all registers of this kind. Connect a register's output through an adder back to its input, and at each clock edge it loads its old value plus something: that is a **counter**, and it is how the program counter moves on to the next instruction.

::: example A shift register {#ex-shift-register}
Four D-type flip-flops $Q_3 Q_2 Q_1 Q_0$ are connected in a chain: the input of $Q_3$ is a serial data line, and the input of each other flip-flop is the output of the one to its left. All start at $0$. The bits $1, 0, 1, 1$ arrive on the data line, one per clock edge. What does the register hold after each edge?
::: solution
At every edge, every flip-flop takes the value its left neighbour had *just before* the edge — they all change at once, so each bit moves exactly one place.

| after edge | data in | $Q_3$ | $Q_2$ | $Q_1$ | $Q_0$ |
|---|---|---|---|---|---|
| start | — | 0 | 0 | 0 | 0 |
| 1 | 1 | 1 | 0 | 0 | 0 |
| 2 | 0 | 0 | 1 | 0 | 0 |
| 3 | 1 | 1 | 0 | 1 | 0 |
| 4 | 1 | 1 | 1 | 0 | 1 |

After four edges the register holds $1101$: the four bits that arrived one at a time are now available side by side, with the first bit to arrive in $Q_0$. This is how a serial line, such as a USB cable, delivers bits to a computer that works on whole bytes. Because all the flip-flops change at the same clock edge, it does not matter in what order we imagine them updating — with latches instead of flip-flops, a bit could race along the whole chain in one clock period.
:::
:::

::: history
George Stibitz, a mathematician at Bell Telephone Laboratories, built a binary adder from two telephone relays, some light bulbs and strips cut from a tobacco tin on his kitchen table in 1937; it became known as the "Model K", for kitchen, and led to his relay calculators at Bell Labs. Twenty years earlier, in 1918, the British physicists William Eccles and F. W. Jordan had patented a circuit of two vacuum tubes, each holding the other in its state, that could stay in either of two stable states until triggered — the first electronic flip-flop. The register of every processor since is the descendant of that two-tube circuit.
:::

## Where this leads

An adder with extra gates for AND, OR, XOR and shifts, and a multiplexer to choose among them, is an **arithmetic logic unit**; registers, a counter and a control unit around it make a processor — the subject of [[computer-architecture/processor-architecture]]. The carry flag and the overflow of [[#ex-ripple]] become the status flags that branch instructions test in [[computer-architecture/assembly-language]]. The memory chips of a computer are vast arrays of storage cells, each a cousin of the latch, selected by decoders.

::: summary
- A half adder adds two bits: $S = A \oplus B$, $C = A \cdot B$. A full adder adds three: $S = A \oplus B \oplus C_{in}$, $C_{out} = A \cdot B + (A \oplus B) \cdot C_{in}$, built from two half adders and an OR gate.
- A ripple-carry adder chains $n$ full adders, the carry out of each feeding the next; a carry out of the top column signals unsigned overflow. Its delay grows with $n$, so fast processors use carry-lookahead.
- XOR gates on the $B$ inputs plus a carry in of $1$ turn the adder into a subtractor: $A - B = A + \overline{B} + 1$.
- Feedback gives memory: an SR latch of two cross-coupled NOR gates holds a bit; $S = R = 1$ is not allowed.
- A D-type flip-flop copies $D$ to $Q$ only at the rising edge of the clock and holds it otherwise; $n$ flip-flops on one clock make an $n$-bit register.
- Clocking every register on the same edge lets combinational logic settle between edges and makes the whole machine change in step.
:::

## Exercises

::: exercise Half adder outputs {level=1}
Give the outputs $S$ and $C$ of a half adder for each of its four input combinations, and explain why $C$ and $S$ can never both be $1$.
::: solution
$00 \to S = 0, C = 0$; $01 \to S = 1, C = 0$; $10 \to S = 1, C = 0$; $11 \to S = 0, C = 1$. $C = 1$ needs $A = B = 1$, and then $S = 1 \oplus 1 = 0$. Arithmetically: the largest total of two bits is $2 = 10_2$, so the answer $11_2 = 3$ can never occur.
:::
:::

::: exercise A 4-bit addition {level=1 check="12"}
Add $0101_2$ and $0111_2$ with a 4-bit ripple-carry adder, giving the carry out of each column. What is the result in denary? (Enter the number.)
::: solution
| column | $A_i$ | $B_i$ | carry in | $S_i$ | carry out |
|---|---|---|---|---|---|
| 0 | 1 | 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 | 0 | 1 |
| 2 | 1 | 1 | 1 | 1 | 1 |
| 3 | 0 | 0 | 1 | 1 | 0 |

The sum is $1100_2 = 12$, with no carry out ($5 + 7 = 12$ fits in 4 bits).
:::
:::

::: exercise Counting gates {level=1 check="37"}
An 8-bit ripple-carry adder uses a half adder (2 gates) for column 0 and the five-gate full adder of [[#thm-full-adder]] for each other column. How many gates does it use? (Enter the number.)
::: solution
$2 + 7 \times 5 = 37$ gates. With a full adder in column 0 as well (its carry in tied to $0$, as needed for the adder–subtractor) it would be $8 \times 5 = 40$.
:::
:::

::: exercise Flip-flop timing {level=2}
A D-type flip-flop starts with $Q = 1$. At five successive rising edges, $D$ is $0, 0, 1, 0, 1$; between edges 3 and 4, $D$ goes briefly to $1$ and back to $0$. Give $Q$ after each edge. Would the answer be different for a latch that is enabled while the clock is high?
::: solution
$Q$ after edges 1 to 5: $0, 0, 1, 0, 1$ — it copies $D$ at each edge, and the glitch between edges 3 and 4 is ignored. A latch enabled while the clock is high would follow $D$ during the whole high half of each clock period, so if the glitch happened while the clock was high, the latch's output would briefly change too. With a flip-flop, only the value at the edge counts.
:::
:::

::: exercise Shift register {level=2}
The 4-bit shift register of [[#ex-shift-register]] starts holding $Q_3Q_2Q_1Q_0 = 1001$. The bits $0, 1, 1$ arrive on the data line at the next three edges. What does it hold after each edge? Which bits have been lost?
::: solution
After edge 1: $0100$. After edge 2: $1010$. After edge 3: $1101$. Each edge shifts every bit one place to the right and drops the old $Q_0$: the $1$ that was in $Q_0$ is lost at edge 1, the $0$ that moved into $Q_0$ at edge 1 is lost at edge 2, and the $0$ that moved there at edge 2 is lost at edge 3. Shifting the contents of a register one place to the right is the same as the binary shift right of [[data-representation/binary-arithmetic]], here with new bits coming in at the left.
:::
:::

::: exercise Subtraction by addition {level=2 check="-3"}
Use the adder–subtractor of [[#ex-subtract]] to compute $0011_2 - 0110_2$ in 4-bit two's complement, showing the inverted bits and the carry in. Read the answer as a signed number. (Enter the number in denary.)
::: solution
With $M = 1$, $B = 0110$ is inverted to $1001$ and the carry in is $1$:

$$
0011 + 1001 + 1 = 1101_2 ,
$$

with no carry out. As a 4-bit two's complement number, $1101_2 = -8 + 4 + 1 = -3$, and indeed $3 - 6 = -3$. Notice that here there is *no* carry out, while in [[#ex-subtract]] there was one; in two's-complement subtraction the carry out is ignored either way. What does matter for signed numbers is overflow: computing $0110_2 - 1001_2$, that is $6 - (-7) = 13$, gives the same bits $1101_2$, but $13$ does not fit in the 4-bit range $-8$ to $7$, so the processor must set a separate **overflow flag** to warn that the signed result is wrong.
:::
:::

::: exercise Carry delay {level=3 check="64"}
Assume that in a ripple-carry adder the carry takes two gate delays to pass through each full adder (one AND, one OR), and that all the $A_i \oplus B_i$ values are ready at time $0$. How many gate delays until the carry out of a 32-bit adder is correct, in the worst case? Give an example of inputs that cause the worst case. (Enter the number of gate delays.)
::: solution
The carry must pass through all 32 adders: $32 \times 2 = 64$ gate delays. The worst case is a carry that is generated in column 0 and passed on by every other column, for example $A = 11\ldots1_2$ (thirty-two $1$s) and $B = 00\ldots01_2$: column 0 adds $1 + 1$ and generates a carry, and every other column has exactly one $1$ (so $A_i \oplus B_i = 1$) and passes the carry on. Adding $1$ to a number whose bits are all $1$ is the classic worst case. A carry-lookahead adder computes the same carries with depth that grows only like $\log_2 n$.
:::
:::

::: exercise Designing a 2-bit counter {level=3}
A 2-bit counter is a register $Q_1Q_0$ that goes $00 \to 01 \to 10 \to 11 \to 00 \to \cdots$, one step per rising clock edge. Write the next-state values $D_1$ and $D_0$ as Boolean expressions in $Q_1$ and $Q_0$, and check them on all four states.
::: solution
At each edge, $Q_1Q_0$ must load $D_1D_0 = Q_1Q_0 + 1$ (mod 4). From a half adder adding $1$ to $Q_0$: the new low bit is $Q_0 \oplus 1 = \overline{Q_0}$ and the carry into the high bit is $Q_0$, so the new high bit is $Q_1 \oplus Q_0$:

$$
D_0 = \overline{Q_0}, \qquad D_1 = Q_1 \oplus Q_0 .
$$

| $Q_1Q_0$ | $D_1 = Q_1 \oplus Q_0$ | $D_0 = \overline{Q_0}$ | next state |
|---|---|---|---|
| 00 | 0 | 1 | 01 |
| 01 | 1 | 0 | 10 |
| 10 | 1 | 1 | 11 |
| 11 | 0 | 0 | 00 |

Two gates (a NOT and an XOR) and two flip-flops. This is the pattern of every sequential circuit: combinational logic computes the next state from the present state, and flip-flops load it at the clock edge — a hardware finite state machine.
:::
:::
