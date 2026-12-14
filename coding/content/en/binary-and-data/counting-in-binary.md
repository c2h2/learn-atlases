Here is a magic trick you can do with five cards. On the first card draw 1 dot. On the next, 2 dots. Then 4, then 8, then 16. Ask a friend to think of any number from 0 to 31 and to show it to you by turning some cards face up and some face down. Whatever number they choose, there is always exactly **one** way to make it, and you can read it back in a flash.

Want to show 11? Turn up the 8, the 2 and the 1: 8 + 2 + 1 = 11. Want 20? Turn up the 16 and the 4. Every card is either **up** or **down**, nothing in between, and that is exactly how a computer stores numbers. Inside it there are millions of tiny switches, and each switch is either **on** or **off**. In this chapter we learn to count the way those switches count. It is called **binary**.

## The dot cards {#sec-cards}

Let's make the cards properly. Take five pieces of card, all the same size. Draw dots on one side only and leave the back blank. Then lay them out in a row with the **biggest card on the left**:

```text
  [16 dots]   [8 dots]   [4 dots]   [2 dots]   [1 dot]
```

Look at the numbers of dots: 1, 2, 4, 8, 16. Each card has **double** the dots of the card on its right. If we wanted a sixth card, it would go on the far left and have 32 dots. A seventh card would have 64, and an eighth card 128.

A card that is face up shows its dots, so it **counts**. A card that is face down shows a blank back, so it **does not count**. We write a face-up card as **1** and a face-down card as **0**. So this row

```text
  [down]   [up]   [down]   [up]   [up]
    0       1       0       1      1
```

is written **01011**. The face-up cards are the 8, the 2 and the 1, and 8 + 2 + 1 = 11. So 01011 in binary is the number eleven.

