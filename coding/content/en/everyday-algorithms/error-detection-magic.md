Here is a magic trick you can learn in ten minutes. Your friend lays out 25 cards in a 5 × 5 square, each one either colour side up or white side up, however they like. "Too easy," you say, and add another row and another column of cards, "to make it harder". You turn your back. Your friend secretly flips **one** card over. You turn round, look for a moment… and point straight at the card that was flipped.

Your friend will want to know how you did it. The secret is not magic at all: it is the same idea that computers use, billions of times a second, to check that nothing has gone wrong when they store or send information. In this chapter we learn the trick, find out why it always works, and then meet its cousins: the extra bit that guards each byte, and the last digit of every barcode.

You need: 36 cards that are a different colour on each side (cut squares from a cereal box and colour one side, or use playing cards face up and face down), and a friend to fool.

## Even and odd {#sec-parity}

The whole trick depends on one simple idea.

::: definition Parity {#def-parity}
The **parity** of a group of things says whether there is an **even** or an **odd** number of them. Even numbers are 0, 2, 4, 6, …; odd numbers are 1, 3, 5, 7, …
:::

For the trick, we look at each row and each column and ask: is the number of **coloured** cards in it even or odd?

The most important fact is this: if you flip one card in a row, the number of coloured cards in that row goes up by one or down by one — and that **always** changes even into odd, or odd into even.

## Setting up the trick {#sec-setup}

When your friend has laid out their 5 × 5 square, you add a sixth card to the end of each row, and a sixth row along the bottom. You pretend to place them at random, but you are following a rule.

::: algorithm Adding the parity cards {#alg-parity}
1. For each of the five rows: count the coloured cards. If the count is **odd**, put a **coloured** card at the end of the row; if it is even, put a **white** card. Now every row has an even number of coloured cards.
2. For each of the six columns (including the new one): count the coloured cards. If the count is odd, put a coloured card at the bottom; if even, a white one. Now every column has an even number of coloured cards — and so does the new bottom row.
:::

The extra cards are called **parity cards** (or, in a computer, **parity bits**). They hold no information of their own: they are only there to make every count even.

::: example Setting up a square {#ex-setup}
Your friend lays out this square (1 = coloured, 0 = white). Add the parity cards.

```text
0 1 1 0 0
1 0 0 0 1
0 0 0 0 1
1 1 1 1 1
1 0 0 0 0
```

::: solution
Rows: the first row has 2 coloured cards (even), so add 0. The second has 2: add 0. The third has 1 (odd): add 1. The fourth has 5 (odd): add 1. The fifth has 1 (odd): add 1.

Columns of the new 5 × 6 square: column 1 has 0 + 1 + 0 + 1 + 1 = 3 (odd): add 1. Column 2 has 2: add 0. Column 3 has 2: add 0. Column 4 has 1: add 1. Column 5 has 3: add 1. Column 6 (the new parity cards) has 0 + 0 + 1 + 1 + 1 = 3: add 1.

```text
0 1 1 0 0 | 0
1 0 0 0 1 | 0
0 0 0 0 1 | 1
1 1 1 1 1 | 1
1 0 0 0 0 | 1
----------+--
1 0 0 1 1 | 1
```

Check: the rows have 2, 2, 2, 6, 2 and 4 coloured cards, and the columns have 4, 2, 2, 2, 4 and 4. All even.
:::
:::

Notice the corner card. We chose it to make column 6 even — and the bottom row came out even too, without our doing anything. That is not luck: it always happens ([[#ex-corner]] asks you to explain why).

## Finding the flipped card {#sec-finding}

Now your friend flips one card while your back is turned.

::: theorem One flip shows itself {#thm-one-flip}
If exactly one card in the 6 × 6 square is flipped, then exactly one row and exactly one column have an odd number of coloured cards. The flipped card is where that row and that column cross.
:::

::: proof
Before the flip, every row and every column was even. The flipped card belongs to one row and one column. Flipping it changes the count in its row by one, making that row odd, and in its column by one, making that column odd. Every other row and column does not contain the card, so its count is unchanged and still even.
:::

::: example Spot the flip {#ex-spot}
Your friend has flipped one card of the square above. Now it looks like this. Which card was flipped?

```text
0 1 1 0 0 0
1 0 0 1 1 0
0 0 0 0 1 1
1 1 1 1 1 1
1 0 0 0 0 1
1 0 0 1 1 1
```

::: solution
Count the coloured cards in each row: 2, **3**, 2, 6, 2, 4. Row 2 is odd. Count each column: 4, 2, 2, **3**, 4, 4. Column 4 is odd. The flipped card is in **row 2, column 4**: it was white and is now coloured. Turn it back and all the counts are even again.
:::
:::

You can scan quickly with practice: run your eyes along each row looking for the odd one, then down each column. Magicians often pretend to concentrate hard, wave their hands and "read the cards' vibrations" while they count.

Try it in the figure. The pixels are the cards: black is coloured, white is white. Beside each row are its pixels as 0s and 1s.

::: widget pixels
image: 011000; 100010; 000011; 111111; 100001; 100111
palette: white; black
view: bits
edit: true
caption: The square from [[#ex-setup]], with its parity cards. Ask someone to click one pixel while you look away, then find it by counting the black pixels in each row and column. What happens if they click two pixels in the same row?
:::

::: quiz
After a flip, you count the rows and find that **every** row is even, but two columns are odd. What could have happened?
- [ ] Exactly one card was flipped.
- [x] Two cards in the same row were flipped.
- [ ] No card was flipped.
- [ ] The corner card was flipped.
::: solution
One flip would make exactly one row odd. Two flips in the same row change that row's count by two, which keeps it even, but each changes its own column, so two columns become odd. You know *something* went wrong, but you cannot tell which two cards in which row.
:::
:::

::: warning Parity can be fooled
The trick only works for **one** flipped card. Two flips in the same row cancel each other out in that row; four flips at the corners of a rectangle leave every row and every column even, so nobody would ever know. Parity is good at **detecting** a single mistake, and with rows and columns it can even **correct** one, but it is not a guarantee against everything. Computers that must be very reliable use cleverer codes with more check bits.
:::

## Parity in computers {#sec-bits}

Inside a computer, everything is stored as **bits**: 0s and 1s, like our white and coloured cards. When bits travel along a wire, or sit in memory for a long time, one of them occasionally flips by accident — because of electrical noise, a scratch on a disc, or even a particle from space hitting a memory chip. A parity bit catches such a flip.

The letter A, for example, is stored as the 7 bits `1000001` (this is its ASCII code, the number 65). It has two 1s, which is even, so with **even parity** the computer adds a parity bit of 0 and sends 8 bits. If the receiver counts an odd number of 1s, it knows a bit has flipped on the way, and asks for the letter to be sent again.

::: example Parity bits for letters {#ex-letters}
Using even parity, what parity bit is added to each of these 7-bit codes? (a) C = `1000011`; (b) H = `1001000`; (c) K = `1001011`.

::: solution
Count the 1s and choose the parity bit that makes the total even.

| letter | code | number of 1s | parity bit |
|---|---|---|---|
| C | `1000011` | 3 (odd) | **1** |
| H | `1001000` | 2 (even) | **0** |
| K | `1001011` | 4 (even) | **0** |

A single parity bit on a row can tell **that** a bit flipped, but not **which** one. Our 6 × 6 card square can tell which one, because every card is checked twice: once by its row and once by its column.
:::
:::

::: widget binary
bits: 7
value: 65
hex: false
ascii: true
caption: The letter A as 7 bits. Count the 1s: two, so its parity is even. Flip any one switch: the letter changes, and the number of 1s becomes odd. A parity check would notice the mistake. Now flip a second switch. Can a parity check still tell?
:::

::: history
In the 1940s, Richard Hamming worked at Bell Telephone Laboratories with early relay computers that checked their data with parity-like codes. When a check failed at the weekend, when no operator was there, the computer simply stopped the job and moved on, and Hamming would come in on Monday to find his work had not been done. Frustrated, he asked: if the machine can tell that something is wrong, why can it not work out where the mistake is and fix it? His answer, published in 1950, was the **Hamming code**, which uses several cleverly overlapping parity bits to find and correct any single flipped bit — the same idea as rows and columns in our card trick. Error-correcting codes that grew out of his work protect data in computer memory, in messages from space probes and in QR codes.
:::

## Check digits on barcodes {#sec-barcodes}

People make mistakes too — especially when typing long numbers. The barcode on a book or a box of cereal has a number under it, usually 13 digits long. The last digit is a **check digit**: it is worked out from the other twelve, just as a parity card is worked out from its row.

::: definition Check digit {#def-check-digit}
A **check digit** is an extra digit added to the end of a number, calculated from the other digits by a fixed rule. If someone makes a mistake when reading or typing the number, the rule usually no longer fits, and the mistake is spotted.
:::

For 13-digit barcodes (called EAN-13; the same rule is used for 13-digit book numbers, ISBNs), the rule is:

::: algorithm The barcode check {#alg-ean}
1. Multiply the digits in turn by 1, 3, 1, 3, 1, 3, … (the 1st digit by 1, the 2nd by 3, the 3rd by 1, and so on).
2. Add up all the answers.
3. For a correct 13-digit number, the total of all 13 digits is a **multiple of 10** (it ends in 0).
4. To *make* the check digit for 12 digits: add up as in steps 1–2; the check digit is the number you must add to reach the next multiple of 10 (0 if the total already ends in 0).
:::

::: example Making a check digit {#ex-make}
A new book's barcode starts 978123456789. What is its check digit?

::: solution
| digit | 9 | 7 | 8 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| times | 1 | 3 | 1 | 3 | 1 | 3 | 1 | 3 | 1 | 3 | 1 | 3 |
| answer | 9 | 21 | 8 | 3 | 2 | 9 | 4 | 15 | 6 | 21 | 8 | 27 |

The total is 9 + 21 + 8 + 3 + 2 + 9 + 4 + 15 + 6 + 21 + 8 + 27 = 133. The next multiple of 10 is 140, and 140 − 133 = 7. The check digit is **7**: the full barcode number is 9781234567897.
:::
:::

::: example Catching a typing mistake {#ex-catch}
A shop assistant types the barcode 9781234567897 by hand but hits an 8 instead of the 3: 9781284567897. Does the check catch it?

::: solution
The 3 was the 6th digit, which is multiplied by 3. Changing it from 3 to 8 makes it worth 24 instead of 9, so the total goes up by 15, from 140 to **155**. That does not end in 0, so the till beeps: "invalid barcode". The assistant looks again and finds the mistake.

The rule catches **every** mistake in a single digit, because changing one digit changes the total by an amount that never ends in 0. It also catches most swaps of two neighbouring digits (typing 98 instead of 89), which is why the digits are multiplied by 1 and 3 instead of all by 1: with all 1s, a swap would not change the total at all.
:::
:::

::: application Check digits around you
Check digits guard many numbers you will meet: the 13-digit numbers on barcodes and books, bank card numbers (with a rule called the Luhn check), bank account numbers in many countries, and many identity numbers. When you type a card number into a website and it says "invalid" before you have even pressed *pay*, the website has done a check-digit calculation. The check does not prove the number belongs to anyone; it only catches slips of the finger.
:::

## Try it yourself {#sec-try}

**Perform the trick.** Practise on your own first until you can find the flip quickly. Then perform it for your family. Tip: let your audience build the 5 × 5 square, and make a show of adding your "extra row and column, to make it harder". Afterwards, explain the secret, and let them try it on you.

**Bigger squares.** Does the trick work with a 7 × 7 square plus parity cards? A 10 × 10? What is the smallest square you can do it with?

**Barcode detective.** Find three barcodes at home (on books, food packets, toys). Check each one with the rule. Do all their totals end in 0? Then change one digit on paper and see that the check fails.

## Where this leads {#sec-leads}

In [[binary-and-data]] you learn how letters, numbers and pictures are stored as bits — the bits that parity protects. In [[data-representation]] you will see check digits and parity again, along with how data is compressed. [[how-the-internet-works]] shows messages being sent as packets, each with its own check so that damaged packets can be sent again. The full story of Hamming codes is part of university computer science.

::: summary
- **Parity** says whether a count is even or odd. Flipping one item always changes the parity.
- In the magic trick, the added **parity cards** make every row and column even. One flipped card makes exactly one row and one column odd, and the card is where they cross.
- Parity **detects** a single mistake; with both rows and columns it can also say **where** it is, so it can be **corrected**. Two or more mistakes can cancel and go unnoticed.
- Computers add **parity bits** to data to catch bits that flip by accident. Richard Hamming's codes (1950) find and correct a single wrong bit.
- **Check digits**, like the last digit of a 13-digit barcode, catch typing mistakes: the weighted total of the digits must end in 0.
:::

## Exercises

::: exercise The missing card {level=1}
A row of five cards is coloured, white, coloured, coloured, white. Should its parity card be coloured or white?

::: solution
It has 3 coloured cards, which is odd, so the parity card must be **coloured**, making 4 coloured cards (even).
:::
:::

::: exercise Find the flip {level=1}
This 6 × 6 square had every row and column even. Then one card was flipped. Which one? (1 = coloured.)

```text
0 1 1 0 0 0
1 0 0 0 1 0
0 0 0 0 1 1
1 1 1 1 1 1
0 0 0 0 0 1
1 0 0 1 1 1
```

::: solution
Rows: 2, 2, 2, 6, **1**, 4 — row 5 is odd. Columns: **3**, 2, 2, 2, 4, 4 — column 1 is odd. The flipped card is in **row 5, column 1**: it was coloured and is now white.
:::
:::

::: exercise A parity bit {level=1 check="1"}
Using even parity, what parity bit is added to the 7 bits `1011000`? (Enter 0 or 1.)

::: solution
`1011000` has three 1s, which is odd, so the parity bit is **1**, making four 1s.
:::
:::

::: exercise Two flips {level=2}
Your friend cheats and flips two cards in the same column. What do you see when you count the rows and columns? Can you find the two cards?

::: solution
The column with the two flips changes by two, so it stays **even**. Each of the two flipped cards is in a different row, so **two rows** become odd. You can tell that something is wrong, and which two rows contain flipped cards, but every column is even, so you cannot tell which column they are in. You cannot find the cards.
:::
:::

::: exercise A check digit {level=2 check="9"}
Work out the check digit for the 12 digits 500012345678. (Enter the check digit.)

::: solution
Multiply by 1, 3, 1, 3, …: 5, 0, 0, 0, 1, 6, 3, 12, 5, 18, 7, 24. Total: 81. The next multiple of 10 is 90, and 90 − 81 = **9**. The full number is 5000123456789.
:::
:::

::: exercise Is it a real barcode? {level=2}
Which of these barcode numbers pass the check? (a) 4012345678901; (b) 9871234567897.

::: solution
(a) Weighted digits: 4, 0, 1, 6, 3, 12, 5, 18, 7, 24, 9, 0, 1. Total 90, which ends in 0: **passes**.
(b) Weighted digits: 9, 24, 7, 3, 2, 9, 4, 15, 6, 21, 8, 27, 7. Total 142, which does not end in 0: **fails**. (It is the barcode of [[#ex-make]] with the 7 and 8 swapped, and the check catches the swap.)
:::
:::

::: exercise The lucky corner {level=3 #ex-corner}
When setting up the trick, we choose the corner card to make **column 6** even. Explain why the bottom row then always comes out even as well.

::: solution
Count all the coloured cards in the first five rows, including column 6. Each of these five rows is even, so the total is even. Now look at the bottom row's first five cards: each one makes its column (1 to 5) even, so the bottom row's first five cards together have the same parity as the coloured cards above them in columns 1 to 5. The corner card has the same parity as the column-6 cards above it. So the whole bottom row has the same parity as all the coloured cards in the first five rows — which is even. Whichever way you count, rows first or columns first, the total of the whole square must be even, and that forces the last row and last column to agree.
:::
:::

::: exercise A swap that slips through {level=3}
The barcode 5000123456789 passes the check. Someone swaps its first two digits by mistake, giving 0500123456789. Does the check catch it? Explain why, and find which pairs of neighbouring digits can be swapped without the check noticing.

::: solution
The original total is 90. In the swapped number, the first two digits are worth 0 × 1 + 5 × 3 = 15 instead of 5 × 1 + 0 × 3 = 5: the total goes up by 10, to 100, which still ends in 0. The check does **not** catch it. Swapping neighbours $a$ and $b$ changes the total by $2 \times (b - a)$ or $2 \times (a - b)$; this ends in 0 only when $a$ and $b$ differ by 5. So swaps of 0 and 5, 1 and 6, 2 and 7, 3 and 8, or 4 and 9 slip through; every other swap of different neighbouring digits is caught.
:::
:::
