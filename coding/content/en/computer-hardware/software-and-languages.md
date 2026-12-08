Here is the same small job written three ways. In Python:

```python
c = a + b
```

In assembly language, for the tiny computer of [[computer-hardware/fetch-decode-execute]]:

```text
LDR R0, 20
LDR R1, 21
ADD R0, R0, R1
STR R0, 22
```

And the first of those instructions as the CPU actually sees it, in machine code:

```text
0001000000010100
```

All three do the same thing: add two numbers and keep the answer. The first is easy for people to read and write, and means nothing at all to a CPU. The last is the only thing a CPU can carry out, and is almost impossible for people to work with. Somewhere in between, something has to translate.

This chapter is about software: the programs that run on the hardware of the earlier chapters. We start by sorting software into kinds — the operating system and utilities that look after the computer, and the applications that do jobs for us. Then we look at programming languages, from machine code up to high-level languages like Python, and at the three kinds of **translator** — assemblers, compilers and interpreters — that turn programs into something the CPU can run. By the end you will understand what really happens when you press "Run" in a Python editor, and why some error messages appear before your program even starts.

## Kinds of software {#sec-kinds}

**Hardware** is the physical parts of a computer, the parts you could touch. **Software** is the programs that run on it, and the data they use. Software comes in two broad kinds.

