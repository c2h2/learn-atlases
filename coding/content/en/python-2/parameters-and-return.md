In the last chapter we wrote a function that draws a triangle of `#` characters four rows high. It works, but it is stuck at four. If one part of a program needs a small triangle and another part needs a big one, we would have to write `draw_small_triangle`, `draw_big_triangle`, `draw_huge_triangle`… each almost the same as the others. That is exactly the copying that functions were meant to stop.

What we want is to *tell* the function how big to make the triangle when we call it: `draw_triangle(3)` for a small one, `draw_triangle(7)` for a big one. And there is a second thing functions cannot yet do. Python's own `len("robot")` does not print anything; it works out `5` and hands it back, so that we can store it, compare it or calculate with it. Our functions so far can only print.

This chapter fixes both. **Parameters** let us pass values *into* a function, and **`return`** lets a function pass a value back *out*. Together they turn a function into a small machine: values go in, a result comes out.

## Passing values in {#sec-parameters}

Here is the triangle function with a parameter.

```python
def draw_triangle(size):
    for row in range(1, size + 1):
        print("#" * row)

draw_triangle(3)
print()
draw_triangle(5)
```

Output:

```text
#
##
###

#
##
###
####
#####
```

The name `size` in the brackets of the `def` line is a variable that belongs to the function. Each call fills it with a value: on the first call `size` is `3`, on the second it is `5`. Inside the body, `size` is used like any other variable.

