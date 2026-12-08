Type `2 + 3 * 4` into Python and it answers `14`, not `20`: it knows that multiplication is done before addition. Type `((2 + 3) * 4` and it refuses, with a `SyntaxError`, because one bracket is never closed. Type `2 + * 3` and it refuses again. Somewhere inside Python there is a precise description of which strings of symbols are legal expressions and how they are grouped — and that description must handle brackets inside brackets inside brackets, as deep as you like.

A regular expression cannot do this. As we will prove at the end of this chapter, no regular expression and no finite state machine can even check that brackets are balanced. What *can* is a **grammar**: a set of rules that says how the pieces of a language are built from smaller pieces, exactly as an English grammar says that a sentence can be a subject followed by a verb phrase. The usual way to write grammars in computing is **Backus–Naur form** (BNF), invented to describe the programming language ALGOL 60 and used ever since in the definitions of programming languages, file formats and internet protocols. This chapter teaches you to read and write BNF, to draw the same rules as syntax diagrams, to derive strings and draw their parse trees, to spot ambiguous grammars, and to turn a grammar into a program that checks and evaluates expressions.

## Production rules and grammars

Here is a grammar for strings of balanced brackets, such as `()`, `(())()` and the empty string. It has one rule with two alternatives:

```text
S → ε
S → ( S ) S
```

Read the second rule as "a balanced string can be an opening bracket, a balanced string, a closing bracket, and then another balanced string". The first rule says the empty string is balanced. The symbol $S$ is not part of the strings we are describing — it is a placeholder that must eventually be replaced. The brackets are the real characters.

