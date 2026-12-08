Leo finds a note pushed under his bedroom door. It says:

```text
8  5  12  12  15
```

Is it a phone number? A sum? Then Leo remembers the code he made up with his sister: **A is 1, B is 2, C is 3**, and so on to Z, which is 26. So 8 is H, 5 is E, 12 is L, 12 is L again and 15 is O. The note says **HELLO**.

Leo and his sister have just done what every computer does with every message, email and story. A computer can only store numbers, and we saw in the last two chapters that it stores them as bits. So to store a letter, it must first turn the letter into a number. In this chapter we meet the numbers that computers really use for letters, and find out how the same idea stretches to every alphabet in the world and even to emoji.

## Letters need numbers {#sec-codes}

Every letter, digit, space and punctuation mark is called a **character**. To store characters as numbers, we need a table that gives each one its own number. The table is only useful if everyone uses the **same** table: if Leo's sister used A = 1 and Leo used A = 0, every word would come out wrong.

::: definition Character code {#def-character-code}
A **character code** is a table that gives every **character** (letter, digit, space or punctuation mark) its own number. To store a message, a computer stores the number of each character, in order.
:::

Leo's code (A = 1, B = 2, …, Z = 26) is a character code, a very small one. Let's use it first.

::: example Encoding a word with A = 1 {#ex-a1-encode}
Turn the word **BAG** into numbers with the code A = 1, B = 2, …, Z = 26.

::: solution
Count along the alphabet: B is the 2nd letter, A is the 1st and G is the 7th. So BAG is **2 1 7**.

It helps to write the alphabet out with the numbers underneath, at least the first part:

| A | B | C | D | E | F | G | H | I | J | K | L | M |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |

| N | O | P | Q | R | S | T | U | V | W | X | Y | Z |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 |
:::
:::

Leo's code is fine for notes in capital letters. But a computer needs much more. It must store **small letters** as well as capitals, because "Sam" and "sam" are different. It needs the **space** between words, the **digits** 0 to 9, and punctuation: full stops, commas, question marks, brackets. And all the computers in the world must use the same table, or an email sent from one would be nonsense on another.

## ASCII: the computer's alphabet {#sec-ascii}

In the 1960s, computer makers agreed on a shared table called **ASCII** (say "ASK-ee"). It is still at the heart of how computers store text today.

::: definition ASCII {#def-ascii}
**ASCII** is a character code that gives a number from 0 to 127 to each capital letter, small letter, digit, punctuation mark and the space, and to a few special signals. Every ASCII number fits in one byte.
:::

Here are the capital letters:

| A | B | C | D | E | F | G | H | I | J | K | L | M |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 65 | 66 | 67 | 68 | 69 | 70 | 71 | 72 | 73 | 74 | 75 | 76 | 77 |

| N | O | P | Q | R | S | T | U | V | W | X | Y | Z |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 78 | 79 | 80 | 81 | 82 | 83 | 84 | 85 | 86 | 87 | 88 | 89 | 90 |

The capitals start at **65** and go up by one: A is 65, B is 66, and so on to Z, which is 90. You don't need to learn the whole table. If you remember that A is 65, you can count on to find any other capital letter.

The small letters start at **97**: a is 97, b is 98, up to z, which is 122. And some other useful codes:

| character | space | ! | . | ? | 0 | 1 | 9 |
|---|---|---|---|---|---|---|---|
| ASCII code | 32 | 33 | 46 | 63 | 48 | 49 | 57 |

::: example Storing CAT {#ex-cat}
What numbers does a computer store for the word **CAT**? Write each one as a byte.

::: solution
Count on from A = 65: C is 67, A is 65 and T is 84. Each number is stored as 8 bits. Using the card method from [[binary-and-data/counting-in-binary]]:

| letter | code | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|---|
| C | 67 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 1 |
| A | 65 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 1 |
| T | 84 | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 0 |

So CAT is stored as the three bytes **01000011 01000001 01010100**. Check T: 64 + 16 + 4 = 84.
:::
:::

::: example Reading a message {#ex-hi}
A computer has stored the codes **72 105 33**. What does the message say?

::: solution
- 72: count on from A = 65. 65 is A, 66 B, 67 C, 68 D, 69 E, 70 F, 71 G, **72 H**.
- 105: this is more than 97, so it is a small letter. 97 is a, so 105 is 8 letters later: b, c, d, e, f, g, h, **i**.
- 33: from the table of other codes, this is **!**.

The message is **Hi!**
:::
:::

The figure shows one byte as eight switches, with the number it makes and the ASCII character for that number.

::: widget binary
bits: 8
value: 65
hex: false
ascii: true
caption: The switches show 01000001, which is 65, and the character A. Press +1 to walk through B, C, D… Then make 97 (small a) by switching on the 32 as well. Which single switch turns any capital letter into its small letter?
:::

## Capitals and small letters {#sec-case}

Look at A and a: their codes are 65 and 97. B and b are 66 and 98. In every pair the small letter's code is **32 more** than the capital's. That is not an accident: the people who designed ASCII arranged it on purpose.

::: theorem From capital to small letter {#thm-plus-32}
In ASCII, the code of a small letter is the code of its capital letter **plus 32**. In binary, the two codes are the same except for the bit with place value 32, which is 0 in the capital and 1 in the small letter.
:::

::: proof
The capitals A to Z run from 65 to 90 and the small letters a to z run from 97 to 122, in the same order, so each pair is 97 − 65 = 32 apart. In binary, A is 01000001 and a is 01100001: the only difference is the third bit from the left, which has place value 32. The capitals never use that bit (they all lie between 64 and 95, so 64 is on and 32 is off), so adding 32 just switches it on without causing any carries.
:::

::: example Finding a small letter {#ex-small-g}
What is the ASCII code of small **g**?

::: solution
Capital G is 71 (count on from A = 65: A, B, C, D, E, F, G is the 7th letter, so 65 + 6 = 71). Small g is 71 + 32 = **103**.
:::
:::

Because their codes are different, a computer treats capitals and small letters as **different characters**. To a computer, "Cat", "cat" and "CAT" are three different words. That is why a password usually has to be typed with exactly the right capitals.

::: quiz
What is the ASCII code of the letter E?
- [ ] 5
- [x] 69
- [ ] 101
- [ ] 70
::: solution
A is 65, and E is 4 letters after A, so E is 65 + 4 = **69**. Small e would be 69 + 32 = 101, and 5 is E's number in Leo's code, not ASCII.
:::
:::

::: warning The digit 7 is not the number 7
When you type the digit **7** on a keyboard, the computer stores the **character** 7, whose ASCII code is **55**, not 7. The digits 0 to 9 have codes 48 to 57. So the text "7" and the number 7 are stored as different bytes. This catches out many programmers: if a program reads "7" and "1" as text and joins them with +, it gets "71", not 8. A program must first turn text into a number before it can do sums with it.
:::

## How big is a piece of text? {#sec-size}

Every ASCII character, **including every space and every punctuation mark**, takes one byte. So to find the size of a short message, we just count its characters.

::: example Counting the bytes {#ex-count-bytes}
How many bytes does the message **HELLO WORLD** take?

::: solution
Count every character: H, E, L, L, O, space, W, O, R, L, D. That is 5 + 1 + 5 = **11 bytes**, which is 11 × 8 = 88 bits. The space counts: it has its own code, 32.
:::
:::

Here is a short Python program that shows the ASCII code of each character in a word. You don't need to type it yet; just see that the computer gives the same codes as our table. `ord` means "the number of this character".

```python
for letter in "Cat":
    print(letter, ord(letter))
```

Output:

```text
C 67
a 97
t 116
```

C is a capital, so its code is 67. The a and t are small letters, so their codes are above 96. Going the other way, `chr` turns a number back into a character: `print(chr(72) + chr(105) + chr(33))` shows `Hi!`, just like our example.

## Every language in the world {#sec-unicode}

ASCII has only 128 codes, which is plenty for English. But what about é in French, ñ in Spanish, the Greek alphabet, Arabic, Hindi, Japanese, or Chinese, which has many thousands of characters? And what about emoji?

For many years, different countries used different tables, and a message sent from one country could turn into nonsense on a computer in another. The answer was to make **one** table for the whole world.

::: definition Unicode {#def-unicode}
**Unicode** is a character code that gives a number to every character of every writing system in the world, as well as symbols and emoji. Its first 128 numbers are the same as ASCII.
:::

As of 2026, Unicode has more than 150,000 characters, and new ones (especially emoji) are added most years. Some examples:

| character | what it is | Unicode number |
|---|---|---|
| A | capital A (the same as ASCII) | 65 |
| é | e with an accent, used in French | 233 |
| ñ | n with a tilde, used in Spanish | 241 |
| 中 | the Chinese character for "middle" | 20,013 |
| 😀 | grinning face emoji | 128,512 |

Numbers as big as 20,013 or 128,512 do not fit in one byte, whose biggest number is 255. So these characters take **more than one byte** each: 中 takes 3 bytes and 😀 takes 4 bytes in the most common way of storing Unicode. That is why a message full of emoji uses more storage than the same number of plain letters.

::: history
**ASCII** was published in **1963** by the American Standards Association. Before it, different makes of computer and teleprinter used different codes, so they could not easily send text to each other. ASCII gave everyone the same numbers for English letters, digits and punctuation. The first version of **Unicode** was published in **1991**, so that computers everywhere could store every language with one shared table. Because Unicode kept ASCII's numbers for its first 128 characters, A is still 65 today.
:::

## Try it yourself

**Secret notes.** Write a short note to a friend or grown-up in ASCII codes: "72 73" is HI. Ask them to write back the same way. For a harder challenge, write the codes in binary bytes.

**Your initials as a bracelet.** Find the ASCII codes of your initials and write them as bytes. Thread a bracelet with beads of two colours, one colour for 0 and another for 1, with a different bead between the letters. For example, AB would be 01000001 then 01000010.

**Keyboard hunt.** Count how many different characters are printed on a computer keyboard (don't forget that most keys have a capital and a small letter, or two symbols). Is it more or less than the 128 places in ASCII?

## Where this leads

Now that letters are numbers, we can do sums with them: in [[binary-and-data/secret-codes]] we shift every letter along the alphabet to make a secret message. In [[binary-and-data/squashing-data]] we will make text take fewer bytes. Later, [[data-representation/characters-and-unicode]] looks at ASCII and Unicode in detail, with Python's `ord` and `chr`, and explains exactly how Unicode characters are turned into bytes.

::: summary
- A **character** is a letter, digit, space or punctuation mark. A computer stores each character as a **number**.
- A **character code** is the table that gives each character its number. Everyone must use the same table.
- In **ASCII**, A is 65, B is 66, … Z is 90; a is 97 … z is 122; the space is 32; the digits 0–9 are 48–57.
- Each ASCII character takes **one byte**, so a message of 11 characters, spaces included, takes 11 bytes.
- A small letter's code is its capital's code **plus 32**, so to a computer "Cat" and "cat" are different.
- The character 7 is stored as 55, not as the number 7.
- **Unicode** has a number for every character in every language, and emoji too. Its first 128 numbers are ASCII. Characters with big numbers need more than one byte.
:::

## Exercises

::: exercise Leo's code {level=1}
Leo's sister sends another note in the code A = 1, B = 2, …, Z = 26: **4 15 7**. What does it say?

::: solution
4 is D, 15 is O and 7 is G. The note says **DOG**.
:::
:::

::: exercise The code for D {level=1 check="68"}
What is the ASCII code of the capital letter D? (Enter the number.)

::: solution
Count on from A = 65: A 65, B 66, C 67, **D 68**.
:::
:::

::: exercise Your turn to encode {level=1}
Write the word **SUN** in ASCII codes.

::: solution
Count on from A = 65 (or use the table): S is **83**, U is **85** and N is **78**. So SUN is 83 85 78.
:::
:::

::: exercise A small g {level=2 check="103"}
What is the ASCII code of small **g**? (Enter the number.)

::: solution
Capital G is 71, so small g is 71 + 32 = **103**.
:::
:::

::: exercise Counting bytes {level=2 check="12"}
How many bytes does the message **I like cats.** take in ASCII? (Enter the number.)

::: solution
Count every character, including the two spaces and the full stop: I, space, l, i, k, e, space, c, a, t, s, full stop. That is **12** characters, so 12 bytes.
:::
:::

::: exercise Bytes to letters {level=2}
A computer has stored the two bytes **01001000 01101001**. Turn them into numbers, and then into letters.

::: solution
01001000 = 64 + 8 = 72, which is **H**.
01101001 = 64 + 32 + 8 + 1 = 105, which is small **i** (97 is a, so 105 is the 9th small letter).
The message is **Hi**.
:::
:::

::: exercise Zebra before apple {level=3}
A computer sorts words by comparing the codes of their first letters, smallest code first. It sorts **apple**, **Zebra** and **banana** and gets: Zebra, apple, banana. Explain why Zebra comes first. How could the program get the order a person would expect?

::: solution
The codes of the first letters are: a = 97, Z = 90, b = 98. The smallest is 90, so **Zebra** comes first, then apple (97), then banana (98). All capital letters (65 to 90) have smaller codes than all small letters (97 to 122), so any word starting with a capital comes before every word starting with a small letter.

To get the order a person expects (apple, banana, Zebra), the program can compare the words as if they were all in small letters, for example by adding 32 to the code of each capital before comparing.
:::
:::

::: exercise Shouting {level=3}
A program turns a message into capital letters by taking 32 away from the code of every **small letter**, and leaving every other character alone. What does it do to the codes **104 105 33**? What is the message before and after?

::: solution
Before: 104 is h (97 is a, and h is 7 letters later), 105 is i, and 33 is !. The message is **hi!**

The program changes the small letters only: 104 − 32 = 72 (H) and 105 − 32 = 73 (I). The ! is not a small letter, so it stays 33.

After: **72 73 33**, which is **HI!** If the program had taken 32 away from the ! as well, it would have got code 1, which is not a printable character at all. That is why it must check each character first.
:::
:::