::: definition Parameter and argument {#def-parameter}
A **parameter** is a variable named in the brackets of a function's `def` line, such as `size` in `def draw_triangle(size):`. An **argument** is the value given in the brackets when the function is called, such as `3` in `draw_triangle(3)`. When the function is called, each parameter is set to the matching argument before the body runs.
:::

A handy way to remember the difference: the *parameter* is the empty box written in the definition; the *argument* is what you put in the box when you call. People often mix up the two words, and in conversation that is fine, but it helps to know which is which when reading error messages.

An argument does not have to be a number typed in directly. It can be a variable, a calculation or a string — anything that has a value. Python works out the value first, then hands it over.

::: example Greeting by name {#ex-greet}
Predict the output.

```python
def greet(name):
    print("Hello, " + name + "!")
    print("Welcome to the coding club.")

greet("Priya")
friend = "Tom"
greet(friend)
greet("Dr " + "Okafor")
```

::: solution
Output:

```text
Hello, Priya!
Welcome to the coding club.
Hello, Tom!
Welcome to the coding club.
Hello, Dr Okafor!
Welcome to the coding club.
```

In the first call `name` is `"Priya"`. In the second, the argument is the variable `friend`, whose value `"Tom"` is passed in — inside the function it is called `name`, not `friend`, and that is fine: the function does not care what the value was called outside. In the third, Python first joins the strings to get `"Dr Okafor"` and passes that.
:::
:::

### More than one parameter

A function may have several parameters, separated by commas. The arguments are matched to the parameters **in order**: the first argument to the first parameter, the second to the second, and so on.

::: example A box of any size {#ex-box}
Write a function `draw_box(width, height, symbol)` that draws a rectangle of `symbol` characters, and draw a 6 by 2 box of `*` and a 3 by 3 box of `@`.

::: solution
```python
def draw_box(width, height, symbol):
    for row in range(height):
        print(symbol * width)

draw_box(6, 2, "*")
print()
draw_box(3, 3, "@")
```

Output:

```text
******
******

@@@
@@@
@@@
```

In the call `draw_box(6, 2, "*")`, `width` gets `6`, `height` gets `2` and `symbol` gets `"*"`. If we swapped the first two arguments, `draw_box(2, 6, "*")`, we would get a tall thin box six rows high and two wide. Python cannot tell which order we *meant*; it only follows the order we wrote.
:::
:::

::: warning The wrong number of arguments
A call must give one argument for each parameter. With too few or too many, Python stops with a `TypeError` that names the problem:

```text
>>> draw_box(6, 2)
TypeError: draw_box() missing 1 required positional argument: 'symbol'
>>> draw_triangle(3, 4)
TypeError: draw_triangle() takes 1 positional argument but 2 were given
```

"Positional" means "matched by position". When you see this error, compare the call with the `def` line and count.
:::

## Getting a value back with return {#sec-return}

So far our functions *do* something (print). Many useful functions instead *work something out*. Think of `len`: you give it a string, and it gives you back a number, which you can then use however you like — print it, store it, add 1 to it. To write functions like that, we use `return`.

::: definition Return value {#def-return}
The statement `return value` ends a function and sends `value` back to the place where the function was called. That value is the **return value** of the call: the call `f(…)` can be used in an expression, or stored in a variable, just as if the value had been written there. A function that reaches the end of its body without a `return` gives back the special value `None`, which means "no value".
:::

::: example The area of a rectangle {#ex-area}
Write a function that returns the area of a rectangle, and use it to find the total area of two rooms: one 4 m by 3 m and one 5 m by 2.5 m.

::: solution
```python
def area(length, width):
    return length * width

kitchen = area(4, 3)
hall = area(5, 2.5)
print("Kitchen:", kitchen)
print("Hall:", hall)
print("Total:", kitchen + hall)
print("Twice the kitchen:", 2 * area(4, 3))
```

Output:

```text
Kitchen: 12
Hall: 12.5
Total: 24.5
Twice the kitchen: 24
```

Look at the line `kitchen = area(4, 3)`. Python calls `area` with `length = 4` and `width = 3`, the body works out `12`, and `return` sends it back. The call `area(4, 3)` is then *replaced* by `12`, so the line becomes `kitchen = 12`. On the last line the call is used straight inside a calculation, with no variable at all: `2 * area(4, 3)` becomes `2 * 12`.

Notice that `area` itself prints nothing. It is the main program that decides what to do with each answer.
:::
:::

The return value can be used anywhere a value can: in a `print`, in an `if` condition, as the argument of another call, even as an argument of the *same* function.

::: example Calls inside calls {#ex-nested}
What does this program print? Work out the inner calls first.

```python
def square(n):
    return n * n

def add(a, b):
    return a + b

print(square(3))
print(add(square(3), square(4)))
print(square(add(1, 2)))
print(square(square(2)))
```

::: solution
Output:

```text
9
25
9
16
```

As with brackets in arithmetic, Python works from the inside out. On the second line it calls `square(3)` to get `9` and `square(4)` to get `16`, then calls `add(9, 16)`, which returns `25`. On the third, `add(1, 2)` gives `3` and `square(3)` gives `9`. On the last, `square(2)` is `4`, and `square(4)` is `16`.
:::
:::

### return ends the function

`return` does two jobs at once: it hands back a value **and** it stops the function. Any lines after a `return` that has run are skipped.

::: theorem return stops the function {#thm-return-stops}
As soon as a `return` statement runs, the function ends: no more of its body runs, even if the `return` is inside a loop or an `if`. Python goes straight back to the call with the returned value.
:::

::: proof
This is how `return` is defined in Python. You can check it with a `print` placed after a `return`: it never appears. The next example uses the rule on purpose.
:::

This makes `return` very useful inside `if` statements. A function can check several cases and return as soon as it knows the answer.

::: example From marks to grades {#ex-grade}
A test is marked out of 100. Marks of 80 or more get a distinction, 60–79 a merit, 40–59 a pass, and below 40 "not yet". Write a function `grade(mark)` that returns the grade, and test it on the marks 91, 80, 79, 52 and 35.

::: solution
```python
def grade(mark):
    if mark >= 80:
        return "distinction"
    if mark >= 60:
        return "merit"
    if mark >= 40:
        return "pass"
    return "not yet"

for m in [91, 80, 79, 52, 35]:
    print(m, grade(m))
```

Output:

```text
91 distinction
80 distinction
79 merit
52 pass
35 not yet
```

For a mark of 91 the first condition is true, so the function returns `"distinction"` and stops: the other `if` lines are never looked at. For 79 the first test fails and the second succeeds, so it returns `"merit"`. Because each `return` ends the function, we do not need `elif` or `else`: when Python reaches the second `if`, we already know the mark is below 80. The last line is reached only if every test failed.

The test marks are not chosen at random. 80 and 79 sit on either side of a boundary, where a mistake such as `>` instead of `>=` would show up. More about choosing tests in [[python-2/testing-your-code]].
:::
:::

A good way to picture a function like `grade` is as a machine with an input slot and an output chute: each input produces **exactly one** output, although different inputs can produce the same output. Mathematicians draw this as arrows from inputs to outputs, and that is where the word *function* comes from.

::: widget mapping
domain: 35; 52; 79; 80; 91
codomain: not yet; pass; merit; distinction
map: 35>not yet; 52>pass; 79>merit; 80>distinction; 91>distinction
editable: false
caption: The `grade` function drawn as arrows from the marks we tested to the grades it returned. Every mark has exactly one arrow leaving it — a function always gives one answer for a given input — but two marks (80 and 91) share an output. The figure's checks ("not injective") say the same thing in mathematical language: you cannot always work backwards from the grade to the mark.
:::

## Returning versus printing {#sec-return-vs-print}

This is the most important idea in the chapter, and the one most often muddled. Compare two functions that look almost the same.

```python
def double_print(n):
    print(n * 2)

def double_return(n):
    return n * 2
```

Called on its own, both seem to do the same thing — in the shell, at least. The difference appears as soon as we try to *use* the answer.

::: example Where did my answer go? {#ex-none}
Predict the output of this program.

```python
def double_print(n):
    print(n * 2)

def double_return(n):
    return n * 2

a = double_print(5)
b = double_return(5)
print("a is", a)
print("b is", b)
print(b + 1)
```

::: solution
Output:

```text
10
a is None
b is 10
11
```

The first line of output, `10`, comes from *inside* `double_print`, at the moment it is called on line 7. That function prints the answer and then reaches the end of its body without a `return`, so the call gives back `None`, and `a` is `None`. `double_return` prints nothing; its call is replaced by `10`, so `b` is `10` and `b + 1` is `11`.

If we tried `print(a + 1)`, Python would stop with `TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'` — it cannot add 1 to "no value".
:::
:::

::: theorem Printing is not returning {#thm-print-vs-return}
`print` shows a value on the screen for a **person** to read; the program cannot use it afterwards. `return` hands a value back to the **program**, which can store it, test it or calculate with it, and shows nothing on the screen. A function that only prints returns `None`.
:::

::: proof
`print` is itself a function whose job is to display its arguments; it returns `None`. A value that has been printed exists only as characters on the screen. A returned value, by contrast, replaces the call in the expression that made it, as we saw in [[#ex-area]], so the program can go on using it.
:::

Which should a function do? A useful rule of thumb: **functions that work something out should return it**, and the main program (or a function whose job is to display things) should print it. Then the same `area` function can be used to print an answer, to add up the areas of ten rooms, or to compare two rooms — whereas a function that prints can only ever print.

::: warning print inside, None outside
A very common bug is a function that ends with `print(answer)` when it should end with `return answer`. The program seems to work while you test the function on its own, because the answer appears on the screen; it fails only when another part of the program tries to use the result and finds `None`. If you see `None` printed where you expected a value, or a `TypeError` mentioning `'NoneType'`, check whether the function returns its answer.
:::

::: quiz
What does this program print?

```python
def half(x):
    print(x / 2)

result = half(10)
print(result)
```
- [ ] `5.0` and then `5.0`
- [x] `5.0` and then `None`
- [ ] only `5.0`
- [ ] only `None`
::: solution
The call `half(10)` prints `5.0` from inside the function. The function has no `return`, so it gives back `None`, and the last line prints `None`. To make `result` hold `5.0`, the function should end with `return x / 2`.
:::
:::

## Designing a function {#sec-design}

When you write a function that works something out, decide three things before writing the body: its **name**, its **inputs** (the parameters) and its **output** (what it returns).

::: algorithm Writing a function {#alg-write-function}
```text
1. Name: choose a name that says what the function gives back or does.
2. Inputs: list the values it needs; each becomes a parameter.
3. Output: decide what it returns (a number, a string, True/False ...).
4. Examples: write two or three calls and the results you expect,
   including an awkward one, before writing the body.
5. Body: write the body; make sure every path through it ends in a return.
6. Test: run your example calls and compare with what you expected.
```
:::

::: example Temperature conversion {#ex-convert}
Write a function that converts a temperature from degrees Celsius to degrees Fahrenheit, using $F = \frac{9}{5}C + 32$, and print a small conversion table for 0, 20, 37 and 100 °C.

::: solution
Name: `celsius_to_fahrenheit`. Input: a temperature `c`. Output: the temperature in Fahrenheit, as a number. Examples we know: water freezes at 0 °C = 32 °F and boils at 100 °C = 212 °F.

```python
def celsius_to_fahrenheit(c):
    return c * 9 / 5 + 32

for c in [0, 20, 37, 100]:
    f = celsius_to_fahrenheit(c)
    print(c, "C =", round(f, 1), "F")
```

Output:

```text
0 C = 32.0 F
20 C = 68.0 F
37 C = 98.6 F
100 C = 212.0 F
```

Both known examples come out right, which gives us some confidence in the formula. The function returns the number unrounded; it is the main program that decides to round to one decimal place for display. Another program could use the same function and keep all the digits.
:::
:::

The graph of a function like this is a picture of every input and its output at once. Each point on the line is one call.

::: widget plot
f: 9/5*x + 32
x: -50, 110
points: 0,32; 20,68; 37,98.6; 100,212
labels: \text{celsius\_to\_fahrenheit}(c)
caption: The function `celsius_to_fahrenheit` as a graph, with the four calls from the table marked. Hover over the line to read off other conversions: which Celsius temperature gives 50 °F? (Find $-40$ on the left: it is the one temperature where both scales give the same number.)
:::

::: example True or false {#ex-bool}
Write a function `is_even(n)` that returns `True` when `n` is even and `False` otherwise, and use it to print only the even numbers in a list.

::: solution
A whole number is even when it leaves remainder 0 on division by 2, so the comparison `n % 2 == 0` is already the `True`/`False` value we want. We can return it directly.

```python
def is_even(n):
    return n % 2 == 0

numbers = [3, 8, 15, 22, 0, 41]
for n in numbers:
    if is_even(n):
        print(n, "is even")
```

Output:

```text
8 is even
22 is even
0 is even
```

A function that returns `True` or `False` is used straight in an `if`: `if is_even(n):` reads almost like English. Names that start with `is_` or `has_` are a common convention for such functions.
:::
:::

::: example Tracing a call step by step {#ex-trace}
Trace this program with a table that shows the variables inside the function on each line.

```python
def largest(a, b, c):
    biggest = a
    if b > biggest:
        biggest = b
    if c > biggest:
        biggest = c
    return biggest

top = largest(7, 12, 9)
print(top)
```

::: solution
The call on line 9 sets `a = 7`, `b = 12`, `c = 9`, then runs the body.

| line | `a` | `b` | `c` | `biggest` | note |
|---|---|---|---|---|---|
| 9 | 7 | 12 | 9 | | call: parameters set |
| 2 | | | | 7 | |
| 3 | | | | | `12 > 7` is `True` |
| 4 | | | | 12 | |
| 5 | | | | | `9 > 12` is `False` |
| 7 | | | | | return 12 |
| 9 | | | | | `top` = 12 |

Output:

```text
12
```

The function keeps "the biggest so far" in `biggest` and updates it whenever it finds something larger — the same idea as finding the largest item in a list in [[python-1/lists]]. Python also has a built-in `max(7, 12, 9)` that does this job; writing our own shows how it works.
:::
:::

::: widget tracer
code: def largest(a, b, c): |     biggest = a |     if b > biggest: |         biggest = b |     if c > biggest: |         biggest = c |     return biggest | | top = largest(7, 12, 9) | print(top)
table: changes
caption: The program of [[#ex-trace]], with the same line numbers. Step through and compare each step with the table: the call on line 9 sets the three parameters, the Call stack panel shows the frame of `largest` with its local variables, and `return` hands 12 back to line 9, where it becomes `top`. Then the frame is gone — `a`, `b`, `c` and `biggest` no longer exist. Change the arguments in your head to `largest(7, 5, 9)`: which `if` lines would be true?
:::

::: quiz
Which of these lines use the value returned by `area(3, 4)` (from [[#ex-area]]) correctly to print `"Big room"` when the area is more than 10? Choose all that work.
- [x] `if area(3, 4) > 10: print("Big room")`
- [x] `a = area(3, 4)` then `if a > 10: print("Big room")`
- [ ] `if area > 10: print("Big room")`
- [ ] `area(3, 4)` then `if area(3, 4) > 10 print("Big room")`
::: solution
The first two work: the call is replaced by `12`, which is compared with 10. The third compares the *function itself* (no brackets, no arguments) with 10 and gives a `TypeError`. The last is missing the colon after the condition, so it is a `SyntaxError` — and its first line computes the area and throws it away.
:::
:::

::: history
The word *function* came to programming from mathematics, where it meant a rule that turns each input into one output — $f(x) = x^2$ — long before computers existed. Early programming languages borrowed both the idea and the notation. In FORTRAN II, released by IBM in 1958, programmers could write their own `FUNCTION` and `SUBROUTINE` definitions with parameters and a `RETURN` statement, and then reuse them across programs. The difference you have met in this chapter — between a function that hands back a value and a routine that just does something — was there from the start: in FORTRAN a `FUNCTION` returned a value while a `SUBROUTINE` did not. Python uses `def` for both, and a function without `return` gives back `None`.
:::

## Try it yourself

Write a small "shop till" program.

1. Write `price_with_discount(price, percent)` that returns the price after taking off `percent` per cent. Check by hand that `price_with_discount(20, 10)` is `18.0`.
2. Write `total(prices)` that takes a list of prices and returns their sum, using a loop (not the built-in `sum`).
3. Write `receipt_line(item, price)` that **prints** one line of a receipt, such as `Pencil .... 0.8`.
4. In the main program, keep a list of three items and their prices, print a receipt line for each, then print the total, and the total after a 10 % discount.

Which of your functions return a value and which only print? Could `receipt_line` be changed to return the line as a string instead, and what would that let you do?

## Where this leads

Parameters and return values are how functions talk to the rest of a program. In [[python-2/scope]] we see why they are the *only* clean way to do so: variables made inside a function belong to it and vanish when it returns. From then on every chapter uses functions that take lists, dictionaries and strings as arguments and return results, and [[python-2/testing-your-code]] shows how to check functions automatically by comparing their return values with the answers you expect. In [[programming-techniques/higher-order-functions]] you will even pass functions themselves as arguments.

::: summary
- A **parameter** is a variable in the brackets of the `def` line; an **argument** is the value passed in a call. Arguments are matched to parameters **in order**, and the number must match, or Python gives a `TypeError`.
- `return value` sends a value back to the caller. The call is replaced by that value, so it can be stored, printed, compared or passed to another function.
- `return` also **ends** the function at once, which makes it handy inside `if` statements.
- A function with no `return` gives back `None`.
- **Printing is not returning**: `print` shows a value to a person; `return` hands it to the program. Functions that work something out should usually return the answer and leave printing to the main program.
- Before writing a function, decide its name, inputs and output, and write a few example calls with the results you expect.
:::

## Exercises

::: exercise Parameters and arguments {level=1}
In this program, name the parameters and the arguments, and write down the output.

```python
def repeat(word, times):
    print(word * times)

repeat("ha", 3)
repeat("-", 10)
```

::: solution
The parameters are `word` and `times` (in the `def` line). The arguments are `"ha"` and `3` in the first call, `"-"` and `10` in the second.

```text
hahaha
----------
```
:::
:::

::: exercise Predict the value {level=1 check="17"}
What is printed? (Enter the number.)

```python
def f(x):
    return 3 * x + 2

print(f(5))
```

::: solution
`f(5)` returns $3 \times 5 + 2 = 17$, which is printed: `17`.
:::
:::

::: exercise Swapped arguments {level=1}
The function below is meant to work out speed from a distance in metres and a time in seconds. Sam calls it as `speed(10, 50)` for a runner who ran 50 metres in 10 seconds and gets `0.2`. What went wrong, and what is the correct call and result?

```python
def speed(distance, time):
    return distance / time
```

::: solution
Arguments are matched to parameters in order, so `speed(10, 50)` sets `distance = 10` and `time = 50`, and returns `10 / 50 = 0.2`. The correct call is `speed(50, 10)`, which returns `5.0` (metres per second).
:::
:::

::: exercise Return, not print {level=2}
This program should print `The total is 30`, but prints something else. Find the bug and fix it.

```python
def add_up(a, b, c):
    print(a + b + c)

total = add_up(5, 10, 15)
print("The total is", total)
```

::: solution
It prints

```text
30
The total is None
```

`add_up` prints the sum instead of returning it, so the call gives back `None`. Replace `print(a + b + c)` with `return a + b + c`; then the program prints only `The total is 30`.
:::
:::

::: exercise Nested calls {level=2 check="22"}
What number does this program print? (Enter the number.)

```python
def inc(n):
    return n + 1

def triple(n):
    return 3 * n

print(triple(inc(6)) + inc(triple(0)))
```

::: solution
Work from the inside out. `inc(6)` is 7, so `triple(7)` is 21. `triple(0)` is 0, so `inc(0)` is 1. The total is $21 + 1 = 22$.
:::
:::

::: exercise Write a function: is it a teenager? {level=2}
Write a function `is_teenager(age)` that returns `True` for ages 13 to 19 inclusive and `False` otherwise. Test it on 12, 13, 19 and 20.

::: solution
```python
def is_teenager(age):
    return 13 <= age <= 19

for a in [12, 13, 19, 20]:
    print(a, is_teenager(a))
```

Output:

```text
12 False
13 True
19 True
20 False
```

`13 <= age <= 19` is a chained comparison, which Python reads as `13 <= age and age <= 19`. The four tests are the values on each side of both boundaries.
:::
:::

::: exercise Lines after return {level=3}
What does this program print? Explain why one of the `print` lines never runs.

```python
def check(n):
    if n > 10:
        return "big"
        print("this was big")
    return "small"

print(check(50))
print(check(5))
```

::: solution
```text
big
small
```

For `check(50)` the condition is true, so `return "big"` runs and the function ends immediately; the `print` below it is never reached — not for this call, nor for any other. For `check(5)` the condition is false, Python skips the whole `if` block and reaches `return "small"`. A line placed straight after a `return` in the same block can never run; some editors grey it out as "unreachable code".
:::
:::

::: exercise A function that counts {level=3 check="5"}
Write a function `count_vowels(word)` that returns how many of the letters of `word` are vowels (a, e, i, o, u, upper or lower case). What does `count_vowels("Education")` return? (Enter the number.)

::: solution
```python
def count_vowels(word):
    count = 0
    for letter in word.lower():
        if letter in "aeiou":
            count = count + 1
    return count

print(count_vowels("Education"))
print(count_vowels("rhythm"))
print(count_vowels("AEIOU"))
```

Output:

```text
5
0
5
```

The vowels of *Education* are E, u, a, i and o, so the answer is **5**. The other two calls check cases where we can be sure of the answer: a word with no vowels at all and a word that is nothing but capital vowels. `word.lower()` turns the word into lower case first, so that capital vowels count too, and `letter in "aeiou"` is `True` when the letter is one of those five characters.
:::
:::
