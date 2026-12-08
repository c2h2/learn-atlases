A class of 130 students is going on a trip, and each coach has 52 seats. How many coaches should the school book? A calculator says $130 \div 52 = 2.5$, but you cannot book half a coach, and booking 2 would leave 26 students behind. The answer is 3. Getting it needs more than one kind of division: we need to know how many *whole* coaches are filled and whether anyone is *left over*.

Computers were invented to calculate, and Python is very good at it. But it is fussy in useful ways. It keeps whole numbers and decimal numbers apart, it has three different kinds of division, and it follows strict rules about which part of a calculation to do first. This chapter covers all of these, so that by the end you can make Python answer questions like the coach problem, convert seconds into minutes, share out money fairly and work out change.

## Two kinds of number {#sec-int-float}

::: definition Integers and floats {#def-int-float}
An **integer** (type `int`) is a whole number with no decimal point, such as `7`, `0` or `-12`. A **floating-point number**, or **float** (type `float`), is a number written with a decimal point, such as `2.5`, `7.0` or `-0.25`.
:::

To Python, `7` and `7.0` have the same value but are different types: `7` is an `int` and `7.0` is a `float`. Integers are exact, and they can be as large as you like:

```python
print(2 ** 100)
print(10 ** 20 + 1)
```

Output:

```text
1267650600228229401496703205376
100000000000000000001
```

Floats can hold fractions, but (as we shall see) only to about 16 significant figures. If a calculation mixes an `int` and a `float`, the answer is a `float`: `3.0 + 4` gives `7.0`.

## The arithmetic operators {#sec-operators}

::: definition Arithmetic operators {#def-operators}
Python's arithmetic operators are:

| operator | meaning | example | result |
|---|---|---|---|
| `+` | add | `17 + 5` | `22` |
| `-` | subtract | `17 - 5` | `12` |
| `*` | multiply | `17 * 5` | `85` |
| `/` | divide | `17 / 5` | `3.4` |
| `//` | whole-number division (**floor division**) | `17 // 5` | `3` |
| `%` | remainder (**modulus**, said "mod") | `17 % 5` | `2` |
| `**` | power ("to the power of") | `2 ** 5` | `32` |
:::

Multiplication is `*`, not `×`, and division is `/`, not `÷`, because those are the keys on a keyboard. `**` means "to the power of": `2 ** 5` is $2^5 = 2 \times 2 \times 2 \times 2 \times 2 = 32$.

The three kinds of division need the most care.

- `/` is ordinary division. It **always gives a float**, even when the answer is whole: `10 / 2` is `5.0`, not `5`.
- `//` divides and throws away the fractional part, giving the whole number of times one number goes into another: `17 // 5` is `3`, because 5 goes into 17 three whole times.
- `%` gives what is **left over** after that: `17 % 5` is `2`, because $17 = 3 \times 5 + 2$.

::: theorem Division and remainder fit together {#thm-divmod}
For whole numbers `a` and `b` (with `b` not zero),

```text
a == (a // b) * b + (a % b)
```

and when both are positive, `a % b` is between `0` and `b - 1`.
:::

::: proof
`a // b` counts how many whole groups of `b` fit into `a`; together they use up `(a // b) * b` of `a`. The remainder `a % b` is what is not used, and it must be less than `b`, or another whole group would have fitted. Adding the used part and the remainder gives `a` back. For example, $17 = 3 \times 5 + 2$, so `17 // 5` is `3` and `17 % 5` is `2`.
:::

::: example Seconds into minutes {#ex-seconds}
A video lasts 200 seconds. Write a program to print this as minutes and seconds.

::: solution
```python
total_seconds = 200
minutes = total_seconds // 60
seconds = total_seconds % 60
print(total_seconds, "seconds is", minutes, "minutes and", seconds, "seconds")
```

Output:

```text
200 seconds is 3 minutes and 20 seconds
```

`200 // 60` counts the whole minutes (3, which use 180 seconds) and `200 % 60` gives the 20 seconds left over. This pair, `//` for "how many whole ones" and `%` for "how many left", turns up again and again: hours and minutes, metres and centimetres, pounds and pence, weeks and days.
:::
:::

::: widget tracer
code: total_seconds = 200 | minutes = total_seconds // 60 | seconds = total_seconds % 60 | print(total_seconds, "seconds is", minutes, "minutes and", seconds, "seconds")
vars: total_seconds; minutes; seconds
caption: Step through the seconds converter and watch `minutes` and `seconds` appear. Predict what the program would print for 59 seconds, 60 seconds and 61 seconds — the values just below, at and just above a whole minute are the ones most worth checking — then work each one out with `//` and `%` to confirm.
:::

### What remainders are good for

The `%` operator looks like a small thing, but it answers many questions.

- **Even or odd?** A number is even exactly when `n % 2` is `0`. So `14 % 2` is `0` and `15 % 2` is `1`.
- **Divisible by?** `n % 3 == 0` asks whether `n` is a multiple of 3.
- **Last digit:** `n % 10` is the last digit of a positive whole number, and `n // 10` is the number with its last digit removed: `4728 % 10` is `8` and `4728 // 10` is `472`.
- **Going round in a circle:** clock times wrap round. If it is 9 o'clock now, in 5 hours it will be `(9 + 5) % 12`, which is `2` o'clock.

::: widget modular
n: 12
mode: clock
a: 9
caption: Clock arithmetic is `%` in action. Start at 9 and add 5: the pointer goes round past 12 and lands on 2, because `(9 + 5) % 12` is `2`. Change the number of hours on the clock face to 60 and you have the minute hand: 45 minutes plus 30 minutes lands on 15, which is `(45 + 30) % 60`. (This clock counts 12 as 0, as Python does.)
:::

::: quiz
What is `23 % 4`?
- [ ] `5`
- [ ] `5.75`
- [x] `3`
- [ ] `0`
::: solution
4 goes into 23 five whole times ($5 \times 4 = 20$), with 3 left over, so `23 // 4` is `5` and `23 % 4` is `3`. `23 / 4` would be `5.75`.
:::
:::

## Which part first? The order of operations {#sec-order}

What is $2 + 3 \times 4$? In maths lessons you learnt that multiplication comes before addition, so the answer is $14$, not $20$. Python follows the same rules, often remembered in the UK as **BIDMAS**: Brackets, Indices (powers), Division and Multiplication, Addition and Subtraction.

::: theorem Order of operations in Python {#thm-precedence}
Python works out an expression in this order:

1. anything in **brackets** `( )`, innermost first;
2. **powers** `**`;
3. `*`, `/`, `//` and `%`, from left to right;
4. `+` and `-`, from left to right.

Operators of the same level are done from left to right — except `**`, which is done from right to left.
:::

```python
print(2 + 3 * 4)
print((2 + 3) * 4)
print(20 - 6 / 2)
print(2 * 3 ** 2)
print(10 - 4 - 3)
print(2 ** 3 ** 2)
```

Output:

```text
14
20
17.0
18
3
512
```

Line by line: `3 * 4` comes before the `+`, giving 14; brackets force the addition first, giving 20; `6 / 2` is done first and gives the float `3.0`, so the answer is `17.0`; the power `3 ** 2` comes before the multiplication, so $2 \times 9 = 18$; `10 - 4 - 3` goes left to right, $(10 - 4) - 3 = 3$; and `2 ** 3 ** 2` goes *right to left*, $2^{(3^2)} = 2^9 = 512$.

::: warning The average that was too big
A very common bug is forgetting brackets when working out an average:

```python
a = 7
b = 8
c = 10
wrong = a + b + c / 3
right = (a + b + c) / 3
print(wrong, right)
```

Output:

```text
18.333333333333332 8.333333333333334
```

Without brackets, Python divides only `c` by 3 and then adds `a` and `b`. An average of 7, 8 and 10 cannot be 18 — it must lie between the smallest and the largest number. **Check that an answer is sensible**, and when in doubt, add brackets: extra brackets never do any harm, and they make your meaning clear to the reader too.
:::

::: example Temperature conversion {#ex-temperature}
To convert a temperature from degrees Celsius to degrees Fahrenheit, multiply by 9, divide by 5 and add 32. Convert body temperature, 37 °C.

::: solution
```python
celsius = 37
fahrenheit = celsius * 9 / 5 + 32
print(celsius, "°C is", fahrenheit, "°F")
```

Output:

```text
37 °C is 98.6 °F
```

Working left to right: `37 * 9` is `333`, `333 / 5` is `66.6`, and only then is `32` added, because `+` comes after `*` and `/`. No brackets are needed here, but `(celsius * 9 / 5) + 32` would give the same answer and some readers find it clearer.
:::
:::

::: quiz
What does `print(5 + 2 * 3 - 1)` show?
- [ ] `20`
- [x] `10`
- [ ] `14`
- [ ] `12`
::: solution
The multiplication comes first: `2 * 3` is `6`. Then left to right, `5 + 6` is `11` and `11 - 1` is `10`. Doing it all from left to right would give `(5 + 2) * 3 - 1 = 20`, which is wrong.
:::
:::

## Floats are not quite exact {#sec-floats}

Try this:

```python
print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
```

Output:

```text
0.30000000000000004
False
```

This is not a bug in Python. Computers store numbers in **binary** (base 2), and just as $\frac{1}{3}$ cannot be written exactly as a decimal ($0.333\ldots$ goes on for ever), $0.1$ cannot be written exactly in binary. The computer stores the nearest value it can, and the tiny difference shows up after adding. Every language that uses floats behaves this way, including spreadsheets and calculators, which usually hide it by showing fewer digits. You can find out exactly how numbers are stored in binary in [[data-representation]].

For us, the lesson is: **integers are exact, floats are very close**. Count things (people, coins, lives) with integers. When you have a float answer, round it before showing it to a person.

::: definition Rounding {#def-round}
`round(x, n)` gives `x` rounded to `n` decimal places. `round(x)`, with no second number, rounds to the nearest whole number and gives an `int`.
:::

```python
print(round(3.14159, 2))
print(round(0.1 + 0.2, 2))
print(round(7.4))
```

Output:

```text
3.14
0.3
7
```

::: example Sharing a pizza bill {#ex-pizza}
Three friends share a pizza costing £8.75. How much should each pay?

::: solution
```python
pizza_price = 8.75
people = 3
each = pizza_price / people
print("Each person pays", each)
print("Rounded:", round(each, 2))
print("Together they pay", round(each, 2) * people)
```

Output:

```text
Each person pays 2.9166666666666665
Rounded: 2.92
Together they pay 8.76
```

The exact share, $8.75 \div 3$, goes on for ever, and Python shows about 16 digits of it — the last digit is not even quite right. Rounded to pence it is £2.92. But notice the last line: if everyone pays £2.92, the restaurant receives £8.76, one penny too much. Rounding cannot make an amount split exactly; someone has to pay a penny less. Programs that handle money usually work in whole pence (integers) to avoid such surprises: 875 pence shared by 3 is `875 // 3` = 291 pence each, with `875 % 3` = 2 pence left over.
:::
:::

::: note Halves round to even
Python's `round` sends a number that is exactly halfway to the **even** neighbour: `round(2.5)` is `2`, `round(3.5)` is `4`, `round(8.5)` is `8`. Statisticians use this rule because always rounding halves up makes totals creep upwards. It may not be what your maths teacher does, so do not be surprised by it. (And `round(2.675, 2)` gives `2.67`, because the float stored for 2.675 is in fact a tiny bit less than 2.675.)
:::

## Converting between int and float {#sec-convert}

Two functions convert numbers from one type to the other:

- `float(4)` gives `4.0`;
- `int(7.9)` gives `7`: it **cuts off** the decimal part rather than rounding. `int(-7.9)` gives `-7`.

If you want the nearest whole number, use `round`; if you want to chop off the decimals, use `int`. Another useful function is `abs`, which gives the size of a number without its sign: `abs(-12)` is `12`, handy for the difference between two scores whichever is bigger. In [[python-1/strings]] and [[python-1/input-and-output]] you will use `int` and `float` for their most important job: turning text typed by the user into numbers.

::: example The coach problem {#ex-coaches}
Solve the problem from the start of the chapter: 130 students, 52 seats per coach. How many coaches?

::: solution
```python
students = 130
seats = 52
print(students / seats)
print(students // seats)
full_coaches = students // seats
left_over = students % seats
if_any = (left_over + seats - 1) // seats
print("Coaches needed:", full_coaches + if_any)
```

Output:

```text
2.5
2
Coaches needed: 3
```

`students // seats` gives 2 full coaches, but `students % seats` shows 26 students are left over, and they need one more coach. The line `(left_over + seats - 1) // seats` is a trick that gives `1` when anything is left over and `0` when nothing is. Shorter still, the whole answer is `(students + seats - 1) // seats`, a standard way to **divide and round up**. In [[python-1/decisions-with-if]] we will write the same idea more readably: "if there is a remainder, add one coach".
:::
:::

## Solving problems with arithmetic {#sec-problems}

Most calculation problems in programs follow the same pattern. First decide **what you know** and give each value a variable with a clear name. Then decide **what you want**, and write each step of the calculation as its own line, so that it can be checked and traced. Finally, **print the result with a label**, and check that it is sensible. Splitting a calculation over several lines with named variables is not slower or worse than cramming it into one line; it is easier to read and much easier to fix.

::: example A hundred days from Thursday {#ex-hundred-days}
Number the days of the week Monday = 0, Tuesday = 1, … Sunday = 6. Today is Thursday, day 3. How many whole weeks and extra days are 100 days, and on which day of the week will the hundredth day from today fall?

::: solution
```python
days = 100
weeks = days // 7
extra = days % 7
print(days, "days is", weeks, "weeks and", extra, "days")
start = 3
finish = (start + days) % 7
print("Day number", finish)
```

Output:

```text
100 days is 14 weeks and 2 days
Day number 5
```

Fourteen whole weeks bring us back to a Thursday; two more days give Saturday, day 5. The line `(start + days) % 7` does all of that at once: it is clock arithmetic on a "clock" with 7 positions, exactly like the 12-hour clock in the figure above. Counting days from 0 rather than 1 is what makes `%` work neatly, and it is a habit programmers have everywhere — you will see it again when positions in strings and lists start at 0.
:::
:::

How do you know an answer is sensible? A few quick checks catch most mistakes:

- **Size.** Is the answer roughly the size you expected? An average must lie between the smallest and largest values; a share of a bill must be less than the bill.
- **Type.** Did you expect a whole number and get a float such as `3.0`? Then a `/` probably should have been `//`.
- **Reverse it.** If `200` seconds became 3 minutes and 20 seconds, does $3 \times 60 + 20$ give back $200$?
- **Easy cases.** Try values where you know the answer: 60 seconds should be 1 minute and 0 seconds.

## Try it yourself

Pick something you know about and turn it into a small calculator program. Some ideas:

1. **Your age in days.** Multiply your age in years by 365 and add the days since your last birthday. Then use `//` and `%` to turn the number of days into weeks and days.
2. **Pocket-money planner.** Store a price (in pence, as an integer) of something you want, and your weekly pocket money. Work out how many weeks you must save, rounding up with the `(a + b - 1) // b` trick.
3. **Tiles.** A wall is 1000 cm wide and each tile is 30 cm wide. How many whole tiles fit in a row, and how wide is the gap left at the end? (`1000 // 30` is 33 and `1000 % 30` is 10.)

For each one, write the variables first, then the calculation lines, then the labelled prints. Run it, and then check the answer by one of the methods above.

::: history
The symbols we use on computers come from the limits of old machines. Early computers were programmed through punched cards and teleprinters whose keyboards had no `×` or `÷`, so FORTRAN, released by IBM in 1957, used `*` for multiplication, `/` for division and `**` for powers, and Python still writes powers that way. The problem of storing decimals in binary was settled by a standard, IEEE 754, published in 1985 after work led by the mathematician William Kahan; nearly every computer and phone today stores floats in the way it describes, which is why `0.1 + 0.2` gives the same slightly surprising answer in Python, JavaScript and C. Python 3 itself made a change that helps beginners: in Python 2, `7 / 2` gave `3`, and you had to remember to write `7.0 / 2` to get `3.5`. Python 3, released in 2008, made `/` always mean ordinary division and kept `//` for whole-number division.
:::

## Where this leads

Arithmetic is everywhere from here on: [[python-1/input-and-output]] does calculations with numbers the user types in, [[python-1/decisions-with-if]] uses `%` to test for even numbers and multiples, and [[python-1/while-loops]] uses `//` and `%` to take a number apart digit by digit. How floats and integers are stored in bits is explained in [[data-representation]], and the maths behind remainders — modular arithmetic — appears again in cryptography in [[networks-and-security]].

::: summary
- Python has **integers** (`int`, whole numbers, exact and as large as you like) and **floats** (`float`, with a decimal point, accurate to about 16 digits).
- Operators: `+ - * /`, `//` (whole-number division), `%` (remainder) and `**` (power). `/` always gives a float.
- `a // b` counts whole groups of `b` in `a`; `a % b` is what is left over. Use them together for minutes and seconds, pounds and pence, and dividing things into groups.
- `n % 2 == 0` tests for even; `n % 10` is the last digit.
- Order of operations: brackets, powers, then `* / // %`, then `+ -`, left to right. Use brackets when in doubt, especially for averages.
- Floats can be very slightly off (`0.1 + 0.2` is `0.30000000000000004`). Round with `round(x, n)` before showing results; count with integers.
- `int(x)` cuts off decimals, `float(x)` adds a decimal point, `abs(x)` removes the sign.
:::

## Exercises

::: exercise Four results {level=1}
Work out each value without a computer, then check in the shell: `19 // 4`, `19 % 4`, `19 / 4`, `3 ** 3`.

::: solution
`19 // 4` is `4` (4 fours make 16), `19 % 4` is `3` (19 − 16), `19 / 4` is `4.75` and `3 ** 3` is `27` ($3 \times 3 \times 3$).
:::
:::

::: exercise Order, order {level=1 check="10"}
What does `print(5 + 2 * 3 - 1)` print? (Enter the number.)

::: solution
`10`. Multiplication first: `2 * 3` is 6; then $5 + 6 - 1 = 10$, working left to right.
:::
:::

::: exercise Even or odd {level=1}
What do `14 % 2`, `15 % 2` and `100 % 2` give, and how can you tell from the answer whether a number is even?

::: solution
`0`, `1` and `0`. Dividing by 2 leaves remainder `0` for an even number and `1` for an odd one, so a number `n` is even exactly when `n % 2` is `0`.
:::
:::

::: exercise Fix the average {level=2}
This program should print the mean of three test marks, but it prints `151.0`. Find and fix the bug.

```python
mark1 = 64
mark2 = 75
mark3 = 36
mean = mark1 + mark2 + mark3 / 3
print(mean)
```

::: solution
Division comes before addition, so only `mark3` is divided by 3: $64 + 75 + 12.0 = 151.0$. Add brackets so the total is found first:

```python
mean = (mark1 + mark2 + mark3) / 3
```

The program then prints `58.333333333333336`; `print(round(mean, 1))` shows `58.3`. A mean of 151 for marks out of 100 should have rung alarm bells: always check that an answer is sensible.
:::
:::

::: exercise Hours and minutes {level=2}
A film festival shows films for 500 minutes in total. Write a program that prints this as hours and minutes, using `//` and `%`.

::: solution
```python
total_minutes = 500
hours = total_minutes // 60
minutes = total_minutes % 60
print(total_minutes, "minutes is", hours, "hours and", minutes, "minutes")
```

Output:

```text
500 minutes is 8 hours and 20 minutes
```

Check: $8 \times 60 + 20 = 500$.
:::
:::

::: exercise Boxes of eggs {level=2 check="9"}
Eggs are packed in boxes of 6. A farm collects 50 eggs. Write one Python expression for the number of boxes needed so that every egg is packed, and say what it gives. (Enter the number of boxes.)

::: solution
`(50 + 6 - 1) // 6` gives `9`. `50 // 6` is 8, which packs only 48 eggs; the 2 left over (`50 % 6`) need a ninth box. Adding `6 - 1` before dividing makes the division round up whenever there is a remainder, and leaves the answer unchanged when there is none: for 48 eggs, `(48 + 5) // 6` is `8`.
:::
:::

::: exercise Digit sum {level=3 check="13"}
Using `//` and `%` only (no strings), write a program that adds up the three digits of `n = 472`. (Enter the sum.)

::: solution
```python
n = 472
hundreds = n // 100
tens = n // 10 % 10
units = n % 10
print(hundreds, tens, units)
print("Digit sum:", hundreds + tens + units)
```

Output:

```text
4 7 2
Digit sum: 13
```

`n // 100` is 4. `n // 10` is 47, and `47 % 10` is 7: the order of operations does the `//` first because `//` and `%` are on the same level and go left to right. `n % 10` is 2. For a number with any number of digits we would repeat "take `% 10`, then `// 10`" in a loop, which [[python-1/while-loops]] does.
:::
:::

::: exercise Giving change {level=3}
A shop gives 87p change using as few coins as possible from 50p, 20p, 10p, 5p, 2p and 1p. Write a program that works out how many of each coin to give, using `//` and `%`, and trace the value of `pence`.

::: solution
Take as many of the largest coin as fit, keep the remainder, and move on to the next coin:

```python
pence = 87
fifties = pence // 50
pence = pence % 50
twenties = pence // 20
pence = pence % 20
tens = pence // 10
pence = pence % 10
fives = pence // 5
pence = pence % 5
twos = pence // 2
ones = pence % 2
print(fifties, twenties, tens, fives, twos, ones)
```

Output:

```text
1 1 1 1 1 0
```

`pence` goes 87 → 37 → 17 → 7 → 2, so the change is one of each coin from 50p down to 2p, and no 1p: $50 + 20 + 10 + 5 + 2 = 87$. Taking the largest coin first is called a **greedy** method; for UK coins it always uses the fewest coins.
:::
:::
