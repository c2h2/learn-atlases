Imagine a very fast but very literal assistant who sits at a desk beside a long row of numbered pigeonholes. In each pigeonhole is a card. The assistant has a notepad with one number written on it, which says which pigeonhole to look in next. Over and over again, the assistant does the same three things: takes the card from the pigeonhole named on the notepad and adds one to the number on the notepad; reads the card to see what it says; and does exactly what it says — "copy the number in pigeonhole 5 onto your slate", "add these two numbers", "write the answer into pigeonhole 7", or "the next card is in pigeonhole 1". The assistant never wonders what the program is *for*. It only fetches, reads and obeys.

That assistant is a CPU, the pigeonholes are memory, and the notepad is the **program counter** from [[computer-hardware/the-cpu]]. The three things it does over and over are called the **fetch–decode–execute cycle**, and they are the heartbeat of every computer: everything a computer ever does, it does by going round this cycle. In this chapter we meet the idea that made modern computers possible — keeping the program in memory alongside the data — and then follow a tiny imaginary computer through some short programs, one instruction at a time, until you can trace a program as well as the CPU can.

## The stored-program idea {#sec-stored}

The earliest electronic computers were programmed by hand-wiring. To change the job that the ENIAC computer (finished in 1945) was doing, its operators spent hours or days plugging cables into new sockets and setting hundreds of switches. The program was part of the machine's wiring.

The great step forward was to store the program *inside the computer's memory*, as numbers, in exactly the same way as the data.

