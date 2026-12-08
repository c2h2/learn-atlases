In the last chapter we wrote classes whose objects could hold data and change it. Try using one of them the way you use Python's own values, though, and it lets you down. Suppose we have a class for fractions, with a numerator `n` and a denominator `d`. Printing one gives `<__main__.Fraction object at 0x7f3a…>`. Asking whether `Fraction(1, 2) == Fraction(2, 4)` gives `False`. Trying `Fraction(1, 2) + Fraction(1, 3)` stops the program with a `TypeError`, and so does sorting a list of fractions. Python's built-in numbers, strings and lists can do all of these things. Why can't ours?

They can — once the class tells Python *how*. Every `print`, `==`, `+` and `<` in Python is really a method call in disguise, and a class can supply its own versions of those methods. This chapter looks closely at what goes inside a class: the attributes that belong to each object, the attributes shared by the whole class, methods and the way they work together through `self`, and the **special methods** that let your objects print, compare and calculate as naturally as the built-in ones.

## Instance attributes and methods

::: definition Instance attribute and method {#def-method}
An **instance attribute** is a variable stored on one object, created by assigning to `self.name` (usually in `__init__`). Each object has its own copy. A **method** is a function defined inside a class; it is called on an object, `obj.method(…)`, and receives that object as its first parameter, `self`. Through `self`, a method can read and change the object's attributes and call the object's other methods.
:::

A good class is more than a bag of attributes: its methods use each other to keep the code short and correct.

::: example A time of day {#ex-time}
Write a class `Time` for a time of day on a 24-hour clock, with methods to add (or subtract) minutes, to compare two times and to show a time as text. What is 25 minutes after 23:50, and 10 minutes before 09:05?
::: solution
```python
class Time:
    """A time of day on a 24-hour clock."""

    def __init__(self, hours, minutes):
        self.hours = hours
        self.minutes = minutes

    def total_minutes(self):
        return self.hours * 60 + self.minutes

    def add_minutes(self, extra):
        total = (self.total_minutes() + extra) % (24 * 60)
        self.hours = total // 60
        self.minutes = total % 60

    def is_before(self, other):
        return self.total_minutes() < other.total_minutes()

    def show(self):
        return f"{self.hours:02d}:{self.minutes:02d}"

start = Time(23, 50)
end = Time(23, 50)
end.add_minutes(25)
print(start.show(), "+ 25 min =", end.show())
print(end.is_before(start), end.total_minutes())
lesson = Time(9, 5)
lesson.add_minutes(-10)
print(lesson.show())
```

Output:

```text
23:50 + 25 min = 00:15
True 15
08:55
```

Look at how the methods share the work.

- `total_minutes` is a small **helper** query: it turns the two attributes into a single number of minutes after midnight. Three other methods use it, so the conversion is written once.
- `add_minutes` is a command. It calls `self.total_minutes()` — a method calling another method *of the same object* — adds the extra minutes, and wraps round with `% (24 * 60)`, so that 23:50 plus 25 minutes becomes 00:15 the next day. Python's `%` always gives a result between $0$ and $1439$ here, even for a negative number of extra minutes, which is why going back 10 minutes from 09:05 gives 08:55.
- `is_before` compares *two* `Time` objects: `self` and `other`. It calls `total_minutes` on each.
- `show` returns a string such as `"08:55"`; the format `02d` pads with a zero to two digits.
:::
:::

You can step through the arithmetic of `add_minutes` in the tracer below. It cannot run classes, so the two attributes appear as plain variables `hours` and `minutes`, but every line is the same calculation.

::: widget tracer
code: hours = 23 | minutes = 50 | extra = 25 | total = hours * 60 + minutes | print("minutes after midnight:", total) | total = (total + extra) % (24 * 60) | hours = total // 60 | minutes = total % 60 | print(hours, minutes)
vars: hours; minutes; extra; total
caption: The calculation inside add_minutes for 23:50 + 25 minutes. The time becomes 1435 minutes after midnight, adding 25 gives 1460, and % 1440 wraps it round to 20 — just after midnight. Change nothing, but predict: what would extra = -1440 do?
:::

Methods also make a class **easier to change**. If one day we decide to store a `Time` as a single number of minutes instead of hours and minutes, only the methods have to be rewritten; every program that uses `add_minutes`, `is_before` and `show` carries on working. That idea is the heart of [[object-oriented-programming/encapsulation]].

## Class attributes

Sometimes a value belongs not to any one object but to the class as a whole: a counter of how many objects have been made, or a constant that every object uses. Such a value is stored once, on the class.

::: definition Class attribute {#def-class-attribute}
A **class attribute** is a variable assigned directly inside the class body, outside any method. There is only one copy, stored on the class and shared by every instance. It is read as `ClassName.attr` (or through any instance, `obj.attr`) and should be changed through the class: `ClassName.attr = value`.
:::

::: example Numbered tickets {#ex-tickets}
A school play sells tickets. Each ticket records its holder and a number, and the numbers must run $1, 2, 3, \ldots$ in the order the tickets are made. All tickets have the same price. What does this program print?

```python
class Ticket:
    next_number = 1          # class attribute: shared by all tickets
    PRICE = 4.50             # class attribute used as a constant

    def __init__(self, holder):
        self.holder = holder                 # instance attribute
        self.number = Ticket.next_number     # instance attribute
        Ticket.next_number = Ticket.next_number + 1

a = Ticket("Lea")
b = Ticket("Max")
c = Ticket("Noor")
print(a.number, b.number, c.number, Ticket.next_number)
print(a.PRICE, Ticket.PRICE)
b.PRICE = 3.00               # makes a NEW instance attribute on b only
print(a.PRICE, b.PRICE, Ticket.PRICE)
print(vars(a))
print(vars(b))
```
::: solution
Output:

```text
1 2 3 4
4.5 4.5
4.5 3.0 4.5
{'holder': 'Lea', 'number': 1}
{'holder': 'Max', 'number': 2, 'PRICE': 3.0}
```

`next_number` lives on the class, so each new ticket sees the value left by the previous one: the tickets get $1$, $2$ and $3$, and the counter is left at $4$, ready for the next ticket. Each ticket's `number`, by contrast, is an instance attribute, fixed when the ticket was made.

`a.PRICE` finds no `PRICE` on the object itself, so Python looks in the class and finds $4.50$. But **assigning** `b.PRICE = 3.00` does not change the class attribute: assignment through an object always creates (or changes) an attribute *on that object*. Now `b` has its own `PRICE`, which hides the class's value for `b` alone; `a` and the class still say $4.50$. The built-in function `vars` shows the attributes stored on an object, and confirms that `b` has gained an extra one. This is why a class attribute should be changed through the class, `Ticket.next_number = …`, never through `self`.
:::
:::

The example illustrates the rule Python uses whenever it meets `obj.name`.

::: theorem Attribute lookup {#thm-lookup}
To **read** `obj.name`, Python looks first among the attributes stored on the object `obj`; if `name` is not there, it looks in the class of `obj`; if it is not there either, it raises `AttributeError`. To **assign** `obj.name = value`, Python always stores `name` on the object itself, never on the class.
:::

::: proof
This is how Python is defined, but we can see why it makes sense. Methods are written once, in the class, yet must be callable on every object; looking in the class when the object has no attribute of that name is exactly what lets `obj.method` find them ([[object-oriented-programming/classes-and-objects#thm-self]]). Class attributes are found the same way. Assignment, on the other hand, must not reach into the class, otherwise setting `self.score` in one player would change every player's score; storing on the object keeps each object's state its own. An attribute stored on the object therefore always wins over one of the same name in the class, which is the "hiding" seen in [[#ex-tickets]].
:::

::: warning A list as a class attribute
A class attribute is shared, so a *mutable* class attribute is shared too — usually by accident:

```python
class Dog:
    tricks = []                  # meant to be one list per dog

    def __init__(self, name):
        self.name = name

    def learn(self, trick):
        self.tricks.append(trick)

rex = Dog("Rex")
fido = Dog("Fido")
rex.learn("sit")
fido.learn("roll over")
print(rex.tricks)
print(rex.tricks is fido.tricks)
```

Output:

```text
['sit', 'roll over']
True
```

`self.tricks.append(…)` does not assign to `self.tricks`; it *reads* `self.tricks`, which by [[#thm-lookup]] finds the single list on the class, and changes that list. Rex has learnt Fido's trick. The fix is to give each object its own list in `__init__`: `self.tricks = []`. Use class attributes for constants and genuine class-wide counters; anything that belongs to one object goes in `__init__`.
:::

::: quiz
A class `Robot` has a class attribute `speed = 1`. The program runs `r1 = Robot()`, `r2 = Robot()`, `r2.speed = 5`, `Robot.speed = 2`. What are `r1.speed` and `r2.speed` now?
- [ ] $1$ and $5$
- [x] $2$ and $5$
- [ ] $2$ and $2$
- [ ] $5$ and $5$
::: solution
`r2.speed = 5` created an instance attribute on `r2`, which hides the class attribute from then on. `Robot.speed = 2` changes the class attribute, which `r1` still reads because it has no `speed` of its own. So `r1.speed` is $2$ and `r2.speed` is $5$.
:::
:::

## Special methods

When Python evaluates `len(x)`, it does not know how long your object is; it asks the object, by calling `x.__len__()`. When it evaluates `a + b`, it calls `a.__add__(b)`. Almost every piece of built-in syntax works this way, and that is what allows a class to plug into it.

::: definition Special method {#def-special}
A **special method** (also called a **dunder method** or **magic method**) is a method whose name begins and ends with two underscores, such as `__init__`, `__str__` or `__eq__`. You rarely call one directly; Python calls it for you when the corresponding syntax or built-in function is used on an object of the class.
:::

The ones you will use most:

| you write | Python calls | what it should do |
|---|---|---|
| `C(args)` | `__init__(self, args)` | set up the new object's attributes |
| `str(x)`, `print(x)`, f-strings | `x.__str__()` | return a readable string for users |
| `repr(x)`, and inside printed lists | `x.__repr__()` | return an unambiguous string for programmers |
| `x == y`, `x != y` | `x.__eq__(y)` | return `True` or `False` |
| `x < y`, `sorted`, `min`, `max` | `x.__lt__(y)` | return `True` or `False` |
| `x + y`, `x - y`, `x * y` | `__add__`, `__sub__`, `__mul__` | return a **new** object with the result |
| `len(x)` | `x.__len__()` | return a whole number $\geq 0$ |
| `item in x` | `x.__contains__(item)` | return `True` or `False` |

If a class does not define one of these, Python uses a default where one exists: the default `__str__` and `__repr__` give the `<… object at 0x…>` text, and the default `__eq__` compares **identity**, which is why two separate but identical players were not equal in [[object-oriented-programming/classes-and-objects]]. Where no sensible default exists, as for `+`, `<` and `len`, using the syntax raises a `TypeError`.

::: example A fraction class {#ex-fraction}
Write a class `Fraction` that keeps every fraction in lowest terms with a positive denominator, prints as `1/2` (or `3` for a whole number), compares with `==` and `<`, and supports `+` and `*`. Then add, multiply, compare and sort some fractions.
::: solution
```python
import math

class Fraction:
    """A fraction n/d, always stored in lowest terms with d > 0."""

    def __init__(self, n, d=1):
        if d == 0:
            raise ZeroDivisionError("denominator is zero")
        if d < 0:                       # keep the sign on the top
            n, d = -n, -d
        g = math.gcd(n, d)
        self.n = n // g
        self.d = d // g

    def __str__(self):
        if self.d == 1:
            return str(self.n)
        return f"{self.n}/{self.d}"

    def __repr__(self):
        return f"Fraction({self.n}, {self.d})"

    def __eq__(self, other):
        return self.n == other.n and self.d == other.d

    def __lt__(self, other):
        return self.n * other.d < other.n * self.d

    def __add__(self, other):
        return Fraction(self.n * other.d + other.n * self.d, self.d * other.d)

    def __mul__(self, other):
        return Fraction(self.n * other.n, self.d * other.d)

half = Fraction(1, 2)
third = Fraction(2, 6)
print(half, third, half + third, half * third)
print(Fraction(3, 6) == half, Fraction(4, -8))
print(Fraction(1, 2) + Fraction(1, 2))
values = [Fraction(3, 4), half, Fraction(2, 3), third]
print(values)
print(sorted(values))
print(max(values), third < half)
print(f"{half} of the pizza")
```

Output:

```text
1/2 1/3 5/6 1/6
True -1/2
1
[Fraction(3, 4), Fraction(1, 2), Fraction(2, 3), Fraction(1, 3)]
[Fraction(1, 3), Fraction(1, 2), Fraction(2, 3), Fraction(3, 4)]
3/4 True
1/2 of the pizza
```

The key decision is in `__init__`: by dividing by the greatest common divisor and moving any minus sign to the top, it makes sure that **every** `Fraction` object is stored in one standard form. `Fraction(2, 6)` is stored as $1/3$, and `Fraction(4, -8)` as $-1/2$. Because of that, `__eq__` can simply compare numerators and denominators: two fractions are equal exactly when their standard forms are equal.

`__lt__` uses cross-multiplication: $\frac{a}{b} < \frac{c}{d}$ exactly when $ad < cb$, which is valid because both denominators are positive (another reason for the standard form). `__add__` uses $\frac{a}{b} + \frac{c}{d} = \frac{ad + cb}{bd}$ and returns a *new* `Fraction`, which `__init__` reduces, so $\frac{1}{2} + \frac{1}{2}$ prints as `1`. Neither `+` nor `*` changes the fractions it is given, just as `2 + 3` does not change $2$.

`print` uses `__str__`, while the printed *list* shows each item with `__repr__`, which by convention looks like the code that would recreate the object. `sorted`, `max` and `<` all work through `__lt__`; we never wrote a sorting method, yet the built-in `sorted` can now put fractions in order. Python's standard library has a complete version of this class in its `fractions` module.
:::
:::

::: theorem Equal objects need a consistent equality {#thm-eq}
If a class defines `__eq__`, it should behave like equality of numbers: every object equals itself, $x = y$ implies $y = x$, and $x = y$ and $y = z$ imply $x = z$. A class that stores its objects in a **standard form** and compares the stored attributes gets all three properties automatically.
:::

::: proof
If `__eq__` returns `True` exactly when every stored attribute of `x` equals the corresponding attribute of `y`, then it inherits the three properties from equality of the attributes themselves (numbers and strings), which has them. The standard form is what makes this comparison *mean* the right thing: without reducing, `Fraction(1, 2)` and `Fraction(2, 4)` would have different attributes and compare unequal although they are the same number. With it, equal numbers always have identical attributes.
:::

::: warning Comparing with something of another type
The `__eq__` above assumes that `other` is a `Fraction`. Python, though, lets any two values be compared with `==`, and `half == 0.5` then crashes:

```python
import math

class Fraction:
    def __init__(self, n, d=1):
        g = math.gcd(n, d)
        self.n = n // g
        self.d = d // g

    def __eq__(self, other):
        return self.n == other.n and self.d == other.d

half = Fraction(1, 2)
print(half == Fraction(2, 4))
print(half == 0.5)
```

Output:

```text
True
Traceback (most recent call last):
  ...
AttributeError: 'float' object has no attribute 'n'
```

The convention is for `__eq__` to begin with `if not isinstance(other, Fraction): return NotImplemented`. The special value `NotImplemented` tells Python "I do not know how to compare with this"; Python then tries the other object's method, and if that cannot decide either, it falls back to identity and the answer is `False` instead of a crash. One more consequence: a class that defines `__eq__` can no longer be put in a set or used as a dictionary key, unless it also defines `__hash__` — see [[data-structures/hash-tables]] for why equal objects must have equal hashes.
:::

::: quiz
Which method does Python call to work out `sorted([f, g, h])` for three objects of your class?
- [ ] `__eq__`
- [x] `__lt__`
- [ ] `__str__`
- [ ] `__sorted__`
::: solution
Sorting only needs to know, for two items, whether one comes before the other: `sorted` compares items with `<`, which calls `__lt__`. There is no `__sorted__` method. `__eq__` is used by `==`, and `__str__` only for turning the object into text.
:::
:::

## Objects as state machines

Many objects are best understood by asking two questions: *what states can it be in?* and *how does each method move it from one state to another?* Take the coin-operated turnstile at the entrance to a museum.

::: example A turnstile object {#ex-turnstile}
A turnstile is either locked or unlocked. Putting in a coin unlocks it; pushing through an unlocked turnstile lets one person in and locks it again; pushing a locked one does nothing. Write a class `Turnstile` that also counts coins and people, and run it on the actions push, coin, push, push, coin, coin, push.
::: solution
```python
class Turnstile:
    def __init__(self):
        self.state = "Locked"
        self.coins = 0
        self.people = 0

    def coin(self):
        self.coins = self.coins + 1
        self.state = "Unlocked"

    def push(self):
        if self.state == "Unlocked":
            self.people = self.people + 1
            self.state = "Locked"

gate = Turnstile()
for action in ["push", "coin", "push", "push", "coin", "coin", "push"]:
    if action == "coin":
        gate.coin()
    else:
        gate.push()
    print(action, "->", gate.state)
print(gate.coins, "coins,", gate.people, "people")
```

Output:

```text
push -> Locked
coin -> Unlocked
push -> Locked
push -> Locked
coin -> Unlocked
coin -> Unlocked
push -> Locked
3 coins, 2 people
```

The attribute `state` records which state the object is in, and each method is a **transition**: `coin` always leads to `Unlocked`, and `push` leads to `Locked`, letting someone through only if the turnstile was unlocked. Three coins were paid but only two people went through, because the second of two coins in a row was wasted.
:::
:::

The figure draws the same object as a finite state machine. Press the buttons in the same order as the program and check that you end in the same state; then look for the visitor who paid twice but only went through once.

::: widget fsm
states: Locked; Unlocked
start: Locked
transitions: Locked,coin,Unlocked; Locked,push,Locked; Unlocked,push,Locked; Unlocked,coin,Unlocked
caption: The Turnstile class as a state machine: each button is a method call and each arrow says how that method changes the state attribute. Press push, coin, push, push, coin, coin, push. The two coins in a row show a weakness of the design — the second coin is taken but lets nobody extra through. How would you change the coin method?
:::

Drawing the states of an object like this is a powerful way to design and test a class: every arrow should correspond to a line of code, and every state–method pair without an arrow is a case the methods must handle (here, by doing nothing). [[theory-of-computation]] studies these machines in their own right, and the library project in [[object-oriented-programming/an-oop-project]] uses one to design the life of a library book.

## Class methods and static methods

Two more kinds of method are occasionally useful. Both are marked with a **decorator**, a line starting with `@` just above the `def`.

- A **class method**, marked `@classmethod`, receives the class itself as its first parameter, conventionally called `cls`, instead of an object. Its main use is an *alternative constructor*: another way of making objects, such as reading a fraction from the text `"6/8"`.
- A **static method**, marked `@staticmethod`, receives neither an object nor a class. It is a plain function that lives inside the class because it belongs with it, such as a check of whether some text is a valid fraction.

```python
import math

class Fraction:
    def __init__(self, n, d=1):
        g = math.gcd(n, d)
        self.n = n // g
        self.d = d // g

    def __eq__(self, other):
        if not isinstance(other, Fraction):
            return NotImplemented
        return self.n == other.n and self.d == other.d

    @classmethod
    def from_string(cls, text):
        top, bottom = text.split("/")
        return cls(int(top), int(bottom))

    @staticmethod
    def is_valid(text):
        parts = text.split("/")
        return len(parts) == 2 and all(p.strip().lstrip("-").isdigit() for p in parts)

half = Fraction(1, 2)
print(half == Fraction(2, 4), half == 0.5, half != "1/2")
print(Fraction.is_valid("3/4"), Fraction.is_valid("three/4"))
q = Fraction.from_string("6/8")
print(q.n, q.d)
```

Output:

```text
True False True
True False
3 4
```

With the `NotImplemented` check from the warning, comparing a fraction with a float or a string now gives `False` (and `!=` gives `True`) instead of crashing. `Fraction.from_string("6/8")` is called on the class, not on an object, and `cls(…)` inside it means `Fraction(…)`. Most of your methods will be ordinary instance methods; reach for these two only when a method genuinely does not need an object.

::: history
In Smalltalk, developed in the 1970s by Alan Kay, Dan Ingalls, Adele Goldberg and others at Xerox's Palo Alto Research Center and released to the wider world as Smalltalk-80, *everything* is an object — numbers, classes and even blocks of code — and all computation happens by objects sending each other **messages**. Writing `3 + 4` in Smalltalk sends the message `+` with argument `4` to the object `3`, which decides for itself how to respond. Python's special methods are a descendant of that idea: `3 + 4` in Python becomes a call of `__add__` on the object `3`. Kay later said that he thought messaging, rather than classes, was the most important idea in object-oriented programming.
:::

## Where this leads

So far every attribute of every object can be read and changed by any code that has the object. [[object-oriented-programming/encapsulation]] shows how a class protects its data, so that a `Time` can never be set to 25:70 or a bank balance to a value no method would ever produce. Special methods appear again in [[object-oriented-programming/polymorphism]], where `len`, `+` and `sorted` turn out to be examples of one big idea: code that works with any object that has the right methods. For records whose methods are only `__init__`, `__repr__` and `__eq__`, Python can write those three for you: see the dataclasses in [[data-structures/records-and-tuples]].

::: summary
- **Instance attributes** (`self.x = …`) belong to one object; **methods** use `self` to read and change them and to call each other.
- A small helper method used by several others keeps a class short and makes it easy to change how the data is stored.
- A **class attribute** is assigned in the class body and shared by all instances: use it for constants and class-wide counters, and change it through the class name.
- Reading `obj.x` looks on the object, then in the class; assigning `obj.x = …` always stores on the object. A mutable class attribute is shared by every object — usually a bug.
- **Special methods** connect a class to Python's syntax: `__str__` and `__repr__` for printing, `__eq__` and `__lt__` for comparing and sorting, `__add__` and friends for arithmetic, `__len__` and `__contains__` for `len` and `in`.
- Store objects in a **standard form** so that `__eq__` can compare attributes; return `NotImplemented` for objects of other types.
- An object's state and its methods form a **state machine**; `@classmethod` gives alternative constructors and `@staticmethod` holds helper functions.
:::

## Exercises

::: exercise Which method? {level=1}
For an object `x` (and `y`) of a class, which special method does Python call for each of: (a) `print(x)`; (b) `len(x)`; (c) `x == y`; (d) `x + y`; (e) `"cat" in x`; (f) `max([x, y])`; (g) `[x, y]` shown by `print`?
::: solution
(a) `__str__` (falling back on `__repr__` if there is no `__str__`). (b) `__len__`. (c) `__eq__`. (d) `__add__`. (e) `__contains__` — note that it is called on `x`, the container, with `"cat"` as its argument. (f) `__lt__` (to compare the items; Python can also use `__gt__`). (g) `__repr__`, for each item inside the list.
:::
:::

::: exercise Shared or not? {level=1 check="5"}
Predict the four numbers printed. (Enter `r2.speed`.)

```python
class Robot:
    count = 0
    speed = 1

    def __init__(self, name):
        self.name = name
        Robot.count = Robot.count + 1

r1 = Robot("R1")
r2 = Robot("R2")
r2.speed = 5
Robot.speed = 2
r3 = Robot("R3")
print(Robot.count, r1.speed, r2.speed, r3.speed)
```
::: solution
Output: `3 2 5 2`. Three robots were made, so the class-wide `count` is $3$. `r2.speed = 5` gave `r2` its own instance attribute. Changing `Robot.speed` to $2$ affects every robot without its own `speed`: `r1` and `r3` (made later, but it makes no difference: neither has an instance attribute called `speed`).
:::
:::

::: exercise The shared basket {level=1}
Ivy and Jon each have a shopping basket, but this program prints `Ivy ['apples', 'bread']`. Explain the bug and fix it.

```python
class Basket:
    items = []

    def __init__(self, owner):
        self.owner = owner

    def add(self, item):
        self.items.append(item)

a = Basket("Ivy")
b = Basket("Jon")
a.add("apples")
b.add("bread")
print(a.owner, a.items)
```
::: solution
`items` is a **class attribute**: one list shared by every basket. `self.items.append(item)` finds that single list ([[#thm-lookup]]) and adds to it, so both baskets fill the same list. Move it into `__init__` so each basket has its own:

```python
    def __init__(self, owner):
        self.owner = owner
        self.items = []
```

Now the program prints `Ivy ['apples']`.
:::
:::

::: exercise Money {level=2}
Amounts of money are best stored as a whole number of pence, because floats cannot represent most decimal amounts exactly. Write a class `Money` holding `pence`, with `__str__` giving text such as `£3.05` (and `-£0.45` for a negative amount), `__repr__` giving `Money(305)`, and `__add__`, `__eq__` and `__lt__`. Add up the prices $305$, $99$, $1250$ and $99$ pence, sort them, and compare the two $99$p prices with `==` and `is`.
::: solution
```python
class Money:
    def __init__(self, pence):
        self.pence = pence

    def __str__(self):
        sign = "-" if self.pence < 0 else ""
        p = abs(self.pence)
        return f"{sign}£{p // 100}.{p % 100:02d}"

    def __repr__(self):
        return f"Money({self.pence})"

    def __add__(self, other):
        return Money(self.pence + other.pence)

    def __eq__(self, other):
        if not isinstance(other, Money):
            return NotImplemented
        return self.pence == other.pence

    def __lt__(self, other):
        return self.pence < other.pence

prices = [Money(305), Money(99), Money(1250), Money(99)]
total = Money(0)
for p in prices:
    total = total + p
print(total)
print(sorted(prices))
print(prices[1] == prices[3], prices[1] is prices[3])
print(Money(-45))
```

Output:

```text
£17.53
[Money(99), Money(99), Money(305), Money(1250)]
True False
-£0.45
```

The two $99$p prices are **equal** (same value) but not **identical** (two separate objects). The sign is handled separately because `-45 // 100` is $-1$ in Python, which would print nonsense.
:::
:::

::: exercise A playlist that knows its length {level=2}
Write a class `Playlist` with a name and a list of `(title, seconds)` songs, a method `add(title, seconds)`, `__len__` (the number of songs), `__contains__` (so that `"Orbit" in mix` checks the titles), `total_time()` and a `__str__` such as `Revision mix: 3 songs, 11:43`. Test it with songs of $214$, $187$ and $302$ seconds.
::: solution
```python
class Playlist:
    def __init__(self, name):
        self.name = name
        self.songs = []          # (title, seconds) pairs

    def add(self, title, seconds):
        self.songs.append((title, seconds))

    def __len__(self):
        return len(self.songs)

    def __contains__(self, title):
        for t, s in self.songs:
            if t == title:
                return True
        return False

    def total_time(self):
        return sum(s for t, s in self.songs)

    def __str__(self):
        mins, secs = divmod(self.total_time(), 60)
        return f"{self.name}: {len(self)} songs, {mins}:{secs:02d}"

mix = Playlist("Revision mix")
mix.add("Quiet Rain", 214)
mix.add("Orbit", 187)
mix.add("Long Road", 302)
print(len(mix), "Orbit" in mix, "Storm" in mix)
print(mix)
```

Output:

```text
3 True False
Revision mix: 3 songs, 11:43
```

The total is $703$ seconds, which `divmod` splits into $11$ minutes and $43$ seconds. Notice that `__str__` uses `len(self)`, which calls the class's own `__len__`.
:::
:::

::: exercise Fraction arithmetic {level=2 check="7/8"}
Using the `Fraction` class of [[#ex-fraction]], predict the output. (Enter the value of `total`, as a fraction or a decimal.)

```python
total = Fraction(0)
term = Fraction(1, 2)
for i in range(3):
    total = total + term
    term = term * Fraction(1, 2)
print(total, term)
print(Fraction(2, 3) * Fraction(9, 4), Fraction(5, 7) < Fraction(7, 10))
```
::: solution
Output:

```text
7/8 1/16
3/2 False
```

The loop adds $\frac12 + \frac14 + \frac18 = \frac78$, halving `term` each time, so `term` ends at $\frac1{16}$. $\frac23 \times \frac94 = \frac{18}{12}$, stored in lowest terms as $\frac32$. For the comparison, `__lt__` tests $5 \times 10 < 7 \times 7$, that is $50 < 49$, which is false: $\frac57 \approx 0.714$ is larger than $\frac7{10}$.
:::
:::

::: exercise Vectors {level=3}
Write a class `Vector` for two-dimensional vectors with `__repr__`, `__add__`, `__sub__`, `__mul__` (multiplying by a number, `v * 3`), `__abs__` (the length, used by the built-in `abs`) and `__eq__`. Test it with $u = (3, 4)$ and $v = (1, -2)$. Why does `u * 2` work but `2 * u` raise a `TypeError`?
::: solution
```python
import math

class Vector:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)

    def __sub__(self, other):
        return Vector(self.x - other.x, self.y - other.y)

    def __mul__(self, k):
        return Vector(k * self.x, k * self.y)

    def __abs__(self):
        return math.hypot(self.x, self.y)

    def __eq__(self, other):
        if not isinstance(other, Vector):
            return NotImplemented
        return self.x == other.x and self.y == other.y

u = Vector(3, 4)
v = Vector(1, -2)
print(u + v, u - v, u * 2)
print(abs(u), abs(u - v))
print(u + v == Vector(4, 2), u * 2 == u + u)
```

Output:

```text
Vector(4, 2) Vector(2, 6) Vector(6, 8)
5.0 6.324555320336759
True True
```

$|u| = \sqrt{3^2 + 4^2} = 5$ and $|u - v| = \sqrt{2^2 + 6^2} = \sqrt{40}$. `u * 2` calls `u.__mul__(2)`. But `2 * u` calls `(2).__mul__(u)` first — the method of the **left** operand, the integer — and `int` does not know about vectors, so it returns `NotImplemented`. Python then looks for a "reflected" method on the right operand, `u.__rmul__(2)`; our class has none, so the result is a `TypeError`. Adding `__rmul__ = __mul__` to the class (or a method `def __rmul__(self, k): return self * k`) makes `2 * u` work too.
:::
:::

::: exercise Traffic lights {level=3}
A UK traffic light cycles through red, red and amber, green, amber, and back to red. Write a class `TrafficLight` with a class attribute `ORDER` listing the four phases, an instance attribute recording the current position and one counting changes, methods `colour()` and `next()`, and a `__str__`. Make two lights; change one $10$ times and the other $3$ times. Which colour does each show, and why must `ORDER` be a class attribute but the position an instance attribute?
::: solution
```python
class TrafficLight:
    ORDER = ["red", "red and amber", "green", "amber"]

    def __init__(self):
        self.position = 0
        self.changes = 0

    def colour(self):
        return TrafficLight.ORDER[self.position]

    def next(self):
        self.position = (self.position + 1) % len(TrafficLight.ORDER)
        self.changes = self.changes + 1

    def __str__(self):
        return f"Light showing {self.colour()} after {self.changes} changes"

a = TrafficLight()
b = TrafficLight()
for i in range(10):
    a.next()
for i in range(3):
    b.next()
print(a)
print(b)
```

Output:

```text
Light showing green after 10 changes
Light showing amber after 3 changes
```

After $10$ changes the position is $10 \bmod 4 = 2$, green; after $3$ it is $3$, amber. The sequence of phases is the same for every light and never changes, so it is stored once on the class. The position is different for each light — two lights at a crossroads must show different colours — so it is an instance attribute set in `__init__`. This class is also a state machine with four states and one transition from each.
:::
:::
