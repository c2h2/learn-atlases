In 1936 there were no electronic computers, and the word "computer" meant a person: someone employed to carry out long calculations with pencil and paper, following fixed rules. That year a 24-year-old mathematician at Cambridge, Alan Turing, asked a question that sounds simple: what exactly can such a person compute, if they follow rules mechanically, without any insight or cleverness? To answer it he imagined stripping the human computer down to the bare essentials. The paper becomes a long tape divided into squares. The computer looks at one square at a time. Their "state of mind" is one of finitely many possibilities. At each step they may change the symbol in the square, move one square left or right, and change state — and that is all.

The result is the **Turing machine**, and it is the most important model in this course. It is a finite state machine ([[theory-of-computation/finite-state-machines]]) with one addition: an unlimited tape that it can read, write and move along. That one addition makes all the difference. A finite state machine cannot even check balanced brackets ([[theory-of-computation/grammars-and-bnf#thm-brackets-not-regular]]); a Turing machine can carry out *any* algorithm that any computer can — sorting, searching, compiling, playing chess. This chapter defines Turing machines, shows how to trace and design them, simulates them in Python, and explains the two big ideas that came out of Turing's paper: the **universal machine**, which can imitate any other, and the **Church–Turing thesis**, which says what "computable" means.

## Tape, head and rules

::: definition Turing machine {#def-tm}
A **Turing machine** consists of

1. a **tape** divided into cells, unlimited in both directions, each holding one symbol; all but finitely many cells hold the **blank** symbol, written `_`;
2. a **head** that is positioned over one cell at a time, and can read and write that cell;
3. a finite set of **states**, including a **start state** and one or more **halting states** (such as `halt`, `accept` and `reject`); and
4. a **transition function** $\delta$: for each non-halting state $q$ and each symbol $s$ that the head might read, $\delta(q, s) = (s', d, q')$ says: **write** $s'$ in the current cell, **move** the head one cell in direction $d$ (L for left, R for right), and **go to** state $q'$.

The input is written on the tape, with the head on its first symbol and the machine in the start state. The machine then applies its transition function step after step. If it reaches a halting state it **halts**, and its output is whatever is on the tape (and, for a yes/no question, whether it halted in `accept` or `reject`). It may also **never halt**.
:::

Compare this with a finite state machine. Both have finitely many states and a rule for each (state, symbol) pair. But a finite state machine reads its input once, from left to right, and can write nothing; a Turing machine can go back and read a cell again, overwrite it, and use as much tape as it likes as scratch paper. And a finite state machine always stops when the input runs out, while a Turing machine decides for itself when to stop — and might never do so. That last point is the seed of [[theory-of-computation/the-halting-problem]].

Rules are usually given as a **transition table**, one row per (state, symbol) pair:

| state | read | write | move | next state |
|---|---|---|---|---|
| … | … | … | … | … |

A **configuration** of the machine — a complete snapshot of it at one moment — is the contents of the tape, the position of the head and the current state. Tracing a machine means writing out its configurations, one per step.

## A first machine: adding 1 in binary

::: example A binary incrementer {#ex-incrementer}
Design a Turing machine that adds $1$ to a binary number written on the tape, with the head starting on its leftmost digit. Trace it on $1011$.
::: solution
Adding $1$ by hand works from the right: change the trailing 1s to 0s and the first 0 to a 1 (if the number is all 1s, a new 1 appears at the front). The machine must first find the right-hand end. Two working states do it:

- `start`: move right over the digits until the blank after the number, then step back onto the last digit and go to `carry`;
- `carry`: we are adding a carry of $1$ to this digit. A $1$ becomes $0$ and the carry moves left; a $0$ or a blank becomes $1$ and we are finished.

| state | read | write | move | next state |
|---|---|---|---|---|
| start | 0 | 0 | R | start |
| start | 1 | 1 | R | start |
| start | _ | _ | L | carry |
| carry | 1 | 0 | L | carry |
| carry | 0 | 1 | L | halt |
| carry | _ | 1 | L | halt |

Trace on $1011$ (the cell under the head is in brackets):

| step | state | tape |
|---|---|---|
| 0 | start | [1] 0 1 1 |
| 1 | start | 1 [0] 1 1 |
| 2 | start | 1 0 [1] 1 |
| 3 | start | 1 0 1 [1] |
| 4 | start | 1 0 1 1 [_] |
| 5 | carry | 1 0 1 [1] _ |
| 6 | carry | 1 0 [1] 0 _ |
| 7 | carry | 1 [0] 0 0 _ |
| 8 | halt | [1] 1 0 0 _ |

The machine halts after $8$ steps with $1100$ on the tape: $11 + 1 = 12$. For a number with $n$ digits and $t$ trailing 1s, it takes $n + 1$ steps to reach the blank and $t + 1$ steps to deal with the carry. The worst case, all 1s, takes $2n + 2$ steps, so the machine runs in $O(n)$ time.
:::
:::

A Turing machine can be drawn as a state diagram, just like a finite state machine. Each arrow is labelled with what is read, what is written and which way the head moves — here "1→0 L" means "read 1, write 0, move left".

::: widget fsm
states: start; carry; halt
start: start
accept: halt
transitions: start,0→0 R,start; start,1→1 R,start; start,_→_ L,carry; carry,1→0 L,carry; carry,0→1 L,halt; carry,_→1 L,halt
buttons: false
caption: The control unit of the incrementer: three states and six rules, drawn like a finite state machine. What the diagram cannot show is the tape. The finite part of a Turing machine is no more powerful than a finite state machine; all its extra power comes from being able to write on the tape and move both ways along it.
:::

The tracer below runs the same machine as a short Python program. The tape is a list with a blank at each end, `head` is an index into it, and `state` is a string. Step through it and watch `head` move right to the end and then back, and the list change.

::: widget tracer
code: tape = ["_", "1", "0", "1", "1", "_"] | head = 1 | state = "right" | while state != "halt": |     symbol = tape[head] |     if state == "right": |         if symbol == "_": |             state = "carry" |             head = head - 1 |         else: |             head = head + 1 |     elif symbol == "1": |         tape[head] = "0" |         head = head - 1 |     else: |         tape[head] = "1" |         state = "halt" | print(tape)
vars: state; head; symbol; tape
table: changes
caption: The binary incrementer as a Python loop (here the moving-right state is called "right"). Each pass round the while loop is one step of the Turing machine. Count the passes and compare with the trace table above. Then imagine the tape starting as 1 1 1: which cell would the new leading 1 be written in?
:::

## Simulating Turing machines in Python

Writing out configurations by hand quickly becomes tiring. A simulator does it for us. We store the tape as a dictionary from positions to symbols, so that it can grow in both directions without limit: any position not in the dictionary holds a blank.

::: example A Turing machine simulator {#ex-simulator}
Write a function `run_tm(rules, text)` that runs a Turing machine on an input and returns the halting state, the final tape and the number of steps; with `show=True` it prints every configuration. Test it with the incrementer.
::: solution
```python
STOP = ("halt", "accept", "reject")

def show_tape(tape, head):
    """The used part of the tape, with the cell under the head in [ ]."""
    lo, hi = min(min(tape), head), max(max(tape), head)
    cells = [f"[{tape.get(i, '_')}]" if i == head else f" {tape.get(i, '_')} "
             for i in range(lo, hi + 1)]
    return "".join(cells).rstrip()

def run_tm(rules, text, show=False):
    """Simulate a Turing machine. rules maps (state, symbol) to (write, move, new state),
    with move "L" or "R" and "_" for a blank cell. It starts in state "start" on the
    first symbol and stops in "halt", "accept" or "reject"; a missing rule means reject."""
    tape = dict(enumerate(text))        # position -> symbol; a missing cell is blank
    state, head, steps = "start", 0, 0
    while state not in STOP:
        if show:
            print(f"{state:<7}", show_tape(tape, head))
        key = (state, tape.get(head, "_"))
        if key not in rules:
            state = "reject"
            break
        tape[head], move, state = rules[key]
        head += 1 if move == "R" else -1
        steps += 1
    if show:
        print(f"{state:<7}", show_tape(tape, head))
    used = "".join(tape.get(i, "_") for i in range(min(tape), max(tape) + 1))
    return state, used.strip("_"), steps

increment = {
    ("start", "0"): ("0", "R", "start"),     # move right to the end of the number
    ("start", "1"): ("1", "R", "start"),
    ("start", "_"): ("_", "L", "carry"),     # step back onto the last digit
    ("carry", "1"): ("0", "L", "carry"),     # 1 + 1 = 0, carry 1 to the left
    ("carry", "0"): ("1", "L", "halt"),      # 0 + 1 = 1, no carry: finished
    ("carry", "_"): ("1", "L", "halt"),      # carried past the left end: new digit 1
}

print(run_tm(increment, "1011", show=True))
for n in ["0", "111", "10011"]:
    print(n, "->", run_tm(increment, n))
```

Output:

```text
start   [1] 0  1  1
start    1 [0] 1  1
start    1  0 [1] 1
start    1  0  1 [1]
start    1  0  1  1 [_]
carry    1  0  1 [1] _
carry    1  0 [1] 0  _
carry    1 [0] 0  0  _
halt    [1] 1  0  0  _
('halt', '1100', 8)
0 -> ('halt', '1', 3)
111 -> ('halt', '1000', 8)
10011 -> ('halt', '10100', 9)
```

The printed configurations match the hand trace of [[#ex-incrementer]]. For `111` the carry runs off the left end of the number, and the rule `carry, _` writes a new leading `1` in a cell that was blank — the tape grew to the left. The line `tape[head], move, state = rules[key]` does the whole of one step: it writes, chooses the move and changes state.
:::
:::

## Recognising languages

A Turing machine can also answer yes/no questions, by halting in `accept` or `reject`. Here it does something no finite state machine can.

::: example A machine for aⁿbⁿ {#ex-anbn}
Design a Turing machine that accepts exactly the strings $a^n b^n$ ($n \ge 0$) — some $a$'s followed by the same number of $b$'s — and rejects every other string of $a$'s and $b$'s.
::: solution
The idea is to match the $a$'s and $b$'s in pairs, crossing them off: mark the first $a$ as `X`, run right to the first unmarked $b$ and mark it `Y`, run back left to the `X`, and repeat. When no $a$ is left, everything remaining must be `Y`s.

| state | read | write | move | next state | meaning |
|---|---|---|---|---|---|
| start | a | X | R | find_b | cross off an $a$ |
| start | Y | Y | R | check | no $a$ left |
| start | _ | _ | R | accept | empty input |
| find_b | a | a | R | find_b | skip $a$'s |
| find_b | Y | Y | R | find_b | skip crossed-off $b$'s |
| find_b | b | Y | L | back | cross off the matching $b$ |
| back | a | a | L | back | |
| back | Y | Y | L | back | |
| back | X | X | R | start | next unmarked $a$ |
| check | Y | Y | R | check | |
| check | _ | _ | R | accept | all matched |

Every (state, symbol) pair not in the table means **reject**: for example, `find_b` reaching a blank means an $a$ had no matching $b$, and `check` reading an $a$ or $b$ means the string was out of order or had extra $b$'s.

Using the simulator of [[#ex-simulator]] with these rules in a dictionary `anbn`:

```python
print(run_tm(anbn, "aabb", show=True))
for w in ["ab", "aaabbb", "aab", "abb", "abab", "ba"]:
    print(w, run_tm(anbn, w)[0])
```

Output:

```text
start   [a] a  b  b
find_b   X [a] b  b
find_b   X  a [b] b
back     X [a] Y  b
back    [X] a  Y  b
start    X [a] Y  b
find_b   X  X [Y] b
find_b   X  X  Y [b]
back     X  X [Y] Y
back     X [X] Y  Y
start    X  X [Y] Y
check    X  X  Y [Y]
check    X  X  Y  Y [_]
accept   X  X  Y  Y  _ [_]
('accept', 'XXYY', 13)
ab accept
aaabbb accept
aab reject
abb reject
abab reject
ba reject
```

We also checked the machine against the definition on all $2047$ strings of $a$'s and $b$'s of length up to $10$: it accepted exactly the strings $a^n b^n$. Each round trip crosses off one pair and walks across the string, so for an input of length $n$ the machine takes $O(n^2)$ steps. A finite state machine cannot do this at all (the argument of [[theory-of-computation/grammars-and-bnf#thm-brackets-not-regular]] applies); the Turing machine succeeds because it can *write* — the `X`s and `Y`s are its memory of how many pairs it has matched.
:::
:::

::: algorithm Designing a Turing machine {#alg-design-tm}
1. Work out how *you* would do the task by hand on a strip of paper, looking at one square at a time, and write the method as a few phases ("go to the right end", "carry to the left", "go back to the start").
2. Make each phase a state, or a small group of states. A state may remember a fixed, small amount of information (such as "I have just crossed off an $a$"), but anything that can grow — counts, copies, positions — must be kept on the tape, often with marker symbols.
3. For each state, list what the head may read and decide what to write, which way to move and which state comes next. Decide what should happen at the blanks at either end.
4. Decide when to halt, and in which halting state.
5. Trace the machine by hand on small inputs — the empty input, one symbol, a typical case — and then test it in a simulator on many inputs, comparing with a direct check.
:::

::: warning Moving off the end of the input
The most common bug in a Turing machine is forgetting what happens at a blank. A machine that moves right "until it sees a 0" will run along the blank tape for ever if there is no 0. A machine that moves left to find the start must recognise the start — by a blank, or by a marker it wrote earlier. For every state, ask: what happens if the head reads `_` here? If you leave a rule out, decide deliberately whether that means "reject" or whether that situation can never happen.
:::

::: quiz
A Turing machine has one non-halting state `s` and the rules `(s, 0) → (1, R, s)`, `(s, 1) → (0, R, s)`, `(s, _) → (_, L, halt)`. What does it do to the input `0110`?
- [x] It halts with `1001` on the tape
- [ ] It halts with `0110` on the tape
- [ ] It halts with `1111` on the tape
- [ ] It never halts
::: solution
It moves right along the input, changing every 0 to 1 and every 1 to 0, and halts when it reaches the blank after the last digit. So `0110` becomes `1001`: the machine computes the bitwise NOT. It always halts, after $n + 1$ steps for an input of length $n$.
:::
:::

## The universal Turing machine

Every machine so far has been built for one job: one table for incrementing, another for $a^n b^n$. Real computers are not like that. You do not buy a new computer to run a new program; you load the program into memory and the same machine runs it. Turing saw in 1936 that this was possible in his model too.

The key is that a Turing machine's table is finite, so it can be written down as a string of symbols: for instance, one rule per line, `state symbol write move next`. That string can be written on a tape.

::: definition Universal Turing machine {#def-utm}
A **universal Turing machine** $U$ is a Turing machine which, given on its tape the description $\langle M \rangle$ of any Turing machine $M$ followed by an input $w$, simulates $M$ on $w$: it halts if and only if $M$ halts on $w$, and then it leaves the same output (and accepts or rejects as $M$ would).
:::

::: theorem Turing's universal machine {#thm-utm}
A universal Turing machine exists.
:::

::: proof
We describe how $U$ works; turning the description into a full table is long but routine. $U$ keeps on its tape the description $\langle M \rangle$, a copy of $M$'s tape (with a marker showing where $M$'s head is) and the name of $M$'s current state. To simulate one step of $M$, it reads the symbol under the marker, searches $\langle M \rangle$ for the rule that matches the current state and that symbol (comparing strings symbol by symbol, using markers to keep its place), then writes the new symbol in the copy of $M$'s tape, moves the marker one cell left or right, and replaces the stored state name by the new one. If the new state is a halting state of $M$, $U$ halts the same way. Each of these jobs is a finite amount of searching and copying, of the kind the machines in this chapter already do. By the simulation principle ([[theory-of-computation/abstraction-and-models#thm-simulation]]), $U$ follows $M$ step by step for as long as $M$ runs.
:::

The universal machine is the theoretical form of the **stored-program computer**: the program is just data in memory, and one fixed machine runs any program. The Python simulator of [[#ex-simulator]] is already universal in this sense — the rules are data passed to it. The next example makes the point sharper by giving it the machine as *text*.

::: example A universal program {#ex-universal}
Write a function `universal(description, text)` that takes a Turing machine written as text, one rule per line, and runs it on the input, using `run_tm` from [[#ex-simulator]].
::: solution
```python
def universal(description, text):
    """Run the Turing machine written as text, one rule per line:
    state symbol write move new_state"""
    rules = {}
    for line in description.strip().splitlines():
        state, symbol, write, move, new = line.split()
        rules[(state, symbol)] = (write, move, new)
    return run_tm(rules, text)

machine = """
start 0 0 R start
start 1 1 R start
start _ _ L carry
carry 1 0 L carry
carry 0 1 L halt
carry _ 1 L halt
"""
print(universal(machine, "1011"))
print(universal(machine.replace("carry 1 0", "carry 1 1"), "1011"))
print(len(machine.strip()), "characters describe the machine")
```

Output:

```text
('halt', '1100', 8)
('halt', '1111', 8)
105 characters describe the machine
```

The first call runs the incrementer. The second changes one rule *in the text* — the carry now writes 1 instead of 0 — and the same `universal` function runs a different (and wrong) machine, which turns $1011$ into $1111$. A machine is now a string of $105$ characters, which can be stored, copied, edited, and given to another program as input. [[theory-of-computation/the-halting-problem]] uses exactly this: programs that take other programs as input, including, eventually, themselves.
:::
:::

## The Church–Turing thesis

Turing machines look feeble: one cell at a time, one step at a time, no arithmetic, no variables. Yet every attempt to find a more powerful model of mechanical computation has failed. Alonzo Church's lambda calculus (1936), which computes by rewriting expressions; Emil Post's machines (1936); counter machines ([[theory-of-computation/abstraction-and-models#def-counter-machine]]); Turing machines with several tapes, or with a two-dimensional grid instead of a tape; modern processors with gigabytes of memory; Python, C++ and every other programming language — each can simulate a Turing machine, and a Turing machine can simulate each of them. They all compute exactly the same functions.

::: definition The Church–Turing thesis {#def-church-turing}
The **Church–Turing thesis** states that every function that can be computed by an algorithm — by any effective, step-by-step mechanical procedure — can be computed by a Turing machine.
:::

It is called a *thesis*, not a theorem, because "algorithm" in the everyday sense is not a mathematical object, so the statement cannot be proved. It is a claim that a precise definition (Turing machines) captures an informal idea (what can be computed mechanically). The evidence for it is very strong: ninety years of different models, all turning out to be equivalent, and no algorithm anyone has described that a Turing machine cannot carry out.

The thesis gives us a precise word for "computable", and a test for any system:

::: definition Turing complete {#def-turing-complete}
A programming language or system is **Turing complete** if it can simulate any Turing machine (given unlimited memory). By the Church–Turing thesis, a Turing complete system can carry out any algorithm.
:::

Python is Turing complete — the simulator of [[#ex-simulator]] is the proof, given unlimited memory. So are C++, JavaScript, Scratch and the counter machine with its three instructions. Some surprising systems are too: Conway's Game of Life, a grid of cells following two simple rules, can be set up to simulate a Turing machine. Some systems are deliberately *not* Turing complete: a regular expression engine without back-references only recognises regular languages, and the core of the database language SQL in its original form could not express every algorithm. That can be an advantage: a less powerful language can make guarantees, such as "every query finishes", that a Turing complete one cannot.

::: warning What the thesis does not say
The Church–Turing thesis is about what can be computed *at all*, given unlimited time and memory. It does **not** say that every computer is equally fast — a Turing machine may need millions of steps for what a processor does in one — or that every problem can be solved: [[theory-of-computation/the-halting-problem]] shows problems that no Turing machine, and therefore no algorithm, can solve. Nor does it say that the human brain or the universe "is" a Turing machine; those are separate, much debated questions.
:::

::: quiz
Which statements are correct?
- [ ] The Church–Turing thesis has been proved mathematically.
- [x] A program in Python can simulate any Turing machine, given enough memory.
- [x] A universal Turing machine takes the description of a machine as part of its input.
- [ ] A Turing machine with two tapes can compute functions that a one-tape machine cannot.
::: solution
The thesis is not provable, since "algorithm" in the informal sense is not a mathematical notion — it is supported by evidence. Python can simulate any Turing machine (we wrote the simulator). A universal machine reads $\langle M \rangle$ and $w$ from its tape. A two-tape machine can be simulated by a one-tape machine (keep both tapes' contents on one tape, interleaved, with markers for both heads), so it computes the same functions — it may only be faster.
:::
:::

::: history
Alan Turing's paper "On computable numbers, with an application to the Entscheidungsproblem" was written in 1936 and published in the *Proceedings of the London Mathematical Society* in 1936–37. In it he defined his machines (he called them "automatic machines"), described a universal machine, and showed that some problems cannot be solved by any machine. A few months earlier, Alonzo Church at Princeton had reached the same conclusion about the Entscheidungsproblem using the lambda calculus, and Turing showed that the two approaches define the same computable functions; Emil Post independently described a very similar model in 1936. The universal machine anticipated the stored-program computers built a decade later: John von Neumann's 1945 report on the EDVAC described a machine that keeps its program in the same memory as its data, and the Manchester "Baby" ran the first stored program in 1948.
:::

## Where this leads

The universal machine has a remarkable consequence. Because machines can be written as data, we can ask questions *about* machines and hope to answer them with other machines: "does this program ever stop?", "does it ever print an error?". [[theory-of-computation/the-halting-problem]] proves that the most basic such question cannot be answered by any algorithm, and [[theory-of-computation/limits-of-computation]] maps out what that means, alongside the problems that can be solved in principle but not quickly. For a fuller university treatment of Turing machines and their variants, see [Computer Science Atlas: Turing machines](/a/cs/lesson.php?c=theory-of-computation&l=turing-machines).

::: summary
- A **Turing machine** is a finite set of states plus an unlimited **tape** and a **head**; each rule says, for a state and the symbol read, what to **write**, which way to **move** and which **state** to go to.
- A **configuration** is the tape, the head position and the state; tracing a machine means listing its configurations.
- Unlike a finite state machine, a Turing machine can rewrite its tape, move both ways and use unlimited scratch space — so it can recognise $a^n b^n$ and carry out any algorithm. It may also **never halt**.
- Design a machine by planning the hand method in phases, keeping anything that can grow on the tape (with marker symbols), and handling blanks at both ends.
- A **universal Turing machine** reads the description of any machine $M$ and an input, and simulates $M$: programs are data. This is the theory of the stored-program computer.
- The **Church–Turing thesis**: whatever can be computed by an algorithm can be computed by a Turing machine. A system that can simulate any Turing machine is **Turing complete**.
:::

## Exercises

::: exercise Trace the incrementer {level=1 check="9"}
Trace the incrementer of [[#ex-incrementer]] on the input $0111$. What is on the tape when it halts, and how many steps does it take? (Enter the number of steps.)
::: solution
`start` moves right over the four digits ($4$ steps) and reads the blank (step $5$), moving back onto the last digit. `carry` then changes the three 1s to 0s ($3$ steps) and the 0 to a 1 (step $9$). The tape holds $1000$ — that is, $7 + 1 = 8$ — after $9$ steps. Formula check: $n + 1 + t + 1 = 4 + 1 + 3 + 1 = 9$.
:::
:::

::: exercise Write a machine {level=1}
Write the transition table of a Turing machine over the alphabet $\{a, b\}$ that replaces every $a$ in the input by $b$, leaves the $b$'s alone, and halts at the end of the input.
::: solution
| state | read | write | move | next state |
|---|---|---|---|---|
| start | a | b | R | start |
| start | b | b | R | start |
| start | _ | _ | L | halt |

The machine makes one pass from left to right. It needs only one working state, because it does not need to remember anything about the symbols it has passed.
:::
:::

::: exercise Thesis and universality {level=1}
True or false? Correct the false statements. (a) A Turing machine always halts. (b) A finite state machine is a Turing machine that never writes and only moves right. (c) The tape of a Turing machine must be infinitely long in a real computer. (d) A universal Turing machine can simulate any Turing machine, including another universal one.
::: solution
(a) False: a Turing machine may run for ever (for example, a machine whose only rule moves right on every symbol). (b) True, in effect: if it only reads each input symbol once, moving right, and stops at the first blank, the tape adds nothing and it behaves as a finite state machine. (c) False: the tape is unlimited, but at any moment only finitely many cells have been used. A real computer can run any machine that does not use more memory than it has. (d) True: a universal machine is itself a Turing machine with a finite description, so it can be given as input to $U$.
:::
:::

::: exercise Unary addition {level=2}
In **unary**, the number $n$ is written as $n$ ones: $3$ is `111`. A machine adds two unary numbers written as `111+11`, leaving `11111`, with these rules:

| state | read | write | move | next state |
|---|---|---|---|---|
| start | 1 | 1 | R | start |
| start | + | 1 | R | end |
| end | 1 | 1 | R | end |
| end | _ | _ | L | erase |
| erase | 1 | _ | L | halt |

Explain why it works, and give the number of steps it takes on `111+11`.
::: solution
The machine replaces the `+` by a `1`, which joins the two blocks of ones into one block with one ones too many; it then runs to the end and erases the last `1`. On `111+11`: $3$ steps over `111`, $1$ step to change `+`, $2$ steps over `11`, $1$ step at the blank, $1$ step to erase: $8$ steps, leaving `11111`. (The simulator gives `('halt', '11111', 8)`.) In general it takes $m + n + 3$ steps for $m + n$. Unary is a wasteful way to write numbers — $1000$ needs a thousand cells — but it makes machines very simple.
:::
:::

::: exercise What does it compute? {level=2}
A machine has the rules below. Run it on `abba` and on `abab`, and describe what it does in general.

| state | read | write | move | next state |
|---|---|---|---|---|
| start | a | _ | R | haveA |
| start | b | _ | R | haveB |
| start | _ | _ | R | accept |
| haveA | a or b | (same) | R | haveA |
| haveA | _ | _ | L | checkA |
| haveB | a or b | (same) | R | haveB |
| haveB | _ | _ | L | checkB |
| checkA | a | _ | L | back |
| checkA | _ | _ | R | accept |
| checkB | b | _ | L | back |
| checkB | _ | _ | R | accept |
| back | a or b | (same) | L | back |
| back | _ | _ | R | start |

Missing rules mean reject.
::: solution
The machine erases the first symbol, remembering it in its state (`haveA` or `haveB`), runs to the right end, and checks that the last symbol is the same — erasing it too — then runs back to the start and repeats. If the ends ever differ (`checkA` reading `b`, or `checkB` reading `a`), there is no rule and the machine rejects. When nothing is left, or one middle symbol is left (the check reads a blank), it accepts. So it accepts exactly the **palindromes** over $\{a, b\}$.

`abba`: erase the `a`s at both ends, then the `b`s, then `start` reads a blank: accept. `abab`: erase the first `a`, run right, `checkA` reads `b`: reject. (In the simulator, the machine was checked against `w == w[::-1]` on all strings of length up to $10$.) Palindromes, like $a^n b^n$, are not a regular language, but a Turing machine — remembering one symbol in its state and the rest on its tape — recognises them in $O(n^2)$ steps.
:::
:::

::: exercise How long does the carry take? {level=2 check="2*20+2"}
How many steps does the incrementer take on an input of $20$ ones? (Enter the number.)
::: solution
It moves right over the $20$ digits and onto the blank ($21$ steps), then the carry changes all $20$ ones to zeros ($20$ steps) and writes a new $1$ on the blank at the left ($1$ step): $21 + 21 = 42$ steps, which is $2n + 2$ with $n = 20$. The simulator confirms the pattern $4, 6, 8, 10, \dots$ for $1, 2, 3, 4, \dots$ ones.
:::
:::

::: exercise Binary decrement {level=3}
Design a Turing machine that subtracts $1$ from a positive binary number (head starting on the leftmost digit). Give its table, trace it on $1100$, and say what it does with $1000$.
::: solution
Subtracting $1$ is the mirror image of adding $1$: from the right, trailing 0s become 1s (a "borrow" moves left), and the first $1$ becomes $0$.

| state | read | write | move | next state |
|---|---|---|---|---|
| start | 0 | 0 | R | start |
| start | 1 | 1 | R | start |
| start | _ | _ | L | borrow |
| borrow | 0 | 1 | L | borrow |
| borrow | 1 | 0 | L | halt |

On $1100$: `start` moves to the blank ($5$ steps), `borrow` turns the two 0s into 1s and the second 1 into 0: $1011$, i.e. $12 - 1 = 11$, after $8$ steps. On $1000$ it gives $0111$, which is $7$, correct but with a leading $0$; a further phase could erase leading zeros. If the input is $0$ (or all zeros), `borrow` runs off the left end and finds no rule for the blank, so the machine rejects — sensible, since $0 - 1$ is not a natural number.
:::
:::

::: exercise A two-tape machine is no stronger {level=3}
A **two-tape** Turing machine has two tapes, each with its own head; each rule depends on the state and *both* symbols read, and says what to write on each tape and how to move each head. Explain how a one-tape machine can simulate a two-tape machine, and estimate the slowdown.
::: solution
Use a bigger alphabet so that each cell of the single tape holds a *pair*: the symbol in that position of tape 1, a mark saying whether head 1 is there, the symbol of tape 2 and a mark for head 2. (A finite alphabet of pairs is still finite.) To simulate one step of the two-tape machine, the one-tape machine sweeps across the used part of its tape to find the two head marks and remember (in its state) the two symbols under them; it then sweeps again, writing the new symbols at the two marks and moving each mark one cell left or right; finally it changes to the new state. The state of the one-tape machine records the two-tape machine's state plus a little extra (which phase of the sweep, which symbols were read) — still finitely many states.

After $t$ steps the used part of the tape has length at most about $t$ (each head moves one cell per step), so each simulated step costs $O(t)$ steps, and $t$ steps of the two-tape machine cost $O(t^2)$ steps of the one-tape machine. The one-tape machine is slower — quadratically — but computes exactly the same functions. This is typical of the evidence for the Church–Turing thesis: extra features change the speed, never what can be computed.
:::
:::
