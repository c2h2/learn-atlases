In 1933 the London Underground started handing out a new kind of map. Its designer, an engineering draughtsman called Harry Beck, had thrown away almost everything an ordinary map shows. There were no streets, no parks and no true distances: stations in the crowded centre were spread out, far-flung stations were pulled in, and every line ran horizontally, vertically or at 45 degrees. What was left was the one thing a passenger needs underground — which stations are on which line, in which order, and where you can change. The map was "wrong" about almost everything, and it was an instant success. Versions of it are still used today, and transport maps all over the world copy its idea.

Beck's map is an **abstraction**: a picture of the network that keeps exactly the details that matter for a purpose and throws the rest away. This whole course is built on the same move. We want to answer questions about *all* computers — what can they compute, how much memory do they need, are there problems none of them can solve? Real computers are far too complicated to reason about directly: billions of transistors, caches, clocks, operating systems, and a new model every year. So computer scientists replace them with **models of computation**, small mathematical machines that keep only what matters for computing. This chapter explains what abstraction is, the different kinds that computer scientists use, what a model of computation is, and why answers about tiny, simple models turn out to be answers about every computer that has been or ever will be built.

## What abstraction is

::: definition Abstraction {#def-abstraction}
**Abstraction** is the process of removing details that are not needed for a particular purpose, so that we can concentrate on the details that are. The result — a map, a diagram, a data structure, a function, a mathematical model — is also called an abstraction.
:::

Two words in the definition carry the weight: *removing* and *purpose*. An abstraction is always simpler than the thing it describes, and it is always simpler *for some purpose*. The Tube map is excellent for planning a journey by train and useless for planning a walk: two stations that are a long way apart on the map can be a five-minute stroll from each other in the street. Before using an abstraction, ask what it was made for.

There are two main kinds of abstraction, and A level syllabuses name them both.

::: definition Representational abstraction {#def-representational}
A **representational abstraction** is a representation of a problem or a system arrived at by removing unnecessary details. It answers the question "what do I need to keep track of?".
:::

::: definition Abstraction by generalisation {#def-generalisation}
**Abstraction by generalisation** (or by classification) groups different problems or objects by the characteristics they have in common, so that one solution, one description or one piece of code serves them all. It answers the question "what do these cases have in common?".
:::

Representational abstraction removes detail from one thing; generalisation notices that several things are, in the respect that matters, the same thing. Programmers use both all day long. A game of noughts and crosses stored as a list of nine characters is a representational abstraction (the colour of the pen and the size of the grid are gone). A function `winner(board)` that works for *every* board, rather than a page of separate checks for particular positions, is a generalisation.

### Representational abstraction: keeping what matters

The most famous representational abstraction in mathematics is also one of the oldest, and it is the ancestor of the graphs you used in [[algorithms-2/graph-search]].

::: example The bridges of Königsberg {#ex-konigsberg}
The city of Königsberg (now Kaliningrad) was built on both banks of a river and on two islands, joined by seven bridges: two bridges from the north bank to the central island, two from the south bank to the central island, one from each bank to the eastern island, and one between the two islands. The citizens asked whether you could walk around the city crossing every bridge exactly once. Represent the problem with an abstraction, and answer it.
::: solution
The shape of the land, the length of the bridges and the route you take *on* each piece of land do not matter: once you are on the central island you can walk anywhere on it. What matters is which pieces of land each bridge joins. So we draw one dot for each of the four land masses — North bank $N$, South bank $S$, central island $C$, eastern island $E$ — and one line for each bridge:

| land | bridges ending there | number |
|---|---|---|
| $C$ | $N$, $N$, $S$, $S$, $E$ | $5$ |
| $N$ | $C$, $C$, $E$ | $3$ |
| $S$ | $C$, $C$, $E$ | $3$ |
| $E$ | $N$, $S$, $C$ | $3$ |

Now the question is about the drawing alone: is there a route along the lines that uses every line exactly once? Think about any piece of land that is neither where the walk starts nor where it ends. Every time the walk arrives there by one bridge, it leaves by another, so the bridges at that place are used in pairs: their number must be even. Only the start and the end can have an odd number of bridges. Here all four land masses have an odd number, so no such walk exists, wherever you start.

Leonhard Euler gave this argument in 1736. Notice how much the abstraction did: the question became one about dots and lines, the answer became a matter of counting, and the same argument now works for every city, every network of corridors and every drawing that you are asked to trace without lifting your pen.
:::
:::

A representational abstraction is good when it keeps everything needed to answer the question and nothing more. Too little detail and you can no longer answer; too much and the answer is buried.

::: example Choosing what to keep {#ex-keep}
A school wants a program that suggests the quickest walking route between two classrooms. Which of these details should the model keep: the corridors and which rooms they join; the length of each corridor; the colour of the walls; the stairs, and whether each has a lift beside it; the names of the teachers in each room; the times of day when a corridor is crowded?
::: solution
Keep the rooms and corridors (they are the graph), the corridor lengths (they are the weights for a shortest-path search, as in [[algorithms-2/shortest-paths]]), and the stairs with their lifts (a student with a broken leg needs a route without stairs — the purpose includes *who* is walking). Drop the wall colours and the teachers' names: they never change which route is quickest. The crowded times are a judgement call: a simple first version leaves them out; a better version might add a delay to some corridors at the change of lessons. Real modelling is like this — there is often more than one reasonable abstraction, and the right one depends on how good the answers need to be.
:::
:::

The following figure is a representational abstraction of a small railway network, in the style of the Tube map: stations and the direct links between them, nothing else. It is exactly the information breadth-first search needs.

::: widget graph
nodes: Ash@0,0; Bay@1,0; Cross@2,0; Dock@3,0; Elm@1,1; Fen@2,1; Gate@3,1; Hill@2,2
edges: Ash-Bay; Bay-Cross; Cross-Dock; Bay-Elm; Elm-Fen; Cross-Fen; Fen-Gate; Dock-Gate; Fen-Hill
algorithm: bfs
start: Ash
caption: A railway network with the geography removed. Step through breadth-first search from Ash: the stations are reached in order of the number of stops needed, so the search answers "fewest stops from Ash" for every station at once. Where the stations really are, and how far apart, has been abstracted away — which is fine for "fewest stops" and wrong for "shortest walk".
:::

### Abstraction by generalisation: one solution for many problems

Generalisation is the reason we write functions with parameters. A function that adds the numbers from $1$ to $10$ solves one problem; a function that adds the numbers from $1$ to $n$ solves infinitely many.

::: example Generalising three functions {#ex-generalise}
A program contains three functions. Replace them with one general function, and show that the three old calls give the same answers.

```python
def count_passes(marks):
    n = 0
    for m in marks:
        if m >= 50:
            n = n + 1
    return n

def count_negatives(readings):
    n = 0
    for r in readings:
        if r < 0:
            n = n + 1
    return n

def count_long_words(words):
    n = 0
    for w in words:
        if len(w) > 6:
            n = n + 1
    return n
```
::: solution
The three functions do the same thing — count the items of a list that pass a test — and differ only in the test. Make the test a parameter (a function passed as a value, as in [[programming-techniques/higher-order-functions]]):

```python
def count_if(items, test):
    """Return how many items of the list pass the test."""
    n = 0
    for item in items:
        if test(item):
            n = n + 1
    return n

marks = [72, 45, 50, 38, 91]
readings = [3.5, -1.0, 0.0, -4.2]
words = ["state", "machine", "abstraction", "model", "grammar"]

print(count_if(marks, lambda m: m >= 50))
print(count_if(readings, lambda r: r < 0))
print(count_if(words, lambda w: len(w) > 6))
```

Output:

```text
3
2
3
```

The marks $72$, $50$ and $91$ pass; $-1.0$ and $-4.2$ are negative; "machine" (7 letters), "abstraction" and "grammar" (7 letters) are longer than six letters. One loop, written and tested once, now serves every "how many satisfy…" question. Python itself contains this generalisation: `sum(1 for m in marks if m >= 50)` does the same job.
:::
:::

### Other kinds of abstraction

Computer scientists have names for several more specialised kinds of abstraction. You will meet them across the atlas; here they are side by side.

| kind | what is hidden or removed | example |
|---|---|---|
| procedural abstraction | the steps of a calculation, behind a named procedure with parameters | `sorted(xs)`: you need not know how Python sorts |
| functional abstraction | even the method: only the input–output relationship matters | "a function that returns the square root of $x$" |
| data abstraction | how data is stored, behind a set of operations | a stack offers push and pop; whether it is a list or a linked list is hidden ([[data-structures/stacks]]) |
| information hiding | the internal details of an object that other parts of the program need not see | private attributes of a class ([[object-oriented-programming]]) |
| decomposition | a big problem is split into smaller problems, each solved separately | a game split into input, rules, drawing |
| composition | small solutions are combined into a bigger one | functions called one after another; procedures built from procedures |
| problem abstraction (reduction) | the details of a new problem, until it becomes a problem already solved | a puzzle turned into a graph search |

The last row deserves an example, because it is one of the most powerful ideas in computer science — and one we will use in [[theory-of-computation/the-halting-problem]] to prove that some problems cannot be solved at all.

::: example Reducing a puzzle to graph search {#ex-reduction}
A farmer must take a wolf, a goat and a cabbage across a river. The boat holds the farmer and at most one passenger. Left alone together, the wolf eats the goat and the goat eats the cabbage. What is the smallest number of crossings that gets everyone across safely?
::: solution
Strip the story down to what matters: at each moment, each of the four (farmer, wolf, goat, cabbage) is on one bank or the other. A **state** of the puzzle is the set of things on the far bank; there are $2^4 = 16$ possible states, some of them unsafe. A crossing moves the farmer, perhaps with one passenger, and turns one state into another. So the puzzle *is* a graph: states are vertices, safe crossings are edges, and the question "fewest crossings" is "shortest path from the empty far bank to the full far bank", which breadth-first search answers.

```python
from collections import deque
ITEMS = "FWGC"   # farmer, wolf, goat, cabbage

def safe(state):
    """state: the set of items on the far bank."""
    for bank in (state, set(ITEMS) - state):
        if "F" not in bank and ("W" in bank and "G" in bank or "G" in bank and "C" in bank):
            return False
    return True

def moves(state):
    farmer_far = "F" in state
    here = state if farmer_far else set(ITEMS) - state
    for passenger in [None] + [x for x in here if x != "F"]:
        moving = {"F"} | ({passenger} if passenger else set())
        new = state - moving if farmer_far else state | moving
        if safe(new):
            yield frozenset(new)

start, goal = frozenset(), frozenset(ITEMS)
dist = {start: 0}
queue = deque([start])
while queue:
    s = queue.popleft()
    for t in moves(s):
        if t not in dist:
            dist[t] = dist[s] + 1
            queue.append(t)
print(len(dist), "safe states reachable")
print(dist[goal], "crossings")
```

Output:

```text
10 safe states reachable
7 crossings
```

Seven crossings: take the goat over, come back alone, take the wolf over, bring the goat back, take the cabbage over, come back alone, take the goat over. We did not write a "river puzzle solver"; we abstracted the puzzle into a graph and reused breadth-first search from [[algorithms-2/graph-search]]. The same program, with a different `safe` and `moves`, solves every puzzle of the same shape.
:::
:::

::: warning An abstraction is not the real thing
Every abstraction leaves something out, and a conclusion is only as good as the abstraction it came from. A route planner that models roads without one-way streets will send drivers the wrong way; a physics engine that ignores friction lets a ball roll for ever. When a program built on a model gives a strange answer, check the model before the code: was something removed that mattered for this question? The models of computation in this course are chosen with great care so that what they leave out — speed, electricity, the brand of processor — really does not change the answer to the questions we ask.
:::

::: quiz
A satellite-navigation app stores each road as a line between two junctions, with its length, speed limit and whether it is one-way. Which statements are correct?
- [x] This is a representational abstraction of the road network.
- [ ] It is a poor abstraction because it leaves out the road surface and the buildings beside the road.
- [x] Using one shortest-path function for every journey, whatever the start and end, is abstraction by generalisation.
- [ ] Because it is an abstraction, it cannot give a correct quickest route.
::: solution
The map keeps the junctions, connections, lengths, speed limits and directions — what a route planner needs — and drops everything else, which is representational abstraction. The surface and buildings do not change the quickest route, so leaving them out is good abstraction, not poor. One function solving every journey is a generalisation. An abstraction can certainly give correct answers — to the questions it was designed for.
:::
:::

## Models of computation

Now we turn the tool on computers themselves. What does a computer *do*, once we remove everything that is not essential?

It reads some input — keys pressed, a file, a number. It keeps some information as it works — the contents of memory and registers, which we call its **state**. It takes steps, each of which changes the state according to fixed rules that depend on the current state and what it reads. And at some point it may stop and give an answer. The speed of the steps, the material it is made from, whether the memory is a chip or a magnetic disc, the shape of the case: none of this affects *what* it can compute, only how fast or how conveniently.

::: definition Model of computation {#def-model}
A **model of computation** is a precise mathematical description of a computing machine. It says

1. what the machine can **store** (its states and its memory),
2. how it **reads input**,
3. which **steps** it can take, as fixed rules depending on its current state and what it reads, and
4. what counts as its **output** or its **answer**, and when it has finished.

A model is **deterministic** if in every situation its rules allow exactly one next step.
:::

The models in this course form a ladder. Each one is a representational abstraction of a computer that keeps a bit more than the one before.

| model | memory | what it can do | chapter |
|---|---|---|---|
| finite state machine | a fixed, finite number of states; nothing else | recognise patterns such as "an even number of 1s", control traffic lights and vending machines | [[theory-of-computation/finite-state-machines]] |
| regular expression | (a description, not a machine) | describes exactly the patterns finite state machines recognise | [[theory-of-computation/regular-expressions]] |
| grammar in BNF | (a description) | describes nested structures, such as brackets and programming languages | [[theory-of-computation/grammars-and-bnf]] |
| Turing machine | a finite control plus an unlimited tape | carry out any algorithm at all | [[theory-of-computation/turing-machines]] |

Each row is "simpler" than a real computer, but in different ways. The finite state machine is simpler because its memory is limited to its current state. The Turing machine is *simpler* in that its steps are absurdly small — read one symbol, write one symbol, move one square — but *more generous* in one respect: its memory never runs out. That generosity looks odd at first. The next example shows why it is the right choice.

::: example How many states does a laptop have? {#ex-laptop-states}
A machine with $n$ bits of memory (counting every register, cache and memory cell) has $2^n$ possible contents. How many states does a laptop with $8$ GiB of memory have, ignoring its disc? How many decimal digits does that number have?
::: solution
$8$ GiB is $8 \times 2^{30} = 2^{33}$ bytes, which is $2^{33} \times 8 = 2^{36}$ bits — about $6.9 \times 10^{10}$ bits. Each bit is $0$ or $1$ independently, so the number of different memory contents is

$$
2^{2^{36}} = 2^{68\,719\,476\,736}.
$$

A number $2^n$ has about $n \log_{10} 2 \approx 0.301\,n$ decimal digits, so this one has about $2.07 \times 10^{10}$ digits — twenty billion digits. Printed at 3000 digits a page, writing it out would take around seven million pages.

So, strictly speaking, a laptop *is* a finite state machine: at any moment it is in one of finitely many states, and each step moves it to the next. But the number of states is so vast that treating it as finite tells us nothing useful. Programs are not written as tables of $2^{2^{36}}$ states; they are written as if memory were available whenever needed, and when a program runs out we buy more memory or a bigger disc rather than rewriting the program. A model with **unlimited** memory — the Turing machine — captures that much better than a model with a fixed number of states.
:::
:::

The figure shows the simplest kind of model: a machine with four states, here a 2-bit counter. It has no memory except which state it is in.

::: widget fsm
states: S0=00; S1=01; S2=10; S3=11
start: S0
transitions: S0,tick,S1; S1,tick,S2; S2,tick,S3; S3,tick,S0; S0,reset,S0; S1,reset,S0; S2,reset,S0; S3,reset,S0
caption: A 2-bit counter as a state machine. Press **tick** several times: the state goes 00, 01, 10, 11 and wraps round to 00, exactly like a 2-bit register adding 1 with overflow. Press **reset** from any state. Everything this machine "knows" is which of its four states it is in — a laptop is the same kind of thing with $2^{2^{36}}$ states.
:::

## Why simple models tell us about every computer

Here is the surprising fact that makes the whole subject work. Take a very simple model — far simpler than a real processor — and it can still compute everything a real processor can. The reason is **simulation**.

::: theorem The simulation principle {#thm-simulation}
Suppose machine $A$ can **simulate** machine $B$: there is a fixed way of representing each state of $B$ as a state of $A$, and a fixed method by which $A$ carries out each single step of $B$ in some finite number of its own steps. Then every problem that $B$ can solve, $A$ can solve too (perhaps more slowly).
:::

::: proof
Let $B$ solve some problem: on each input it runs through states $s_0, s_1, s_2, \dots$ and stops with an answer. Give $A$ the representation of $s_0$. By the fixed method, $A$ reaches the representation of $s_1$ in finitely many steps, then of $s_2$, and so on, by induction on the number of steps of $B$. If $B$ stops after $t$ steps, $A$ reaches the representation of $s_t$ after finitely many steps, reads off the answer, and stops with the same answer.
:::

You use the simulation principle whenever you run a program. The Python interpreter is a program for your processor that simulates an imaginary "Python machine", one bytecode instruction at a time. An emulator for an old games console simulates that console on a modern computer. And in the other direction, a pencil-and-paper model can simulate a real processor, because each processor instruction is a small, mechanical change to a finite amount of memory.

To see how little a machine needs, here is one of the simplest models that is as powerful as any computer: the counter machine, also called a register machine.

::: definition Counter machine {#def-counter-machine}
A **counter machine** has a finite number of **registers** $r_0, r_1, \dots$, each holding a whole number $\ge 0$ (with no upper limit), and a program: a numbered list of instructions of only three kinds.

- `INC r, j` — add $1$ to register $r$, then go to instruction $j$.
- `DEC r, j, k` — if register $r$ is greater than $0$, subtract $1$ from it and go to instruction $j$; otherwise leave it at $0$ and go to instruction $k$.
- `HALT` — stop.

The machine starts at instruction $0$ with the input in some of the registers, and the output is in a register when it halts.
:::

There is no multiplication, no comparison, no `if` beyond "is this register zero?", no variables beyond the registers. And yet:

::: algorithm Addition on a counter machine {#alg-counter-add}
Input: $a$ in register $0$, $b$ in register $1$. Output: $a + b$ in register $0$.

```text
0: DEC 1, 1, 2      if r1 > 0, take 1 from r1 and go to 1; else go to 2
1: INC 0, 0         add 1 to r0, go back to 0
2: HALT
```
:::

The program moves register $1$ into register $0$ one unit at a time. Below the same machine is written as a Python loop that you can step through. The variable `pc` (program counter) holds the number of the instruction about to run — the machine's state, apart from its registers.

::: widget tracer
code: a = 3 | b = 4 | pc = 0 | while pc != 2: |     if pc == 0: |         if b > 0: |             b = b - 1 |             pc = 1 |         else: |             pc = 2 |     elif pc == 1: |         a = a + 1 |         pc = 0 | print(a)
vars: pc; a; b
table: changes
caption: The counter machine of the addition algorithm, simulated in Python. Step through it and watch the trace table: `pc` alternates between 0 and 1 while units move from `b` to `a`, and the final test of `b` sends `pc` to 2, the HALT instruction. Change nothing and count: how many instructions does the machine carry out for $a = 3$, $b = 4$?
:::

::: example A counter machine simulator {#ex-counter-sim}
Write a Python function that runs any counter machine program, and use it to run [[#alg-counter-add]] on $a = 3$, $b = 4$, counting the instructions executed.
::: solution
```python
def run(program, registers):
    """Run a counter machine. Each instruction is
    ("INC", r, j): add 1 to register r, go to instruction j
    ("DEC", r, j, k): if register r > 0, subtract 1 and go to j; otherwise go to k
    ("HALT",): stop."""
    pc, steps = 0, 0
    while program[pc][0] != "HALT":
        ins = program[pc]
        if ins[0] == "INC":
            registers[ins[1]] += 1
            pc = ins[2]
        else:
            if registers[ins[1]] > 0:
                registers[ins[1]] -= 1
                pc = ins[2]
            else:
                pc = ins[3]
        steps += 1
    return registers, steps

add = [("DEC", 1, 1, 2),    # 0: if b > 0, take 1 from b ...
       ("INC", 0, 0),       # 1: ... and give it to a
       ("HALT",)]           # 2
print(run(add, [3, 4]))
```

Output:

```text
([7, 0], 9)
```

Register $0$ holds $7 = 3 + 4$. The count of $9$ instructions is easy to check: each of the $4$ units of $b$ costs one `DEC` and one `INC` ($8$ instructions), and one last `DEC` finds $b = 0$ and jumps to `HALT`. In general the program takes $2b + 1$ steps, so it runs in $O(b)$ time — slow compared with a processor's adder, but the model does not care about speed, only about what can be computed at all.

This `run` function is itself an example of the simulation principle: Python (running on your processor) simulates the counter machine. And the reverse is also true, though much harder to show: with a few more registers and a clever encoding of the memory as large numbers, a counter machine can simulate any processor, and therefore any Python program. Marvin Minsky proved in the 1960s that two registers are already enough, with suitable encodings.
:::
:::

Because many very different models — counter machines, Turing machines, Python, the processor in your phone — can all simulate one another, they can all solve exactly the same problems. This is why a proof about a simple model is a proof about every computer: if we show in [[theory-of-computation/the-halting-problem]] that *no Turing machine* can solve a certain problem, then no Python program can solve it either, since otherwise a Turing machine could simulate that Python program and solve it. Simple models are not toys. They are the cleanest place to ask questions whose answers hold everywhere.

::: intuition Why remove speed?
Speed is the first thing a model of computation throws away, which can feel strange in a subject about computers. The reason is that speed changes with every new chip, while the question "can this be computed at all?" does not. Once that question is answered, the models are brought back to measure speed too — by counting their steps, which is exactly what Big-O did in [[algorithms-2/big-o-notation]]. Turing machines and counter machines can simulate a real processor with at most a polynomial slowdown, which is why "solvable in polynomial time" means the same thing in all of them ([[theory-of-computation/limits-of-computation]]).
:::

::: quiz
Which of the following does a model of computation such as a counter machine deliberately leave out?
- [x] How long each step takes in seconds
- [ ] Which instruction is executed next
- [x] What the machine is made of
- [ ] What the contents of the registers are
::: solution
The model keeps everything that decides the next step — the current instruction and the contents of the registers — and drops physical details such as the time per step and the material. Leaving those out is what lets one result apply to every computer.
:::
:::

::: history
Leonhard Euler's solution of the Königsberg bridge problem, presented in 1736, is usually counted as the beginning of graph theory, and it is a model example of representational abstraction. Harry Beck's diagrammatic map of the London Underground appeared in 1933. Three years later, in 1936, Alan Turing wrote "On computable numbers", in which he imagined a human clerk — at that time, a "computer" was a person who calculated for a living — working with pencil and paper, and abstracted away everything that did not matter: the clerk's handwriting, the size of the paper, the speed of thought. What was left was a machine reading and writing one symbol at a time on a tape, the model of [[theory-of-computation/turing-machines]]. Counter machines were studied in the late 1950s and early 1960s by several people, among them Marvin Minsky, who showed how surprisingly few registers they need.
:::

## Where this leads

The next chapter, [[theory-of-computation/finite-state-machines]], studies the bottom rung of the ladder properly: machines whose only memory is their current state. You have already met their states and transitions in the counter figure. Then [[theory-of-computation/regular-expressions]] and [[theory-of-computation/grammars-and-bnf]] describe the patterns and languages such machines work with, and [[theory-of-computation/turing-machines]] climbs to the top rung. The simulation principle returns in each of these chapters, and in [[theory-of-computation/the-halting-problem]] problem reduction becomes a tool of proof. At university the same ideas are developed in the [Computer Science Atlas: theory of computation](/a/cs/course.php?c=theory-of-computation).

::: summary
- **Abstraction** removes the details that are not needed for a purpose; every abstraction is good or bad *for a purpose*.
- **Representational abstraction** keeps only what you need to track (the Tube map, Euler's dots and lines); **abstraction by generalisation** solves many problems at once by finding what they have in common (a function with parameters).
- Further kinds include procedural, functional and data abstraction, information hiding, decomposition, composition and **problem reduction** — turning a new problem into one already solved.
- A **model of computation** says what a machine stores, how it reads input, which steps it may take and what counts as its answer; speed and hardware are left out.
- Any real computer has finitely many states, but so many that it is better modelled with **unlimited** memory.
- If machine $A$ can **simulate** machine $B$, then $A$ can solve everything $B$ can. Very simple models, such as the counter machine with only `INC`, `DEC` and `HALT`, can simulate any computer — so results about them hold for all computers.
:::

## Exercises

::: exercise Kinds of abstraction {level=1}
Name the kind of abstraction in each case. (a) A weather app shows a sun, cloud or raindrop icon instead of the full forecast data. (b) A programmer writes one function `area(shape)` that works for squares, circles and triangles. (c) A Python list is used as a stack, and the rest of the program only calls `push` and `pop`. (d) A school timetable problem is turned into colouring the vertices of a graph. (e) A game is split into the parts "read the controls", "update the world" and "draw the screen".
::: solution
(a) Representational abstraction: detail (temperatures, pressures, probabilities) is removed to keep what the user needs at a glance.
(b) Abstraction by generalisation: different shapes are grouped by what they have in common, having an area.
(c) Data abstraction (with information hiding): how the stack is stored is hidden behind its operations.
(d) Problem abstraction, or reduction: the new problem becomes a known one, graph colouring.
(e) Decomposition: the problem is split into smaller problems.
:::
:::

::: exercise Counting states {level=1 check="32"}
A tiny controller has exactly $5$ bits of memory and nothing else. How many different states can it be in? (Enter the number.)
::: solution
Each bit can be $0$ or $1$ independently, so there are $2 \times 2 \times 2 \times 2 \times 2 = 2^5 = 32$ states. In general $n$ bits give $2^n$ states.
:::
:::

::: exercise Trace a counter machine {level=1 check="11"}
Run [[#alg-counter-add]] by hand with $a = 2$ and $b = 5$. How many instructions are executed before `HALT` is reached (not counting `HALT` itself)? (Enter the number.)
::: solution
Each of the $5$ units in register $1$ needs one `DEC` (instruction 0) and one `INC` (instruction 1), which is $10$ instructions, and then a final `DEC` finds register $1$ empty and jumps to instruction 2. That is $2 \times 5 + 1 = 11$ instructions, and register $0$ ends at $7$. The simulator of [[#ex-counter-sim]] confirms it: `run(add, [2, 5])` returns `([7, 0], 11)`.
:::
:::

::: exercise Too much, too little {level=2}
A team is modelling a school's lunch queue to decide whether opening a second till would cut waiting times. For each detail, say whether it belongs in the model and why: (a) the time between students arriving at the queue; (b) the time each student takes at the till; (c) what each student buys; (d) the names of the students; (e) the number of tills open.
::: solution
(a) Keep: arrival times decide how long the queue grows.
(b) Keep: service times decide how fast it shrinks.
(c) Mostly drop: what is bought only matters through how long it takes to pay, which (b) already records. (If, say, hot meals take much longer, it could be kept as a category that sets the service time.)
(d) Drop: names do not affect waiting times at all.
(e) Keep: it is exactly what the team wants to change. This is the kind of model studied as a "queueing system"; it can be simulated with the queues of [[data-structures/queues]].
:::
:::

::: exercise Generalise a function {level=2}
Here are two functions. Write one general function that replaces both, and show the calls that reproduce the original results.

```python
def total_of_squares(n):
    t = 0
    for i in range(1, n + 1):
        t = t + i * i
    return t

def total_of_cubes(n):
    t = 0
    for i in range(1, n + 1):
        t = t + i * i * i
    return t
```
::: solution
The functions differ only in the power, so make the power a parameter:

```python
def total_of_powers(n, k):
    """Return 1**k + 2**k + ... + n**k."""
    t = 0
    for i in range(1, n + 1):
        t = t + i ** k
    return t

print(total_of_powers(4, 2), total_of_powers(4, 3))
```

Output:

```text
30 100
```

$1 + 4 + 9 + 16 = 30$ and $1 + 8 + 27 + 64 = 100$, as the original functions give. A further generalisation would pass the function to apply to `i` (as `count_if` in [[#ex-generalise]] passes its test), giving a function that adds up $f(1) + \dots + f(n)$ for any $f$.
:::
:::

::: exercise Jealous puzzle {level=2 check="11"}
Three ants and three spiders want to cross a stream on a leaf that holds one or two animals and needs at least one animal to paddle it. On either bank, if there are any ants, the spiders must not outnumber them (the animals in the leaf count with the bank they have just reached). Adapt the reduction of [[#ex-reduction]]: describe a state, then find the fewest crossings with breadth-first search. (Enter the number of crossings.)
::: hint
A state can be the triple (ants on the start bank, spiders on the start bank, which side the leaf is on).
:::
::: solution
A state is `(a, s, side)`: the numbers of ants and spiders still on the start bank, and the side the leaf is on ($0$ start, $1$ far). The far bank holds $3 - a$ ants and $3 - s$ spiders. A crossing carries one or two animals from the leaf's side to the other.

```python
from collections import deque

def safe(a, s):
    far_a, far_s = 3 - a, 3 - s
    return (a == 0 or a >= s) and (far_a == 0 or far_a >= far_s)

start, goal = (3, 3, 0), (0, 0, 1)
loads = [(1, 0), (2, 0), (0, 1), (0, 2), (1, 1)]
dist = {start: 0}
queue = deque([start])
while queue:
    a, s, side = queue.popleft()
    for da, ds in loads:
        if side == 0:
            na, ns = a - da, s - ds
        else:
            na, ns = a + da, s + ds
        new = (na, ns, 1 - side)
        if 0 <= na <= 3 and 0 <= ns <= 3 and safe(na, ns) and new not in dist:
            dist[new] = dist[(a, s, side)] + 1
            queue.append(new)
print(dist[goal])
```

Output:

```text
11
```

The fewest crossings is $11$. Notice that the program is almost the same as the one for the wolf, goat and cabbage: only the description of a state and of a move changed. That is the payoff of reducing puzzles to graph search.
:::
:::

::: exercise A counter machine that multiplies {level=3}
Write a counter machine program that starts with $a$ in register $0$, $b$ in register $1$ and $0$ in registers $2$ and $3$, and halts with $a \times b$ in register $2$. Explain why it works and test it with the simulator of [[#ex-counter-sim]].
::: hint
Repeat $a$ times: move all of register $1$ into registers $2$ and $3$ at once, then move register $3$ back into register $1$ so that $b$ is ready to be used again.
:::
::: solution
```python
multiply = [("DEC", 0, 1, 6),   # 0: a > 0? take 1 from a; otherwise stop
            ("DEC", 1, 2, 4),   # 1: move b ...
            ("INC", 2, 3),      # 2: ... into c (the answer)
            ("INC", 3, 1),      # 3: ... and into d (a spare copy)
            ("DEC", 3, 5, 0),   # 4: move d ...
            ("INC", 1, 4),      # 5: ... back into b
            ("HALT",)]          # 6
print(run(multiply, [3, 4, 0, 0]))
print(run(multiply, [5, 0, 0, 0]))
```

Output:

```text
([0, 4, 12, 0], 70)
([0, 0, 0, 0], 16)
```

Instructions 1–3 empty register 1 into registers 2 and 3, adding $b$ to the answer and leaving a copy in register 3. Instructions 4–5 move the copy back into register 1, restoring $b$. Instruction 0 counts down $a$, so the whole loop runs $a$ times and register 2 ends at $a \times b$. The invariant at instruction 0 is: register 2 $= b \times$ (number of times register 0 has been decreased), and register 1 $= b$. The second test checks the edge case $b = 0$. The machine needed $70$ steps for $3 \times 4$, so its running time grows like $a \times b$ — the model is about *what* can be computed, not about doing it quickly.
:::
:::

::: exercise Finite machines must repeat {level=3}
A deterministic machine has $N$ possible states and no input: its next state depends only on its current state. (a) Explain why, if it runs for $N$ steps without halting, it must have been in some state twice. (b) Deduce that it then runs for ever. (c) So for a machine with finitely many states, "does it ever halt?" *can* be decided in principle. Why is this no help for real computers?
::: solution
(a) In $N$ steps the machine passes through $N + 1$ states (counting the starting one), but there are only $N$ different states, so by the pigeonhole principle two of them are the same.
(b) Suppose it is in state $s$ at step $i$ and again at step $j > i$. Because the machine is deterministic and has no input, what happens after step $j$ is exactly what happened after step $i$: it goes through the same states again and returns to $s$ at step $j + (j - i)$, and so on for ever. It never halts, since it did not halt between steps $i$ and $j$.
(c) To decide whether it halts, run it for $N$ steps: if it has halted by then, the answer is yes, otherwise no. For a real computer, though, $N$ is something like $2^{2^{36}}$ ([[#ex-laptop-states]]), so the method would take far longer than the age of the universe. This is one more reason to model computers with unlimited memory — and in that model, as [[theory-of-computation/the-halting-problem]] shows, no method works at all.
:::
:::