::: definition Grammar {#def-grammar}
A **grammar** consists of

1. a finite set of **terminal symbols** — the characters (or words) that appear in the strings of the language;
2. a finite set of **non-terminal symbols** — placeholders for parts of a string, such as $S$ or `<expr>`;
3. a finite set of **production rules**, each saying that a non-terminal may be replaced by a sequence of terminals and non-terminals; and
4. a **start symbol**, one of the non-terminals.

In the grammars of this chapter, the left-hand side of every rule is a single non-terminal; such grammars are called **context-free**, because a non-terminal can be replaced whatever surrounds it.
:::

::: definition Derivation and language {#def-derivation}
A **derivation** starts from the start symbol and repeatedly replaces one non-terminal by the right-hand side of one of its rules, until only terminals remain. Each step is written with $\Rightarrow$. A string of terminals **can be derived** from the grammar if some derivation ends with it, and the **language** of the grammar is the set of all strings that can be derived.
:::

::: example Deriving a balanced string {#ex-derive-brackets}
Derive `(()())` from the grammar $S \to \varepsilon \mid (S)S$.
::: solution
At each step we replace the leftmost $S$ (a **leftmost derivation**):

$$
\begin{aligned}
S &\Rightarrow (S)S && \text{rule 2} \\
  &\Rightarrow ((S)S)S && \text{rule 2 on the first } S \\
  &\Rightarrow (()S)S && \text{rule 1} \\
  &\Rightarrow (()(S)S)S && \text{rule 2} \\
  &\Rightarrow (()()S)S && \text{rule 1} \\
  &\Rightarrow (()())S && \text{rule 1} \\
  &\Rightarrow (()()) && \text{rule 1}
\end{aligned}
$$

Seven steps, ending with only terminals: `(()())` is in the language. Each use of rule 2 produces one matching pair of brackets, so there were three uses of rule 2 for the three pairs, and four uses of rule 1 to remove the remaining $S$'s.
:::
:::

How do we know this grammar produces *exactly* the balanced strings? Two directions. Every derived string is balanced, because each rule-2 step adds an opening bracket and its matching closing bracket together. And every balanced string can be derived: a non-empty balanced string starts with `(`; let `)` be the bracket that matches it; the part in between is balanced and so is the part after, so the string has the form $(A)B$ with $A$ and $B$ balanced and shorter — and by induction on length, $A$ and $B$ can be derived. This kind of argument, induction on the length of the string, is how grammars are proved correct.

## Backus–Naur form

**Backus–Naur form** is a way of writing grammars in plain text. Non-terminals are written as names in angle brackets, such as `<digit>`; `::=` means "can be"; and `|` separates alternatives. Everything else is a terminal.

::: definition Backus–Naur form {#def-bnf}
A grammar in **Backus–Naur form** (BNF) is a list of rules of the form

```text
<name> ::= alternative_1 | alternative_2 | ...
```

where each alternative is a sequence of terminals and non-terminals `<...>`. The first rule's non-terminal is usually the start symbol. A rule may mention its own non-terminal on the right-hand side: it is then **recursive**, and recursion is how BNF describes repetition and nesting.
:::

```text
<digit>   ::= 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
<integer> ::= <digit> | <digit><integer>
```

`<integer>` is recursive: an integer is a digit, or a digit followed by an integer. Following the recursion, `<integer>` can be one digit, two digits, three digits, and so on — BNF has no `*`, so repetition is always written as recursion like this. (Many tools use **extended BNF**, EBNF, which adds `{ ... }` for "repeat zero or more times" and `[ ... ]` for "optional". Anything written in EBNF can be rewritten in plain BNF.)

::: example A BNF grammar for times {#ex-bnf-time}
Write BNF rules for a 24-hour time such as `09:30` or `23:59` (the same language as the regular expression of [[theory-of-computation/regular-expressions#ex-time]]), and show that `19:05` can be derived.
::: solution
```text
<time>   ::= <hours>:<minutes>
<hours>  ::= 0<digit> | 1<digit> | 2<low>
<minutes> ::= <six><digit>
<low>    ::= 0 | 1 | 2 | 3
<six>    ::= 0 | 1 | 2 | 3 | 4 | 5
<digit>  ::= 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
```

Derivation of `19:05`:

$$
\texttt{<time>} \Rightarrow \texttt{<hours>:<minutes>} \Rightarrow \texttt{1<digit>:<minutes>} \Rightarrow \texttt{19:<minutes>} \Rightarrow \texttt{19:<six><digit>} \Rightarrow \texttt{19:0<digit>} \Rightarrow \texttt{19:05}.
$$

This grammar has no recursion, because times have a fixed length. Every regular language has a grammar (a grammar can imitate a finite state machine, one non-terminal per state), but not the other way round — as the next sections show.
:::
:::

::: example Recognising strings from BNF {#ex-bnf-identifier}
Here is a grammar for names in a small programming language:

```text
<name>   ::= <letter> | <name><letter> | <name><digit> | <name>_
<letter> ::= a | b | c | ... | z
<digit>  ::= 0 | 1 | 2 | ... | 9
```

Which of `x`, `x_2`, `_x`, `2x`, `total` are valid `<name>`s? Describe the language in words.
::: solution
The only non-recursive alternative is `<letter>`, so every derivation of a `<name>` begins (at its left end) with a single letter; the recursive alternatives then add letters, digits or underscores on the *right*, one at a time. So a name is a lower-case letter followed by any number of lower-case letters, digits and underscores.

- `x`: valid (a single `<letter>`).
- `x_2`: valid: `<name>` ⇒ `<name><digit>` ⇒ `<name>_<digit>` ⇒ `<letter>_<digit>` ⇒ `x_<digit>` ⇒ `x_2`.
- `_x`: not valid — it starts with an underscore.
- `2x`: not valid — it starts with a digit.
- `total`: valid — a letter followed by four letters.

The rule is **left-recursive** (the `<name>` appears at the left end of its own alternatives), which builds the string from left to right. In regular expression notation the language is `[a-z][a-z0-9_]*`.
:::
:::

### Syntax diagrams

A **syntax diagram** (or railroad diagram) shows the same rules as a picture. Each non-terminal has its own diagram: you enter on the left and leave on the right, following the lines like a train on a track. Terminals are drawn in round boxes, non-terminals in rectangular boxes, and a line that loops back means repetition. The rule for `<name>` looks like this:

```text
<name>:
         ┌────────┐
 ───────▶│ letter │─────●───────────────────────▶  exit
         └────────┘     ▲        │
                        │        ▼
                        │   ┌──────────────────┐
                        │   │ letter, digit    │
                        │   │ or ( _ )         │
                        │   └──────────────────┘
                        │        │
                        └────────┘
```

Read it as: pass through one `letter` and arrive at the junction `●`; from there either leave to the right, or go down round the loop, passing through one `letter`, one `digit` or the terminal `_`, and come back to the junction. You can go round the loop as many times as you like. Syntax diagrams are easier for people to read than BNF, and they were used, for example, in the original descriptions of the language Pascal; BNF is easier for programs to read. They describe the same rules.

::: quiz
Given `<list> ::= <item> | <item> , <list>` and `<item> ::= a | b`, which strings are valid `<list>`s?
- [x] `a`
- [x] `a,b,a`
- [ ] `a,`
- [ ] `,a`
- [ ] the empty string
::: solution
A list is an item, or an item, a comma and a list: so items separated by single commas, with at least one item and no comma at either end. `a` and `a,b,a` are valid. `a,` would need a list after the comma, `,a` does not start with an item, and the empty string has no item at all.
:::
:::

## Parse trees and ambiguity

A derivation shows *that* a string is in a language. A **parse tree** shows *how*: it records which rule built each part of the string.

::: definition Parse tree {#def-parse-tree}
A **parse tree** for a string, according to a grammar, is a tree whose root is the start symbol, whose leaves, read from left to right, spell the string, and in which every internal node is a non-terminal whose children, from left to right, are the right-hand side of one of its rules.
:::

Here is the grammar Python-like languages use for arithmetic, slightly simplified. It has three levels, one for each level of priority.

```text
<expr>   ::= <term> | <expr> + <term>
<term>   ::= <factor> | <term> * <factor>
<factor> ::= <number> | ( <expr> )
<number> ::= <digit> | <digit><number>
```

An expression is a sum of terms; a term is a product of factors; a factor is a number or a whole expression in brackets. The bracket rule is where the nesting comes from: `<factor>` leads back up to `<expr>`, so brackets can sit inside brackets to any depth.

::: example A parse tree for 2 + 3 * 4 {#ex-parse-tree}
Draw the parse tree for `2 + 3 * 4` with this grammar, and explain why it makes Python's answer $14$.
::: solution
The top of the tree must use `<expr> ::= <expr> + <term>`, because a `*` can only be produced inside a `<term>`, and the only way to get a `+` is at the `<expr>` level. So the `+` is the top operation, the left `<expr>` produces `2`, and the right `<term>` produces `3 * 4` using `<term> ::= <term> * <factor>`. (The `<number>` and `<digit>` levels under each `factor` are left out to keep the tree small.)

```text
                 expr
          ┌───────┼────────┐
        expr      +       term
          │           ┌────┼──────┐
        term        term   *    factor
          │           │            │
       factor      factor          4
          │           │
          2           3
```

To evaluate the tree, work from the leaves up (a post-order traversal, as in [[algorithms-2/tree-traversal]]): the right `term` is $3 \times 4 = 12$, and the root is $2 + 12 = 14$. The multiplication is lower in the tree, so it is done first. The grammar does not just say which strings are legal; its shape encodes the **precedence** of the operators.
:::
:::

::: widget graph
nodes: expr@3,4; expr₁@1,3; +@3,3; term@5,3; term₁@1,2; term₂@4,2; *@5,2; factor₃@6,2; factor₁@1,1; factor₂@4,1; 4@6,1; 2@1,0; 3@4,0
edges: expr>expr₁; expr>+; expr>term; expr₁>term₁; term₁>factor₁; factor₁>2; term>term₂; term>*; term>factor₃; term₂>factor₂; factor₂>3; factor₃>4
algorithm: dfs
start: expr
caption: The parse tree of 2 + 3 * 4 as a graph (subscripts only tell apart nodes with the same name). Step through depth-first search from the root: it visits the tree in pre-order. Read the leaves from left to right — 2, +, 3, *, 4 — to recover the string. Where is the multiplication, compared with the addition, and why does that decide which is done first?
:::

### Ambiguous grammars

A simpler-looking grammar for the same expressions would be

```text
<e> ::= <e> + <e> | <e> * <e> | ( <e> ) | <number>
```

It produces exactly the same strings. But it has a serious flaw.

::: definition Ambiguous grammar {#def-ambiguous}
A grammar is **ambiguous** if some string in its language has two (or more) different parse trees.
:::

::: example Two meanings of 2 + 3 * 4 {#ex-ambiguous}
Show that the grammar `<e> ::= <e> + <e> | <e> * <e> | ( <e> ) | <number>` is ambiguous, and explain why this matters.
::: solution
`2 + 3 * 4` has two parse trees. In the first, the root uses `<e> + <e>`, with `2` on the left and `3 * 4` on the right. In the second, the root uses `<e> * <e>`, with `2 + 3` on the left and `4` on the right:

```text
        e                      e
     ┌──┼──┐                ┌──┼──┐
     e  +  e                e  *  e
     │   ┌─┼─┐            ┌─┼─┐   │
     2   e * e            e + e   4
         │   │            │   │
         3   4            2   3
```

Evaluated from the leaves up, the first tree gives $2 + 12 = 14$ and the second gives $5 \times 4 = 20$. If a compiler used this grammar, the meaning of the program would depend on which tree its parser happened to find. The three-level grammar above removes the ambiguity: it allows only the first tree, because `*` can appear only inside a `<term>`. Designers of programming languages work hard to make their grammars unambiguous, or to add rules ("multiplication binds tighter than addition") that choose one tree.
:::
:::

::: warning A grammar says what is legal, not what it means
A grammar can be correct — producing exactly the right strings — and still be useless for a compiler, because it is ambiguous or groups things the wrong way. `<expr> ::= <term> | <term> - <expr>` produces the same strings as the left-recursive version, but its parse tree for `8 - 3 - 2` groups it as $8 - (3 - 2) = 7$ instead of the usual $(8 - 3) - 2 = 3$. When you write a grammar for expressions, check the *trees* as well as the strings: left recursion (`<expr> ::= <expr> - <term>`) groups operators from the left, right recursion groups them from the right.
:::

## From a grammar to a program

A grammar can be turned almost mechanically into a checking program, called a **recursive descent parser**: one function per non-terminal, each of which reads the part of the input that its non-terminal produces, calling the functions for the non-terminals on its right-hand side. Because the grammar is recursive, so are the functions — `parse_factor` calls `parse_expr` for a bracketed expression, which calls `parse_term`, which calls `parse_factor` again.

One adjustment is needed. A function for the left-recursive rule `<expr> ::= <expr> + <term>` that began by calling itself would recurse for ever without reading anything. Notice that the rule really means "a term, followed by any number of `+ term`", and write it as a loop:

::: algorithm Recursive descent for arithmetic expressions {#alg-recursive-descent}
```text
parse_expr:   value ← parse_term
              while the next token is +:
                  skip it; value ← value + parse_term
              return value
parse_term:   value ← parse_factor
              while the next token is *:
                  skip it; value ← value × parse_factor
              return value
parse_factor: if the next token is a number: read it and return it
              if the next token is (: skip it; value ← parse_expr;
                  if the next token is ) skip it and return value, else report an error
              otherwise report an error
```
The whole input is valid if `parse_expr` succeeds and every token has been used.
:::

::: example An expression evaluator {#ex-evaluator}
Implement [[#alg-recursive-descent]] in Python, with each function returning the value and the position of the next unread token, and test it on valid and invalid expressions.
::: solution
```python
import re

def tokenise(text):
    tokens = re.findall(r"\d+|[()+*]|\S", text)
    for t in tokens:
        if not re.fullmatch(r"\d+|[()+*]", t):
            raise SyntaxError("unexpected character " + t)
    return tokens

def parse_expr(tokens, pos):
    """<expr> ::= <term> | <expr> + <term>"""
    value, pos = parse_term(tokens, pos)
    while pos < len(tokens) and tokens[pos] == "+":
        right, pos = parse_term(tokens, pos + 1)
        value = value + right
    return value, pos

def parse_term(tokens, pos):
    """<term> ::= <factor> | <term> * <factor>"""
    value, pos = parse_factor(tokens, pos)
    while pos < len(tokens) and tokens[pos] == "*":
        right, pos = parse_factor(tokens, pos + 1)
        value = value * right
    return value, pos

def parse_factor(tokens, pos):
    """<factor> ::= <number> | ( <expr> )"""
    if pos < len(tokens) and tokens[pos].isdigit():
        return int(tokens[pos]), pos + 1
    if pos < len(tokens) and tokens[pos] == "(":
        value, pos = parse_expr(tokens, pos + 1)
        if pos < len(tokens) and tokens[pos] == ")":
            return value, pos + 1
        raise SyntaxError("expected )")
    raise SyntaxError("expected a number or (")

def evaluate(text):
    tokens = tokenise(text)
    value, pos = parse_expr(tokens, 0)
    if pos != len(tokens):
        raise SyntaxError("unexpected " + tokens[pos])
    return value

for s in ["2 + 3 * 4", "(2 + 3) * 4", "((7))", "2 * (3 + 4) * 5", "2 + * 3", "(1 + 2", "4 4"]:
    try:
        print(s, "=", evaluate(s))
    except SyntaxError as e:
        print(s, "-> syntax error:", e)
```

Output:

```text
2 + 3 * 4 = 14
(2 + 3) * 4 = 20
((7)) = 7
2 * (3 + 4) * 5 = 70
2 + * 3 -> syntax error: expected a number or (
(1 + 2 -> syntax error: expected )
4 4 -> syntax error: unexpected 4
```

The two levels of the program work together exactly as in a compiler. First a regular expression splits the text into **tokens** (numbers and symbols) — the regular part of the job, done by a finite state machine. Then the grammar, through the recursive functions, checks how the tokens fit together and works out the value — the part that needs nesting. Each function call corresponds to one node of the parse tree, so the program effectively builds the tree of [[#ex-parse-tree]] and evaluates it from the leaves up, without ever storing it. The program never needs to count brackets: the recursion does that, with Python's call stack remembering how many brackets are open.
:::
:::

## Why brackets need more than a regular expression

We can now prove what the introduction promised. The language of balanced brackets has a grammar; it does not have a finite state machine, and so, by Kleene's theorem ([[theory-of-computation/regular-expressions#thm-kleene]]), it has no regular expression.

::: theorem Balanced brackets are not regular {#thm-brackets-not-regular}
No finite state machine accepts exactly the strings of balanced brackets.
:::

::: proof
Suppose, to reach a contradiction, that a finite state machine $M$ with $k$ states accepts exactly the balanced strings. Feed it the $k + 1$ strings
$$
\varepsilon,\ (,\ ((,\ (((,\ \dots,\ (^k
$$
(where $(^i$ means $i$ opening brackets). There are more strings than states, so by the pigeonhole principle two of them, $(^i$ and $(^j$ with $i < j$, leave $M$ in the same state. Now add $i$ closing brackets to each. Starting from the same state and reading the same symbols, $M$ ends in the same state for both, so it gives the same answer for $(^i)^i$ and $(^j)^i$. But $(^i)^i$ is balanced and must be accepted, while $(^j)^i$ has more opening than closing brackets and must be rejected. This contradiction shows that no such $M$ exists.
:::

::: widget fsm
states: D0=depth 0; D1=depth 1; D2=depth 2; D3=depth 3
start: D0
accept: D0
transitions: D0,(,D1; D1,(,D2; D2,(,D3; D1,),D0; D2,),D1; D3,),D2
caption: A best attempt at a bracket checker with four states: the state is the number of brackets open. Try ( ( ) ( ) ) — accepted — and ) — no arrow, rejected, correctly. Now try four opening brackets in a row. The machine has no state for depth 4, so it gets stuck and rejects the balanced string (((()))). Adding a state for depth 4 only moves the problem to depth 5: whatever the number of states, some balanced string is too deep.
:::

The heart of the proof is that checking brackets requires remembering *how many* are open, and that number is not bounded. A finite state machine has a fixed amount of memory, so for long enough inputs it must forget. A program can check brackets easily, with a counter:

```python
def balanced(s):
    depth = 0
    for ch in s:
        if ch == "(":
            depth += 1
        elif ch == ")":
            depth -= 1
            if depth < 0:
                return False      # a ) with no ( to match
    return depth == 0

for s in ["(()())", "())(", "((()", "", "()()"]:
    print(repr(s), balanced(s))
```

Output:

```text
'(()())' True
'())(' False
'((()' False
'' True
'()()' True
```

But `depth` is an integer that can grow without limit — precisely the unbounded memory a finite state machine lacks. With several kinds of bracket, `( [ { } ] )`, a single counter is no longer enough and the program uses a **stack** instead ([[data-structures/stacks]]): push each opening bracket, and pop and compare at each closing one. In fact the languages with context-free grammars are exactly the languages accepted by a finite state machine equipped with a stack, a model called a **pushdown automaton** (provided the machine is allowed to be non-deterministic, choosing between moves).

::: intuition A ladder of languages
The languages of this course form a hierarchy, first described by Noam Chomsky in the 1950s and named after him:

| class of language | described by | recognised by | example |
|---|---|---|---|
| regular | regular expressions | finite state machines | strings ending in `01` |
| context-free | context-free grammars (BNF) | finite state machine + a stack | balanced brackets, arithmetic expressions |
| recursively enumerable | unrestricted grammars | Turing machines | anything any program can list |

(The full hierarchy has one more level, the context-sensitive languages, between the last two rows.) Each class contains the one above it, and each containment is strict: the bracket language is context-free but not regular, and the next step up, [[theory-of-computation/turing-machines]], recognises languages such as $a^n b^n c^n$ that no context-free grammar describes.
:::

::: quiz
Which of these languages are regular (can be described by a regular expression)?
- [x] Binary strings with an even number of 0s
- [ ] Strings of the form $a^n b^n$ for $n \ge 0$
- [x] Strings of the form $a^n b^m$ for any $n, m \ge 0$
- [ ] Palindromes over $\{a, b\}$ (strings that read the same backwards)
::: solution
An even number of 0s needs a two-state machine. $a^n b^m$ with independent $n$ and $m$ is just $a^*b^*$. But $a^n b^n$ needs the number of $a$'s to be remembered exactly — the argument of [[#thm-brackets-not-regular]] works with $a$ and $b$ in place of the brackets — and palindromes need the whole first half remembered. Both of these do have grammars: $S \to \varepsilon \mid aSb$, and $S \to \varepsilon \mid a \mid b \mid aSa \mid bSb$.
:::
:::

::: history
Grammars that generate a language with precise rules are older than computers: the Sanskrit grammar of Pāṇini, written well over two thousand years ago, used rewriting rules of a strikingly similar kind. The modern theory began with the linguist Noam Chomsky, whose 1956 paper "Three models for the description of language" compared finite-state grammars with phrase-structure grammars and started the hierarchy above. In 1959 John Backus proposed a notation for describing the syntax of the new language ALGOL, and the ALGOL 60 report, edited by Peter Naur and published in 1960, used it to define the whole language. Donald Knuth suggested in 1964 that the notation be called "Backus–Naur form", the name it has kept. Syntax diagrams were popularised in the 1970s by Niklaus Wirth's descriptions of his language Pascal.
:::

## Where this leads

Grammars are the bridge between the theory in this course and the practice of programming languages: Python's own grammar is published in a notation close to EBNF, and the first two stages of every compiler or interpreter — the lexical analyser (regular expressions) and the parser (a grammar) — are exactly the two parts of [[#ex-evaluator]]. The university versions are [Computer Science Atlas: context-free grammars](/a/cs/lesson.php?c=theory-of-computation&l=context-free-grammars), [Computer Science Atlas: pushdown automata](/a/cs/lesson.php?c=theory-of-computation&l=pushdown-automata) and the parsing chapters of the compilers course ([Computer Science Atlas: top-down parsing](/a/cs/lesson.php?c=compilers&l=top-down-parsing)). In this course, [[theory-of-computation/turing-machines]] climbs to the top of the ladder: a machine that can recognise every language that any program can.

::: summary
- A **grammar** has terminals, non-terminals, production rules and a start symbol; a **derivation** replaces non-terminals by rule right-hand sides until only terminals are left. Its **language** is the set of derivable strings.
- **BNF** writes rules as `<name> ::= alt | alt`; repetition and nesting are written with **recursion**. EBNF adds `{ }` and `[ ]`. **Syntax diagrams** draw the same rules as tracks.
- A **parse tree** shows how a string is built; evaluating it from the leaves up gives its meaning. Layered grammars (`<expr>`, `<term>`, `<factor>`) encode precedence.
- A grammar is **ambiguous** if a string has two parse trees, as `2 + 3 * 4` does with `<e> ::= <e> + <e> | <e> * <e> | …`.
- A **recursive descent parser** has one function per non-terminal; left recursion becomes a loop.
- **Balanced brackets are not regular:** by the pigeonhole principle, a machine with $k$ states confuses $(^i$ and $(^j$. Grammars (and stacks) can handle nesting; finite machines cannot.
:::

## Exercises

::: exercise Valid integers {level=1}
Using `<integer> ::= <digit> | <digit><integer>`, say whether each of these is a valid `<integer>`, and give a derivation for one that is: (a) `7` (b) `0042` (c) `-5` (d) `3.0` (e) the empty string.
::: solution
(a) Valid. (b) Valid — the grammar allows leading zeros: `<integer>` ⇒ `<digit><integer>` ⇒ `0<integer>` ⇒ `0<digit><integer>` ⇒ `00<integer>` ⇒ `00<digit><integer>` ⇒ `004<integer>` ⇒ `004<digit>` ⇒ `0042`. (c) Not valid — there is no rule for a minus sign. (d) Not valid — no rule for a point. (e) Not valid — every alternative contains at least one `<digit>`.
:::
:::

::: exercise A leftmost derivation {level=1}
Using the grammar $S \to \varepsilon \mid (S)S$, give a leftmost derivation of `()(())`.
::: solution
$$
S \Rightarrow (S)S \Rightarrow ()S \Rightarrow ()(S)S \Rightarrow ()((S)S)S \Rightarrow ()(()S)S \Rightarrow ()(())S \Rightarrow ()(()).
$$
The first rule-2 step makes the first pair `()`, with its inner $S$ replaced by $\varepsilon$; the trailing $S$ then produces `(())` with two more rule-2 steps.
:::
:::

::: exercise Counting balanced strings {level=1 check="5"}
How many different strings of balanced brackets contain exactly $3$ pairs of brackets? (Enter the number.)
::: solution
List them by the position of the bracket that matches the first one: `()` followed by a balanced string with $2$ pairs (`()()()`, `()(())`); `(())` followed by one pair (`(())()`); and the first bracket closing at the end, enclosing a 2-pair string (`(()())`, `((()))`). That is $5$ strings. (Generating them from the grammar, or testing all $2^6 = 64$ strings of six brackets with `balanced`, confirms it. The counts for $0, 1, 2, 3, 4, 5$ pairs are $1, 1, 2, 5, 14, 42$, the Catalan numbers.)
:::
:::

::: exercise Write a grammar {level=2}
Write BNF rules for a list of numbers in square brackets, as in Python: `[]`, `[7]`, `[1,22,333]`. Use `<integer>` from the chapter for the numbers, and allow no spaces. Then give a syntax diagram in words.
::: solution
```text
<list>  ::= [] | [ <items> ]
<items> ::= <integer> | <integer> , <items>
```

`<items>` is one integer, or an integer, a comma, and more items — so the numbers are separated by single commas, with none at either end. Syntax diagram for `<list>`: enter, pass through `[`; then either go straight to `]`, or pass through `integer` and then either continue to `]` or go round a loop that passes through `,` and `integer` again; leave after `]`. (Python itself also allows a comma after the last item, `[1,2,]`; to allow that, add the alternative `[ <items> , ]` to `<list>`.)
:::
:::

::: exercise Which way does minus group? {level=2 check="3"}
Using the grammar `<expr> ::= <number> | <expr> - <number>`, draw the parse tree of `8 - 3 - 2` and evaluate it from the leaves up. (Enter the value.)
::: solution
The rule is left-recursive, so the root is `<expr> - <number>` with the `<number>` being the *last* `2`, and the left `<expr>` produces `8 - 3`:

```text
            expr
        ┌─────┼─────┐
       expr   -   number
    ┌───┼────┐       │
  expr  -  number    2
    │         │
  number      3
    │
    8
```

Evaluating from the leaves up: the inner `expr` is $8 - 3 = 5$, then $5 - 2 = 3$. This is the usual left-to-right grouping $(8 - 3) - 2 = 3$. A right-recursive grammar, `<expr> ::= <number> | <number> - <expr>`, would group it as $8 - (3 - 2) = 7$, as the warning in this chapter explains.
:::
:::

::: exercise Spot the ambiguity {level=2}
The grammar `<s> ::= <s> <s> | ( <s> ) | ε` describes the balanced strings of brackets. Show that it is ambiguous by finding a string with two different parse trees.
::: solution
Even the empty string has many parse trees (`<s>` ⇒ `ε`, or `<s>` ⇒ `<s><s>` ⇒ `ε ε`), but a more convincing example is `()()()`. One tree splits it as `<s> <s>` with the first `<s>` producing `()()` and the second `()`; another splits it with the first `<s>` producing `()` and the second `()()`. These group the three pairs as $(AB)C$ and $A(BC)$. The grammar $S \to \varepsilon \mid (S)S$ of this chapter is unambiguous: in it, the first pair of brackets and its match are always the ones produced by the top rule.
:::
:::

::: exercise Extend the evaluator {level=3}
Extend the evaluator of [[#ex-evaluator]] so that it also handles subtraction, with the grammar `<expr> ::= <term> | <expr> + <term> | <expr> - <term>`. Make sure `8 - 3 - 2` gives $3$, and test `2 * (3 + 4) - 5` and `10 - (4 - 1)`.
::: solution
Two changes: the tokeniser must accept `-`, and the loop in `parse_expr` handles both operators, remembering which one it saw. (A `-` is placed last inside `[...]` so that it means the character itself, not a range.)

```python
def tokenise(text):
    tokens = re.findall(r"\d+|[()+*-]|\S", text)
    for t in tokens:
        if not re.fullmatch(r"\d+|[()+*-]", t):
            raise SyntaxError("unexpected character " + t)
    return tokens

def parse_expr(tokens, pos):
    """<expr> ::= <term> | <expr> + <term> | <expr> - <term>"""
    value, pos = parse_term(tokens, pos)
    while pos < len(tokens) and tokens[pos] in ("+", "-"):
        op = tokens[pos]
        right, pos = parse_term(tokens, pos + 1)
        value = value + right if op == "+" else value - right
    return value, pos

for s in ["8 - 3 - 2", "2 * (3 + 4) - 5", "10 - (4 - 1)"]:
    print(s, "=", evaluate(s))
```

With `parse_term`, `parse_factor` and `evaluate` unchanged, the output is:

```text
8 - 3 - 2 = 3
2 * (3 + 4) - 5 = 9
10 - (4 - 1) = 7
```

The loop applies each operator as soon as its right operand has been read, so operators of the same level are applied from left to right — exactly the grouping of the left-recursive rule.
:::
:::

::: exercise A grammar beyond regular expressions {level=3}
(a) Write a grammar for the language $\{a^n b^n : n \ge 0\}$ (some $a$'s followed by the same number of $b$'s). (b) Prove that every string your grammar derives is in the language, and that every string in the language can be derived. (c) Explain why this shows that the class of context-free languages is strictly bigger than the class of regular languages.
::: solution
(a) $S \to \varepsilon \mid aSb$.

(b) *Every derived string is in the language:* each use of $S \to aSb$ adds one $a$ on the left and one $b$ on the right of the single remaining $S$, and the derivation ends with $S \to \varepsilon$; so after $n$ uses of the second rule the string is $a^n b^n$. *Every string in the language is derived:* $a^n b^n$ is derived by using $S \to aSb$ $n$ times and then $S \to \varepsilon$ — or, by induction on $n$: $a^0 b^0 = \varepsilon$ comes from the first rule, and if $a^{n} b^{n}$ can be derived from $S$, then $a^{n+1}b^{n+1} = a\,(a^n b^n)\,b$ comes from $S \Rightarrow aSb$ followed by that derivation.

(c) Every regular language has a grammar (one non-terminal per state of its machine), so the regular languages are among the context-free ones. But $\{a^n b^n\}$ has a grammar and is not regular: the proof of [[#thm-brackets-not-regular]] works with $a$ in place of `(` and $b$ in place of `)`. So the context-free languages include everything regular and at least one more language.
:::
:::
