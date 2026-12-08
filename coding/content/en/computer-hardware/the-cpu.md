Press the letter `k` on a keyboard and a `k` appears on the screen, apparently at once. In that instant a surprising amount has happened. The keyboard sent a code number for the key. A program noticed the code, worked out which window should receive it, looked up what the letter looks like in the current font, and changed the colours of a few hundred pixels. Each of those jobs was broken down into thousands of tiny steps — copy this number, add these two numbers, compare that number with zero — and every one of those steps was carried out by the same part of the computer: the **central processing unit**, or **CPU**.

In [[computers-around-us/what-is-a-computer]] you learned that a computer takes in information, works on it and gives out results: input, process, output. This chapter is about the middle word. We will see what the CPU is, the parts it is made of and what each part does, and then ask the question everyone asks when buying a computer: what makes one processor faster than another? Along the way we will meet the words you see in advertisements — gigahertz, cores, cache — and learn what they really mean, and what they do not.

## What the CPU does {#sec-what}

::: definition Central processing unit {#def-cpu}
The **central processing unit** (**CPU**, or **processor**) is the part of a computer that carries out the instructions of programs. It repeatedly fetches an instruction from memory, works out what the instruction means, and carries it out. Each instruction does one very small job, such as adding two numbers, copying a number from one place to another, or comparing two numbers.
:::

The important word is *small*. A CPU cannot understand "draw the letter k" or "play the next song". It understands only a short list of very simple instructions, its **instruction set**, and every program — a game, a web browser, the Python interpreter — has to be turned into a long list of those simple instructions before the CPU can run it. ([[computer-hardware/software-and-languages]] shows how that translation happens.) What makes a CPU powerful is not that each instruction is clever but that it carries out **billions of them every second**, without ever getting bored or making a careless slip.

Here are the kinds of instruction almost every CPU has. Notice how plain they are.

| kind | example in words |
|---|---|
| move data | copy the number stored at memory location 200 into the CPU |
| arithmetic | add these two numbers; subtract one from this number |
| logic | is this number equal to zero? is this one bigger than that one? |
| jump | go to a different place in the program (perhaps only if the last comparison was true) |

With only these, a CPU can run any program at all. A loop in Python, for example, becomes "do these instructions, compare, and jump back if the condition is still true".

In a desktop computer the CPU is a single chip about the size of a postage stamp, usually hidden under a fan or a metal block called a **heat sink**, because it gets hot. In a phone it is part of a larger chip that also contains the graphics processor and other circuits. Either way, inside the chip are billions of tiny electronic switches called **transistors**. In [[computer-hardware/logic-gates]] we will see how switches can be wired together to do arithmetic and make decisions.

::: example Input, process, output inside the computer {#ex-ipo}
A student types `7 * 6` into a calculator app and presses Enter; `42` appears. Say which steps are input, which are processing by the CPU, and which are output.
::: solution
- **Input:** the keyboard (or touch screen) sends a code for each key pressed: `7`, `*`, `6` and Enter.
- **Processing (CPU):** a program running on the CPU turns the codes for `7` and `6` into the numbers 7 and 6, recognises `*` as "multiply", tells the CPU to multiply 7 by 6, and turns the answer 42 back into the characters `4` and `2`. It then works out which pixels must change to draw those characters.
- **Output:** the screen lights up the pixels that show `42`.

Every step in the middle is done by the CPU, as many small instructions. The keyboard and the screen do not calculate anything; they only carry information in and out.
:::
:::

## The parts of the CPU {#sec-parts}

Inside the CPU, different parts do different jobs, rather like the people in a restaurant kitchen. Here are the four you need to know.

::: definition Parts of the CPU {#def-parts}
- The **control unit** (**CU**) is in charge. It reads each instruction, works out what it means (**decodes** it), and sends signals to the other parts telling them what to do and when. It also controls the movement of data into and out of the CPU.
- The **arithmetic logic unit** (**ALU**) does the calculations: arithmetic (adding, subtracting) and logic (comparing two numbers, testing whether something is true or false).
- **Registers** are a small number of tiny, extremely fast storage places inside the CPU. Each holds one value that the CPU is working on right now: a number being added, the result of a calculation, or the address of the next instruction.
- The **cache** is a small amount of very fast memory inside or next to the CPU. It keeps copies of the data and instructions used most recently, so that the CPU does not have to wait for the slower main memory every time.
:::

In the kitchen picture, the control unit is the head chef, who reads each order and tells everyone what to do; the ALU is the cook at the stove, who actually changes the ingredients; the registers are the cook's hands and the chopping board, holding the few things being worked on this second; and the cache is the shelf beside the stove, holding the ingredients used most often, so nobody has to walk to the storeroom (main memory) for every pinch of salt.

Two registers have special jobs, and we will use them in the next chapter:

- the **program counter** (**PC**) holds the **address** (the location in memory) of the next instruction to fetch;
- the **accumulator**, or a **general-purpose register**, holds the number the ALU is working on and receives its results.

Real processors have dozens of registers. Their names differ between manufacturers and between exam boards; the Computer Architecture course meets the full set in [[computer-architecture/processor-architecture]].

::: widget graph
nodes: Control unit@1,2; ALU@0,1; Registers@1,1; Cache@2,1; Main memory@3,1; Clock@1,3
edges: Clock>Control unit; Control unit>ALU; Control unit>Registers; Control unit>Cache; ALU-Registers; Registers-Cache; Cache-Main memory
caption: The parts of the CPU and the main memory. The arrows from the control unit are its signals, saying which part should act and when; the clock sets the pace. Data flows along the plain lines: from main memory through the cache into the registers, into the ALU and back. Notice that the ALU never talks to main memory directly — everything it works on passes through the registers.
:::

::: example Which part does the work? {#ex-which-part}
A program runs the Python line `total = total + price`. Which part of the CPU does each of these jobs?

1. Working out that the instruction means "add".
2. Holding the values of `total` and `price` while they are being added.
3. Doing the addition.
4. Providing `price` quickly, because the program used it a moment ago.

::: solution
1. The **control unit** decodes the instruction and sends the signals that make the addition happen.
2. **Registers** hold the two values (and then the answer).
3. The **ALU** adds them.
4. The **cache** keeps a copy of recently used data, so `price` comes from there instead of from main memory.

(The Python line actually becomes several machine instructions: load `total`, load `price`, add, store the answer back. The next chapter traces instructions like these one at a time.)
:::
:::

::: quiz
Which part of the CPU would work out whether `score > 100` is true?
- [ ] the control unit
- [x] the arithmetic logic unit
- [ ] the cache
- [ ] the program counter
::: solution
Comparing two numbers is a logic operation, and logic operations happen in the **ALU** (the L stands for "logic"). The control unit decides that a comparison is needed and tells the ALU to do it; the cache and the program counter only hold values.
:::
:::

## The clock {#sec-clock}

The parts of the CPU must work in step: the ALU should not start adding before the numbers have arrived in the registers. So the CPU has a **clock**, a circuit that sends out a steady stream of pulses, called **ticks** or **cycles**. On each tick the parts of the CPU take one step forward together, like rowers pulling their oars on the beat of a drum.

::: definition Clock speed {#def-clock}
The **clock speed** of a CPU is the number of clock ticks per second. It is measured in **hertz** (Hz): 1 Hz is one tick per second, 1 megahertz (MHz) is one million ticks per second, and 1 **gigahertz** (GHz) is one thousand million ($1\,000\,000\,000$) ticks per second.
:::

As of 2026, the processors in laptops and phones typically run at between about 2 and 5 GHz. A simple instruction takes one or a few ticks, so a CPU carries out a few thousand million instructions every second. Numbers this large are easier to feel the other way round: how long does *one* tick last?

::: example How long is one tick? {#ex-tick}
A CPU runs at 2.5 GHz. How long does one clock tick last? How many ticks happen in one millisecond (a thousandth of a second)?
::: solution
2.5 GHz means $2\,500\,000\,000$ ticks per second, so one tick lasts $1 \div 2\,500\,000\,000$ seconds. Python does the arithmetic:

```python
speed = 2_500_000_000          # 2.5 GHz: ticks per second
tick = 1 / speed               # seconds per tick
print("One tick lasts", tick, "seconds")
print("That is", tick * 1_000_000_000, "nanoseconds")
print("Ticks in one millisecond:", speed // 1000)
```

Output:

```text
One tick lasts 4e-10 seconds
That is 0.4 nanoseconds
Ticks in one millisecond: 2500000
```

Python writes very small numbers in **scientific notation**: `4e-10` means $4 \times 10^{-10}$, that is $0.000\,000\,000\,4$ seconds. A **nanosecond** is a thousand-millionth of a second, so one tick lasts 0.4 nanoseconds. (The underscores in `2_500_000_000` are only there to make the number easier to read; Python ignores them.)

In one millisecond — about the time a camera flash lasts — there are two and a half million ticks. In 0.4 nanoseconds, light itself travels only about 12 centimetres.
:::
:::

A faster clock means more steps per second, so, *for the same processor design*, a higher clock speed means a program finishes sooner. But clock speed is not the whole story, for two reasons. First, processors of different designs get different amounts of work done in each tick: a modern 3 GHz processor is far faster than a 3 GHz processor from 2005. Second, every tick uses a little energy and makes a little heat, and a faster clock makes more heat. That is why clock speeds stopped rising quickly in the mid-2000s, and why phones, which must stay cool and save their batteries, often slow their clocks down when they have little to do.

::: warning "More gigahertz always means a faster computer"
Clock speed only compares processors of the same design. Two processors from different families, or from different years, can do very different amounts of work per tick, and the number of cores and the size of the cache matter as well. A computer can also feel slow for reasons that have nothing to do with the CPU: too little memory, a slow storage drive, or too many programs running at once. To compare real computers, people use **benchmarks**: they time the same set of real tasks on each machine.
:::

## More than one core {#sec-cores}

If a faster clock makes too much heat, what else can make a processor do more? Put several processors on the same chip.

::: definition Core {#def-core}
A **core** is a complete processing unit, with its own control unit, ALU and registers, able to run a stream of instructions on its own. A **multi-core** processor has two or more cores on one chip; a quad-core processor has four. The cores share the main memory and often part of the cache.
:::

With four cores, four streams of instructions really do run at the same moment. The operating system ([[computer-hardware/operating-systems]]) decides which program runs on which core. If you are playing music, downloading a file and editing a document, each of those can have a core to itself.

But can four cores make *one* job four times as fast? Only if the job can be split into four parts that do not depend on each other. Some jobs split well: to brighten a photo, each core can brighten a quarter of the pixels. Others do not split at all: to work out step 2 of a calculation you may need the answer to step 1. Most real jobs are a mixture.

::: theorem More cores help only with work that can be shared {#thm-cores}
If a job has a part that only one core can do and a part that can be shared equally between cores, then with $n$ cores

$$
\text{time} = \text{time for the unshared part} + \frac{\text{time for the shared part on one core}}{n}.
$$

Adding cores shrinks only the second term, so the job can never take less time than its unshared part, however many cores there are.
:::

::: proof
The unshared part runs on one core whatever happens, so it takes the same time as before. The shared part is divided into $n$ equal pieces that run at the same moment on the $n$ cores, so it is finished when one piece is finished, which takes $\frac{1}{n}$ of its one-core time. The job is done when both parts are done, so the times add.
:::

(This is a simplified form of **Amdahl's law**, which the Computer Architecture course meets in [[computer-architecture/processor-architecture]]. Real cores also lose a little time co-ordinating with each other, so the real times are slightly worse.)

::: example A job on 1 to 16 cores {#ex-cores}
A video app takes 60 seconds to export a clip on one core. 12 seconds of that is setting up, which only one core can do; the other 48 seconds can be shared equally between cores. How long does the export take with 1, 2, 4, 8 and 16 cores?
::: solution
By [[#thm-cores]], the time with `cores` cores is `12 + 48 / cores`:

```python
alone = 12      # seconds of work that only one core can do
shared = 48     # seconds of work that can be split between cores
for cores in [1, 2, 4, 8, 16]:
    time = alone + shared / cores
    print(cores, "cores:", time, "seconds")
```

Output:

```text
1 cores: 60.0 seconds
2 cores: 36.0 seconds
4 cores: 24.0 seconds
8 cores: 18.0 seconds
16 cores: 15.0 seconds
```

Doubling from 1 to 2 cores saves 24 seconds; doubling from 8 to 16 saves only 3. Even with a million cores, the export would still take just over 12 seconds, because the 12 seconds of set-up cannot be shared. (Python prints `1 cores` because it does not know English grammar; we could fix that with an `if`.)
:::
:::

::: widget plot
f: s + (60 - s)/x; 60/x
sliders: s=12:0:60:1
x: 1, 16
y: 0, 60
labels: \text{time with } x \text{ cores}; \text{if everything could be shared}
caption: Time in seconds for a 60-second job on $x$ cores, when $s$ seconds of it can only run on one core. Start with $s = 12$, as in the example, and read off the times at 2, 4 and 8 cores. Then move the slider. With $s = 0$ the two curves are the same; with $s = 30$, notice how quickly extra cores stop helping. The flat part of the curve never drops below $s$.
:::

## Cache {#sec-cache}

Main memory is fast by human standards, but slow compared with the CPU. As of 2026, fetching a value from main memory typically takes something like 50 to 100 nanoseconds, and in that time a CPU core could have carried out a few hundred instructions. If it had to wait for main memory every time, it would spend most of its life waiting. The cache solves much of this problem.

The cache works because programs are predictable in two ways. A value that has just been used is likely to be used again soon (think of a loop counter, used on every pass of the loop). And values next to it in memory are likely to be used soon too (think of the next item in a list). So when the CPU needs a value, it checks the cache first. If the value is there — a **cache hit** — it arrives in about a nanosecond. If not — a **cache miss** — it is fetched from main memory, and a copy, together with its neighbours, is kept in the cache in case it is needed again.

::: example How much time does a cache save? {#ex-cache}
A program makes 100 reads from memory. Reading from the cache takes 1 nanosecond and reading from main memory 80 nanoseconds. 95 of the reads are cache hits. How long do the reads take in total, and on average? How long would they take with no cache?
::: solution
```python
cache_time = 1      # nanoseconds to read from the cache
ram_time = 80       # nanoseconds to read from main memory
reads = 100
hits = 95           # reads where the data was already in the cache
misses = reads - hits
total = hits * cache_time + misses * ram_time
print("Total time:", total, "ns")
print("Average per read:", total / reads, "ns")
print("Without a cache:", reads * ram_time, "ns")
```

Output:

```text
Total time: 495 ns
Average per read: 4.95 ns
Without a cache: 8000 ns
```

The 95 hits take $95 \times 1 = 95$ ns and the 5 misses take $5 \times 80 = 400$ ns, 495 ns in all — about 16 times faster than 8000 ns with no cache. Notice that the 5 misses take far longer than the 95 hits together: this is why processor designers work hard to make misses rare.
:::
:::

Why not make the whole of main memory out of cache? Because the fast memory used for caches is much more expensive per byte and takes up much more space on the chip. Computers therefore use a little very fast memory and a lot of slower memory, and arrange things so that the fast memory holds what is needed most. As of 2026, a typical laptop processor has a few megabytes of cache and its computer has several gigabytes of main memory — about a thousand times more. Many processors have two or three **levels** of cache: a tiny, fastest level 1 cache in each core, and larger, slightly slower levels shared between cores.

::: quiz
Which of these changes would usually make the *same* program run faster on a processor of the same design? Choose all that apply.
- [x] a higher clock speed
- [x] a larger cache
- [ ] more cores, when the program can only use one core at a time
- [x] more cores, when the program's work can be shared between cores
::: solution
A higher clock speed gives more steps per second, and a larger cache means more hits and less waiting for main memory. Extra cores help only if the program can split its work between them; a program that runs as a single stream of instructions uses one core, and the others sit idle (though they can still run *other* programs at the same time).
:::
:::

## Other processors in a computer {#sec-other}

The CPU is not the only processor in a modern computer. A **graphics processing unit** (**GPU**) has hundreds or thousands of small, simple cores, all doing the same kind of calculation at once on different data — ideal for working out the colours of millions of pixels, and, it turned out, for training artificial intelligence. Phones also contain processors for the camera, for the radio that talks to the mobile network, and for security. And many everyday objects contain a tiny processor of their own: the **embedded systems** of [[computer-hardware/embedded-systems]].

::: history
In the 1830s Charles Babbage designed the **Analytical Engine**, a mechanical computer driven by steam. It had a "mill", where calculations were done, and a "store", which held numbers: the same split as a CPU and memory today. It was never finished. The first electronic computers of the 1940s filled whole rooms, with processors built from thousands of glass valves. In 1971 Intel released the **4004**, the first processor on a single chip, with about 2,300 transistors and a clock of well under 1 MHz; it was designed for a calculator. The processors in phones today have many billions of transistors, packed so closely that more than a thousand would fit side by side across the width of a human hair.
:::

## Where this leads

The next chapter, [[computer-hardware/fetch-decode-execute]], follows the CPU through a short program one instruction at a time, using the program counter and registers from this chapter. [[computer-hardware/memory]] looks at the main memory the CPU fetches from, and [[computer-hardware/logic-gates]] shows how the ALU can be built from simple switches. At stage 4, [[computer-architecture/processor-architecture]] adds the buses and special registers, and explains pipelining, a trick that lets one core work on several instructions at once.

:::summary
- The **CPU** carries out the instructions of programs. Each instruction is very simple; the CPU's power comes from doing billions of them per second.
- The **control unit** decodes instructions and directs the other parts; the **ALU** does arithmetic and comparisons; **registers** hold the few values being worked on; the **cache** keeps copies of recently used data close to the CPU.
- The **program counter** holds the address of the next instruction.
- **Clock speed** is the number of ticks per second, measured in GHz. A higher clock speed makes the same design faster, but also hotter.
- A **multi-core** processor runs several streams of instructions at once. Extra cores speed up a job only if its work can be shared between them.
- A **cache hit** takes about a nanosecond; a **miss**, which goes to main memory, can take a hundred times longer. A larger cache means fewer misses.
- Clock speed alone does not tell you which computer is faster; benchmarks measure real tasks.
:::

## Exercises

::: exercise Matching parts to jobs {level=1}
Match each part of the CPU — control unit, ALU, register, cache — to its job.

1. Holds a copy of data that was used recently.
2. Subtracts one number from another.
3. Holds the address of the next instruction.
4. Decodes an instruction and sends signals to the other parts.
::: solution
1. Cache.
2. ALU (arithmetic).
3. A register — the program counter.
4. Control unit.
:::
:::

::: exercise Ticks per second {level=1 check="4000000000"}
A processor has a clock speed of 4 GHz. How many clock ticks does it make in one second? (Enter the number.)
::: solution
1 GHz is $1\,000\,000\,000$ ticks per second, so 4 GHz is $4 \times 1\,000\,000\,000 = 4\,000\,000\,000$ ticks per second: four thousand million.
:::
:::

::: exercise Arithmetic or logic? {level=1}
For each job, say whether the ALU is doing arithmetic or logic: (a) $15 + 27$; (b) is `lives` equal to 0?; (c) take 1 away from `lives`; (d) is `age` at least 13?
::: solution
(a) arithmetic; (b) logic (a comparison, giving true or false); (c) arithmetic; (d) logic. Comparisons count as logic because their answer is true or false rather than a number.
:::
:::

::: exercise One tick at 3 GHz {level=2 check="0.33"}
How many nanoseconds does one clock tick last on a 3 GHz processor? Give your answer to 2 decimal places. (Enter the number of nanoseconds.)
::: solution
3 GHz is $3\,000\,000\,000$ ticks per second, so one tick lasts $1 \div 3\,000\,000\,000$ seconds. A nanosecond is $1 \div 1\,000\,000\,000$ seconds, so one tick is $1 \div 3$ of a nanosecond, about $0.33$ ns. In Python, `1 / 3_000_000_000 * 1_000_000_000` gives `0.3333333333333333`.
:::
:::

::: exercise Four cores {level=2 check="40"}
A game takes 100 seconds to load on one core. 20 seconds of that can only run on one core; the other 80 seconds can be shared equally between cores. How many seconds does it take on 4 cores? (Enter the number of seconds.)
::: solution
By [[#thm-cores]], time $= 20 + 80 \div 4 = 20 + 20 = 40$ seconds. That is $2.5$ times faster than one core, not 4 times, because the 20 unshared seconds do not get shorter.
:::
:::

::: exercise Find the bug {level=2}
This program should work out the average time per memory read when 40 of 50 reads are cache hits (1 ns) and the rest are misses (80 ns). It prints `Average: -15.2 ns`. Find the bug, fix it, and give the correct output.

```python
reads = 50
hits = 40
misses = hits - reads
total = hits * 1 + misses * 80
print("Average:", total / reads, "ns")
```
::: solution
The number of misses is the reads that were *not* hits, so the line should be `misses = reads - hits`, which is $10$. The buggy line gives $40 - 50 = -10$ misses, which makes no sense — a negative time is a good clue that something is the wrong way round. With the fix, the total is $40 \times 1 + 10 \times 80 = 840$ ns, and the output is

```text
Average: 16.8 ns
```
:::
:::

::: exercise Cache with 1000 reads {level=3 check="11.8"}
A program makes 1000 memory reads. 90% of them are cache hits taking 2 nanoseconds each; the rest go to main memory and take 100 nanoseconds each. What is the average time per read, in nanoseconds? Write a short Python program to check your answer. (Enter the average.)
::: solution
There are $900$ hits and $100$ misses. Total time $= 900 \times 2 + 100 \times 100 = 1800 + 10\,000 = 11\,800$ ns, so the average is $11\,800 \div 1000 = 11.8$ ns.

```python
hits = 900
misses = 1000 - hits
total = hits * 2 + misses * 100
print(total, total / 1000)
```

Output:

```text
11800 11.8
```

Even though only 1 read in 10 misses, the misses take $10\,000$ of the $11\,800$ nanoseconds. Raising the hit rate from 90% to 95% would almost halve the total.
:::
:::

::: exercise How many cores are enough? {level=3 check="6"}
Use the export job of [[#ex-cores]] (12 seconds unshared, 48 seconds shareable). What is the smallest number of cores that finishes the export in 20 seconds or less? Can any number of cores finish it in 12 seconds? (Enter the number of cores.)
::: solution
We need $12 + 48 \div n \le 20$, that is $48 \div n \le 8$, so $n \ge 6$. Check: 5 cores give $12 + 9.6 = 21.6$ seconds; 6 cores give $12 + 8 = 20$ seconds. A loop finds the same answer:

```python
cores = 1
while 12 + 48 / cores > 20:
    cores = cores + 1
print(cores)
```

Output:

```text
6
```

No number of cores reaches 12 seconds: $48 \div n$ is always more than zero, so the time is always a little more than 12 seconds.
:::
:::

::: exercise Choosing a laptop {level=2}
Laptop A has a 4-core processor at 3.0 GHz. Laptop B has an 8-core processor at 2.4 GHz, of a different, newer design. A friend says "A is faster, because 3.0 is bigger than 2.4." Give two reasons why the friend might be wrong, and say how you could find out which is faster for what you want to do.
::: solution
- The processors are of different designs, so they may do different amounts of work per tick; the newer design may do more.
- B has twice as many cores. For jobs that share their work well (video exporting, many programs open at once), 8 cores can beat 4 even at a lower clock speed. For a job that uses only one core, A's higher clock might win — so the answer depends on what you do.
- Other things matter too: the size of the cache, the amount of memory, and how fast the storage is.

To find out, look up **benchmarks** that time real tasks like the ones you care about (games, video editing, school work) on both laptops.
:::
:::
