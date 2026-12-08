A games website wants every new player to have a username made from their name: the first three letters of their first name, the first three of their family name, and the number of letters in the whole name. Grace Hopper becomes `grahop11`. A person could work that out with a pencil, but a website with thousands of new players a day needs a program — and that program has to take text apart, measure it, change it to lower case and glue the pieces back together.

Text in a program is called a **string**, and you have been printing strings since the first chapter. In this chapter we look inside them. We will join strings together, repeat them, measure their length, pick out single characters and slices by their position, change their case, and convert between strings and numbers — which is where many beginners' bugs come from.

## What a string is {#sec-what-string}

::: definition String {#def-string}
A **string** (type `str`) is a sequence of characters — letters, digits, spaces, punctuation and other symbols — in a fixed order. In a program, a string is written between matching quotation marks: `"hello"` or `'hello'`. The quotes are not part of the string. The string with no characters at all, `""`, is called the **empty string**.
:::

Either kind of quote works, which is handy when the text itself contains quotes:

```python
print('She said "hi"')
print("It's raining")
print("Line one\nLine two")
```

Output:

```text
She said "hi"
It's raining
Line one
Line two
```

The third line contains `\n`, a backslash followed by `n`. Inside a string this pair means **newline**: the text after it is printed on the next line. Sequences starting with a backslash are called **escape sequences**; `\n` is the only one you will need often.

Remember from [[python-1/variables-and-values]] that a value in quotes is text even when it looks like a number. `"12"` is a string of two characters, the digit 1 and the digit 2; it is not the number twelve.

## Joining and repeating {#sec-join}

Two operators you already know from arithmetic also work on strings, with a different meaning.

::: definition Concatenation and repetition {#def-concat}
For strings `a` and `b`, `a + b` is a new string made of the characters of `a` followed by the characters of `b`; this is called **concatenation**. For a string `s` and a whole number `n`, `s * n` is `s` repeated `n` times.
:::

::: example Names, cheers and lines {#ex-join}
What does this program print?

```python
first = "Ada"
last = "Lovelace"
full = first + " " + last
print(full)
print("Hip " * 3 + "hooray!")
print("=" * 20)
```

::: solution
Output:

```text
Ada Lovelace
Hip Hip Hip hooray!
====================
```

Concatenation adds no spaces of its own: `first + last` would give `AdaLovelace`, so we join a string containing one space in between. `"Hip " * 3` gives `"Hip Hip Hip "` (with a space at the end, because each copy has one), and then `"hooray!"` is joined on. `"=" * 20` is a quick way to draw a line of twenty `=` signs.
:::
:::

Compare the two ways of putting values together in `print`. With **commas**, `print` itself inserts a space between the values, and the values may be of any type. With **`+`**, you build one string yourself, so you control the spacing exactly — but every piece must be a string.

::: warning Joining a string and a number
This program stops with an error:

```python
age = 12
print("I am " + age + " years old")
```

```text
Traceback (most recent call last):
  File "age.py", line 2, in <module>
    print("I am " + age + " years old")
          ~~~~~~~~^~~~~
TypeError: can only concatenate str (not "int") to str
```

`+` between a string and a number is not allowed: Python cannot tell whether you want to add or to join, so it refuses to guess. Either convert the number to a string with `str(age)`, or let `print` do the work with commas:

```python
age = 12
print("I am " + str(age) + " years old")
print("I am", age, "years old")
```

Both lines print `I am 12 years old`. In [[python-1/input-and-output]] you will meet f-strings, a third and usually neater way.
:::

## Length and positions {#sec-index}

The function `len` gives the number of characters in a string, counting spaces and punctuation:

```python
print(len(""), len(" "), len("Hi there"))
```

Output:

```text
0 1 8
```

Each character in a string has a numbered position, called its **index**. Python counts positions from **0**, not from 1.

::: definition Index {#def-index}
The characters of a string `s` are numbered `0, 1, 2, …` from the left; this number is the character's **index**. `s[i]` is the character at index `i`. Negative indices count from the right: `s[-1]` is the last character, `s[-2]` the one before it, and so on.
:::

For `word = "PYTHON"` the indices are:

| character | P | Y | T | H | O | N |
|---|---|---|---|---|---|---|
| index | 0 | 1 | 2 | 3 | 4 | 5 |
| negative index | −6 | −5 | −4 | −3 | −2 | −1 |

::: theorem The last index is one less than the length {#thm-last-index}
A string of length `n` has indices `0` to `n - 1`. So the first character is `s[0]`, the last is `s[n - 1]` (also `s[-1]`), and `s[n]` does not exist: asking for it gives `IndexError: string index out of range`.
:::

::: proof
Counting from 0, the first character uses index 0, the second index 1, and in general the $k$th character uses index $k - 1$. The last character is the $n$th, so its index is $n - 1$, and there is no character with index $n$.
:::

```python
word = "PYTHON"
print(len(word))
print(word[0], word[1], word[5])
print(word[-1], word[-2])
```

Output:

```text
6
P Y N
N O
```

Why start at 0? It is easiest to think of the index as "how many characters to skip from the start". To reach P you skip none; to reach Y you skip one. Nearly all modern programming languages count this way, and so do Python's lists in [[python-1/lists]].

::: widget tracer
code: word = "PYTHON" | n = len(word) | first = word[0] | last = word[n - 1] | print(first, last, n) | print(word[-2]) | print(word[n])
vars: word; n; first; last
caption: Step through and watch each variable appear. Line 4 finds the last character with `n - 1`, line 6 counts from the right. The last line asks for `word[6]` — one past the end — and stops with an `IndexError`, exactly as Python would. Before stepping, predict which line will fail and why.
:::

::: quiz
If `word = "COMPUTER"`, what is `word[3]`?
- [ ] `M`
- [x] `P`
- [ ] `U`
- [ ] an error, because there are only 3 letters before it
::: solution
Counting from 0: C is 0, O is 1, M is 2, P is 3. So `word[3]` is `P`, the fourth letter. Thinking "index 3 = skip 3 letters" gives the same answer.
:::
:::

## Slices {#sec-slices}

An index gives one character. A **slice** gives a whole piece of a string.

::: definition Slice {#def-slice}
`s[a:b]` is the **slice** of `s` from index `a` up to **but not including** index `b`. If `a` is left out, the slice starts at the beginning; if `b` is left out, it goes to the end.
:::

```python
word = "PYTHON"
print(word[0:3])
print(word[2:])
print(word[:2])
```

Output:

```text
PYT
THON
PY
```

`word[0:3]` takes indices 0, 1 and 2 — three characters, P, Y and T — and stops before index 3. A useful way to remember it: the slice `s[a:b]` has `b - a` characters. Another: `s[:k]` is the first `k` characters and `s[k:]` is everything else, so `s[:k] + s[k:]` is always the whole string.

::: intuition Cuts between the letters
A good picture for slices is to number the **gaps between the characters** rather than the characters themselves. In `"PYTHON"` there is a gap 0 before the P, gap 1 between P and Y, and so on up to gap 6 after the N. A slice `s[a:b]` cuts the string at gap `a` and at gap `b` and keeps what lies between. So `word[0:3]` cuts before P and before H, keeping `PYT`; `word[2:]` cuts before T and keeps the rest. In this picture it is clear why `s[a:b]` has `b - a` characters, why `s[3:3]` is the empty string (both cuts in the same place), and why a slice never gives an `IndexError`: `word[4:100]` cuts at gap 4 and then at "the end", giving `ON`. Indexing a single character past the end is an error; slicing past the end is not.
:::

::: example Taking a date apart {#ex-date}
Dates are often stored as text in the form `YYYY-MM-DD`. Pull out the year, month and day of `"2026-12-08"`.

::: solution
```python
date = "2026-12-08"
print(date[0:4], date[5:7], date[8:10])
```

Output:

```text
2026 12 08
```

The year is indices 0–3, so the slice is `[0:4]`; index 4 is the first `-`. The month is indices 5 and 6, so `[5:7]`; the day is indices 8 and 9, so `[8:10]` (or `[8:]`). Writing the indices under the characters on paper, as in the table above, makes slices like this much easier to get right.
:::
:::

Strings cannot be changed once they are made. An assignment such as `word[0] = "b"` gives `TypeError: 'str' object does not support item assignment`. Instead, build a new string from slices and store it in the variable: `word = "b" + word[1:]` turns `"cat"` into `"bat"`.

## Changing case and other methods {#sec-methods}

Strings come with built-in tools called **methods**.

::: definition Method {#def-method}
A **method** is a function that belongs to a value and is called with a dot after the value: `value.method()`. String methods do not change the original string; they give back a new one.
:::

| method | what it gives | example | result |
|---|---|---|---|
| `s.upper()` | all letters in capitals | `"help me".upper()` | `'HELP ME'` |
| `s.lower()` | all letters in small letters | `"MiXeD CaSe".lower()` | `'mixed case'` |
| `s.strip()` | without spaces at either end | `"  ben  ".strip()` | `'ben'` |
| `s.replace(a, b)` | every `a` replaced by `b` | `"banana".replace("a", "o")` | `'bonono'` |
| `s.count(t)` | how many times `t` appears | `"banana".count("a")` | `3` |

Because methods give back a new string, the original is unchanged unless you store the result in it:

```python
shout = "help me"
print(shout.upper())
print(shout)
shout = shout.upper()
print(shout)
```

Output:

```text
HELP ME
help me
HELP ME
```

`lower` is useful whenever text typed by a person is compared with something: `"Yes"`, `"YES"` and `"yes"` all become `"yes"`. The keyword `in` asks whether one string appears inside another: `"nan" in "banana"` is `True` and `"x" in "banana"` is `False`. You will use both in [[python-1/decisions-with-if]].

::: example The username maker {#ex-username}
Write the username program from the start of the chapter for Grace Hopper: first three letters of each name in lower case, followed by the total number of letters. Also print her initials.

::: solution
```python
first = "Grace"
last = "Hopper"
initials = first[0] + last[0]
username = first[:3].lower() + last[:3].lower() + str(len(first + last))
print(initials)
print(username)
```

Output:

```text
GH
grahop11
```

`first[:3]` is `"Gra"` and `.lower()` turns it into `"gra"`; the same for `"Hop"`. `first + last` is `"GraceHopper"`, which has 11 letters, and `str(11)` turns the number into the string `"11"` so that it can be joined on. Without `str`, the `+` would give the `TypeError` from the warning above.
:::
:::

## From Scratch to Python {#sec-scratch}

Scratch has string blocks too, in the green Operators section. Lining them up with Python shows one important difference.

| Scratch block | Python | result |
|---|---|---|
| `join (apple) (banana)` | `"apple" + "banana"` | `applebanana` |
| `length of (apple)` | `len("apple")` | `5` |
| `letter (1) of (apple)` | `"apple"[0]` | `a` |
| `(apple) contains (a)?` | `"a" in "apple"` | `True` |

Scratch counts letters **from 1**: `letter 1 of apple` is the first letter. Python counts **from 0**: `"apple"[0]` is the first letter, and `"apple"[1]` is `p`, the *second*. If you are used to Scratch, this is the one change that will trip you up most, so whenever you write an index, ask yourself "how many characters am I skipping?". Python also does several things Scratch cannot do in one block: slices, negative indices, repetition with `*`, and methods such as `upper` and `replace`.

::: example A secret message {#ex-secret}
Spies in a story hide messages by writing them in capitals with every space replaced by a dot, and every letter E replaced by the digit 3. Turn `"meet me at the gate"` into code, and say how many E's were hidden.

::: solution
```python
message = "meet me at the gate"
coded = message.upper()
hidden = coded.count("E")
coded = coded.replace(" ", ".")
coded = coded.replace("E", "3")
print(coded)
print(hidden, "letters E were hidden")
```

Output:

```text
M33T.M3.AT.TH3.GAT3
5 letters E were hidden
```

The order of the lines matters. We count the E's *before* replacing them, because afterwards there are none left to count; and we change to capitals *before* replacing `"E"`, because `replace` is case-sensitive and would not touch a small `e`. Each method gives back a new string, which we store in `coded` again, so `coded` changes step by step while `message` keeps the original. (This "code" would not fool anyone for long: [[python-2/string-processing]] builds a better one, and [[networks-and-security]] explains how real messages are kept secret.)
:::
:::

## Converting between strings and numbers {#sec-convert}

The functions `int`, `float` and `str` convert values from one type to another.

::: definition Type conversion {#def-conversion}
`int(s)` turns a string of digits such as `"42"` into the integer `42`; `float(s)` turns a string such as `"2.5"` into the float `2.5`; `str(x)` turns any value into its string form, so `str(7)` is `"7"`. If the string does not look like a number, `int` and `float` stop with a `ValueError`.
:::

::: example Text that looks like numbers {#ex-convert}
Predict the output.

```python
a = "12"
b = "30"
print(a + b)
print(int(a) + int(b))
print(float("2.5") * 2)
print(str(7) * 3)
```

::: solution
Output:

```text
1230
42
5.0
777
```

`a + b` joins two strings, so the answer is the four-character string `1230`. Converted to integers, they add to 42. `float("2.5") * 2` is the number `5.0`. And `str(7) * 3` repeats the *string* `"7"` three times — `"777"`, not 21.
:::
:::

Converting text that is not a number fails:

```python
print(int("hello"))
```

```text
Traceback (most recent call last):
  File "convert.py", line 1, in <module>
    print(int("hello"))
          ~~~^^^^^^^^^
ValueError: invalid literal for int() with base 10: 'hello'
```

`int` is also fussy about decimals: `int("2.5")` fails too, because `"2.5"` is not a whole number written in digits. This matters a great deal in the next chapter, because everything a user types is a string.

::: quiz
What does `print("4" + "5")` display?
- [ ] `9`
- [x] `45`
- [ ] `"4" + "5"`
- [ ] an error
::: solution
Both values are strings, so `+` joins them: the result is the two-character string `45`. To add them as numbers, convert first: `int("4") + int("5")` is `9`.
:::
:::

::: history
Computers have stored text as numbers from the beginning: each character is given a code. In 1963 the American Standards Association published **ASCII**, a code for 128 characters — the English letters in both cases, the digits, punctuation and some control codes. The code for `A` is 65 and for `a` is 97, and Python's `ord("A")` still gives 65. ASCII had no room for other alphabets, so many incompatible codes grew up around the world until **Unicode**, first published in 1991, set out to give every character in every writing system its own number; it now covers well over a hundred thousand characters, including Chinese characters and emoji. Python 3 strings are Unicode strings, so `"你好"` and `"café"` are ordinary strings and `len("你好")` is 2. How characters are turned into bits is explained in [[data-representation]].
:::

## Try it yourself

Write a program that makes a name banner. Store a word or a name in a variable, and print it inside a box of stars that fits it exactly:

```text
*********
* Hello *
*********
```

Use `len` to make the top and bottom lines the right length, so that changing only the word in the first line still gives a box that fits. Then extend it: print the word in capitals inside the box, print its first and last letters underneath, and print how many letters it has. Try it with a long word, a one-letter word and a word with a space in it. What happens with the empty string?

## Where this leads

Strings are everywhere in programs that talk to people. In [[python-1/input-and-output]] everything the user types arrives as a string, and f-strings make it easy to build neat messages. In [[python-1/for-loops-and-range]] a loop visits the characters of a string one at a time, to count vowels or spell a word backwards. [[python-2/string-processing]] goes much further: splitting sentences into words, searching and replacing, cleaning messy input and coding a Caesar cipher.

::: summary
- A **string** is a sequence of characters in quotes. `"12"` is text, not a number.
- `+` **joins** strings (concatenation) and `*` **repeats** them. Joining a string and a number with `+` gives a `TypeError`; convert with `str` or use commas in `print`.
- `len(s)` is the number of characters. **Indices start at 0**, so the last index is `len(s) - 1`; `s[-1]` is the last character. Going past the end gives an `IndexError`.
- A **slice** `s[a:b]` runs from index `a` up to but not including `b`; `s[:k]` is the first `k` characters.
- Strings cannot be changed in place; methods such as `upper`, `lower`, `strip` and `replace` give back a new string.
- `int`, `float` and `str` convert between text and numbers; `int("hello")` gives a `ValueError`.
:::

## Exercises

::: exercise Predict the output {level=1}
What does this program print?

```python
print("ab" * 3 + "c")
print(len("hello world"))
print("Python"[1])
```

::: solution
```text
abababc
11
y
```

`"ab" * 3` is `"ababab"`, then `"c"` is joined on. The length counts the space, so it is 11. Index 1 is the *second* character, `y`.
:::
:::

::: exercise Indices {level=1}
For `word = "COMPUTER"`, give `word[0]`, `word[3]`, `word[-1]` and `word[2:5]`.

::: solution
`C`, `P`, `R` and `MPU`. The slice `[2:5]` takes indices 2, 3 and 4 — M, P and U — and stops before index 5.
:::
:::

::: exercise How long? {level=1 check="13"}
What is `len("Hello, world!")`? (Enter the number.)

::: solution
13: five letters of `Hello`, a comma, a space, five letters of `world` and an exclamation mark. Every character counts, including spaces and punctuation.
:::
:::

::: exercise Fix the score message {level=2}
This program stops with a `TypeError`. Explain why, and give two different ways to fix it.

```python
score = 50
print("Score: " + score)
```

::: solution
`score` is an integer, and `+` cannot join a string and an integer. Fix 1: convert the number, `print("Score: " + str(score))`. Fix 2: use a comma, `print("Score:", score)` — `print` adds the space itself, so the string no longer needs one at the end. Both print `Score: 50`.
:::
:::

::: exercise Add or join? {level=2}
Explain the three results printed by this line.

```python
print("4" + "5", 4 + 5, int("4") + int("5"))
```

::: solution
The output is `45 9 9`. The first is two strings joined; the second is two integers added; the third converts the strings to integers first and then adds them. Whenever numbers come from text (such as what a user types), they must be converted before doing arithmetic with them.
:::
:::

::: exercise A box that fits {level=2}
Write a program that prints the word stored in `word` inside a box of stars, as in "Try it yourself", so that the box fits whatever word is stored. Show the output for `word = "Hello"`.

::: solution
```python
word = "Hello"
print("*" * (len(word) + 4))
print("* " + word + " *")
print("*" * (len(word) + 4))
```

Output:

```text
*********
* Hello *
*********
```

The middle line is the word plus 4 extra characters (`* ` before and ` *` after), so the top and bottom lines need `len(word) + 4` stars. The brackets matter: without them, `"*" * len(word) + 4` would try to add the number 4 to a string.
:::
:::

::: exercise Pig Latin {level=3}
In one version of the word game Pig Latin, the first letter of a word is moved to the end and "ay" is added: "python" becomes "ythonpay". Write a program that does this for the word stored in `word`, using a slice and an index.

::: solution
```python
word = "python"
print(word[1:] + word[0] + "ay")
```

Output:

```text
ythonpay
```

`word[1:]` is everything except the first letter, `word[0]` is the first letter. Try it with other words: `"string"` gives `"tringsay"`. A word of one letter, such as `"a"`, gives `"aay"`, because `word[1:]` is then the empty string.
:::
:::

::: exercise The missing last letter {level=3}
Jo wants to print the last letter of any word, and writes `print(word[len(word)])`. For `word = "rabbit"` the program stops with an error. Which error, why, and what are two correct versions?

::: solution
`IndexError: string index out of range`. `len("rabbit")` is 6, but the indices of a 6-character string are 0 to 5, so index 6 is one past the end — an **off-by-one error**. Correct versions: `word[len(word) - 1]` and `word[-1]`; both give `t`. The second is shorter and is what Python programmers usually write.
:::
:::
