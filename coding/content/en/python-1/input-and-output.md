Every program so far has done exactly the same thing each time it ran. The badge always said ALEX; the pizza was always shared between three. To change anything, you had to edit the code. Real programs are not like that: a quiz asks *you* the questions, a calculator works on *your* numbers, a game greets *you* by name. In Scratch, the `ask [What's your name?] and wait` block made the sprite ask a question, and the blue `answer` block held whatever the player typed.

In this chapter we make Python programs that ask questions. We will use `input` to read what the user types, turn the answer into a number when we need to calculate with it, and present results neatly with **f-strings**, so that money shows as `£7.50` rather than `7.5` and columns of figures line up. Along the way we meet the most common beginner bug of all — forgetting that typed answers are text.

## Input, process, output {#sec-ipo}

Nearly every program, from a two-line greeting to a weather forecast, follows the same shape.

::: definition Input, process, output {#def-ipo}
**Input** is data that a program receives from outside it — typed by the user, read from a file or measured by a sensor. **Processing** is what the program does with the data: calculating, comparing, rearranging. **Output** is the result the program gives back — text on the screen, a file, a sound or a movement.
:::

When you design a program, ask the three questions in this order. *What does it need to know?* *What must it work out?* *What must it show?* The answers become, almost line for line, the three parts of the program.

## Asking a question with input {#sec-input}

::: definition The input function {#def-input}
`input(prompt)` shows the string `prompt`, waits for the user to type a line and press Enter, and gives back what they typed **as a string**. The result is usually stored in a variable: `name = input("What is your name? ")`.
:::

::: example A greeting {#ex-greeting}
What happens when this program runs and the user types `Maya`?

```python
name = input("What is your name? ")
print("Hello,", name + "!")
```

::: solution
The screen shows (the user's typing is the `Maya` after the question mark):

```text
What is your name? Maya
Hello, Maya!
```

The program stops at the first line and waits — nothing else happens until Enter is pressed. Then the typed text is stored in `name` and the program carries on. Notice the space at the end of the prompt `"What is your name? "`: without it, the user's typing would be squashed against the question mark. And `name + "!"` joins the exclamation mark on without a space, while the comma in `print` puts a space after `Hello,`.
:::
:::

In Scratch, `ask … and wait` put the reply into a single shared `answer` block, which was overwritten by the next question. In Python each answer goes into a variable you name yourself, so a program can ask several questions and keep every answer.

## Answers are strings {#sec-strings}

Here is a program that looks right but is not:

```python
age = input("How old are you? ")
print(age + 1)
```

When the user types `12`:

```text
How old are you? 12
Traceback (most recent call last):
  File "age.py", line 2, in <module>
    print(age + 1)
          ~~~~^~~
TypeError: can only concatenate str (not "int") to str
```

The user typed the digits 1 and 2, and `input` gave back the *string* `"12"`. Adding the number 1 to a string is not allowed, as we saw in [[python-1/strings]]. Even worse, some mistakes give no error at all: with `number = input("Number: ")` and the user typing `21`, the line `print(number * 2)` prints `2121`, the string repeated twice.

::: theorem Convert before you calculate {#thm-convert}
`input` always returns a string. To do arithmetic with what the user types, convert it first: `int(input(...))` for a whole number, `float(input(...))` for a number that may have a decimal point.
:::

::: proof
The keyboard sends characters, not numbers, and `input` hands them over unchanged, because it cannot know whether `"007"` is a number, a code name or part of a password. Only the programmer knows what the answer is supposed to mean, so the programmer must say so, by converting it.
:::

```python
age = int(input("How old are you? "))
print("Next year you will be", age + 1)
```

```text
How old are you? 12
Next year you will be 13
```

Read `int(input("How old are you? "))` from the inside out: first `input` asks the question and gives back `"12"`, then `int` turns it into the number `12`, and only then is it stored in `age`.

::: widget tracer
code: name = input("What is your name? ") | age = int(input("How old are you? ")) | months = age * 12 | print("Hello,", name) | print("You are about", months, "months old.")
inputs: Maya; 12
vars: name; age; months
caption: The figure types in "Maya" and "12" for you. Step through and look closely at the variables: `name` holds the string `'Maya'` with quotes, but `age` holds the number `12` without quotes, because line 2 converted it. Imagine line 2 without `int(…)`: what would `months` be? (A string of twelve copies of "12".)
:::

::: warning When the user types something unexpected
`int` can only convert text that looks like a whole number. If the user types `twelve`, or `12.5`, or just presses Enter, the program stops:

```text
How old are you? twelve
Traceback (most recent call last):
  File "age.py", line 1, in <module>
    age = int(input("How old are you? "))
ValueError: invalid literal for int() with base 10: 'twelve'
```

Users type all sorts of things. For now, make your prompts clear ("Age in whole years: ") and test your programs with silly answers as well as sensible ones, so you know what happens. In [[python-1/while-loops]] we will ask again until the answer is valid, and [[python-2/testing-your-code]] shows how to catch the error so the program never crashes.
:::

::: quiz
A program runs `x = input("Number: ")` and the user types `7`. What does `print(x * 3)` show?
- [ ] `21`
- [x] `777`
- [ ] `7 7 7`
- [ ] a `TypeError`
::: solution
`x` is the string `"7"`, and a string times a number repeats it: `"777"`. To get `21`, convert first: `x = int(input("Number: "))`.
:::
:::

::: example Area of a rectangle {#ex-rectangle}
Write a program that asks for the length and width of a rectangular room in metres and prints its area and perimeter. Show a run with length 4.5 and width 3.

::: solution
Input: the length and width. Process: area $= l \times w$, perimeter $= 2(l + w)$. Output: both, with units.

```python
# Area and perimeter of a rectangle
length = float(input("Length in metres: "))
width = float(input("Width in metres: "))
area = length * width
perimeter = 2 * (length + width)
print(f"Area: {area} square metres")
print(f"Perimeter: {perimeter} metres")
```

```text
Length in metres: 4.5
Width in metres: 3
Area: 13.5 square metres
Perimeter: 15.0 metres
```

We use `float`, not `int`, because rooms are rarely a whole number of metres: `int("4.5")` would fail. `float("3")` works fine and gives `3.0`, which is why the perimeter shows as `15.0`. The last two lines use f-strings, which come next.
:::
:::

## Neat output with f-strings {#sec-fstrings}

Building messages with commas and `+` works, but it gets messy: you have to remember `str()`, and the spaces never quite come out right. Python has a better way.

::: definition f-string {#def-fstring}
An **f-string** is a string with the letter `f` just before the opening quote. Inside it, anything in curly brackets `{ }` is worked out as Python code, and its value is put into the string at that place. For example, `f"{name} is {age}"` with `name = "Maya"` and `age = 12` is the string `"Maya is 12"`.
:::

::: example Filling in the blanks {#ex-fstring}
What does this program print?

```python
name = "Maya"
score = 17
total = 20
print(f"{name} scored {score} out of {total}.")
print(f"That is {score / total * 100}%.")
print(f"Twice the score is {score * 2}.")
```

::: solution
Output:

```text
Maya scored 17 out of 20.
That is 85.0%.
Twice the score is 34.
```

Each `{…}` is replaced by a value. The braces can hold any expression, not just a variable name: `{score / total * 100}` is worked out to `85.0`. Numbers are converted to text automatically, so there is no need for `str`. Everything outside the braces, including spaces and punctuation, appears exactly as typed.
:::
:::

An f-string is like a form with blanks: you write the sentence once, and Python fills in the values. Forgetting the `f` is a common slip — `"{name} scored {score}"` without it prints the braces and names literally.

### Formatting numbers

After the expression in the braces, a colon and a **format code** control how the value looks.

::: definition Format codes {#def-format}
In `{value:.2f}`, the code `.2f` shows a number as a float with exactly 2 decimal places (rounded). `.1f` gives one, `.0f` none. `{value:02d}` shows a whole number with at least 2 digits, adding a 0 at the front if needed. `{value:>8}` makes the value take up 8 characters, lined up on the right; `{value:<10}` takes 10 characters, lined up on the left.
:::

```python
price = 2.5
quantity = 3
print(f"Total: £{price * quantity:.2f}")
print(f"One third is {1 / 3:.3f}")
print(f"Pi is about {3.14159:.1f}")
```

Output:

```text
Total: £7.50
One third is 0.333
Pi is about 3.1
```

`.2f` is the code to remember: it is the right way to show money. Note that it only changes how the number is *shown*; the value stored in the variable is unchanged.

::: example A price list with columns {#ex-columns}
Print a small price list in which the names line up on the left and the prices line up on the right, with two decimal places.

::: solution
```python
print(f"{'Item':<10}{'Price':>8}")
print(f"{'Apple':<10}{0.45:>8.2f}")
print(f"{'Sandwich':<10}{2.8:>8.2f}")
print(f"{'Juice':<10}{1.15:>8.2f}")
```

Output:

```text
Item         Price
Apple         0.45
Sandwich      2.80
Juice         1.15
```

Every name is padded with spaces to 10 characters, and every price is padded on the left to 8, so the decimal points line up. Inside an f-string written with double quotes, the strings in the braces use single quotes, `'Item'`, so that Python does not think the f-string has ended. In a real program the names and prices would be in variables or, better, in a list ([[python-1/lists]]), and a loop would print the rows.
:::
:::

::: quiz
What does `print(f"{2 / 3:.2f}")` show?
- [ ] `0.66`
- [x] `0.67`
- [ ] `0.6666666666666666`
- [ ] `{2 / 3:.2f}`
::: solution
$2 \div 3 = 0.666\ldots$, and `.2f` rounds it to two decimal places: `0.67`. Without the format code it would show `0.6666666666666666`, and without the `f` before the quotes it would print the braces literally.
:::
:::

::: example A silly story {#ex-story}
Word games where one person supplies words and the story is filled in afterwards are a perfect job for `input` and f-strings. Write one that asks for an animal, a food and a number.

::: solution
```python
animal = input("An animal: ")
food = input("A food: ")
number = int(input("A number: "))
print(f"Once upon a time, {number} hungry {animal}s found a mountain of {food}.")
print(f"They ate {number * 3} helpings each and fell asleep for {number + 100} years.")
```

```text
An animal: penguin
A food: jelly
A number: 4
Once upon a time, 4 hungry penguins found a mountain of jelly.
They ate 12 helpings each and fell asleep for 104 years.
```

The animal and food stay as strings, but the number is converted, so that `{number * 3}` and `{number + 100}` can do arithmetic inside the braces. `{animal}s` puts an `s` straight after the word to make a plural — which works for penguins but gives "mouses" for a mouse. Making a program handle English properly is harder than it looks.
:::
:::

### Writing good prompts

A prompt is the program's half of a conversation, and a confusing prompt gets confusing answers. Good prompts say **what** to type and, when it matters, **in what form**: "Price in pounds (for example 2.50): " is better than "Price: ", and "Your age in whole years: " is better than "Age? ". End every prompt with a space or a colon and a space, so the typing does not touch the question. Ask for one thing at a time, and use the same style for every question in a program. When the program is finished, ask someone else to try it without any help from you; every time they hesitate or type something unexpected, your prompt could be clearer.

## More control over print {#sec-print-options}

`print` has two options worth knowing. `sep` sets what goes *between* the values (normally a space), and `end` sets what goes at the *end* (normally a newline).

```python
print("A", "B", "C")
print("A", "B", "C", sep="-")
print("A", "B", "C", sep="")
print("Loading", end="")
print("...", end="")
print("done")
```

Output:

```text
A B C
A-B-C
ABC
Loading...done
```

With `end=""`, the next `print` carries on along the same line. This will be useful with loops, which can print a row of values one at a time.

::: example Splitting a bill {#ex-bill}
Write a program that asks for the total of a restaurant bill and the number of people, adds a 10% tip, and prints the tip and each person's share in pounds and pence. Show a run for a bill of £47.60 shared by 4 people.

::: solution
```python
bill = float(input("Bill in pounds: "))
people = int(input("Number of people: "))
tip = bill * 0.10
share = (bill + tip) / people
print(f"Tip (10%): £{tip:.2f}")
print(f"Each person pays £{share:.2f}")
```

```text
Bill in pounds: 47.60
Number of people: 4
Tip (10%): £4.76
Each person pays £13.09
```

The bill may have pence, so it is converted with `float`; the number of people is whole, so `int`. The tip is 10% of £47.60, which is £4.76, and $(47.60 + 4.76) \div 4 = 13.09$. Without `.2f` the tip would be shown as `4.760000000000001`, because of the float rounding we met in [[python-1/numbers-and-arithmetic]].
:::
:::

::: algorithm Writing an input–process–output program {#alg-ipo}
```text
1. List the inputs: what must the user tell the program?
   Decide the type of each (text, whole number, decimal number).
2. Write one input line per item, with a clear prompt,
   converting with int or float where needed.
3. Write the processing: one line per step, into well-named variables.
4. Write the output with f-strings, with labels and units,
   formatting money and decimals with codes such as .2f.
5. Test with ordinary values, with values at the edges
   (0, 1, very large), and with something silly.
```
:::

::: history
The first computers took their input from punched paper tape and punched cards and gave their output on printers, so a program could not ask a question and wait for the answer. In the 1960s **time-sharing** systems connected many teleprinter terminals to one computer, and a person could type a reply and get an answer within seconds. BASIC, created at Dartmouth College in 1964 for such a system, had an `INPUT` statement that printed a question mark and waited, and a `PRINT` statement for output; for twenty years they were how most beginners first made a computer talk to them. Python's f-strings are much newer: they were added in Python 3.6, released in December 2016, and quickly became the most popular way to format output.
:::

## Try it yourself

Write a "party planner". It should ask for the number of guests, the price of one pizza and how many slices each guest will eat (a pizza has 8 slices). It should work out how many pizzas to buy — rounding *up*, with the `(a + b - 1) // b` trick from [[python-1/numbers-and-arithmetic]] — the total cost, and the cost per guest, and print them in a neat block with labels, `£` signs and two decimal places. Test it with 1 guest, with 8 guests eating 1 slice each, with 9 guests, and with 0 guests. One of these causes a problem: which one, and why?

## Where this leads

Now that programs can be given different inputs, they need to react to them: [[python-1/decisions-with-if]] makes a program do different things depending on what was typed, and [[python-1/while-loops]] keeps asking until the answer is valid. In [[python-2/files]], input comes from files instead of the keyboard, and output can be saved. Programs that check their input carefully are the subject of [[python-2/testing-your-code]].

::: summary
- Programs follow **input → process → output**. Design them by asking what they need, what they must work out and what they must show.
- `input(prompt)` shows the prompt, waits for a line of typing and returns it **as a string**. End the prompt with a space.
- **Convert before you calculate**: `int(input(...))` for whole numbers, `float(input(...))` for decimals. Forgetting gives a `TypeError` or a wrong answer such as `2121`; typing text that is not a number gives a `ValueError`.
- An **f-string** `f"… {expression} …"` puts values into text. Format codes after a colon control the look: `.2f` for two decimal places (money), `02d` for leading zeros, `>8` and `<10` for columns.
- `print(..., sep="-")` changes what goes between values; `print(..., end="")` stays on the same line.
- Test with ordinary, edge and silly inputs.
:::

## Exercises

::: exercise What type? {level=1}
A program runs `age = input("Age? ")` and the user types `7`. What is the type of `age`, and what does `print(age * 2)` show? How would you change the first line so that it shows `14`?

::: solution
`age` is a string, `"7"`, so `age * 2` repeats it and shows `77`. Change the first line to `age = int(input("Age? "))`; then `age * 2` is `14`.
:::
:::

::: exercise Fill in the blanks {level=1}
What does this print?

```python
x = 5
y = 3
print(f"{x} + {y} = {x + y}")
```

::: solution
`5 + 3 = 8`. The first two pairs of braces are replaced by the values of `x` and `y`; the third holds an expression, which is worked out. The `+` and `=` outside the braces are just text.
:::
:::

::: exercise Two decimal places {level=1 check="0.67"}
What number does `print(f"{2 / 3:.2f}")` display? (Enter the number shown.)

::: solution
`0.67`: $\frac{2}{3} = 0.666\ldots$ rounded to two decimal places.
:::
:::

::: exercise The doubling bug {level=2}
This program should double the number the user types, but when the user types `21` it prints `2121`. Explain and fix it.

```python
number = input("Number: ")
print(number * 2)
```

::: solution
`input` returns the string `"21"`, and a string times 2 is the string repeated. Convert it: `number = int(input("Number: "))`. Then `21` gives `42`. If the program should also accept decimals such as `2.5`, use `float` instead of `int`.
:::
:::

::: exercise How old? {level=2}
Write a program that asks for the user's name and the year they were born, and prints a sentence saying how old they will be at the end of 2026, using an f-string. Show a run for Leo, born in 2013.

::: solution
```python
name = input("Name: ")
born = int(input("Year you were born: "))
age = 2026 - born
print(f"{name}, by the end of 2026 you will be {age}.")
```

```text
Name: Leo
Year you were born: 2013
Leo, by the end of 2026 you will be 13.
```

The name stays a string; the year is converted with `int` so that it can be subtracted.
:::
:::

::: exercise Kilometres to miles {level=2}
One mile is about 1.609 km. Write a program that asks for a distance in kilometres and prints it in miles to two decimal places. What does it print for 10 km?

::: solution
```python
km = float(input("Distance in km: "))
miles = km / 1.609
print(f"{km} km is about {miles:.2f} miles")
```

```text
Distance in km: 10
10.0 km is about 6.22 miles
```

`float("10")` is `10.0`, which is why the first number is shown with `.0`. To show it as typed, you could use `{km:g}`, or keep the original string in a separate variable.
:::
:::

::: exercise Clock format {level=3}
Write a program that asks for a number of seconds and prints it as hours, minutes and seconds in the form `1:02:05`, with the minutes and seconds always shown as two digits. Show the output for 3725 seconds.

::: solution
```python
total = int(input("Seconds: "))
hours = total // 3600
minutes = total % 3600 // 60
seconds = total % 60
print(f"{hours}:{minutes:02d}:{seconds:02d}")
```

```text
Seconds: 3725
1:02:05
```

There are 3600 seconds in an hour, so `3725 // 3600` is 1 hour. What is left, `3725 % 3600` = 125 seconds, holds `125 // 60` = 2 minutes; and `3725 % 60` = 5 seconds. The code `02d` pads 2 and 5 to `02` and `05`. Check: $1 \times 3600 + 2 \times 60 + 5 = 3725$.
:::
:::

::: exercise Mean of three marks {level=3 check="58.3"}
Write a program that asks for three whole-number test marks and prints their mean to one decimal place. What does it print for the marks 64, 75 and 36? (Enter the number printed.)

::: solution
```python
a = int(input("First mark: "))
b = int(input("Second mark: "))
c = int(input("Third mark: "))
mean = (a + b + c) / 3
print(f"Mean mark: {mean:.1f}")
```

```text
First mark: 64
Second mark: 75
Third mark: 36
Mean mark: 58.3
```

$64 + 75 + 36 = 175$ and $175 \div 3 = 58.33\ldots$, which `.1f` shows as `58.3`. The brackets around `a + b + c` are essential, as the warning in [[python-1/numbers-and-arithmetic]] showed.
:::
:::
