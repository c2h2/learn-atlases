Think about the turnstile at the entrance of a station or a sports ground. It is either **locked** or **unlocked**. Put a coin in while it is locked and it unlocks; push the arm while it is unlocked and you pass through, and it locks again behind you. Push it while it is locked and nothing happens; put a coin in while it is unlocked and it stays unlocked (and keeps your coin). That is the whole of its behaviour. The turnstile does not remember how many people have passed, or what time it is, or who paid. All it remembers is which of two situations it is in, and that is enough to do its job.

A machine like this — one that is always in one of a fixed, finite number of situations, and moves between them in response to inputs — is a **finite state machine**. Traffic lights, lifts, washing machines, vending machines, the buttons on a digital watch, the character in a platform game (standing, running, jumping, falling) and the part of a compiler that splits program text into words are all finite state machines. They are the first rung on the ladder of models of computation described in [[theory-of-computation/abstraction-and-models]]: machines whose *only* memory is the state they are in. This chapter shows how to describe them precisely with diagrams and tables, how to run them by hand and in Python, how to design one for a given job and prove it correct, and how to give them output.

## States and transitions

Here is the turnstile as a **state transition diagram**: a circle for each state, and an arrow for each possible move, labelled with the input that causes it.

::: widget fsm
states: Locked; Unlocked
start: Locked
transitions: Locked,coin,Unlocked; Locked,push,Locked; Unlocked,push,Locked; Unlocked,coin,Unlocked
caption: The turnstile as a state machine. Press **coin** and **push** in different orders and watch the current state and the arrow just used. Whatever you press, the machine is always in exactly one state, and there is exactly one arrow to follow for each input — that is what makes it *deterministic*.
:::

The same information can be written as a **state transition table**, with one row for each combination of current state and input:

| current state | input | next state |
|---|---|---|
| Locked | coin | Unlocked |
| Locked | push | Locked |
| Unlocked | coin | Unlocked |
| Unlocked | push | Locked |

A diagram is easier for people to read; a table is easier to check for completeness (is every combination there?) and easier to turn into a program. Both describe the same machine.

To use finite state machines for computing, we add one more ingredient: some states are marked as **accepting** (drawn with a double circle). We feed the machine a string of input symbols, one at a time; when the input runs out, the machine **accepts** the string if it has finished in an accepting state, and **rejects** it otherwise. A machine used this way answers a yes/no question about its input, such as "does this binary string contain an even number of 1s?".

