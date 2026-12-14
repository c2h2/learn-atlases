Open the task manager or activity monitor on a laptop and you will typically see a couple of hundred processes: the browser and each of its tabs, a music player, the program that watches the battery, the one that checks for updates, the one that draws the windows. The laptop has perhaps eight cores. Yet every program seems to run smoothly, none of them can read another's memory, and when you press a key the right program responds at once. All of this is organised by the **operating system**.

In [[computer-hardware/operating-systems]] you met the jobs an operating system does: running several programs at once, managing memory, files and devices, and providing a user interface. This chapter shows *how* it does the first two, using the processor of [[computer-architecture/processor-architecture]]. We will follow a process through its life, compare the algorithms that decide which process runs next, see how **interrupts** let the operating system take back control of the processor, and look at **paging** and **virtual memory**, which give every process its own private memory and let a computer run programs larger than its RAM. Finally we look briefly at file systems and at how the operating system protects programs from each other.

## Processes

::: definition Process {#def-process}
A **process** is a program in execution: the program's instructions together with its current state — the values in the registers (including the program counter), its memory (code, data, and a stack for function calls), and the resources it is using, such as open files. One program can be running as several processes at once, for example two copies of the same editor.
:::

The operating system keeps a record of each process in a **process control block** (PCB): its identifier, its state, the saved contents of its registers, its scheduling priority, where its memory is, and which files it has open. To switch the processor from one process to another, the operating system performs a **context switch**: it saves the registers of the running process into its PCB, and loads the registers of the next process from its PCB. When the program counter is loaded, the next process carries on exactly where it stopped, unaware that it was ever paused.

::: definition Process states {#def-states}
A process is always in one of these states:

- **Running**: its instructions are being executed by a core.
- **Ready**: it could run, and is waiting for a core.
- **Blocked** (waiting): it cannot run until some event happens, such as data arriving from the disk, the network or the keyboard.

(Many descriptions add **New**, for a process being created, and **Exit**, for one that has finished.) The operating system keeps the ready processes in a **ready queue**.
:::

The transitions between states are as important as the states. A ready process is **dispatched** when the scheduler gives it a core. A running process moves back to ready when its **time slice** runs out, to blocked when it asks for something that is not yet available, and to exit when it finishes. A blocked process becomes ready when the event it was waiting for happens — never straight to running: it must queue like everyone else.

::: widget fsm
states: New; Ready; Running; Blocked; Exit
start: New
transitions: New,admit,Ready; Ready,dispatch,Running; Running,timeout,Ready; Running,wait,Blocked; Blocked,event,Ready; Running,finish,Exit
caption: The life of a process as a state machine. Press the buttons to move a process through its states: admit it, dispatch it, let its time slice run out, make it wait for the disk. Notice which buttons do nothing in each state: a blocked process cannot be dispatched, and a ready process cannot wait for input — only a running process can ask for anything.
:::

## Scheduling

On each core, only one process can run at a time. The **scheduler** is the part of the operating system that decides which ready process runs next, and for how long. Different algorithms suit different goals: high **throughput** (jobs finished per hour), short **waiting time** (time spent in the ready queue), fast **response time** (time until a process first runs — what makes an interactive program feel quick), and **fairness** (no process waits for ever).

::: definition Pre-emptive and non-pre-emptive scheduling {#def-preemptive}
In **non-pre-emptive** scheduling, a process keeps its core until it finishes or blocks. In **pre-emptive** scheduling, the operating system can take the core away from a running process — typically when its time slice ends, or when a more important process becomes ready — and return it to the ready queue.
:::

The common algorithms are:

- **First come, first served** (FCFS): run processes in the order they arrived, each to completion. Non-pre-emptive and simple, but one long job makes everyone behind it wait.
- **Shortest job first** (SJF): when the core is free, run the ready process with the shortest burst (the CPU time it needs). Non-pre-emptive. Its pre-emptive version, **shortest remaining time** (SRT), also switches if a newly arrived process needs less time than the running one has left.
- **Round robin** (RR): give each process in the ready queue a fixed **time quantum** (time slice) in turn; a process not finished at the end of its quantum goes to the back of the queue. Pre-emptive, and fair.
- **Multilevel feedback queues** (MFQ): several ready queues of different priorities; a process that uses its whole quantum is moved down to a lower-priority queue, one that blocks quickly (typically an interactive one) stays high. This favours short and interactive jobs without needing to know burst times in advance, and is the basis of the schedulers in real operating systems.

::: example Comparing three schedulers {#ex-schedulers}
Four processes arrive at time $0$ in the order A, B, C, D, needing $7$, $3$, $5$ and $2$ ms of CPU time. On one core, draw the timeline (a **Gantt chart**) and find each process's waiting time under FCFS, SJF and round robin with a quantum of $2$ ms.
::: solution
**FCFS:** A $0$–$7$, B $7$–$10$, C $10$–$15$, D $15$–$17$. Waiting times: A $0$, B $7$, C $10$, D $15$; average $\frac{32}{4} = 8$ ms.

**SJF:** shortest first: D $0$–$2$, B $2$–$5$, C $5$–$10$, A $10$–$17$. Waiting times: D $0$, B $2$, C $5$, A $10$; average $\frac{17}{4} = 4.25$ ms.

**Round robin, quantum 2:**

| time | 0–2 | 2–4 | 4–6 | 6–8 | 8–10 | 10–11 | 11–13 | 13–15 | 15–16 | 16–17 |
|---|---|---|---|---|---|---|---|---|---|---|
| runs | A | B | C | D | A | B | C | A | C | A |

D finishes at $8$, B at $11$, C at $16$, A at $17$. A process's waiting time is its finishing time minus its burst (since it arrived at $0$): A $17 - 7 = 10$, B $11 - 3 = 8$, C $16 - 5 = 11$, D $8 - 2 = 6$; average $\frac{35}{4} = 8.75$ ms.

Round robin has the *worst* average waiting time here, but every process starts within $6$ ms (response times $0, 2, 4, 6$), while under FCFS, D sat idle for $15$ ms before running at all. For interactive use, fast response matters more than average waiting. A program that simulates round robin reproduces the table:

```python
from collections import deque

def round_robin(bursts, quantum):
    """bursts: dict name -> CPU time needed; all processes arrive at time 0."""
    queue = deque(bursts)            # names, in arrival order
    left = dict(bursts)
    time = 0
    finish = {}
    while queue:
        name = queue.popleft()
        run = min(quantum, left[name])
        print(f"{time:2}-{time + run:2}: {name}")
        time += run
        left[name] -= run
        if left[name] > 0:
            queue.append(name)       # back of the queue
        else:
            finish[name] = time
    for name in bursts:
        print(name, "waits", finish[name] - bursts[name])

round_robin({"A": 7, "B": 3, "C": 5, "D": 2}, 2)
```

Output:

```text
 0- 2: A
 2- 4: B
 4- 6: C
 6- 8: D
 8-10: A
10-11: B
11-13: C
13-15: A
15-16: C
16-17: A
A waits 10
B waits 8
C waits 11
D waits 6
```

A `deque` (double-ended queue) is a list that is efficient to remove from the front and add to the back — exactly the ready queue.
:::
:::

That SJF gave the smallest average in the example is no accident.

::: theorem Shortest job first minimises waiting time {#thm-sjf}
If $n$ processes all arrive at time $0$ and run without pre-emption on one core, the average waiting time is smallest when they run in order of increasing burst time.
:::

::: proof
Suppose the processes run in the order $1, 2, \ldots, n$ with bursts $b_1, \ldots, b_n$. Process $k$ waits for all the processes before it, $b_1 + \cdots + b_{k-1}$. Now suppose that in some order two neighbours are the wrong way round: process $k$ runs just before process $k+1$ and $b_k > b_{k+1}$. Swap them. The waiting times of all other processes are unchanged (the processes before them are the same, in total). The pair's waiting times were $W$ and $W + b_k$, where $W$ is the total burst before the pair; after the swap they are $W$ and $W + b_{k+1}$. The total waiting time drops by $b_k - b_{k+1} > 0$. So any order with a longer job just before a shorter one can be improved, and an order that cannot be improved has bursts in increasing order — which is SJF.
:::

SJF has two serious problems in practice. The operating system does not know how long a process will need, so it must estimate from past behaviour. And a long process can wait for ever if short ones keep arriving — **starvation**. Real schedulers avoid starvation by **ageing**: raising the priority of a process the longer it waits.

::: quiz
Which scheduling algorithm can cause a long process to wait indefinitely if short processes keep arriving?
- [ ] first come, first served
- [x] shortest job first
- [ ] round robin
- [x] shortest remaining time
::: solution
SJF and SRT always prefer shorter jobs, so a steady stream of short jobs can postpone a long one for ever (starvation). FCFS runs every job eventually, in arrival order, and round robin gives every process in the queue a quantum in each round.
:::
:::

## Interrupts

How can the operating system take the core away from a running process? The process will not hand it over voluntarily — it is busy running its own instructions. The answer is a hardware mechanism built into the fetch–decode–execute cycle.

::: definition Interrupt {#def-interrupt}
An **interrupt** is a signal to the processor that something needs attention. Sources include:

- **hardware**: a timer reaching zero, a key pressed, a disk transfer finished, a network packet arrived, a power failure;
- **software**: an error in the running program (division by zero, an illegal memory access — often called **exceptions**), or a deliberate request to the operating system (a **system call**).

The code that deals with an interrupt is an **interrupt service routine** (ISR), part of the operating system.
:::

::: algorithm Handling an interrupt {#alg-interrupt}
```text
at the end of every fetch–decode–execute cycle:
    if an interrupt is waiting and its priority is higher than the current task's:
        1  save the contents of the PC and other registers (onto a stack)
        2  find the address of the right ISR in the interrupt vector table
        3  load that address into the PC; raise the current priority
        4  the ISR runs (it may itself be interrupted by a higher-priority interrupt)
        5  when the ISR finishes, restore the saved registers from the stack
        6  the interrupted task continues from where it was
```
:::

The interrupt is checked only *between* instructions, so no instruction is left half done. The registers are saved on a **stack** because interrupts can be **nested**: a high-priority interrupt can interrupt a lower-priority ISR, and the last context saved is the first to be restored.

::: widget stackqueue
kind: stack
capacity: 4
ops: push main; push diskISR; pop; pop
caption: Nested interrupts and the stack. The main program is running when a disk interrupt arrives: its registers are pushed. While the disk ISR runs, a higher-priority timer interrupt arrives: now the disk ISR's registers are pushed on top. Step through: when the timer ISR finishes, the top of the stack — the disk ISR — is popped and resumed first, and only then the main program. Last in, first out is exactly what nesting needs.
:::

The timer interrupt is what makes pre-emptive scheduling possible. Before dispatching a process, the operating system sets a hardware timer for one quantum. When the timer fires, its ISR runs the scheduler, which saves the running process's context into its PCB, moves it to the back of the ready queue, and dispatches the next. Interrupts also make input and output efficient: instead of repeatedly asking the disk "are you finished yet?" (**polling**), the processor runs other processes and the disk interrupts it when the data is ready.

::: example An interrupt during a program {#ex-interrupt}
A process is executing the instruction at address 500 when a key is pressed. Describe what happens to the program counter, step by step, until the process continues.
::: solution
1. The instruction at address 500 finishes. During its fetch the PC was incremented, so it now holds $501$.
2. At the end of the cycle the processor finds the keyboard interrupt waiting, and its priority is higher than the running process's.
3. The PC ($501$) and the other registers, including the status register, are pushed onto the stack.
4. The processor looks up the keyboard ISR in the interrupt vector table — say it starts at address $9000$ — and loads $9000$ into the PC.
5. The ISR runs: it reads the key code from the keyboard controller, puts it in a buffer, and marks as ready any process that was blocked waiting for a key.
6. The ISR ends; the saved registers are popped, the PC becomes $501$ again, and the process continues with the instruction at address 501, exactly as if nothing had happened. (Or, if the key has made a more important process ready, the scheduler may switch to that process first.)
:::
:::

## Memory management

Several processes are in memory at the same time. Each needs space, none should be able to read or damage another's memory, and together they may need more space than the computer has. The operating system manages this with help from hardware in the processor, the **memory management unit** (MMU).

### Paging

::: definition Paging {#def-paging}
In **paging**, a process's memory is divided into equal-sized blocks called **pages**, and physical memory into blocks of the same size called **frames** (a typical size is 4 KiB). Any page can be placed in any free frame. Each process has a **page table** that records, for each of its pages, which frame holds it. Programs use **logical** (virtual) addresses; the MMU translates every one into a **physical** address:

$$
\text{page} = \left\lfloor \frac{\text{address}}{\text{page size}} \right\rfloor, \quad
\text{offset} = \text{address} \bmod \text{page size}, \quad
\text{physical address} = \text{frame} \times \text{page size} + \text{offset}.
$$
:::

When the page size is a power of two, this is just splitting the bits of the address: the high bits are the page number and the low bits are the offset, which is copied unchanged.

::: example Translating an address {#ex-paging}
A computer has 16-bit logical addresses and 4 KiB pages. Part of a process's page table is: page 0 → frame 2, page 1 → frame 9, page 2 → frame 4, page 3 → frame 5. Translate the logical address $3A7F_{16}$.
::: solution
A page of $4$ KiB $= 4096 = 2^{12}$ bytes needs a 12-bit offset, so the top $16 - 12 = 4$ bits of the address are the page number — one hexadecimal digit.

- $3A7F_{16}$: page $3$, offset $A7F_{16}$.
- The page table maps page 3 to frame 5.
- Physical address: frame 5, offset $A7F$: $5A7F_{16}$.

In denary: logical $14\,975 = 3 \times 4096 + 2687$, physical $5 \times 4096 + 2687 = 23\,167 = 5A7F_{16}$. Each process has its own page table, so the same logical address in two different processes leads to two different frames: neither can even name the other's memory. That is how paging protects processes from each other.
:::
:::

Because a page can go in any frame, memory never has to be found in one large unbroken piece, which avoids wasting memory in small gaps between programs. The alternative, **segmentation**, divides a program into segments of different sizes that match its logical parts (code, data, stack), each with its own base address and length; it suits the program's structure better but leaves gaps of awkward sizes. Many systems have used both.

### Virtual memory

Not all of a process's pages need to be in RAM at once. A program uses only some of its code and data at any moment.

::: definition Virtual memory {#def-virtual-memory}
**Virtual memory** keeps only some of each process's pages in RAM, and the rest in an area of secondary storage (a **swap file** or **page file**). The page table marks which pages are present. When a process uses a page that is not in RAM, the MMU raises a **page fault** interrupt; the operating system finds a free frame (or chooses a page to evict, writing it to disk if it has changed), loads the missing page from disk, updates the page table, and restarts the instruction.
:::

Virtual memory lets a computer run more programs, and larger ones, than fit in RAM. The price is speed: reading a page from even a fast SSD is thousands of times slower than reading RAM. If the processes need far more pages than there are frames, the computer spends most of its time moving pages between RAM and disk and very little doing useful work — this is **thrashing**, and it is why a computer with too little RAM can grind almost to a halt.

When a page must be evicted, which one should go? **First in, first out** (FIFO) evicts the page that has been in memory longest. **Least recently used** (LRU) evicts the page that has gone unused for the longest, on the theory that pages used recently are likely to be used again soon.

::: example Counting page faults {#ex-page-faults}
A process uses pages in the order $1, 2, 3, 1, 4, 1, 2, 5, 1$ and has 3 frames, initially empty. Count the page faults with FIFO and with LRU.
::: solution
**FIFO** (frames listed oldest first; F marks a fault):

| page used | 1 | 2 | 3 | 1 | 4 | 1 | 2 | 5 | 1 |
|---|---|---|---|---|---|---|---|---|---|
| frames | 1 | 1 2 | 1 2 3 | 1 2 3 | 2 3 4 | 3 4 1 | 4 1 2 | 1 2 5 | 1 2 5 |
| fault | F | F | F | | F | F | F | F | |

**LRU** (frames listed least recently used first):

| page used | 1 | 2 | 3 | 1 | 4 | 1 | 2 | 5 | 1 |
|---|---|---|---|---|---|---|---|---|---|
| frames | 1 | 1 2 | 1 2 3 | 2 3 1 | 3 1 4 | 3 4 1 | 4 1 2 | 1 2 5 | 2 5 1 |
| fault | F | F | F | | F | | F | F | |

FIFO causes $7$ faults and LRU $6$. The difference is at the sixth reference: when page 4 arrived, FIFO evicted page 1 because it was the oldest, although it had just been used; LRU kept it and evicted page 2. The first three faults are unavoidable in both: the frames start empty.
:::
:::

::: warning Virtual memory is not more RAM
Virtual memory lets programs *use* more memory than the RAM installed, but it does not make the computer faster — quite the opposite once pages start moving to and from disk. Adding RAM reduces page faults; making the page file bigger only allows more of them. In exam answers, keep three things apart: **paging** (dividing memory into fixed-size pages and frames), **virtual memory** (using secondary storage to hold pages not currently in RAM), and **swapping** or **thrashing** (the cost when that happens too often).
:::

## File systems and protection

Secondary storage is, to the hardware, just a long sequence of numbered **blocks**. A **file system** is the operating system's way of organising those blocks into named files and folders. It keeps, for each file, its name, size, owner, permissions, times of creation and modification, and a list of the blocks that hold its data — in a table such as the FAT (file allocation table) used on memory cards, or in a record called an **inode** on Unix-like systems. A **directory** (folder) is itself a small file that maps names to these records, which is why moving a file within a disk is instant: only a name entry changes, not the data.

The operating system also stands guard between programs, and between programs and the hardware. Processors have at least two **modes**: in **kernel mode** every instruction is allowed; in **user mode**, instructions that control hardware, change page tables or disable interrupts are forbidden, and an attempt to use one causes an exception. Ordinary programs run in user mode. To read a file or send a network packet, a program makes a **system call** — a software interrupt that switches to kernel mode and runs operating-system code, which checks the request (does this user have permission to read this file?) before carrying it out. Combined with per-process page tables, this means a faulty or malicious program can damage only itself, not other programs or the operating system.

::: quiz
A program running in user mode tries to read memory that is not in its page table. What happens?
- [ ] It reads another process's memory.
- [x] The MMU raises an exception and the operating system handles it, usually ending the program.
- [ ] The value 0 is returned.
- [ ] The computer restarts.
::: solution
The address cannot be translated, so the MMU raises an exception (on many systems reported as a "segmentation fault" or "access violation"). The operating system's handler runs in kernel mode and normally terminates the offending process. Other processes are unaffected — this is memory protection at work.
:::
:::

::: history
The Atlas computer, built at the University of Manchester with Ferranti and in service from 1962, introduced paging and what it called a "one-level store": its drum and core memory appeared to programs as a single large memory, with pages moved automatically — the first virtual memory. Around the same time, Fernando Corbató's Compatible Time-Sharing System at MIT (first demonstrated in 1961) let many users share one computer interactively, giving each a slice of processor time in turn. In 1969 Ken Thompson and Dennis Ritchie began Unix at Bell Labs; rewritten in C in 1973, it brought processes, a hierarchical file system and the idea of "everything is a file" to the operating systems that run today's servers, laptops and phones.
:::

## Where this leads

The ideas of this chapter run through the rest of computing. The interrupt and the context switch are why a single core can appear to run hundreds of programs. Paging and kernel mode are the foundation of computer security. The scheduler's ready queue is a queue in the sense of data structures, and its priority queues and starvation reappear in networking and databases. Going further, *Operating Systems: Three Easy Pieces* (listed in the course references) covers all of these topics at university level, and the next chapter, [[computer-architecture/translators-and-compilers]], explains how the programs the operating system runs are made in the first place.

::: summary
- A process is a program in execution; its state (registers, memory, open files) is kept in a process control block, and a context switch saves one process's registers and loads another's.
- Processes move between ready, running and blocked; a blocked process becomes ready, not running, when its event happens.
- Schedulers trade off throughput, waiting time, response time and fairness: FCFS is simple, SJF minimises average waiting time but can starve long jobs, round robin gives fast response, multilevel feedback queues adapt.
- An interrupt is checked at the end of each fetch–decode–execute cycle; the registers are saved on a stack, the ISR runs, and the registers are restored. Timer interrupts make pre-emptive scheduling possible.
- Paging splits memory into fixed-size pages and frames; the page table translates a logical address (page, offset) into a physical one (frame, offset).
- Virtual memory keeps some pages on disk and loads them on a page fault; too many faults cause thrashing. FIFO and LRU choose which page to evict.
- User mode, kernel mode, system calls and per-process page tables protect programs from each other and the operating system from programs.
:::

## Exercises

::: exercise Process states {level=1}
For each event, give the state the process moves from and to: (a) its time slice ends; (b) it asks to read a file from disk; (c) the disk read finishes; (d) the scheduler chooses it.
::: solution
(a) Running → Ready. (b) Running → Blocked. (c) Blocked → Ready (not Running: it must wait to be dispatched). (d) Ready → Running.
:::
:::

::: exercise FCFS waiting time {level=1 check="6.75"}
Processes P, Q, R, S arrive at time $0$ in that order with bursts $5$, $2$, $8$ and $3$ ms. Under FCFS, what is the average waiting time in ms? (Enter the number.)
::: solution
P runs $0$–$5$, Q $5$–$7$, R $7$–$15$, S $15$–$18$. The waiting times are $0$, $5$, $7$ and $15$: total $27$, average $27 / 4 = 6.75$ ms. Running them shortest first (Q, S, P, R) would give waits $0, 2, 5, 10$ and an average of $4.25$ ms.
:::
:::

::: exercise Translating addresses {level=1}
Using the page table of [[#ex-paging]] (16-bit addresses, 4 KiB pages; page 0 → frame 2, page 1 → frame 9, page 2 → frame 4, page 3 → frame 5), translate the logical addresses $1004_{16}$ and $0FFF_{16}$.
::: solution
$1004_{16}$: page $1$, offset $004$; page 1 is in frame 9, so the physical address is $9004_{16}$.

$0FFF_{16}$: page $0$, offset $FFF$ (the last byte of the page); page 0 is in frame 2: $2FFF_{16}$. Notice that two logical addresses only one apart, $0FFF_{16}$ and $1000_{16}$, can be in frames far apart in physical memory — physical memory does not need to be contiguous.
:::
:::

::: exercise SJF with arrival times {level=2 check="5.5"}
Processes A, B, C, D arrive at times $0$, $1$, $2$, $3$ ms with bursts $7$, $3$, $5$, $2$ ms. Using non-pre-emptive SJF, draw the Gantt chart and find the average waiting time (waiting time = start time − arrival time, since each process runs without interruption). (Enter the average in ms.)
::: solution
At time $0$ only A has arrived, so A runs $0$–$7$ (non-pre-emptive: it is not interrupted when shorter jobs arrive). At time $7$, B, C and D are all ready; the shortest is D: $7$–$9$. Then B: $9$–$12$. Then C: $12$–$17$.

Waiting: A $0$, D $7 - 3 = 4$, B $9 - 1 = 8$, C $12 - 2 = 10$. Average $\frac{22}{4} = 5.5$ ms. (FCFS would give $6.5$ ms; with shortest remaining time, B would pre-empt A at time $1$ and the average would be lower still.)
:::
:::

::: exercise Round robin by hand {level=2}
Three processes X, Y, Z arrive at time $0$ in that order with bursts $4$, $1$, $3$. Draw the round-robin Gantt chart with a quantum of $2$ and give each process's finishing time.
::: solution
X $0$–$2$, Y $2$–$3$ (finishes: it needed only $1$), Z $3$–$5$, X $5$–$7$ (finishes), Z $7$–$8$ (finishes). Finishing times: Y $3$, X $7$, Z $8$. Waiting times (finish − burst): X $3$, Y $2$, Z $5$.
:::
:::

::: exercise Page faults under FIFO and LRU {level=2 check="10"}
With 3 frames, initially empty, count the page faults for the reference string $7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2$ under FIFO. (Enter the number of faults.) Then count them under LRU.
::: solution
**FIFO** (oldest first): $7$ F [7]; $0$ F [7 0]; $1$ F [7 0 1]; $2$ F [0 1 2]; $0$ hit; $3$ F [1 2 3]; $0$ F [2 3 0]; $4$ F [3 0 4]; $2$ F [0 4 2]; $3$ F [4 2 3]; $0$ F [2 3 0]; $3$ hit; $2$ hit. **10 faults.**

**LRU** (least recent first): $7$ F; $0$ F; $1$ F [7 0 1]; $2$ F [0 1 2]; $0$ hit [1 2 0]; $3$ F [2 0 3]; $0$ hit [2 3 0]; $4$ F [3 0 4]; $2$ F [0 4 2]; $3$ F [4 2 3]; $0$ F [2 3 0]; $3$ hit [2 0 3]; $2$ hit [0 3 2]. **9 faults.** A simulation of both algorithms agrees.
:::
:::

::: exercise More frames, more faults? {level=3 check="10"}
For the reference string $1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5$ under FIFO, count the page faults with 3 frames and with 4 frames. What is surprising? (Enter the number of faults with 4 frames.)
::: solution
With **3 frames**: $1, 2, 3$ F F F; $4$ F (evict 1); $1$ F (evict 2); $2$ F (evict 3); $5$ F (evict 4); $1$ hit; $2$ hit; $3$ F (evict 1); $4$ F (evict 2); $5$ hit. **9 faults.**

With **4 frames**: $1, 2, 3, 4$ F F F F; $1$ hit; $2$ hit; $5$ F (evict 1); $1$ F (evict 2); $2$ F (evict 3); $3$ F (evict 4); $4$ F (evict 5); $5$ F (evict 1). **10 faults.**

More memory gave *more* faults. This is **Belády's anomaly**, discovered by László Belády in 1969: it can happen with FIFO, because the pages in memory with 4 frames are not always a superset of those with 3. It cannot happen with LRU (which gives 10 and 8 faults on this string), one reason LRU and its approximations are preferred.
:::
:::

::: exercise Why interrupts use a stack {level=3}
Explain why the saved registers of interrupted tasks are kept on a stack rather than in a single fixed save area, using the example of a disk interrupt that is itself interrupted by a timer interrupt.
::: solution
When the disk interrupt arrives, the main program's registers are saved. If they went into a single fixed area, then when the timer interrupt arrives during the disk ISR, saving the disk ISR's registers would overwrite the main program's, and the main program could never be resumed correctly. With a stack, the disk ISR's registers are pushed on top of the main program's. When the timer ISR finishes, the top of the stack (the disk ISR's registers) is popped and the disk ISR resumes; when it finishes, the main program's registers are popped. Interrupts finish in the reverse order to the one in which they started — last in, first out — which is exactly the order a stack provides, to any depth of nesting.
:::
:::