::: definition Binary number {#def-binary}
A **binary number** is a number written with only two digits, **0** and **1**. Each position has a **place value**: 1 on the right, then 2, 4, 8, 16 and so on, each one double the one before. A 1 means "count this place value" and a 0 means "do not count it".
:::

The numbers we use every day are called **denary** numbers (you may also hear **decimal**). They use ten digits, 0 to 9, and their place values are ones, tens, hundreds, thousands: each place is **ten times** the one before. Binary works the same way, only with **twos**. If you understand that 352 means 3 hundreds, 5 tens and 2 ones, you already understand the idea behind binary.

Sometimes we need to say which kind of number we mean. Then we write a small 2 after a binary number: $1011_2$. Read it as "one, zero, one, one in binary". Never read it as "one thousand and eleven"!

::: theorem Each place value doubles {#thm-doubling}
In a binary number, every place value is **twice** the place value on its right. Starting from the right, the place values are 1, 2, 4, 8, 16, 32, 64, 128, …
:::

::: proof
To get from one card to the next we double the dots: 1 + 1 = 2, 2 + 2 = 4, 4 + 4 = 8, and so on. Only two digits are allowed, 0 and 1, so a place can hold at most one lot of its value. When we need more, we must move to the next card on the left, which is worth exactly two lots of the card before it. That is the same as in denary, where ten ones make one ten. In binary, **two** ones make one two, two twos make one four, and so on.
:::

## From binary to an ordinary number {#sec-to-denary}

To read a binary number, we do what we did with the cards: write the place values above the digits, and add up the place values that have a 1 under them.

::: algorithm Binary to denary {#alg-to-denary}
1. Write the place values 1, 2, 4, 8, … above the digits, starting with **1 above the right-hand digit**.
2. Look at each digit. If it is 1, keep its place value. If it is 0, ignore it.
3. Add up the place values you kept. The total is the number.
:::

::: example Reading 01001 {#ex-01001}
What number is 01001 in binary?

::: solution
Write the place values above the digits:

| place value | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|
| digit | 0 | 1 | 0 | 0 | 1 |

There are 1s under the 8 and the 1. So the number is 8 + 1 = **9**.
:::
:::

::: example Reading 10110 {#ex-10110}
What number is 10110 in binary?

::: solution
| place value | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|
| digit | 1 | 0 | 1 | 1 | 0 |

The 1s are under 16, 4 and 2. So the number is 16 + 4 + 2 = **22**.

Check with the cards: turn up the 16, the 4 and the 2. Count the dots: 22.
:::
:::

Now try it with switches instead of cards. The figure below shows five switches with their place values above them. Click a switch to turn it on (1) or off (0).

::: widget binary
bits: 5
value: 9
hex: false
caption: The switches show 01001, which is 9: the 8 and the 1 are on. Click the switches to make 22, then 31. What is the biggest number you can make with five switches? Press +1 a few times and watch which switches change. Which switch changes every single time?
:::

::: quiz
What number is 00111 in binary?
- [ ] 111
- [ ] 3
- [x] 7
- [ ] 14
::: solution
The 1s are under the place values 4, 2 and 1, and 4 + 2 + 1 = **7**. It is certainly not one hundred and eleven: that is reading the binary digits as if they were denary.
:::
:::

::: warning 101 is not one hundred and one
The most common mistake with binary is to read it as an ordinary number. In binary, 101 means 4 + 0 + 1, which is **five**. It looks like "one hundred and one" only because we are used to denary.

A second mistake is to start the place values at the wrong end. The **1** always goes above the **right-hand** digit, then 2, 4, 8 going left. If you start on the left, 10110 would come out as 1 + 4 + 8 = 13 instead of the right answer, 22. Always write the place values in first.
:::

## Counting up {#sec-counting}

Let's count from zero in binary with four cards (8, 4, 2, 1) and watch what happens.

| number | binary | number | binary |
|---|---|---|---|
| 0 | 0000 | 8 | 1000 |
| 1 | 0001 | 9 | 1001 |
| 2 | 0010 | 10 | 1010 |
| 3 | 0011 | 11 | 1011 |
| 4 | 0100 | 12 | 1100 |
| 5 | 0101 | 13 | 1101 |
| 6 | 0110 | 14 | 1110 |
| 7 | 0111 | 15 | 1111 |

Look down the columns. There are patterns everywhere:

- The **right-hand** digit goes 0, 1, 0, 1, 0, 1, … It changes every time.
- The next digit goes 0, 0, 1, 1, 0, 0, 1, 1, … It changes every **2** steps.
- The next goes 0, 0, 0, 0, 1, 1, 1, 1, … It changes every **4** steps.
- The left-hand digit is 0 for eight numbers, then 1 for eight numbers.

Adding 1 in binary works like the counter on a car's dashboard or a tally of laps. If the right-hand digit is 0, it becomes 1 and we are done. If it is 1, it becomes 0 and we **carry** 1 to the left, just as 9 + 1 in denary makes 0 and carries 1 to the tens. That is why 0111 (seven) turns into 1000 (eight): three 1s all flip to 0, and the carry turns on the 8.

There is one more pattern worth knowing. Every **odd** number (1, 3, 5, 7, …) ends in 1, and every **even** number ends in 0. That makes sense: all the place values except the 1 are even, so the only way to make an odd number is to turn on the 1.

::: example Odd or even? {#ex-odd-even}
Without working out what the numbers are, say which of these are odd: 10111, 11100, 01011, 00001.

::: solution
Look only at the last digit. 10111 ends in 1, so it is **odd**. 11100 ends in 0, so it is even. 01011 ends in 1: **odd**. 00001 ends in 1: **odd** (it is the number 1).

Check by working them out: 10111 = 16 + 4 + 2 + 1 = 23, 11100 = 16 + 8 + 4 = 28, 01011 = 8 + 2 + 1 = 11 and 00001 = 1. Yes: 23, 11 and 1 are odd, and 28 is even.
:::
:::

## From an ordinary number to binary {#sec-to-binary}

Now the other way round. Someone says "show me 13" and we must decide which cards to turn up. We start with the **biggest** card and ask: does it fit?

::: algorithm Denary to binary with the cards {#alg-to-binary}
1. Lay the cards out with the biggest on the left. Start with the biggest card.
2. If the card's value is **not more than** the number that is left, turn it **up** (write 1) and take its value away from the number.
3. Otherwise, leave it **down** (write 0).
4. Move to the next card on the right and repeat from step 2, until every card has been done. The number left at the end should be 0.
:::

::: example Making 13 {#ex-13}
Write 13 as a five-digit binary number.

::: solution
We work from the left, keeping track of what is left to make.

| card | does it fit? | write | left to make |
|---|---|---|---|
| 16 | 16 is more than 13: no | 0 | 13 |
| 8 | yes | 1 | 13 − 8 = 5 |
| 4 | yes | 1 | 5 − 4 = 1 |
| 2 | 2 is more than 1: no | 0 | 1 |
| 1 | yes | 1 | 1 − 1 = 0 |

Reading the "write" column from top to bottom gives **01101**. Check: 8 + 4 + 1 = 13.
:::
:::

::: example Making 27 {#ex-27}
Write 27 in binary with five cards.

::: solution
| card | does it fit? | write | left to make |
|---|---|---|---|
| 16 | yes | 1 | 27 − 16 = 11 |
| 8 | yes | 1 | 11 − 8 = 3 |
| 4 | 4 is more than 3: no | 0 | 3 |
| 2 | yes | 1 | 3 − 2 = 1 |
| 1 | yes | 1 | 0 |

So 27 is **11011**. Check: 16 + 8 + 2 + 1 = 27.
:::
:::

Why do we start with the **biggest** card? Because each card is worth more than all the smaller cards put together: 16 is more than 8 + 4 + 2 + 1, which is 15. So if the 16 fits and we left it down, the small cards could never make up the difference. Starting big means we never have to go back and change our minds.

::: quiz
Which cards do you turn up to show 18?
- [ ] 8, 4, 2, 4
- [x] 16 and 2
- [ ] 16, 1 and 1
- [ ] 8 and 1
::: solution
16 fits into 18, leaving 2. The 8 and the 4 do not fit into 2. The 2 fits, leaving 0. So we turn up **16 and 2**, and 18 is 10010 in binary. Each card can only be used once, and there is only one card of each size, which is why "16, 1 and 1" is not allowed.
:::
:::

## More cards, bigger numbers {#sec-eight-cards}

With five cards the biggest number we can make is 11111, which is 16 + 8 + 4 + 2 + 1 = 31. To go further we add cards on the left: 32, 64 and 128. With **eight** cards the place values are

| 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|

and the biggest number is 11111111 = 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = **255**. Eight cards can show every number from 0 to 255. Remember these two numbers, 8 and 255: in the next chapter we will meet them again.

Here is a neat fact: the biggest number you can make is always **one less** than the next card you don't have. Five cards make up to 31, and the next card would be 32. Eight cards make up to 255, and the next card would be 256.

::: example Making 200 with eight cards {#ex-200}
Write 200 in binary with eight cards.

::: solution
| card | does it fit? | write | left to make |
|---|---|---|---|
| 128 | yes | 1 | 200 − 128 = 72 |
| 64 | yes | 1 | 72 − 64 = 8 |
| 32 | no | 0 | 8 |
| 16 | no | 0 | 8 |
| 8 | yes | 1 | 8 − 8 = 0 |
| 4 | no | 0 | 0 |
| 2 | no | 0 | 0 |
| 1 | no | 0 | 0 |

So 200 is **11001000**. Check: 128 + 64 + 8 = 200. Once the number left reaches 0, all the remaining cards stay down.
:::
:::

::: widget binary
bits: 8
value: 200
hex: false
caption: Eight switches with place values from 128 down to 1. They start at 200. Turn switches on and off to make your age, the day of the month you were born and 255. Then make 100: which switches did you need? Try +1 when all the switches are on and see what happens.
:::

## Counting on your fingers {#sec-fingers}

You don't need cards at all: your fingers work perfectly. Hold up one hand with the palm facing you. Give each finger a place value, starting with the **thumb as 1**:

| finger | thumb | pointing finger | middle finger | ring finger | little finger |
|---|---|---|---|---|---|
| place value | 1 | 2 | 4 | 8 | 16 |

A finger that is **up** is a 1 and a finger that is **down** is a 0. So with only the thumb and pointing finger up you are showing 1 + 2 = 3. With all five up you are showing 31. Ordinary finger counting on one hand only gets you to 5, but binary gets you to 31.

::: example Finger number {#ex-fingers}
On one hand, your thumb, middle finger and little finger are up, and the other two are down. What number are you showing?

::: solution
The thumb is worth 1, the middle finger 4 and the little finger 16. So the number is 1 + 4 + 16 = **21**. Written in binary with the little finger on the left, it is 10101.
:::
:::

Fingers can be hard to bend on their own, so don't worry if your ring finger keeps popping up with its neighbours. Practise counting slowly from 0 to 10, and watch how the thumb goes up and down at every step, just like the right-hand digit in the table.

::: history
In **1703** the German thinker **Gottfried Wilhelm Leibniz** published an explanation of binary numbers. He showed that every number can be written using only 0 and 1, and how to add and multiply with them. He was delighted by how simple it was, but in his time nobody had a use for it: people found ordinary numbers easier to work with on paper. More than two hundred years later, engineers building the first electronic computers chose binary because a switch, a magnet or a hole in a card has two states that are easy to tell apart. Leibniz's idea had found its job.
:::

## Try it yourself

**Make the cards.** Cut out five (or eight) cards and draw 1, 2, 4, 8 and 16 dots (and 32, 64, 128 if you are brave; for big cards you can write the number instead of drawing all the dots). Lay them in a row and count from 0 to 31, turning cards over as you go. Say the binary out loud each time: "zero, zero, zero, one, one: three!"

**Binary birthdays.** Find out how old everyone in your family is and write each age in binary. Who has the most 1s in their age?

**Card magic.** Ask a friend to choose a number from 0 to 31 and show it with the cards while you look away. Then turn round and say the number in one second. (Practise first: you only need to add up the face-up cards.)

## Where this leads

Each 0 or 1 in a binary number is called a **bit**, and eight of them make a **byte**: that is the next chapter, [[binary-and-data/bits-and-bytes]]. After that we use binary numbers to store letters ([[binary-and-data/letters-as-numbers]]), pictures ([[binary-and-data/pixel-pictures]]) and colours ([[binary-and-data/colour-codes]]). When you are older, [[data-representation/binary-and-denary]] gives a second way to convert numbers and shows why place values are powers of two, and [[data-representation/binary-arithmetic]] adds binary numbers with carries. The place value idea itself is the same one you learn in school maths, with twos in place of tens.

::: summary
- **Binary** numbers use only two digits, 0 and 1, like cards that are face down or face up, or switches that are off or on.
- The place values, starting from the **right**, are 1, 2, 4, 8, 16, 32, 64, 128: each one is double the one before.
- **Binary to denary:** write the place values above the digits and add the ones that have a 1 under them. 10110 is 16 + 4 + 2 = 22.
- **Denary to binary:** start with the biggest card; if it fits, write 1 and take it away; if not, write 0; move right and repeat.
- 101 in binary is **five**, not one hundred and one. Always write the place values in first.
- Odd numbers end in 1 and even numbers end in 0.
- Five bits go up to 31 and eight bits go up to 255: always one less than the next place value.
:::

## Exercises

::: exercise Read the cards {level=1 check="6"}
What number is 00110 in binary? (Enter the number.)

::: solution
| place value | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|
| digit | 0 | 0 | 1 | 1 | 0 |

The 1s are under 4 and 2, so the number is 4 + 2 = **6**.
:::
:::

::: exercise Another one {level=1 check="17"}
What number is 10001 in binary? (Enter the number.)

::: solution
The 1s are under 16 and 1. So the number is 16 + 1 = **17**. The three 0s in the middle mean the 8, the 4 and the 2 are face down.
:::
:::

::: exercise Show ten {level=1}
Which cards (16, 8, 4, 2, 1) do you turn up to show 10? Write 10 as a five-digit binary number.

::: solution
The 16 does not fit into 10. The 8 fits, leaving 2. The 4 does not fit into 2. The 2 fits, leaving 0. The 1 stays down. So we turn up the **8 and the 2**, and 10 is **01010**.
:::
:::

::: exercise Twenty-five {level=2}
Write 25 in binary with five cards. Show your working in a table like the ones in the examples.

::: solution
| card | does it fit? | write | left to make |
|---|---|---|---|
| 16 | yes | 1 | 25 − 16 = 9 |
| 8 | yes | 1 | 9 − 8 = 1 |
| 4 | no | 0 | 1 |
| 2 | no | 0 | 1 |
| 1 | yes | 1 | 0 |

So 25 is **11001**. Check: 16 + 8 + 1 = 25.
:::
:::

::: exercise Eight cards {level=2 check="150"}
What number is 10010110 in binary? (Enter the number.)

::: solution
| place value | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|
| digit | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 0 |

The 1s are under 128, 16, 4 and 2: 128 + 16 + 4 + 2 = **150**.
:::
:::

::: exercise Keep counting {level=2}
Count on in binary from 27 to 32. Write each number with six digits (place values 32, 16, 8, 4, 2, 1).

::: solution
| number | binary |
|---|---|
| 27 | 011011 |
| 28 | 011100 |
| 29 | 011101 |
| 30 | 011110 |
| 31 | 011111 |
| 32 | 100000 |

Look at the step from 31 to 32: all five 1s flip to 0, and the carry turns on the 32. It is just like 99 999 + 1 = 100 000 in denary.
:::
:::

::: exercise Two hands {level=3 check="1023"}
Use both hands for finger binary. The thumb of your right hand is 1, and the place values double from finger to finger across both hands, so the ten fingers are worth 1, 2, 4, 8, 16, 32, 64, 128, 256 and 512. What is the biggest number you can show? (Enter the number.)

::: solution
The biggest number has every finger up:

1 + 2 + 4 + 8 + 16 + 32 + 64 + 128 + 256 + 512 = **1023**.

A quicker way: the biggest number is always one less than the next place value. The next finger (if you had one) would be worth 1024, so the biggest is 1024 − 1 = 1023. With ordinary counting, ten fingers only reach 10.
:::
:::

::: exercise Adding a zero {level=3 check="26"}
1101 in binary is 13. What number is 11010 in binary? Can you explain what happens to any binary number when you write a 0 on its right-hand end? (Enter the number 11010 stands for.)

::: solution
11010 = 16 + 8 + 2 = **26**, which is double 13.

When we write a 0 on the right, every digit moves one place to the left, so every face-up card moves to a card worth **double**. The 8 becomes 16, the 4 becomes 8 and the 1 becomes 2. Doubling every part doubles the whole number. It works for every binary number: 101 is 5 and 1010 is 10. In denary, writing a 0 on the end multiplies by **ten** (13 becomes 130) for the same reason.
:::
:::

::: exercise Secret age {level=2}
A note says: "My age is 01011 in binary, and my sister is 00101 years older than me." How old are they both, in ordinary numbers?

::: solution
01011 = 8 + 2 + 1 = **11**, so the writer is 11. 00101 = 4 + 1 = 5, so the sister is 11 + 5 = **16**. In binary her age is 10000: only the 16 card is up.
:::
:::
