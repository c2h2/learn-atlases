When a program runs the statement `score = score + 5`, what actually happens inside the processor? The value of `score` has to be fetched from memory into the processor, the number 5 has to be added to it by a circuit like the adder of [[computer-architecture/adders-and-flip-flops]], and the result has to be written back. Before any of that, the processor has to fetch the *instruction* that tells it to do so, and work out what that instruction means. All this takes about a nanosecond, and it is done by a small number of registers, buses and circuits working in a precise order, controlled by the clock.

In [[computer-hardware/fetch-decode-execute]] you followed the fetch–decode–execute cycle in outline. This chapter fills in the detail, **register by register**. We will name every special register and say exactly when it changes, describe the buses that connect the processor to memory, and trace a short program step by step. Then we will ask what makes one processor faster than another — clock speed, cores, cache, and **pipelining**, the assembly-line trick that lets a processor work on several instructions at once — and compare the two great families of processor design, RISC and CISC.

## The stored-program computer

::: definition Von Neumann architecture {#def-von-neumann}
In the **von Neumann architecture** (or **stored-program** architecture), a computer has

- a **processor** (CPU), made of a control unit, an arithmetic logic unit and registers;
- a single **main memory** that holds both the program's instructions and its data, as binary numbers, in numbered locations called **addresses**;
- **buses** that carry addresses, data and control signals between the processor, memory and input/output devices.

The processor runs a program by repeatedly fetching the next instruction from memory, decoding it and executing it.
:::

Because instructions are just numbers in memory, a computer can load a new program as easily as new data — the idea that makes a general-purpose computer possible. Its drawback is the **von Neumann bottleneck**: instructions and data travel along the same buses, so the processor cannot fetch the next instruction while it is reading or writing data.

::: definition Harvard architecture {#def-harvard}
In the **Harvard architecture**, instructions and data are kept in physically separate memories, each with its own buses, so an instruction can be fetched at the same time as data is read or written. The two memories can have different widths and technologies (for example, the program in flash memory and the data in RAM).
:::

Harvard designs are common in **microcontrollers** and digital signal processors, where the program is fixed and speed is predictable. Most modern general-purpose processors are a mixture: main memory is shared, as von Neumann described, but the fastest level of cache inside the processor is split into an instruction cache and a data cache, Harvard-style, so that both can be read in the same clock cycle.

## Inside the processor

::: definition Components of the processor {#def-cpu-parts}
- The **arithmetic logic unit** (ALU) performs arithmetic (addition, subtraction, often multiplication), logical operations (AND, OR, XOR, NOT), shifts and comparisons.
- The **control unit** (CU) decodes each instruction and sends **control signals** that make the other parts carry it out in the right order; it also handles the timing of the cycle.
- The **clock** produces a regular signal; each step of the cycle happens on a clock tick.
- **Registers** are very small, very fast storage locations inside the processor, each a register of flip-flops ([[computer-architecture/adders-and-flip-flops#def-register]]).
:::

Some registers have a fixed job in the fetch–decode–execute cycle. The names below are those used by AQA; OCR's names differ in two places, given in brackets.

| register | holds |
|---|---|
| **program counter** (PC) | the address of the next instruction to fetch |
| **memory address register** (MAR) | the address of the memory location about to be read or written |
| **memory buffer register** (MBR; OCR: memory data register, MDR) | the data or instruction just read from memory, or about to be written to it |
| **current instruction register** (CIR) | the instruction being decoded and executed |
| **status register** (SR) | flags set by the last operation: zero, negative, carry, overflow; also whether interrupts are allowed |
| **general-purpose registers** (R0, R1, …; OCR: the accumulator, ACC) | values being worked on: operands and results of the ALU |

The MAR and MBR are the processor's only doorway to memory: every read puts an address in the MAR and receives the value in the MBR; every write puts the address in the MAR and the value in the MBR.

### Buses

::: definition System buses {#def-buses}
A **bus** is a set of parallel wires, one per bit, shared by several components.

- The **address bus** carries an address from the MAR to memory (or to an input/output controller). It is one-way: only the processor puts addresses on it.
- The **data bus** carries data and instructions between the processor and memory or devices. It is two-way.
- The **control bus** carries control and timing signals in both directions: memory read, memory write, clock, interrupt request, bus request and acknowledge, reset.
:::

::: theorem Width of the address bus {#thm-address-bus}
A processor with an address bus of $n$ wires can address $2^n$ different memory locations.
:::

::: proof
Each wire carries one bit, so an address is an $n$-bit binary number. There are $2^n$ different $n$-bit numbers ($2$ choices for each of $n$ bits), from $0$ to $2^n - 1$, and each picks out a different location.
:::

So a 16-bit address bus reaches $2^{16} = 65\,536$ locations, and a 32-bit address bus reaches $2^{32} = 4\,294\,967\,296$; if each location holds one byte, that is $4$ GiB, which is why 32-bit computers could not use more than about $4$ GiB of memory. The width of the **data bus** says how many bits move in one transfer: a 64-bit data bus moves $8$ bytes at a time.

::: widget graph
nodes: Processor@0,1; Memory@2,2; Keyboard controller@2,1; Display controller@2,0
edges: Processor>Memory; Processor>Keyboard controller; Processor>Display controller; Memory-Processor; Keyboard controller-Processor; Display controller-Processor
caption: The processor, memory and two input/output controllers sharing the system buses. The one-way arrows stand for the address bus — only the processor sends addresses — and the two-way lines for the data and control buses. Every component is attached to the same wires, so only one transfer can use the data bus at a time: that is the von Neumann bottleneck.
:::

## The fetch–decode–execute cycle, register by register

We describe each step in **register transfer notation**: $\text{MAR} \gets [\text{PC}]$ means "copy the contents of the PC into the MAR", and $[\text{Memory}]_{\text{MAR}}$ means "the contents of the memory location whose address is in the MAR".

::: algorithm The fetch–decode–execute cycle {#alg-fde}
```text
repeat:
    FETCH
    1  MAR ← [PC]                      address of the next instruction goes to memory
    2  MBR ← [Memory] addressed by MAR  memory read; instruction arrives on the data bus
       PC  ← [PC] + 1                  at the same time, PC moves on to the next instruction
    3  CIR ← [MBR]                     instruction copied to the CIR
    DECODE
    4  the control unit splits the CIR into opcode and operand
       and works out which steps the instruction needs
    EXECUTE
    5  carry out the instruction, for example
          load:   MAR ← operand; MBR ← [Memory]; Rd ← [MBR]
          store:  MAR ← operand; MBR ← [Rd]; [Memory] ← [MBR]
          add:    Rd ← [Rn] + operand   (in the ALU; the status register is updated)
          branch: PC ← operand          (only if the condition holds)
    6  if an interrupt is waiting (and allowed), handle it before the next fetch
```
:::

Two details deserve attention. First, the PC is incremented during the fetch, *before* the instruction executes; so while an instruction runs, the PC already points to the next one, and a branch works simply by overwriting the PC. Second, the check for interrupts happens at the end of each cycle, so that an instruction is never abandoned halfway; interrupts are the subject of [[computer-architecture/operating-systems-in-depth]].

The program we trace is written in the AQA assembly language, studied in detail in [[computer-architecture/assembly-language]]. You need only three instructions here: `LDR R0, 10` loads the contents of memory address 10 into register R0; `ADD R0, R0, #5` sets R0 to R0 plus the number 5; `STR R0, 11` stores R0 into address 11.

::: example Tracing a program register by register {#ex-fde-trace}
Memory holds the program `LDR R0, 10`, `ADD R0, R0, #5`, `STR R0, 11`, `HALT` at addresses $0$ to $3$, and the number $37$ at address $10$. The PC starts at $0$. Give the contents of PC, MAR, MBR, CIR and R0 after each step until the store has finished.
::: solution
| step | what happens | PC | MAR | MBR | CIR | R0 |
|---|---|---|---|---|---|---|
| start | | 0 | – | – | – | 0 |
| fetch 1 | MAR ← [PC] | 0 | 0 | – | – | 0 |
| fetch 2 | MBR ← [Memory]; PC ← [PC] + 1 | 1 | 0 | `LDR R0, 10` | – | 0 |
| fetch 3 | CIR ← [MBR] | 1 | 0 | `LDR R0, 10` | `LDR R0, 10` | 0 |
| execute | MAR ← 10 | 1 | 10 | `LDR R0, 10` | `LDR R0, 10` | 0 |
| execute | MBR ← [Memory] | 1 | 10 | 37 | `LDR R0, 10` | 0 |
| execute | R0 ← [MBR] | 1 | 10 | 37 | `LDR R0, 10` | 37 |
| fetch 1 | MAR ← [PC] | 1 | 1 | 37 | `LDR R0, 10` | 37 |
| fetch 2 | MBR ← [Memory]; PC ← [PC] + 1 | 2 | 1 | `ADD R0, R0, #5` | `LDR R0, 10` | 37 |
| fetch 3 | CIR ← [MBR] | 2 | 1 | `ADD R0, R0, #5` | `ADD R0, R0, #5` | 37 |
| execute | R0 ← [R0] + 5 (ALU) | 2 | 1 | `ADD R0, R0, #5` | `ADD R0, R0, #5` | 42 |
| fetch 1 | MAR ← [PC] | 2 | 2 | `ADD R0, R0, #5` | `ADD R0, R0, #5` | 42 |
| fetch 2 | MBR ← [Memory]; PC ← [PC] + 1 | 3 | 2 | `STR R0, 11` | `ADD R0, R0, #5` | 42 |
| fetch 3 | CIR ← [MBR] | 3 | 2 | `STR R0, 11` | `STR R0, 11` | 42 |
| execute | MAR ← 11 | 3 | 11 | `STR R0, 11` | `STR R0, 11` | 42 |
| execute | MBR ← [R0] | 3 | 11 | 42 | `STR R0, 11` | 42 |
| execute | [Memory] ← [MBR] | 3 | 11 | 42 | `STR R0, 11` | 42 |

At the end, address $11$ holds $42$ and the PC holds $3$, ready to fetch `HALT`. Notice that the ADD needed no memory access in its execute step — its operand, the number $5$, was inside the instruction — while the load and the store each needed a second trip to memory through the MAR and MBR. (In memory the instructions are binary numbers, not text; the table shows them as text for readability.)
:::
:::

The same machine can be imitated in Python. In the program below the instructions are coded as numbers, as they would be in a real memory: the hundreds digit is the **opcode** ($1$ = load into `r0`, $2$ = add a number to `r0`, $3$ = store `r0`, $0$ = halt) and the last two digits are the **operand**. So $110$ is "load from address 10", $205$ is "add 5" and $311$ is "store at address 11" — the same program as in the example.

::: widget tracer
code: mem = [110, 205, 311, 0, 0, 0, 0, 0, 0, 0, 37, 0] | pc = 0 | r0 = 0 | running = True | while running: |     mar = pc |     mbr = mem[mar] |     pc = pc + 1 |     cir = mbr |     opcode = cir // 100 |     operand = cir % 100 |     if opcode == 1: |         r0 = mem[operand] |     elif opcode == 2: |         r0 = r0 + operand |     elif opcode == 3: |         mem[operand] = r0 |     else: |         running = False | print(r0, mem[11])
vars: pc; mar; mbr; cir; opcode; operand; r0
caption: A toy stored-program computer, written in Python. Each pass of the loop is one fetch–decode–execute cycle: the first four lines of the body fetch, `//` and `%` decode, and the `if` statement executes. Step through and compare the trace table with the example. What would happen if address 3 held 205 instead of 0?
:::

When run, the program prints `42 42`: the value in `r0` and the value stored at address 11.

::: quiz
During the fetch stage of an instruction stored at address 20, which statements are true?
- [x] The MAR receives 20.
- [x] After the fetch, the PC holds 21.
- [ ] The CIR receives 21.
- [ ] The MBR receives the address 20.
::: solution
The PC (20) is copied to the MAR; memory returns the instruction into the MBR, and the PC is incremented to 21; then the instruction is copied into the CIR. The MBR receives the *instruction* stored at address 20, not the address itself.
:::
:::

## What makes a processor fast?

A processor's speed in practice depends on how many instructions it completes per second, and how much useful work each instruction does. Several factors matter.

**Clock speed.** Each step of the cycle takes at least one clock tick, so a faster clock completes more steps per second. A $3$ GHz processor has $3 \times 10^9$ ticks per second, a period of a third of a nanosecond. But clock speed cannot be raised for ever: the combinational logic between registers must settle within one period, and power consumption and heat rise steeply with clock speed. Since the mid-2000s, desktop clock speeds have stayed at a few gigahertz, and designers have looked for speed elsewhere.

**Number of cores.** A **core** is a complete processing unit — control unit, ALU, registers — and a multi-core processor has several on one chip, each running its own instructions. Four cores can do four times the work *if* the work can be split into four independent parts. Often it cannot: some parts of a program must be done in order.

::: theorem Amdahl's law {#thm-amdahl}
Suppose a fraction $p$ of a program's running time can be shared perfectly among $n$ cores, and the rest, $1 - p$, must run on one core. Then the speedup with $n$ cores is

$$
S(n) = \frac{1}{(1 - p) + \dfrac{p}{n}},
$$ {#eq-amdahl}

and however many cores are used, the speedup is less than $\dfrac{1}{1 - p}$.
:::

::: proof
Take the running time on one core as $1$. With $n$ cores, the serial part still takes $1 - p$, and the parallel part takes $p/n$. The speedup is the old time divided by the new time, which is [[#eq-amdahl]]. As $n$ grows, $p/n$ shrinks towards $0$ but stays positive, so the denominator stays above $1 - p$ and $S(n) < 1/(1-p)$.
:::

For a program that is $80\%$ parallel ($p = 0.8$), four cores give $S = 1 / (0.2 + 0.2) = 2.5$, not $4$, and no number of cores can give more than $1/0.2 = 5$.

::: widget plot
f: 1/((1 - p) + p/x); x
sliders: p=0.8:0.1:0.99:0.01
x: 1, 32
y: 0, 32
labels: \text{speedup with } n \text{ cores}; \text{perfect speedup}
caption: Amdahl's law: the speedup with $n$ cores (on the horizontal axis) when a fraction $p$ of the work can run in parallel, against the ideal straight line. Move the slider. Even at $p = 0.95$ the curve flattens out below $20$; the serial part of a program, however small, limits what extra cores can do.
:::

**Cache.** Main memory is much slower than the processor: reading it can take a hundred times longer than a register access. A **cache** is a small, fast memory on the processor chip that keeps copies of recently used instructions and data. When the processor needs an address, it looks in the cache first. If it is there (a **hit**), the access is fast; if not (a **miss**), the data is fetched from main memory and a copy kept in the cache. Programs tend to reuse the same data and to access nearby addresses — loops run the same instructions again and again, arrays are read in order — so hit rates of $95\%$ or more are common. Processors have several levels: a small, very fast level 1 cache for each core, a larger level 2, and a large, slower level 3 shared by all cores.

::: example The benefit of a cache {#ex-cache}
A cache hit takes $1$ ns, and a miss costs an extra $100$ ns to reach main memory. If $95\%$ of accesses hit the cache, what is the average access time?
::: solution
Every access pays the $1$ ns of looking in the cache; the $5\%$ that miss pay $100$ ns more:

$$
\text{average} = 1 + 0.05 \times 100 = 6 \text{ ns}.
$$

Without the cache, every access would take about $100$ ns, so the cache makes memory appear about $16$ times faster. The formula also shows why hit rate matters so much: dropping to $90\%$ hits doubles the extra cost, to $1 + 0.1 \times 100 = 11$ ns.
:::
:::

**Word length and bus widths.** A processor with a 64-bit word handles 64-bit numbers in one instruction, where a 32-bit processor would need two; a wider data bus moves more bytes per transfer; a wider address bus reaches more memory ([[#thm-address-bus]]).

## Pipelining

In the cycle as described so far, the processor fetches an instruction, then decodes it, then executes it, and only then starts fetching the next. But the circuits that fetch are idle while an instruction is executing. **Pipelining** keeps them busy.

::: definition Pipelining {#def-pipeline}
A **pipelined** processor splits instruction processing into $k$ **stages** (for example fetch, decode, execute), with a register between each stage. On every clock cycle each stage works on a different instruction and passes its result to the next stage, so up to $k$ instructions are in progress at once, like cars on an assembly line.
:::

::: example A three-stage pipeline {#ex-pipeline}
Show how six instructions I1 to I6 pass through a fetch–decode–execute pipeline, one stage per clock cycle. How many cycles are needed, with and without pipelining?
::: solution
| cycle | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| fetch | I1 | I2 | I3 | I4 | I5 | I6 | | |
| decode | | I1 | I2 | I3 | I4 | I5 | I6 | |
| execute | | | I1 | I2 | I3 | I4 | I5 | I6 |

The first instruction finishes at the end of cycle 3; after that, one instruction finishes every cycle. Six instructions take $8$ cycles. Without pipelining, each instruction takes $3$ cycles and they run one after another: $6 \times 3 = 18$ cycles.
:::
:::

::: theorem Time taken by a pipeline {#thm-pipeline}
With a $k$-stage pipeline in which each stage takes one cycle and nothing stalls, $n$ instructions take $k + n - 1$ cycles, compared with $nk$ cycles without pipelining. The speedup $\dfrac{nk}{k + n - 1}$ approaches $k$ as $n$ grows.
:::

::: proof
The first instruction needs all $k$ stages, so it finishes at the end of cycle $k$. Each later instruction enters the pipeline one cycle after the one before it, and so finishes one cycle later: instruction $i$ finishes at cycle $k + i - 1$. The last, instruction $n$, finishes at cycle $k + n - 1$. For the limit, divide top and bottom by $n$: $\dfrac{k}{k/n + 1 - 1/n} \to \dfrac{k}{0 + 1 - 0} = k$.
:::

Pipelining does not make any single instruction faster — each still takes $k$ cycles — but it multiplies the **throughput**, the number of instructions finished per second, by nearly $k$.

### Hazards

The pipeline works perfectly only if the next instruction is always the next one in memory and never needs a result that is not ready yet. Two kinds of **hazard** spoil this:

- A **control hazard** arises at a branch. The processor fetches the instructions after a branch before it knows whether the branch will be taken. If it is taken, those instructions are wrong and must be **flushed** (thrown away), wasting the cycles spent on them. Processors reduce the waste by **branch prediction**: guessing, from the branch's past behaviour, which way it will go, and fetching from there.
- A **data hazard** arises when an instruction needs a result that the instruction just ahead of it has not yet produced, as in `ADD R1, R0, #1` followed by `ADD R2, R1, #1`. The pipeline must **stall** (wait) for a cycle, or pass the result straight from the ALU's output to its input, a trick called **forwarding**.

::: warning Pipelining is not parallel cores
Pipelining overlaps the *stages* of consecutive instructions within one core; it does not run two whole programs at once, and it does not make an individual instruction finish sooner. Multiple cores run separate streams of instructions at the same time. The two are combined in every modern processor — each core is deeply pipelined — but in exam answers keep them apart: pipelining improves throughput by overlapping, cores by duplicating.
:::

## RISC and CISC

How much should one instruction do? Two philosophies have shaped processor design since the 1980s.

::: definition RISC and CISC {#def-risc-cisc}
A **complex instruction set computer** (CISC) has a large instruction set, including instructions that do several steps at once (for example, load two values from memory, multiply them and store the result), instructions of different lengths, and many addressing modes. A **reduced instruction set computer** (RISC) has a small set of simple instructions, each doing one step in about one clock cycle, all of the same length; only load and store instructions access memory, and all arithmetic works on registers.
:::

::: example One multiplication, two styles {#ex-risc-cisc}
Memory addresses 20 and 21 hold two numbers. The product is to replace the number at address 20. Compare how a CISC and a RISC processor might do it.
::: solution
A CISC processor might have a single instruction that does the whole job, say `MULT 20, 21`: the control unit itself fetches both values, multiplies them and writes the result back. One instruction in the program, but it takes many clock cycles and the control unit needs complex circuitry (often a small internal program, called **microcode**) to carry it out.

A RISC processor uses only loads, stores and register arithmetic:

```text
LDR R0, 20          // load the first number
LDR R1, 21          // load the second number
MUL R0, R0, R1      // multiply in registers
STR R0, 20          // store the product
```

(`MUL` is not one of the instructions in the AQA exam set, but almost every real RISC processor has it.) Four instructions, so a longer program, but each is simple, takes about one cycle in the pipeline, and is decoded by simple, fast hardware.
:::
:::

| | CISC | RISC |
|---|---|---|
| instruction set | large, many special-purpose instructions | small, simple instructions |
| instruction length | varies | fixed |
| memory access | many instructions can access memory | only load and store |
| cycles per instruction | many, varying | about one |
| pipelining | harder (instructions differ in length and time) | easier (all instructions alike) |
| programs | shorter, fewer instructions | longer, more instructions |
| compiler | simpler | must work harder to choose good sequences |
| registers | fewer | many general-purpose registers |
| typical examples | Intel and AMD x86 processors | ARM (most phones and tablets), RISC-V |

The difference has blurred. Modern x86 processors translate each complex instruction internally into simple RISC-like **micro-operations** and pipeline those, while RISC processors have gained more instructions over time. But the RISC idea — simple instructions, pipelined fast — won the argument about how to build a fast core, and RISC designs dominate wherever power matters, from phones to many of today's laptops and data-centre servers.

::: quiz
Which features are typical of a RISC processor?
- [x] All instructions are the same length.
- [ ] Arithmetic instructions can take their operands straight from memory.
- [x] It is easier to pipeline.
- [ ] Programs compiled for it use fewer instructions.
::: solution
RISC instructions are fixed-length and simple, which is exactly what makes them easy to pipeline. Arithmetic works only on registers (memory is reached only by load and store), so programs need *more* instructions than on a CISC processor.
:::
:::

::: history
John von Neumann's *First Draft of a Report on the EDVAC* (1945) set out the stored-program design that most computers still follow. The first stored-program computers ran in 1948 and 1949, in Manchester and Cambridge. The cache was proposed by Maurice Wilkes in 1965, and IBM's System/360 Model 85 of 1968 was the first commercial computer to use one. In the early 1980s, teams led by David Patterson at Berkeley (the RISC project) and John Hennessy at Stanford (MIPS) showed that a simple instruction set, pipelined, could outrun the complex designs of the day; at the same time in Cambridge, Sophie Wilson and Steve Furber designed the ARM1 for Acorn, which ran in 1985. Patterson and Hennessy received the Turing Award in 2017, and descendants of the ARM design now run in billions of phones.
:::

## Where this leads

The instructions we traced in this chapter — loads, stores, arithmetic and branches — are the subject of [[computer-architecture/assembly-language]], where you will write and trace whole programs. The interrupt check at the end of each cycle is how the operating system of [[computer-architecture/operating-systems-in-depth]] takes control of the processor. And the compilers of [[computer-architecture/translators-and-compilers]] are the programs that turn your Python or C into the instructions this processor runs.

::: summary
- In the von Neumann architecture, instructions and data share one memory and one set of buses; the Harvard architecture separates them, so both can be accessed at once.
- The PC holds the address of the next instruction, the MAR the address being accessed, the MBR (MDR) the data moving to or from memory, the CIR the current instruction, and the status register the flags.
- The address bus (one-way) of $n$ wires reaches $2^n$ locations; the data bus is two-way; the control bus carries signals such as read, write, clock and interrupt.
- Fetch: MAR ← [PC]; MBR ← [Memory], PC ← [PC] + 1; CIR ← [MBR]. Then decode, execute, and check for interrupts.
- Performance depends on clock speed, number of cores (limited by Amdahl's law), cache (average access time = hit time + miss rate × miss penalty) and word length.
- A $k$-stage pipeline completes $n$ instructions in $k + n - 1$ cycles instead of $nk$; branches and data dependencies cause hazards.
- RISC uses few, simple, fixed-length instructions that pipeline well; CISC uses many complex instructions; modern designs mix the two.
:::

## Exercises

::: exercise MAR and MBR {level=1}
Explain the difference between the memory address register and the memory buffer register, and say which bus each is connected to.
::: solution
The MAR holds the **address** of the memory location that is about to be read or written; it is connected to the address bus. The MBR holds the **contents** — the data or instruction just read from that location, or the value about to be written there; it is connected to the data bus. For example, to load address 10, the processor puts $10$ in the MAR, and the value stored at address 10 arrives in the MBR.
:::
:::

::: exercise Addressable memory {level=1 check="16777216"}
A processor has a 24-bit address bus, and each address holds one byte. How many bytes can it address? (Enter the number.)
::: solution
$2^{24} = 16\,777\,216$ bytes, which is $16$ MiB (since $2^{24} = 2^4 \times 2^{20}$). Early home computers with 16-bit address buses could address only $2^{16} = 65\,536$ bytes, which is why they had at most 64 KiB of directly addressable memory.
:::
:::

::: exercise Pipeline cycles {level=1 check="13"}
A processor has a 4-stage pipeline. How many clock cycles does it take to complete 10 instructions, with no stalls? (Enter the number.)
::: solution
By [[#thm-pipeline]], $k + n - 1 = 4 + 10 - 1 = 13$ cycles. Without pipelining it would take $4 \times 10 = 40$ cycles.
:::
:::

::: exercise Tracing a load {level=2}
The instruction `LDR R1, 20` is stored at address 7, address 20 holds the value 99, and the PC holds 7. Give the contents of PC, MAR, MBR, CIR and R1 after each step of fetching and executing the instruction.
::: solution
| step | PC | MAR | MBR | CIR | R1 |
|---|---|---|---|---|---|
| MAR ← [PC] | 7 | 7 | – | – | – |
| MBR ← [Memory]; PC ← [PC] + 1 | 8 | 7 | `LDR R1, 20` | – | – |
| CIR ← [MBR] | 8 | 7 | `LDR R1, 20` | `LDR R1, 20` | – |
| decode; MAR ← 20 | 8 | 20 | `LDR R1, 20` | `LDR R1, 20` | – |
| MBR ← [Memory] | 8 | 20 | 99 | `LDR R1, 20` | – |
| R1 ← [MBR] | 8 | 20 | 99 | `LDR R1, 20` | 99 |

The PC already holds 8 while the load executes, so the next fetch comes from address 8.
:::
:::

::: exercise Amdahl's law {level=2 check="1/(0.1+0.9/8)"}
A video-editing program spends $90\%$ of its time on work that can be split perfectly between cores. What speedup does it get on 8 cores? Give your answer to 2 decimal places. What is the greatest speedup any number of cores could give? (Enter the speedup on 8 cores.)
::: solution
$$
S(8) = \frac{1}{0.1 + 0.9/8} = \frac{1}{0.1 + 0.1125} = \frac{1}{0.2125} \approx 4.71 .
$$

Eight cores give less than five times the speed. The limit, as the number of cores grows, is $1/(1 - 0.9) = 10$.
:::
:::

::: exercise Average access time {level=2 check="3.6"}
A cache hit takes $2$ ns; a miss costs an extra $80$ ns. The hit rate is $98\%$. What is the average memory access time in nanoseconds? (Enter the number.)
::: solution
$2 + 0.02 \times 80 = 2 + 1.6 = 3.6$ ns. Raising the hit rate to $99\%$ would make it $2.8$ ns; lowering it to $90\%$ would make it $10$ ns. Small changes in hit rate have large effects because misses are so expensive.
:::
:::

::: exercise A branch in the pipeline {level=3 check="12"}
A 3-stage fetch–decode–execute pipeline decides branches in the execute stage, and fetches the next instructions in memory order until then. The program runs I1, I2, I3, then I4, which is a branch that is taken to I10; then I10, I11, I12, I13 run. How many cycles does it take from the fetch of I1 to the execute of I13? Draw the pipeline table. (Enter the number of cycles.)
::: solution
| cycle | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| fetch | I1 | I2 | I3 | I4 | I5 | I6 | I10 | I11 | I12 | I13 | | |
| decode | | I1 | I2 | I3 | I4 | I5 ✗ | | I10 | I11 | I12 | I13 | |
| execute | | | I1 | I2 | I3 | I4 | | | I10 | I11 | I12 | I13 |

I4 executes in cycle 6; only then does the processor know the branch is taken. I5 and I6, fetched in cycles 5 and 6, are flushed, and I10 is fetched in cycle 7. Eight useful instructions would take $3 + 8 - 1 = 10$ cycles with no branch; the taken branch costs $2$ more: $12$ cycles. With a correct branch prediction, the processor would have fetched I10 in cycle 5 and lost nothing.
:::
:::

::: exercise Why not just raise the clock speed? {level=3}
A student says: "Doubling the clock speed of a processor will make every program run twice as fast." Give three reasons why this is not true.
::: solution
1. **Memory does not get faster.** Many instructions wait for main memory; a cache miss costs the same number of nanoseconds whatever the clock speed, so it now costs twice as many cycles. A program that spends much of its time waiting for memory speeds up much less than twice.
2. **Other devices do not get faster.** Programs that wait for the disk, the network or the user gain nothing during the waits.
3. **The circuits may not keep up.** The combinational logic between registers must settle within one clock period; at twice the speed the period is halved, and the processor may give wrong results unless it is redesigned (for example with a deeper pipeline, which brings more hazards). And power and heat rise steeply with clock speed, so the chip may have to slow itself down to avoid overheating.

That is why designers since the mid-2000s have added cores, caches and smarter pipelines instead of simply raising the clock.
:::
:::
