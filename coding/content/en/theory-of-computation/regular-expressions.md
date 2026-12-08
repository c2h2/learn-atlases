A school's exam office has a long document of notes and wants to pull out every date in it. The dates are written in different ways — `14/03/2027`, `28/3/2027`, `2/05/2027` — so searching for a fixed piece of text, as Ctrl-F does, will not work. What the office needs is a way to say "one or two digits, a slash, one or two digits, a slash, four digits", and have the computer find every piece of text that fits. The notation for saying exactly this is a **regular expression**:

```text
\d{1,2}/\d{1,2}/\d{4}
```

Regular expressions are one of the most widely used ideas from the theory of computation. Every serious text editor can search with them; programming languages use them to check that a postcode, an email address or a time has the right shape; data scientists use them to clean messy files; and the first stage of every compiler uses them to describe what a number or a variable name looks like. This chapter builds regular expressions from three basic operations, shows that they describe exactly the languages that finite state machines accept ([[theory-of-computation/finite-state-machines]]), and then puts them to work with Python's `re` module.

## Building patterns from three operations

A regular expression is a pattern that describes a set of strings — a **language**. A string **matches** the expression if it is in that set. In the theory, regular expressions are built from single symbols with just three operations.

::: definition Regular expression {#def-regex}
Let $\Sigma$ be an alphabet. The **regular expressions** over $\Sigma$, and the language $L(R)$ that each expression $R$ describes, are defined as follows.

1. Each symbol $a$ of $\Sigma$ is a regular expression, matching just the one-symbol string $a$.
2. $\varepsilon$ is a regular expression, matching just the empty string.
3. **Concatenation:** if $R$ and $S$ are regular expressions, so is $RS$. It matches every string made of a string matching $R$ followed by a string matching $S$.
4. **Alternation:** $R \mid S$ is a regular expression. It matches every string that matches $R$ or matches $S$ (or both).
5. **Repetition** (the **Kleene star**): $R^*$ is a regular expression. It matches every string made by joining together zero or more strings, each matching $R$. In particular, $R^*$ always matches the empty string.

Brackets group parts of an expression. Without brackets, star binds most tightly, then concatenation, then alternation: $ab^* \mid c$ means $\bigl(a(b^*)\bigr) \mid c$.
:::

The definition is recursive: big expressions are made from smaller ones, and the meaning of a big expression is worked out from the meanings of its parts. Here are some expressions over the alphabet $\{0, 1\}$ and the languages they describe.

| expression | matches | examples | non-examples |
|---|---|---|---|
| $0 \mid 1$ | one bit | $0$, $1$ | $01$, $\varepsilon$ |
| $(0 \mid 1)^*$ | every binary string | $\varepsilon$, $0$, $1101$ | — |
| $1(0 \mid 1)^*$ | binary strings starting with $1$ | $1$, $10$, $1110$ | $\varepsilon$, $01$ |
| $(0 \mid 1)^* 01$ | binary strings ending in $01$ | $01$, $1101$ | $10$, $011$ |
| $1^* 0^*$ | some 1s followed by some 0s | $\varepsilon$, $1100$, $000$ | $010$ |
| $(01)^*$ | $01$ repeated | $\varepsilon$, $01$, $0101$ | $0$, $0110$ |

Look carefully at the difference between $(01)^*$ and $0^*1^*$: the first repeats the *pair* $01$, the second allows any number of 0s and then any number of 1s, so it matches $0011$ but $(01)^*$ does not.

::: example Reading an expression {#ex-read-regex}
Over the alphabet $\{a, b, c\}$, list all the strings of length at most $3$ that match $a(b \mid c)^*$, and describe the language in words.
::: solution
Every matching string is an $a$ followed by a string matching $(b \mid c)^*$, which is any string (possibly empty) of $b$'s and $c$'s.

- length 1: $a$
- length 2: $ab$, $ac$
- length 3: $abb$, $abc$, $acb$, $acc$

In words: the strings that start with $a$ and contain no other $a$. There are $2^k$ matching strings of length $k + 1$, because each of the $k$ letters after the $a$ can be $b$ or $c$.
:::
:::

::: example Writing an expression {#ex-write-regex}
Write regular expressions over $\{0, 1\}$ for (a) strings that start and end with a different bit; (b) strings containing $11$ somewhere; (c) strings with an even number of 1s.
::: solution
(a) $0(0 \mid 1)^*1 \mid 1(0 \mid 1)^*0$: either $0$, anything, $1$; or $1$, anything, $0$.

(b) $(0 \mid 1)^* 11 (0 \mid 1)^*$: anything, then $11$, then anything.

(c) This one takes more thought. Split a string with an even number of 1s into pieces: some 0s at the start, then the 1s taken in pairs, each pair followed by any 0s. So
$$
0^* \bigl(1 0^* 1 0^*\bigr)^*.
$$
Each repetition of the bracket contributes exactly two 1s, so the total is even; and every string with an even number of 1s can be cut up this way, starting a new piece at every second 1. Writing this expression is harder than drawing the two-state parity machine of [[theory-of-computation/finite-state-machines#ex-parity-trace]] — a first hint that expressions and machines describe the same things in different ways.
:::
:::

::: quiz
Which strings match $(a \mid b)^* a b^*$?
- [x] $a$
- [x] $bab$
- [ ] $bbb$
- [x] $aabbb$
- [ ] $\varepsilon$
::: solution
The expression needs at least one $a$, followed by only $b$'s: it matches the strings that contain an $a$. $a$, $bab$ and $aabbb$ all contain an $a$ (in $bab$, the $(a \mid b)^*$ part matches $b$, then $a$, then $b^*$ matches $b$). $bbb$ and the empty string contain no $a$, so they do not match.
:::
:::

## Shorthands used in practice

Real regular expression languages, such as Python's, add many shorthands. None of them makes it possible to describe anything new — each can be written with the three basic operations — but they make patterns far shorter.

| shorthand | means | written with the basic operations |
|---|---|---|
| `R+` | one or more `R` | $RR^*$ |
| `R?` | optional `R` | $R \mid \varepsilon$ |
| `R{3}` | exactly three `R` | $RRR$ |
| `R{2,4}` | two to four `R` | $RR \mid RRR \mid RRRR$ |
| `[abc]` | one of the listed characters | $a \mid b \mid c$ |
| `[a-z]` | one character in the range | $a \mid b \mid \dots \mid z$ |
| `[^0-9]` | one character *not* listed | alternation of every other character |
| `.` | any one character (except newline) | alternation of the whole alphabet |
| `\d`, `\w`, `\s` | a digit; a letter, digit or `_`; a space, tab or newline | `[0-9]`, `[A-Za-z0-9_]`, `[ \t\n\r\f\v]` (roughly) |
| `^`, `$` | the start, the end of the text | (not characters: they mark positions) |

Characters such as `. * + ? ( ) [ ] { } | \ ^ $` have special meanings, so to match one literally you put a backslash before it: `\.` matches a full stop, `\(` a bracket.

So the date pattern from the start of the chapter, `\d{1,2}/\d{1,2}/\d{4}`, reads: one or two digits, a slash, one or two digits, a slash, exactly four digits.

## Regular expressions and finite state machines

The two ideas of this chapter and the last — regular expressions and finite state machines — look completely different. One is a short line of text; the other is a diagram of circles and arrows. Yet they have exactly the same power.

::: definition Regular language {#def-regular-language}
A language is **regular** if some regular expression describes it.
:::

::: theorem Kleene's theorem {#thm-kleene}
A language can be described by a regular expression if and only if it is accepted by some finite state machine.
:::

The proof has two halves, and both are constructions — methods that a program can carry out. We will not give every detail, but here is the idea of each.

**From expression to machine.** Build a machine for each piece of the expression, following the recursive definition: a two-state machine for each symbol, then glue machines together for concatenation (the accepting states of the first lead into the start of the second), alternation (a new start that can go into either machine) and star (accepting states loop back to the start). The glued machine is allowed to "choose" which way to go — it is *non-deterministic*. Rabin and Scott showed in 1959 that any non-deterministic machine can be turned into an ordinary deterministic one, by letting each state of the new machine record the *set* of states the old one might be in. Ken Thompson's 1968 method for regular expression search does exactly this gluing, and runs the result on the text.

**From machine to expression.** Remove the states of the machine one at a time, labelling the arrows with regular expressions instead of single symbols, so that every path through a removed state is replaced by an arrow labelled with the expression for that detour. When only the start and accepting states are left, the labels give the expression.

For small examples we can do both directions by thinking about what the states remember.

::: example From expression to machine {#ex-regex-to-fsm}
Design a finite state machine for $(a \mid b)^* abb$: strings over $\{a, b\}$ that end in $abb$.
::: solution
The machine must remember how much of $abb$ the input currently ends with — none of it, $a$, $ab$ or $abb$:

| state | remembers: the input ends in… | on $a$ | on $b$ | accepting? |
|---|---|---|---|---|
| $q_0$ | none of the pattern | $q_1$ | $q_0$ | no |
| $q_1$ | $a$ | $q_1$ | $q_2$ | no |
| $q_2$ | $ab$ | $q_1$ | $q_3$ | no |
| $q_3$ | $abb$ | $q_1$ | $q_0$ | yes |

The tricky arrows are the ones that "fall back". From $q_2$ on $a$: the input ends in $aba$, whose longest ending that starts the pattern is $a$, so go to $q_1$, not $q_0$. From $q_3$ on $b$: it ends in $abbb$, and no ending of that starts the pattern, so go to $q_0$. Tested in Python against the expression on all $8191$ strings over $\{a, b\}$ of length up to $12$, the machine and the expression agreed on every one.
:::
:::

::: widget fsm
states: q0; q1=a; q2=ab; q3=abb
start: q0
accept: q3
transitions: q0,a,q1; q0,b,q0; q1,a,q1; q1,b,q2; q2,a,q1; q2,b,q3; q3,a,q1; q3,b,q0
input: babaabb
caption: The machine for $(a \mid b)^* abb$ stepping through babaabb. Watch it climb towards q3 and fall back: after "bab" it has seen ab, but the next a sends it back to q1 (the input now ends in a, which could start abb again). It ends in q3 and accepts. Try other inputs with the buttons after reset — does abbb get accepted?
:::

::: example From machine to expression {#ex-fsm-to-regex}
Find a regular expression for the language of this machine over $\{0, 1\}$: states $P$ (start, accepting) and $Q$ (accepting); $P \xrightarrow{0} P$, $P \xrightarrow{1} Q$, $Q \xrightarrow{0} P$; there is no arrow from $Q$ on $1$ (it goes to a trap state).
::: solution
The machine accepts exactly the strings in which no two 1s are next to each other: $Q$ means "just read a $1$", and a second $1$ from $Q$ is fatal.

Think about the paths from $P$ back to $P$: either read $0$ (the loop), or read $1$ then $0$ (the trip through $Q$). So any number of these round trips, $(0 \mid 10)^*$, takes $P$ to $P$. The machine can then stop in $P$, or take one more $1$ and stop in $Q$:
$$
(0 \mid 10)^* (1 \mid \varepsilon).
$$
In Python's notation this is `(0|10)*1?`. Checked against the rule "contains no `11`" on every binary string of length up to $12$, it agreed every time.
:::
:::

A regular expression can describe the shape of a decimal number, and so can a small machine. Here the alphabet is simplified to three symbols: `-` (minus sign), `d` (any digit) and `.` (the decimal point). The expression is `-?d+(\.d+)?`: an optional minus, one or more digits, and optionally a point followed by one or more digits.

::: widget fsm
states: Start; Sign; Int=digits; Dot=point; Frac=decimals
start: Start
accept: Int; Frac
transitions: Start,-,Sign; Start,d,Int; Sign,d,Int; Int,d,Int; Int,.,Dot; Dot,d,Frac; Frac,d,Frac
caption: A machine for numbers such as -12.5, written over the symbols -, d (a digit) and . (a point). Try d . d d (accepted), - d (accepted), d . (stuck in Dot, not accepting) and . d (no arrow from Start on a point: the machine stops and rejects). Each part of the expression -?d+(.d+)? corresponds to a part of the machine.
:::

::: intuition What "regular" can and cannot express
Kleene's theorem tells us exactly what regular expressions cannot do: anything that needs unbounded memory. A regular expression can say "an even number of 1s" (a two-state summary), but it cannot say "as many 1s as 0s" or "every opening bracket has a matching closing bracket", for the reason shown at the end of [[theory-of-computation/finite-state-machines]]: a finite machine cannot count without limit. Matching brackets is the job of grammars ([[theory-of-computation/grammars-and-bnf]]).
:::

## Regular expressions in Python

Python's `re` module puts regular expressions to work. Patterns are written as **raw strings**, `r"..."`, so that a backslash reaches the regular expression unchanged instead of being treated as a Python escape (in an ordinary string, `"\b"` is a backspace character, but `r"\b"` is a backslash followed by `b`).

The four functions you will use most:

| function | what it does |
|---|---|
| `re.fullmatch(p, s)` | does the **whole** of `s` match `p`? Returns a match object or `None`. |
| `re.search(p, s)` | is there a match **anywhere** in `s`? Returns the first one, or `None`. |
| `re.findall(p, s)` | a list of **all** non-overlapping matches (or, if `p` has a group in brackets, of what the group matched). |
| `re.sub(p, r, s)` | `s` with every match of `p` **replaced** by `r`. |

A match object `m` tells you what matched: `m.group(0)` is the whole match and `m.group(1)` is the part matched by the first bracketed group.

::: example Validating a time {#ex-time}
Write a function that checks that a string is a valid 24-hour time in the form `HH:MM`, from `00:00` to `23:59`.
::: solution
The hours are `00`–`19` (a `0` or `1`, then any digit) or `20`–`23` (a `2`, then `0`–`3`); the minutes are `0`–`5` followed by any digit.

```python
import re

TIME = r"([01][0-9]|2[0-3]):[0-5][0-9]"

for t in ["09:30", "23:59", "24:00", "9:30", "12:60", "07:05pm"]:
    ok = re.fullmatch(TIME, t) is not None
    print(t, "valid" if ok else "invalid")
```

Output:

```text
09:30 valid
23:59 valid
24:00 invalid
9:30 invalid
12:60 invalid
07:05pm invalid
```

The test cases were chosen to sit on the edges: the last valid time, the first invalid hour, a missing leading zero, an invalid minute and extra characters at the end. `fullmatch` is essential for the last one: `re.search(TIME, "07:05pm")` would find `07:05` inside it and wrongly accept.
:::
:::

::: example Finding and replacing {#ex-findall}
Find all the dates in the exam office's notes, find the room number, and tidy up a string with too many spaces.
::: solution
```python
import re

notes = "Mock exam 14/03/2027, results 28/3/2027. Room 12. Resit 2/05/2027."
dates = re.findall(r"\d{1,2}/\d{1,2}/\d{4}", notes)
print(dates)

m = re.search(r"Room (\d+)", notes)
print(m.group(0), "->", m.group(1))

print(re.sub(r"\s+", " ", "too    many   spaces  here"))
```

Output:

```text
['14/03/2027', '28/3/2027', '2/05/2027']
Room 12 -> 12
too many spaces here
```

`findall` scans the text from left to right and returns every match. In the `search`, the brackets around `\d+` form a group, so `m.group(1)` is just the number. `re.sub` replaces every run of one or more whitespace characters (`\s+`) by a single space. Notice that the date pattern accepts `99/99/2027` as well: a regular expression checks the *shape* of a date, and checking that the day and month make sense is better done in ordinary code after the match.
:::
:::

::: warning `match`, `search` and `fullmatch` are different
`re.search` looks for a match anywhere; `re.match` looks only at the *start* of the string; `re.fullmatch` requires the *whole* string to match. Using `search` or `match` to validate input is one of the most common regular expression bugs:

```python
import re
pattern = r"[0-9]+"
for text in ["2027", "year 2027", "2027 AD"]:
    print(repr(text),
          bool(re.match(pattern, text)),
          bool(re.search(pattern, text)),
          bool(re.fullmatch(pattern, text)))
```

Output:

```text
'2027' True True True
'year 2027' False True False
'2027 AD' True True False
```

Only `fullmatch` rejects `"2027 AD"` as a number. (You can also anchor the pattern with `^` and `$`, but `fullmatch` says what you mean.)
:::

::: warning Unescaped dots and greedy stars
Two more classic mistakes. First, `.` matches *any* character, so the pattern `3.14` also matches `3714`; write `3\.14` for a literal point. Second, `*` and `+` are **greedy**: they match as much as they can. To find HTML tags, `<.*>` matches from the first `<` to the *last* `>`:

```python
import re
print(re.findall(r"<.*>", "<b>bold</b> and <i>italic</i>"))
print(re.findall(r"<.*?>", "<b>bold</b> and <i>italic</i>"))
```

Output:

```text
['<b>bold</b> and <i>italic</i>']
['<b>', '</b>', '<i>', '</i>']
```

Adding `?` after the star (`.*?`) makes it **lazy**: as few characters as possible. Better still, say exactly what may appear: `<[^>]*>` means "a `<`, then any characters except `>`, then `>`".
:::

### How fast is a regular expression?

Kleene's theorem promises that every regular expression can be turned into a finite state machine, which checks a string of length $n$ in $O(n)$ steps. Some tools work exactly this way (Thompson's method, and the `grep` family descended from it). Python's `re` module, like many others, uses a different method, **backtracking**: it tries one way of matching, and if that fails it goes back and tries another. Backtracking is needed for some extra features that are *not* regular, such as `(\w+) \1`, which matches a word repeated twice — a back-reference to "whatever the group matched", which no finite machine can remember for words of any length.

The price is that a badly written pattern can take exponential time. The pattern `(a+)+b`, tried with `fullmatch` against a string of $n$ letters `a` with no `b`, makes Python try every way of splitting the $a$'s into groups before giving up — and a string of $n$ letters can be split in $2^{n-1}$ ways. When we timed it, each extra `a` roughly doubled the time: about $0.02$ seconds for $18$ letters and $1.4$ seconds for $24$ on the computer used to write this chapter (your times will differ, but the doubling will not). The same language is described by the harmless pattern `a+b`. Programmers who accept patterns or text from strangers on the internet guard against this, for example by limiting the length of input or by using a library that follows Thompson's linear-time method.

## Validating with several patterns

Some rules are easy to state but awkward to put in a single expression. "A password must contain a lower-case letter, an upper-case letter and a digit" is the *intersection* of three regular languages. Kleene's theorem guarantees that the intersection is regular too (run the three machines side by side, as one machine whose states are triples), but the single expression is long and hard to read. It is clearer to test each rule separately.

::: example Checking password rules {#ex-password}
Write a function that lists the rules a password breaks: at least $10$ characters, a lower-case letter, an upper-case letter, a digit, and no spaces.
::: solution
```python
import re

def password_problems(pw):
    """Return a list of the rules that the password breaks."""
    problems = []
    if len(pw) < 10:
        problems.append("at least 10 characters")
    if not re.search(r"[a-z]", pw):
        problems.append("a lower-case letter")
    if not re.search(r"[A-Z]", pw):
        problems.append("an upper-case letter")
    if not re.search(r"[0-9]", pw):
        problems.append("a digit")
    if re.search(r"\s", pw):
        problems.append("no spaces")
    return problems

for pw in ["sunflower", "Sunflower2027", "SUNFLOWER 2027"]:
    print(pw, password_problems(pw))
```

Output:

```text
sunflower ['at least 10 characters', 'an upper-case letter', 'a digit']
Sunflower2027 []
SUNFLOWER 2027 ['a lower-case letter', 'no spaces']
```

Here `search` is the right function, because each rule asks whether a character of some kind appears *anywhere*. Reporting each broken rule separately is also kinder to the user than a single "invalid password". (Length is checked with `len`, which is clearer than a pattern such as `.{10,}`.) Rules like these are only one part of good password security; length matters most, and real systems also check passwords against lists of commonly used ones ([[networks-and-security]]).
:::
:::

::: quiz
What does `re.findall(r"[A-Z][a-z]+", "Kim and Lee met Ana at 9")` return?
- [x] `['Kim', 'Lee', 'Ana']`
- [ ] `['Kim', 'and', 'Lee', 'met', 'Ana', 'at']`
- [ ] `['K', 'L', 'A']`
- [ ] `'Kim'`
::: solution
The pattern is a capital letter followed by one or more lower-case letters: a capitalised word. `findall` returns every match, left to right, as a list: `['Kim', 'Lee', 'Ana']`. Words without a capital do not match, and `[a-z]+` needs at least one lower-case letter, so a single capital on its own would not match either.
:::
:::

::: history
Stephen Kleene introduced regular expressions in his paper "Representation of events in nerve nets and finite automata", published in 1956 in the collection *Automata Studies*, where he also proved the theorem that now bears his name: regular expressions and finite automata describe the same languages. In 1968 Ken Thompson published a method for turning a regular expression into a program that searches text, and he built regular expressions into the text editors he wrote; they spread through the Unix tools of the 1970s, including the search program `grep`, whose name comes from the editor command `g/re/p` ("globally search for a regular expression and print"). Today almost every programming language has a regular expression library, usually with extra features beyond Kleene's three operations.
:::

## Where this leads

Regular expressions describe *flat* patterns: repetitions and choices, but no nesting. [[theory-of-computation/grammars-and-bnf]] introduces grammars, which describe nested structures such as `((1 + 2) * 3)` and the syntax of whole programming languages, and proves that balanced brackets are beyond any regular expression. In a compiler, the two work as a team: regular expressions describe the words (numbers, names, symbols), and a grammar describes how the words fit together ([Computer Science Atlas: lexical analysis](/a/cs/lesson.php?c=compilers&l=lexical-analysis)). The full proof of Kleene's theorem, and a method for proving that a language is *not* regular, are in [Computer Science Atlas: regular expressions](/a/cs/lesson.php?c=theory-of-computation&l=regular-expressions) and [Computer Science Atlas: non-regular languages](/a/cs/lesson.php?c=theory-of-computation&l=non-regular-languages).

::: summary
- A **regular expression** is built from symbols and $\varepsilon$ with three operations: **concatenation** $RS$, **alternation** $R \mid S$ and **repetition** $R^*$. Star binds tightest, then concatenation, then alternation.
- Shorthands such as `+`, `?`, `{m,n}`, `[a-z]`, `.` and `\d` make patterns shorter but describe nothing new.
- **Kleene's theorem:** regular expressions and finite state machines describe exactly the same languages, the **regular languages**. Neither can count without limit.
- To turn an expression into a machine, decide what the machine must remember about the pattern; to turn a machine into an expression, describe the paths through it.
- In Python, use raw strings and `re.fullmatch` to validate, `re.search` to find one match, `re.findall` for all of them and `re.sub` to replace. Escape special characters such as `.`, and beware greedy `.*`.
- Backtracking engines such as Python's can take exponential time on patterns like `(a+)+b`; machine-based engines run in linear time.
:::

## Exercises

::: exercise Which strings match? {level=1}
Which of these strings match the regular expression $a(b \mid c)^* d$? (a) $ad$ (b) $abcd$ (c) $abca$ (d) $acbcbd$ (e) $bd$.
::: solution
The expression means: $a$, then any string of $b$'s and $c$'s (possibly empty), then $d$. (a) yes, (b) yes, (c) no — it ends in $a$, not $d$, (d) yes, (e) no — it does not start with $a$.
:::
:::

::: exercise Write the expression {level=1}
Write regular expressions over $\{0, 1\}$ (using only concatenation, $\mid$, $^*$ and brackets) for: (a) strings that start with $1$ and end with $0$; (b) strings of length exactly $3$; (c) strings that contain at least one $0$.
::: solution
(a) $1(0 \mid 1)^*0$.
(b) $(0 \mid 1)(0 \mid 1)(0 \mid 1)$ — in Python, `[01]{3}`.
(c) $(0 \mid 1)^* 0 (0 \mid 1)^*$, or more economically $1^* 0 (0 \mid 1)^*$ (the first $0$, preceded only by 1s).
:::
:::

::: exercise Counting matches {level=1 check="6"}
How many binary strings of length exactly $5$ match $1^* 0^*$? (Enter the number.)
::: solution
A matching string is some 1s followed by some 0s, so it is fixed by the number of 1s, which can be $0, 1, 2, 3, 4$ or $5$: $00000$, $10000$, $11000$, $11100$, $11110$, $11111$. That is $6$ strings.
:::
:::

::: exercise Predict the output {level=2}
Predict exactly what this program prints, then check by running it.

```python
import re
text = "Parcel A: 12kg, parcel B: 7 kg, parcel C: 30kg."
print(re.findall(r"\d+kg", text))
print(re.findall(r"(\d+) ?kg", text))
print(re.sub(r"(\d+) ?kg", r"\1 kilograms", "Parcel B: 7 kg"))
print(len(re.findall(r"[A-Z]", text)))
```
::: solution
```text
['12kg', '30kg']
['12', '7', '30']
Parcel B: 7 kilograms
4
```

Line 1: `\d+kg` needs the digits *immediately* followed by `kg`, so `7 kg` (with a space) does not match. Line 2: ` ?` allows an optional space, and because the pattern contains a group, `findall` returns only what the group matched — the numbers. Line 3: in the replacement, `\1` stands for the first group, so the number is kept and `kg` (with its space) becomes ` kilograms`. Line 4: the capital letters are `P`, `A`, `B`, `C` — the second and third "parcel" have a lower-case `p`.
:::
:::

::: exercise Fix the time pattern {level=2}
A student validates times with `re.fullmatch(r"[0-2][0-9]:[0-5][0-9]", t)`. Give two strings that the pattern wrongly accepts, and fix it.
::: solution
The hours part allows the first digit `2` with any second digit, so `24:00` and `29:59` are wrongly accepted (as are `25:00` to `28:59`). Split the hours into two cases: `([01][0-9]|2[0-3]):[0-5][0-9]`, as in [[#ex-time]]. Testing both patterns:

```python
import re
BAD = r"[0-2][0-9]:[0-5][0-9]"
GOOD = r"([01][0-9]|2[0-3]):[0-5][0-9]"
for t in ["24:00", "29:59", "19:45", "23:15"]:
    print(t, bool(re.fullmatch(BAD, t)), bool(re.fullmatch(GOOD, t)))
```

Output:

```text
24:00 True False
29:59 True False
19:45 True True
23:15 True True
```

The good pattern still accepts the valid boundary cases `19:45` and `23:15`. When you fix a pattern, always re-test the cases that were right before, as well as the ones that were wrong.
:::
:::

::: exercise Machine to expression {level=2}
Give a regular expression for the language of the "at least two $a$'s" machine (alphabet $\{a, b\}$), and one for the parity machine's language written differently from [[#ex-write-regex]].
::: solution
At least two $a$'s: $b^* a b^* a (a \mid b)^*$ — some $b$'s, the first $a$, some $b$'s, the second $a$, then anything. (The simpler $(a \mid b)^* a (a \mid b)^* a (a \mid b)^*$ is also correct.)

Even number of 1s: $(0 \mid 1 0^* 1)^*$. Each repetition is either a single $0$ or a pair of 1s with only 0s between them, so the number of 1s is even; conversely every such string splits into these pieces. Two different expressions can describe the same language, just as two different machines can.
:::
:::

::: exercise Design from a pattern {level=3}
Design a complete finite state machine over $\{0, 1\}$ for the expression $(0 \mid 1)^* 1 (0 \mid 1)$: strings whose *second-to-last* symbol is $1$. Explain what each state remembers, and why fewer than four states cannot work.
::: solution
The machine must remember the last two symbols read (treating missing symbols at the start as $0$). Name each state by those two symbols:

| state (last two) | on $0$ | on $1$ | accepting? |
|---|---|---|---|
| $00$ (start) | $00$ | $01$ | no |
| $01$ | $10$ | $11$ | no |
| $10$ | $00$ | $01$ | yes |
| $11$ | $10$ | $11$ | yes |

Reading symbol $b$ in state $xy$ moves to state $yb$. The accepting states are those whose first remembered symbol (the second-to-last of the input) is $1$.

Why four states are needed: take the four inputs $00$, $01$, $10$, $11$. For any two of them, some continuation (a string added to the end) makes one accepted and the other rejected, so they cannot leave the machine in the same state — from the same state, the same continuation would give the same answer. A string with first symbol $1$ and one with first symbol $0$ are told apart by adding nothing (that settles four of the six pairs). The pair $00$, $01$ is told apart by adding $0$: $010$ is accepted, $000$ is not. The pair $10$, $11$ is also told apart by adding $0$: $110$ is accepted, $100$ is not. So the four inputs end in four different states, and no machine with fewer than four states works. (For "the $k$-th symbol from the end is $1$", the same argument needs $2^k$ states, while the expression stays short — expressions can be exponentially more compact than deterministic machines.)
:::
:::

::: exercise Validate a product code {level=3}
A shop's product codes look like `AB-1234-X`: two capital letters, a hyphen, four digits, a hyphen, and a final capital letter that must not be `I` or `O`. Write a regular expression and a function `valid_code(s)` that uses it, and test it on at least five well-chosen strings, including boundary cases.
::: solution
```python
import re

CODE = r"[A-Z]{2}-[0-9]{4}-[A-HJ-NP-Z]"

def valid_code(s):
    return re.fullmatch(CODE, s) is not None

for s in ["AB-1234-X", "AB-1234-I", "AB-1234-O", "ab-1234-X",
          "AB-123-X", "AB-1234-XY", "ZZ-0000-A", "AB1234X"]:
    print(s, valid_code(s))
```

Output:

```text
AB-1234-X True
AB-1234-I False
AB-1234-O False
ab-1234-X False
AB-123-X False
AB-1234-XY False
ZZ-0000-A True
AB1234X False
```

`[A-HJ-NP-Z]` is a character class made of three ranges, skipping `I` and `O`. The tests cover a valid code, each forbidden final letter, lower case, too few digits, an extra letter (which `fullmatch` rejects and `search` would not), the extremes `ZZ` and `0000`, and missing hyphens.
:::
:::