::: definition Stored-program computer {#def-stored-program}
In a **stored-program computer**, the instructions of a program are held in main memory, as binary numbers, alongside the data the program uses. The CPU fetches the instructions from memory one at a time and carries them out. To run a different program, we load different instructions into memory; the hardware does not change.
:::

This design is often called the **von Neumann architecture**, after the mathematician John von Neumann, who described it in a famous report in 1945. Nearly every computer since has followed it, from room-sized machines to the phone in your pocket. It is the reason a single device can be a calculator one minute, a camera the next and a games console after that: each job is only a different pattern of numbers in memory.

Memory is a long row of locations, each with a number called its **address**, starting from 0. A location can hold an instruction or a piece of data, and the memory itself does not know which is which: both are just binary numbers. It is the program counter that decides which locations are treated as instructions — whichever ones it points at.

::: warning "The computer can tell instructions from data"
It cannot. To memory, the instruction "add" and the number 42 are both only patterns of bits. If a program forgets to stop, the CPU will carry on fetching from the next address and try to obey whatever number it finds there, as if it were an instruction. This is why every program in this chapter ends with a `HALT` instruction, and why one of the ways attackers try to break into computers is to trick a program into treating their data as instructions. Modern processors and operating systems defend against this by marking areas of memory as "data only — never run".
:::

## Three steps, over and over {#sec-cycle}

::: algorithm The fetch–decode–execute cycle {#alg-fde}
```text
repeat until the program halts:
    FETCH    copy the instruction at the address held in the program counter
             into the CPU, and add 1 to the program counter
    DECODE   the control unit works out what the instruction means:
             what kind of instruction it is, and which registers,
             numbers or memory addresses it uses
    EXECUTE  carry out the instruction: the ALU calculates, or a value
             is copied between memory and a register, or the program
             counter is changed to jump somewhere else
```
:::

Three details matter.

1. **The program counter moves on during the fetch**, before the instruction is carried out. So while an instruction is being executed, the program counter already points to the *next* one. If nothing changes it, the CPU will run the instructions in order: 0, 1, 2, 3, …
2. **A jump works by changing the program counter.** If the instruction being executed says "go to address 1", the CPU writes 1 into the program counter, and the next fetch comes from address 1. Loops and `if` statements in every programming language are built from jumps like this.
3. **The fetched instruction is held in a register** while it is decoded and executed. We will call it the **current instruction register** (CIR). Real processors use a few more special registers on the way between memory and the CPU; you will meet them in [[computer-architecture/processor-architecture]].

Each trip round the cycle takes a few ticks of the clock. A processor running at 3 GHz with several cores, each finishing one or more instructions every tick, gets through many thousands of millions of cycles every second.

### The instructions of our tiny computer

To trace programs we need an instruction set. We will use a few instructions of the assembly language used in AQA's Computer Science courses, which you will meet in full in [[computer-architecture/assembly-language]]. Our tiny computer has a handful of registers named R0, R1, R2, … and these instructions:

| instruction | meaning |
|---|---|
| `LDR R0, 5` | **load**: copy the value stored at memory address 5 into register R0 |
| `STR R0, 7` | **store**: copy the value in register R0 into memory address 7 |
| `MOV R0, #3` | **move**: put the number 3 into register R0 |
| `ADD R0, R0, R1` | add the values in R0 and R1, and put the answer in R0 |
| `ADD R0, R0, #1` | add the number 1 to the value in R0, and put the answer in R0 |
| `CMP R0, #3` | **compare** the value in R0 with the number 3 (the result is remembered for the next instruction) |
| `BNE loop` | **branch if not equal**: if the last comparison found the two values different, jump to the instruction labelled `loop` |
| `B loop` | **branch** (jump) to the instruction labelled `loop`, always |
| `HALT` | stop |

::: definition Opcode and operand {#def-opcode}
Every machine instruction has two kinds of part. The **opcode** (operation code) says what to do: load, store, add, compare, branch. The **operands** say what to do it to: which registers, which memory address, or which number. In `ADD R0, R0, #1` the opcode is `ADD` and the operands are `R0`, `R0` and `#1`. Decoding an instruction means separating the opcode from the operands and working out what they mean.
:::

Notice the **hash sign** `#`. `MOV R0, #3` means "the number 3", but `LDR R0, 3` means "whatever is stored at address 3". Mixing these up is the most common slip in reading these programs.

In memory, each instruction is really a binary number. We write them as text so that people can read them; [[computer-hardware/software-and-languages]] shows the binary version.

## Tracing a program {#sec-trace}

A **trace table** records what the computer holds after each step. For a program like these, we give a row to each trip round the cycle and a column to the program counter, the instruction fetched, each register, and any memory location that changes.

::: example Adding two numbers {#ex-add}
Memory holds this program and data. The program counter starts at 0, and every register starts at 0. Trace the program. What is stored at address 7 at the end?

| address | contents |
|---|---|
| 0 | `LDR R0, 5` |
| 1 | `LDR R1, 6` |
| 2 | `ADD R0, R0, R1` |
| 3 | `STR R0, 7` |
| 4 | `HALT` |
| 5 | 25 |
| 6 | 17 |
| 7 | 0 |

::: solution
| cycle | PC at fetch | instruction (CIR) | PC after fetch | R0 | R1 | address 7 |
|---|---|---|---|---|---|---|
| 1 | 0 | `LDR R0, 5` | 1 | 25 | 0 | 0 |
| 2 | 1 | `LDR R1, 6` | 2 | 25 | 17 | 0 |
| 3 | 2 | `ADD R0, R0, R1` | 3 | 42 | 17 | 0 |
| 4 | 3 | `STR R0, 7` | 4 | 42 | 17 | 42 |
| 5 | 4 | `HALT` | 5 | 42 | 17 | 42 |

In cycle 1 the CPU fetches from address 0, moves the PC on to 1, decodes "load R0 from address 5", and executes it by copying 25 into R0. Cycle 2 does the same for R1. In cycle 3 the ALU adds $25 + 17 = 42$. In cycle 4 the answer is copied back to memory, and in cycle 5 the CPU stops. Address 7 holds **42**.

Notice that the addresses 5, 6 and 7 hold data, and the program counter never reaches them, because `HALT` stops the cycle first. This one program does the work of the Python line `c = a + b`, with `a`, `b` and `c` kept at addresses 5, 6 and 7.
:::
:::

We can build a model of this computer in Python. Memory is a list; each instruction is a **tuple** (a fixed group of values in round brackets) such as `("LDR", 0, 5)`, which means `LDR R0, 5`; the registers are a list `reg`, so `reg[0]` is R0. To keep the model short, `("ADD", 0, 1)` means `ADD R0, R0, R1`.

::: example A tiny computer in Python {#ex-python-cpu}
Run this program and match its output to the trace table of [[#ex-add]].

```python
mem = [("LDR", 0, 5), ("LDR", 1, 6), ("ADD", 0, 1), ("STR", 0, 7), ("HALT", 0, 0), 25, 17, 0]
reg = [0, 0]
pc = 0
running = True
while running:
    cir = mem[pc]              # fetch the instruction
    pc = pc + 1                # point to the next one
    op, a, b = cir             # decode: split it into parts
    print("PC", pc - 1, "->", op, a, b)
    if op == "LDR":            # execute
        reg[a] = mem[b]
    elif op == "ADD":
        reg[a] = reg[a] + reg[b]
    elif op == "STR":
        mem[b] = reg[a]
    else:
        running = False
print("Registers:", reg)
print("Address 7 holds", mem[7])
```

::: solution
Output:

```text
PC 0 -> LDR 0 5
PC 1 -> LDR 1 6
PC 2 -> ADD 0 1
PC 3 -> STR 0 7
PC 4 -> HALT 0 0
Registers: [42, 17]
Address 7 holds 42
```

Each pass round the `while` loop is one fetch–decode–execute cycle. The first two lines of the loop body **fetch** (copy the instruction into `cir` and move `pc` on). The line `op, a, b = cir` **decodes**, splitting the instruction into the operation and its two numbers. The `if` statement **executes**: it chooses what to do according to `op`. The five lines printed are the five rows of the trace table, and the final values agree: R0 is 42, R1 is 17, address 7 holds 42.

Notice that the program and the data live in the same list `mem`. That is the stored-program idea in Python.
:::
:::

::: widget tracer
code: mem = [("LDR", 0, 5), ("LDR", 1, 6), ("ADD", 0, 1), ("STR", 0, 7), ("HALT", 0, 0), 25, 17, 0] | reg = [0, 0] | pc = 0 | running = True | while running: |     cir = mem[pc] |     pc = pc + 1 |     op, a, b = cir |     if op == "LDR": |         reg[a] = mem[b] |     elif op == "ADD": |         reg[a] = reg[a] + reg[b] |     elif op == "STR": |         mem[b] = reg[a] |     else: |         running = False | print(reg, mem[7])
vars: pc; cir; op; a; b; reg
caption: The tiny computer, step by step. Watch `pc`: it goes up by one in every fetch, before the instruction runs. Watch `reg` change only in the execute part. Then edit nothing but think: if address 6 held 50 instead of 17, which rows of the trace table would change?
:::

::: quiz
At the start of a fetch, the program counter holds 9. Which statements are true?
- [x] The instruction is fetched from address 9.
- [x] Straight after the fetch, the program counter holds 10.
- [ ] The program counter holds 9 until the instruction has been executed.
- [ ] The value 9 is copied into register R0.
::: solution
The program counter says where to fetch from, so the instruction at address 9 is fetched, and the program counter is increased to 10 straight away, during the fetch. Nothing is copied into R0 unless the instruction itself says so.
:::
:::

## Jumps and loops {#sec-jumps}

So far the program counter has only counted up. A **branch** instruction changes it, and that is all a loop is.

::: example A loop that never ends {#ex-forever}
Trace the first eight cycles of this program. What happens to R0? Does the program ever stop?

| address | contents |
|---|---|
| 0 | `MOV R0, #0` |
| 1 | `loop: ADD R0, R0, #1` |
| 2 | `B loop` |

::: solution
`loop:` is a **label**: a name for address 1, so `B loop` means "jump to address 1".

| cycle | PC at fetch | instruction | PC after the cycle | R0 |
|---|---|---|---|---|
| 1 | 0 | `MOV R0, #0` | 1 | 0 |
| 2 | 1 | `ADD R0, R0, #1` | 2 | 1 |
| 3 | 2 | `B loop` | 1 | 1 |
| 4 | 1 | `ADD R0, R0, #1` | 2 | 2 |
| 5 | 2 | `B loop` | 1 | 2 |
| 6 | 1 | `ADD R0, R0, #1` | 2 | 3 |
| 7 | 2 | `B loop` | 1 | 3 |
| 8 | 1 | `ADD R0, R0, #1` | 2 | 4 |

In cycle 3 the fetch moves the PC on to 3, but executing `B loop` overwrites it with 1, so the next fetch comes from address 1 again. R0 counts 1, 2, 3, 4, … for ever: the program never reaches a `HALT`. It is the machine-level version of Python's `while True:` loop. (In a real computer, the operating system can still stop such a program from outside; see [[computer-hardware/operating-systems]].)
:::
:::

To make a loop that stops, we need a **conditional branch**: a jump that happens only if a condition is true. In our instruction set, `CMP` compares two values, and the next instruction, `BNE` ("branch if not equal"), jumps only if they were different.

::: example Counting to three {#ex-count}
Trace this program. How many instructions does the CPU carry out before it halts, and what is stored at address 9?

| address | contents |
|---|---|
| 0 | `MOV R0, #0` |
| 1 | `loop: ADD R0, R0, #1` |
| 2 | `CMP R0, #3` |
| 3 | `BNE loop` |
| 4 | `STR R0, 9` |
| 5 | `HALT` |

::: solution
| cycle | PC at fetch | instruction | R0 | comparison | PC after the cycle |
|---|---|---|---|---|---|
| 1 | 0 | `MOV R0, #0` | 0 | | 1 |
| 2 | 1 | `ADD R0, R0, #1` | 1 | | 2 |
| 3 | 2 | `CMP R0, #3` | 1 | 1 ≠ 3 | 3 |
| 4 | 3 | `BNE loop` | 1 | not equal: jump | 1 |
| 5 | 1 | `ADD R0, R0, #1` | 2 | | 2 |
| 6 | 2 | `CMP R0, #3` | 2 | 2 ≠ 3 | 3 |
| 7 | 3 | `BNE loop` | 2 | not equal: jump | 1 |
| 8 | 1 | `ADD R0, R0, #1` | 3 | | 2 |
| 9 | 2 | `CMP R0, #3` | 3 | 3 = 3 | 3 |
| 10 | 3 | `BNE loop` | 3 | equal: no jump | 4 |
| 11 | 4 | `STR R0, 9` | 3 | | 5 |
| 12 | 5 | `HALT` | 3 | | 6 |

The CPU carries out **12** instructions (counting `HALT`), and address 9 ends up holding **3**. The loop body — `ADD`, `CMP`, `BNE` — runs three times, which is 9 instructions, plus one `MOV` before the loop and `STR` and `HALT` after it.

In Python the same algorithm is

```python
r0 = 0
while True:
    r0 = r0 + 1
    if r0 == 3:
        break
print(r0)
```

which prints `3`. A Python `while` loop, `for` loop or `if` statement becomes, deep down, comparisons and conditional branches like these.
:::
:::

A loop that runs $n$ times executes its body $n$ times, so the number of instructions — and so the time — grows with $n$. That is the first glimpse of an idea that [[algorithms-1]] develops: counting the steps a program takes.

::: example How many instructions per second? {#ex-rate}
A simple processor runs at 2 GHz and needs 4 clock ticks for each trip round the fetch–decode–execute cycle. How many instructions does it carry out per second? How long would the counting program of [[#ex-count]] take?
::: solution
2 GHz is $2\,000\,000\,000$ ticks per second. With 4 ticks per instruction, that is $2\,000\,000\,000 \div 4 = 500\,000\,000$ instructions per second: five hundred million.

The counting program executes 12 instructions, taking $12 \times 4 = 48$ ticks. Each tick lasts $1 \div 2\,000\,000\,000$ seconds, that is $0.5$ nanoseconds, so the program takes $48 \times 0.5 = 24$ nanoseconds.

Modern processors do much better than 4 ticks per instruction: they overlap the fetch of one instruction with the execution of another (**pipelining**, in [[computer-architecture/processor-architecture]]), and can finish several instructions per tick on each core.
:::
:::

::: quiz
In [[#ex-count]], suppose address 2 held `CMP R0, #10` instead. How many times would `ADD R0, R0, #1` be executed?
- [ ] 3
- [ ] 9
- [x] 10
- [ ] it would never stop
::: solution
The loop now keeps going until R0 equals 10. R0 goes up by one each time the `ADD` runs, starting from 0, so the `ADD` runs 10 times; after the tenth time, `CMP` finds R0 equal to 10 and `BNE` does not jump.
:::
:::

## The cycle in the whole computer {#sec-whole}

Everything a computer does goes round the same cycle. When you start an app, the operating system copies the app's instructions from storage into main memory and sets a program counter to the address of its first instruction; from then on, the CPU fetches, decodes and executes. When you press a key, the keyboard sends a signal that makes the CPU pause what it is doing, run a short piece of the operating system that deals with the key, and then go back — these signals, called **interrupts**, are checked between one cycle and the next ([[computer-architecture/operating-systems-in-depth]] explains how). Even switching on the computer works this way: the program counter starts at a fixed address where a start-up program is stored in read-only memory, as the next chapter, [[computer-hardware/memory]], describes.

::: history
John von Neumann's *First Draft of a Report on the EDVAC*, written in 1945, described a computer whose program was stored in its memory as numbers. Others, including J. Presper Eckert and John Mauchly, who had built ENIAC, had been working on the same idea, but the report spread it widely. The first computer to actually run a program from its electronic memory was the Small-Scale Experimental Machine at the University of Manchester, nicknamed the **Baby**, built by Frederic Williams, Tom Kilburn and Geoff Tootill. On 21 June 1948 it ran a 17-instruction program, written by Kilburn, that found the highest factor of a number. Its memory held just 32 numbers of 32 bits each.
:::

## Where this leads

[[computer-hardware/memory]] looks at the memory the CPU fetches from: addresses, RAM and ROM. [[computer-hardware/software-and-languages]] shows how a Python program is translated into instructions like the ones in this chapter. At stage 4, [[computer-architecture/processor-architecture]] traces the cycle register by register, with the buses and every special register, and [[computer-architecture/assembly-language]] teaches you to write longer programs in this assembly language.

:::summary
- A **stored-program computer** keeps its program in main memory, as numbers, alongside its data. To run a different program, load different instructions.
- Memory is a row of numbered locations; the number is the **address**. Memory cannot tell instructions from data.
- The CPU repeats the **fetch–decode–execute cycle**: fetch the instruction at the address in the **program counter** and add 1 to the program counter; decode it in the control unit; execute it.
- The program counter moves on during the fetch, so instructions run in order unless a **branch** overwrites the program counter.
- Loops and `if` statements are built from **comparisons** and **conditional branches**.
- A **trace table** with one row per cycle shows the program counter, the instruction and every register or memory location that changes.
:::

## Exercises

::: exercise The three steps {level=1}
Put these in the order they happen, and say which step each belongs to (fetch, decode or execute): (a) the ALU adds two numbers; (b) the instruction is copied from memory into the CPU; (c) the control unit works out that the instruction means "add"; (d) the program counter is increased by 1.
::: solution
(b) fetch, (d) fetch, (c) decode, (a) execute. The program counter is increased during the fetch, straight after the instruction has been copied, and before the instruction is decoded and executed.
:::
:::

::: exercise After the fetch {level=1 check="13"}
The program counter holds 12 when a fetch begins. The instruction fetched is an `ADD`. What does the program counter hold when the `ADD` has finished executing? (Enter the number.)
::: solution
The fetch takes the instruction from address 12 and increases the program counter to 13. An `ADD` does not change the program counter, so it still holds **13**, ready to fetch the next instruction.
:::
:::

::: exercise Hash or no hash {level=1}
Address 20 holds the number 8. What does R1 hold after (a) `MOV R1, #20`; (b) `LDR R1, 20`?
::: solution
(a) 20: the hash means "the number itself". (b) 8: without a hash, 20 is an address, and `LDR` copies whatever is stored there.
:::
:::

::: exercise Trace a program {level=2 check="41"}
Memory holds `LDR R0, 8` at address 0, `ADD R0, R0, R0` at 1, `ADD R0, R0, #1` at 2, `STR R0, 9` at 3 and `HALT` at 4. Address 8 holds 20 and address 9 holds 0. Write a trace table and give the value stored at address 9. (Enter the value.)
::: solution
| cycle | PC at fetch | instruction | PC after fetch | R0 | address 9 |
|---|---|---|---|---|---|
| 1 | 0 | `LDR R0, 8` | 1 | 20 | 0 |
| 2 | 1 | `ADD R0, R0, R0` | 2 | 40 | 0 |
| 3 | 2 | `ADD R0, R0, #1` | 3 | 41 | 0 |
| 4 | 3 | `STR R0, 9` | 4 | 41 | 41 |
| 5 | 4 | `HALT` | 5 | 41 | 41 |

Address 9 holds **41**: the program works out $2x + 1$ for the number $x$ at address 8.
:::
:::

::: exercise Counting to five {level=2 check="18"}
In [[#ex-count]], change `CMP R0, #3` to `CMP R0, #5`. How many instructions does the CPU carry out, including the `HALT`? (Enter the number.)
::: solution
`MOV` runs once. The loop body (`ADD`, `CMP`, `BNE`) runs 5 times, that is 15 instructions. Then `STR` and `HALT` run once each. Total: $1 + 15 + 2 = 18$. (Check with the original: $1 + 3 \times 3 + 2 = 12$, as in the example.)
:::
:::

::: exercise Instructions per second {level=2 check="500000000"}
A processor runs at 1.5 GHz and takes 3 clock ticks for each instruction. How many instructions does it carry out per second? (Enter the number.)
::: solution
1.5 GHz is $1\,500\,000\,000$ ticks per second, and $1\,500\,000\,000 \div 3 = 500\,000\,000$ instructions per second.
:::
:::

::: exercise The missing HALT {level=3}
A programmer types the program of [[#ex-add]] into the Python model of [[#ex-python-cpu]], but by mistake puts `0` at address 4 instead of `("HALT", 0, 0)`. What happens when it runs, and why? What would a real CPU do in the same situation?
::: solution
The first four cycles run as before and store 42 at address 7. In the fifth cycle the program counter is 4, so `cir = mem[4]` fetches the number `0`. The decode line `op, a, b = cir` cannot split a single number into three parts, and Python stops with

```text
TypeError: cannot unpack non-iterable int object
```

A real CPU has no such check: to it, every number is a possible instruction. It would decode the bits of `0` as whatever instruction they happen to stand for, carry it out, then fetch the data at addresses 5, 6, 7, … and treat them as instructions too. The result is unpredictable — usually a crash, sometimes something worse. That is why programs must end with `HALT` (or, under an operating system, by handing control back to it), and why memory that holds data is often marked as "never run".
:::
:::

::: exercise A new instruction {level=3}
Add a `SUB` instruction to the Python model, so that `("SUB", 0, 1)` means `SUB R0, R0, R1` (subtract R1 from R0). Change the program so that it works out $25 - 17$, and show the output of `print("Address 7 holds", mem[7])`.
::: solution
Add a branch to the `if` statement and change the third instruction:

```python
mem = [("LDR", 0, 5), ("LDR", 1, 6), ("SUB", 0, 1), ("STR", 0, 7), ("HALT", 0, 0), 25, 17, 0]
reg = [0, 0]
pc = 0
running = True
while running:
    cir = mem[pc]
    pc = pc + 1
    op, a, b = cir
    if op == "LDR":
        reg[a] = mem[b]
    elif op == "ADD":
        reg[a] = reg[a] + reg[b]
    elif op == "SUB":
        reg[a] = reg[a] - reg[b]
    elif op == "STR":
        mem[b] = reg[a]
    else:
        running = False
print("Address 7 holds", mem[7])
```

Output:

```text
Address 7 holds 8
```

The new `elif` must come before the `else`. If you forget to add it, `SUB` falls through to the `else`, which treats every unknown instruction as `HALT`, and the program stops early with address 7 still holding 0 — a good reminder that the decode step must recognise every instruction.
:::
:::