::: definition Finite state machine {#def-fsm}
A **finite state machine** (FSM), also called a **deterministic finite automaton** (DFA), consists of

1. a finite set of **states** $S$;
2. a finite set of input symbols, the **alphabet** $\Sigma$;
3. a **transition function** $\delta$, which gives for each state $s$ and each symbol $a$ the next state $\delta(s, a)$;
4. a **start state** $s_0 \in S$; and
5. a set of **accepting states** $F \subseteq S$.

The machine reads a string $a_1 a_2 \dots a_n$ of symbols from left to right, starting in $s_0$ and moving from state $s$ to $\delta(s, a_i)$ on each symbol. It **accepts** the string if the state it is in after the last symbol is in $F$, and **rejects** it otherwise. The **language** of the machine is the set of all strings it accepts.
:::

A **string** is a finite sequence of symbols, and the **empty string**, with no symbols at all, is written $\varepsilon$ (epsilon). The machine accepts $\varepsilon$ exactly when its start state is accepting, because on empty input it never moves.

Notice what is *not* in the definition. There is no counter, no variable, no list, no memory of earlier symbols. Everything the machine needs to know about the input it has read so far must be summed up in which state it is in. That is the key to both designing finite state machines and understanding their limits.

::: example Tracing a parity checker {#ex-parity-trace}
The machine below has states $E$ ("even number of 1s so far") and $O$ ("odd"), start state $E$, accepting state $E$, and transitions: on $0$ stay put; on $1$ swap between $E$ and $O$. Trace it on the input $1011$. Is the string accepted?
::: solution
| symbol read | — | 1 | 0 | 1 | 1 |
|---|---|---|---|---|---|
| state after it | $E$ | $O$ | $O$ | $E$ | $O$ |

The machine ends in $O$, which is not accepting, so $1011$ is rejected. That is right: $1011$ contains three 1s, an odd number. Each 1 flips the state and each 0 leaves it alone, so after any input the state records whether an even or odd number of 1s has been read — exactly the one fact the machine needs.

This machine is used in practice: a **parity bit** is an extra bit added to a block of data so that the total number of 1s is even; the receiver runs this machine over the block, and if it ends in $O$, a bit was corrupted on the way ([[data-representation]]).
:::
:::

::: widget fsm
states: E=even; O=odd
start: E
accept: E
transitions: E,0,E; E,1,O; O,1,E; O,0,O
input: 1011
caption: The parity checker on the input 1011. Step through the symbols and compare with the trace table of the example: the state flips on every 1 and stays on every 0. At the end the machine is in *odd*, not a double-ringed state, so it rejects. Which single bit could you change to make the string accepted?
:::

### Missing transitions and the trap state

In the formal definition, $\delta(s, a)$ must be defined for *every* state and *every* symbol. In diagrams, people often leave out arrows that lead nowhere useful, with the understanding that a missing arrow means "reject at once". To make such a machine complete, we add a **trap state** (also called a dead state): a non-accepting state that every missing arrow leads to, and that loops back to itself on every symbol. Once the machine falls into it, it can never get out, so the string will be rejected.

::: example Valid identifiers {#ex-identifier}
In many programming languages a variable name must start with a letter, followed by any number of letters and digits. Writing $L$ for "any letter" and $D$ for "any digit", design a complete machine over the alphabet $\{L, D\}$ that accepts exactly the valid names, and give its transition table.
::: solution
Three states are needed: *Start* (nothing read yet), *Name* (a valid name so far), and *Trap* (the name has already gone wrong).

| state | on $L$ | on $D$ | accepting? |
|---|---|---|---|
| Start | Name | Trap | no |
| Name | Name | Name | yes |
| Trap | Trap | Trap | no |

On $LDL$ (such as `x2y`) the machine goes Start → Name → Name → Name and accepts. On $DL$ (such as `2x`) it goes Start → Trap → Trap and rejects: once the first character is a digit, no later character can rescue the name. The empty string is rejected too, since Start is not accepting — a name must have at least one character. The first stage of a compiler, the **lexical analyser**, uses machines like this one to split program text into names, numbers and symbols.
:::
:::

::: widget fsm
states: Start; Name; Trap
start: Start
accept: Name
transitions: Start,L,Name; Start,D,Trap; Name,L,Name; Name,D,Name; Trap,L,Trap; Trap,D,Trap
caption: The identifier checker with its trap state. Press L and D to build an input. Start with D and the machine falls into Trap, from which every arrow leads back to Trap — try to escape. Start with L instead and the machine stays in the accepting state Name whatever follows.
:::

::: warning Every state needs an arrow for every symbol
When you design a machine as a complete transition table, check that each state has exactly one outgoing transition for each symbol of the alphabet. Two arrows with the same label from one state make the machine non-deterministic (which arrow should it follow?), and a missing arrow leaves its behaviour undefined unless you have agreed that missing arrows go to a trap state. A quick check: a complete machine with $k$ states over an alphabet of $m$ symbols has exactly $k \times m$ rows in its transition table — $3 \times 2 = 6$ for the identifier machine.
:::

::: quiz
A machine has states $P$, $Q$, $R$, start state $P$, accepting state $R$, alphabet $\{a, b\}$, and transitions $P \xrightarrow{a} Q$, $P \xrightarrow{b} P$, $Q \xrightarrow{a} Q$, $Q \xrightarrow{b} R$, $R \xrightarrow{a} Q$, $R \xrightarrow{b} P$. Which strings does it accept?
- [x] $ab$
- [ ] $abb$
- [x] $bbaab$
- [ ] $ba$
::: solution
$ab$: $P \to Q \to R$, accepted. $abb$: $P \to Q \to R \to P$, rejected. $bbaab$: $P \to P \to P \to Q \to Q \to R$, accepted. $ba$: $P \to P \to Q$, rejected. The machine accepts exactly the strings that end in $ab$: state $Q$ means "the last symbol was $a$" and $R$ means "the last two symbols were $ab$".
:::
:::

## Designing a finite state machine

Designing a machine is a matter of answering one question: **what does the machine need to remember about the input so far?** Each different thing it might need to remember becomes a state. If you find yourself wanting to remember something that can grow without limit — "how many 1s have I seen?" — you may not be able to build a finite state machine at all; but often what you need is a small summary, such as "is the count even or odd?".

::: algorithm Designing a finite state machine {#alg-design-fsm}
1. Write down, in words, what the machine must remember about the input read so far. Each different possibility becomes one state; name each state by what it remembers.
2. Choose the start state: what is true before any input has been read?
3. Mark as accepting the states in which the input read so far should be accepted.
4. For every state and every symbol, decide which state describes the input with that symbol added. Draw the arrow (or write the table row).
5. Check: the table has (number of states) $\times$ (number of symbols) rows; trace the machine on several strings that should be accepted and several that should not, including the empty string and very short strings.
:::

::: example Strings ending in 01 {#ex-ends01}
Design a machine over the alphabet $\{0, 1\}$ that accepts exactly the strings ending in $01$. Trace it on $110101$.
::: solution
*What to remember:* how much of the pattern $01$ we have just seen. Three possibilities:

- $A$: the input does not end in $0$ or $01$ (including the empty input);
- $B$: the input ends in $0$;
- $C$: the input ends in $01$.

Start in $A$. Only $C$ is accepting. Now the arrows — for each state, ask what the input ends with once one more symbol is added:

| state | on $0$ | on $1$ | accepting? |
|---|---|---|---|
| $A$ | $B$ | $A$ | no |
| $B$ | $B$ | $C$ | no |
| $C$ | $B$ | $A$ | yes |

Two rows deserve a second look. From $B$ on $0$: the input ends in $00$, which still ends in $0$, so stay in $B$. From $C$ on $1$: the input ends in $011$, which ends neither in $0$ nor in $01$, so go back to $A$.

Trace on $110101$:

| symbol | — | 1 | 1 | 0 | 1 | 0 | 1 |
|---|---|---|---|---|---|---|---|
| state | $A$ | $A$ | $A$ | $B$ | $C$ | $B$ | $C$ |

It ends in $C$, so the string is accepted — correctly, as it ends in $01$.
:::
:::

A more surprising design: a machine that reads a binary number from left to right and tells you whether it is divisible by $3$. A number can be as long as you like, so the machine cannot remember the number. But it does not need to: it only needs the **remainder** after dividing by $3$.

Here is why that is enough. When one more bit $b$ is written on the right of a binary number $n$, the new number is $2n + b$ (just as writing a digit $d$ after a decimal number $n$ gives $10n + d$). And the remainder of $2n + b$ on division by $3$ depends only on the remainder of $n$:

$$
(2n + b) \bmod 3 = \bigl(2\,(n \bmod 3) + b\bigr) \bmod 3.
$$ {#eq-mod-step}

So three states $R_0, R_1, R_2$ ("the number so far leaves remainder $0$, $1$, $2$") are enough, with $\delta(R_r, b) = R_{(2r + b) \bmod 3}$.

::: example Divisibility by 3 {#ex-div3}
Build the transition table of the divisible-by-3 machine and trace it on $1001$ (the number $9$).
::: solution
Using $\delta(R_r, b) = R_{(2r+b) \bmod 3}$:

| state | on $0$ | on $1$ |
|---|---|---|
| $R_0$ | $R_0$ ($0 \to 0$) | $R_1$ ($0 \to 1$) |
| $R_1$ | $R_2$ ($2 \to 2$) | $R_0$ ($3 \to 0$) |
| $R_2$ | $R_1$ ($4 \to 1$) | $R_2$ ($5 \to 2$) |

The start state is $R_0$ (no bits read: the number is $0$) and the accepting state is $R_0$.

| bit | — | 1 | 0 | 0 | 1 |
|---|---|---|---|---|---|
| number so far | $0$ | $1$ | $2$ | $4$ | $9$ |
| state | $R_0$ | $R_1$ | $R_2$ | $R_1$ | $R_0$ |

The machine ends in $R_0$ and accepts: $9$ is divisible by $3$. The "number so far" row is there only to check the work — the machine never stores it.
:::
:::

::: theorem The divisible-by-3 machine is correct {#thm-div3}
For every binary string $w$, the divisible-by-3 machine ends in state $R_r$ where $r$ is the remainder when the number written by $w$ is divided by $3$. In particular it accepts $w$ exactly when that number is divisible by $3$.
:::

::: proof
By induction on the length of $w$. If $w$ is empty, the number is $0$ (remainder $0$) and the machine is in its start state $R_0$. Now suppose the claim holds for a string $w$ that writes the number $n$, so the machine is in $R_{n \bmod 3}$ after reading $w$, and add one more bit $b$. The string $wb$ writes $2n + b$. The machine moves to $R_{(2(n \bmod 3) + b) \bmod 3}$, which by [[#eq-mod-step]] is $R_{(2n + b) \bmod 3}$ — the claim for $wb$. Since $R_0$ is the only accepting state, the machine accepts exactly when the remainder is $0$.
:::

The sentence "after reading $w$, the machine is in the state that describes $w$" is the machine's **invariant**, just like a loop invariant in a program; proving a design correct means proving that every arrow preserves it.

::: widget fsm
states: R0=rem 0; R1=rem 1; R2=rem 2
start: R0
accept: R0
transitions: R0,0,R0; R0,1,R1; R1,0,R2; R1,1,R0; R2,0,R1; R2,1,R2
caption: The divisible-by-3 machine. Type the binary digits of a number with the 0 and 1 buttons, most significant bit first — for example 1100 (twelve) or 1110 (fourteen) — and check that the machine accepts exactly the multiples of 3. The state is always the remainder of the number typed so far.
:::

## Simulating a machine in Python

A machine is a table, and a table is a dictionary. The key is a pair (state, symbol) and the value is the next state; running the machine is a loop over the input.

::: example A general simulator {#ex-simulator}
Write a function `accepts(machine, text)` that runs any finite state machine on a string, and test it on the divisible-by-3 machine.
::: solution
```python
def accepts(machine, text):
    """Run a finite state machine on a string; return True if it ends in an accepting state."""
    state = machine["start"]
    for symbol in text:
        state = machine["delta"][(state, symbol)]
    return state in machine["accept"]

div3 = {
    "start": "R0",
    "accept": {"R0"},
    "delta": {("R0", "0"): "R0", ("R0", "1"): "R1",
              ("R1", "0"): "R2", ("R1", "1"): "R0",
              ("R2", "0"): "R1", ("R2", "1"): "R2"},
}

for s in ["0", "11", "110", "111", "1001", "10010"]:
    print(s, int(s, 2), accepts(div3, s))
```

Output:

```text
0 0 True
11 3 True
110 6 True
111 7 False
1001 9 True
10010 18 True
```

The function knows nothing about remainders; all the knowledge is in the table. To run a different machine you pass a different dictionary. The loop does a constant amount of work per symbol, so a finite state machine decides its question in $O(n)$ time for an input of length $n$, using a fixed amount of memory however long the input is. A symbol that is not in the alphabet raises a `KeyError`, which is Python's way of saying the transition is missing.
:::
:::

A simulator also makes it easy to *test* a design, by comparing the machine with a slower but obviously correct check on every short string.

::: example Testing a machine exhaustively {#ex-test-all}
Check the divisible-by-3 machine on every binary string of length $1$ to $12$.
::: solution
```python
from itertools import product

def accepts(machine, text):
    state = machine["start"]
    for symbol in text:
        state = machine["delta"][(state, symbol)]
    return state in machine["accept"]
div3 = {
    "start": "R0",
    "accept": {"R0"},
    "delta": {("R0", "0"): "R0", ("R0", "1"): "R1",
              ("R1", "0"): "R2", ("R1", "1"): "R0",
              ("R2", "0"): "R1", ("R2", "1"): "R2"},
}
tested = wrong = 0
for n in range(1, 13):
    for bits in product("01", repeat=n):
        s = "".join(bits)
        tested += 1
        if accepts(div3, s) != (int(s, 2) % 3 == 0):
            wrong += 1
print("strings tested:", tested)
print("disagreements:", wrong)
```

Output:

```text
strings tested: 8190
disagreements: 0
```

`product("01", repeat=n)` produces every tuple of $n$ bits, so the loop tries $2 + 4 + \dots + 4096 = 8190$ strings. No disagreement is strong evidence — but evidence, not proof. The proof is [[#thm-div3]], which covers strings of every length. Testing and proof work best together: the test catches slips in the table, and the proof covers the infinitely many cases no test can reach.
:::
:::

## Machines with output

The machines so far only answer yes or no at the end. Many real machines instead *do* something at each step: a vending machine releases a drink, a traffic light changes colour. A **Mealy machine** attaches an output to every transition.

::: definition Mealy machine {#def-mealy}
A **Mealy machine** is a finite state machine without accepting states in which every transition also produces an **output**. A transition from state $s$ on input $a$ to state $t$ with output $x$ is written $a / x$ on the arrow, and the transition table has an extra column for the output. The machine translates a string of inputs into a string of outputs, one output for each input.
:::

(A **Moore machine** is the other common kind: there the output belongs to the *state*, not the transition, as when each state of a traffic light controller simply *is* a colour. The two kinds can do the same jobs; Mealy machines often need fewer states.)

::: example A vending machine {#ex-vending}
A machine sells drinks at $30$p and accepts $10$p and $20$p coins. Design it as a Mealy machine whose output on each coin is either "–" (nothing), "drink", or "drink + 10p change". Run it on the coins $20, 20, 10, 10, 10, 20$.
::: solution
The machine must remember the credit so far: $0$, $10$ or $20$ pence. (It never needs to hold $30$p or more: as soon as the credit reaches $30$p it sells a drink and returns to $0$.)

| state (credit) | input | next state | output |
|---|---|---|---|
| $0$ | 10p | $10$ | – |
| $0$ | 20p | $20$ | – |
| $10$ | 10p | $20$ | – |
| $10$ | 20p | $0$ | drink |
| $20$ | 10p | $0$ | drink |
| $20$ | 20p | $0$ | drink + 10p change |

In Python, each table entry maps (state, input) to a pair (next state, output):

```python
# Mealy machine: (state, input) -> (next state, output)
vend = {
    (0, "10p"): (10, "-"),      (0, "20p"): (20, "-"),
    (10, "10p"): (20, "-"),     (10, "20p"): (0, "drink"),
    (20, "10p"): (0, "drink"),  (20, "20p"): (0, "drink + 10p change"),
}

state = 0
for coin in ["20p", "20p", "10p", "10p", "10p", "20p"]:
    state, output = vend[(state, coin)]
    print(coin, "->", output, "| credit now", state)
```

Output:

```text
20p -> - | credit now 20
20p -> drink + 10p change | credit now 0
10p -> - | credit now 10
10p -> - | credit now 20
10p -> drink | credit now 0
20p -> - | credit now 20
```

The output string is "–, drink + 10p change, –, –, drink, –", one output per coin. The customer who put in the last $20$p is still waiting: the machine is in state $20$ and will sell a drink on the next coin.
:::
:::

::: widget fsm
states: C0=0p; C10=10p; C20=20p
start: C0
transitions: C0,10p,C10; C0,20p,C20; C10,10p,C20; C10,20p,C0; C20,10p,C0; C20,20p,C0
caption: The states and transitions of the vending machine (this figure does not show the outputs). Feed it coins with the buttons. Every arrow that returns to 0p is a sale; find the one that also gives change. Why does the machine never need a state for 30p?
:::

::: quiz
A Mealy machine has states $X$ (start) and $Y$, alphabet $\{0, 1\}$, and transitions $X \xrightarrow{0/0} X$, $X \xrightarrow{1/0} Y$, $Y \xrightarrow{0/1} X$, $Y \xrightarrow{1/1} Y$. What is its output on the input $1101$?
- [ ] $1101$
- [x] $0110$
- [ ] $0010$
- [ ] $1011$
::: solution
Start in $X$. Read $1$: output $0$, go to $Y$. Read $1$: output $1$, stay in $Y$. Read $0$: output $1$, go to $X$. Read $1$: output $0$, go to $Y$. Output $0110$. The state remembers the previous input bit ($X$ = last bit $0$, $Y$ = last bit $1$) and each output is that previous bit: the machine delays its input by one step. Electronic circuits that do this are called flip-flops, and they are the memory cells of a processor ([[computer-architecture]]).
:::
:::

## What finite state machines cannot do

A finite state machine with $k$ states can only tell apart $k$ different situations. This is a real limit. Consider the strings of the form $0^n 1^n$ — some 0s followed by the *same number* of 1s, such as $01$, $0011$, $000111$. To check them, a machine must remember how many 0s it has read, and that number can be anything. With $k$ states, two of the inputs $\varepsilon, 0, 00, \dots, 0^k$ (that is $k + 1$ inputs) must leave the machine in the same state, by the pigeonhole principle, and from then on the machine cannot tell them apart. [[theory-of-computation/grammars-and-bnf]] turns this argument into a proof that no finite state machine checks whether brackets are balanced, and [[theory-of-computation/turing-machines]] adds the unlimited memory that such tasks need.

Inside this limit, though, finite state machines are everywhere, precisely because they are so limited: a machine with fixed memory and one step per symbol can be built from a handful of logic gates, runs in linear time, and can be checked state by state. [[theory-of-computation/regular-expressions]] shows a much more compact way of describing exactly the languages they accept.

::: history
Warren McCulloch and Walter Pitts described networks of simplified "neurons" in 1943; such a network has finitely many states, and their paper is often counted as the start of automata theory. George Mealy described machines with outputs on their transitions in the *Bell System Technical Journal* in 1955, and Edward Moore's paper on machines with outputs on their states appeared in the collection *Automata Studies* in 1956, the same volume that contained Stephen Kleene's work on regular expressions. In 1959 Michael Rabin and Dana Scott published "Finite automata and their decision problems", which set out the theory in the form used today and introduced non-deterministic machines; they received the Turing Award for it in 1976.
:::

## Where this leads

[[theory-of-computation/regular-expressions]] describes the same languages as finite state machines with short patterns such as `(0|1)*01`, and you will see how a pattern becomes a machine. [[theory-of-computation/grammars-and-bnf]] proves the limit sketched above and introduces grammars, which describe nested structures that no finite machine can check. [[theory-of-computation/turing-machines]] gives a finite state machine an unlimited tape to read and write, and in doing so captures every algorithm. Beyond school, finite automata are the first chapter of the university course ([Computer Science Atlas: finite automata](/a/cs/lesson.php?c=theory-of-computation&l=finite-automata)), and the lexical analysers of compilers are built from them ([Computer Science Atlas: lexical analysis](/a/cs/lesson.php?c=compilers&l=lexical-analysis)).

::: summary
- A **finite state machine** has finitely many states, a start state, a transition for each state and symbol, and accepting states; it accepts a string if it ends in an accepting state.
- Machines are drawn as **state transition diagrams** and written as **state transition tables**; a complete machine with $k$ states over $m$ symbols has $k \times m$ transitions. Missing arrows can be sent to a **trap state**.
- To design a machine, decide **what it must remember** about the input so far; each possibility is one state. Prove it correct by showing every arrow keeps the invariant "the state describes the input read so far".
- A binary number can be tested for divisibility by $3$ with three states, because the remainder of $2n + b$ depends only on the remainder of $n$.
- In Python a machine is a dictionary from (state, symbol) to next state; it runs in $O(n)$ time and constant memory. Exhaustive tests on short strings catch slips; proofs cover all lengths.
- A **Mealy machine** outputs a symbol on each transition (a **Moore machine** outputs one per state).
- A finite state machine cannot count without limit, so it cannot check strings such as $0^n 1^n$.
:::

## Exercises

::: exercise Trace and decide {level=1}
Trace the "ends in 01" machine of [[#ex-ends01]] on the inputs (a) $0110$ and (b) $1001$, giving the state after each symbol. Is each string accepted?
::: solution
(a) $A \xrightarrow{0} B \xrightarrow{1} C \xrightarrow{1} A \xrightarrow{0} B$. It ends in $B$: rejected (the string ends in $10$).
(b) $A \xrightarrow{1} A \xrightarrow{0} B \xrightarrow{0} B \xrightarrow{1} C$. It ends in $C$: accepted (the string ends in $01$).
:::
:::

::: exercise From diagram to table {level=1}
Write the complete transition table of the turnstile with an extra input **alarm**: from either state, alarm sends the turnstile to a new state **Broken**, which stays Broken on every input. How many rows does the table have?
::: solution
| current state | input | next state |
|---|---|---|
| Locked | coin | Unlocked |
| Locked | push | Locked |
| Locked | alarm | Broken |
| Unlocked | coin | Unlocked |
| Unlocked | push | Locked |
| Unlocked | alarm | Broken |
| Broken | coin | Broken |
| Broken | push | Broken |
| Broken | alarm | Broken |

There are $3$ states and $3$ inputs, so $3 \times 3 = 9$ rows. Broken behaves like a trap state: once in it, the turnstile never leaves (until an engineer resets it — which would be a fourth input).
:::
:::

::: exercise Counting accepted strings {level=1 check="8"}
How many binary strings of length exactly $4$ does the parity checker of [[#ex-parity-trace]] accept? (Enter the number.)
::: solution
It accepts the strings with an even number of 1s: none ($1$ string, $0000$), two ($\binom{4}{2} = 6$ strings) or four ($1$ string, $1111$). That is $1 + 6 + 1 = 8$ — exactly half of the $16$ strings. (Flipping the last bit pairs every accepted string with a rejected one, so it is always half.)
:::
:::

::: exercise At least two a's {level=2}
Design a complete finite state machine over $\{a, b\}$ that accepts exactly the strings containing at least two $a$'s. Give the table, say what each state remembers, and trace it on $babba$ and $baaba$.
::: solution
Remember how many $a$'s have been seen, but only up to $2$ — beyond that, the exact number does not matter.

| state | remembers | on $a$ | on $b$ | accepting? |
|---|---|---|---|---|
| $Z$ | no $a$ yet | $O$ | $Z$ | no |
| $O$ | exactly one $a$ | $T$ | $O$ | no |
| $T$ | two or more $a$'s | $T$ | $T$ | yes |

Start in $Z$. $babba$: $Z, Z, O, O, O, T$ — accepted (it has two $a$'s). $baaba$: $Z, Z, O, T, T, T$ — accepted. A string such as $bbab$ ends in $O$ and is rejected. "Count up to a fixed number and then stop counting" is a common trick for keeping the number of states finite.
:::
:::

::: exercise No two 1s together {level=2 check="21"}
Design a machine over $\{0, 1\}$ that accepts the strings in which no two 1s are next to each other (such as $10100$ but not $10110$). Then count how many strings of length $6$ it accepts, by hand or with the simulator of [[#ex-simulator]]. (Enter the number.)
::: solution
States: $P$ = "last symbol was not $1$" (including the start), $Q$ = "last symbol was $1$", $X$ = trap ("two 1s together have appeared"). $P \xrightarrow{0} P$, $P \xrightarrow{1} Q$, $Q \xrightarrow{0} P$, $Q \xrightarrow{1} X$, and $X$ goes to $X$ on both symbols. Accepting: $P$ and $Q$.

Counting: let $p_n$ and $q_n$ be the numbers of accepted strings of length $n$ ending in $P$ and $Q$. Then $p_{n+1} = p_n + q_n$ and $q_{n+1} = p_n$, starting from $p_0 = 1$, $q_0 = 0$. The totals for $n = 0, 1, 2, \dots, 6$ are $1, 2, 3, 5, 8, 13, 21$ — the Fibonacci numbers. So $21$ strings of length $6$ are accepted. A brute-force check agrees:

```python
from itertools import product
print(sum(1 for b in product("01", repeat=6) if "11" not in "".join(b)))
```

Output:

```text
21
```
:::
:::

::: exercise Edge detector {level=2}
Design a Mealy machine over $\{0, 1\}$ that outputs $1$ exactly when the current input is $1$ and the previous input was $0$ (a "rising edge"), and $0$ otherwise; treat the input before the first symbol as $0$. Give its output on $0110111$.
::: solution
The machine must remember the previous input: state $L$ (last input $0$, also the start) and state $H$ (last input $1$).

| state | input | next state | output |
|---|---|---|---|
| $L$ | $0$ | $L$ | $0$ |
| $L$ | $1$ | $H$ | $1$ |
| $H$ | $0$ | $L$ | $0$ |
| $H$ | $1$ | $H$ | $0$ |

On $0110111$: $L \xrightarrow{0/0} L \xrightarrow{1/1} H \xrightarrow{1/0} H \xrightarrow{0/0} L \xrightarrow{1/1} H \xrightarrow{1/0} H \xrightarrow{1/0} H$. Output $0100100$: a $1$ at each place where a run of 1s begins. Games use exactly this to make one press of a button fire once, however long the button is held.
:::
:::

::: exercise Find the bug {level=3}
A student designed the "ends in 01" machine with the same table as [[#ex-ends01]] except that the transition from $C$ on $1$ goes to $C$ instead of $A$. Find the shortest string on which the student's machine gives the wrong answer, and explain the mistake in terms of what state $C$ is supposed to remember.
::: solution
The shortest such string is $011$. The student's machine goes $A \to B \to C \to C$ and accepts, but $011$ ends in $11$, not $01$. (Longer examples are $0011$, $0111$ and $1011$.) State $C$ means "the input ends in $01$". After a further $1$ the input ends in $011$, which no longer ends in $01$ — and it does not end in $0$ either — so the invariant forces the next state to be $A$. The student's arrow breaks the invariant. The bug only shows on strings that pass through $C$ and then read a $1$, which is why exhaustive testing on short strings (as in [[#ex-test-all]]) finds it at once, while a few hand-picked tests might not.
:::
:::

::: exercise Divisible by 5 {level=3}
Design a finite state machine that reads a binary number from the most significant bit and accepts exactly the multiples of $5$. Give the full transition table, prove it correct, and trace it on $1111$ (fifteen).
::: solution
Use one state for each remainder, $R_0, \dots, R_4$, with $\delta(R_r, b) = R_{(2r + b) \bmod 5}$, start state $R_0$ and accepting state $R_0$.

| state | on $0$ | on $1$ |
|---|---|---|
| $R_0$ | $R_0$ | $R_1$ |
| $R_1$ | $R_2$ | $R_3$ |
| $R_2$ | $R_4$ | $R_0$ |
| $R_3$ | $R_1$ | $R_2$ |
| $R_4$ | $R_3$ | $R_4$ |

*Proof:* exactly as in [[#thm-div3]], with $5$ in place of $3$: by induction on the length, the state after reading a string that writes $n$ is $R_{n \bmod 5}$, because $(2n + b) \bmod 5 = (2(n \bmod 5) + b) \bmod 5$.

Trace on $1111$: numbers so far $1, 3, 7, 15$; states $R_1, R_3, R_2, R_0$. The machine accepts, and indeed $15 = 3 \times 5$. The same idea gives a machine with $m$ states for divisibility by any $m$.
:::
:::

::: exercise Why counting is impossible {level=3}
Explain carefully why no finite state machine accepts exactly the strings $0^n 1^n$ ($n \ge 0$): the empty string, $01$, $0011$, $000111$, and so on.
::: hint
Suppose a machine with $k$ states did. Feed it $0^0, 0^1, \dots, 0^k$.
:::
::: solution
Suppose some machine $M$ with $k$ states accepts exactly these strings. Consider the $k + 1$ inputs $0^0, 0^1, \dots, 0^k$. There are more inputs than states, so (pigeonhole) two of them, $0^i$ and $0^j$ with $i < j$, leave $M$ in the same state $s$. Now append $1^i$ to both. From state $s$ the machine reads the same symbols in both cases, so it ends in the same state, and it gives the same answer for $0^i 1^i$ and for $0^j 1^i$. But $0^i 1^i$ must be accepted and $0^j 1^i$ (more 0s than 1s) must be rejected. This contradiction shows that no such machine exists. The argument works however large $k$ is: the problem is not that the machine is too small, but that *any* fixed number of states is too small.
:::
:::