::: definition System software and application software {#def-software-kinds}
**System software** runs and looks after the computer itself. It includes the **operating system**, **device drivers**, **utility programs** and the **translators** that turn programs into machine code.

**Application software** (an **app**) does a job for the user: writing, drawing, browsing the web, playing a game, editing video, sending messages.
:::

The operating system was the subject of [[computer-hardware/operating-systems]]. The others deserve a word.

::: definition Utility software {#def-utility}
A **utility** is a small piece of system software that does one job of looking after the computer. Common utilities include:

- **backup** software, which copies files to another drive or to the cloud on a schedule;
- **compression** software, which makes files smaller to save space or to send them faster (for example, making a `.zip` file);
- **anti-malware** software, which checks files and programs for known harmful software and blocks it;
- **disk defragmentation** software, which rearranges the pieces of files on a *hard disk* so that each file's pieces sit together and can be read without the head jumping about (not needed for SSDs, which have no head);
- **encryption** software, which scrambles files so that only someone with the right key can read them.
:::

The line between kinds is not always sharp — many operating systems include backup and anti-malware tools — but the question to ask is: *is this program for looking after the computer, or for doing the user's own task?*

::: example Sorting software {#ex-sort-software}
Say whether each is an operating system, a utility, a translator or an application: (a) a photo editor; (b) Android; (c) a program that zips a folder of files; (d) the Python interpreter; (e) a web browser; (f) a scheduled nightly backup.
::: solution
(a) application; (b) operating system; (c) utility (compression); (d) translator — it is system software that runs Python programs; (e) application; (f) utility (backup).

A web browser is an application even though it is used for almost everything, because its job is the user's task of viewing web pages, not looking after the computer.
:::
:::

## Machine code and assembly language {#sec-low}

A CPU can only carry out instructions from its own **instruction set**, written as binary numbers.

::: definition Machine code {#def-machine-code}
**Machine code** is a program written as the binary instructions that a particular CPU can carry out directly. Each instruction is a binary number containing an **opcode** (what to do) and **operands** (what to do it to), as in [[computer-hardware/fetch-decode-execute#def-opcode]]. Different families of processors have different instruction sets, so machine code written for one family will not run on another.
:::

Let us invent a precise format for the tiny computer. Each instruction is 16 bits: the first 4 bits are the opcode, the next 4 the register number, and the last 8 a memory address. The opcode of `LDR` is $0001$ and that of `STR` is $0010$. (The Computer Architecture course uses the same format in [[computer-architecture/assembly-language]].)

::: example Encoding an instruction {#ex-encode}
Write `LDR R1, 20` as a 16-bit machine-code instruction. What is it in denary?
::: solution
- opcode `LDR`: $0001$
- register R1: $0001$
- address 20 in 8 bits: $20 = 16 + 4$, so $00010100$

Putting the three parts side by side gives

$$
0001\;0001\;00010100
$$

In denary that is $4096 + 256 + 16 + 4 = 4372$; Python agrees: `0b0001000100010100` gives `4372`. So to the CPU, "load register 1 from address 20" is just the number 4372 stored in memory. The first line of machine code at the top of this chapter, $0001\,0000\,00010100$, is `LDR R0, 20`.
:::
:::

::: widget binary
bits: 16
value: 4372
caption: The instruction `LDR R1, 20` as a 16-bit number. The leftmost four bits are the opcode (0001, load), the next four the register (0001, R1) and the rightmost eight the address (00010100, 20). Flip the bit worth 1 to change the address to 21. Which single bit would you flip to change the register to R0? Which two to turn the opcode into 0010, store?
:::

Writing whole programs like this is slow and very error-prone: one wrong bit gives a different instruction. So programmers soon gave each opcode a short memorable name, a **mnemonic** such as `LDR`, `ADD` or `B`.

::: definition Assembly language and assembler {#def-assembly}
**Assembly language** writes each machine-code instruction as a line of text, with a mnemonic for the opcode and readable operands, such as `LDR R1, 20`. Each line of assembly language stands for exactly one machine-code instruction. A program called an **assembler** translates assembly language into machine code.
:::

Machine code and assembly language are called **low-level languages**, because they are close to the hardware: every instruction is something the CPU does directly, and the programmer must think about registers and memory addresses.

## High-level languages {#sec-high}

::: definition High-level language {#def-high-level}
A **high-level language** — such as Python, Java, JavaScript, C++ or Scratch — is designed to be easy for people to read and write. It uses words and symbols close to English and mathematics, such as `if`, `while`, `print` and `+`, and lets programmers work with variables, lists and functions without thinking about registers or memory addresses. One line of a high-level language usually becomes many machine-code instructions, and the same program can be translated to run on many different kinds of processor.
:::

| | high-level language | low-level language |
|---|---|---|
| examples | Python, Java, C++, Scratch | machine code, assembly language |
| easy for people to read and write? | yes | no |
| one line becomes | many machine instructions | exactly one machine instruction (assembly) |
| works with | variables, lists, functions | registers, memory addresses |
| runs on | any processor with a translator for it | one family of processors only |
| used for | almost all programs | small, very fast or hardware-specific code (device drivers, start-up firmware, parts of embedded systems) |

::: warning "High-level" does not mean "harder"
The *level* is about distance from the hardware, not difficulty. High-level languages are far *easier* to use: they do much of the work for you. Low-level languages give exact control over the hardware, which is why they are still used where every byte and every nanosecond counts, such as in a tiny embedded system ([[computer-hardware/embedded-systems]]) or the start-up code of a computer — but they make programs longer, slower to write and harder to check.
:::

::: example One line, many instructions {#ex-one-line}
How many instructions of our tiny computer are needed for the Python line `d = a + b + c`, if `a`, `b`, `c` and `d` are kept at addresses 20, 21, 22 and 23?
::: solution
```text
LDR R0, 20        R0 = a
LDR R1, 21        R1 = b
ADD R0, R0, R1    R0 = a + b
LDR R1, 22        R1 = c (R1 can be reused: b is no longer needed)
ADD R0, R0, R1    R0 = a + b + c
STR R0, 23        d = R0
```

Six instructions for one line of Python. A line such as `print(d)` becomes thousands, because displaying a number means converting it to characters and drawing them on the screen. This is the great advantage of high-level languages: the programmer writes one line, and the translator produces all those instructions correctly every time.
:::
:::

::: quiz
Which of these are true of assembly language? Choose all that apply.
- [x] Each line translates into one machine-code instruction.
- [ ] A program written in it runs on any processor.
- [x] It is translated by an assembler.
- [ ] It is a high-level language.
::: solution
Assembly language is low-level: each line is one machine instruction written with a mnemonic, and an assembler translates it. Because it uses one processor family's instruction set, a program in it runs only on that family.
:::
:::

## Translators {#sec-translators}

::: definition Translator {#def-translator}
A **translator** is a program that turns a program written in one language into a form the computer can run. There are three kinds: an **assembler** translates assembly language into machine code; a **compiler** translates a whole high-level program into machine code before it runs; an **interpreter** translates and runs a high-level program one statement at a time.
:::

### Compilers

A **compiler** reads the whole program and translates it, all at once, into a machine-code file called an **executable**. The executable can then be run again and again, without the compiler and without the original program (the **source code**). If the compiler finds errors, it reports them all and produces no executable, so nothing runs until every error is fixed.

::: example Compiling a C++ program {#ex-compile}
Here is a small program in C++, a high-level language that is normally compiled:

```cpp
#include <iostream>

int main() {
    int score = 10;
    std::cout << "Score: " << score * 2 << "\n";
    return 0;
}
```

What happens in this terminal session?

```console
$ g++ hello.cpp -o hello
$ ./hello
Score: 20
```

::: solution
The first command runs the compiler, `g++`, on the source file `hello.cpp`, and `-o hello` asks it to call the executable `hello`. The compiler prints nothing: no news is good news. The file `hello` now holds machine code for this computer's processor. The second command runs that executable, which prints `Score: 20`.

To run the program again tomorrow, we type only `./hello`; the compiler is not needed again. But to run it on a computer with a different kind of processor — say, a phone instead of a laptop — we would have to compile the source code again for that processor.
:::
:::

### Interpreters

An **interpreter** does not produce an executable. It reads the program one statement at a time, works out what it means and carries it out straight away, then moves on to the next. If it meets an error, it stops at that point — after running everything before it.

::: widget tracer
code: print("Start") | score = 10 | print(score * 2) | print(scroe) | print("End")
caption: An interpreter's view of a program: one statement at a time. Step through. The first three lines run and print their output before the interpreter reaches the misspelt name `scroe` on line 4, where it stops with a NameError. The last line never runs. A compiler would have refused to produce any program at all.
:::

| | compiler | interpreter |
|---|---|---|
| translates | the whole program, before it runs | one statement at a time, while it runs |
| produces | an executable machine-code file | no separate file |
| errors | all reported before the program runs | program stops when it reaches an error |
| speed of the finished program | fast: translation already done | slower: translating while running |
| to run the program you need | only the executable | the interpreter and the source code |
| good for | finished programs to give to others | learning, testing and changing programs quickly |

A compiled executable also hides the source code: people can run the program without seeing how it was written, which is one reason companies sell compiled software. An interpreter makes it easy to try a change and run it again at once, which is why beginners' languages and tools often use one.

### What happens when you run Python?

Python is usually described as an interpreted language, but the full story is a mixture. When you run a Python program, Python first **compiles** the whole file into a simpler code called **bytecode**, checking that every line is written correctly; then its interpreter runs the bytecode one instruction at a time. So there are two kinds of error, found at different moments.

::: example Two kinds of error {#ex-two-errors}
Compare what happens when Python runs these two programs. The first misspells a variable on line 4; the second forgets a closing bracket on line 4.

```python
print("Start")
score = 10
print(score * 2)
print(scroe)
print("End")
```

```python
print("Start")
score = 10
print(score * 2)
print("End"
```

::: solution
The first program prints

```text
Start
20
```

and then stops with an error report ending

```text
NameError: name 'scroe' is not defined. Did you mean: 'score'?
```

Lines 1 to 3 ran; the error was only discovered when the interpreter reached line 4.

The second program prints **nothing at all** — not even `Start` — and reports

```text
SyntaxError: '(' was never closed
```

The missing bracket breaks the *grammar* of the program, so the compiling step that happens before anything runs cannot make sense of the file. (The exact wording of error messages depends on the version of Python; these are from Python 3.14. Above the last line Python also shows the file name and the line number.)

So Python behaves like a compiler for **syntax errors**, which are found before the program starts, and like an interpreter for **run-time errors**, which are found when the line is reached. [[python-1/finding-errors]] has much more on both kinds.
:::
:::

Many modern languages mix the two approaches in similar ways; [[computer-architecture/translators-and-compilers]] at stage 4 looks inside compilers, bytecode and virtual machines.

::: quiz
A games company wants its new game to run as fast as possible on players' consoles, and does not want players to see its source code. Which should it use?
- [x] a compiler, and send players the executable
- [ ] an interpreter, and send players the source code
- [ ] an assembler for the whole game
- [ ] no translator: consoles can run high-level languages directly
::: solution
A compiled executable runs fast, because translation happened in advance, and it does not include the source code. An interpreter would need the source code on every console and run more slowly. Writing a whole game in assembly language would take far too long (though small, speed-critical parts are sometimes written that way). No CPU runs a high-level language directly.
:::
:::

::: history
In the early 1950s programs were written in machine code or in early assembly languages. **Grace Hopper** believed that computers should do the work of translation, and in 1952 she and her team produced the **A-0** system, one of the first compilers. In 1957 a team at IBM led by **John Backus** released **FORTRAN**, the first widely used high-level language, whose compiler produced machine code almost as fast as an expert's — the result that convinced programmers that high-level languages could be practical. **BASIC** (1964) was designed at Dartmouth College so that students could program; on the home computers of the late 1970s and 1980s it usually ran with an interpreter built into ROM. **Python** was first released by **Guido van Rossum** in 1991.
:::

## Where this leads

[[computer-hardware/embedded-systems]] looks at programs that live in ROM inside everyday devices. At stage 4, [[computer-architecture/assembly-language]] teaches you to write and trace programs in this assembly language, and [[computer-architecture/translators-and-compilers]] follows a statement through every stage of a compiler. The [[python-1]] and [[python-2]] courses are where you write high-level programs yourself.

:::summary
- **System software** (operating system, drivers, utilities, translators) runs and looks after the computer; **application software** does tasks for the user.
- **Utilities** do one maintenance job each: backup, compression, anti-malware, defragmentation, encryption.
- **Machine code** is binary instructions (opcode + operands) for one processor family. **Assembly language** writes each instruction with a mnemonic; an **assembler** translates it. Both are **low-level**.
- **High-level languages** are close to English and maths; one line becomes many machine instructions, and programs can be translated for many processors.
- A **compiler** translates the whole program in advance into an **executable**: fast to run, reports all errors first, no source code needed to run it.
- An **interpreter** translates and runs one statement at a time: easy to test and change, stops at the first error it reaches, slower, needs the interpreter.
- Python compiles to bytecode first (finding **syntax errors** before anything runs) and then interprets it (finding **run-time errors** when they are reached).
:::

## Exercises

::: exercise What kind of software? {level=1}
Say whether each is system software or application software: (a) a printer driver; (b) a music streaming app; (c) an anti-malware scanner; (d) a spreadsheet program; (e) a compiler.
::: solution
(a) system (driver); (b) application; (c) system (utility); (d) application; (e) system (translator).
:::
:::

::: exercise High or low? {level=1}
Say whether each statement describes high-level languages or low-level languages: (a) the programmer must think about registers; (b) one line can become hundreds of machine instructions; (c) the same program can run on many processors once translated; (d) each instruction is one thing the CPU does directly.
::: solution
(a) low-level; (b) high-level; (c) high-level; (d) low-level.
:::
:::

::: exercise Which translator? {level=1}
Which kind of translator — assembler, compiler or interpreter — fits each description? (a) Turns `LDR R0, 20` into binary. (b) Runs a program line by line, stopping at the first error it reaches. (c) Produces an executable file that can be run without the source code.
::: solution
(a) assembler; (b) interpreter; (c) compiler.
:::
:::

::: exercise Encoding a store {level=2 check="8734"}
Using the 16-bit format of [[#ex-encode]] (4-bit opcode, 4-bit register, 8-bit address; `STR` has opcode $0010$), write `STR R2, 30` in binary, and give its value in denary. (Enter the denary value.)
::: solution
Opcode $0010$, register $0010$, address $30 = 16 + 8 + 4 + 2 = 00011110$. Together: $0010\,0010\,00011110$. In denary, $8192 + 512 + 16 + 8 + 4 + 2 = 8734$. In Python, `0b0010001000011110` gives `8734`.
:::
:::

::: exercise Predict the output {level=2}
What does this program print when Python runs it, and why does it stop where it does?

```python
total = 0
print("Adding...")
total = total + 5
print(total)
print(totl + 1)
print("Done")
```
::: solution
```text
Adding...
5
```

followed by an error report ending `NameError: name 'totl' is not defined. Did you mean: 'total'?`. The program has no syntax errors, so Python starts running it; lines 1 to 4 run normally, and the misspelt name is only discovered when line 5 is reached. `Done` is never printed.
:::
:::

::: exercise Why compile? {level=2}
Give two reasons why a company selling a photo-editing app would compile it rather than send customers the source code to run with an interpreter, and one disadvantage of doing so.
::: solution
Reasons: the compiled executable runs faster, because the translation is already done, which matters for heavy work on large photos; customers do not need to install a translator; and the source code stays private, so competitors cannot easily copy it. Disadvantage: the app must be compiled separately for each kind of processor and operating system it is sold for, and every change, however small, means compiling and sending out a new executable.
:::
:::

::: exercise Counting instructions {level=3 check="6"}
In the style of [[#ex-one-line]], write the Python line `total = x + y - z` for the tiny computer, assuming a `SUB` instruction that works like `ADD`, with `x`, `y`, `z` and `total` at addresses 30, 31, 32 and 33. How many instructions are needed? (Enter the number.)
::: solution
```text
LDR R0, 30        R0 = x
LDR R1, 31        R1 = y
ADD R0, R0, R1    R0 = x + y
LDR R1, 32        R1 = z
SUB R0, R0, R1    R0 = x + y - z
STR R0, 33        total = R0
```

**6** instructions. (Using a third register, `LDR R2, 32` instead of reusing R1, would also be correct and still needs 6.)
:::
:::

::: exercise Before or during? {level=3}
A student's Python program has 30 lines. When it is run, nothing at all is printed, and Python reports an error on line 25. A friend's program also has an error on line 25, but it prints several lines of output before stopping. Explain what kind of error each probably has, and what this tells you about how Python runs programs.
::: solution
The first program most likely has a **syntax error** on line 25, such as a missing bracket or colon. Python compiles the whole file to bytecode before running any of it, and the compiling step cannot make sense of the file, so nothing runs — not even the 24 correct lines before it.

The friend's program has correct grammar, so it starts running, and the error is a **run-time error** on line 25 — such as a misspelt variable name, dividing by zero, or using an index past the end of a list — found only when that line is reached, after the earlier lines have printed their output.

So Python works in two stages: it compiles the whole program first, like a compiler (catching syntax errors), and then interprets the bytecode one instruction at a time, like an interpreter (catching run-time errors as they happen).
:::
:::
