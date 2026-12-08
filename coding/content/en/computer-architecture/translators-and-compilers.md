You type `total = total + price * 2` in Python and press Enter. The processor of [[computer-architecture/processor-architecture]] cannot do anything with that text: it understands only binary instructions such as the `LDR`, `ADD` and `STR` of [[computer-architecture/assembly-language]]. Somewhere between your keyboard and the processor, the line must be broken into words, its structure understood, its meaning checked, and a sequence of machine instructions produced that does the same thing. The programs that do this are **translators**, and the most sophisticated of them, the compiler, is one of the great achievements of computer science.

In [[computer-hardware/software-and-languages]] you met high-level and low-level languages and the difference between a compiler and an interpreter. This chapter goes inside them. We compare the three kinds of translator — assemblers, compilers and interpreters — and the hybrids built from them; follow a statement through every stage of compilation, from lexical analysis to code generation, using Python's own tools to look at each stage; and see how bytecode, virtual machines, linkers and libraries turn translated code into a program you can run.

## Three kinds of translator

::: definition Translator {#def-translator}
A **translator** is a program that converts a program written in one language (the **source code**) into a form that a computer can run.

- An **assembler** translates assembly language into machine code. Each assembly instruction becomes one machine instruction.
- A **compiler** translates a whole high-level program into machine code (or into another lower-level language) **before** it runs, producing a separate **object code** or **executable** file. The source code is no longer needed to run the program.
- An **interpreter** reads a high-level program and **carries it out** statement by statement, without producing a separate machine-code program. The source code (and the interpreter) are needed every time the program runs.
:::

The differences matter to everyone who writes or uses software.

| | compiler | interpreter |
|---|---|---|
| when translation happens | once, before the program runs | every time, while the program runs |
| speed of the running program | fast: the processor runs machine code directly | slower: each statement is analysed as it is reached |
| errors reported | all syntax and type errors found before the program runs | an error is found only when its line is reached |
| what is distributed | an executable for one kind of processor and operating system | the source code, which runs anywhere there is an interpreter |
| source code | can be kept secret | must be given out |
| development | edit, compile, run: slower to try a small change | edit and run at once: quick to experiment and debug |

Neither is better in general. Compilers suit finished programs that must run fast — operating systems, games, browsers — and are used for languages such as C, C++, Rust and Go. Interpreters suit quick experiments, teaching and scripts, and running the same code on many kinds of machine.

::: warning "Python is interpreted, so it is never compiled"
Most real language systems are hybrids. The standard Python system, CPython, first **compiles** your program into **bytecode** — instructions for an imaginary processor — and then an interpreter, the Python **virtual machine**, runs the bytecode. You never see the compilation because it happens automatically (Python saves the bytecode of imported modules in `.pyc` files in a `__pycache__` folder). Java compiles to bytecode for the Java Virtual Machine, and JavaScript engines in browsers compile the hottest parts of a program into machine code while it runs. "Compiled" and "interpreted" describe ways of *implementing* a language, not properties of the language itself.
:::

## Assemblers

An assembler's main job is simple: look up each mnemonic in a table of opcodes and encode the operands, as in [[computer-architecture/assembly-language#ex-encoding]]. The interesting problem is **labels**. In a line such as `BGT first`, the label `first` may be defined further down the program, so when the assembler reaches the branch it does not yet know which address `first` stands for — a **forward reference**.

::: algorithm Two-pass assembly {#alg-two-pass}
```text
PASS 1   address ← 0
         for each line of the source:
             if the line starts with a label, add (label, address) to the SYMBOL TABLE
             if the line contains an instruction, address ← address + 1
PASS 2   for each instruction:
             look up the opcode of its mnemonic
             replace each label in its operands by its address from the symbol table
             encode the instruction as machine code
         report an error for any label that is used but not in the symbol table
```
:::

::: example Assembling the larger-of-two program {#ex-assemble}
Build the symbol table for the program of [[computer-architecture/assembly-language#ex-max]], and show what the two branch instructions become.

```text
       LDR R0, 100
       LDR R1, 101
       CMP R0, R1
       BGT first
       STR R1, 102
       B done
first: STR R0, 102
done:  HALT
```
::: solution
**Pass 1** counts instructions from address 0: `LDR` 0, `LDR` 1, `CMP` 2, `BGT` 3, `STR` 4, `B` 5, then the label `first` is met at address 6 and `done` at address 7.

| symbol | address |
|---|---|
| `first` | 6 |
| `done` | 7 |

**Pass 2** replaces the labels: `BGT first` becomes "branch if greater than to address 6", and `B done` becomes "branch to address 7". Every other instruction is encoded directly. With one pass only, the assembler would reach `BGT first` at address 3 before it had seen `first`. (One-pass assemblers exist: they leave a gap, remember where it is, and fill it in when the label is found — which is a second pass in disguise.)
:::
:::

## The stages of compilation

A compiler works in a pipeline of stages, each taking the output of the one before. The front stages analyse the source program; the back stages synthesise the target program.

::: definition Stages of compilation {#def-stages}
1. **Lexical analysis**: the source text is split into **tokens** — keywords, identifiers, numbers, strings, operators and punctuation. Whitespace and comments are discarded, and identifiers are entered in a **symbol table**.
2. **Syntax analysis** (parsing): the sequence of tokens is checked against the **grammar** of the language and organised into a **syntax tree** that shows the structure of each statement. Tokens in an order the grammar does not allow give a **syntax error**.
3. **Semantic analysis**: the tree is checked for meaning: every variable declared before use, types that match (you cannot multiply a string by a list), the right number of arguments to each function. The symbol table is filled in with each identifier's type and scope.
4. **Intermediate code generation and optimisation**: the tree is turned into a simpler, machine-independent form, which is then improved to run faster or use less memory, without changing what it does.
5. **Code generation**: machine code (or assembly language) is produced for the target processor: registers are chosen for values, and each operation becomes one or more instructions.
:::

We follow one statement through all five stages: `total = total + price * 2`.

### Lexical analysis

The **lexer** (lexical analyser) reads characters one at a time and groups them. A letter starts a name, which continues while letters and digits follow; a digit starts a number; `=`, `+` and `*` are operators. The rules for each kind of token are finite state machines like the identifier checker of [[theory-of-computation/finite-state-machines]], or regular expressions.

::: example Python's own lexer {#ex-tokens}
Python's standard library contains its lexer, as the module `tokenize`. Use it to list the tokens of `total = total + price * 2  # add the cost`.
::: solution
```python
import io
import tokenize

line = "total = total + price * 2  # add the cost\n"
for tok in tokenize.generate_tokens(io.StringIO(line).readline):
    print(tokenize.tok_name[tok.type], repr(tok.string))
```

Output:

```text
NAME 'total'
OP '='
NAME 'total'
OP '+'
NAME 'price'
OP '*'
NUMBER '2'
COMMENT '# add the cost'
NEWLINE '\n'
ENDMARKER ''
```

There are seven tokens that matter to the meaning: three names, three operators and a number. The spaces have vanished. Python's `tokenize` keeps the comment as a token because it is also used by tools that reformat code; the compiler itself discards it. From here on, the compiler never looks at characters again — only at tokens.
:::
:::

A lexer is a short program. The one below handles only lower-case names, numbers and one-character operators, which is enough to see the idea.

::: widget tracer
code: text = "x1 = 42 + y" | tokens = [] | word = "" | for ch in text + " ": |     if ch in "abcdefghijklmnopqrstuvwxyz0123456789": |         word = word + ch |     else: |         if word != "": |             tokens.append(word) |             word = "" |         if ch != " ": |             tokens.append(ch) | print(tokens)
vars: ch; word; tokens
caption: A tiny lexer. Letters and digits build up a word; any other character ends the word (adding it to the token list) and, unless it is a space, becomes a token itself. The extra space added to the end makes sure the last word is not forgotten. Step through and watch `word` grow and empty. The program prints `['x1', '=', '42', '+', 'y']`.
:::

### Syntax analysis

The **parser** checks that the tokens form a valid statement and builds a tree showing how they are grouped. The grammar of the language says, for example, that an assignment is a name, `=`, then an expression; that an expression is terms joined by `+` or `-`; and that a term is factors joined by `*` or `/`. Because a term is part of an expression, `*` binds more tightly than `+`, and the tree records the precedence: `price * 2` is grouped first.

::: widget graph
nodes: =@2,0; total (store)@1,1; +@3,1; total (load)@2,2; *@4,2; price@3.5,3; 2@4.5,3
edges: =>total (store); =>+; +>total (load); +>*; *>price; *>2
caption: The abstract syntax tree of `total = total + price * 2`. Each operator is a node whose children are its operands. To evaluate it, work from the leaves up: `price * 2` first, then the addition, then the assignment. The brackets and precedence rules of the source code are gone — the shape of the tree says it all.
:::

Python will show you the tree its own parser builds (the output below is from Python 3.14; the exact format varies slightly between versions):

```python
import ast
tree = ast.parse("total = total + price * 2")
print(ast.dump(tree.body[0], indent=2))
```

Output:

```text
Assign(
  targets=[
    Name(id='total', ctx=Store())],
  value=BinOp(
    left=Name(id='total', ctx=Load()),
    op=Add(),
    right=BinOp(
      left=Name(id='price', ctx=Load()),
      op=Mult(),
      right=Constant(value=2))))
```

`BinOp` is a binary operation; `Store()` and `Load()` record whether a name is being written or read. If the tokens do not fit the grammar — `total = + * price` — the parser stops with a `SyntaxError`, and for a compiled language the program is never run at all.

The grammar itself is usually written in **Backus–Naur form** (BNF), the subject of [[theory-of-computation/grammars-and-bnf]].

### Semantic analysis

A statement can be grammatically perfect and still meaningless, like the English sentence "the colourless idea slept furiously". The semantic analyser walks the tree and checks the rules that a grammar cannot easily express. In a language such as C or Java, `total` and `price` must have been declared, and their types must allow `+` and `*`; the result's type must be one that can be stored in `total`. Errors at this stage are **semantic errors** — "undeclared variable", "incompatible types". Python checks most of these things only when the program runs, which is why `"3" * "4"` gives a `TypeError` at run time rather than an error before the program starts.

### Optimisation

The optimiser rewrites the program so that it does the same thing faster, or in less memory. Some standard techniques:

- **Constant folding**: compute at compile time anything that does not depend on the input. `seconds = 60 * 60 * 24` becomes `seconds = 86400`.
- **Dead code elimination**: remove code that can never run, such as the body of `if False:`, or that computes values never used.
- **Strength reduction**: replace an expensive operation by a cheaper one: multiplication by $2$ becomes a shift left by one place, or an addition.
- **Keeping values in registers**: a variable used many times in a loop is kept in a register instead of being loaded from memory on every pass.
- **Moving code out of loops**: a calculation inside a loop whose result is the same on every pass is done once, before the loop.

::: example Constant folding in Python {#ex-fold}
Use Python's disassembler, `dis`, to look at the bytecode for `seconds = 60 * 60 * 24`. What has the compiler done?
::: solution
```python
import dis
dis.dis(compile("seconds = 60 * 60 * 24", "<example>", "exec"))
```

Output (Python 3.14; other versions print slightly different instructions):

```text
  0           RESUME                   0

  1           LOAD_CONST               2 (86400)
              STORE_NAME               0 (seconds)
              LOAD_CONST               1 (None)
              RETURN_VALUE
```

There is no multiplication in the bytecode: the compiler worked out $60 \times 60 \times 24 = 86\,400$ while compiling, and the program simply loads the constant. The multiplication happens once, at compile time, however many times the line runs. (The last two instructions return `None`, the result of every module.)
:::
:::

### Code generation

Finally, the code generator chooses instructions for the target processor. It decides which values live in which registers, and turns each node of the tree into instructions, working from the leaves up.

::: example From statement to assembly language {#ex-codegen}
Generate AQA assembly language for `total = total + price * 2`, where the compiler has placed `total` at address 100 and `price` at address 101.
::: solution
Walking the tree from the leaves up:

```text
LDR R0, 100       // load total
LDR R1, 101       // load price
LSL R1, R1, #1    // price * 2, as a shift (strength reduction)
ADD R0, R0, R1    // total + price * 2
STR R0, 100       // store the result in total
HALT
```

With `total` $= 10$ and `price` $= 7$, a simulator stores $10 + 14 = 24$ at address 100. Each node of the tree became one instruction, plus the loads and the store that the high-level language did not mention. In a loop, a good compiler would keep `total` in R0 throughout and store it only once, after the loop.

For comparison, CPython's compiler produces bytecode for its virtual machine instead (Python 3.14):

```text
LOAD_NAME                0 (total)
LOAD_NAME                1 (price)
LOAD_SMALL_INT           2
BINARY_OP                5 (*)
BINARY_OP                0 (+)
STORE_NAME               0 (total)
```

The order is the same — operands first, then the operation, leaves before root — but the bytecode works on a **stack** instead of registers: each `LOAD` pushes a value, and each `BINARY_OP` pops two values and pushes the result. Stack-based bytecode is easy to generate and is the same on every processor, which is the point of a virtual machine.
:::
:::

::: quiz
At which stage of compilation would each error be found? (Select the correct pairings.)
- [x] A misspelt keyword such as `whiel x > 0:` — syntax analysis
- [ ] A variable used without being declared (in C) — lexical analysis
- [x] An invalid character such as `@` in the middle of a C expression — lexical analysis
- [ ] Adding a number to a string (in Java) — code generation
::: solution
`whiel` is a perfectly good *name* to the lexer, so it becomes an identifier token; the parser then finds an identifier followed by another identifier `x`, which no grammar rule allows — a syntax error. A character that cannot begin any token is a lexical error. Undeclared variables and type mismatches are semantic errors, found by semantic analysis, before any code is generated.
:::
:::

## Bytecode and virtual machines

::: definition Bytecode and virtual machine {#def-bytecode}
**Bytecode** is a compact, low-level instruction set designed for a **virtual machine** — a program that behaves like a processor — rather than for real hardware. A source program is compiled once to bytecode; the bytecode then runs on any computer that has the virtual machine, which interprets it or translates it to machine code as it runs.
:::

Bytecode combines advantages of both translators. Compiling to bytecode catches syntax errors early and does the slow analysis once; the bytecode is portable — the same Java `.class` file runs on Windows, macOS, Linux and Android — because only the virtual machine has to be written for each processor. The cost is speed: interpreting bytecode is slower than running machine code. Modern virtual machines recover most of that speed with a **just-in-time (JIT) compiler**, which watches which parts of the bytecode run most often and compiles just those parts into machine code while the program is running.

## Linkers, loaders and libraries

Large programs are not compiled in one piece. Each source file is compiled separately into an **object file** of machine code, in which calls to functions in other files — and in **libraries** of ready-made code, such as maths or graphics functions — are left as unresolved references, rather like the labels in pass 1 of an assembler.

- A **linker** combines the object files and the library code they need into a single executable, replacing every reference by a real address.
- A **loader**, part of the operating system, copies the executable into memory when you run it, sets up its pages ([[computer-architecture/operating-systems-in-depth]]), adjusts any addresses that depend on where it was placed, and jumps to its first instruction.

Libraries can be linked in two ways. With **static linking**, the library code is copied into the executable: the program is self-contained, but large, and if a bug is fixed in the library, every program must be linked again. With **dynamic linking**, the executable contains only a reference to a shared library file (a `.dll` on Windows, a `.so` on Linux, a `.dylib` on macOS), which the loader finds and connects when the program starts: programs are smaller, many programs share one copy of the library in memory, and a fixed library benefits them all at once — but the program will not start if the right version of the library is missing.

::: history
Grace Hopper's A-0 system for the UNIVAC I (1952) assembled programs from a library of subroutines, and she called it a "compiler"; she went on to lead the work on FLOW-MATIC, whose English-like statements fed into COBOL. In 1957 a team at IBM led by John Backus delivered the first FORTRAN compiler, which produced machine code so efficient that sceptical programmers accepted that a high-level language need not mean slow programs; Backus later gave his name to Backus–Naur form. Sun Microsystems' Java (1995) made "compile once to bytecode, run anywhere" mainstream, and its virtual machine's just-in-time compiler showed that bytecode could run nearly as fast as compiled code.
:::

## Where this leads

This chapter closes the gap that the course set out to bridge: from the logic gates of [[computer-architecture/boolean-algebra]], through adders, registers and the processor, to assembly language, and now to the translators that turn high-level programs into instructions. The grammars that parsers use are studied in [[theory-of-computation/grammars-and-bnf]], and the finite state machines inside lexers in [[theory-of-computation/finite-state-machines]]. To build a compiler yourself, *The Elements of Computing Systems* (in the course references) takes you from a NAND gate to a working compiler for a small object-oriented language.

::: summary
- An assembler translates assembly language into machine code one instruction for one; a compiler translates a whole high-level program before it runs; an interpreter analyses and executes the program statement by statement each time it runs.
- Compiled programs run faster and keep the source private but must be compiled for each platform; interpreted programs are portable and quick to try out but slower, and report errors only when the line is reached.
- A two-pass assembler builds a symbol table of labels in pass 1 and encodes the instructions in pass 2, which solves forward references.
- Compilation stages: lexical analysis (tokens, symbol table), syntax analysis (grammar, syntax tree), semantic analysis (declarations, types), optimisation (constant folding, dead code, strength reduction) and code generation.
- Bytecode is compiled once and run by a virtual machine on any platform; JIT compilers turn the busiest bytecode into machine code while the program runs. CPython and Java both work this way.
- A linker joins object files and libraries into an executable; a loader places it in memory. Static linking copies library code in; dynamic linking shares one library file among programs.
:::

## Exercises

::: exercise Which translator? {level=1}
Name the kind of translator described: (a) it translates `ADD R1, R1, #1` into a single binary instruction; (b) it produces an executable file from C source code, which can then be run without the source; (c) it runs a program line by line and stops with an error message when it reaches a line it cannot understand.
::: solution
(a) An assembler. (b) A compiler (together with a linker, which produces the final executable). (c) An interpreter.
:::
:::

::: exercise Counting tokens {level=1 check="9"}
How many tokens does a lexer produce for the Python line `if x >= 10: print("big")`, not counting the end-of-line and end-of-file markers? (Enter the number.)
::: solution
`if`, `x`, `>=`, `10`, `:`, `print`, `(`, `"big"`, `)`: **9** tokens. Note that `>=` is a single token, not two, and the whole string `"big"`, quotes included, is one token. Python's `tokenize` module lists exactly these nine, followed by `NEWLINE` and `ENDMARKER`.
:::
:::

::: exercise Compiler or interpreter? {level=1}
Give two advantages of distributing a game as a compiled executable rather than as source code for an interpreter, and one disadvantage.
::: solution
Advantages: the game runs faster, because the processor executes machine code directly with no translation while playing; and the source code stays private, so the game is harder to copy or alter. (Also: players do not need to install an interpreter.) Disadvantage: the executable runs only on the kind of processor and operating system it was compiled for, so separate versions must be compiled for each platform.
:::
:::

::: exercise Which stage? {level=2}
For each problem, say which stage of compilation detects it: (a) `int x = 5 $ 3;` in C, where `$` is not used by the language; (b) `x = (3 + 4;` with a missing bracket; (c) `int x = "hello";` in Java; (d) a statement after `return` that can never run (found but not reported as an error).
::: solution
(a) Lexical analysis: `$` cannot start any C token. (b) Syntax analysis: the tokens are valid but the brackets do not match the grammar. (c) Semantic analysis: the types are incompatible (a string cannot be stored in an `int`). (d) Optimisation: dead code elimination removes the unreachable statement (many compilers also print a warning).
:::
:::

::: exercise Building a symbol table {level=2}
Give the symbol table built by pass 1 of the assembler for the multiplication program of [[computer-architecture/assembly-language#ex-multiply]], with the first instruction at address 0, and say what `B loop` and `BEQ done` become.
::: solution
The instructions are at addresses 0 (`LDR`), 1 (`LDR`), 2 (`MOV`), 3 (`loop: CMP`), 4 (`BEQ`), 5 (`ADD`), 6 (`SUB`), 7 (`B`), 8 (`done: STR`), 9 (`HALT`).

| symbol | address |
|---|---|
| `loop` | 3 |
| `done` | 8 |

`BEQ done` becomes "branch if equal to address 8" and `B loop` becomes "branch to address 3". `done` is a forward reference — it is used at address 4 before it is defined at address 8 — which is why the first pass is needed.
:::
:::

::: exercise Optimise by hand {level=2}
Apply constant folding, strength reduction and moving code out of the loop to this program fragment, and explain each change:

```python
for i in range(n):
    area = 3.14159 * 2 * 2
    total = total + i * 8 + area
```
::: solution
- **Constant folding:** `3.14159 * 2 * 2` is computed at compile time: `12.56636`.
- **Moving code out of the loop:** `area` is the same on every pass, so it is computed once, before the loop.
- **Strength reduction:** `i * 8` becomes a shift left by 3 places, `i << 3`.

```python
area = 12.56636
for i in range(n):
    total = total + (i << 3) + area
```

The result is identical for every `n`, but the loop body does one shift and two additions instead of three multiplications and two additions. (A real optimiser would only do the float folding if it gave exactly the same result as doing the multiplications at run time — which it does here, because multiplying by $2$ is exact in binary floating point.)
:::
:::

::: exercise Generating code for a loop {level=3}
Generate AQA assembly language for the following, with `n` at address 100 and `count` at address 101. Trace it for `n` $= 10$ and give the final values of both.

```python
count = 0
while n > 0:
    n = n - 3
    count = count + 1
```
::: solution
`while n > 0` must leave the loop when $n \le 0$; AQA has no "less than or equal" branch, so we test for equal and for less than separately.

```text
      LDR R0, 100     // R0 = n
      MOV R1, #0      // R1 = count
loop: CMP R0, #0
      BEQ done        // leave if n = 0
      BLT done        // leave if n < 0
      SUB R0, R0, #3
      ADD R1, R1, #1
      B loop
done: STR R0, 100
      STR R1, 101
      HALT
```

Trace: $n = 10, 7, 4, 1, -2$ with `count` $= 0, 1, 2, 3, 4$. At $n = -2$, `BLT` leaves the loop. Final values: `n` $= -2$, `count` $= 4$ (a simulator agrees). Notice that the loop pattern is exactly that of [[computer-architecture/assembly-language#alg-translate]]: this is what a compiler's code generator does for every `while` loop.
:::
:::

::: exercise A lexer that knows numbers {level=3}
Extend the tiny lexer in the tracer figure so that it produces a list of pairs, labelling each token as `"name"` (starts with a letter), `"number"` (all digits) or `"op"` (anything else except spaces). Run it on `"x1 = 42 + y"` and give the output.
::: solution
```python
text = "x1 = 42 + y"
tokens = []
word = ""
for ch in text + " ":
    if ch.isalnum():
        word = word + ch
    else:
        if word != "":
            kind = "number" if word.isdigit() else "name"
            tokens.append((kind, word))
            word = ""
        if ch != " ":
            tokens.append(("op", ch))
print(tokens)
```

Output:

```text
[('name', 'x1'), ('op', '='), ('number', '42'), ('op', '+'), ('name', 'y')]
```

`isalnum()` is true for letters and digits, and `isdigit()` for strings made only of digits. A word that starts with a digit but contains letters, such as `2x`, would be labelled `"name"` here — a real lexer would report an error, which needs one more test (on the first character). This is essentially the identifier-and-number machine of a real lexer, written out by hand.
:::
:::
