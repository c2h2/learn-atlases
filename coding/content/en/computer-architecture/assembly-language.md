In [[computer-architecture/processor-architecture]] we watched a processor fetch the instruction `LDR R0, 10` and carry it out. But a processor does not read text: in its memory, that instruction is a pattern of bits such as `0001000000001010`. Programs for the first computers were written exactly like that, as long columns of binary or octal numbers, and a single wrong digit could make a program do something completely different. **Assembly language** replaced the numbers with short words — `LDR` for "load register", `ADD`, `CMP`, `B` for "branch" — and a program called an **assembler** translated the words back into numbers.

Assembly language is the lowest level at which people normally program. Each line is one machine instruction; there are no `if` statements, no `while` loops, no variables with names, no functions — only registers, memory addresses, arithmetic, comparisons and jumps. That makes it hard work, and it is why almost nobody writes large programs in it today. But it is also why it is worth learning: when you have written a loop in assembly language, you know what every `while` loop in Python turns into, and why some programs are fast and others slow.

This chapter uses the small instruction set of the AQA A level specification, which is modelled on the ARM processors in most phones. Every program has been run on a simulator; you can check your own programs the same way, with any AQA-style simulator, or by tracing them by hand.

## Machine code and assembly language

::: definition Machine code and assembly language {#def-machine-code}
**Machine code** is a program as the processor stores and runs it: a sequence of binary instructions. Each instruction consists of an **opcode**, which says which operation to perform, and usually one or more **operands**, which say what to perform it on (a register, a memory address or a number). **Assembly language** writes each machine instruction as a line of text with a **mnemonic** for the opcode (such as `ADD`) and readable operands (such as `R1, R2, #5`). An **assembler** translates assembly language into machine code; each line becomes one machine instruction.
:::

Machine code and assembly language are both **low-level** languages: they are specific to one family of processors, and each statement corresponds to one operation of the hardware. A program in assembly language for an ARM processor will not run on an Intel processor, which has different instructions.

### Instruction formats

How an instruction is laid out in bits is called its **instruction format**. Real formats are complicated, but the idea can be seen in a simple one.

::: example Encoding an instruction {#ex-encoding}
A teaching processor uses 16-bit instructions: a 4-bit opcode, then a 4-bit register number, then an 8-bit memory address. The opcode of `LDR` is $0001$ and that of `STR` is $0010$. Encode `LDR R0, 100` in binary and hexadecimal. How many different opcodes and how many memory addresses can this format describe?
::: solution
- opcode `LDR`: $0001$
- register R0: $0000$
- address $100 = 64_{16} = 0110\,0100_2$

So the instruction is $0001\,0000\,0110\,0100_2 = 1064_{16}$. Each group of four bits is one hexadecimal digit, which is why machine code is usually written in hex ([[data-representation/hexadecimal]]).

With 4 bits for the opcode there can be at most $2^4 = 16$ different operations; with 8 bits for the address, only $2^8 = 256$ addresses, $0$ to $255$, can be reached directly. Every instruction format is a trade-off between the number of operations, the number of registers and the range of addresses that fit in one word.
:::
:::

::: widget binary
bits: 16
value: 4196
hex: true
caption: The instruction `LDR R0, 100` as a 16-bit word in the format of the example, shown as $1064_{16}$ (denary 4196). The top four bits are the opcode, the next four the register, and the low eight the address. Flip bit 9 (worth 512) to make the register field $0010$: the instruction becomes `LDR R2, 100`. Which two bits must change to turn it into `STR R0, 100` (opcode $0010$)?
:::

## The instruction set

The table below lists the AQA assembly language instructions. `Rd` and `Rn` are registers (R0 to R12). `<memory ref>` is a memory address, such as `100`. `<operand2>` is either a number written with a hash, such as `#5`, or a register, such as `R3`.

| instruction | meaning |
|---|---|
| `LDR Rd, <memory ref>` | load the value stored at the memory address into register Rd |
| `STR Rd, <memory ref>` | store the value in register Rd at the memory address |
| `ADD Rd, Rn, <operand2>` | Rd ← Rn + operand2 |
| `SUB Rd, Rn, <operand2>` | Rd ← Rn − operand2 |
| `MOV Rd, <operand2>` | Rd ← operand2 |
| `CMP Rn, <operand2>` | compare Rn with operand2, setting the status flags for the next branch |
| `B <label>` | branch: always continue from the instruction at the label |
| `B<condition> <label>` | branch only if the last comparison found the condition: `BEQ` equal, `BNE` not equal, `BGT` greater than, `BLT` less than |
| `AND Rd, Rn, <operand2>` | bitwise AND |
| `ORR Rd, Rn, <operand2>` | bitwise OR |
| `EOR Rd, Rn, <operand2>` | bitwise exclusive OR (XOR) |
| `MVN Rd, <operand2>` | bitwise NOT: Rd ← every bit of operand2 inverted |
| `LSL Rd, Rn, <operand2>` | logical shift left: Rd ← Rn shifted left by operand2 places |
| `LSR Rd, Rn, <operand2>` | logical shift right: Rd ← Rn shifted right by operand2 places |
| `HALT` | stop the program |

A **label** is a name followed by a colon at the start of a line, such as `loop:`; it stands for the address of the instruction on that line, so branches can say `B loop` instead of a number. Comments start with `//` in this chapter. Notice what is missing: there is no multiply, no divide, and no instruction that reads from the keyboard. Everything else must be built from these few instructions.

### Addressing modes

The operand of an instruction can be interpreted in several ways, called **addressing modes**.

::: definition Addressing modes {#def-addressing}
- **Immediate addressing**: the operand *is* the value to use. In AQA assembly it is written with a hash: `MOV R1, #25` puts the number $25$ into R1.
- **Direct addressing**: the operand is the *address* of the value in memory. `LDR R1, 25` puts into R1 whatever is stored at address $25$.
- **Register addressing**: the operand is a register, whose contents are used: `ADD R1, R1, R2`.
- **Indirect addressing**: the operand gives a location that holds the *address* of the value — one more step of looking up.
- **Indexed addressing**: the address used is the operand plus the contents of an **index register**, so the same instruction can reach successive elements of an array as the index register increases.
:::

The AQA instruction set uses immediate, direct and register addressing. Indirect and indexed addressing are needed for arrays and pointers, and every real processor has them; ARM, for example, writes `LDR R1, [R2]` for "load from the address held in R2". We use that notation once, clearly marked, in [[#ex-array]].

::: warning The hash makes all the difference
`MOV R0, #100` puts the number $100$ in R0. `LDR R0, 100` puts in R0 *whatever is stored at address 100*, which might be anything. Forgetting the hash, or adding one where it does not belong, is the most common error in assembly programs, and the assembler often cannot catch it because both versions are legal instructions. Read every operand and ask: "Do I mean this number, or the contents of this address?"
:::

::: quiz
Address 50 holds the value 7. After `MOV R0, #50` and `LDR R1, 50`, what do R0 and R1 hold?
- [ ] R0 = 7, R1 = 7
- [x] R0 = 50, R1 = 7
- [ ] R0 = 50, R1 = 50
- [ ] R0 = 7, R1 = 50
::: solution
`MOV R0, #50` uses immediate addressing, so R0 receives the number $50$. `LDR R1, 50` uses direct addressing, so R1 receives the contents of address 50, which is $7$.
:::
:::

## Straight-line programs

The simplest programs run from top to bottom. In this chapter the data is kept at addresses from 100 upwards, well away from the instructions at the start of memory.

::: example Adding two numbers {#ex-add}
Addresses 100 and 101 hold two numbers. Write a program that stores their sum at address 102, and trace it with 25 and 17.
::: solution
```text
LDR R0, 100       // R0 = first number
LDR R1, 101       // R1 = second number
ADD R2, R0, R1    // R2 = R0 + R1
STR R2, 102       // store the sum
HALT
```

| instruction | R0 | R1 | R2 | address 102 |
|---|---|---|---|---|
| `LDR R0, 100` | 25 | | | |
| `LDR R1, 101` | 25 | 17 | | |
| `ADD R2, R0, R1` | 25 | 17 | 42 | |
| `STR R2, 102` | 25 | 17 | 42 | 42 |

The sum, $42$, is at address 102. The same job in Python is the single line `c = a + b`; in assembly language the loads and the store, which Python does silently, have to be written out. Arithmetic happens only in registers: there is no instruction that adds two memory locations directly — this is a RISC-style instruction set ([[computer-architecture/processor-architecture#def-risc-cisc]]).
:::
:::

### Shifts and bitwise instructions

Shifting a binary number one place left doubles it, as long as no 1 bit falls off the end; shifting right halves it, rounding down ([[data-representation/binary-arithmetic]]). Shifts are much faster than multiplication on simple processors, so compilers use them whenever they can.

::: example Multiplying by 10 with shifts {#ex-times10}
Write a program that multiplies the number at address 100 by 10 without a multiply instruction, and stores the result at address 101.
::: solution
$10x = 8x + 2x$, and $8x$ is $x$ shifted left 3 places, $2x$ is $x$ shifted left 1 place.

```text
LDR R0, 100       // R0 = x
LSL R1, R0, #3    // R1 = 8x
LSL R2, R0, #1    // R2 = 2x
ADD R3, R1, R2    // R3 = 10x
STR R3, 101
HALT
```

With $x = 13 = 1101_2$: R1 $= 1101000_2 = 104$, R2 $= 11010_2 = 26$, and R3 $= 130$, which is stored at address 101.
:::
:::

The bitwise instructions act on each bit separately, like a row of logic gates. A useful pattern is the **mask**: `AND R1, R0, #1` keeps only the last bit of R0 (because $x \cdot 1 = x$ and $x \cdot 0 = 0$), so R1 is $1$ if R0 is odd and $0$ if it is even. Similarly `ORR` with a mask sets chosen bits to 1, and `EOR` with a mask flips them.

::: widget binary
bits: 8
value: 13
hex: false
shifts: true
caption: The number 13 in an 8-bit register. Press Shift left three times and watch it become 104, as `LSL R1, R0, #3` does; then shift right and watch it halve. Shift left once more after 104 and a 1 bit falls off the top: shifts multiply correctly only while nothing is lost.
:::

## Selection: comparing and branching

The processor runs instructions in order unless a **branch** changes the program counter. A comparison `CMP Rn, <operand2>` subtracts the operand from Rn without storing the result, and sets flags in the status register — is the result zero, negative, did it overflow? A conditional branch then looks at those flags. Together they give the effect of an `if` statement.

::: definition Status flags {#def-flags}
The **status register** holds single-bit **flags** describing the result of the last comparison or arithmetic operation. On ARM-style processors the main ones are

- **Z** (zero): the result was $0$;
- **N** (negative): the result was negative (its top bit, the two's-complement sign bit, is $1$);
- **C** (carry): an unsigned addition carried out of the top bit (or a subtraction did not need to borrow);
- **V** (overflow): a signed result did not fit, so its sign is wrong.

`CMP Rn, x` computes $\text{Rn} - x$, sets the flags and throws the difference away. Then `BEQ` branches if Z $= 1$ (the difference was zero, so the values were equal), `BNE` if Z $= 0$, `BLT` if N $\ne$ V (the true difference was negative), and `BGT` if Z $= 0$ and N $=$ V (the true difference was positive).
:::

Why N $\ne$ V rather than just N $= 1$? Because the subtraction can overflow. In 8-bit registers, comparing $100$ with $-100$ computes $100 - (-100) = 200$, which does not fit in the range $-128$ to $127$ and comes out as $-56$, with N $= 1$; but V $= 1$ too, and N $\ne$ V is false, so `BLT` correctly does *not* branch. The flags are exactly the carry and overflow signals of the adder–subtractor of [[computer-architecture/adders-and-flip-flops#ex-subtract]], saved for the next instruction. You will not usually need this level of detail, but it explains why a branch can only test the *last* comparison: the next `CMP` or arithmetic instruction overwrites the flags.

::: example The larger of two numbers {#ex-max}
Write a program that stores the larger of the numbers at addresses 100 and 101 in address 102. Trace it with the values 14 and 23.
::: solution
```text
       LDR R0, 100
       LDR R1, 101
       CMP R0, R1        // compare first with second
       BGT first         // if first > second, go to first
       STR R1, 102       // otherwise store the second
       B done            // and skip over the other branch
first: STR R0, 102
done:  HALT
```

With R0 $= 14$ and R1 $= 23$: `CMP` finds $14 < 23$, so `BGT first` does not branch; the next instruction stores $23$ at address 102, and `B done` jumps over `first:` to `HALT`. Seven instructions are executed. With the values $30$ and $23$ instead, `BGT` branches to `first:`, which stores $30$, and execution falls through to `HALT` — six instructions.

The unconditional `B done` is essential. Without it, after storing the second number the program would fall through into `first:` and overwrite the answer with the first number. This is the assembly-language version of the `else` keyword: the processor has no idea where the "else" part ends unless we jump over the "then" part.
:::
:::

Every `if` statement translates into the same shape.

::: algorithm Translating selection and iteration {#alg-translate}
```text
if A > B:                       CMP RA, RB
    then-part                   BGT then
else:                           else-part
    else-part                   B endif
                         then:  then-part
                         endif: ...

while A < B:             loop:  CMP RA, RB
    body                        BLT body      (or: B<opposite> endwhile)
                                B endwhile
                         body:  body
                                B loop
                         endwhile: ...
```
To exit a loop with a single branch, test the **opposite** condition: `while A < B` becomes "if A is not less than B, leave" — but AQA has no "greater than or equal" branch, so check `BGT` and `BEQ` both, or rearrange the comparison so that one of `BEQ`, `BNE`, `BGT`, `BLT` does the job.
:::

## Iteration: loops

A loop is a backward branch: after the body, `B loop` sends the program counter back to the test.

::: example Multiplication by repeated addition {#ex-multiply}
The AQA instruction set has no multiply instruction. Write a program that multiplies the numbers $a$ at address 100 and $b$ at address 101 (with $b \ge 0$) by adding $a$ to a running total $b$ times, and stores the product at address 102. Trace it for $a = 6$, $b = 7$.
::: solution
```text
      LDR R0, 100     // R0 = a
      LDR R1, 101     // R1 = b, counts down
      MOV R2, #0      // R2 = product so far
loop: CMP R1, #0
      BEQ done        // stop when the counter reaches 0
      ADD R2, R2, R0
      SUB R1, R1, #1
      B loop
done: STR R2, 102
      HALT
```

The trace shows R1 and R2 each time the program reaches the test at `loop:`.

| test number | R1 (counter) | R2 (product) | branch to `done`? |
|---|---|---|---|
| 1 | 7 | 0 | no |
| 2 | 6 | 6 | no |
| 3 | 5 | 12 | no |
| 4 | 4 | 18 | no |
| 5 | 3 | 24 | no |
| 6 | 2 | 30 | no |
| 7 | 1 | 36 | no |
| 8 | 0 | 42 | yes |

At every test, R2 $= a \times (b - \text{R1})$: the product of $a$ with the number of additions done so far. This is the **loop invariant** — at the start it is $6 \times 0 = 0$, and each pass adds $a$ to R2 and subtracts $1$ from R1, keeping it true. When R1 reaches $0$, it says R2 $= a \times b = 42$, which is stored at address 102. The loop body runs $b$ times, so the number of instructions executed grows in proportion to $b$: $42$ instructions here (3 before the loop, 5 per pass, a final `CMP` and `BEQ`, then `STR` and `HALT`).
:::
:::

The same loop in Python is shorter but does exactly the same steps. Step through it and compare the variables with the registers.

::: widget tracer
code: a = 6 | b = 7 | product = 0 | while b != 0: |     product = product + a |     b = b - 1 | print(product)
vars: a; b; product
caption: The multiplication loop in Python. `a`, `b` and `product` play the parts of R0, R1 and R2; the `while` line does the work of `CMP R1, #0` and `BEQ done`, and the end of the indented body is the hidden `B loop`. Count how many times the condition is tested: one more than the number of times the body runs.
:::

::: example Summing 1 to n {#ex-sum}
Write a program that adds up $1 + 2 + \cdots + n$, where $n$ is at address 100, and stores the total at address 101. Trace it for $n = 5$.
::: solution
```text
      LDR R0, 100      // R0 = n
      MOV R1, #0       // R1 = total
      MOV R2, #1       // R2 = i
loop: CMP R2, R0
      BGT done         // leave when i > n
      ADD R1, R1, R2   // total = total + i
      ADD R2, R2, #1   // i = i + 1
      B loop
done: STR R1, 101
      HALT
```

| test number | R2 ($i$) | R1 (total) | $i > n$? |
|---|---|---|---|
| 1 | 1 | 0 | no |
| 2 | 2 | 1 | no |
| 3 | 3 | 3 | no |
| 4 | 4 | 6 | no |
| 5 | 5 | 10 | no |
| 6 | 6 | 15 | yes |

The total $15$ is stored at address 101; check: $1 + 2 + 3 + 4 + 5 = 15$. The loop is the assembly version of `for i in range(1, n + 1): total += i`. Notice the choice of branch: the loop must run while $i \le n$, and AQA has no "less than or equal" branch, so we leave when $i > n$ with `BGT`.
:::
:::

::: example Summing an array with indirect addressing (extension) {#ex-array}
Five numbers are stored at addresses 200 to 204. Using ARM-style register-indirect addressing, `LDR Rd, [Rn]` ("load from the address held in Rn"), which is not part of the AQA set, write a loop that adds them up and stores the total at address 210.
::: solution
```text
      MOV R0, #200     // R0 = address of the current element
      MOV R1, #0       // R1 = total
      MOV R3, #205     // R3 = address just past the last element
loop: CMP R0, R3
      BEQ done
      LDR R2, [R0]     // R2 = the element whose address is in R0
      ADD R1, R1, R2
      ADD R0, R0, #1   // move on to the next address
      B loop
done: STR R1, 210
      HALT
```

With the values $4, 8, 15, 16, 23$, the total stored at address 210 is $66$. The key is that R0 holds an *address*, and it changes each time round: one instruction, `LDR R2, [R0]`, reads a different element on each pass. With only direct addressing, the address is fixed inside the instruction, and a loop over an array would be impossible without the program rewriting its own instructions. A Python list index `xs[i]` compiles to exactly this kind of address calculation.
:::
:::

::: quiz
In the program of [[#ex-sum]], the line `BGT done` is replaced by `BEQ done`. What is stored at address 101 when $n = 5$?
- [ ] 15
- [x] 10
- [ ] 5
- [ ] the program never stops
::: solution
Now the loop stops as soon as $i = n$, *before* adding $n$ to the total. The total reaches $1 + 2 + 3 + 4 = 10$ when $i$ becomes $5$, and then `BEQ` leaves the loop. This is an off-by-one error: the loop runs one time too few.
:::
:::

## Why assembly language still matters

Few people write whole programs in assembly language today, because compilers ([[computer-architecture/translators-and-compilers]]) produce machine code that is as good as most hand-written assembly, and high-level code is far quicker to write, read and fix. But assembly language is still used:

- in the small parts of an operating system that must touch the hardware directly — starting the processor, switching between processes, handling interrupts;
- in tiny embedded systems with very little memory, where every byte and cycle counts;
- for the innermost loops of programs that must be as fast as possible, such as video codecs and cryptography, often using special instructions that compilers do not choose by themselves;
- when reading, not writing: debugging a crash, checking what a compiler has produced, or analysing malware safely in a security lab.

::: history
Kathleen Booth (then Kathleen Britten), working with Andrew Booth on the ARC computers at Birkbeck College, London, is credited with devising one of the first assembly languages, described in their 1947 report *Coding for A.R.C.* In May 1949 the EDSAC at Cambridge ran its first program; its "initial orders", written by David Wheeler, read instructions punched on paper tape as a letter for the operation (such as A for add) followed by an address in denary, and converted them into binary as they were loaded — an assembler in a few dozen instructions. Wheeler also invented the subroutine "jump" that returns to where it was called from, still known in Cambridge as the Wheeler jump.
:::

## Where this leads

Assembly language sits directly above the processor of [[computer-architecture/processor-architecture]]: each line you have written is one fetch–decode–execute cycle. Above it, [[computer-architecture/translators-and-compilers]] shows how an assembler turns labels into addresses in two passes, and how a compiler turns `while` loops into exactly the patterns of [[#alg-translate]]. The way the operating system switches between programs — saving and restoring every register — is described in [[computer-architecture/operating-systems-in-depth]].

::: summary
- Machine code is binary instructions, each an opcode plus operands; assembly language writes them as mnemonics, one line per instruction, and an assembler translates it.
- An instruction format divides a word into fields; with $k$ opcode bits there are at most $2^k$ operations.
- AQA instructions: `LDR`, `STR`, `ADD`, `SUB`, `MOV`, `CMP`, `B`, `BEQ`, `BNE`, `BGT`, `BLT`, `AND`, `ORR`, `EOR`, `MVN`, `LSL`, `LSR`, `HALT`; arithmetic works only on registers.
- Immediate addressing (`#5`) uses the number itself; direct addressing (`5`) uses the contents of address 5; indirect and indexed addressing compute the address at run time and are needed for arrays.
- `CMP` sets the status flags and a conditional branch tests them: this is how `if` is built; `else` needs an unconditional branch over the other part.
- A loop is a test at a label, a body and a `B` back to the label; check the branch condition carefully for off-by-one errors.
:::

## Exercises

::: exercise Immediate or direct? {level=1}
Address 30 holds $8$ and address 8 holds $30$. What does each register hold after these instructions?

```text
MOV R0, #30
LDR R1, 30
LDR R2, 8
ADD R3, R1, #8
```
::: solution
R0 $= 30$ (immediate: the number itself). R1 $= 8$ (the contents of address 30). R2 $= 30$ (the contents of address 8). R3 $= 8 + 8 = 16$ (R1 plus the number 8).
:::
:::

::: exercise Encoding an instruction {level=1}
Using the instruction format of [[#ex-encoding]], encode `STR R3, 200` in binary and in hexadecimal.
::: solution
Opcode `STR` $= 0010$, register $3 = 0011$, address $200 = C8_{16} = 1100\,1000_2$. The instruction is $0010\,0011\,1100\,1000_2 = 23C8_{16}$.
:::
:::

::: exercise Predict the result {level=1 check="11"}
What is stored at address 102 after this program runs, if address 100 holds 20 and address 101 holds 9?

```text
LDR R0, 100
LDR R1, 101
SUB R2, R0, R1
STR R2, 102
HALT
```

(Enter the number.)
::: solution
R0 $= 20$, R1 $= 9$, R2 $= 20 - 9 = 11$, which is stored at address 102.
:::
:::

::: exercise Counting instructions {level=2 check="27"}
How many instructions (including `HALT`) does the multiplication program of [[#ex-multiply]] execute when $a = 9$ and $b = 4$? Find a formula in terms of $b$. (Enter the number for $b = 4$.)
::: solution
Three instructions before the loop; each of the $b$ passes executes `CMP`, `BEQ`, `ADD`, `SUB`, `B` (5 instructions); the final test executes `CMP` and `BEQ` (2); then `STR` and `HALT` (2). Total $3 + 5b + 2 + 2 = 5b + 7$. For $b = 4$: $27$. A simulator confirms 27 instructions and the product $36$. The time grows linearly with $b$ — and multiplying by a large $b$ would be slow, which is why real processors have a hardware multiplier, or why a program would multiply by shifting and adding, as in [[#ex-times10]].
:::
:::

::: exercise Absolute value {level=2}
Write a program that stores the absolute value of the number at address 100 (which may be negative) in address 101. Trace it for $-17$ and for $9$.
::: solution
```text
       LDR R0, 100
       CMP R0, #0
       BGT store         // already positive: store it as it is
       MOV R1, #0
       SUB R0, R1, R0    // R0 = 0 - R0
store: STR R0, 101
       HALT
```

For $-17$: the comparison finds $-17 < 0$, so no branch; R0 becomes $0 - (-17) = 17$, which is stored. For $9$: `BGT` branches straight to `store`, and $9$ is stored. For $0$, no branch is taken and $0 - 0 = 0$ is stored, which is also right. AQA's `SUB` subtracts operand2 *from* Rn, so the zero must be in a register first.
:::
:::

::: exercise Find the bug {level=2}
This program is meant to count down from 5 to 1, storing each value at address 100 in turn, and then stop. It never stops. Find and fix the bug.

```text
      MOV R0, #5
loop: STR R0, 100
      SUB R0, R0, #1
      CMP R0, #0
      BNE loop
      B loop
      HALT
```
::: solution
After the count reaches $0$, `BNE loop` does not branch, but the next line, `B loop`, branches back anyway, unconditionally. Then R0 becomes $-1$, $-2$, … and since it is never $0$ again, `BNE` branches for ever. Delete the line `B loop`: when R0 reaches $0$, execution falls through to `HALT`. (The test at the bottom of the loop makes this a "do … while" loop: the body always runs at least once.)
:::
:::

::: exercise The largest of three {level=3}
Addresses 100, 101 and 102 hold three numbers. Write a program that stores the largest of them in address 103. Trace it for 12, 40, 31.
::: solution
Keep the largest so far in R0, and replace it whenever a larger number is found:

```text
       LDR R0, 100       // largest so far = first number
       LDR R1, 101
       LDR R2, 102
       CMP R1, R0
       BLT skip1         // second is smaller: keep R0
       MOV R0, R1        // otherwise the second is the largest so far
skip1: CMP R2, R0
       BLT skip2
       MOV R0, R2
skip2: STR R0, 103
       HALT
```

Trace: R0 $= 12$; $40 < 12$ is false, so R0 $= 40$; $31 < 40$ is true, so skip; store $40$. Ten instructions are executed. When two numbers are equal, `BLT` does not branch and the `MOV` copies an equal value, which does no harm.
:::
:::

::: exercise Division by repeated subtraction {level=3 check="9"}
Write a program that divides the number at address 100 by the positive number at address 101, storing the quotient at address 102 and the remainder at address 103. What quotient does it store for $47 \div 5$? (Enter the quotient.)
::: solution
Subtract the divisor while what remains is at least as big as the divisor, counting the subtractions:

```text
      LDR R0, 100     // R0 = what is left to divide
      LDR R1, 101     // R1 = divisor
      MOV R2, #0      // R2 = quotient
loop: CMP R0, R1
      BLT done        // stop when what is left < divisor
      SUB R0, R0, R1
      ADD R2, R2, #1
      B loop
done: STR R2, 102
      STR R0, 103
      HALT
```

For $47 \div 5$: R0 goes $47, 42, 37, \ldots, 7, 2$ while R2 counts $0, 1, \ldots, 9$. When R0 $= 2 < 5$, the loop stops. Quotient $9$, remainder $2$: $47 = 9 \times 5 + 2$. The invariant is $47 = \text{R2} \times 5 + \text{R0}$, true at every test. A simulator confirms the results, after 53 instructions.
:::
:::

::: exercise Counting 1 bits {level=3 check="5"}
Write a program that counts how many bits are 1 in the (non-negative) number at address 100, using `AND` and `LSR`, and stores the count at address 101. What does it store for $182 = 10110110_2$? (Enter the count.)
::: solution
Look at the last bit with a mask, add it to the count, shift right, and repeat until the number is $0$:

```text
      LDR R0, 100     // the number
      MOV R1, #0      // count of 1 bits
loop: CMP R0, #0
      BEQ done
      AND R2, R0, #1  // R2 = last bit
      ADD R1, R1, R2
      LSR R0, R0, #1  // drop the last bit
      B loop
done: STR R1, 101
      HALT
```

$10110110_2$ contains five 1 bits, so $5$ is stored. The loop runs once per bit up to the highest 1 bit — eight times for $182$ — because each `LSR` removes one bit and the number reaches $0$ after the top 1 bit has gone.
:::
:::
