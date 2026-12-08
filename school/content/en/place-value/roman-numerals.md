Look at an old clock in a church tower, the end of a film, or the name of a king or queen, and you may see letters where you expect numbers: XII on a clock face, MCMXCIX at the end of a film, Henry VIII. These are **Roman numerals**, the way numbers were written in ancient Rome and in Europe for more than a thousand years afterwards.

In this lesson you will learn to read and write Roman numerals, and you will find out why our own way of writing numbers, with place value and zero, replaced them.

## The seven letters {#sec-letters}

The Roman system uses only seven symbols. Each one always stands for the same number, wherever it is written.

::: definition Roman numerals {#def-roman}
The **Roman numerals** are seven letters with fixed values:

| I | V | X | L | C | D | M |
|---|---|---|---|---|---|---|
| $1$ | $5$ | $10$ | $50$ | $100$ | $500$ | $1000$ |

A number is written by putting these letters side by side. There is no symbol for zero.
:::

A little rhyme can help you remember the order: **I** **V**alue **X**ylophones **L**ike **C**ows **D**o **M**ilk. Notice the pattern: $1, 5, 10, 50, 100, 500, 1000$. Each "one" (I, X, C, M) is ten times the one before, and each "five" (V, L, D) sits halfway.

## Adding letters {#sec-adding}

Usually the letters are written from the biggest to the smallest, and we add them up.

::: theorem The adding rule {#thm-add}
When the letters are written from largest to smallest (left to right), the number is the **sum** of the values of all the letters. A letter may be repeated, but I, X, C and M are written at most three times in a row, and V, L and D are never repeated.
:::

::: proof
Each letter is a group of a fixed size, like coins: X is a ten, V is a five, I is a one. Writing the letters side by side means putting the groups together, so the total is the sum. Repeating V would be pointless, because VV would be $10$, which already has its own letter X.
:::

::: example Reading by adding {#ex-add}
What numbers are (a) XVII; (b) CCLX; (c) MDCLXVI?
::: solution
(a) $\text{X} + \text{V} + \text{I} + \text{I} = 10 + 5 + 1 + 1 = 17$.

(b) $\text{C} + \text{C} + \text{L} + \text{X} = 100 + 100 + 50 + 10 = 260$.

(c) $1000 + 500 + 100 + 50 + 10 + 5 + 1 = 1666$. (This uses each of the seven letters once, from largest to smallest.)
:::
:::

## Subtracting letters {#sec-subtracting}

Four would be IIII, and nine would be VIIII. To keep numbers shorter, the Romans and the people after them often used a second rule.

::: theorem The subtracting rule {#thm-subtract}
When a smaller letter is written just **before** a larger one, the smaller one is **subtracted** from the larger one. Only six such pairs are used:

| IV | IX | XL | XC | CD | CM |
|---|---|---|---|---|---|
| $4$ | $9$ | $40$ | $90$ | $400$ | $900$ |
:::

::: proof
IV is "one before five", that is, one less than five: $5 - 1 = 4$. In the same way IX is $10 - 1 = 9$, XL is $50 - 10 = 40$, XC is $100 - 10 = 90$, CD is $500 - 100 = 400$ and CM is $1000 - 100 = 900$. In each pair, the small letter is a I, X or C, and the big letter is one of the next two letters up, so there is never more than one way to read it.
:::

::: example Reading with both rules {#ex-both}
What numbers are (a) XIV; (b) XLIX; (c) MCMXCIX?
::: solution
Look for the subtracting pairs first, then add everything up.

(a) X | IV: $10 + 4 = 14$.

(b) XL | IX: $40 + 9 = 49$.

(c) M | CM | XC | IX: $1000 + 900 + 90 + 9 = 1999$.
:::
:::

::: quiz
What number is XC?
- [ ] $110$
- [x] $90$
- [ ] $60$
- [ ] $9$
::: solution
X (10) is written before the bigger letter C (100), so it is subtracted: $100 - 10 = 90$.
:::
:::

## Writing Roman numerals {#sec-writing}

The safest way to write a number in Roman numerals uses place value! Split the number into thousands, hundreds, tens and ones, write each part in Roman numerals, and put the parts side by side.

::: theorem Writing a number in Roman numerals {#thm-write}
To write a number from 1 to 3999:

1. partition it into thousands, hundreds, tens and ones;
2. write each part using the table below;
3. write the parts in order, thousands first.

| | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| ones | I | II | III | IV | V | VI | VII | VIII | IX |
| tens | X | XX | XXX | XL | L | LX | LXX | LXXX | XC |
| hundreds | C | CC | CCC | CD | D | DC | DCC | DCCC | CM |
| thousands | M | MM | MMM | | | | | | |
:::

::: proof
Each row of the table uses the same pattern with different letters: the ones use I, V, X; the tens use X, L, C; the hundreds use C, D, M. Every entry is built with the adding and subtracting rules, so it has the right value. Writing the parts from thousands down to ones puts the letters from largest to smallest, so a reader can add them up (and spot the subtracting pairs) to get back the number.
:::

::: widget placevalue
number: 49
places: 2
caption: $49$ is 4 tens and 9 ones, so in Roman numerals it is XL (40) followed by IX (9): XLIX. Build $94$ and write it the same way. Then try $38$ and $83$.
:::

::: example Writing years {#ex-years}
Write (a) $2024$ and (b) $1945$ in Roman numerals.
::: solution
(a) $2024 = 2000 + 0 + 20 + 4$. That is MM, nothing for the hundreds, XX and IV: **MMXXIV**.

(b) $1945 = 1000 + 900 + 40 + 5$. That is M, CM, XL and V: **MCMXLV**.
:::
:::

::: warning Do not take one away from anything
It is tempting to write $49$ as IL ("one before fifty") or $99$ as IC. These are not used. Only the six pairs IV, IX, XL, XC, CD and CM are allowed. Use place value instead: $49 = 40 + 9$, so XLIX; $99 = 90 + 9$, so XCIX.
:::

::: remark Four on a clock
Many clock faces show four as IIII instead of IV. Both ways of writing four have been used for a long time. In this lesson we always use IV, the usual way today.
:::

## Why place value is better {#sec-better}

Look at $1888$. In our digits it takes 4 symbols. In Roman numerals it is MDCCCLXXXVIII: 13 letters.

::: widget placevalue
number: 1888
places: 4
caption: $1888$ needs only four digits, because each digit's place says what it is worth. In Roman numerals it is M + DCCC + LXXX + VIII = MDCCCLXXXVIII. Change the blocks and work out the Roman numeral for your new number.
:::

Place value with the ten digits $0$ to $9$ has big advantages over Roman numerals:

- **Short.** A number up to 9999 never needs more than 4 digits.
- **Easy to compare.** More digits means bigger (see [[place-value/comparing-large-numbers]]). With Roman numerals, MCM ($1900$) has 3 letters and DCCCLXXXVIII ($888$) has 12.
- **No limit.** With only the seven letters, the largest number you can write in the usual way is MMMCMXCIX, which is $3999$. With digits you can always add another place.
- **Easy to calculate.** Column addition and subtraction work because digits in the same place line up. There is no column method for Roman numerals: the Romans did their sums on counting boards or an abacus and only wrote down the answers.
- **Zero.** Our system has a digit $0$ to hold an empty place. The Roman system has no zero at all.

::: example A Roman sum {#ex-sum}
Work out CXXIV + LXXVIII and write the answer in Roman numerals.
::: solution
Lining up the letters does not help: the two numbers have 5 and 7 letters, and letters in the same position mean different things. So change to digits first.

CXXIV is C | XX | IV $= 100 + 20 + 4 = 124$. LXXVIII is L | XX | VIII $= 50 + 20 + 8 = 78$.

$124 + 78 = 202$.

$202 = 200 + 2$, which is CC and II: **CCII**.

Notice that the easiest way to do a Roman sum is to leave Roman numerals behind.
:::
:::

::: application Where Roman numerals are still used
Roman numerals are still used where they look grand or where the number is just a label: clock faces, the names of kings and queens (Elizabeth II), chapter numbers in books, the year at the end of a film or on a building, and the numbering of big sporting events.
:::

::: history From Rome to Fibonacci
Roman numerals were used across the Roman Empire and carried on in Europe long after it ended. Meanwhile, mathematicians in India had invented the digits $1$ to $9$ with a zero and place value, and these spread through the Arabic-speaking world. In 1202 Leonardo of Pisa, known as Fibonacci, explained them to European readers in his book *Liber Abaci* and showed how much easier they made calculating. Over the next few hundred years they slowly replaced Roman numerals for everyday sums.
:::

::: note For parents and teachers
Roman numerals are a great way to see what place value does for us. Let children try adding CXXIV and LXXVIII without changing to digits; they soon see why merchants switched. Common mistakes: using IL or IC, writing IIII for 4 or VV for 10, and reading the subtracting pairs as additions (XC as 110). Writing a number by place value first (thousands, hundreds, tens, ones) avoids most of these.
:::

## Where this leads {#sec-leads}

The idea that a digit's place gives its value is what makes [[written-methods/column-addition]] and [[place-value/multiplying-by-10-100-1000]] work. The Babylonians had place value too, but with sixty instead of ten, and we still use it for minutes and seconds (see [[measurement/time-and-timetables]]).

::: summary
- I, V, X, L, C, D, M stand for $1, 5, 10, 50, 100, 500, 1000$.
- Letters written from largest to smallest are added: XVII $= 17$.
- A smaller letter before a larger one is subtracted, in six pairs: IV, IX, XL, XC, CD, CM.
- To write a number, split it into thousands, hundreds, tens and ones and write each part.
- I, X, C, M at most three times in a row; V, L, D never repeated.
- Roman numerals have no zero, no place value and are hard to calculate with; our digits are shorter and work for any size.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-xiv level=1 check="14"}
What number is XIV?
::: solution
X | IV: $10 + 4 = 14$.
:::
:::

::: exercise {#exr-lxxvi level=1 check="76"}
What number is LXXVI?
::: solution
All the letters go from largest to smallest, so add them: $50 + 10 + 10 + 5 + 1 = 76$.
:::
:::

::: exercise {#exr-write-39 level=1}
Write $39$ in Roman numerals.
::: solution
$39 = 30 + 9$. Thirty is XXX and nine is IX. So $39$ is **XXXIX**.
:::
:::

::: exercise {#exr-cdxc level=2 check="490"}
What number is CDXC?
::: solution
CD | XC: $400 + 90 = 490$.
:::
:::

::: exercise {#exr-year level=2 check="2026"}
What year is MMXXVI?
::: solution
MM | XX | VI: $2000 + 20 + 6 = 2026$.
:::
:::

::: exercise {#exr-write-444 level=2}
Write $444$ in Roman numerals.
::: solution
$444 = 400 + 40 + 4$. That is CD, XL and IV: **CDXLIV**.
:::
:::

::: exercise {#exr-mcmxlv level=2 check="1945"}
What year is MCMXLV?
::: solution
M | CM | XL | V: $1000 + 900 + 40 + 5 = 1945$.
:::
:::

::: exercise {#exr-longest level=3 check="88"}
Which whole number from 1 to 100 has the longest Roman numeral?
::: hint
Look at the table in [[#thm-write]]. Which ones part has the most letters? Which tens part has the most letters?
:::
::: solution
For the ones, the longest part is VIII (8), with 4 letters. For the tens, the longest part is LXXX (80), with 4 letters. Together, $88$ is LXXXVIII, with 8 letters. Every other number up to 100 is shorter, because its tens part or its ones part (or both) has fewer letters. The answer is $88$.
:::
:::

::: exercise {#exr-three-letters level=3 check="3000"}
Using the usual rules, what is the largest number that can be written with exactly three Roman letters?
::: hint
Which letter is worth the most? How many times in a row may it be written?
:::
::: solution
M is the biggest letter, and it may be written three times in a row: MMM $= 3000$. Any other three letters are worth less: for example MMD is $2500$ and MMC is $2100$. The answer is $3000$.
:::
:::
