You have been typing a story for an hour. You have not saved it. The power goes off for one second, the screen goes black, and when the computer starts again the story has gone. Yet the computer's apps, your photos and the operating system itself are all still there. Why did the power cut wipe the story but not the photos?

The answer is that a computer keeps information in two very different places. While you work, your story sits in **main memory**, which is fast but forgets everything the moment its power stops. Your photos and apps are kept in **storage**, which is slower but remembers without power. This chapter is about memory: what it is made of, how the CPU finds things in it using **addresses**, what is kept there while programs run, and why some memory — the **ROM** — never forgets at all. The next chapter, [[computer-hardware/storage]], is about the long-term kind.

## Main memory and addresses {#sec-main}

In [[computer-hardware/fetch-decode-execute]] the CPU fetched instructions and data from a row of numbered locations. That row is main memory.

::: definition Main memory and addresses {#def-memory}
**Main memory** is the memory that the CPU reads instructions and data from directly while programs run. It is a very long row of storage locations, each holding a fixed number of bits — in most computers one **byte** (8 bits). Each location has a number, its **address**, starting from 0. To read or write a location, the CPU gives its address.
:::

A good picture is a street of houses, each with a house number and room for exactly one byte. The CPU can send a "letter" to any house by its number, or ask what is inside. As of 2026, a typical laptop has 8 to 32 **gigabytes** of main memory: that is many thousands of millions of houses, every one with its own address.

One byte is enough for a number from 0 to 255, or for one letter in ASCII code. Bigger things use several neighbouring locations: a whole number in Python, a colour, or a line of text is spread across a row of addresses. ([[data-representation/units-of-storage]] explains bits, bytes, kilobytes and gigabytes, and the two different meanings of "kilobyte".)

::: widget binary
bits: 8
value: 72
ascii: true
caption: The contents of one memory location: a byte of eight bits. As a number it is 72; read as an ASCII character code it is the letter H. Flip the bits to change the byte. The memory does not know whether a byte is a number, a letter, part of a picture or an instruction — the program that reads it decides.
:::

We can model memory in Python with a list: the list index plays the part of the address. Python's `ord` gives the code number of a character, and `chr` turns a code number back into a character.

::: example Storing a word in memory {#ex-store-word}
Model a memory of 12 locations. Store the word `HI!` one character code per location, starting at address 4, then read it back.
::: solution
```python
memory = [0] * 12              # 12 locations, addresses 0 to 11
word = "HI!"
start = 4                      # store the word from address 4 onwards
for i in range(len(word)):
    memory[start + i] = ord(word[i])
print(memory)
text = ""
for address in range(4, 7):
    text = text + chr(memory[address])
print("Read back:", text)
```

Output:

```text
[0, 0, 0, 0, 72, 73, 33, 0, 0, 0, 0, 0]
Read back: HI!
```

`[0] * 12` makes a list of twelve zeros: an empty memory. The loop stores the codes of `H` (72), `I` (73) and `!` (33) at addresses 4, 5 and 6. Reading back, the second loop visits the same three addresses and turns each code back into a character. To read the word, the program had to know **where** it starts (address 4) and **how long** it is (3 locations). Real programs keep track of both, often by storing the starting address in another variable — an address stored as data.
:::
:::

How many addresses can a computer have? An address is itself a binary number, held in a register, so the number of bits in an address limits how many different addresses there can be.

::: theorem Counting addresses {#thm-addresses}
With addresses of $n$ bits there are $2^n$ different addresses, from $0$ to $2^n - 1$.
:::

::: proof
Each bit can be 0 or 1. One bit gives 2 patterns; each extra bit doubles the number, because every earlier pattern can be followed by a 0 or a 1. So $n$ bits give $2 \times 2 \times \dots \times 2 = 2^n$ patterns, and each pattern is a different address. The smallest is all zeros (0) and the largest all ones ($2^n - 1$).
:::

::: example Addresses for different numbers of bits {#ex-address-bits}
How many addresses are there with 1, 2, 3, 8, 16 and 32 bits?
::: solution
```python
for bits in [1, 2, 3, 8, 16, 32]:
    print(bits, "bits:", 2 ** bits, "addresses")
```

Output:

```text
1 bits: 2 addresses
2 bits: 4 addresses
3 bits: 8 addresses
8 bits: 256 addresses
16 bits: 65536 addresses
32 bits: 4294967296 addresses
```

With 32-bit addresses and one byte per address, a computer can reach about 4.3 thousand million bytes, 4 GiB. That was a real limit: older 32-bit computers could not use more than about 4 GiB of memory, which is one reason computers moved to 64-bit addresses. $2^{64}$ is so large that no computer is anywhere near running out.
:::
:::

## RAM {#sec-ram}

::: definition RAM {#def-ram}
**RAM** (random access memory) is the read–write memory that makes up most of main memory. The CPU can read and change any location, and every location takes about the same time to reach — that is what *random access* means. RAM is **volatile**: it loses its contents when the power is switched off.
:::

The name "random access" was chosen long ago to contrast with tape, where you have to wind past everything in between to reach the part you want. In RAM, address 5 and address 5 thousand million can be reached equally fast.

What is in RAM at any moment? Everything that is running:

- the **operating system** (the parts that are needed while the computer is on);
- the **instructions of every open program** — the browser, the music player, the game;
- the **data** those programs are using: the document you are editing, the photos on screen, the web pages in your open tabs, the variables of your Python program.

When you open an app, the operating system copies its instructions from storage into RAM, because the CPU can only fetch instructions from main memory. When you close it, that part of RAM is freed for something else. Your unsaved story was data in RAM: when the power went off, it vanished. **Saving** copies it from RAM to storage.

::: warning "Memory" and "storage" are not the same thing
People often say a phone has "128 GB of memory" when they mean 128 GB of *storage*. In computing, **memory** means main memory (mostly RAM): fast, volatile, and a few gigabytes. **Storage** means the drive that keeps files with the power off: slower, non-volatile, and usually many times larger. A phone might have 8 GB of RAM and 128 GB of storage. Mixing up the two makes advice like "more memory will make it faster" impossible to understand.
:::

::: example Budgeting RAM {#ex-budget}
A laptop has 8 GB of RAM. The operating system uses 3 GB and a game uses 2.5 GB. Each open browser tab uses about 0.25 GB. How many tabs can be open before RAM is full?
::: solution
```python
ram = 8.0          # GB of RAM
system = 3.0       # GB used by the operating system
game = 2.5         # GB used by the game
tab = 0.25         # GB used by each browser tab
free = ram - system - game
print("Free for tabs:", free, "GB")
print("Tabs that fit:", int(free / tab))
```

Output:

```text
Free for tabs: 2.5 GB
Tabs that fit: 10
```

$8 - 3 - 2.5 = 2.5$ GB is free, and $2.5 \div 0.25 = 10$ tabs fit. `int` removes the decimal part: we want a whole number of tabs. (Real programs use different amounts of memory from moment to moment, so this is an estimate, but it is the right kind of estimate.)
:::
:::

### When RAM runs out {#sec-runs-out}

What happens when you open an eleventh tab? The computer does not refuse. The operating system finds parts of RAM that have not been used for a while — perhaps a tab you have not looked at for an hour — and copies them out to storage, freeing their RAM for the new tab. If you switch back to the old tab, its contents have to be copied back in, pushing something else out. Using storage as an overflow area for RAM like this is called **virtual memory**.

Virtual memory stops the computer from running out, but it is slow, because storage is much slower than RAM.

::: example How much slower is storage? {#ex-speeds}
Using these example speeds, how long does it take to read 1000 MB (1 GB) from RAM, from a solid-state drive (SSD) and from a hard disk?

| | megabytes per second |
|---|---|
| RAM | 20 000 |
| SSD | 2 000 |
| hard disk | 150 |

::: solution
Time = size ÷ speed.

```python
size = 1000                    # megabytes to read
speeds = [["RAM", 20000], ["SSD", 2000], ["hard disk", 150]]
for item in speeds:
    name = item[0]
    speed = item[1]            # megabytes per second
    print(name, round(size / speed, 2), "seconds")
```

Output:

```text
RAM 0.05 seconds
SSD 0.5 seconds
hard disk 6.67 seconds
```

The SSD is 10 times slower than RAM here, and the hard disk over 100 times slower. (These are typical speeds for reading one large file, as of 2026; for many small scattered pieces, which is what virtual memory needs, storage is slower still, especially a hard disk.) So when a computer has to keep swapping things between RAM and storage, everything feels sluggish: apps take seconds to switch, and the drive is busy all the time.
:::
:::

This explains a piece of advice you will often hear: **adding RAM can make a computer feel faster**. More RAM does not make the CPU faster. But if the computer was short of RAM and kept using virtual memory, more RAM lets everything stay in fast memory, and the slow swapping stops. If the computer already had plenty of RAM for what you do, adding more makes almost no difference: the extra RAM sits empty.

::: quiz
A computer with 4 GB of RAM is slow when many programs are open, and its storage drive is busy all the time. Upgrading to 16 GB of RAM makes it much faster. Why?
- [ ] More RAM makes the CPU's clock run faster.
- [x] With more RAM, the operating system no longer has to keep moving data between RAM and storage.
- [ ] More RAM gives the computer more room to store files when it is switched off.
- [ ] RAM is non-volatile, so programs do not have to be loaded again.
::: solution
The busy drive was the clue: with only 4 GB the computer was using virtual memory, swapping data between RAM and slow storage. With 16 GB everything fits in RAM. RAM does not change the clock speed, it does not keep files when the power is off (it is volatile), and that is also why programs must be loaded into it each time.
:::
:::

## ROM {#sec-rom}

When a computer is switched on, its RAM is empty: whatever was there has gone. But the CPU needs instructions to fetch from the very first tick. Where do they come from?

::: definition ROM {#def-rom}
**ROM** (read-only memory) is memory whose contents are kept without power (it is **non-volatile**) and which the computer reads but does not normally change. It holds the instructions that must be ready the moment the power comes on, such as the start-up program of a computer, or the whole program of a simple device.
:::

The program stored in ROM is called **firmware**. Early ROM chips had their contents fixed when they were made and could never be changed. Most modern devices keep their firmware in **flash memory**, which can be rewritten — this is how a games console or a router installs a "firmware update" — but it is still used like ROM: it is read at start-up, and changed only rarely and on purpose.

In a PC the start-up firmware is called the **BIOS** or, in newer machines, **UEFI**. It does the job of the following algorithm.

::: algorithm Starting up (booting) a computer {#alg-boot}
```text
1  the power comes on; the CPU sets its program counter to a fixed
   address, where the start-up program in ROM begins
2  the start-up program checks the hardware: memory, keyboard,
   storage drives
3  it finds the storage drive that holds the operating system
4  it copies the first part of the operating system (the boot loader)
   from storage into RAM
5  it sets the program counter to the start of that code in RAM,
   and the operating system takes over: it loads the rest of itself,
   then starts the apps and the desktop
```
:::

Starting up is called **booting**, from the old saying about "pulling yourself up by your bootstraps": a small program in ROM loads a bigger program, which loads the rest.

In simpler devices — a microwave oven, a TV remote, a washing machine — the whole program lives in ROM or flash and never changes. These are the **embedded systems** of [[computer-hardware/embedded-systems]].

::: example RAM or ROM? {#ex-ram-or-rom}
For each item, say whether it is kept in RAM or ROM (or flash used as ROM), and why.

1. The start-up program of a laptop.
2. A photo you are editing.
3. The program that controls a microwave oven.
4. The variables of a Python program while it runs.

::: solution
1. **ROM** (flash): it must be there the moment the power comes on, before anything has been loaded into RAM.
2. **RAM**: it changes as you edit and is only needed while you work. (The saved file is in storage.)
3. **ROM**: the microwave runs the same program for its whole life, and it must be ready as soon as it is plugged in.
4. **RAM**: variables change all the time, and are not needed once the program ends.

A useful test: if it changes while the device runs, it belongs in RAM; if it must survive the power going off and rarely changes, it belongs in ROM.
:::
:::

| | RAM | ROM |
|---|---|---|
| keeps contents without power? | no (volatile) | yes (non-volatile) |
| can the CPU change it? | yes, all the time | no, or only during a deliberate update |
| holds | the operating system, running programs and their data | start-up program (BIOS/UEFI), firmware |
| typical size in a laptop, as of 2026 | several gigabytes | a few megabytes to tens of megabytes |

## The memory hierarchy {#sec-hierarchy}

We have now met four places where a computer keeps bits, from the inside of the CPU outwards: **registers**, **cache**, **RAM** and **storage**. They form a ladder: each step down is bigger, cheaper per byte and slower.

| level | typical size (as of 2026) | typical time to reach | keeps contents without power? |
|---|---|---|---|
| registers | a few dozen values | under a nanosecond | no |
| cache | a few megabytes | about 1–10 nanoseconds | no |
| RAM | 8–32 gigabytes | about 50–100 nanoseconds | no |
| SSD | 256 gigabytes – a few terabytes | tens of microseconds (tens of thousands of nanoseconds) | yes |
| hard disk | 1–20 terabytes | several milliseconds (millions of nanoseconds) | yes |

The whole design of a computer is about keeping what is needed *now* as high up this ladder as possible. The cache keeps the most recently used data from RAM; RAM keeps the programs and files in use from storage. When this works, the computer runs at nearly the speed of the top of the ladder while having the size of the bottom.

A program can walk through memory one address at a time, looking at each byte. Many programs mark the end of a piece of text with the code 0, so that a loop knows where to stop. Step through it below.

::: widget tracer
code: memory = [0, 72, 101, 108, 108, 111, 0, 87] | text = "" | address = 1 | while memory[address] != 0: |     text = text + chr(memory[address]) |     address = address + 1 | print(text)
vars: address; text
caption: A program reads characters from memory, starting at address 1, until it finds a 0 that marks the end. Step through and watch `address` and `text` grow: H, e, l, l, o. The loop stops at address 6, so the code 87 (a W) at address 7 is never read. What would be printed if address 6 held 33 instead of 0?
:::

::: quiz
Which of these are true of RAM? Choose all that apply.
- [x] It is volatile.
- [x] The CPU fetches program instructions from it.
- [ ] It holds the start-up program the moment the power comes on.
- [x] Any address can be reached in about the same time.
::: solution
RAM is volatile, programs are copied into it so that the CPU can fetch their instructions, and "random access" means every address is equally quick to reach. But RAM is empty at power-on, so the start-up program must be in ROM.
:::
:::

::: history
The memory of the Manchester Baby of 1948 was a **Williams–Kilburn tube**, a cathode-ray tube like an old television screen, which held 32 numbers as dots of electric charge that had to be redrawn many times a second. In the 1950s and 1960s most computers used **magnetic core memory**: thousands of tiny rings of magnetic material threaded on a grid of wires, each ring holding one bit, often threaded by hand. In 1966 Robert Dennard at IBM invented a way to store one bit using a single transistor and a tiny capacitor, the idea behind the **DRAM** used in almost every computer's RAM since. Intel's 1103 chip of 1970, holding 1024 bits, was the first DRAM chip to be widely sold; a single memory chip today holds many thousands of millions of bits.
:::

## Where this leads

[[computer-hardware/storage]] is about the bottom of the ladder: hard disks, SSDs, optical discs and the cloud. [[computer-hardware/operating-systems]] explains how the operating system shares RAM between programs. At stage 4, [[computer-architecture/operating-systems-in-depth]] shows how virtual memory works using **paging**, and [[computer-architecture/adders-and-flip-flops]] builds a one-bit memory out of logic gates.

:::summary
- **Main memory** is a long row of locations, each holding a byte and identified by an **address**. With $n$-bit addresses there are $2^n$ addresses.
- **RAM** is read–write and **volatile**: it holds the operating system, running programs and their data, and loses them when the power goes off. Saving copies data from RAM to storage.
- **ROM** is **non-volatile** and read-only (or rarely updated flash). It holds firmware, such as the start-up program that **boots** the computer by loading the operating system into RAM.
- When RAM is full, the operating system uses storage as **virtual memory**. Storage is far slower, so heavy swapping makes a computer sluggish; more RAM helps only if RAM was running short.
- "Memory" (RAM) and "storage" (drives) are different things.
- The **memory hierarchy** — registers, cache, RAM, storage — goes from small and fast to large and slow.
:::

## Exercises

::: exercise RAM or ROM? {level=1}
Say whether each is held in RAM or ROM: (a) a web page you are reading; (b) the firmware of a TV remote control; (c) the BIOS or UEFI start-up program; (d) a spreadsheet you are editing.
::: solution
(a) RAM; (b) ROM (or flash used as ROM); (c) ROM; (d) RAM. The things you are working on change and are only needed while the device is on, so they are in RAM; the programs that must be ready at power-on are in ROM.
:::
:::

::: exercise Volatile {level=1}
What does **volatile** mean? A tablet's battery runs out while a drawing app is open. Which of these are lost: the app itself, a saved drawing, an unsaved drawing?
::: solution
Volatile memory loses its contents when its power stops. Only the **unsaved drawing** is lost: it existed only in RAM. The app and the saved drawing are in storage, which is non-volatile; the app will be loaded into RAM again the next time it is opened.
:::
:::

::: exercise Addresses from 10 bits {level=1 check="1024"}
How many different addresses can be made with 10 bits? (Enter the number.)
::: solution
$2^{10} = 1024$, the addresses 0 to 1023.
:::
:::

::: exercise Predict the output {level=2}
What does this program print?

```python
memory = [0] * 10
message = "CODE"
for i in range(len(message)):
    memory[2 + i + 1] = ord(message[i])
print(memory)
```

(The codes are C = 67, O = 79, D = 68, E = 69.)
::: solution
```text
[0, 0, 0, 67, 79, 68, 69, 0, 0, 0]
```

For `i` = 0, 1, 2, 3 the address is $2 + i + 1$, that is 3, 4, 5, 6. If the programmer meant to store the message from address 2, the `+ 1` is a bug: the message starts one location later than intended. Off-by-one mistakes like this are among the commonest bugs in programs that work with addresses.
:::
:::

::: exercise RAM budget {level=2 check="10"}
A phone has 6 GB of RAM. The operating system uses 2.2 GB and a video app uses 1.3 GB. Each photo-editing layer uses 0.25 GB. How many whole layers can be open before RAM is full? (Enter the number.)
::: solution
Free RAM is $6 - 2.2 - 1.3 = 2.5$ GB, and $2.5 \div 0.25 = 10$, so **10** layers. A program confirms it:

```python
free = 6 - 2.2 - 1.3
print(free, round(free / 0.25))
```

Output:

```text
2.5 10
```

Python shows `2.5` here; with some other numbers, decimal arithmetic in Python can give answers such as `2.4999999999999996`, which is why `round` is safer than `int` when the answer should be whole.
:::
:::

::: exercise Why does it need ROM? {level=2}
A friend says: "RAM is faster than ROM, so a computer should keep everything in RAM and have no ROM at all." Explain what would go wrong.
::: solution
RAM is volatile, so when the computer is switched on it is empty. The CPU would have no instructions to fetch, and nothing could load the operating system from storage. The start-up program must be in non-volatile memory that is ready at the first tick: that is the job of ROM. (Once the computer is running, the friend is partly right: the operating system and programs do run from RAM.)
:::
:::

::: exercise Copying a game {level=3 check="40"}
A game's files take up 6000 MB. Using the speeds of [[#ex-speeds]], how many seconds does it take to read them from a hard disk (150 MB per second)? How many times faster would an SSD at 2000 MB per second be? (Enter the number of seconds for the hard disk.)
::: solution
Hard disk: $6000 \div 150 = 40$ seconds. SSD: $6000 \div 2000 = 3$ seconds, so the SSD is $40 \div 3 \approx 13.3$ times faster. This is why moving a computer's operating system and games from a hard disk to an SSD makes loading so much quicker.
:::
:::

::: exercise Reading until zero {level=3}
In the tracer figure above, memory holds `[0, 72, 101, 108, 108, 111, 0, 87]` and the loop reads from address 1 until it meets a 0. (a) What would it print if the loop started at address 0? (b) What would happen if address 6 held 33 (the code of `!`)? Explain using the program.
::: solution
(a) The condition `memory[0] != 0` is false straight away, so the loop body never runs and the program prints an empty line.

(b) The loop would read `H`, `e`, `l`, `l`, `o`, `!` from addresses 1 to 6, then `W` (87) from address 7, then try address 8. The list has only 8 locations (addresses 0 to 7), so Python stops with

```text
IndexError: list index out of range
```

The 0 at the end of the text is what stops the loop; without it, the program runs past the end of the text into whatever comes next. In a real computer there is no "index out of range" check, and the program would go on reading other data in memory, which is a source of serious bugs and security holes.
:::
:::
