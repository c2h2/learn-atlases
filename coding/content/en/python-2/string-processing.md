A school club is making a sign-up program. People type their names, and this is what arrives:

```text
"  amira KHAN "
"Leo  Park"
"jo-ann o'neil"
```

Some have spaces at the ends, some are in the wrong case, and one has two spaces in the middle. Before the program stores the names, it should tidy them up: `Amira Khan`, `Leo Park`, `Jo-ann O'neil`. Then it should make each member a short code from their initials, check that their chosen password contains a digit, and — because this is a coding club — send them a welcome message in a secret code that only members can read.

All of this is **string processing**: taking text apart, looking at it, changing it and putting it back together. In [[python-1/strings]] you learnt to index and slice strings, join them with `+` and change their case. This chapter adds the tools that make real text jobs short: looping over characters, the most useful **string methods**, **splitting** a line into words and **joining** them back, and the numbers that stand behind every character. At the end we put them together to write a Caesar cipher.

## Strings are sequences of characters {#sec-sequences}

A string is a sequence of characters, so a `for` loop can visit them one at a time, just as it visits the items of a list. A very common pattern is to build a **new** string as you go: start with the empty string `""` and add one character at a time.

::: example Removing the vowels {#ex-no-vowels}
Write a function that returns a word with its vowels removed, as in text-message shorthand.

::: solution
```python
def no_vowels(text):
    result = ""
    for ch in text:
        if ch.lower() not in "aeiou":
            result = result + ch
    return result

print(no_vowels("Programming"))
print(no_vowels("See you at Easter"))
```

Output:

```text
Prgrmmng
S y t str
```

`ch.lower() not in "aeiou"` is `True` for every character that is not a vowel, whatever its case; those characters are added to `result`. With strings, `in` checks whether one string appears inside another, so `"e" in "aeiou"` is `True`. Spaces are not vowels, so they are kept.
:::
:::

The figure steps through a similar loop that builds a string, but adds each character to the *front* instead of the back.

::: widget tracer
code: word = "stressed" | backwards = "" | for ch in word: |     backwards = ch + backwards | print(backwards)
table: changes
caption: Building a new string one character at a time. Each character is put in front of what we have so far, so the word comes out reversed. Step through and watch `backwards` grow: s, ts, rts, … What word do you get? Change `ch + backwards` to `backwards + ch` in your head: what would be printed then?
:::

You might try to change a string the way you change a list, by assigning to one position. Python does not allow it.

::: definition Immutable {#def-immutable}
A value is **immutable** if it cannot be changed after it has been made. Strings are immutable: no operation changes the characters of an existing string. Methods such as `upper` and `replace`, and operations such as `+` and slicing, all make a **new** string and leave the original as it was.
:::

```python
name = "sam"
name[0] = "S"
```

Output:

```text
Traceback (most recent call last):
  File "name.py", line 2, in <module>
    name[0] = "S"
    ~~~~^^^
TypeError: 'str' object does not support item assignment
```

To get `"Sam"`, make a new string and store it in the variable: `name = name[0].upper() + name[1:]`, or `name = name.capitalize()`. The variable now refers to the new string; the old one is thrown away.

::: warning Methods do not change the string
Because strings are immutable, a line such as

```python
name = "  sam  "
name.strip()
name.upper()
print(name)
```

prints `  sam  ` unchanged. Each method *returned* a new string, and the program threw it away. Store the result: `name = name.strip().upper()`. This is the string version of the `sort` trap from [[python-2/lists-in-depth]] — but the other way round: list methods change the list and return `None`; string methods never change the string and return a new one.
:::

## Useful string methods {#sec-methods}

Here are the methods you will use most. In the table, `s` is any string; every method returns a new value and leaves `s` unchanged.

| method | what it gives | example | result |
|---|---|---|---|
| `s.strip()` | `s` without spaces (and newlines) at the start and end | `"  hi  ".strip()` | `'hi'` |
| `s.lower()`, `s.upper()` | all lower case, all upper case | `"Hi!".upper()` | `'HI!'` |
| `s.capitalize()` | first character upper case, the rest lower case | `"aMIRA".capitalize()` | `'Amira'` |
| `s.replace(old, new)` | every `old` replaced by `new` | `"banana".replace("a", "o")` | `'bonono'` |
| `s.find(sub)` | index where `sub` first appears, or −1 | `"banana".find("na")` | `2` |
| `s.count(sub)` | how many times `sub` appears (not overlapping) | `"banana".count("an")` | `2` |
| `s.startswith(sub)`, `s.endswith(sub)` | `True` or `False` | `"photo.png".endswith(".png")` | `True` |
| `s.isdigit()` | `True` if every character is a digit (and `s` is not empty) | `"2024".isdigit()` | `True` |
| `s.isalpha()` | `True` if every character is a letter (and `s` is not empty) | `"Leo2".isalpha()` | `False` |
| `s.split()` | a list of the words of `s` | `"to be or".split()` | `['to', 'be', 'or']` |
| `sep.join(items)` | the strings in `items` joined with `sep` between them | `"-".join(["a", "b"])` | `'a-b'` |

Methods can be **chained**: `"  aMIRA ".strip().capitalize()` first strips, then capitalises the result, giving `'Amira'`. Python works from left to right.

::: example Checking a password {#ex-password}
The club's rules say a password must be at least 8 characters long, contain at least one digit, and not contain the word "password" in any mix of capitals. Write a function that returns a list of the rules a password breaks.

::: solution
```python
def password_problems(pw):
    problems = []
    if len(pw) < 8:
        problems.append("too short")
    has_digit = False
    for ch in pw:
        if ch.isdigit():
            has_digit = True
    if not has_digit:
        problems.append("no digit")
    if "password" in pw.lower():
        problems.append("contains 'password'")
    return problems

for pw in ["cat", "sunflower", "MyPassword9", "blue-Kite-42"]:
    print(pw, password_problems(pw))
```

Output:

```text
cat ['too short', 'no digit']
sunflower ['no digit']
MyPassword9 ["contains 'password'"]
blue-Kite-42 []
```

Checking `pw.lower()` means `Password`, `PASSWORD` and `pAsSwOrD` are all caught. Returning a list of problems, rather than just `True` or `False`, lets the program tell the user *what* to fix. (Python prints the third list with double quotes because the string inside contains single quotes.) A password that passes rules like these is not automatically strong: long passphrases of unrelated words are better still.
:::
:::

## Splitting and joining {#sec-split}

Two methods turn text into lists and back again, and they are the workhorses of text processing.

::: definition split and join {#def-split}
`s.split()` cuts the string `s` at every run of spaces (also tabs and newlines) and returns a list of the pieces, with no empty pieces. `s.split(sep)` cuts at every occurrence of the string `sep` instead, keeping empty pieces if two separators are next to each other. `sep.join(items)` does the reverse: it joins a list of strings into one string, with `sep` between each pair.
:::

::: example Tidying the names {#ex-tidy}
Write a function that tidies a name: remove extra spaces anywhere and give each word a capital first letter. Test it on the three names from the start of the chapter.

::: solution
```python
def tidy(name):
    words = name.split()
    good = []
    for w in words:
        good.append(w.capitalize())
    return " ".join(good)

for raw in ["  amira KHAN ", "Leo  Park", "jo-ann o'neil"]:
    print("[" + tidy(raw) + "]")
```

Output:

```text
[Amira Khan]
[Leo Park]
[Jo-ann O'neil]
```

`split()` with no argument throws away *all* the extra spaces: `"Leo  Park".split()` is `['Leo', 'Park']`. Each word is capitalised and the words are joined with a single space. The square brackets in the output only show where each string starts and ends. Notice that `capitalize` does not know about hyphens or apostrophes, so `Jo-ann` and `O'neil` are not quite right; names are hard, and real programs should let people type their names however they like.
:::
:::

::: example Initials and a member code {#ex-initials}
Make each member a code from their initials and the length of their name: `Amira Khan` becomes `AK10`.

::: solution
```python
def member_code(name):
    initials = ""
    for word in name.split():
        initials = initials + word[0].upper()
    return initials + str(len(name))

print(member_code("Amira Khan"))
print(member_code("Leo Park"))
print(member_code("Ada Byron Lovelace"))
```

Output:

```text
AK10
LP8
ABL18
```

`word[0]` is the first character of each word. `len(name)` counts every character, including the spaces: "Amira Khan" has 5 + 1 + 4 = 10. It must be turned into a string with `str` before it can be joined on with `+`.
:::
:::

Splitting at a particular character is how programs read data typed in a simple format, such as a line of a spreadsheet saved as text with commas between the values.

::: example Reading a line of data {#ex-csv-line}
A line of a results file reads `"Lena,14,17,12"`: a name followed by three marks. Split it up and print the name and total.

::: solution
```python
line = "Lena,14,17,12"
parts = line.split(",")
print(parts)
name = parts[0]
total = 0
for mark in parts[1:]:
    total = total + int(mark)
print(name, "scored", total)
```

Output:

```text
['Lena', '14', '17', '12']
Lena scored 43
```

The pieces of a split are always **strings**, even when they look like numbers, so each mark is converted with `int` before adding. `parts[1:]` is the slice of everything after the name. You will read whole files of lines like this in [[python-2/files]].
:::
:::

::: quiz
What is `"a  b c".split()` and what is `"a  b c".split(" ")`?
- [ ] both are `['a', 'b', 'c']`
- [x] `['a', 'b', 'c']` and `['a', '', 'b', 'c']`
- [ ] `['a', '', 'b', 'c']` and `['a', 'b', 'c']`
- [ ] `['a b c']` and `['a', 'b', 'c']`
::: solution
With no argument, `split` treats any run of spaces as one break, so there are no empty pieces. With `" "` as the separator, it splits at *every* single space; between the two spaces after `a` there is an empty string.
:::
:::

## Characters are numbers {#sec-codes}

Inside the computer, every character is stored as a number, its **character code**. Python's `ord` gives the code of a character, and `chr` goes the other way.

```python
print(ord("A"), ord("B"), ord("Z"))
print(ord("a"), ord("z"), ord(" "), ord("0"))
print(chr(72) + chr(105))
```

Output:

```text
65 66 90
97 122 32 48
Hi
```

The capital letters have codes 65 to 90, in alphabetical order, and the small letters 97 to 122. These codes come from **ASCII**, a standard from the 1960s for 128 characters; Python uses **Unicode**, which keeps the ASCII codes for those characters and adds codes for well over a hundred thousand more, from `é` to `中` to emoji. How characters are stored as binary is explained in [[data-representation]].

Because letters have codes in alphabetical order, Python can compare strings with `<`, `>` and `==`, and `sort` and `sorted` can put words in order. The rule is the one used in a printed dictionary, applied to codes.

::: theorem How Python compares strings {#thm-compare}
To compare two strings, Python looks at their first characters. If the codes differ, the string with the smaller code comes first. If they are the same, it moves on to the second characters, and so on. If one string runs out first — every character so far being equal — the shorter string comes first.
:::

::: proof
This is the definition Python uses (it is called **lexicographic order**). Checking it on examples: `"apple" < "banana"` is `True` because `a` (97) comes before `b` (98); `"cat" < "catalogue"` is `True` because the first three characters agree and `"cat"` runs out first.
:::

So `"A" <= ch <= "Z"` is a quick test for a capital letter: it is true exactly when the code of `ch` is between 65 and 90. But the rule also means that every capital comes before every small letter: `"Zebra" < "apple"` is `True`, because `Z` (90) is less than `a` (97). When you sort words typed by people and want true dictionary order, compare their lower-case versions.

::: quiz
Which of these comparisons are `True`? Choose all that are.
- [x] `"cat" < "dog"`
- [x] `"Dog" < "cat"`
- [ ] `"cats" < "cat"`
- [x] `"10" < "9"`
::: solution
`c` comes before `d`, so `"cat" < "dog"`. `D` (68) is a capital, so it comes before every small letter, including `c` (99). `"cat"` is shorter and otherwise equal, so `"cat" < "cats"`, not the other way round. And `"10" < "9"` is `True`, because strings are compared character by character and `1` (49) comes before `9` (57) — numbers stored as text do not sort as numbers. Convert them with `int` first.
:::
:::

## Coding a Caesar cipher {#sec-caesar}

Now we can send the club's secret welcome message. In a **Caesar cipher**, every letter is replaced by the letter a fixed number of places further on in the alphabet, wrapping round from Z back to A. With a shift of 3, A becomes D, B becomes E, … , W becomes Z, X becomes A, Y becomes B and Z becomes C. To decrypt, shift back by the same amount.

::: widget caesar
text: Meet me at the zoo!
shift: 3
caption: The cipher wheel: the outer ring is the normal alphabet, the inner ring the shifted one. Encrypt the message, then switch to decrypt. Notice that capitals stay capitals and the spaces and `!` are left alone. Then press "Try all shifts" on an encrypted message: with only 25 possible keys, a Caesar cipher can be broken in seconds.
:::

To program the shift, we turn a letter into its position in the alphabet (A = 0, B = 1, …, Z = 25), add the shift, wrap round with `% 26`, and turn it back into a letter.

::: algorithm Caesar shift of one letter {#alg-caesar}
```text
To shift a capital letter ch by k places:
1. p <- ord(ch) - ord("A")          position in the alphabet, 0 to 25
2. p <- (p + k) % 26                 move k places, wrapping round
3. return chr(p + ord("A"))          back to a letter
Small letters: the same, with "a" instead of "A".
Any other character is returned unchanged.
To decrypt, shift by -k.
```
:::

The `% 26` does the wrapping: for X, $p = 23$, and $(23 + 3) \bmod 26 = 26 \bmod 26 = 0$, which is A. It even works for negative shifts, because in Python `-1 % 26` is 25: shifting A back by one gives Z. ([School Maths Atlas](/a/school/) covers remainders; [[binary-and-data]] has more on codes and ciphers.)

::: example The Caesar cipher in Python {#ex-caesar}
Write `caesar(text, shift)`, encrypt `"Meet me at the zoo!"` with shift 3, and decrypt it again.

::: solution
```python
def shift_letter(ch, k):
    if "A" <= ch <= "Z":
        start = ord("A")
    elif "a" <= ch <= "z":
        start = ord("a")
    else:
        return ch
    p = ord(ch) - start
    p = (p + k) % 26
    return chr(p + start)

def caesar(text, shift):
    result = ""
    for ch in text:
        result = result + shift_letter(ch, shift)
    return result

secret = caesar("Meet me at the zoo!", 3)
print(secret)
print(caesar(secret, -3))
```

Output:

```text
Phhw ph dw wkh crr!
Meet me at the zoo!
```

The program is split into two functions, each with one job: `shift_letter` deals with a single character and `caesar` applies it to every character of the text. `shift_letter` returns non-letters unchanged straight away. Decrypting is just encrypting with the opposite shift, so one function does both jobs.
:::
:::

::: example Breaking the cipher {#ex-brute}
A message arrives: `"Wkh vhfuhw lv xqghu wkh wuhh"`. You do not know the shift. Try them all.

::: solution
Using the `caesar` function from [[#ex-caesar]]:

```python
def shift_letter(ch, k):
    if "A" <= ch <= "Z":
        start = ord("A")
    elif "a" <= ch <= "z":
        start = ord("a")
    else:
        return ch
    return chr((ord(ch) - start + k) % 26 + start)

def caesar(text, shift):
    result = ""
    for ch in text:
        result = result + shift_letter(ch, shift)
    return result

message = "Wkh vhfuhw lv xqghu wkh wuhh"
for k in range(1, 6):
    print(k, caesar(message, -k))
```

Output:

```text
1 Vjg ugetgv ku wpfgt vjg vtgg
2 Uif tfdsfu jt voefs uif usff
3 The secret is under the tree
4 Sgd rdbqds hr tmcdq sgd sqdd
5 Rfc qcapcr gq slbcp rfc rpcc
```

Only shift 3 gives English. (We printed only five of the 25 shifts to save space; `range(1, 26)` tries them all.) Trying every possible key is called a **brute-force attack**, and it works here because there are so few keys. A program could even pick the right line by itself — for example, by counting how many of its words are in a list of common English words, or by checking which line has the most `e`s, using the letter counting of [[python-2/dictionaries#ex-letters]].
:::
:::

::: warning The Caesar cipher is a puzzle, not protection
Anyone can break a Caesar cipher in seconds by trying all 25 shifts, as we just did, so it must never be used to protect anything real. Modern encryption, which keeps passwords and bank details safe online, is based on mathematics that cannot be broken by trying keys, and real programs use well-tested libraries for it rather than home-made ciphers. The Caesar cipher is worth coding because it uses so many string skills at once — and because breaking it shows *why* real ciphers need far more keys.
:::

::: history
The Roman writer Suetonius, in his life of Julius Caesar written early in the second century, says that Caesar wrote confidential letters by replacing each letter with the one three places further on in the alphabet — which is why a shift cipher is named after him. Shift ciphers stayed in use for a surprisingly long time, but they and all simple letter-swapping ciphers have a weakness: some letters are much more common than others. In the ninth century, the Arab scholar Al-Kindi wrote a treatise describing how to break such ciphers by counting how often each letter appears in the secret message and matching the counts with those of ordinary text. **Frequency analysis**, as it is called, is exactly the letter-counting program you can now write with a dictionary.
:::

## Try it yourself

Write a "word statistics" program for a sentence typed by the user (use `input`).

1. Print the number of words, using `split`.
2. Print the longest word. (Loop over the words and keep the longest so far.)
3. Print the sentence with every word reversed but the words in the same order: `"hello world"` → `"olleh dlrow"`. Use the slice `[::-1]`, which works on strings exactly as on lists.
4. Count how many times each letter appears, ignoring case and anything that is not a letter (use `isalpha`), and print the three most common letters.
5. Encrypt the sentence with your Caesar cipher and ask a friend to break it.

## Where this leads

Text is everywhere: names, messages, web pages, data files. In [[python-2/files]] you will read text from files a line at a time, and use `strip` and `split` on every line. Ciphers come back in [[networks-and-security]], which explains how modern encryption works, and the way characters are stored as numbers is the subject of [[data-representation]]. Breaking a text into words is also the very first step of how language models read text — see [[ai-and-machine-learning/language-models]].

::: summary
- A `for` loop visits the characters of a string one at a time; build a new string by starting from `""` and adding characters.
- Strings are **immutable**. Methods such as `strip`, `lower`, `upper`, `capitalize` and `replace` return a **new** string; store the result.
- `find`, `count`, `startswith`, `endswith`, `isdigit`, `isalpha` and `sub in s` let you search and check text.
- `s.split()` cuts text into a list of words; `s.split(",")` cuts at commas. `sep.join(list)` joins a list of strings back together. Pieces of a split are strings: convert numbers with `int`.
- Every character has a code: `ord("A")` is 65 and `chr(65)` is `"A"`. Strings are compared by these codes, so capitals sort before small letters.
- A **Caesar cipher** shifts each letter $k$ places, wrapping round with `% 26`; decrypt with $-k$. With only 25 keys it can be broken in seconds by brute force or frequency analysis.
:::

## Exercises

::: exercise Predict the output {level=1}
What does this program print?

```python
s = "  Hello, World  "
print("[" + s.strip() + "]")
print(s.strip().lower().replace("o", "0"))
print(s.count("l"), s.find("W"))
```

::: solution
```text
[Hello, World]
hell0, w0rld
3 9
```

`strip` removes the two spaces at each end. Chaining: strip, then lower case, then replace every `o` with a zero. There are three `l`s. `find("W")` counts positions in the *original* string, which still has its two leading spaces: `W` is at index 9.
:::
:::

::: exercise Split it {level=1 check="4"}
How many items are in the list `"red,green,,blue".split(",")`? (Enter the number.)

::: solution
**4**: `['red', 'green', '', 'blue']`. Between the two commas there is an empty string, and `split(",")` keeps it.
:::
:::

::: exercise Fix the shout {level=1}
This program should print `HELLO`, but prints `hello`. Why? Fix it.

```python
word = "hello"
word.upper()
print(word)
```

::: solution
Strings are immutable: `word.upper()` returns a new string `"HELLO"` but does not change `word`, and the new string is thrown away. Write `word = word.upper()` (or `print(word.upper())`).
:::
:::

::: exercise Palindromes {level=2}
A palindrome reads the same backwards, ignoring spaces and capitals: "Never odd or even". Write `is_palindrome(text)` and test it on `"Never odd or even"`, `"racecar"` and `"python"`.

::: solution
```python
def is_palindrome(text):
    letters = text.lower().replace(" ", "")
    return letters == letters[::-1]

for t in ["Never odd or even", "racecar", "python"]:
    print(t, is_palindrome(t))
```

Output:

```text
Never odd or even True
racecar True
python False
```

The text is made lower case and its spaces removed, then compared with its own reverse.
:::
:::

::: exercise Acronyms {level=2}
Write a function `acronym(phrase)` that returns the capital first letters of the words of a phrase, so that `acronym("portable network graphics")` is `"PNG"`. What is `acronym("as soon as possible")`?

::: solution
```python
def acronym(phrase):
    letters = []
    for word in phrase.split():
        letters.append(word[0].upper())
    return "".join(letters)

print(acronym("portable network graphics"))
print(acronym("as soon as possible"))
```

Output:

```text
PNG
ASAP
```

`"".join(letters)` joins the letters with nothing between them.
:::
:::

::: exercise Decrypt {level=2}
Decrypt `"Frglqj lv ixq"`, which was encrypted with a Caesar shift of 3, by hand or with the `caesar` function of [[#ex-caesar]].

::: solution
Shifting each letter back 3 places: F→C, r→o, g→d, l→i, q→n, j→g … The message is `Coding is fun`. With the function: `caesar("Frglqj lv ixq", -3)` returns `'Coding is fun'`.
:::
:::

::: exercise Count capitals {level=3 check="5"}
Write a function that counts the capital letters in a string, using a loop and a comparison of characters (not `isupper`). How many capitals are in `"The BBC is in London."`? (Enter the number.)

::: solution
```python
def count_capitals(text):
    n = 0
    for ch in text:
        if "A" <= ch <= "Z":
            n = n + 1
    return n

print(count_capitals("The BBC is in London."))
```

Output:

```text
5
```

The capitals are T, B, B, C and L: **5**. The chained comparison `"A" <= ch <= "Z"` is true exactly for the characters whose codes lie between 65 and 90.
:::
:::

::: exercise Longest word {level=3}
Write a function `longest_word(sentence)` that returns the longest word of a sentence, ignoring any `.`, `,`, `!` or `?` attached to the words; if two words are equally long, return the first. Test it on `"Wow, programming is wonderful!"`.

::: solution
```python
def longest_word(sentence):
    best = ""
    for word in sentence.split():
        clean = word.strip(".,!?")
        if len(clean) > len(best):
            best = clean
    return best

print(longest_word("Wow, programming is wonderful!"))
print(longest_word("I am ok"))
```

Output:

```text
programming
am
```

`strip` can be given the characters to remove from the ends: `"wonderful!".strip(".,!?")` is `"wonderful"`. "programming" (11 letters) beats "wonderful" (9). In the second test, "am" and "ok" both have 2 letters; the `>` (not `>=`) keeps the first one found.
:::
:::
